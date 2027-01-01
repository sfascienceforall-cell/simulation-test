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
function nf(x,d){ var a = F(x,d||0).split(","); a[0] = a[0].replace(/\B(?=(\d{3})+(?!\d))/g," "); return a.join(","); }

/* ===== 1 · Zoom sur l'intestin : plier la paroi ===== */
/* <v8 b3-c04-surface-intestin> */
(function(){
var D = SFA.LX8;
/* refonte vague 8 (31/12/2026) : une loupe plonge du tube aux plis, aux villosités puis aux microvillosités ; dessous, la même paroi dépliée, un carré à l'échelle à côté d'une personne */
SFA.sim({
  id: "b3-c04-surface-intestin", ch: "c04", tag: "Classique · tombe souvent",
  titre: "Plis, villosités, microvillosités : la surface d'absorption",
  resume: "Plonge dans la paroi de l'intestin grêle : à chaque grossissement, de nouveaux replis, et la surface dépliée passe de 0,31 à 188 m².",
  but: "Clique la loupe pour grossir la paroi, étape par étape. À chaque niveau, attrape la poignée et tire : le repli grandit, et la surface dépliée grandit avec lui.",
  aRetenir: "La paroi de l'intestin grêle est repliée à trois échelles : plis, villosités, microvillosités. Les facteurs se multiplient (ici 3 × 10 × 20 = 600) : une longueur modeste devient une très grande surface d'échange, de l'ordre de dizaines à centaines de m² selon les estimations. Les nutriments sont donc absorbés rapidement.",
  piege: "188 m² n'est pas une mesure exacte : les estimations vont de 30 à 250 m² selon les méthodes. Retiens l'idée : replier agrandit la surface sans allonger l'intestin. Une villosité n'est ni un poil ni un tube vide : elle contient des capillaires sanguins et un vaisseau chylifère (lymphe).",
  build: function(k, S){
    var c = k.canvas(620, {studio: true}), V = D.view(c, 620), tick = D.clock(), GE = {}, TF = 27.6, PI = Math.PI, NOM = ["le tube", "les plis", "les villosités", "les microvillosités"], CF = [D.INK, "#b4472f", "#1a5fa8", "#6236c4"];
    var st = {T: 0, z: 0, a: 0, drag: null, dep: 1};
    var zo = k.seg("Grossissement", [[0, "Tube"], [1, "Plis"], [2, "Villosités"], [3, "Microvillosités"]], 0, stop);
    var L = k.slider("Longueur du grêle", 3, 7, 0.5, 4, "m", function(){ va(0); }), f1 = k.slider("Plis (facteur)", 1, 3, 0.5, 3, "×", function(){ va(1); }), f2 = k.slider("Villosités (facteur)", 1, 10, 1, 10, "×", function(){ va(2); }), f3 = k.slider("Microvillosités (facteur)", 1, 20, 1, 20, "×", function(){ va(3); });
    var demo = D.demo(k, start), ro = k.readouts(["Tube lisse", "Surface avec replis", "Multiplication", "Comparée à ta peau (1,8 m²)"]), nt = D.note(k);
    function stop(){ if (demo.on){ demo.stop(); f1.set(Math.round(f1.value * 2) / 2); f2.set(Math.round(f2.value)); f3.set(Math.round(f3.value)); } st.dep = 1; }
    function va(n){ stop(); zo.set(n); }
    function start(){ L.set(4); drive(0); }
    function s0(){ return PI * 0.025 * L.value; }
    function v1(){ return Math.round(f1.value * 10) / 10; } function v2(){ return Math.round(f2.value); } function v3(){ return Math.round(f3.value); }
    function tot(){ return s0() * v1() * v2() * v3(); }   /* calcul fait avec les facteurs affichés */
    function fx(n, v){ return n + (v > 1 ? " : × " + D.nz(v, 1) : ""); }
    function m2(v){ return D.fx(v, v < 0.995 ? 2 : v < 9.95 ? 1 : 0) + " m²"; }
    function e(t, a, b){ return D.ease(D.u(t, a, b)); }
    /* ---- démo : tout se déduit du temps ---- */
    function drive(t){ st.dep = e(t, 1.5, 2.6); f1.set(1 + 2 * e(t, 3.9, 5.1)); f2.set(1 + 9 * e(t, 6.7, 7.9) - 8 * e(t, 18.6, 20) + 8 * e(t, 23.4, 24.4)); f3.set(1 + 19 * e(t, 9.5, 11.1));
      st.z = e(t, 3, 3.9) + e(t, 5.8, 6.7) + e(t, 8.6, 9.5) - e(t, 16.2, 17.2) - e(t, 24.4, 25.3) - e(t, 25.7, 26.6); zo.set(Math.round(st.z)); st.a = Math.sqrt(s0() * f1.value * f2.value * f3.value); }
    function titre(t){ var v = m2(tot()); return D.titre(t, [[0, "Quelle surface pour absorber ?", ["l'intestin grêle : 4 m de long, 2,5 cm de diamètre", "intestin grêle : 4 m × 2,5 cm de diamètre"]],
      [1.6, "Tube lisse : 0,31 m²", ["π × diamètre × longueur = π × 0,025 × 4"]],
      [3.1, [[fx("Des plis", v1()), CF[1]]], ["la surface dépliée : " + v]],
      [5.8, [[fx("Des villosités", v2()), CF[2]]], ["des « doigts » de 1 mm sur chaque pli : " + v, "sur chaque pli : " + v]],
      [8.6, [[fx("Microvillosités", v3()), CF[3]]], ["sur chaque cellule de la paroi : " + v]],
      [11.2, [["Dépliée : 188 m²", D.GREEN]], ["3 × 10 × 20 : la surface est multipliée par 600", "3 × 10 × 20 = 600 fois plus"]],
      [14.2, [["105 fois ta peau", D.GREEN]], ["et l'intestin mesure toujours 4 m de long", "et toujours 4 m de long"]],
      [17.2, "Et si elles s'aplatissent ?", ["maladie : les villosités passent de × 10 à × 2", "villosités malades : de × 10 à × 2"]],
      [20, [["Il ne reste que 38 m²", D.RED]], ["5 fois moins : les nutriments sont mal absorbés", "5 fois moins de surface"]],
      [23.4, "Trois niveaux de replis : × 600", ["les facteurs se multiplient : 3 × 10 × 20", "3 × 10 × 20 = 600"]]]); }
    /* ---- gestes ---- */
    c.pointer(function(ty, q){ var p = V.pt(q), n = Math.round(st.z), calme = Math.abs(st.z - n) < 0.03, g = GE.h, surH = calme && g && Math.hypot(p.x - g[0], p.y - g[1]) < 22, surL = calme && GE.lens && Math.hypot(p.x - GE.lens[0], p.y - GE.lens[1]) < GE.lens[2] + 4, surR = n > 0 && D.inBox(GE.rec, p, 4);
      if (ty === "move"){ c.cv.style.cursor = surH ? (n ? "ns-resize" : "grab") : surL ? "zoom-in" : surR ? "zoom-out" : "default"; return; }
      if (ty === "down"){ if (surR){ stop(); zo.set(n - 1); } else if (surH){ stop(); st.drag = {n: n, d: p.y - g[1]}; } else if (surL){ stop(); zo.set(n + 1); } else return; }
      if (ty === "drag" && st.drag){ var y = p.y - st.drag.d, h = Math.max(0, GE.y0 - y); if (st.drag.n === 0) L.set(D.clamp(Math.round(GE.arc(p) * 14) / 2, 3, 7)); if (st.drag.n === 1) f1.set(D.clamp(Math.round((1 + h / 23) * 2) / 2, 1, 3)); if (st.drag.n === 2) f2.set(D.clamp(Math.round(1 + h / GE.k2), 1, 10)); if (st.drag.n === 3) f3.set(D.clamp(Math.round(1 + h / GE.k3), 1, 20)); }
      if (ty === "up") st.drag = null; k.redraw(); });
    /* ---- petits dessins ---- */
    function hx(ctx, x, y, r, al){ ctx.save(); if (al < 1) ctx.globalAlpha *= Math.max(0, al); ctx.beginPath(); for (var i = 0; i < 6; i++) ctx.lineTo(x + r * Math.cos(i * PI / 3), y + r * Math.sin(i * PI / 3)); ctx.closePath(); ctx.fillStyle = D.lin(ctx, x - r, y - r, x + r, y + r, [[0, "#6fb0ee"], [1, "#1f6fc4"]]); ctx.fill(); ctx.strokeStyle = "#123f73"; ctx.lineWidth = 1.2; ctx.stroke(); ctx.restore(); }
    function trait(ctx, P, l, col){ ctx.strokeStyle = col; ctx.lineWidth = l; ctx.beginPath(); P.forEach(function(q, i){ if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.stroke(); }
    /* niveau 0 : le grêle, un tube replié en lacets */
    function chemin(w){ var wr = w - (w < 420 ? 108 : 150), P = [], r, i, y, sg = 9; for (r = 0; r < 4; r++){ y = -82 + r * 54; var d = r % 2 ? -1 : 1, n = Math.round(wr / sg); for (i = 0; i <= n; i++) P.push([d * (-wr / 2 + wr * i / n), y]); if (r < 3) for (i = 1; i < 10; i++){ var a = -PI / 2 + PI * i / 10; P.push([d * (wr / 2 + 27 * Math.cos(a)), y + 27 + 27 * Math.sin(a)]); } } var s = 0; P[0].push(0); for (i = 1; i < P.length; i++){ s += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); P[i].push(s); } P.L = s; return P; }
    function niv0(ctx, w, dk){ var P = chemin(w), sF = P.L * L.value / 7, Q = P.filter(function(p){ return p[2] <= sF; }), i, a = "#e2958a", dec = st.drag && st.drag.n === 0 && GE.dec != null ? GE.dec : (82 - Q[Q.length - 1][1]) / 2 - 4; GE.dec = dec; P.forEach(function(p){ p[1] += dec; }); ctx.lineJoin = "round"; ctx.lineCap = "butt"; ctx.save(); ctx.shadowColor = "rgba(90,30,25,.3)"; ctx.shadowBlur = 8; ctx.shadowOffsetY = 4; trait(ctx, Q, 36, D.shade(a, -0.42)); ctx.restore(); trait(ctx, Q, 33, D.shade(a, -0.12)); trait(ctx, Q.map(function(p){ return [p[0], p[1] - 2]; }), 25, a); trait(ctx, Q.map(function(p){ return [p[0], p[1] - 5]; }), 13, D.shade(a, 0.28)); trait(ctx, Q.map(function(p){ return [p[0], p[1] - 8]; }), 4, "rgba(255,255,255,.5)");
      /* contractions qui avancent */
      for (i = 3; i < Q.length - 3; i++){ var u = Math.sin(Q[i][2] / 34 - st.T * 2.4); if (u > 0.55){ var dx = Q[i + 1][0] - Q[i - 1][0], dy = Q[i + 1][1] - Q[i - 1][1], n = Math.hypot(dx, dy) || 1; ctx.strokeStyle = "rgba(120,40,35," + (0.26 * (u - 0.55) / 0.45).toFixed(3) + ")"; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(Q[i][0] - dy / n * 16, Q[i][1] + dx / n * 16); ctx.lineTo(Q[i][0] + dy / n * 16, Q[i][1] - dx / n * 16); ctx.stroke(); } }
      function bout(p, q){ var an = Math.atan2(q[1] - p[1], q[0] - p[0]); ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(an); ctx.beginPath(); ctx.ellipse(0, 0, 7, 17.5, 0, 0, 7); ctx.fillStyle = "#f0b8ac"; ctx.fill(); ctx.strokeStyle = D.shade(a, -0.42); ctx.lineWidth = 1.6; ctx.stroke(); ctx.beginPath(); ctx.ellipse(0, 0, 4.4, 12.5, 0, 0, 7); ctx.fillStyle = "#8d3a36"; ctx.fill(); ctx.restore(); } bout(Q[0], Q[1]); bout(Q[Q.length - 1], Q[Q.length - 2]);
      var E = Q[Q.length - 1]; return {F: [0, -28 + dec], h: [E[0], E[1]], P: P}; }
    /* niveau 1 : tube coupé en long, plis circulaires (hauteur h, pas d = 46 px = 7,4 mm : facteur 1 + 2h/d) */
    function niv1(ctx, w, dk){ var R = 78, h = 23 * (f1.value - 1), d = 46, n = Math.ceil(w / 2 / d) + 1, i, x, b, a = "#eba597", ep = 26, y0 = 2; ctx.fillStyle = D.lin(ctx, 0, y0 - R, 0, y0 + R, [[0, "#b9695d"], [0.2, "#dc9487"], [0.5, "#f1b9ac"], [0.8, "#dc9487"], [1, "#b0604f"]]); ctx.fillRect(-w / 2 - 60, y0 - R, w + 120, 2 * R);
      if (h > 1) for (i = -n; i <= n; i++){ x = i * d; var e1 = 6.6, bo = 13; ctx.beginPath(); ctx.moveTo(x - e1, y0 - R); ctx.quadraticCurveTo(x - e1 + bo, y0, x - e1, y0 + R); ctx.lineTo(x + e1 + 5, y0 + R); ctx.quadraticCurveTo(x + e1 + bo + 9, y0, x + e1 + 5, y0 - R); ctx.closePath(); ctx.fillStyle = "rgba(120,45,38," + (0.3 * h / 46).toFixed(3) + ")"; ctx.fill(); ctx.beginPath(); ctx.moveTo(x - e1, y0 - R); ctx.quadraticCurveTo(x - e1 + bo, y0, x - e1, y0 + R); ctx.lineTo(x + e1, y0 + R); ctx.quadraticCurveTo(x + e1 + bo, y0, x + e1, y0 - R); ctx.closePath(); ctx.save(); ctx.globalAlpha *= Math.min(1, h / 14); ctx.fillStyle = D.lin(ctx, x - e1, 0, x + e1 + 8, 0, [[0, "#cf8073"], [0.45, "#f9d2c7"], [1, "#d58b7e"]]); ctx.fill(); ctx.restore(); }
      [-1, 1].forEach(function(s){ var yw = y0 + s * R; ctx.beginPath(); ctx.moveTo(-w / 2 - 60, yw + s * ep); ctx.lineTo(-w / 2 - 60, yw); for (i = -n; i <= n; i++){ x = i * d; if (h > 1){ ctx.lineTo(x - 9, yw); ctx.quadraticCurveTo(x - 6, yw, x - 6, yw - s * Math.min(5, h * 0.3)); ctx.lineTo(x - 5.5, yw - s * Math.max(0, h - 5.5)); ctx.quadraticCurveTo(x - 5, yw - s * h, x, yw - s * h); ctx.quadraticCurveTo(x + 5, yw - s * h, x + 5.5, yw - s * Math.max(0, h - 5.5)); ctx.lineTo(x + 6, yw - s * Math.min(5, h * 0.3)); ctx.quadraticCurveTo(x + 6, yw, x + 9, yw); } } ctx.lineTo(w / 2 + 60, yw); ctx.lineTo(w / 2 + 60, yw + s * ep); ctx.closePath(); ctx.fillStyle = D.lin(ctx, 0, yw - s * 40, 0, yw + s * ep, [[0, "#fbd9cf"], [0.62, "#f3bdb0"], [1, "#d98d7f"]]); ctx.fill(); ctx.strokeStyle = "#97473c"; ctx.lineWidth = 1.6; ctx.stroke();
        D.line(ctx, [[-w / 2 - 60, yw + s * 13], [w / 2 + 60, yw + s * 13]], "#c4685b", 5); D.line(ctx, [[-w / 2 - 60, yw + s * 20], [w / 2 + 60, yw + s * 20]], "#a94f45", 1.6, [7, 4]); });
      for (i = 0; i < 9; i++){ b = ((i * 0.618 + st.T * 0.035 * (1 + (i % 3) * 0.3)) % 1); hx(ctx, -w / 2 - 20 + b * (w + 40), y0 + (((i * 0.37) % 1) - 0.5) * Math.max(24, 2 * (R - h) - 26) + 3 * Math.sin(st.T * 1.3 + i), 5, 1); }
      return {F: [d, y0 + R - h * 0.62], h: [-d, y0 + R - h], y0: y0 + R}; }
    /* niveau 2 : villosités ; l'une est coupée : capillaires et chylifère */
    function doigt(ctx, x, y, r, h, sw, ton){ if (h < 1.5) return; var ht = Math.max(0.1, h - r), tx = x + sw, a = ton; ctx.beginPath(); ctx.moveTo(x - r * 1.12, y + 2); ctx.bezierCurveTo(x - r, y - ht * 0.4, tx - r, y - ht * 0.7, tx - r, y - ht); ctx.bezierCurveTo(tx - r, y - ht - Math.min(r, h) * 1.3, tx + r, y - ht - Math.min(r, h) * 1.3, tx + r, y - ht); ctx.bezierCurveTo(tx + r, y - ht * 0.7, x + r, y - ht * 0.4, x + r * 1.12, y + 2); ctx.closePath(); ctx.fillStyle = D.lin(ctx, x - r, 0, x + r, 0, [[0, D.shade(a, -0.2)], [0.32, D.shade(a, 0.42)], [0.6, a], [1, D.shade(a, -0.32)]]); ctx.fill(); ctx.strokeStyle = D.shade(a, -0.45); ctx.lineWidth = 1.1; ctx.stroke(); }
    function niv2(ctx, w, dk){ var K = 13.2, H = K * (f2.value - 1), i, j, x, y, s, r = 17, yb = 60, xc = w < 420 ? 6 : 24; ctx.fillStyle = D.lin(ctx, 0, 8, 0, yb, [[0, "#c77f72"], [1, "#eba99b"]]); ctx.fillRect(-w / 2 - 60, 10, w + 120, yb - 8); ctx.fillStyle = D.lin(ctx, 0, -10, 0, 14, [[0, dk ? "rgba(199,127,114,0)" : "rgba(199,127,114,0)"], [1, "#c77f72"]]); ctx.fillRect(-w / 2 - 60, -10, w + 120, 22);
      for (j = 0; j < 3; j++){ s = 0.66 + 0.12 * j; y = 14 + j * 16; for (i = -14; i <= 14; i++){ x = (i + (j % 2 ? 0.5 : 0)) * 42 * s; if (Math.abs(x) > w / 2 + 30) continue; if (H < 2){ ctx.fillStyle = "rgba(150,70,60,.16)"; ctx.beginPath(); ctx.ellipse(x, y, 9 * s, 3.4 * s, 0, 0, 7); ctx.fill(); } doigt(ctx, x, y, r * s, H * s, 3 * Math.sin(st.T * 1.5 + i * 0.9 + j) * s * H / 118, D.mix("#c9786b", "#eba295", j / 2)); } }
      /* coupe de la paroi, devant */
      ctx.fillStyle = D.lin(ctx, 0, yb, 0, 150, [[0, "#f6c7bb"], [0.55, "#eeb0a2"], [1, "#d58a7c"]]); ctx.fillRect(-w / 2 - 60, yb, w + 120, 100); D.line(ctx, [[-w / 2 - 60, yb], [w / 2 + 60, yb]], "#97473c", 1.6);
      for (i = -8; i <= 8; i++){ x = xc + i * 44; if (Math.abs(x) > w / 2 + 40 || i === 0) continue; doigt(ctx, x, yb + 1, r, H, 3 * Math.sin(st.T * 1.5 + i * 1.3) * H / 118, "#eea99c"); }
      /* vaisseaux de la paroi */
      ctx.lineCap = "round"; ctx.lineJoin = "round"; var ya = yb + 23; [[ya, "#c8372d"], [ya + 13, "#3f63b8"]].forEach(function(z){ D.line(ctx, [[-w / 2 - 60, z[0]], [w / 2 + 60, z[0]]], D.shade(z[1], -0.3), 7); D.line(ctx, [[-w / 2 - 60, z[0]], [w / 2 + 60, z[0]]], z[1], 4.6); }); D.line(ctx, [[-w / 2 - 60, ya + 26], [w / 2 + 60, ya + 26]], "#a67a10", 7); D.line(ctx, [[-w / 2 - 60, ya + 26], [w / 2 + 60, ya + 26]], "#f0c342", 4.6);
      /* villosité coupée */
      var rc = 22, top = yb - H, hh = Math.max(0, H - rc), n, q; if (H > 3){ ctx.beginPath(); ctx.moveTo(xc - rc, yb + 8); ctx.lineTo(xc - rc, yb - hh); ctx.bezierCurveTo(xc - rc, yb - hh - Math.min(rc, H) * 1.32, xc + rc, yb - hh - Math.min(rc, H) * 1.32, xc + rc, yb - hh); ctx.lineTo(xc + rc, yb + 8); ctx.closePath(); ctx.save(); ctx.shadowColor = "rgba(70,20,15,.35)"; ctx.shadowBlur = 7; ctx.fillStyle = "#fbe3da"; ctx.fill(); ctx.restore(); ctx.strokeStyle = "#97473c"; ctx.lineWidth = 1.6; ctx.stroke();
        /* une seule couche de cellules */
        n = Math.floor((hh + 4) / 9); ctx.lineWidth = 1; ctx.strokeStyle = "rgba(151,71,60,.65)"; ctx.beginPath(); for (i = 0; i <= n; i++) [-1, 1].forEach(function(s){ ctx.moveTo(xc + s * rc, yb - i * 9); ctx.lineTo(xc + s * (rc - 7.5), yb - i * 9); }); for (i = 1; i < 9; i++){ q = PI + PI * i / 9; ctx.moveTo(xc + rc * Math.cos(q), yb - hh + Math.min(rc, H) * Math.sin(q)); ctx.lineTo(xc + (rc - 7.5) * Math.cos(q), yb - hh + (Math.min(rc, H) - 7.5) * Math.sin(q)); } ctx.stroke(); for (i = 0; i < n; i++) [-1, 1].forEach(function(s){ D.disc(ctx, xc + s * (rc - 4), yb - i * 9 - 4.5, 1.9, "#7b4a86"); });
        if (hh > 8){ D.line(ctx, [[xc - rc + 7.5, yb + 4], [xc - rc + 7.5, yb - hh]], "rgba(151,71,60,.65)", 1); D.line(ctx, [[xc + rc - 7.5, yb + 4], [xc + rc - 7.5, yb - hh]], "rgba(151,71,60,.65)", 1); } }
      /* anse capillaire et chylifère */
      var tp = yb - Math.max(0, H - 11); function anse(col, l){ ctx.lineWidth = l; ctx.beginPath(); ctx.moveTo(xc - 10, ya); ctx.lineTo(xc - 10, tp + 8); ctx.quadraticCurveTo(xc - 9, tp, xc, tp); ctx.strokeStyle = col[0]; ctx.stroke(); ctx.beginPath(); ctx.moveTo(xc, tp); ctx.quadraticCurveTo(xc + 9, tp, xc + 10, tp + 8); ctx.lineTo(xc + 10, ya + 13); ctx.strokeStyle = col[1]; ctx.stroke(); }
      if (H > 16){ ctx.lineWidth = 1.5; ctx.strokeStyle = "#a5488a"; ctx.beginPath(); for (y = yb - 4; y > tp + 14; y -= 13){ ctx.moveTo(xc - 10, y); ctx.quadraticCurveTo(xc, y - 7, xc + 10, y - 3); } ctx.stroke(); anse(["#8a211b", "#26417f"], 5); anse(["#e0564b", "#5a80d6"], 3); D.line(ctx, [[xc, ya + 26], [xc, tp + 14]], "#a67a10", 5.6); D.line(ctx, [[xc, ya + 26], [xc, tp + 14]], "#f0c342", 3.4); }
      /* nutriments absorbés */
      if (H > 16) for (i = 0; i < 7; i++){ var u = (st.T * 0.16 + i / 7) % 1, sd = i % 2 ? 1 : -1, yv = D.lerp(tp + 12, yb - 12, (i * 0.37) % 1), X, Y; if (u < 0.5){ q = u / 0.5; X = D.lerp(xc + sd * (42 + 14 * (i % 3)), xc + sd * 10, D.ease(q)); Y = D.lerp(top - 34 + 8 * (i % 3), yv, D.ease(q)); } else { q = (u - 0.5) / 0.5; X = xc + 10; Y = D.lerp(yv, ya + 13, q); if (q > 0.72){ X += (q - 0.72) * 170; Y = ya + 13; } if (sd < 0) X = q < 0.16 ? D.lerp(xc - 10, xc + 10, q / 0.16) : X; } hx(ctx, X, Y, 4.4, Math.min(1, u * 9, (1 - u) * 9)); }
      if (H < 90) for (i = 0; i < 12; i++){ var hz = yb - 122 + ((i * 0.618) % 1) * Math.max(6, 100 - H); hx(ctx, -w / 2 - 20 + ((i * 0.7548 + st.T * (0.03 + 0.012 * (i % 3))) % 1) * (w + 40), hz + 4 * Math.sin(st.T * 1.2 + i * 1.7), 5, D.u(H, 90, 50)); }
      if (H < 100 && st.z > 1.95 && st.z < 2.05){ var yn = yb - 9 * K; D.line(ctx, [[-w / 2 + 12, yn], [w / 2 - 12, yn]], dk ? "#7fb0ee" : "#1a5fa8", 1.6, [6, 5]); }
      var xh = xc - 44 * (w < 420 ? 2 : 3); return {F: [xc + 91, Math.min(yb - 8, yb - H * 0.55)], h: [xh + 3 * Math.sin(st.T * 1.5 - (w < 420 ? 2 : 3) * 1.3) * H / 118, yb - H], y0: yb, k: K, xc: xc, ya: ya}; }
    /* niveau 3 : le haut d'une cellule ; microvillosité : 1 µm × 0,1 µm = 105 × 10,5 px, tous les 13,6 px */
    function niv3(ctx, w, dk){ var K = 105 / 19, H = K * (f3.value - 1), y0 = 42, p = 13.6, n = Math.ceil(w / 2 / p) + 2, i, x, xj = w < 420 ? 66 : 120; ctx.fillStyle = D.lin(ctx, 0, y0, 0, 150, [[0, "#f8d3c8"], [1, "#eeb4a6"]]); ctx.fillRect(-w / 2 - 60, y0, w + 120, 130);
      function mv(x, y, r, h, a){ if (h < 1) return; var t = Math.max(0.1, h - r), sw = 1.6 * Math.sin(st.T * 1.7 + x * 0.05) * h / 105; ctx.beginPath(); ctx.moveTo(x - r - 1.2, y + 1); ctx.quadraticCurveTo(x - r, y - 1, x - r, y - Math.min(4, t)); ctx.lineTo(x - r + sw, y - t); ctx.bezierCurveTo(x - r + sw, y - t - Math.min(r, h) * 1.3, x + r + sw, y - t - Math.min(r, h) * 1.3, x + r + sw, y - t); ctx.lineTo(x + r, y - Math.min(4, t)); ctx.quadraticCurveTo(x + r, y - 1, x + r + 1.2, y + 1); ctx.closePath(); ctx.fillStyle = a[0]; ctx.fill(); ctx.strokeStyle = a[1]; ctx.lineWidth = 1.2; ctx.stroke(); if (a[2] && h > 14){ D.line(ctx, [[x - 1.7, y + 12], [x - 1.7 + sw, y - t]], a[2], 0.9); D.line(ctx, [[x + 1.7, y + 12], [x + 1.7 + sw, y - t]], a[2], 0.9); } }
      for (i = -n; i <= n; i++) mv((i + 0.5) * p, y0 - 6, 4.8, H * 0.94, ["#cf8a7d", "#a8594c", null]);
      for (i = 0; i < 16; i++){ var u = (st.T * (0.1 + 0.02 * (i % 4)) + i * 0.618) % 1, yy = D.lerp(-122, y0 + 74, u), xx = -w / 2 + ((i * 0.7548) % 1) * w + 7 * Math.sin(st.T * 0.9 + i * 2); if (yy < y0 - H) hx(ctx, xx, yy, 5, Math.min(1, u * 8)); else { xx = Math.round(xx / p - 0.5) * p + p / 2; hx(ctx, xx, yy, 3.6, Math.min(1, (1 - u) * 5)); } }
      for (i = -n; i <= n; i++){ x = i * p; mv(x, y0, 5.25, H, [D.lin(ctx, x - 5, 0, x + 5, 0, [[0, "#e49a8c"], [0.35, "#fde3db"], [1, "#db8d7f"]]), "#97473c", "rgba(120,50,110,.5)"]); }
      D.line(ctx, [[-w / 2 - 60, y0 + 1], [w / 2 + 60, y0 + 1]], "#97473c", 1.8); ctx.fillStyle = "rgba(120,50,110,.13)"; ctx.fillRect(-w / 2 - 60, y0 + 2, w + 120, 12);
      /* limite entre deux cellules, mitochondries */
      D.line(ctx, [[xj, y0], [xj - 3, y0 + 40], [xj + 2, 150]], "#97473c", 3.4); D.line(ctx, [[xj, y0 + 2], [xj - 3, y0 + 40], [xj + 2, 150]], "#fbe3da", 1.2); [[-w / 2 + 34, 100, 0.3], [xj + 46, 84, -0.5], [xj - 38, 76, 0.2]].forEach(function(q){ ctx.save(); ctx.translate(q[0], q[1]); ctx.rotate(q[2]); D.rr(ctx, -19, -8, 38, 16, 8); ctx.fillStyle = "#d9836a"; ctx.fill(); ctx.strokeStyle = "#8f3f2c"; ctx.lineWidth = 1.4; ctx.stroke(); ctx.strokeStyle = "#f7cdbd"; ctx.lineWidth = 1.8; ctx.beginPath(); for (var a = -13; a <= 13; a += 5.2){ ctx.moveTo(a, -5); ctx.lineTo(a + 2, 4); } ctx.stroke(); ctx.restore(); });
      var xh = -Math.round((w < 420 ? 82 : 150) / p) * p; return {F: [0, 0], h: [xh + 1.6 * Math.sin(st.T * 1.7 + xh * 0.05) * H / 105, y0 - H], y0: y0, k: K}; }
    var NV = [niv0, niv1, niv2, niv3];
    /* personne debout, 1,70 m : échelle de la surface dépliée */
    function personne(ctx, x, y, h, col){ var u = h / 1.7; ctx.save(); ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.strokeStyle = ctx.fillStyle = col; D.disc(ctx, x, y - 1.575 * u, 0.125 * u, col); D.rr(ctx, x - 0.2 * u, y - 1.41 * u, 0.4 * u, 0.62 * u, 0.1 * u); ctx.fill(); [[-1, 0], [1, 0]].forEach(function(s){ ctx.lineWidth = 0.1 * u; ctx.beginPath(); ctx.moveTo(x + s[0] * 0.19 * u, y - 1.33 * u); ctx.lineTo(x + s[0] * 0.27 * u, y - 1.02 * u); ctx.lineTo(x + s[0] * 0.27 * u, y - 0.76 * u); ctx.stroke(); ctx.lineWidth = 0.155 * u; ctx.beginPath(); ctx.moveTo(x + s[0] * 0.105 * u, y - 0.84 * u); ctx.lineTo(x + s[0] * 0.115 * u, y - 0.08 * u); ctx.stroke(); }); ctx.restore(); }
    function render(dt){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), dem = demo.on, t = demo.t, S1 = tot(), fac = v1() * v2() * v3(), i;
      if (!dem){ var zc = +zo.value, d = zc - st.z; st.z = Math.abs(d) < 0.004 ? zc : st.z + D.clamp(d, -1, 1) * Math.min(1, dt * 5.5); var a1 = Math.sqrt(S1); st.a = Math.abs(a1 - st.a) < 0.002 ? a1 : D.lerp(a1, st.a, Math.exp(-dt / 0.14)); }
      var n = Math.min(3, Math.floor(st.z + 1e-6)), fr = st.z - n, nn = Math.round(st.z), calme = Math.abs(st.z - nn) < 0.03, F0 = [L.value, v1(), v2(), v3()];
      /* ---- bandeau ---- */
      if (dem){ var h = titre(t); D.head(ctx, W, h[1], h[2], null); }
      else D.head(ctx, W, [[m2(S1), D.GREEN], [fac === 1 ? " : tube lisse" : " : surface × " + D.nz(fac, 1), D.INK]], [["glisse le bout du tube pour changer sa longueur", "glisse le bout du tube"], ["glisse la poignée : plus de plis ou paroi lisse", "glisse la poignée d'un pli"], ["glisse la poignée : villosités hautes ou aplaties", "glisse la poignée d'une villosité"], ["glisse la poignée : allonge les microvillosités", "glisse la poignée d'un repli"]][nn]);
      /* ---- scène : la loupe ---- */
      var X0 = 10, Y0 = 90, w = W - 20, HS = 298, cx = W / 2, cy = Y0 + HS / 2, eR = D.ease(fr), R0 = 33, RF = Math.hypot(w, HS) / 2 + 4, R = R0 * Math.pow(RF / R0, eR), kz = 0.3 * Math.pow(1 / 0.3, eR), r0, r1; D.card(ctx, X0, Y0, w, HS);
      D.raw(ctx, function(){ ctx.save(); D.rr(ctx, X0 + 1, Y0 + 1, w - 2, HS - 2, 11); ctx.clip(); function fond(m){ ctx.fillStyle = m === 0 ? (dk ? "#1a2942" : "#f4f7fb") : (dk ? "#2c2a2c" : "#fdf5e8"); ctx.fillRect(-w, -HS, 2 * w, 2 * HS); }
        ctx.save(); ctx.translate(cx, cy); if (fr < 0.004){ fond(n); r0 = NV[n](ctx, w, dk); } else { var tmp = GE["F" + n] || [0, 0]; ctx.translate(tmp[0] * (1 - eR), tmp[1] * (1 - eR)); ctx.scale(kz / 0.3, kz / 0.3); ctx.translate(-tmp[0], -tmp[1]); fond(n); r0 = NV[n](ctx, w, dk); } ctx.restore(); GE["F" + n] = r0.F; GE.lens = null;
        if (n < 3){ var fx = cx + r0.F[0] * (1 - eR), fy = cy + r0.F[1] * (1 - eR); ctx.save(); ctx.save(); ctx.shadowColor = "rgba(15,27,45,.45)"; ctx.shadowBlur = 10; ctx.shadowOffsetY = 3; D.disc(ctx, fx, fy, R + 3, "#33435c"); ctx.restore(); ctx.beginPath(); ctx.arc(fx, fy, R, 0, 7); ctx.clip(); ctx.translate(fx, fy); ctx.scale(kz, kz); fond(n + 1); r1 = NV[n + 1](ctx, w, dk); ctx.restore(); GE["F" + (n + 1)] = r1.F;
          ctx.strokeStyle = "#33435c"; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(fx, fy, R + 1, 0, 7); ctx.stroke(); ctx.strokeStyle = "rgba(255,255,255,.75)"; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.arc(fx, fy, R - 1.6, 0, 7); ctx.stroke(); if (fr < 0.004){ GE.lens = [fx, fy, R]; D.line(ctx, [[fx + R * 0.74, fy + R * 0.74], [fx + R * 1.22, fy + R * 1.22]], "#33435c", 8); D.line(ctx, [[fx + R * 0.9, fy + R * 0.9], [fx + R * 1.2, fy + R * 1.2]], "#64789a", 3.4); } }
        ctx.restore(); });
      var ac = calme ? 1 : Math.max(0, 1 - Math.abs(st.z - nn) * 6), Rn = fr > 0.5 ? r1 : r0; GE.h = null;
      ctx.save(); ctx.globalAlpha = Math.max(0.001, ac); if (ac > 0.02){
        D.tag(ctx, nn === 0 ? "intestin grêle : " + D.nz(L.value, 1) + " m" : NOM[nn] + " : × " + D.nz(F0[nn], 1), 20, Y0 + 20, {s: 14.5, c: CF[nn], a: "left"});
        if (nn === 0){ D.tag(ctx, D.pick(ctx, ["diamètre 2,5 cm ; longueur raccourcie sur le dessin", "diamètre 2,5 cm (dessin raccourci)"], 13, 700, W - 60), W / 2, Y0 + HS - 18, {s: 13, c: D.MUT}); }
        else { var bl = [0, 62, 60, 52][nn], bt = ["", "1 cm", "0,5 mm", "0,5 µm"][nn], yb = Y0 + HS - 16, wb = bl + D.tw(ctx, bt, 13, 800) + 26; D.raw(ctx, function(){ D.rr(ctx, 18, yb - 11, wb, 22, 11); ctx.fillStyle = dk ? D.N.tag : "rgba(255,255,255,.94)"; ctx.fill(); }); D.line(ctx, [[27, yb], [27 + bl, yb]], D.INK, 2.6); D.line(ctx, [[27, yb - 4], [27, yb + 4]], D.INK, 2); D.line(ctx, [[27 + bl, yb - 4], [27 + bl, yb + 4]], D.INK, 2); D.T(ctx, bt, 27 + bl + 7, yb, {s: 13, w: 800, a: "left"}); }
        if (nn === 2){ D.tag(ctx, "sang", W - 20, cy + Rn.ya + 6, {s: 13, c: D.RED, a: "right"}); D.tag(ctx, "lymphe (chylifère)", W - 20, cy + Rn.ya + 32, {s: 13, c: D.OTX, a: "right"}); }
        if (nn === 2 && f2.value < 8.5) D.tag(ctx, D.pick(ctx, ["hauteur normale (× 10)", "normale (× 10)"], 13, 800, W * 0.5), W - 20, cy + 60 - 9 * 13.2 - 15, {s: 13, c: CF[2], a: "right"});
        if (nn === 3) D.tag(ctx, D.pick(ctx, ["une cellule de la paroi, sa voisine à droite", "cellules de la paroi"], 13, 700, W - 220), W - 20, Y0 + HS - 16, {s: 13, c: "#7a3a28", a: "right"}); }
      if (nn > 0 && calme && !dem){ var wr = D.tag(ctx, "‹ reculer", W - 20, Y0 + 20, {s: 13.5, c: D.INK, a: "right"}); GE.rec = [W - 20 - wr, Y0 + 8, W - 20, Y0 + 32]; } else GE.rec = null; ctx.restore();
      if (calme && ac > 0.9){ var hp = [cx + Rn.h[0], cy + Rn.h[1]]; GE.h = hp; GE.y0 = cy + (Rn.y0 || 0); GE.k2 = GE.k3 = Rn.k; if (nn === 0) GE.arc = function(p){ var b = 1e9, s = 0; Rn.P.forEach(function(q){ var z = Math.hypot(q[0] + cx - p.x, q[1] + cy - p.y); if (z < b){ b = z; s = q[2]; } }); return s / Rn.P.L; };
        if (!dem){ D.dot(ctx, hp[0], hp[1], CF[nn] === D.INK ? D.BLUE : CF[nn], 8); if (!st.drag) D.appel(ctx, hp[0], hp[1], 11, CF[nn] === D.INK ? D.BLUE : CF[nn], st.T); if (nn < 3 && GE.lens) D.appel(ctx, GE.lens[0], GE.lens[1], R0 + 5, D.ORANGE, st.T + 0.5); } }
      /* ---- la paroi dépliée, à l'échelle ---- */
      var Y1 = 396; D.card(ctx, 10, Y1, W - 20, 214); var a = st.a * Math.sqrt(st.dep), am = Math.max(0.56, a), es = Math.min((W - 74) / (1.42 * am + 1.5), 112 / Math.max(1.8, 0.5 * am)), yf = Y1 + 168, xl = W / 2 - (1.42 * am + 1.5) * es / 2 + 1.25 * es, KX = 0.42, KY = 0.5; function P(x, z){ return [xl + (x + KX * z) * es, yf - z * KY * es]; }
      D.raw(ctx, function(){ ctx.save(); D.rr(ctx, 11, Y1 + 1, W - 22, 212, 11); ctx.clip(); var gm = es > 7 ? 1 : 5, z1 = 122 / (KY * es), g = dk ? "rgba(130,160,210,.2)" : "rgba(19,35,58,.09)", N = Math.ceil(W / es); ctx.strokeStyle = g; ctx.lineWidth = 1; ctx.beginPath(); for (i = -N; i <= N * 1.6; i += gm){ var p0 = P(i, -0.4), p1 = P(i, z1); ctx.moveTo(p0[0], p0[1]); ctx.lineTo(p1[0], p1[1]); } for (i = 0; i <= z1; i += gm){ ctx.moveTo(0, P(0, i)[1]); ctx.lineTo(W, P(0, i)[1]); } ctx.stroke();
        if (a > 0.02){ var A = P(0, 0), B = P(a, 0), C = P(a, a), E = P(0, a), ep = 5; ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(B[0], B[1]); ctx.lineTo(C[0], C[1]); ctx.lineTo(C[0], C[1] + ep); ctx.lineTo(B[0], B[1] + ep); ctx.lineTo(A[0], A[1] + ep); ctx.closePath(); ctx.save(); ctx.shadowColor = "rgba(60,20,15,.35)"; ctx.shadowBlur = 8; ctx.shadowOffsetY = 4; ctx.fillStyle = "#b9695d"; ctx.fill(); ctx.restore(); ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(B[0], B[1]); ctx.lineTo(C[0], C[1]); ctx.lineTo(E[0], E[1]); ctx.closePath(); ctx.fillStyle = D.lin(ctx, A[0], A[1], C[0], C[1], [[0, "#f6c3b6"], [0.5, "#f0ab9c"], [1, "#df9080"]]); ctx.fill(); ctx.strokeStyle = "#97473c"; ctx.lineWidth = 1.4; ctx.stroke();
          ctx.strokeStyle = "rgba(151,71,60,.45)"; ctx.lineWidth = 1; ctx.beginPath(); for (i = 1; i < a; i++){ var q = P(i, 0), r = P(i, a); ctx.moveTo(q[0], q[1]); ctx.lineTo(r[0], r[1]); q = P(0, i); r = P(a, i); ctx.moveTo(q[0], q[1]); ctx.lineTo(r[0], r[1]); } ctx.stroke(); }
        var pp = P(-0.72, 0); personne(ctx, pp[0], pp[1] + 2, 1.7 * es, dk ? "#9fb2cf" : "#4c6181"); ctx.restore(); });
      if (dem && st.dep < 0.12) D.T(ctx, "?", P(0.75, 0.3)[0], yf - 32, {s: 58, w: 800, c: "#b4472f"});
      D.T(ctx, "la paroi dépliée", 22, Y1 + 18, {s: 13.5, w: 800, a: "left"}); D.T(ctx, "1 carreau = 1 m²", W - 22, Y1 + 18, {s: 13, w: 700, a: "right", c: D.MUT});
      var bas = [["0" + D.fx(s0(), 2).slice(1) + " m²", D.INK]]; F0.slice(1).forEach(function(f, i){ bas.push([" × " + D.nz(f, 1), CF[i + 1]]); }); if (st.dep > 0.9){ var sig = " ≈ "; bas.push([sig + m2(S1), D.GREEN]); D.seg(ctx, bas, W / 2, Y1 + 195, mob ? 15 : 17, "center"); }
      V.end();
      /* ---- cases et note ---- */
      var vu = !dem || t >= 1.6; ro.set(0, vu ? D.fx(s0(), 2) + " m²" : "?"); ro.set(1, vu ? m2(S1) : "?"); ro.set(2, vu ? "× " + D.nz(fac, 1) : "?"); ro.set(3, dem && t < 14.2 ? "?" : peau(S1));
      var fin = " Estimations réelles : de 30 à 250 m² selon la méthode de mesure. Le carré, ses carreaux et la personne (1,70 m) sont à la même échelle."; if (dem) nt("Le même morceau de paroi, vu de plus en plus près. En bas, toute la paroi du grêle dépliée en un carré." + fin);
      else nt((fac === 1 ? "Paroi lisse : " + m2(S1) + ", à peine une serviette de toilette. Ajoute des replis !" : "Facteurs : " + D.nz(f1.value, 1) + " × " + D.nz(f2.value, 0) + " × " + D.nz(f3.value, 0) + " = " + D.nz(fac, 1) + ". Carré déplié : " + D.fx(Math.sqrt(S1), 1) + " m de côté. " + (f2.value <= 3 && f1.value * f3.value > 1 ? "Villosités aplaties (c'est le cas dans la maladie cœliaque) : les nutriments sont moins bien absorbés." : "La longueur de l'intestin, elle, n'a pas changé.")) + fin, f2.value <= 3 && fac > 1 ? "warn" : "ok");
    }
    function peau(v){ var q = v / 1.8; return D.fx(q, q < 9.95 ? 1 : 0) + " fois"; }
    start(); k.draw(function(){ render(0); });
    k.loop(function(){ var dt = tick(); st.T += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } render(dt); }).play();
  }
});
})();
/* </v8 b3-c04-surface-intestin> */

/* ===== 2 · Glucose dans le sang ===== */
/* <v8 b3-c04-glycemie> */
(function(){
var D = SFA.LX8;
/* refonte vague 8 (31/12/2026) : le glucose du repas quitte l'intestin, circule dans le sang, puis se range dans le foie et le muscle ; 1 hexagone = 1 g ; la courbe se trace en même temps */
var VOL = 15, TM = 300;
SFA.sim({
  id: "b3-c04-glycemie", ch: "c04", tag: "Modèle chiffré",
  titre: "Après le repas : où va le glucose ?",
  resume: "50 g de glucose passent dans le sang, puis se rangent dans le foie et les muscles : suis-les, et regarde la glycémie se tracer.",
  but: "Un hexagone = 1 g de glucose. Suis-le de l'intestin au sang, puis au foie et au muscle. Clique l'intestin pour changer de repas, le pancréas pour changer la régulation, et fais glisser le point de la courbe pour remonter le temps.",
  aRetenir: "Le glucose absorbé par l'intestin grêle passe dans le sang (veine porte, puis foie). La glycémie monte, puis redescend : sous l'action de l'insuline, libérée par le pancréas, le glucose est mis en réserve (glycogène du foie et des muscles) ou utilisé par les cellules. À jeun, la glycémie normale est d'environ 0,7 à 1,1 g/L ; au-dessus de 1,26 g/L à jeun, mesuré deux fois, on parle de diabète.",
  piege: "Boisson sucrée : pic haut et rapide ; repas riche en fibres : montée plus lente et plus basse, pour la même quantité de glucose. Le glucose ne disparaît pas : il est rangé ou consommé. Et le seuil de 1,26 g/L ne vaut qu'à jeun : dépasser cette valeur juste après un repas est normal. (Modèle simplifié, valeurs d'exemple.)",
  build: function(k, S){
    var c = k.canvas(620, {studio: true}), V = D.view(c, 620), tick = D.clock(), GE = {}, TF = 29.6, GLU = "#1f6fc4", INS = "#f0b414";
    var st = {T: 0, t: 0, play: false, drag: false, y1: 2, arr: 1, P: null};
    var A = k.slider("Glucose absorbé au repas", 0, 100, 5, 50, "g", relance);
    var v = k.seg("Type de repas", [[20, "Boisson sucrée (rapide)"], [60, "Riche en fibres (lent)"]], 20, relance);
    var reg = k.seg("Régulation", [["n", "Normale"], ["d", "Insuffisante (diabète)"]], "n", relance);
    var tm = k.slider("Temps après le repas", 0, TM, 1, 0, "min", function(z){ stop(); st.play = false; st.t = z; });
    k.button("Rejouer ce repas", relance, true);
    var demo = D.demo(k, start), ro = k.readouts(["Glycémie à cet instant", "Pic de glycémie", "Heure du pic", "Glucose rangé ou utilisé"]), nt = D.note(k);
    function stop(){ demo.stop(); st.arr = 1; }
    function relance(){ stop(); st.t = 0; tm.set(0); st.play = true; }
    function start(){ st.play = false; drive(0); }
    /* ---- modèle : absorption rapide ou lente, retrait d'autant plus fort que la glycémie dépasse sa valeur de base ---- */
    var MEM = {};
    function run(a, tau, r){ var key = a + "|" + tau + "|" + r; if (MEM[key]) return MEM[key]; var G0 = r === "n" ? 0.9 : 1.3, kb = r === "n" ? 0.02 : 0.005, be = r === "n" ? 0.12 : 0.018, dt = 0.25, G = G0, cl = 0, g = [], q = [], pk = G0, tp = 0;
      function sort(z){ var x = z - G0; return (kb + be * Math.max(0, x)) * x; } function f(t, z){ return a * t / (tau * tau) * Math.exp(-t / tau) / VOL - sort(z); }
      for (var i = 0; i <= TM * 4; i++){ var t = i * dt, k1 = f(t, G), k2 = f(t + dt / 2, G + dt / 2 * k1), k3 = f(t + dt / 2, G + dt / 2 * k2), k4 = f(t + dt, G + dt * k3), G1 = G + dt / 6 * (k1 + 2 * k2 + 2 * k3 + k4); g.push(G); q.push(cl); if (G > pk){ pk = G; tp = t; } cl += VOL * dt * (sort(G) + sort(G1)) / 2; G = G1; }
      return (MEM[key] = {g: g, q: q, pk: pk, tp: tp, G0: G0, a: a, tau: tau, r: r}); }
    function at(L, t){ var x = D.clamp(t, 0, TM) * 4, i = Math.min(TM * 4 - 1, Math.floor(x)); return D.lerp(L[i], L[i + 1], x - i); }
    function abso(R, t){ return R.a * (1 - (1 + t / R.tau) * Math.exp(-t / R.tau)); }
    var RN = run(50, 20, "n"), RF = run(50, 60, "n"), RD = run(50, 20, "d");
    /* ---- démo : tout se déduit du temps ---- */
    function drive(t){ A.set(50); v.set(t >= 14.3 && t < 21.2 ? 60 : 20); reg.set(t >= 21.2 ? "d" : "n");
      st.arr = D.ease(t < 14.3 ? D.u(t, 0.1, 1.3) : t < 21.2 ? D.u(t, 14.3, 15.2) : D.u(t, 21.2, 22.1));
      st.t = t < 5 ? RN.tp * D.u(t, 1.4, 5) : t < 14.3 ? D.lerp(RN.tp, 180, D.ease(D.u(t, 6.4, 11.2))) : t < 21.2 ? D.lerp(0, 180, D.u(t, 15.2, 20.4)) : D.lerp(0, TM, D.u(t, 22.1, 27)); tm.set(Math.round(st.t)); }
    var F2 = function(z){ return D.fx(z, 2); }, TPF = 15.2 + 5.2 * RF.tp / 180, TPD = 22.1 + 4.9 * RD.tp / TM;
    function titre(t){ return D.titre(t, [[0, "Où va le sucre d'une boisson ?", ["50 g de glucose arrivent dans l'intestin"]],
      [1.6, [["Il passe dans le sang", D.BLUE]], ["il traverse la paroi de l'intestin : la glycémie monte", "à travers la paroi de l'intestin"]],
      [5, [["Pic : " + F2(RN.pk) + " g/L à " + D.fx(RN.tp, 0) + " min", D.BLUE]], ["le pancréas libère de l'insuline dans le sang", "le pancréas libère de l'insuline"]],
      [7.6, "Foie et muscles le captent", ["l'insuline agit : le glucose s'y enchaîne en glycogène", "il s'y enchaîne en glycogène"]],
      [11.2, [["À 3 h : " + F2(at(RN.g, 180)) + " g/L", D.GREEN]], ["49 g sur 50 sont rangés ou utilisés : rien n'a disparu", "49 g sur 50 rangés ou utilisés"]],
      [14.3, "Et un repas riche en fibres ?", ["même quantité, 50 g, mais digérée plus lentement", "50 g aussi, mais digérés lentement"]],
      [TPF, [["Fibres : pic à " + F2(RF.pk) + " g/L", D.GREEN]], ["à " + D.fx(RF.tp, 0) + " min : plus bas et plus tard, le glucose arrive peu à peu", "à " + D.fx(RF.tp, 0) + " min : plus bas et plus tard"]],
      [21.2, "Et en cas de diabète ?", ["la boisson sucrée, avec trop peu d'insuline", "avec trop peu d'insuline"]],
      [TPD + 0.6, [["Diabète : pic à " + F2(RD.pk) + " g/L", D.RED]], ["le glucose reste dans le sang, il est rangé lentement", "le glucose reste dans le sang"]],
      [27, [["Diabète : encore " + F2(at(RD.g, TM)) + " g/L après 5 h", D.RED]], ["la glycémie reste trop haute", "la glycémie reste trop haute"]]]); }
    /* ---- gestes ---- */
    c.pointer(function(ty, z){ var p = V.pt(z), g = GE.ax, inG = g && D.inBox([g.L - 8, g.T - 8, g.R + 12, g.B + 14], p), inP = D.inBox(GE.pan, p, 6), inI = D.inBox(GE.int, p, 2);
      if (ty === "move"){ c.cv.style.cursor = inG ? "ew-resize" : inP || inI ? "pointer" : "default"; return; }
      if (ty === "down"){ if (inG){ stop(); st.play = false; st.drag = true; } else if (inP){ reg.set(reg.value === "n" ? "d" : "n"); relance(); } else if (inI){ v.set(+v.value === 20 ? 60 : 20); relance(); } }
      if (ty !== "up" && st.drag){ st.t = Math.round(D.clamp(g.ix(p.x), 0, TM)); tm.set(st.t); }
      if (ty === "up") st.drag = false; });
    /* ---- dessins ---- */
    var SP = {};
    function spr(kind, col){ var key = kind + col; if (SP[key]) return SP[key]; var q = document.createElement("canvas"), x = q.getContext("2d"), i; q.width = q.height = 64; x.translate(32, 32); x.beginPath(); if (kind === "h") for (i = 0; i < 6; i++) x.lineTo(28 * Math.cos(i * Math.PI / 3), 28 * Math.sin(i * Math.PI / 3)); else { x.moveTo(0, -29); x.lineTo(23, 0); x.lineTo(0, 29); x.lineTo(-23, 0); } x.closePath(); x.lineJoin = "round"; x.fillStyle = D.lin(x, -20, -26, 16, 26, [[0, D.shade(col, 0.45)], [0.5, col], [1, D.shade(col, -0.18)]]); x.fill(); x.lineWidth = 6; x.strokeStyle = D.shade(col, -0.45); x.stroke(); return (SP[key] = q); }
    function gl(ctx, x, y, r){ ctx.drawImage(spr("h", D.dk(ctx) ? "#5aa6f0" : GLU), x - r * 1.12, y - r * 1.12, r * 2.24, r * 2.24); }
    function ins(ctx, x, y, r){ ctx.drawImage(spr("d", INS), x - r * 1.1, y - r * 1.1, r * 2.2, r * 2.2); }
    /* circuit du sang : stade fermé ; s de 0 à 1, départ en bas au milieu, vers la gauche */
    function ring(g, s){ var L = g.x1 - g.x0 - 2 * g.r, q = Math.PI * g.r, P = 2 * L + 2 * q, d = ((s % 1) + 1) % 1 * P, cx0 = g.x0 + g.r, cx1 = g.x1 - g.r, a;
      if (d < L / 2) return [(cx0 + cx1) / 2 - d, g.yb, -1, 0]; d -= L / 2;
      if (d < q){ a = Math.PI / 2 + d / g.r; return [cx0 + g.r * Math.cos(a), (g.yt + g.yb) / 2 + g.r * Math.sin(a), -Math.sin(a), Math.cos(a)]; } d -= q;
      if (d < L) return [cx0 + d, g.yt, 1, 0]; d -= L;
      if (d < q){ a = -Math.PI / 2 + d / g.r; return [cx1 + g.r * Math.cos(a), (g.yt + g.yb) / 2 + g.r * Math.sin(a), -Math.sin(a), Math.cos(a)]; } d -= q; return [cx1 - d, g.yb, -1, 0]; }
    function per(g){ return 2 * (g.x1 - g.x0 - 2 * g.r) + 2 * Math.PI * g.r; }
    function sBas(g, x){ return D.clamp((g.x0 + g.x1) / 2 - x, 0, 1e4) / per(g); }
    function sHaut(g, x){ return ((g.x1 - g.x0 - 2 * g.r) / 2 + Math.PI * g.r + x - g.x0 - g.r) / per(g); }
    function on(g, s, lat){ var p = ring(g, s); return [p[0] - p[3] * lat, p[1] + p[2] * lat]; }
    function foie(ctx, x, y, w, h){ var a = "#9c4636"; ctx.beginPath(); ctx.moveTo(x + w * 0.03, y + h * 0.62); ctx.bezierCurveTo(x - w * 0.03, y + h * 0.2, x + w * 0.12, y + h * 0.02, x + w * 0.36, y + h * 0.03); ctx.bezierCurveTo(x + w * 0.52, y + h * 0.03, x + w * 0.55, y + h * 0.1, x + w * 0.66, y + h * 0.1); ctx.bezierCurveTo(x + w * 0.84, y + h * 0.1, x + w * 1.02, y + h * 0.18, x + w, y + h * 0.36); ctx.bezierCurveTo(x + w * 0.96, y + h * 0.58, x + w * 0.74, y + h * 0.7, x + w * 0.56, y + h * 0.84); ctx.bezierCurveTo(x + w * 0.4, y + h * 1.0, x + w * 0.1, y + h * 1.08, x + w * 0.03, y + h * 0.62); ctx.closePath();
      ctx.save(); ctx.shadowColor = "rgba(60,20,15,.3)"; ctx.shadowBlur = 8; ctx.shadowOffsetY = 3; ctx.fillStyle = D.lin(ctx, x, y, x + w * 0.3, y + h, [[0, D.shade(a, 0.28)], [0.5, a], [1, D.shade(a, -0.32)]]); ctx.fill(); ctx.restore(); ctx.strokeStyle = D.shade(a, -0.45); ctx.lineWidth = 1.4; ctx.stroke();
      ctx.save(); ctx.clip(); ctx.strokeStyle = "rgba(255,225,210,.28)"; ctx.lineWidth = h * 0.09; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x + w * 0.09, y + h * 0.36); ctx.quadraticCurveTo(x + w * 0.16, y + h * 0.14, x + w * 0.36, y + h * 0.13); ctx.stroke(); ctx.strokeStyle = D.shade(a, -0.35); ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(x + w * 0.6, y + h * 0.08); ctx.quadraticCurveTo(x + w * 0.64, y + h * 0.4, x + w * 0.57, y + h * 0.86); ctx.stroke(); ctx.restore(); }
    function muscle(ctx, x, y, w, h){ var a = "#bf4a47", m = y + h / 2, i; ctx.strokeStyle = "#b9ab8e"; ctx.lineCap = "round"; [[9, "#a89a7c"], [6, "#efe6d2"]].forEach(function(z){ ctx.lineWidth = z[0]; ctx.strokeStyle = z[1]; ctx.beginPath(); ctx.moveTo(x + 5, m + 2); ctx.lineTo(x + w * 0.14, m); ctx.moveTo(x + w - 5, m - 2); ctx.lineTo(x + w * 0.86, m); ctx.stroke(); });
      function f(){ ctx.beginPath(); ctx.moveTo(x + w * 0.07, m); ctx.bezierCurveTo(x + w * 0.17, m - h * 0.36, x + w * 0.27, m - h * 0.55, x + w * 0.5, m - h * 0.5); ctx.bezierCurveTo(x + w * 0.74, m - h * 0.48, x + w * 0.85, m - h * 0.28, x + w * 0.93, m); ctx.bezierCurveTo(x + w * 0.84, m + h * 0.34, x + w * 0.72, m + h * 0.5, x + w * 0.5, m + h * 0.5); ctx.bezierCurveTo(x + w * 0.28, m + h * 0.52, x + w * 0.17, m + h * 0.32, x + w * 0.07, m); ctx.closePath(); }
      ctx.save(); ctx.shadowColor = "rgba(60,20,15,.28)"; ctx.shadowBlur = 7; ctx.shadowOffsetY = 3; f(); ctx.fillStyle = D.lin(ctx, 0, y, 0, y + h, [[0, D.shade(a, 0.3)], [0.45, a], [1, D.shade(a, -0.3)]]); ctx.fill(); ctx.restore(); ctx.save(); f(); ctx.clip(); ctx.lineWidth = 1; for (i = -4; i <= 4; i++){ ctx.strokeStyle = i % 2 ? "rgba(255,220,210,.32)" : "rgba(90,15,20,.3)"; ctx.beginPath(); ctx.moveTo(x + w * 0.07, m); ctx.bezierCurveTo(x + w * 0.25, m + i * h * 0.14, x + w * 0.75, m + i * h * 0.14, x + w * 0.93, m); ctx.stroke(); } ctx.restore(); f(); ctx.strokeStyle = D.shade(a, -0.45); ctx.lineWidth = 1.3; ctx.stroke(); }
    function pancreas(ctx, x, y, w, h, act, mal){ var a = mal ? "#c9b893" : "#e3b45f", n = 9, i, u, B = []; for (i = 0; i <= n; i++){ u = i / n; B.push([x + w * (0.1 + 0.82 * u), y + h * (0.62 - 0.3 * Math.sin(u * 2.2) + 0.12 * Math.sin(u * 9)), h * (0.36 - 0.2 * u + 0.03 * Math.sin(i * 2.4))]); }
      if (act > 0.03){ ctx.save(); ctx.globalAlpha *= 0.75 * act; B.forEach(function(b){ D.disc(ctx, b[0], b[1], b[2] + 7, D.rgba(INS, 0.35)); }); ctx.restore(); }
      ctx.save(); ctx.shadowColor = "rgba(60,40,10,.3)"; ctx.shadowBlur = 6; ctx.shadowOffsetY = 3; B.forEach(function(b){ D.disc(ctx, b[0], b[1], b[2] + 1.4, D.shade(a, -0.42)); }); ctx.restore(); B.forEach(function(b){ D.disc(ctx, b[0], b[1], b[2], D.rad(ctx, b[0] - b[2] * 0.3, b[1] - b[2] * 0.4, 1, b[2] * 1.25, [[0, D.shade(a, 0.5)], [0.6, a], [1, D.shade(a, -0.14)]])); });
      B.forEach(function(b, j){ [[-0.35, 0.15], [0.3, -0.3], [0.25, 0.42]].forEach(function(q, m){ if ((j + m) % 2) return; D.disc(ctx, b[0] + q[0] * b[2], b[1] + q[1] * b[2], Math.max(1.6, h * 0.055), mal ? "#a3977d" : "#b8741a"); }); }); return B; }
    /* intestin grêle coupé en long : paroi, villosités, contenu */
    function intestin(ctx, x0, x1, y0, y1, dk){ var ep = 8, hv = 11, dx = 11, x, i; ctx.fillStyle = dk ? "#33302b" : "#fdf4e3"; ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
      [[y0, 1], [y1, -1]].forEach(function(b){ ctx.beginPath(); ctx.moveTo(x0, b[0]); ctx.lineTo(x0, b[0] + b[1] * ep); for (x = x0; x < x1 - 1; x += dx){ var e = Math.min(x + dx, x1), m = (x + e) / 2, y = b[0] + b[1] * ep, h = hv + 1.6 * Math.sin(x * 1.3 + st.T * 1.6); ctx.bezierCurveTo(x + 1.4, y, x + 0.8, y + b[1] * h, m, y + b[1] * h); ctx.bezierCurveTo(e - 0.8, y + b[1] * h, e - 1.4, y, e, y); } ctx.lineTo(x1, b[0]); ctx.closePath(); ctx.fillStyle = D.lin(ctx, 0, b[0], 0, b[0] + b[1] * (ep + hv), [[0, "#cf7f74"], [0.4, "#eba79b"], [1, "#f7c9bd"]]); ctx.fill(); ctx.strokeStyle = "#a8594e"; ctx.lineWidth = 1.2; ctx.stroke();
        ctx.strokeStyle = "#c8372d"; ctx.lineWidth = 1.3; ctx.beginPath(); for (x = x0 + dx / 2; x < x1; x += dx){ ctx.moveTo(x, b[0] + b[1] * 3); ctx.lineTo(x, b[0] + b[1] * (ep + hv - 5)); } ctx.stroke(); }); }
    /* ---- hexagones du sang : un par gramme ; ils entrent par l'intestin, sortent vers le foie ou le muscle ---- */
    var gold = 0.61803399;
    /* trajet imposé : point à la fraction u d'une ligne brisée */
    function chemin(L, u){ var d = [], t = 0, i, q; for (i = 1; i < L.length; i++){ q = Math.hypot(L[i][0] - L[i - 1][0], L[i][1] - L[i - 1][1]); d.push(q); t += q; } u = D.clamp(u, 0, 1) * t; for (i = 0; i < d.length - 1 && u > d[i]; i++) u -= d[i]; q = d[i] ? u / d[i] : 0; return [D.lerp(L[i][0], L[i + 1][0], q), D.lerp(L[i][1], L[i + 1][1], q)]; }
    function entree(g, b){ var q = on(g, b.s, b.l * g.am); return chemin([b.f, [b.x, g.y0 + 13], [b.x, g.yb + 12], q], D.ease(b.u)); }
    /* sortie : l'hexagone suit le sang jusqu'au petit vaisseau de l'organe, puis s'y engage */
    function sortie(g, b){ var T1 = b.ds / 0.34, u = b.t / Math.max(T1, 1e-3); if (b.t < T1) return on(g, b.s + b.ds * u, D.lerp(b.l, 0, D.ease(u)) * g.am); return chemin([on(g, b.s + b.ds, T1 > 0.05 ? 0 : b.l * g.am), b.m, g.ran(b.i)], D.ease((b.t - T1) / 0.75)); }
    function sync(R, g, n0, nIn, nOut, dt){ var P = st.P, key = R.a + "|" + R.tau + "|" + R.r + "|" + Math.round(g.x1), i, j, b;
      if (!P || P.key !== key || nIn < P.i || nOut < P.o || nIn - P.i > 9 || nOut - P.o > 9){ P = st.P = {key: key, i: nIn, o: nOut, B: [], tr: []}; for (i = 0; i < n0 + nIn - nOut; i++) P.B.push({s: i * gold % 1, l: 2 * (i * 0.7548777 % 1) - 1, u: 1, v: 0.095 + 0.028 * (i * 0.5698403 % 1)}); }
      while (P.i < nIn){ b = g.lum(R.a - P.i - 1); var vx = g.vi.reduce(function(a, z){ return Math.abs(z - b[0]) < Math.abs(a - b[0]) ? z : a; }); P.B.push({s: sBas(g, vx) + 0.004, l: 2 * (P.i * 0.7548777 % 1) - 1, u: 0, f: b, x: vx, v: 0.09 + 0.034 * (P.i * 0.5698403 % 1)}); P.i++; }
      while (P.o < nOut){ var ve = P.o % 2 ? g.vm : g.vf, ex = ve[(P.o >> 1) % 2], sp = P.o % 2 ? sBas2(g, ex[0]) : sHaut(g, ex[0]), bd = 9, bj = -1; for (j = 0; j < P.B.length; j++) if (P.B[j].u >= 1){ var d = ((sp - P.B[j].s) % 1 + 1) % 1; if (d < bd){ bd = d; bj = j; } } if (bj < 0) bj = 0; b = P.B.splice(bj, 1)[0]; if (b) P.tr.push({s: b.s, l: b.l, ds: ((sp - b.s) % 1 + 1) % 1, m: ex, i: P.o, t: 0}); P.o++; }
      P.B.forEach(function(b){ if (b.u >= 1) b.s = (b.s + dt * b.v) % 1; b.u = Math.min(1, b.u + dt / 1.1); }); P.tr.forEach(function(b){ b.t += dt; }); P.tr = P.tr.filter(function(b){ return b.t < b.ds / 0.34 + 0.75; }); return P; }
    function sBas2(g, x){ return 1 - Math.max(0, x - (g.x0 + g.x1) / 2) / per(g); }
    /* insuline : dessin qualitatif, suit l'excès de glucose */
    var IN = []; function insul(g, cible, dt, pan){ while (IN.length > 40) IN.pop(); var viv = IN.filter(function(q){ return !q.fin; }).length; if (viv < cible && (st.ti = (st.ti || 0) - dt) <= 0){ var n = 2 + Math.floor(st.T * 7) % 7, b = pan[n], x = n < 6 ? pan[4][0] : pan[7][0]; IN.push({s: sHaut(g, x) + 0.004, l: 2 * ((st.T * 3.7) % 1) - 1, u: 0, f: [b[0], b[1]], x: x, a: 1}); st.ti = 0.16; } if (viv > cible) for (var j = 0; j < IN.length; j++) if (!IN[j].fin){ IN[j].fin = true; break; }
      IN.forEach(function(q){ if (q.u >= 1) q.s = (q.s + dt * 0.105) % 1; q.u = Math.min(1, q.u + dt / 0.8); if (q.fin) q.a -= dt / 0.6; }); IN = IN.filter(function(q){ return q.a > 0; }); }
    function render(dt){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), dem = demo.on, t = demo.t, R = run(A.value, +v.value, reg.value), T0 = st.t, G = at(R.g, T0), rem = at(R.q, T0), ab = abso(R, T0), mal = R.r === "d", i, p, col = mal ? D.RED : R.tau === 60 ? D.GREEN : D.BLUE, end = T0 >= TM - 0.5;
      /* ---- bandeau ---- */
      if (dem){ var h = titre(t); D.head(ctx, W, h[1], h[2], null); }
      else { var mo = at(R.g, T0 + 0.5) - at(R.g, T0 - 0.5), ph = !R.a ? ["aucun glucose absorbé : la glycémie ne bouge pas", "la glycémie ne bouge pas"] : T0 < 1 ? ["à jeun, juste avant l'absorption du repas", "à jeun, juste avant le repas"] : Math.abs(T0 - R.tp) <= 3 ? ["c'est le pic : il en entre autant qu'il en sort", "c'est le pic"] : mo > 0 ? ["le glucose entre plus vite qu'il n'est rangé : elle monte", "elle monte : il entre plus vite qu'il n'est rangé", "elle monte"] : G > 1.1 ? (mal && T0 > 240 ? ["elle reste trop haute : le glucose est rangé lentement", "elle reste trop haute"] : ["foie et muscles en rangent plus qu'il n'en entre : elle baisse", "elle baisse : le glucose est rangé", "elle baisse"]) : R.pk > 1.1 ? ["revenue entre 0,7 et 1,1 g/L : l'excès est rangé", "l'excès est rangé"] : ["elle est restée entre 0,7 et 1,1 g/L", "restée entre 0,7 et 1,1 g/L"];
        D.head(ctx, W, [[F2(G) + " g/L", col], [" à " + D.fx(T0, 0) + " min", D.INK]], ph, null); }
      /* ---- scène ---- */
      var Y0 = 90, HS = 324, yb = Y0 + HS; D.card(ctx, 10, Y0, W - 20, HS);
      var hr = mob ? (R.a > 60 ? 3.7 : 4.5) : 5, m = mob ? 32 : 64, g = {x0: m, x1: W - m, yt: 215, yb: 301, r: 43, am: 8.5}, xi = mob ? W * 0.53 : W * 0.52, y0 = 327, y1 = 391, fw = mob ? W * 0.45 : 226, fx = W - (mob ? 16 : 24) - fw, fy = 111, fh = 92, mx = mob ? W * 0.57 : W * 0.58, mw = W - (mob ? 16 : 36) - mx, my = 325, mh = 66;
      g.y0 = y0; g.vi = [0.2, 0.45, 0.7, 0.92].map(function(z){ return D.lerp(m + 34, xi - 10, z); });   /* petits vaisseaux : intestin → sang, puis sang → foie et sang → muscle */
      g.vf = [[fx + fw * 0.27, fy + fh * 0.74], [fx + fw * 0.52, fy + fh * 0.66]]; g.vm = [[mx + mw * 0.3, my + 14], [mx + mw * 0.52, my + 10]];
      var LX0 = 14, LX1 = xi - 6, sp = hr * 2.15, nc = Math.max(1, Math.floor((LX1 - LX0 - hr * 2) / sp)), arr = st.arr;
      var pas = [7, 11, 5, 13].filter(function(z){ return nc % z; })[0]; g.sl = function(i){ return [Math.floor(i / nc), (i % nc) * pas % nc]; };
      g.lum = function(i){ var z = g.sl(i), r = z[0], q = z[1], w = R.tau === 60 ? 0 : 1; return [LX0 + hr + 2 + q * sp + (r % 2 ? sp / 2 : 0) + w * 1.3 * Math.sin(st.T * 2.1 + i * 1.7) - (1 - arr) * (xi + 12), y1 - 15 - hr - r * hr * 1.9 + w * 1.1 * Math.cos(st.T * 1.8 + i * 2.3)]; };
      /* rangement : une place sur deux dans le foie, l'autre dans le muscle ; glucoses enchaînés = glycogène */
      function rf(j){ var n = Math.floor((fw * 0.62) / sp), r = Math.floor(j / n), q = r % 2 ? n - 1 - j % n : j % n; return [fx + fw * 0.13 + hr + q * sp + (r % 2 ? 2 : 0), fy + fh * 0.3 + r * hr * 2.05 + 2.2 * Math.sin(q * 0.8 + r)]; }
      function rm(j){ var n = Math.floor((mw * 0.56) / sp), r = Math.floor(j / n), q = r % 2 ? n - 1 - j % n : j % n, o = [0, 1, -1, 2, -2][r % 5]; return [mx + mw * 0.22 + hr + q * sp, my + mh / 2 + o * hr * 2.1 + 1.6 * Math.sin(q * 0.9)]; }
      g.ran = function(j){ return j % 2 ? rm((j - 1) / 2) : rf(j / 2); };
      var n0 = Math.round(R.G0 * VOL), nIn = Math.min(R.a, Math.round(ab)), nOut = Math.min(Math.round(rem), n0 + nIn), P = sync(R, g, n0, nIn, nOut, dt), act = mal ? 0.1 : D.clamp((G - R.G0) / 0.35, 0, 1), pan;
      D.raw(ctx, function(){
        ctx.save(); D.rr(ctx, 11, Y0 + 1, W - 22, HS - 2, 11); ctx.clip();
        /* organes */
        var pw = mob ? W * 0.31 : 158, px = mob ? 26 : 48; pan = pancreas(ctx, px, 121, pw, 66, act, mal); GE.pan = [px - 6, 98, px + pw, 196]; foie(ctx, fx, fy, fw, fh); muscle(ctx, mx, my, mw, mh); intestin(ctx, 9, xi, y0, y1, dk); GE.int = [10, y0 - 2, xi, y1 + 18];
        /* petits vaisseaux de liaison */
        ctx.lineCap = "butt"; g.vf.forEach(function(z){ D.line(ctx, [[z[0], g.yt - 10], z], "#7c2626", 7); D.line(ctx, [[z[0], g.yt - 8], z], dk ? "#8e3a40" : "#f3b5b0", 4); }); g.vi.forEach(function(x){ D.line(ctx, [[x, g.yb + 10], [x, y0 + 5]], "#a83232", 7); D.line(ctx, [[x, g.yb + 8], [x, y0 + 4]], dk ? "#8e3a40" : "#f3b5b0", 4); }); [pan[4][0], pan[7][0]].forEach(function(x, j){ D.line(ctx, [[x, g.yt - 10], [x, pan[j ? 7 : 4][1] + 8]], "#a83232", 7); D.line(ctx, [[x, g.yt - 8], [x, pan[j ? 7 : 4][1] + 8]], dk ? "#8e3a40" : "#f3b5b0", 4); }); g.vm.forEach(function(z){ var x = z[0]; D.line(ctx, [[x, g.yb + 10], [x, my + 7]], "#a83232", 7); D.line(ctx, [[x, g.yb + 8], [x, my + 7]], dk ? "#8e3a40" : "#f3b5b0", 4); });
        /* vaisseau */
        function voie(w, s, o){ D.rr(ctx, g.x0, g.yt + (o || 0), g.x1 - g.x0, g.yb - g.yt, g.r); ctx.strokeStyle = s; ctx.lineWidth = w; ctx.stroke(); }
        ctx.save(); ctx.shadowColor = "rgba(80,20,20,.28)"; ctx.shadowBlur = 7; ctx.shadowOffsetY = 3; voie(33, "#a83232"); ctx.restore(); voie(28, dk ? "#6e2c34" : "#f4bcb6"); voie(14, dk ? "#7d333b" : "#f9d3ce", -3);
        for (i = 0; i < (mob ? 22 : 34); i++){ p = on(g, i / (mob ? 22 : 34) + st.T * 0.105, 8 * Math.sin(i * 2.4)); ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(i + st.T * 0.5); ctx.globalAlpha = 0.6; ctx.beginPath(); ctx.ellipse(0, 0, 6, 4.3, 0, 0, 7); ctx.fillStyle = "#d9534c"; ctx.fill(); ctx.beginPath(); ctx.ellipse(0, 0, 2.7, 1.8, 0, 0, 7); ctx.fillStyle = "#b63a37"; ctx.fill(); ctx.restore(); }
        /* contenu de l'intestin */
        var reste = R.a - nIn; if (R.tau === 60){ ctx.strokeStyle = dk ? "#5fae7a" : "#5d9b52"; ctx.lineWidth = 2.6; ctx.lineCap = "round"; ctx.globalAlpha = 0.75; for (i = 0; i < 5; i++){ ctx.beginPath(); for (var j = 0; j <= 14; j++) ctx.lineTo(14 + (LX1 - 18) * ((i * 0.21) % 0.7 + j * 0.022) - (1 - arr) * (xi + 12), y1 - 19 - i * 6.3 + 2.8 * Math.sin(j * 0.9 + i * 2 + st.T * 0.9)); ctx.stroke(); } ctx.globalAlpha = 1; }
        if (R.tau === 60 && reste > 1){ ctx.strokeStyle = dk ? "#9cc8f3" : "#17497f"; ctx.lineWidth = 1.8; ctx.beginPath(); var pl = {}; for (i = 0; i < reste; i++){ var zz = g.sl(i); pl[zz[0] * nc + zz[1]] = g.lum(i); } for (var kz in pl) if ((+kz % nc) % 6 !== 5 && (+kz + 1) % nc && pl[+kz + 1]){ ctx.moveTo(pl[kz][0], pl[kz][1]); ctx.lineTo(pl[+kz + 1][0], pl[+kz + 1][1]); } ctx.stroke(); }
        for (i = 0; i < reste; i++){ p = g.lum(i); gl(ctx, p[0], p[1], hr); }
        /* réserves : glucoses enchaînés */
        var vol = {}; P.tr.forEach(function(q){ vol[q.i] = 1; }); ctx.strokeStyle = "#dbe9f8"; ctx.lineWidth = 2; ctx.beginPath(); for (i = 2; i < nOut; i++) if (!vol[i] && !vol[i - 2]){ var e = g.ran(i - 2), f = g.ran(i); ctx.moveTo(e[0], e[1]); ctx.lineTo(f[0], f[1]); } ctx.stroke(); for (i = 0; i < nOut; i++) if (!vol[i]){ p = g.ran(i); gl(ctx, p[0], p[1], hr); }
        /* dans le sang et en transit */
        P.B.forEach(function(b){ var q = on(g, b.s, b.l * g.am); if (b.u < 1) q = entree(g, b); gl(ctx, q[0], q[1], hr); }); P.tr.forEach(function(b){ var q = sortie(g, b); gl(ctx, q[0], q[1], hr); });
        insul(g, mal ? 1 : Math.round(2 + 14 * D.clamp((G - R.G0) / 0.6, 0, 1)), dt, pan); IN.forEach(function(q){ var z = on(g, q.s, q.l * 9); if (q.u < 1) z = chemin([q.f, [q.x, pan[q.x < pan[5][0] ? 4 : 7][1] + 6], [q.x, g.yt - 10], z], D.ease(q.u)); ctx.globalAlpha = q.a; ins(ctx, z[0], z[1], hr + 0.6); ctx.globalAlpha = 1; });
        ctx.restore(); });
      /* textes de la scène */
      var cx = W / 2, ri = R.a - nIn, w1 = D.T(ctx, "pancréas", 22, 106, {s: 13.5, w: 800, a: "left"}); D.T(ctx, "insuline", 22 + w1 + 24, 106, {s: 13, w: 700, a: "left", c: D.OTX}); D.T(ctx, "foie", W - 22, 106, {s: 13.5, w: 800, a: "right"}); D.T(ctx, "muscle", W - 22, 403, {s: 13.5, w: 800, a: "right"});
      var li = D.pick(ctx, ["intestin grêle :", "intestin :"], 13.5, 800, xi - 130), w2 = D.T(ctx, li, 22, 403, {s: 13.5, w: 800, a: "left"}); D.fit(ctx, [ri + " g à absorber", ri + " g restants"], 22 + w2 + 20, 403, xi - w2 - 48, {s: 13.5, w: 700, a: "left", c: D.BLUE});
      D.raw(ctx, function(){ ins(ctx, 22 + w1 + 13, 106, 6); gl(ctx, 22 + w2 + 11, 403, 5.4); });
      D.seg(ctx, [[F2(G), col], [" g/L", D.INK]], cx, 249, 24, "center"); D.fit(ctx, ["glycémie à " + D.fx(T0, 0) + " min"], cx, 272, W - 2 * m - 110, {s: 13.5, w: 700, c: D.MUT}); D.T(ctx, "sang", g.x1 - 26, 258, {s: 13.5, w: 800, c: D.RED, a: "right"});
      /* ---- courbe ---- */
      var Y1 = 422; D.card(ctx, 10, Y1, W - 20, 188); var but = dem ? D.lerp(2, 3, D.ease(D.u(t, 21.2, 22))) : Math.max(2, Math.ceil((R.pk + 0.15) * 2) / 2); st.y1 = dem ? but : D.lerp(but, st.y1, Math.exp(-dt / 0.12)); if (Math.abs(st.y1 - but) < 0.004) st.y1 = but;
      var yt = [], z; for (z = 0.5; z <= st.y1 + 1e-6; z += st.y1 > 3.05 ? 1 : 0.5) yt.push([z, D.fx(z, 1)]); var ax = GE.ax = D.plot(ctx, {L: 56, R: W - 42, T: Y1 + 36, B: Y1 + 162, x0: 0, x1: TM, y0: 0.5, y1: st.y1, yt: yt, xt: [0, 60, 120, 180, 240, 300].map(function(q){ return [q, q === 300 ? "300 min" : String(q)]; })});
      D.raw(ctx, function(){ ctx.fillStyle = dk ? "rgba(80,190,150,.16)" : "rgba(15,122,92,.12)"; ctx.fillRect(ax.L, ax.Y(1.1), ax.R - ax.L, ax.Y(0.7) - ax.Y(1.1)); });
      D.T(ctx, "glycémie (g/L)", 22, Y1 + 17, {s: 13.5, w: 800, a: "left"});
      function trace(Q, t1, cl, w, dash, al){ var L = [], n = Math.max(1, Math.round(t1 / 2)); for (var i = 0; i <= n; i++) L.push([ax.X(t1 * i / n), ax.Y(at(Q.g, t1 * i / n))]); ctx.save(); if (al) ctx.globalAlpha = al; D.line(ctx, L, cl, w, dash); ctx.restore(); }
      var leg = [];
      if (dem){ if (t >= 14.3){ trace(RN, 180, D.BLUE, 2.2, null, 0.55); leg.push(["boisson", D.BLUE]); } if (t >= 21.2){ trace(RF, 180, D.GREEN, 2.2, null, 0.55); leg.push(["  fibres", D.GREEN]); } if (t >= 14.3) leg.push(t < 21.2 ? ["  fibres", D.GREEN] : ["  diabète", D.RED]); }
      else { if (R.a){ if (mal){ trace(run(R.a, R.tau, "n"), TM, D.MUT, 2, [5, 4]); leg = [["pointillé : sans diabète", D.MUT]]; } else if (R.tau === 60){ trace(run(R.a, 20, "n"), TM, D.MUT, 2, [5, 4]); leg = [["pointillé : boisson", D.MUT]]; } } trace(R, TM, col, 2, null, 0.4); }
      if (leg.length) D.seg(ctx, leg, W - 22, Y1 + 17, 13, "right"); else D.T(ctx, "bande verte : normale à jeun", W - 22, Y1 + 17, {s: 12.4, w: 700, c: D.GREEN, a: "right"});
      trace(R, T0, col, 3.4); if (R.a && T0 >= R.tp){ var xp = ax.X(R.tp), yp = ax.Y(R.pk); D.raw(ctx, function(){ D.disc(ctx, xp, yp, 3.6, D.nt(ctx, col)); }); D.T(ctx, "pic " + F2(R.pk), xp + (R.tp > 40 ? 0 : 6), R.tau === 60 && !mal ? yp + (Math.abs(T0 - R.tp) < 32 ? 24 : 15) : yp - (Math.abs(T0 - R.tp) < 14 ? 20 : 13), {s: 13, w: 800, c: col, halo: true}); }
      var dx = ax.X(T0), dy = ax.Y(G); D.line(ctx, [[dx, dy + 8], [dx, ax.B]], D.MUT, 1.2, [3, 3]); D.dot(ctx, dx, dy, col, 7); if (!st.drag && !st.play && dx > ax.L + 8) D.appel(ctx, dx, dy, 9, col, st.T);
      V.end();
      /* ---- cases et note ---- */
      var vu = !dem || (t >= 5 && t < 14.3) || (t >= TPF && t < 21.2) || t >= TPD + 0.6; ro.set(0, F2(G) + " g/L"); ro.set(1, vu ? F2(R.pk) + " g/L" : "?"); ro.set(2, !vu ? "?" : R.a ? D.fx(R.tp, 0) + " min" : "pas de pic"); ro.set(3, D.fx(rem, 0) + " g sur " + R.a + " g");
      var mod = " Modèle simplifié, valeurs d'exemple : le glucose se répartit dans 15 L de liquide (le sang et le liquide qui entoure les cellules). Nombre de losanges d'insuline et partage entre foie et muscle : indicatifs.";
      if (dem) nt("Un hexagone bleu = 1 g de glucose, un losange jaune = de l'insuline. Suis un hexagone de l'intestin jusqu'à sa réserve." + mod);
      else if (!R.a) nt((mal ? "Aucun glucose absorbé, et pourtant la glycémie à jeun est de 1,30 g/L : au-dessus de 1,26 g/L à jeun, mesuré deux fois, on parle de diabète." : "Aucun glucose absorbé : la glycémie reste à 0,90 g/L. Ajoute du glucose pour la voir monter.") + mod, mal ? "warn" : "ok");
      else if (mal) nt("Régulation insuffisante : trop peu d'insuline (cas dessiné ici), ou des organes qui y répondent mal. Déjà à jeun, la glycémie est de 1,30 g/L (diabète : plus de 1,26 g/L à jeun). Le pic atteint " + F2(R.pk) + " g/L, contre " + F2(run(R.a, R.tau, "n").pk) + " g/L sans diabète, et il reste " + F2(at(R.g, TM)) + " g/L après 5 h." + mod, "warn");
      else { var au = run(R.a, R.tau === 20 ? 60 : 20, "n"); nt("Pic de " + F2(R.pk) + " g/L à " + D.fx(R.tp, 0) + " min ; avec " + (R.tau === 20 ? "un repas riche en fibres" : "une boisson sucrée") + " apportant aussi " + R.a + " g : " + F2(au.pk) + " g/L à " + D.fx(au.tp, 0) + " min. Dépasser 1,1 g/L après un repas est normal : ce qui compte, c'est le retour." + mod, "ok"); }
    }
    start(); k.draw(function(){ render(0); });
    k.loop(function(){ var dt = tick(); st.T += dt; if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; st.P = null; } drive(demo.t); } else if (st.play){ st.t = Math.min(TM, st.t + dt * 27); tm.set(st.t); if (st.t >= TM) st.play = false; } render(dt); }).play();
  }
});
})();
/* </v8 b3-c04-glycemie> */

/* ===== 3 · Circuit du nutriment ===== */
SFA.sim({
  id:"b3-c04-circuit", ch:"c04", tag:"Animation · corps humain",
  titre:"Suivre un nutriment de l'intestin aux organes",
  resume:"Glucose ou graisse : deux routes différentes au départ de l'intestin. Qui passe par le foie en premier ?",
  but:"Choisis un nutriment, lance le trajet ou avance étape par étape. Touche un organe sur le schéma pour sauter à cette étape. Lis la concentration relative à chaque étape.",
  aRetenir:"Glucose et acides aminés traversent la paroi dans les capillaires sanguins, rejoignent la veine porte et passent par le foie avant le cœur : le foie filtre, stocke et régule. Les graisses (acides gras, glycérol) sont reconstituées dans la cellule et empruntent les vaisseaux chylifères puis la lymphe, et rejoignent le sang près du cœur, sans passer d'abord par le foie.",
  piege:"Le sang quittant l'intestin ne va pas directement au cœur : il passe d'abord par le foie (veine porte). Lymphe et sang sont deux liquides circulants différents. (Concentrations relatives indicatives.)",
  build:function(k,S){
    var c = k.canvas(0,{ratio:1.15});
    var nu = k.seg("Nutriment", [["g","Glucose"],["a","Acides aminés"],["l","Lipides (graisses)"]], "g", function(){ st.set(0); lp.pause(); t = 0; });
    var st = k.slider("Étape du trajet", 0, 8, 1, 0, "", function(){ t = st.value; });
    var t = 0;
    var lp = k.loop(function(dt){ t += dt*.7; if (t >= 8){ t = 8; lp.pause(); } st.set(Math.round(t)); k.redraw(); });
    k.button("▶ Lire le trajet", function(){ if (lp.running) lp.pause(); else { if (t>=8) t = 0; lp.play(); } }, true);
    var ro = k.readouts(["Où est le nutriment ?","Concentration relative"]);
    var nt = k.note("","");
    var PTS = {
      sang:[[.5,.82],[.4,.71],[.28,.6],[.36,.49],[.44,.4],[.73,.24],[.56,.41],[.5,.25],[.5,.07]],
      lymphe:[[.5,.82],[.62,.73],[.65,.58],[.63,.3],[.44,.4],[.73,.24],[.56,.41],[.5,.25],[.5,.07]]
    };
    var R = {
      sang:{lab:["Villosité (capillaire)","Veine porte","Foie","Veine cave inférieure","Cœur (droit)","Poumons","Cœur (gauche)","Aorte","Organes"],
        txt:["Le nutriment traverse la paroi intestinale et entre dans un capillaire sanguin de la villosité.","Les veines de l'intestin se réunissent en la veine porte, qui mène directement au foie.","Le foie capte, stocke (glycogène, réserves) et transforme : premier filtre.","Le sang sorti du foie repart par la veine cave inférieure.","Il arrive dans le cœur droit.","Le cœur droit l'envoie aux poumons, où il se recharge en dioxygène.","Retour au cœur gauche.","Le cœur gauche propulse le sang dans l'aorte, vers tout le corps.","Les cellules des organes reçoivent le nutriment et l'utilisent."]},
      lymphe:{lab:["Villosité (chylifère)","Vaisseau lymphatique","Lymphe","Veine sous-clavière","Cœur (droit)","Poumons","Cœur (gauche)","Aorte","Organes"],
        txt:["Les graisses reconstituées sont absorbées dans le chylifère central de la villosité.","Elles gagnent les vaisseaux lymphatiques de l'intestin.","La lymphe laiteuse circule dans les vaisseaux lymphatiques et le canal thoracique.","La lymphe se déverse dans une veine près du cœur (veine sous-clavière).","Le mélange entre dans le cœur droit : pas de passage direct par le foie.","Les poumons.","Cœur gauche.","L'aorte distribue vers tout le corps (le foie reçoit alors sa part par l'artère hépatique).","Les cellules et le tissu adipeux utilisent ou stockent les graisses."]}
    };
    var CONC = {g:[100,100,66,66,66,66,66,66,66], a:[100,100,60,60,60,60,60,60,60], l:[100,100,100,100,100,100,100,100,100]};
    var cur = function(){ return nu.value==="l" ? "lymphe" : "sang"; };
    c.pointer(function(type,p){ if (type!=="down") return; var pts = PTS[cur()], best=-1, bd=30; pts.forEach(function(q,i){ var d=Math.hypot(p.x-q[0]*c.W,p.y-q[1]*c.H); if (d<bd){ bd=d; best=i; } }); if (best>=0){ lp.pause(); t=best; st.set(best); k.redraw(); } });
    function blob(g,pts,fill,stroke){ g.beginPath(); g.moveTo(pts[0][0],pts[0][1]); for (var i=1;i<=pts.length;i++){ var a=pts[i-1], b=pts[i%pts.length]; g.quadraticCurveTo(a[0],a[1],(a[0]+b[0])/2,(a[1]+b[1])/2); } g.closePath(); g.fillStyle=fill; g.fill(); if (stroke){ g.strokeStyle=stroke; g.lineWidth=1.4; g.stroke(); } }
    k.draw(function(){
      c.clear(); var g = c.ctx, W=c.W, H=c.H, key = cur(), r = R[key], pts = PTS[key].map(function(q){ return [q[0]*W,q[1]*H]; }), s = Math.round(st.value), col = key==="sang" ? "#c0321d" : "#d99a1c", i;
      var bgc=g.createLinearGradient(0,0,0,H); bgc.addColorStop(0,"#eef4fb"); bgc.addColorStop(1,"#e6eef8"); g.fillStyle=bgc; g.fillRect(0,0,W,H);
      /* silhouette */
      g.fillStyle="#fbe9dc"; g.strokeStyle="#e3c8b4"; g.lineWidth=2;
      g.beginPath(); g.arc(W*.5,H*.075,W*.085,0,6.3); g.fill(); g.stroke();
      g.beginPath(); g.moveTo(W*.3,H*.17); g.quadraticCurveTo(W*.5,H*.13,W*.7,H*.17); g.quadraticCurveTo(W*.82,H*.4,W*.7,H*.92); g.lineTo(W*.3,H*.92); g.quadraticCurveTo(W*.18,H*.4,W*.3,H*.17); g.closePath(); g.fill(); g.stroke();
      /* organes */
      var u=W/380;
      blob(g,[[W*.3,H*.2],[W*.4,H*.17],[W*.43,H*.3],[W*.38,H*.4],[W*.3,H*.38],[W*.27,H*.28]],"#f3b6b6","#d98787");
      blob(g,[[W*.58,H*.17],[W*.7,H*.2],[W*.74,H*.3],[W*.68,H*.4],[W*.6,H*.38],[W*.57,H*.28]],"#f3b6b6","#d98787");
      var onLiver = key==="sang";
      blob(g,[[W*.18,H*.55],[W*.3,H*.5],[W*.4,H*.56],[W*.36,H*.64],[W*.24,H*.66]],onLiver?"#b9674a":"#cfa591","#7a3d27");
      g.strokeStyle="#e5a0a0"; g.lineWidth=11*u; g.lineCap="round"; g.lineJoin="round"; g.beginPath();
      g.moveTo(W*.37,H*.76); g.bezierCurveTo(W*.37,H*.7,W*.63,H*.7,W*.63,H*.76); g.bezierCurveTo(W*.65,H*.83,W*.52,H*.78,W*.5,H*.84); g.bezierCurveTo(W*.46,H*.89,W*.35,H*.84,W*.37,H*.76); g.stroke();
      g.strokeStyle="#f3c4c4"; g.lineWidth=6*u; g.stroke();
      g.fillStyle="#d4455b"; g.strokeStyle="#8f2338"; g.lineWidth=1.5; g.beginPath(); g.moveTo(W*.5,H*.46); g.bezierCurveTo(W*.38,H*.36,W*.44,H*.31,W*.5,H*.37); g.bezierCurveTo(W*.58,H*.31,W*.64,H*.36,W*.5,H*.46); g.fill(); g.stroke();
      D.text(c,"foie",W*.2,H*.64,{size:11,color:"#6e3523"}); D.text(c,"poumon",W*.34,H*.2,{size:10.5,color:"#a35050"}); D.text(c,"poumon",W*.64,H*.2,{size:10.5,color:"#a35050"});
      D.text(c,"cœur",W*.5,H*.44,{size:10.5,color:"#fff"}); D.text(c,"intestin grêle",W*.5,H*.9,{size:10.5,color:"#a35050"});
      /* route */
      g.save(); g.strokeStyle=col; g.lineWidth=5; g.lineJoin="round"; g.lineCap="round"; g.globalAlpha=.3; g.beginPath(); pts.forEach(function(q,j){ j?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]); }); g.stroke(); g.restore();
      g.save(); g.strokeStyle=col; g.lineWidth=5; g.lineJoin="round"; g.lineCap="round"; g.beginPath(); for (i=0;i<=Math.min(8,Math.floor(t));i++){ i?g.lineTo(pts[i][0],pts[i][1]):g.moveTo(pts[i][0],pts[i][1]); } if (t<8 && t>Math.floor(t)){ var a0=Math.floor(t),uu=t-a0; g.lineTo(pts[a0][0]+(pts[a0+1][0]-pts[a0][0])*uu,pts[a0][1]+(pts[a0+1][1]-pts[a0][1])*uu); } g.stroke(); g.restore();
      for (i=0;i<9;i++){ var act=i===s; g.beginPath(); g.arc(pts[i][0],pts[i][1],act?9:6,0,6.3); g.fillStyle=act?"#fff":(i<s?col:"#fff"); g.fill(); g.lineWidth=act?3:2; g.strokeStyle=act?P.violet:(i<=s?col:P.grey); g.stroke(); }
      var a = Math.min(8,Math.floor(t)), b = Math.min(8,a+1), uu2 = t-a, dx = pts[a][0]+(pts[b][0]-pts[a][0])*uu2, dy = pts[a][1]+(pts[b][1]-pts[a][1])*uu2;
      D.glow(c,dx,dy,22,col,.5); g.beginPath(); g.arc(dx,dy,7,0,6.3); g.fillStyle=col; g.fill(); g.lineWidth=2.5; g.strokeStyle="#fff"; g.stroke();
      /* bulle d'étape */
      var lab = (s+1)+". "+r.lab[s]; var bx = Math.min(W-12, Math.max(12, pts[s][0])); var left = pts[s][0] > W*.5;
      D.label(c,lab,left?pts[s][0]-14:pts[s][0]+14,pts[s][1]-(s===8?-18:0),{size:11.5,color:P.violet,align:left?"right":"left"});
      D.label(c,key==="sang"?"route du sang":"route de la lymphe",8,H*.97,{size:11.5,color:col,align:"left"});
      ro.set(0,r.lab[s]); ro.set(1,CONC[nu.value][s]+" %");
      nt.set(r.txt[s], "ok");
    });
  }
});

/* ===== 4 · Chirurgie de l'intestin ===== */
SFA.sim({
  id:"b3-c04-chirurgie", ch:"c04", tag:"Original · niche",
  titre:"Retirer un tronçon d'intestin : quelles carences ?",
  resume:"Chaque nutriment est surtout absorbé dans une zone précise de l'intestin grêle. Retire un tronçon et vois ce qui n'est plus absorbé.",
  but:"Les nutriments (points colorés) avancent dans l'intestin grêle, du duodénum à l'iléon, et passent dans le sang là où ils sont absorbés. Le tronçon retiré (en pointillés) se déplace tout seul au début : attrape-le pour le placer toi-même, ou règle son début et sa longueur. Ce qui devait être absorbé dans ce tronçon continue sa route : le glucose, les acides aminés et les graisses sont en grande partie « rattrapés » par le grêle restant (points cerclés de blanc), mais le fer, le calcium et la vitamine B12, propres à une zone, filent vers le gros intestin sans être absorbés.",
  aRetenir:"L'absorption n'est pas uniforme le long de l'intestin grêle : le fer et le calcium surtout au début (duodénum), le glucose, les acides aminés et les graisses dans la première moitié (jéjunum), la vitamine B12 et les sels biliaires à la fin (iléon). Si on retire un tronçon, le reste du grêle compense en grande partie pour le glucose, les acides aminés et les graisses (absorption ralentie), mais pas pour ce qui est propre à une zone : retirer le duodénum expose à une carence en fer et en calcium, retirer la fin de l'iléon à une carence en vitamine B12.",
  piege:"Retirer 20 % de l'intestin ne fait pas perdre 20 % de tout : cela dépend de la zone. Le corps compense en partie (adaptation de l'intestin restant, réserves), mais la fin de l'iléon est irremplaçable pour la vitamine B12. L'eau et les sels non absorbés par le grêle sont en grande partie récupérés par le gros intestin. (Cartes d'absorption simplifiées ; le grêle mesure 5 à 7 m, le modèle prend 5 m.)",
  build:function(k,S){
    var D = window.B6S, F = window.B3F, mob = window.innerWidth < 760;
    var c = k.canvas(0, {ratio: mob ? Math.min(1.55, 610 / Math.max(300, window.innerWidth - 56)) : 1.0});
    var demo = true, T = 0, drag = null, G = null, parts = [], acc = [0, 0, 0, 0, 0];
    function stop(){ demo = false; }
    var s0 = k.slider("Début du tronçon retiré", 0, 90, 5, 30, "% du grêle", stop);
    var ln = k.slider("Longueur retirée", 0, 100, 5, 30, "% du grêle", stop);
    k.button("▶ Démo", function(){ demo = true; });
    var ro = k.readouts(["Longueur restante (modèle : grêle de 5 m)","Le plus touché (hors eau)"]);
    var nt = k.note("",""); var tb = k.note("","");
    var NU = [
      {n:"Fer, calcium", s:"Fer, calcium", col:"#9a5b2a", f:function(x){ return Math.exp(-x/.06); }},
      {n:"Glucose, acides aminés", s:"Glucose, ac. aminés", col:"#2e8b57", f:function(x){ return Math.exp(-Math.pow((x-.25)/.2,2)/2); }},
      {n:"Graisses (acides gras)", s:"Graisses", col:"#d4a017", f:function(x){ return Math.exp(-Math.pow((x-.35)/.28,2)/2); }},
      {n:"Eau, sels", s:"Eau, sels", col:"#3a8fd0", f:function(x){ return 1; }},
      {n:"Vitamine B12, sels biliaires", s:"Vitamine B12", col:"#7b4bc4", f:function(x){ return Math.exp(-Math.pow((x-.92)/.07,2)/2); }}
    ];
    NU.forEach(function(q){ var s=0,i,cdf=[0]; for (i=0;i<1000;i++){ s += q.f((i+.5)/1000); cdf.push(s); } q.tot = s; q.cdf = cdf.map(function(v){ return v / s; }); });
    /* nutriments propres à un segment (fer et calcium : duodénum ; vitamine B12 et sels biliaires : iléon terminal) : ce qui devait être absorbé dans le tronçon retiré est perdu.
       Les autres (glucose, acides aminés, graisses, eau) : ce qui n'est pas absorbé avant la coupure est absorbé plus loin, d'autant mieux qu'il reste de grêle après (1 − e^(−L/1 m)). */
    var SPEC = [true, false, false, false, true];
    function resid(b){ return 1 - Math.exp(-5 * (1 - b) / 1.0); }
    function kept(q,a,b){ if (b <= a) return 1; var j = NU.indexOf(q), s=0,i;
      if (SPEC[j]){ for (i=0;i<1000;i++){ var x=(i+.5)/1000; if (x<a||x>b) s += q.f(x); } return s/q.tot; }
      for (i=0;i<1000;i++){ var x2=(i+.5)/1000; if (x2<a) s += q.f(x2); } var P = s/q.tot; return P + (1 - P) * resid(b); }
    function sample(q){ var u = Math.random(), lo = 0, hi = 1000; while (hi - lo > 1){ var m = (lo + hi) >> 1; if (q.cdf[m] < u) lo = m; else hi = m; } return (lo + Math.random()) / 1000; }
    function range(){ var a = s0.value / 100; return [a, Math.min(1, a + ln.value / 100)]; }
    /* ---------- géométrie : intestin grêle en coordonnées de l'abdomen ---------- */
    function geo(){
      var W = c.W, H = c.H, g = {W: W, H: H};
      g.tx = W * 0.5; g.ty0 = mob ? 84 : 80; g.ty1 = H - (mob ? 34 : 26); g.tb = H + 10; g.tw = mob ? W * 0.98 : W * 0.84;
      g.ax = g.tx - g.tw * 0.36; g.aw = g.tw * 0.72; g.ay = g.ty0 + (g.ty1 - g.ty0) * 0.12; g.ah = (g.ty1 - g.ty0) * 0.8;
      var X = function(u){ return g.ax + u * g.aw; }, Y = function(v){ return g.ay + v * g.ah; }, P = [];
      g.X = X; g.Y = Y;
      /* duodénum en C à partir du pylore */
      var d = [[0.44, 0.2], [0.36, 0.23], [0.31, 0.3], [0.31, 0.37], [0.35, 0.42], [0.43, 0.44], [0.5, 0.41], [0.55, 0.35]], i, j;
      var duo = d.map(function(p){ return [X(p[0]), Y(p[1])]; });
      /* jéjunum puis iléon : anses en lacets */
      var coil = [[X(0.55), Y(0.35)]], rows = [0.4, 0.49, 0.58, 0.67, 0.76, 0.85], xl = 0.25, xr = 0.78, rr = 0.045;
      coil.push([X(0.66), Y(0.39)]);
      for (j = 0; j < rows.length; j++){
        var dir = j % 2 === 0 ? 1 : -1, xs = j === 0 ? 0.66 : (dir > 0 ? xl : xr), xe = dir > 0 ? xr : xl, y = rows[j];
        if (j === rows.length - 1) xe = 0.3;
        for (i = 1; i <= 14; i++){ var u = i / 14, xx = xs + (xe - xs) * u; coil.push([X(xx), Y(y + 0.014 * Math.sin(u * 6.2832 * 2 + j))]); }
        if (j < rows.length - 1){ var cx = X(xe), cy = Y(y + rr), R = rr * g.ah; for (i = 1; i < 8; i++){ var an = -Math.PI / 2 + dir * Math.PI * i / 8; coil.push([cx + Math.cos(an) * R * 0.9, cy + Math.sin(an) * R]); } }
      }
      coil.push([X(0.2), Y(0.86)]); coil.push([X(0.15), Y(0.82)]);
      function cum(pts){ var L = [0]; for (var q = 1; q < pts.length; q++) L.push(L[q - 1] + Math.hypot(pts[q][0] - pts[q - 1][0], pts[q][1] - pts[q - 1][1])); return L; }
      g.duo = duo; g.dL = cum(duo); g.coil = coil; g.cL = cum(coil);
      g.w = Math.max(9, g.aw * 0.055);
      return g;
    }
    /* position anatomique s (0 = pylore, 1 = jonction avec le gros intestin) : 5 % de duodénum */
    function pos(s){
      var pts, L, f;
      if (s <= 0.05){ pts = G.duo; L = G.dL; f = s / 0.05; } else { pts = G.coil; L = G.cL; f = (s - 0.05) / 0.95; }
      var tl = Math.max(0, Math.min(1, f)) * L[L.length - 1], i = 1; while (i < L.length - 1 && L[i] < tl) i++;
      var a = pts[i - 1], b = pts[i], q = (tl - L[i - 1]) / Math.max(1e-6, L[i] - L[i - 1]);
      return [a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q, Math.atan2(b[1] - a[1], b[0] - a[0])];
    }
    function nearest(p){ var best = 0, bd = 1e9; for (var s = 0; s <= 1; s += 0.004){ var q = pos(s), d = Math.hypot(q[0] - p.x, q[1] - p.y); if (d < bd){ bd = d; best = s; } } return [best, bd]; }
    c.cv.style.touchAction = "pan-y";
    c.pointer(function(t, p){
      if (!G) return; var r = range(), nb = nearest(p);
      if (t === "move"){ c.cv.style.cursor = drag ? "grabbing" : nb[1] < G.w * 1.4 ? "grab" : "default"; return; }
      if (t === "down" && nb[1] < G.w * 1.6){ stop(); var mid = nb[0]; if (ln.value === 0) ln.set(20); drag = {off: mid - (r[0] + r[1]) / 2}; if (mid < r[0] || mid > r[1]) drag.off = 0; }
      if ((t === "down" || t === "drag") && drag){ var half = ln.value / 200, st = nb[0] - drag.off - half; s0.set(Math.max(0, Math.min(0.9, Math.round(st * 20) / 20)) * 100); k.redraw(); }
      if (t === "up") drag = null;
    });
    function tube(ctx, s1, s2, w, col, ghost){
      if (s2 - s1 < 0.002) return; var pts = []; for (var s = s1; s <= s2 + 1e-9; s += 0.003) pts.push(pos(Math.min(s, s2)));
      function path(dy){ ctx.beginPath(); pts.forEach(function(p, i){ if (i) ctx.lineTo(p[0], p[1] + dy); else ctx.moveTo(p[0], p[1] + dy); }); }
      ctx.save(); ctx.lineCap = "round"; ctx.lineJoin = "round";
      if (ghost){ ctx.strokeStyle = "#c0392b"; ctx.lineWidth = w + 5; path(0); ctx.stroke(); ctx.strokeStyle = "#c9ced6"; ctx.lineWidth = w + 1; path(0); ctx.stroke(); ctx.strokeStyle = "rgba(255,255,255,.35)"; ctx.lineWidth = w * 0.3; path(-w * 0.18); ctx.stroke(); ctx.restore(); return; }
      ctx.shadowColor = "rgba(80,20,20,.28)"; ctx.shadowBlur = 5; ctx.shadowOffsetY = 2; ctx.strokeStyle = D.sh(col, -0.35); ctx.lineWidth = w + 2; path(0); ctx.stroke(); ctx.shadowColor = "transparent";
      ctx.strokeStyle = col; ctx.lineWidth = w * 0.82; path(0); ctx.stroke();
      ctx.strokeStyle = D.sh(col, 0.35); ctx.lineWidth = w * 0.32; path(-w * 0.18); ctx.stroke();
      ctx.restore();
    }
    function along(pts, d){ for (var i = 1; i < pts.length; i++){ var L = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); if (d <= L){ var f = d / L; return [pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * f, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * f]; } d -= L; } return pts[pts.length - 1]; }
    function body(ctx, g){
      var W = g.W, H = g.H;
      var bg = ctx.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, "#eef1f4"); bg.addColorStop(1, "#dfe5ea"); ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
      /* silhouette du tronc */
      var x = g.tx, t0 = g.ty0, t1 = g.tb, hw = g.tw / 2, sk = "#e8bfa0";
      D.shadow(ctx, x, t1 + 4, hw * 0.9, 10, 0.18);
      ctx.beginPath(); ctx.moveTo(x - hw * 0.98, t0); ctx.quadraticCurveTo(x - hw * 0.84, t0 + (t1 - t0) * 0.45, x - hw * 0.78, t0 + (t1 - t0) * 0.62); ctx.quadraticCurveTo(x - hw * 0.98, t0 + (t1 - t0) * 0.85, x - hw * 0.94, t1);
      ctx.lineTo(x + hw * 0.94, t1); ctx.quadraticCurveTo(x + hw * 0.98, t0 + (t1 - t0) * 0.85, x + hw * 0.78, t0 + (t1 - t0) * 0.62); ctx.quadraticCurveTo(x + hw * 0.84, t0 + (t1 - t0) * 0.45, x + hw * 0.98, t0); ctx.closePath();
      var gs = ctx.createLinearGradient(x - hw, 0, x + hw, 0); gs.addColorStop(0, D.sh(sk, -0.18)); gs.addColorStop(0.3, D.sh(sk, 0.12)); gs.addColorStop(0.7, sk); gs.addColorStop(1, D.sh(sk, -0.28)); ctx.fillStyle = gs; ctx.fill();
      /* fenêtre ouverte sur la cavité abdominale */
      var ax = g.ax - g.aw * 0.06, ay = g.ay - g.ah * 0.1, aw = g.aw * 1.12, ah = g.ah * 1.16;
      ctx.save(); D.rr(ctx, ax, ay, aw, ah, aw * 0.18); var gc = ctx.createRadialGradient(x, ay + ah * 0.5, 10, x, ay + ah * 0.5, aw * 0.7); gc.addColorStop(0, "#f6d9cf"); gc.addColorStop(1, "#d9a596"); ctx.fillStyle = gc; ctx.fill();
      ctx.lineWidth = 3; ctx.strokeStyle = "rgba(170,90,80,.45)"; ctx.stroke(); ctx.restore();
      var X = g.X, Y = g.Y;
      /* foie en volume : lobe droit, lobe gauche, vésicule */
      ctx.save(); ctx.shadowColor = "rgba(60,15,10,.3)"; ctx.shadowBlur = 6; ctx.shadowOffsetY = 3;
      var gl = ctx.createRadialGradient(X(0.12), Y(-0.02), 2, X(0.2), Y(0.06), g.aw * 0.36); gl.addColorStop(0, "#c25a48"); gl.addColorStop(0.55, "#963629"); gl.addColorStop(1, "#6a2219"); ctx.fillStyle = gl;
      ctx.beginPath(); ctx.moveTo(X(-0.03), Y(-0.03)); ctx.bezierCurveTo(X(0.1), Y(-0.09), X(0.38), Y(-0.08), X(0.52), Y(-0.01)); ctx.bezierCurveTo(X(0.46), Y(0.06), X(0.3), Y(0.12), X(0.2), Y(0.19)); ctx.bezierCurveTo(X(0.08), Y(0.23), X(-0.04), Y(0.18), X(-0.03), Y(-0.03)); ctx.closePath(); ctx.fill(); ctx.restore();
      ctx.strokeStyle = "rgba(60,15,10,.35)"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(X(0.3), Y(-0.06)); ctx.quadraticCurveTo(X(0.28), Y(0.02), X(0.32), Y(0.09)); ctx.stroke();
      ctx.fillStyle = "rgba(255,225,215,.22)"; ctx.beginPath(); ctx.ellipse(X(0.12), Y(-0.01), g.aw * 0.09, g.ah * 0.02, -0.2, 0, 6.2832); ctx.fill();
      /* estomac */
      var gst = ctx.createRadialGradient(X(0.72), Y(0.04), 2, X(0.7), Y(0.08), g.aw * 0.25); gst.addColorStop(0, "#f6c6ba"); gst.addColorStop(1, "#c97b6e"); ctx.fillStyle = gst;
      ctx.beginPath(); ctx.moveTo(X(0.62), Y(-0.05)); ctx.quadraticCurveTo(X(0.94), Y(-0.06), X(0.87), Y(0.13)); ctx.quadraticCurveTo(X(0.76), Y(0.27), X(0.48), Y(0.22)); ctx.lineTo(X(0.44), Y(0.18)); ctx.quadraticCurveTo(X(0.62), Y(0.17), X(0.66), Y(0.08)); ctx.quadraticCurveTo(X(0.66), Y(0.02), X(0.58), Y(-0.01)); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "rgba(140,60,55,.35)"; ctx.lineWidth = 1; ctx.stroke();
      /* gros intestin (cadre colique) avec ses bosselures, derrière le grêle */
      var col = [[0.15, 0.84], [0.1, 0.64], [0.1, 0.3], [0.16, 0.25], [0.5, 0.27], [0.86, 0.24], [0.92, 0.3], [0.92, 0.7], [0.86, 0.88], [0.66, 0.93], [0.58, 0.97]].map(function(p){ return [X(p[0]), Y(p[1])]; });
      var cw = g.w * 1.9, tot = 0, q; for (q = 1; q < col.length; q++) tot += Math.hypot(col[q][0] - col[q - 1][0], col[q][1] - col[q - 1][1]);
      function cp(dy){ ctx.beginPath(); col.forEach(function(p, i){ if (i) ctx.lineTo(p[0], p[1] + dy); else ctx.moveTo(p[0], p[1] + dy); }); }
      ctx.save(); ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.shadowColor = "rgba(60,30,15,.25)"; ctx.shadowBlur = 5; ctx.shadowOffsetY = 2;
      ctx.strokeStyle = "#a5785a"; ctx.lineWidth = cw + 2; cp(0); ctx.stroke(); ctx.shadowColor = "transparent";
      ctx.strokeStyle = "#cfa47c"; ctx.lineWidth = cw * 0.86; cp(0); ctx.stroke(); ctx.strokeStyle = "rgba(245,222,195,.55)"; ctx.lineWidth = cw * 0.3; cp(-cw * 0.2); ctx.stroke(); ctx.restore();
      ctx.save(); ctx.strokeStyle = "rgba(130,90,60,.32)"; ctx.lineWidth = 1.4; ctx.lineCap = "round";
      for (var d = cw * 0.6; d < tot - cw * 0.3; d += cw * 0.7){ var p0 = along(col, d), p1 = along(col, d + 2), ang = Math.atan2(p1[1] - p0[1], p1[0] - p0[0]) + Math.PI / 2; ctx.beginPath(); ctx.moveTo(p0[0] - Math.cos(ang) * cw * 0.4, p0[1] - Math.sin(ang) * cw * 0.4); ctx.quadraticCurveTo(p0[0] + Math.cos(ang - 1.57) * 3, p0[1] + Math.sin(ang - 1.57) * 3, p0[0] + Math.cos(ang) * cw * 0.4, p0[1] + Math.sin(ang) * cw * 0.4); ctx.stroke(); }
      ctx.restore();
      g.colEnd = col[0]; g.col = col;
    }
    function step(dt){
      var r = range(), rate = 5;
      if (Math.random() < dt * rate){ var qi = Math.floor(Math.random() * 5); if (AFF.length && Math.random() < 0.7) qi = AFF[Math.floor(Math.random() * AFF.length)];
        parts.push({q: qi, s: 0, xa: sample(NU[qi]), st: 0, a: 1, off: (Math.random() - 0.5) * 0.5}); }
      parts.forEach(function(p){
        if (p.st === 0){ var inGap = p.s > r[0] && p.s < r[1]; p.s += dt * (inGap ? 0.16 : 0.065);
          if (p.s >= p.xa && !p.dec && r[1] > r[0] && p.xa > r[0]){ p.dec = true;
            if (SPEC[p.q]){ if (p.xa < r[1]) p.xa = 9; }
            else if (Math.random() < resid(r[1])){ if (p.xa < r[1]){ p.xa = r[1] + Math.random() * (1 - r[1]) * 0.6; p.late = true; } }
            else p.xa = 9; }
          if (p.s >= p.xa){ p.st = 1; p.t = 0; var q = pos(p.xa); p.x = q[0]; p.y = q[1]; p.ang = q[2] + (Math.random() < 0.5 ? 1 : -1) * Math.PI / 2; }
          else if (p.s >= 1){ p.st = 2; p.t = 0; } }
        else { p.t += dt; p.a = Math.max(0, 1 - p.t / (p.st === 1 ? 0.6 : 2.4)); }
      });
      parts = parts.filter(function(p){ return p.a > 0; });
    }
    var AFF = [];
    function regions(a, b){ var R = [["duodénum", 0, 0.05], ["jéjunum", 0.05, 0.4], ["iléon", 0.4, 1]], out = []; R.forEach(function(q){ if (Math.min(b, q[2]) - Math.max(a, q[1]) > 0.02) out.push(q[0]); }); return out.join(" et ") || "—"; }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, r = range(), i;
      if (!G || G.W !== W || G.H !== H) G = geo();
      var ks = NU.map(function(q){ return kept(q, r[0], r[1]); }), worst = 1, wi = -1;
      ks.forEach(function(v, j){ if (j !== 3 && v < worst){ worst = v; wi = j; } });
      var spW = Math.min(ks[0], ks[4]), spI = ks[0] <= ks[4] ? 0 : 4, cpW = Math.min(ks[1], ks[2]), cpI = ks[1] <= ks[2] ? 1 : 2;
      AFF = [0, 1, 2, 4].filter(function(j){ return 1 - ks[j] > 0.03; }).sort(function(a, b){ return ks[a] - ks[b]; }).slice(0, 2);
      c.clear(); body(ctx, G);
      var pink = "#e79a8e", has = r[1] > r[0];
      if (has){ tube(ctx, 0, r[0], G.w, pink); tube(ctx, r[0], r[1], G.w, pink, true); tube(ctx, r[1], 1, G.w, pink); }
      else tube(ctx, 0, 1, G.w, pink);
      /* les deux bouts agrafés */
      if (has) [r[0], r[1]].forEach(function(s){ var q = pos(s), a = q[2] + Math.PI / 2; ctx.save(); ctx.translate(q[0], q[1]); ctx.rotate(a); ctx.fillStyle = "#5d6670"; D.rr(ctx, -G.w * 0.7, -2.5, G.w * 1.4, 5, 2.5); ctx.fill(); ctx.strokeStyle = "#e9edf2"; ctx.lineWidth = 1.2; for (var k2 = -1; k2 <= 1; k2++){ ctx.beginPath(); ctx.moveTo(k2 * G.w * 0.4 - 2, -4); ctx.lineTo(k2 * G.w * 0.4 + 2, 4); ctx.stroke(); } ctx.restore(); });
      /* nutriments : seuls les plus touchés en couleur */
      parts.forEach(function(p){
        var q, x, y, on = AFF.indexOf(p.q) >= 0;
        if (p.st === 0){ q = pos(Math.min(1, p.s)); x = q[0] - Math.sin(q[2]) * p.off * G.w; y = q[1] + Math.cos(q[2]) * p.off * G.w; }
        else if (p.st === 1){ x = p.x + Math.cos(p.ang) * p.t * G.w * 1.1; y = p.y + Math.sin(p.ang) * p.t * G.w * 1.1; }
        else { var e = along(G.col, p.t * G.ah * 0.22); x = e[0]; y = e[1]; }
        if (on && p.late){ ctx.save(); ctx.globalAlpha = p.a; ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, Math.max(3.4, G.w * 0.36) + 2.5, 0, 6.2832); ctx.stroke(); ctx.restore(); }
        if (on) D.ball(ctx, x, y, Math.max(3.4, G.w * 0.36), NU[p.q].col, p.a); else D.ball(ctx, x, y, Math.max(2.2, G.w * 0.2), "#b8aaa6", p.a * 0.6);
      });
      /* étiquettes des régions (à gauche et à droite de l'abdomen) */
      var lab = [[0.025, "duodénum", -1], [0.22, "jéjunum", 1], [0.93, "iléon → gros intestin", -1]], used = [];
      lab.forEach(function(L){ var q = pos(L[0]), tw = D.tw(ctx, L[1], 12, 800) + 16, lx = L[2] < 0 ? Math.max(4, G.ax - G.aw * 0.06 - tw) : Math.min(W - tw - 4, G.ax + G.aw * 1.06);
        var ly = q[1] + (L[0] === 0.025 ? -G.ah * 0.05 : 0); used.push([L[2], ly]);
        F.lead(ctx, L[2] < 0 ? lx + tw : lx, ly, q[0], q[1]); F.lab(ctx, L[1], lx, ly, {a: "left"}); });
      F.lab(ctx, "foie", G.X(0.1), G.Y(-0.14), {}); F.lab(ctx, "estomac", G.X(0.82), G.Y(-0.14), {});
      if (has){
        /* ciseaux sur le tronçon retiré, étiquette à droite avec ligne de rappel */
        var qm = pos((r[0] + r[1]) / 2), tw2 = D.tw(ctx, "tronçon retiré", 12, 800) + 29, rx = Math.min(W - tw2 - 4, G.ax + G.aw * 1.06), ry = qm[1];
        used.forEach(function(u){ if (u[0] > 0 && Math.abs(u[1] - ry) < 28) ry = u[1] + (ry >= u[1] ? 30 : -30); });
        F.lead(ctx, rx, ry, qm[0], qm[1]); F.lab(ctx, "tronçon retiré", rx, ry, {a: "left", dot: "#c0392b"});
        if (r[1] < 0.93 && resid(r[1]) > 0.1 && AFF.some(function(j){ return !SPEC[j]; })){ var qr = pos(r[1] + (1 - r[1]) * 0.3), ryr = [ry + 32, ry + 64, ry + 96, ry - 32].filter(function(yy){ return yy > G.Y(-0.05) && yy < G.Y(1.0) && !used.some(function(u){ return u[0] > 0 && Math.abs(u[1] - yy) < 26; }); })[0] || ry + 32, twr = D.tw(ctx, "le grêle restant rattrape", 12, 800) + 29, rxr = Math.min(W - twr - 4, rx);
          F.lead(ctx, rxr, ryr, qr[0], qr[1]); F.lab(ctx, "le grêle restant rattrape", rxr, ryr, {a: "left", dot: "#ffffff"}); }
        var sc0 = pos(r[0]), sa = sc0[2], ss = Math.max(9, G.w * 0.9);
        ctx.save(); ctx.translate(sc0[0] - Math.sin(sa) * G.w * 1.6, sc0[1] + Math.cos(sa) * G.w * 1.6); ctx.rotate(sa - 0.6);
        ctx.strokeStyle = "#5d6670"; ctx.lineWidth = 2.2; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(-ss, -ss * 0.25); ctx.lineTo(ss * 0.6, ss * 0.12); ctx.moveTo(-ss, ss * 0.25); ctx.lineTo(ss * 0.6, -ss * 0.12); ctx.stroke();
        ctx.lineWidth = 1.8; ctx.strokeStyle = "#3d4550"; ctx.beginPath(); ctx.arc(-ss * 1.25, -ss * 0.38, ss * 0.28, 0, 6.2832); ctx.stroke(); ctx.beginPath(); ctx.arc(-ss * 1.25, ss * 0.38, ss * 0.28, 0, 6.2832); ctx.stroke(); ctx.restore(); }
      if (demo && T < 5) F.lab(ctx, "attrape le tronçon retiré", G.tx, G.Y(1.0), {});
      var rem = 5 * (1 - (r[1] - r[0])), reg = has ? regions(r[0], r[1]) : "aucun";
      /* cartouche du haut : tronçon retiré et nutriment le plus touché */
      D.card(ctx, 8, 8, W - 16, mob ? 66 : 62, {r: 12, fill: "rgba(255,255,255,.95)", stroke: false});
      D.T(ctx, "tronçon retiré : " + reg + " · reste " + S.fmt(rem, 1) + " m sur 5" + (mob ? "" : " (modèle)"), 20, 23, {s: 12, w: 800, c: "#5f6b7a", a: "left"});
      var big = wi >= 0 && worst < 0.98 ? "le plus touché : " + NU[wi].s + " (−" + S.fmt((1 - worst) * 100, 0) + " %)" : "aucun nutriment touché", bs = mob ? 18 : 22;
      while (bs > 14 && D.tw(ctx, big, bs, 800) > W - 50) bs -= 1;
      if (wi >= 0 && worst < 0.98) D.ball(ctx, 26, mob ? 48 : 46, 6, NU[wi].col);
      D.T(ctx, big, wi >= 0 && worst < 0.98 ? 38 : 20, mob ? 48 : 46, {s: bs, w: 800, c: (SPEC[wi] && worst < 0.7) || worst < 0.6 ? "#a3281a" : "#13233a", a: "left"});
      /* tableau complet sous le canevas */
      tb.set("<b>Encore absorbé</b> · " + NU.map(function(q, j){ return q.n + " : <b>" + S.fmt(ks[j] * 100, 0) + " %</b>" + (j === 3 ? " (le côlon en réabsorbe une grande partie)" : ""); }).join(" · "), "");
      ro.set(0, S.fmt(rem, 1) + " m"); ro.set(1, worst < 0.98 ? NU[wi].s + " (−" + S.fmt((1 - worst) * 100, 0) + " %)" : "aucun");
      var msg = !has ? "Rien n'est retiré : absorption complète." : "Tronçon retiré : " + reg + ". ";
      if (has){
        if (rem < 2) msg += "Moins de 2 m de grêle restant : « syndrome de l'intestin court », nutrition spécialisée nécessaire. ";
        if (spW < 0.7) msg += "Risque de <b>carence</b> en " + NU[spI].n.toLowerCase() + " (−" + S.fmt((1 - spW) * 100, 0) + " %) : " + (spI === 0 ? "le duodénum (et le tout début du jéjunum) est" : "la fin de l'iléon est") + " le seul endroit où ils sont absorbés, le reste du grêle ne peut pas le remplacer. ";
        if (cpW < 0.85) msg += "Glucose, acides aminés et graisses : absorption réduite (" + NU[cpI].s.toLowerCase() + " −" + S.fmt((1 - cpW) * 100, 0) + " %), le grêle restant n'en rattrape qu'une partie. ";
        else msg += "Le grêle restant rattrape l'essentiel du glucose, des acides aminés et des graisses (au moins " + S.fmt(cpW * 100, 0) + " % absorbés) : pas de carence énergétique, l'absorption est seulement ralentie. ";
        if (spW >= 0.7 && cpW >= 0.85 && rem >= 2) msg += "Les carences restent limitées.";
      }
      nt.set(msg, rem < 2 || spW < 0.7 || cpW < 0.85 ? "warn" : "ok");
    }
    k.draw(render);
    var dT = 0;
    for (var w0 = 0; w0 < 200; w0++) step(0.05);
    var L = k.loop(function(dt){ T += dt; step(dt);
      if (demo){ dT += dt; var u = (dT % 20) / 20, tri = u < 0.5 ? u * 2 : 2 - u * 2; ln.set(30); s0.set(Math.round(tri * 70 / 5) * 5); }
      render(); });
    L.play();
  }
});
})();

/*B3D-LIB*/
window.B3D = window.B3D || (function(){
  var B = {}, BG = [244,246,251];
  B.hex = function(h){ h = h.replace("#",""); return [parseInt(h.substr(0,2),16), parseInt(h.substr(2,2),16), parseInt(h.substr(4,2),16)]; };
  B.mix = function(a,b,t){ return [a[0]+(b[0]-a[0])*t, a[1]+(b[1]-a[1])*t, a[2]+(b[2]-a[2])*t]; };
  B.css = function(a,al){ return "rgba("+Math.round(a[0])+","+Math.round(a[1])+","+Math.round(a[2])+","+(al===undefined?1:al)+")"; };
  B.cam = function(yaw,pitch,dist){ return {yaw:yaw, pitch:pitch, dist:dist||7, auto:true, hold:false}; };
  B.rot = function(cam,x,y,z){
    var cy=Math.cos(cam.yaw), sy=Math.sin(cam.yaw), cp=Math.cos(cam.pitch), sp=Math.sin(cam.pitch);
    var x1=cy*x+sy*z, z1=-sy*x+cy*z, y1=cp*y+sp*z1, z2=-sp*y+cp*z1; return [x1,y1,z2];
  };
  /* glisser = tourner (souris et doigt) */
  B.drag = function(c, cam, redraw){
    c.cv.style.touchAction = "none"; c.cv.style.cursor = "grab";
    var lx=0, ly=0, dn=false;
    c.pointer(function(t,p){
      if (t==="down"){ dn=true; lx=p.x; ly=p.y; cam.hold=true; c.cv.style.cursor="grabbing"; }
      else if (t==="drag" && dn){ cam.yaw -= (p.x-lx)*0.012; cam.pitch += (p.y-ly)*0.01; cam.pitch = Math.max(-1.45, Math.min(1.45, cam.pitch)); lx=p.x; ly=p.y; if (redraw) redraw(); }
      else if (t==="up"){ dn=false; cam.hold=false; c.cv.style.cursor="grab"; }
    });
  };
  B.spin = function(cam, dt, speed){ if (cam.auto && !cam.hold) cam.yaw += dt*(speed||0.35); };
  B.background = function(c){
    var ctx=c.ctx, g=ctx.createLinearGradient(0,0,0,c.H); g.addColorStop(0,"#fbfcff"); g.addColorStop(1,"#e9eef7");
    ctx.fillStyle=g; ctx.fillRect(0,0,c.W,c.H);
  };
  B.hint = function(c, txt){
    var ctx=c.ctx; ctx.save(); ctx.font="600 11px Mulish,system-ui,sans-serif"; ctx.fillStyle="#8a95a3"; ctx.textAlign="left"; ctx.textBaseline="alphabetic";
    ctx.fillText(txt || "Glisse pour tourner la vue en 3D", 10, c.H-10); ctx.restore();
  };
  B.scene = function(c, cam, scale, fogD){
    var items=[], labels=[], ctx=c.ctx, fd=fogD||4;
    var S = {};
    S.P = function(p){ var r=B.rot(cam,p[0],p[1],p[2]); var k=cam.dist/(cam.dist+r[2]); return {x:c.W/2+r[0]*k*scale, y:c.H/2-r[1]*k*scale, z:r[2], k:k}; };
    function fog(z){ return Math.max(0, Math.min(1, (z+fd)/(2*fd)))*0.5; }
    S.sphere = function(p, r, col, al, ring){
      var q=S.P(p), rr=r*q.k*scale; if (rr<0.4) return;
      items.push({z:q.z, f:function(){
        var base=B.mix(col, BG, fog(q.z));
        var g=ctx.createRadialGradient(q.x-.35*rr,q.y-.4*rr,rr*.08,q.x,q.y,rr);
        g.addColorStop(0,B.css(B.mix(base,[255,255,255],.6))); g.addColorStop(.5,B.css(base)); g.addColorStop(1,B.css(B.mix(base,[0,0,20],.42)));
        ctx.globalAlpha = al===undefined?1:al; ctx.fillStyle=g; ctx.beginPath(); ctx.arc(q.x,q.y,rr,0,6.2832); ctx.fill();
        if (ring){ ctx.strokeStyle=ring; ctx.lineWidth=Math.max(1,rr*.12); ctx.stroke(); }
        ctx.globalAlpha=1; }});
      return q;
    };
    S.line = function(a, b, w, col, al, dash){
      var p=S.P(a), q=S.P(b), z=(p.z+q.z)/2, wd=w*(p.k+q.k)/2*scale;
      items.push({z:z, f:function(){
        ctx.globalAlpha = al===undefined?1:al; ctx.lineCap="round"; ctx.strokeStyle=B.css(B.mix(col,BG,fog(z)));
        if (dash) ctx.setLineDash(dash);
        ctx.lineWidth=Math.max(.6,wd); ctx.beginPath(); ctx.moveTo(p.x,p.y); ctx.lineTo(q.x,q.y); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha=1; }});
    };
    /* cylindre ombré entre a et b (rayon r) */
    S.tube = function(a, b, r, col, al){
      var p=S.P(a), q=S.P(b), z=(p.z+q.z)/2, wd=2*r*(p.k+q.k)/2*scale;
      items.push({z:z, f:function(){
        var base=B.mix(col,BG,fog(z)); ctx.globalAlpha = al===undefined?1:al; ctx.lineCap="round";
        var ws=[1,.7,.4,.18], cs=[B.mix(base,[0,0,20],.4), B.mix(base,[0,0,20],.12), base, B.mix(base,[255,255,255],.5)];
        var dx=(q.x-p.x), dy=(q.y-p.y), L=Math.sqrt(dx*dx+dy*dy)||1, nx=-dy/L, ny=dx/L;
        for (var i=0;i<4;i++){ var off=(i>=2? -0.18:0)*wd/2; ctx.strokeStyle=B.css(cs[i]); ctx.lineWidth=Math.max(.6,wd*ws[i]);
          ctx.beginPath(); ctx.moveTo(p.x+nx*off,p.y+ny*off); ctx.lineTo(q.x+nx*off,q.y+ny*off); ctx.stroke(); }
        ctx.globalAlpha=1; }});
    };
    /* face plane (liste de points 3D), normale n (3D), ombrage de Lambert */
    S.poly = function(pts, col, n, al, stroke, back){
      var ps=pts.map(S.P), z=0; ps.forEach(function(p){ z+=p.z; }); z/=ps.length; if (back) z=99;
      var sh=0.75;
      if (n){ var r=B.rot(cam,n[0],n[1],n[2]), L=Math.sqrt(r[0]*r[0]+r[1]*r[1]+r[2]*r[2])||1; var d=(-0.35*r[0]+0.55*r[1]-0.75*r[2])/L; sh=0.55+0.45*Math.abs(d); }
      items.push({z:z, f:function(){
        var base=B.mix(col,BG,fog(z)); base=B.mix([0,0,20],base,Math.min(1,sh)); if (sh>1) base=B.mix(base,[255,255,255],sh-1);
        ctx.globalAlpha=al===undefined?1:al; ctx.fillStyle=B.css(base); ctx.beginPath(); ctx.moveTo(ps[0].x,ps[0].y);
        for (var i=1;i<ps.length;i++) ctx.lineTo(ps[i].x,ps[i].y); ctx.closePath(); ctx.fill();
        if (stroke){ ctx.strokeStyle=stroke; ctx.lineWidth=.8; ctx.stroke(); } ctx.globalAlpha=1; }});
    };
    S.label = function(p, txt, col, size, dx, dy, align){ labels.push({q:S.P(p), t:txt, c:col||"#0f1b2d", s:size||12, dx:dx||0, dy:dy||0, a:align||"center"}); };
    S.flush = function(){
      items.sort(function(a,b){ return b.z-a.z; });
      for (var i=0;i<items.length;i++) items[i].f();
      ctx.save(); ctx.textBaseline="middle";
      labels.forEach(function(l){ ctx.font="700 "+l.s+"px Mulish,system-ui,sans-serif"; ctx.textAlign=l.a;
        var w=ctx.measureText(l.t).width, x=l.q.x+l.dx, y=l.q.y+l.dy;
        ctx.fillStyle="rgba(255,255,255,.82)"; var bx = l.a==="center"? x-w/2 : (l.a==="left"? x : x-w); ctx.fillRect(bx-3,y-l.s*.62,w+6,l.s*1.25);
        ctx.fillStyle=l.c; ctx.fillText(l.t,x,y); });
      ctx.restore();
    };
    return S;
  };
  return B;
})();
/*B3D-LIB-END*/

/*B3D-ADD:b3-3d-villosite*/
SFA.sim({
  id:"b3-3d-villosite", ch:"c04", tag:"3D · absorption",
  titre:"Une forêt de villosités : où partent les nutriments absorbés ?",
  resume:"Des villosités de l'intestin grêle en 3D : le glucose et les acides aminés partent dans le sang, les lipides dans la lymphe.",
  but:"Choisis un nutriment et la concentration dans la lumière de l'intestin. Observe où il est absorbé et par quel vaisseau il quitte la villosité. Supprime les villosités (paroi lisse) et compare le nombre de molécules absorbées. Glisse pour tourner.",
  aRetenir:"La paroi de l'intestin grêle est couverte de villosités (puis de microvillosités) : cela multiplie la surface d'absorption. Dans chaque villosité, un réseau de capillaires sanguins reçoit le glucose, les acides aminés, l'eau et les sels : ce sang passe par la veine porte puis par le foie avant le reste du corps. Un vaisseau lymphatique central (chylifère) reçoit les lipides (sous forme de petites gouttelettes) : la lymphe rejoint le sang sans passer d'abord par le foie.",
  piege:"« Tout ce qui est absorbé va dans le sang » est inexact : les lipides empruntent d'abord la lymphe. Et l'absorption n'est pas la digestion : un nutriment doit d'abord être découpé en petites molécules (glucose, acides aminés, acides gras) pour traverser la paroi.",
  build:function(k, S){
    var B = window.B3D, c = k.canvas(430), cam = B.cam(0.7, 0.45, 8);
    var nut = k.seg("Nutriment", [["glu","Glucose"],["aa","Acides aminés"],["lip","Lipides"],["mix","Les trois"]], "mix", function(){ reset(); });
    var conc = k.slider("Concentration dans la lumière", 10, 100, 5, 60, "%");
    var vil = k.toggle("Paroi avec villosités", true, function(){ reset(); });
    var rot = k.toggle("Rotation automatique", false, function(v){ cam.auto = v; });
    var ro = k.readouts(["Absorbés (cumul)", "Vers le sang (foie)", "Vers la lymphe", "Débit (par 10 s)"]);
    var nt = k.note("", "");
    cam.auto = false;
    var TY = {glu:{c:B.hex("#f59e0b"), n:"glucose"}, aa:{c:B.hex("#7c3aed"), n:"acide aminé"}, lip:{c:B.hex("#facc15"), n:"lipide"}};
    var VX = [-0.9, 0, 0.9], VH = 1.3, VR = 0.27, P = [], tot = 0, toBlood = 0, toLymph = 0, hist = [], T = 0, acc = 0;
    function reset(){ P = []; tot = 0; toBlood = 0; toLymph = 0; hist = []; T = 0; acc = 0; }
    function rnd(){ return Math.random() * 2 - 1; }
    function pick(){ if (nut.value !== "mix") return nut.value; return ["glu", "aa", "lip"][Math.floor(Math.random() * 3)]; }
    function step(dt){
      T += dt; acc += dt * (conc.value / 100) * 14;
      while (acc >= 1){ acc -= 1; if (P.filter(function(p){ return p.s === 0; }).length < 70) P.push({s:0, t:pick(), x:rnd() * 1.6, y:2.1 + Math.random() * 0.2, z:rnd() * 1.6, vx:rnd(), vz:rnd(), vy:-0.35 - Math.random() * 0.3, u:0}); }
      P.forEach(function(p){
        if (p.s === 0){
          p.vx = 0.95 * p.vx + 0.3 * rnd(); p.vz = 0.95 * p.vz + 0.3 * rnd();
          p.x += p.vx * dt * 0.8; p.z += p.vz * dt * 0.8; p.y += p.vy * dt;
          p.x = Math.max(-1.6, Math.min(1.6, p.x)); p.z = Math.max(-1.6, Math.min(1.6, p.z));
          if (vil.value){
            for (var i = 0; i < 3; i++) for (var j = 0; j < 3; j++){
              var d = Math.hypot(p.x - VX[i], p.z - VX[j]);
              if (p.y < VH + 0.1 && p.y > 0.1 && d < VR + 0.12){ p.s = 1; p.vi = VX[i]; p.vj = VX[j]; p.u = 0; p.ang = Math.atan2(p.z - VX[j], p.x - VX[i]); p.ytop = Math.min(VH, p.y); }
            }
            if (p.y < 0.05){ p.y = 0.05; p.vy = Math.abs(p.vy) * 0.6; }
          } else {
            if (p.y < 0.05){ if (Math.random() < 0.12){ p.s = 2; p.u = 0; p.vi = p.x; p.vj = p.z; p.y = 0; } else { p.y = 0.05; p.vy = 0.5; } }
          }
          if (p.y > 2.4) p.dead = true;
        } else if (p.s === 1){
          /* à l'intérieur de la villosité : vers le bas, dans le capillaire ou le chylifère */
          p.u += dt * 0.9; var f = Math.min(1, p.u);
          var inner = p.t === "lip" ? 0 : 0.14;
          p.x = p.vi + inner * Math.cos(p.ang * (1 - f)); p.z = p.vj + inner * Math.sin(p.ang * (1 - f));
          p.y = p.ytop * (1 - f); if (f >= 1){ p.s = 2; p.u = 0; }
        } else if (p.s === 2){
          p.u += dt * 0.5; var g = Math.min(1, p.u), tx = p.t === "lip" ? 1.9 : -1.9;
          if (g === 1 && !p.counted){ p.counted = true; tot++; if (p.t === "lip") toLymph++; else toBlood++; hist.push(T); }
          p.x = p.vi + (tx - p.vi) * g; p.y = -0.22 * Math.sin(Math.PI * Math.min(1, g * 1.0)) - 0.02; p.z = p.vj + ((p.t === "lip" ? 1.0 : -1.0) * 1.8 - p.vj) * (g > 0.7 ? (g - 0.7) / 0.3 : 0) * 0.0 + (p.vj) * (1 - g);
          if (g >= 1){ p.s = 3; p.u = 0; }
        } else if (p.s === 3){
          p.u += dt * 0.7; p.z += (p.t === "lip" ? 1 : -1) * dt * 1.2 * 1.0; p.x = p.t === "lip" ? 1.9 : -1.9; p.y = -0.06; if (p.u > 1.6) p.dead = true;
        }
      });
      P = P.filter(function(p){ return !p.dead; });
      hist = hist.filter(function(h){ return h > T - 10; });
    }
    B.drag(c, cam, function(){ render(); });
    function render(){
      B.background(c);
      var sc = B.scene(c, cam, Math.min(c.W / 4.3, c.H / 4.4), 4);
      var FL = B.hex("#f0c6b4");
      /* sol : muqueuse */
      for (var a = -2; a < 2; a++) for (var b = -2; b < 2; b++) sc.poly([[a * 0.85 - 0.0, 0, b * 0.85], [a * 0.85 + 0.85, 0, b * 0.85], [a * 0.85 + 0.85, 0, b * 0.85 + 0.85], [a * 0.85, 0, b * 0.85 + 0.85]], FL, [0, 1, 0], 1, "rgba(160,80,60,.25)", true);
      /* vaisseaux collecteurs sous la paroi */
      sc.tube([-1.9, -0.12, -1.9], [-1.9, -0.12, 1.9], 0.07, B.hex("#dc2626")); sc.tube([1.9, -0.12, -1.9], [1.9, -0.12, 1.9], 0.07, B.hex("#f5e6a8"));
      sc.label([-1.9, -0.4, 1.9], "vers le foie", "#b91c1c", 10, 0, 0); sc.label([1.9, -0.4, 1.9], "vers la lymphe", "#a16207", 10, 0, 0);
      if (vil.value) for (var i = 0; i < 3; i++) for (var j = 0; j < 3; j++){
        var x = VX[i], z = VX[j];
        sc.tube([x, 0, z], [x, VH, z], VR, B.hex("#e9a8a0"), 0.55); sc.sphere([x, VH, z], VR, B.hex("#e9a8a0"), 0.55);
        sc.tube([x + 0.14, 0, z], [x + 0.14, VH - 0.05, z], 0.05, B.hex("#dc2626")); sc.tube([x - 0.14, 0, z], [x - 0.14, VH - 0.05, z], 0.05, B.hex("#b91c1c"));
        sc.tube([x, 0, z], [x, VH - 0.1, z], 0.06, B.hex("#fde68a"), 0.9);
      }
      P.forEach(function(p){ sc.sphere([p.x, p.y, p.z], p.t === "lip" ? 0.11 : 0.075, TY[p.t].c, 1, p.t === "lip" ? "#a16207" : null); });
      sc.label([0, 2.4, 0], "lumière de l'intestin", "#0f1b2d", 10, 0, 0);
      if (vil.value) sc.label([VX[2], VH + 0.45, VX[0]], "villosité", "#0f1b2d", 10, 0, 0);
      sc.flush(); B.hint(c);
      var ctx = c.ctx; ctx.save(); ctx.font = "700 11px Mulish,system-ui,sans-serif"; ctx.textBaseline = "middle";
      [["glucose", "#f59e0b"], ["acide aminé", "#7c3aed"], ["lipide", "#facc15"]].forEach(function(q, n){ ctx.fillStyle = q[1]; ctx.beginPath(); ctx.arc(14, 16 + n * 17, 5, 0, 6.3); ctx.fill(); ctx.fillStyle = "#0f1b2d"; ctx.fillText(q[0], 24, 16 + n * 17); });
      ctx.fillStyle = "#dc2626"; ctx.fillRect(10, 68, 9, 4); ctx.fillStyle = "#0f1b2d"; ctx.fillText("capillaire sanguin", 24, 70);
      ctx.fillStyle = "#e8c95a"; ctx.fillRect(10, 85, 9, 4); ctx.fillStyle = "#0f1b2d"; ctx.fillText("chylifère (lymphe)", 24, 87); ctx.restore();
      ro.set(0, tot); ro.set(1, toBlood); ro.set(2, toLymph); ro.set(3, hist.length);
      var msg, kind = "";
      if (!vil.value){ msg = "Paroi lisse : seule la surface plane absorbe. Le débit d'absorption s'effondre : sans villosités, un grêle de 5 à 7 m n'absorberait presque rien."; kind = "warn"; }
      else if (nut.value === "glu") msg = "Le glucose traverse l'épithélium et entre dans un capillaire sanguin : direction la veine porte, puis le foie.";
      else if (nut.value === "aa") msg = "Les acides aminés suivent la même route que le glucose : capillaire sanguin, veine porte, foie.";
      else if (nut.value === "lip") msg = "Les lipides (petites gouttelettes) entrent dans le chylifère, vaisseau lymphatique au centre de la villosité : ils rejoignent le sang sans passer d'abord par le foie.";
      else msg = "Deux routes : glucose et acides aminés vont dans les capillaires (côté gauche, vers le foie), les lipides dans le chylifère (côté droit, lymphe).";
      nt.set(msg, kind);
    }
    k.draw(render);
    for (var w0 = 0; w0 < 160; w0++) step(0.05);
    var L = k.loop(function(dt){ B.spin(cam, dt, 0.25); step(dt); render(); });
    L.play();
  }
});
/*B3D-ADD-END:b3-3d-villosite*/
