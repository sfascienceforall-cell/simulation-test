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

/* ===== 1 · Thorax-modèle ===== */
SFA.sim({
  id:"b3-c05-thorax-modele", ch:"c05", tag:"Classique · tombe souvent",
  titre:"Le thorax-modèle : abaisse le diaphragme",
  resume:"Une cloche, un ballon, une membrane : pourquoi l'air entre quand le volume augmente ?",
  but:"Tire la membrane (diaphragme) vers le bas. Compare le modèle avec ballon, l'air enfermé sans ballon (loi de Boyle) et la cloche percée.",
  aRetenir:"Quand le diaphragme descend (et les côtes montent), le volume de la cage thoracique augmente : la pression qui y règne diminue, devient plus faible que la pression atmosphérique et l'air entre dans les poumons, qui se gonflent. À l'expiration, le volume diminue et l'air sort. Pour une quantité d'air fixée : pression × volume = constante (loi de Boyle).",
  piege:"Les poumons ne se gonflent pas « tout seuls » ni par des muscles à l'intérieur : ils suivent le volume du thorax. Si la cage thoracique est percée (pneumothorax), l'air entre dans l'espace autour du poumon et celui-ci ne suit plus le mouvement. (Modèle simplifié, ordres de grandeur.)",
  build:function(k,S){
    var c = k.canvas(340);
    var mode = k.seg("Modèle", [["b","Cloche + ballon"],["s","Air enfermé, sans ballon"],["p","Cloche percée"]], "b");
    var dv = k.slider("Volume gagné par la cloche (membrane tirée)", 0, .6, .05, 0, "L");
    var tt = 0, lp = k.loop(function(dt){ tt += dt; dv.set(Math.round(.3*(1-Math.cos(2*Math.PI*tt/4))/.05)*.05); k.redraw(); });
    k.button("▶ Respirer / pause", function(){ if (lp.running) lp.pause(); else lp.play(); }, true);
    var ro = k.readouts(["Pression dans la cloche","Pression atmosphérique","Volume du ballon"]);
    var nt = k.note("","");
    var P0 = 101.3, Vj0 = 1.0, E = .5;
    function solve(d){
      var lo = 0, hi = d, i;
      if (d <= 0) return 0;
      for (i=0;i<60;i++){ var x = (lo+hi)/2, f = P0*(1 - Vj0/(Vj0+d-x)) - E*x; if (f > 0) lo = x; else hi = x; }
      return (lo+hi)/2;
    }
    k.draw(function(){
      c.clear(); var g = c.ctx, d = dv.value, m = mode.value, x = 0, pj = P0;
      if (m==="b"){ x = solve(d); pj = P0 - E*x; }
      else if (m==="s"){ pj = P0*Vj0/(Vj0+d); }
      var cx = c.W/2, jw = Math.min(200,c.W-120), jt = 70, jb = 250, jl = cx-jw/2, jr = cx+jw/2;
      /* cloche */
      g.save(); g.strokeStyle = P.ink; g.lineWidth = 3; g.fillStyle = "rgba(190,215,240,.35)";
      g.beginPath(); g.moveTo(jl,jb); g.lineTo(jl,jt+30); g.quadraticCurveTo(jl,jt,cx-20,jt); g.lineTo(cx+20,jt); g.quadraticCurveTo(jr,jt,jr,jt+30); g.lineTo(jr,jb); g.fill(); g.stroke(); g.restore();
      /* tube en Y */
      D.line(c,cx,jt-34,cx,jt+36,P.ink,5);
      T(c,"air extérieur",cx,jt-46,{size:12,color:P.grey});
      /* ballon */
      if (m==="b"){ var r = 10 + 105*Math.sqrt(x/.6)*.55; r = Math.min(r,(jw/2)-8); ctxBalloon(c,cx,jt+36+r*.8,r,x); }
      else if (m==="p"){ D.line(c,jl,jt+90,jl-30,jt+90,P.red,4); T(c,"trou",jl-32,jt+76,{size:12,color:P.red,align:"right"}); ctxBalloon(c,cx,jt+36+11*.8,11,0); }
      /* membrane / diaphragme */
      var dy = d/.6*40;
      g.save(); g.strokeStyle = "#b56a50"; g.lineWidth = 6; g.beginPath(); g.moveTo(jl,jb); g.quadraticCurveTo(cx,jb+dy*1.3,jr,jb); g.stroke(); g.restore();
      D.line(c,cx,jb+dy*.65,cx,jb+dy*.65+28,P.ink,3); circ(c,cx,jb+dy*.65+32,5,P.ink);
      T(c,"membrane (diaphragme)",cx,jb+66+10,{size:12,color:"#b56a50"});
      if (d>0.01 && m!=="s"){ D.arrow(c,cx,jt-22,cx,jt+6,P.acc,3); }
      ro.set(0,S.fmt(pj,m==="s"?1:2)+" kPa"); ro.set(1,S.fmt(P0,1)+" kPa"); ro.set(2,m==="b" ? S.fmt(x,2)+" L" : m==="p" ? "0 L" : "pas de ballon");
      nt.set(m==="s" ? "Air enfermé : P × V = constante. Volume ×"+S.fmt((Vj0+d)/Vj0,2)+" donc pression ÷ "+S.fmt((Vj0+d)/Vj0,2)+". Dans un vrai thorax, cette baisse de pression fait entrer l'air." : m==="p" ? "Cloche percée : l'air entre aussi autour du ballon, la pression est la même partout : le ballon ne se gonfle plus." : d<=0 ? "Membrane au repos : pas de gonflement." : "La pression dans la cloche baisse de "+S.fmt(P0-pj,2)+" kPa : l'air entre par le tube et gonfle le ballon de "+S.fmt(x,2)+" L.","ok");
    });
    function ctxBalloon(c,x,y,r,v){ var g = c.ctx; g.save(); g.fillStyle = "rgba(242,150,140,.75)"; g.strokeStyle = "#b8473c"; g.lineWidth = 2.5; g.beginPath(); g.ellipse(x,y,r*.82,r,0,0,6.2832); g.fill(); g.stroke(); g.restore(); }
  }
});

/* ===== 2 · Échanges alvéolaires ===== */
/* <v8 b3-c05-air-inspire-expire> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « labo épuré » : des poumons en volume qui respirent, 100 molécules d'air suivent les bronches ; dessous, les mêmes 100 molécules comptées, à l'entrée et à la sortie */
var H = 650, TF = 26, CO = "#e07b1a", CT = "#a85a00", NN = "#a3aebc";
function hasard(s){ return function(){ s = (s + 0x6D2B79F5) >>> 0; var t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
/* contours des deux poumons : x = distance au milieu du corps, y de 0 (sommet) à 1 (base) ; 0 : poumon droit (à gauche de l'écran, trois lobes), 1 : poumon gauche (place du cœur, deux lobes) */
var CT0 = [[[0.20, 0]], [[0.35, 0.01], [0.49, 0.30], [0.54, 0.62]], [[0.565, 0.80], [0.575, 0.92], [0.56, 0.99]], [[0.47, 0.89], [0.29, 0.83], [0.13, 0.91]], [[0.085, 0.90], [0.10, 0.72], [0.10, 0.60]], [[0.10, 0.50], [0.065, 0.44], [0.07, 0.33]], [[0.075, 0.14], [0.11, 0.01], [0.20, 0]]],
    CT1 = [[[0.20, 0]], [[0.35, 0.01], [0.49, 0.30], [0.54, 0.62]], [[0.565, 0.80], [0.575, 0.92], [0.56, 0.99]], [[0.48, 0.89], [0.34, 0.84], [0.215, 0.92]], [[0.16, 0.91], [0.27, 0.80], [0.235, 0.66]], [[0.20, 0.53], [0.065, 0.49], [0.07, 0.33]], [[0.075, 0.14], [0.11, 0.01], [0.20, 0]]],
    FIS = [[[[0.095, 0.40], [0.25, 0.40], [0.38, 0.47], [0.525, 0.53]], [[0.10, 0.47], [0.24, 0.56], [0.36, 0.72], [0.44, 0.895]]], [[[0.075, 0.36], [0.24, 0.46], [0.42, 0.66], [0.47, 0.90]]]];
function poly(C){ var P = [], i, j; for (i = 1; i < C.length; i++){ var a = C[i - 1][C[i - 1].length - 1], b = C[i]; for (j = 0; j < 12; j++){ var u = j / 12, v = 1 - u; P.push([v * v * v * a[0] + 3 * v * v * u * b[0][0] + 3 * v * u * u * b[1][0] + u * u * u * b[2][0], v * v * v * a[1] + 3 * v * v * u * b[0][1] + 3 * v * u * u * b[1][1] + u * u * u * b[2][1]]); } } return P; }
function dans(P, x, y){ var k = false, i, j; for (i = 0, j = P.length - 1; i < P.length; j = i++) if ((P[i][1] > y) !== (P[j][1] > y) && x < (P[j][0] - P[i][0]) * (y - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0]) k = !k; return k; }
/* arbre des bronches : nœuds {x, y, p parent, w largeur}, et chemins de la trachée à chaque extrémité */
var ARB = (function(){ var R = hasard(23), N = [{x: 0, y: -0.24, p: -1, w: 0.07}, {x: 0, y: 0.20, p: 0, w: 0.07}], F = [], PO = [poly(CT0), poly(CT1)];
  [0, 1].forEach(function(k){ var s = k ? 1 : -1; N.push({x: s * 0.115, y: 0.335, p: 1, w: 0.046}); var h = N.length - 1;
    function pousse(i, a, l, w, d){ var n = N[i], x = n.x + s * Math.sin(a) * l, y = n.y + Math.cos(a) * l; if (d < 0 || !dans(PO[k], Math.abs(x) + 0.018, y + 0.02) || !dans(PO[k], Math.abs(x) - 0.012, y) || !dans(PO[k], Math.abs(x), y - 0.03)){ F.push(i); return; } N.push({x: x, y: y, p: i, w: w}); var j = N.length - 1, e = 0.36 + R() * 0.16; pousse(j, a + e, l * (0.80 + R() * 0.06), w * 0.70, d - 1); pousse(j, a - e, l * (0.80 + R() * 0.06), w * 0.70, d - 1); }
    (k ? [[2.45, 0.13], [1.55, 0.12], [0.95, 0.15], [0.42, 0.13]] : [[2.45, 0.13], [1.6, 0.13], [0.85, 0.15], [0.22, 0.14]]).forEach(function(b){ pousse(h, b[0], b[1], 0.026, 5); }); });
  var C = F.filter(function(f, i){ return F.indexOf(f) === i; }).map(function(f){ var L = [], i = f; while (i >= 0){ L.unshift([N[i].x, N[i].y]); i = N[i].p; } var z = [0]; for (i = 1; i < L.length; i++) z.push(z[i - 1] + Math.hypot(L[i][0] - L[i - 1][0], L[i][1] - L[i - 1][1])); return {L: L, z: z}; });
  return {N: N, C: C}; })();
/* 100 molécules : rang dans la composition (mélangé) et extrémité visée */
var MOL = (function(){ var R = hasard(4), P = [], i, j, t; for (i = 0; i < 100; i++) P.push(i); for (i = 99; i > 0; i--){ j = Math.floor(R() * (i + 1)); t = P[i]; P[i] = P[j]; P[j] = t; } return P.map(function(r){ return {r: r, c: (function(){ var s = R() < 0.53 ? -1 : 1, L = []; ARB.C.forEach(function(z, n){ if (z.L[2][0] * s > 0) L.push(n); }); return L[Math.floor(R() * L.length)]; })(), dx: (R() - 0.5) * 2, f: R() * 6.28}; }); })();
SFA.sim({
  id:"b3-c05-air-inspire-expire", ch:"c05", tag:"Comparaison · animation",
  titre:"Air inspiré, air expiré : ce que les poumons changent",
  resume:"Sur 100 molécules inspirées, 21 sont du dioxygène ; il en ressort encore 17. Compare l'air qui entre et l'air qui sort.",
  but:"Glisse le diaphragme (l'anneau sous les poumons) pour respirer toi-même, et règle l'effort. Compte les molécules : 100 à l'entrée, 100 à la sortie, mais pas les mêmes.",
  aRetenir:"L'air inspiré contient environ 21 % de O₂ et 0,04 % de CO₂ ; l'air expiré environ 16 à 17 % de O₂ et 3,5 à 5 % de CO₂ (et de la vapeur d'eau). On n'expire donc pas que du CO₂ : on n'a utilisé qu'une petite partie du dioxygène inspiré. À l'effort, on ventile plus et on prélève plus de O₂.",
  piege:"L'air expiré contient encore beaucoup de dioxygène (environ 16 à 17 %) : c'est pourquoi le bouche-à-bouche fonctionne. Et le diazote (environ 79 %) n'est pas utilisé par le corps. (Composition en air sec, valeurs moyennes simplifiées.)",
  build:function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), T0 = 0, ph = 0, tire = false, sens = 1, G = {};
    var ef = k.slider("Intensité de l'effort", 0, 100, 5, 0, "%", function(){ demo.stop(); });
    var demo = D.demo(k, function(){ drive(0); }), ro = k.readouts(["Air brassé", "O₂ prélevé", "CO₂ rejeté", "Part du O₂ retenue"]), nt = D.note(k);
    /* phase de la respiration pendant la démo : un demi-tour pour inspirer, un demi-tour pour expirer */
    var PH = [[0, 0], [3.2, 1], [6.5, 1.5], [10, 2], [13.6, 3], [15.6, 3.8], [20.3, 7], [22.1, 8], [26, 9]], EF = [[13.8, 0], [15.7, 100], [20.3, 100], [21.6, 0]];
    function va(t, L, lis){ var i; if (t <= L[0][0]) return L[0][1]; for (i = 1; i < L.length; i++) if (t <= L[i][0]){ var u = D.u(t, L[i - 1][0], L[i][0]); return D.lerp(L[i - 1][1], L[i][1], lis ? D.ease(u) : u); } return L[L.length - 1][1]; }
    function drive(t){ ph = va(t, PH) % 1; ef.set(Math.round(va(t, EF, 1) / 5) * 5); }
    var TI = [[0, "Ton souffle contient-il du dioxygène ?", ""],
      [3.2, [["Air inspiré : "], ["21 % de dioxygène", D.BLUE]], ["21 molécules sur 100 ; presque tout le reste est du diazote", "21 molécules sur 100"]],
      [6.5, [["Air expiré : "], ["encore 17 %", D.BLUE]], ["le corps n'en a gardé que 4 sur 21", "le corps en garde 4 sur 21"]],
      [10, [["Le CO_{2} "], ["passe à 3,5 %", CT]], ["il n'y en avait que 0,04 % dans l'air inspiré", "0,04 % dans l'air inspiré"]],
      [13.7, "Et si tu cours ?", ""],
      [15.9, [["10 fois plus d'air "], ["par minute", D.BLUE]], ["60 L au lieu de 6, et il reste 16 % de dioxygène", "60 L au lieu de 6 ; il reste 16 % de O_{2}"]],
      [20.3, [["Oui : "], ["16 à 17 % de dioxygène", D.BLUE]], ["ton souffle peut donc aider quelqu'un : le bouche-à-bouche", "d'où l'intérêt du bouche-à-bouche"]]];
    function comp(E){ return {o: 17.0 - 1.1 * E, c: 3.5 + 1.6 * E, vent: 6 + 54 * E, fr: 14 + 26 * E}; }
    c.pointer(function(type, q){ var p = V.pt(q), h = G.h && Math.hypot(p.x - G.h[0], p.y - G.h[1]) < 34; if (type === "move"){ c.cv.style.cursor = h ? "ns-resize" : "default"; return; }
      if (type === "down" && h){ tire = true; demo.stop(); } if (tire && (type === "down" || type === "drag")){ var v0 = (1 - Math.cos(6.28318 * ph)) / 2, v = D.clamp((p.y - G.h0) / (G.h1 - G.h0), 0.002, 0.998); if (Math.abs(v - v0) > 0.002) sens = v > v0 ? 1 : -1; var z = Math.acos(1 - 2 * v) / 6.28318; ph = sens > 0 ? z : 1 - z; render(); } if (type === "up") tire = false; });
    function trace(ctx, C, m, s){ ctx.beginPath(); C.forEach(function(q, i){ var a = q.map(function(z){ return m(s * z[0], z[1]); }); if (!i) ctx.moveTo(a[0][0], a[0][1]); else ctx.bezierCurveTo(a[0][0], a[0][1], a[1][0], a[1][1], a[2][0], a[2][1]); }); ctx.closePath(); }
    /* buste, côtes, poumons, bronches, diaphragme */
    function thorax(ctx, W, cx, y0, E, v, dk){ function m(x, y){ return [cx + x * E * (1 + 0.055 * v), y0 + (y < 0.2 ? y : 0.2 + (y - 0.2) * (1 + 0.115 * v)) * E]; } G.m = m;
      D.raw(ctx, function(){
        var pe = dk ? ["#22344f", "#182740"] : ["#f3dccb", "#e9c8b2"], a, i;
        ctx.save(); ctx.beginPath(); ctx.moveTo(cx - 0.20 * E, y0 - 0.30 * E); ctx.bezierCurveTo(cx - 0.20 * E, y0 - 0.06 * E, cx - 0.44 * E, y0 - 0.06 * E, cx - 0.70 * E, y0 + 0.04 * E); ctx.bezierCurveTo(cx - 0.86 * E, y0 + 0.12 * E, cx - 0.84 * E, y0 + 0.4 * E, cx - 0.80 * E, y0 + 1.2 * E); ctx.lineTo(cx + 0.80 * E, y0 + 1.2 * E); ctx.bezierCurveTo(cx + 0.84 * E, y0 + 0.4 * E, cx + 0.86 * E, y0 + 0.12 * E, cx + 0.70 * E, y0 + 0.04 * E); ctx.bezierCurveTo(cx + 0.44 * E, y0 - 0.06 * E, cx + 0.20 * E, y0 - 0.06 * E, cx + 0.20 * E, y0 - 0.30 * E); ctx.closePath();
        ctx.fillStyle = D.lin(ctx, cx - 0.85 * E, 0, cx + 0.85 * E, 0, [[0, pe[1]], [0.3, pe[0]], [0.7, pe[0]], [1, pe[1]]]); ctx.fill(); ctx.restore();
        /* cage ouverte */
        ctx.save(); ctx.beginPath(); ctx.moveTo(cx, y0 - 0.10 * E); ctx.bezierCurveTo(cx - 0.42 * E, y0 - 0.12 * E, cx - 0.62 * E, y0 + 0.35 * E, cx - 0.665 * E, y0 + 1.17 * E); ctx.lineTo(cx + 0.665 * E, y0 + 1.17 * E); ctx.bezierCurveTo(cx + 0.62 * E, y0 + 0.35 * E, cx + 0.42 * E, y0 - 0.12 * E, cx, y0 - 0.10 * E); ctx.closePath(); ctx.fillStyle = D.lin(ctx, 0, y0, 0, y0 + 1.1 * E, dk ? [[0, "#3c1f2b"], [1, "#2c1822"]] : [[0, "#a34c4f"], [1, "#82363d"]]); ctx.fill(); ctx.clip();
        for (i = 0; i < 7; i++) [-1, 1].forEach(function(s){ var y = y0 + (0.06 + i * 0.15 - 0.03 * v) * E; ctx.beginPath(); ctx.moveTo(cx + s * 0.02 * E, y); ctx.bezierCurveTo(cx + s * 0.34 * E, y - 0.07 * E, cx + s * 0.62 * E, y + 0.02 * E, cx + s * 0.68 * E, y + 0.17 * E); ctx.strokeStyle = dk ? "#8b7d78" : "#efdcc4"; ctx.lineWidth = 0.045 * E; ctx.stroke(); ctx.strokeStyle = dk ? "#a99a92" : "#fff6e6"; ctx.lineWidth = 0.014 * E; ctx.stroke(); });
        ctx.restore();
        /* poumons */
        [CT0, CT1].forEach(function(C, j){ var s = j ? 1 : -1; ctx.save(); ctx.shadowColor = "rgba(60,10,20,.5)"; ctx.shadowBlur = 12; ctx.shadowOffsetY = 4; trace(ctx, C, m, s); a = m(s * 0.36, 0.34); ctx.fillStyle = D.rad(ctx, a[0], a[1], 0, 0.72 * E, [[0, "#ffc3be"], [0.45, "#f29a9a"], [0.8, "#d8737c"], [1, "#b9525f"]]); ctx.fill(); ctx.restore();
          ctx.save(); trace(ctx, C, m, s); ctx.clip();
          /* alvéoles en grain léger */
          ctx.fillStyle = "rgba(255,236,230,.20)"; for (i = 0; i < 230; i++){ var gx = 0.05 + (i * 0.618034 % 1) * 0.54, gy = (i * 0.754878 % 1); a = m(s * gx, gy); ctx.beginPath(); ctx.arc(a[0], a[1], E * (0.006 + 0.004 * (i % 3)), 0, 6.2832); ctx.fill(); }
          trace(ctx, C, m, s); ctx.strokeStyle = "rgba(140,40,55,.35)"; ctx.lineWidth = 0.05 * E; ctx.stroke(); ctx.strokeStyle = "rgba(140,40,55,.28)"; ctx.lineWidth = 0.022 * E; ctx.stroke();
          FIS[j].forEach(function(f){ var b = f.map(function(z){ return m(s * z[0], z[1]); }); ctx.beginPath(); ctx.moveTo(b[0][0], b[0][1]); ctx.bezierCurveTo(b[1][0], b[1][1], b[2][0], b[2][1], b[3][0], b[3][1]); ctx.strokeStyle = "rgba(150,50,62,.65)"; ctx.lineWidth = 2; ctx.stroke(); ctx.translate(0, 2); ctx.strokeStyle = "rgba(255,225,220,.5)"; ctx.lineWidth = 1.3; ctx.stroke(); ctx.translate(0, -2); });
          ctx.restore(); trace(ctx, C, m, s); ctx.strokeStyle = "#a8434f"; ctx.lineWidth = 1.4; ctx.stroke(); });
        /* bronches puis trachée à anneaux */
        ctx.lineCap = "round"; [0, 1].forEach(function(z){ ARB.N.forEach(function(n, i){ if (i < 2) return; var p = ARB.N[n.p], A = m(p.x, p.y), B = m(n.x, n.y); ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(B[0], B[1]); ctx.strokeStyle = z ? "#fff0e0" : "#b8695f"; ctx.lineWidth = Math.max(z ? 0.7 : 1.5, n.w * E * (1 + 0.06 * v) + (z ? -1 : 1)); ctx.stroke(); }); });
        var ty = y0 - 0.34 * E, by = m(0, 0.215)[1], tw = 0.036 * E; ctx.fillStyle = D.lin(ctx, cx - tw, 0, cx + tw, 0, [[0, "#d9ab92"], [0.35, "#fff3e6"], [0.7, "#f6dcc8"], [1, "#c48f78"]]); D.rr(ctx, cx - tw, ty, 2 * tw, by - ty, tw * 0.8); ctx.fill(); ctx.strokeStyle = "#b07a66"; ctx.lineWidth = 1.1; ctx.stroke(); for (i = 0; i < 12; i++){ var ay = ty + 6 + i * (by - ty - 10) / 12; ctx.beginPath(); ctx.moveTo(cx - tw, ay); ctx.quadraticCurveTo(cx, ay + 5, cx + tw, ay); ctx.strokeStyle = "rgba(176,122,102,.55)"; ctx.lineWidth = 1.3; ctx.stroke(); }
        /* diaphragme : voûte au repos, aplati à l'inspiration */
        var L = m(-0.585, 1.005), Rr = m(0.585, 1.005), t0 = m(0, 0.86), yc = t0[1] - 0.02 * E + 0.05 * E * v; ctx.beginPath(); ctx.moveTo(L[0], L[1]); ctx.bezierCurveTo(cx - 0.36 * E, yc - 0.01 * E, cx - 0.2 * E, yc, cx, yc + 0.02 * E); ctx.bezierCurveTo(cx + 0.2 * E, yc, cx + 0.36 * E, yc - 0.01 * E, Rr[0], Rr[1]); ctx.strokeStyle = "#7d2f2a"; ctx.lineWidth = 0.062 * E; ctx.stroke(); ctx.strokeStyle = "#c4574b"; ctx.lineWidth = 0.040 * E; ctx.stroke(); ctx.strokeStyle = "rgba(255,200,185,.55)"; ctx.lineWidth = 0.010 * E; ctx.stroke(); G.h = [cx, yc + 0.008 * E]; });
    }
    /* grille 10 × 10 : 1 point = 1 % ; les points partagés montrent les fractions */
    function grille(ctx, x, y, p, o, co, al, vCO){ for (var i = 0; i < 100; i++){ var px = x + (i % 10 + 0.5) * p, py = y + (Math.floor(i / 10) + 0.5) * p, r = p * 0.41, part = function(a, b, col){ a = D.clamp(a - i, 0, 1); b = D.clamp(b - i, 0, 1); if (b - a < 0.005) return; ctx.save(); if (b - a < 0.999){ ctx.beginPath(); ctx.rect(px - r + 2 * r * a, py - r, 2 * r * (b - a), 2 * r); ctx.clip(); } D.disc(ctx, px, py, r, col); ctx.restore(); }; if (i / 100 >= al) { ctx.strokeStyle = "#c6ced9"; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(px, py, r - 0.5, 0, 6.2832); ctx.stroke(); continue; } D.raw(ctx, function(){ D.disc(ctx, px, py, r, D.dk(ctx) ? "#55657e" : "#c9d1db"); }); part(0, o, D.BLUE); if (vCO > 0.02){ ctx.save(); ctx.globalAlpha *= vCO; part(o, o + co, CO); ctx.restore(); } } }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), E = ef.value / 100, K = comp(E), v = (1 - Math.cos(6.28318 * ph)) / 2, ins = ph < 0.5, i;
      var vIn = on ? D.u(t, 3.2, 3.8) : 1, vEx = on ? D.u(t, 6.5, 7.1) : 1, vCO = on ? D.u(t, 10, 10.5) : 1, vFin = on ? t >= 15.9 || t < 0 : true;
      if (on) D.head(ctx, W, h[1], h[2], null, D.u(t, h[0], h[0] + 0.3)); else D.head(ctx, W, [["Air expiré : "], [D.fx(K.o, 1) + " % de dioxygène", D.BLUE]], ["et " + D.fx(K.c, 1) + " % de CO_{2} ; à l'entrée : 20,9 % et 0,04 %", D.fx(K.c, 1) + " % de CO_{2}"]);
      var cx = W / 2, EE = 232, y0 = 148;
      ctx.save(); ctx.beginPath(); ctx.rect(0, 88, W, 318); ctx.clip(); thorax(ctx, W, cx, y0, EE, v, dk);
      /* molécules le long des bronches */
      var nO = Math.round(K.o), nC = Math.round(K.c); D.raw(ctx, function(){ MOL.forEach(function(q, j){ var u = ins ? ph / 0.5 : (ph - 0.5) / 0.5, e = (ins ? j : 99 - j) / 100 * 0.62, g = D.clamp((u - e) / 0.38, 0, 1), s = ins ? g : 1 - g, ty; if (ins ? g <= 0 : g >= 1) return; ty = ins ? (q.r < 21 ? 1 : 0) : q.r < nO ? 1 : q.r < nO + nC ? 2 : q.r < 21 ? -1 : 0; if (ty < 0) return;
          var P = ARB.C[q.c], z = s * P.z[P.z.length - 1], n = 1; while (n < P.z.length - 1 && P.z[n] < z) n++; var f = (z - P.z[n - 1]) / (P.z[n] - P.z[n - 1]), A = G.m(D.lerp(P.L[n - 1][0], P.L[n][0], f), D.lerp(P.L[n - 1][1], P.L[n][1], f)), w = s > 0.97 ? 1 : 0, r = ty ? 4.3 : 3.1; var X = A[0] + q.dx * (n < 2 ? 4.5 : 1.5) + Math.sin(T0 * 2 + q.f) * 1.6 * w, Y = A[1] + Math.cos(T0 * 2.3 + q.f) * 1.6 * w; D.disc(ctx, X, Y, r + 1, "rgba(255,255,255,.95)"); D.disc(ctx, X, Y, r, ty === 1 ? "#1f6fc4" : ty === 2 ? CO : NN); }); });
      ctx.restore();
      /* sens de l'air et rythme */
      var col = ins ? D.BLUE : CT, yA = 103, xa = cx + 0.11 * EE; if (ins) D.arrow(ctx, xa, yA, xa, yA + 40, col, 3.4, 11); else D.arrow(ctx, xa, yA + 40, xa, yA, col, 3.4, 11); D.T(ctx, ins ? "l'air entre" : "l'air sort", xa + 12, yA + 12, {s: mob ? 14 : 15, w: 800, c: col, a: "left", halo: true});
      D.T(ctx, D.fx(K.vent, 0) + " L d'air", 18, yA + 2, {s: mob ? 15 : 17, w: 800, a: "left", halo: true}); D.T(ctx, "par minute", 18, yA + 21, {s: 13, w: 700, c: D.MUT, a: "left", halo: true});
      if (!mob){ [["trachée", 18, 168, cx - 0.03 * EE, 160], ["poumon", W - 18, 210, G.m(0.49, 0.4)[0], G.m(0.49, 0.4)[1]], ["bronches", 18, 232, G.m(-0.13, 0.36)[0], G.m(-0.13, 0.36)[1]]].forEach(function(l){ var d = l[1] < cx, w = D.tw(ctx, l[0], 14, 700); D.line(ctx, [[d ? l[1] + w + 6 : l[1] - w - 6, l[2]], [l[3], l[4]]], dk ? "#c9d6e8" : "#3a4658", 1.1); D.disc(ctx, l[3], l[4], 2.4, dk ? "#c9d6e8" : "#3a4658"); D.T(ctx, l[0], l[1], l[2], {s: 14, w: 700, a: d ? "left" : "right", halo: true}); }); }
      /* poignée du diaphragme */
      var m = G.m; G.h0 = y0 + (0.2 + 0.66) * EE - 0.012 * EE; G.h1 = y0 + (0.2 + 0.66 * 1.115) * EE + 0.038 * EE; if (!on || tire) D.appel(ctx, G.h[0], G.h[1], 10, "#c4574b", T0); D.dot(ctx, G.h[0], G.h[1], "#a33a30", 9); D.T(ctx, "diaphragme", cx, G.h[1] + 23, {s: 14, w: 800, c: "#a33a30", halo: true});
      /* carte : 100 molécules à l'entrée, 100 à la sortie */
      var yc = 412, hc = H - yc - 10, hw = (W - 20) / 2; D.card(ctx, 10, yc, W - 20, hc); D.line(ctx, [[W / 2, yc + 14], [W / 2, yc + hc - 14]], "#dfe4ea", 1.2);
      [[10, "Air inspiré", 20.93, 0.04, vIn, 1], [10 + hw, "Air expiré", K.o, K.c, vEx, vCO]].forEach(function(g, j){ var p = mob ? 12.2 : W < 500 ? 13.6 : 15.4, gw = p * 10, x = g[0] + (mob ? (hw - gw) / 2 : 16), y = yc + 33; D.T(ctx, g[1], mob ? g[0] + hw / 2 : x, yc + 18, {s: 15.5, w: 800, a: mob ? "center" : "left"}); grille(ctx, x, y, p, g[2], g[3], g[4], j ? g[5] : 1);
        var aO = g[4] > 0.5 ? D.fx(g[2], j ? (E * 100 % 50 ? 1 : 1) : 0) + " %" : "?", aC = (j ? vCO > 0.5 : g[4] > 0.5) ? (j ? D.fx(g[3], 1) : "0,04") + " %" : "?", aN = g[4] > 0.5 && (!j || vCO > 0.5) ? D.fx(100 - g[2] - g[3], j ? 1 : 0) + " %" : "?";
        if (mob){ var ly = y + gw + 17; D.seg(ctx, [["O_{2} ", D.BLUE], [aO, D.BLUE]], g[0] + hw / 2, ly, 16, "center"); D.seg(ctx, [["CO_{2} ", CT], [aC, CT]], g[0] + hw / 2, ly + 21, 15, "center"); }
        else { var tx = x + gw + 14; [["O_{2}", aO, D.BLUE, 21], ["CO_{2}", aC, CT, 19], ["N_{2}", aN, D.MUT, 15]].forEach(function(l, n){ var ly = y + 14 + n * 56; D.T(ctx, l[0], tx, ly, {s: 14, w: 700, c: l[2], a: "left"}); D.fit(ctx, l[1], tx, ly + 21, g[0] + hw - tx - 12, {s: l[3], w: 800, c: l[2], a: "left"}); }); } });
      D.T(ctx, "1 point = 1 molécule sur 100", W / 2, H - 25, {s: 13, w: 600, c: D.MUT, halo: true});
      V.end();
      var q = on && !vFin, vo = K.vent * (20.93 - K.o) / 100, vc = K.vent * (K.c - 0.04) / 100; ro.set(0, D.fx(K.vent, 0) + " L/min"); ro.set(1, on && t < 6.5 ? "?" : D.fx(vo, 2) + " L/min"); ro.set(2, on && t < 10 ? "?" : D.fx(vc, 2) + " L/min"); ro.set(3, on && t < 6.5 ? "?" : D.fx((20.93 - K.o) / 20.93 * 100, 0) + " %");
      nt(on && t < 6.5 ? "Air sec, valeurs moyennes. Regarde les points bleus (dioxygène) : combien en ressort-il ?" : E === 0 ? "Au repos : environ 6 L d'air par minute, et 6 × (20,93 − 17,0) / 100 ≈ 0,24 L de O₂ prélevé. L'air expiré contient encore 17 % de dioxygène." : "À cet effort : " + D.nz(K.vent / 6, 1) + " fois plus d'air qu'au repos et " + D.fx(vo / (6 * 3.93 / 100), 1) + " fois plus de O₂ prélevé. L'air expiré en contient encore " + D.fx(K.o, 1) + " %."); }
    k.draw(render);
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else if (!tire) ph = (ph + dt * comp(ef.value / 100).fr / 60) % 1; render(); }).play(); drive(0);
  }
});
})();
/* </v8 b3-c05-air-inspire-expire> */

/* ===== 3 · Effort physique ===== */
/* <v8 b3-c05-effort> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « schéma 2D » : poumons, cœur et muscle reliés par le sang ; à l'effort tout accélère ensemble ; dessous, dix secondes d'enregistrement et la réglette du cœur */
var H = 640, TF = 24.5, RG = "#d5453d", BP = "#4b6fb8", VT = "#0f7a5c", AI = "#0b7d8e", MU = "#8a2f31";
function hasard(s){ return function(){ s = (s + 0x6D2B79F5) >>> 0; var t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
/* contours des deux poumons : x = distance au milieu du corps, y de 0 (sommet) à 1 (base) ; 0 : poumon droit (à gauche de l'écran, trois lobes), 1 : poumon gauche (place du cœur, deux lobes) */
var CT0 = [[[0.20, 0]], [[0.35, 0.01], [0.49, 0.30], [0.54, 0.62]], [[0.565, 0.80], [0.575, 0.92], [0.56, 0.99]], [[0.47, 0.89], [0.29, 0.83], [0.13, 0.91]], [[0.085, 0.90], [0.10, 0.72], [0.10, 0.60]], [[0.10, 0.50], [0.065, 0.44], [0.07, 0.33]], [[0.075, 0.14], [0.11, 0.01], [0.20, 0]]],
    CT1 = [[[0.20, 0]], [[0.35, 0.01], [0.49, 0.30], [0.54, 0.62]], [[0.565, 0.80], [0.575, 0.92], [0.56, 0.99]], [[0.48, 0.89], [0.34, 0.84], [0.215, 0.92]], [[0.16, 0.91], [0.27, 0.80], [0.235, 0.66]], [[0.20, 0.53], [0.065, 0.49], [0.07, 0.33]], [[0.075, 0.14], [0.11, 0.01], [0.20, 0]]],
    FIS = [[[[0.095, 0.40], [0.25, 0.40], [0.38, 0.47], [0.525, 0.53]], [[0.10, 0.47], [0.24, 0.56], [0.36, 0.72], [0.44, 0.895]]], [[[0.075, 0.36], [0.24, 0.46], [0.42, 0.66], [0.47, 0.90]]]];
function poly(C){ var P = [], i, j; for (i = 1; i < C.length; i++){ var a = C[i - 1][C[i - 1].length - 1], b = C[i]; for (j = 0; j < 12; j++){ var u = j / 12, v = 1 - u; P.push([v * v * v * a[0] + 3 * v * v * u * b[0][0] + 3 * v * u * u * b[1][0] + u * u * u * b[2][0], v * v * v * a[1] + 3 * v * v * u * b[0][1] + 3 * v * u * u * b[1][1] + u * u * u * b[2][1]]); } } return P; }
function dans(P, x, y){ var k = false, i, j; for (i = 0, j = P.length - 1; i < P.length; j = i++) if ((P[i][1] > y) !== (P[j][1] > y) && x < (P[j][0] - P[i][0]) * (y - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0]) k = !k; return k; }
/* arbre des bronches : nœuds {x, y, p parent, w largeur}, et chemins de la trachée à chaque extrémité */
var ARB = (function(){ var R = hasard(23), N = [{x: 0, y: -0.24, p: -1, w: 0.07}, {x: 0, y: 0.20, p: 0, w: 0.07}], F = [], PO = [poly(CT0), poly(CT1)];
  [0, 1].forEach(function(k){ var s = k ? 1 : -1; N.push({x: s * 0.115, y: 0.335, p: 1, w: 0.046}); var h = N.length - 1;
    function pousse(i, a, l, w, d){ var n = N[i], x = n.x + s * Math.sin(a) * l, y = n.y + Math.cos(a) * l; if (d < 0 || !dans(PO[k], Math.abs(x) + 0.018, y + 0.02) || !dans(PO[k], Math.abs(x) - 0.012, y) || !dans(PO[k], Math.abs(x), y - 0.03)){ F.push(i); return; } N.push({x: x, y: y, p: i, w: w}); var j = N.length - 1, e = 0.36 + R() * 0.16; pousse(j, a + e, l * (0.80 + R() * 0.06), w * 0.70, d - 1); pousse(j, a - e, l * (0.80 + R() * 0.06), w * 0.70, d - 1); }
    (k ? [[2.45, 0.13], [1.55, 0.12], [0.95, 0.15], [0.42, 0.13]] : [[2.45, 0.13], [1.6, 0.13], [0.85, 0.15], [0.22, 0.14]]).forEach(function(b){ pousse(h, b[0], b[1], 0.026, 5); }); });
  var C = F.filter(function(f, i){ return F.indexOf(f) === i; }).map(function(f){ var L = [], i = f; while (i >= 0){ L.unshift([N[i].x, N[i].y]); i = N[i].p; } var z = [0]; for (i = 1; i < L.length; i++) z.push(z[i - 1] + Math.hypot(L[i][0] - L[i - 1][0], L[i][1] - L[i - 1][1])); return {L: L, z: z}; });
  return {N: N, C: C}; })();
SFA.sim({
  id:"b3-c05-effort", ch:"c05", tag:"Cœur et poumons",
  titre:"À l'effort : respiration et cœur s'emballent",
  resume:"Cours à 60 % : le cœur passe de 70 à 151 battements par minute et les muscles consomment près de 7 fois plus de O₂.",
  but:"Glisse le point sur la réglette du cœur (ou règle l'intensité) : poumons, cœur et sang accélèrent ensemble pour nourrir le muscle. Change l'âge et regarde la zone d'endurance, entre 60 et 70 % de la fréquence cardiaque maximale.",
  aRetenir:"À l'effort, les muscles consomment plus de dioxygène et produisent plus de CO₂ : la fréquence cardiaque, la fréquence respiratoire et le volume d'air inspiré augmentent ensemble. Poumons et cœur forment un système : l'air n'apporte du O₂ qu'à condition que le sang le transporte jusqu'aux muscles.",
  piege:"La fréquence cardiaque maximale diminue avec l'âge (environ 220 − âge, valeur moyenne approximative). Le cœur bat plus vite, mais chaque battement envoie aussi plus de sang. (Valeurs moyennes simplifiées.)",
  build:function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), T0 = 0, HI = [], hb = 0, br = 0, run = 0, flux = 0, Ie = 0, tire = false, G = {};
    var it = k.slider("Intensité de l'effort", 0, 100, 5, 20, "%", function(){ demo.stop(); }), ag = k.slider("Âge", 12, 60, 1, 15, "ans", function(){ demo.stop(); });
    k.button("Zone d'endurance", function(){ var m = 220 - ag.value; demo.stop(); it.set(Math.round((0.65 * m - 70) / (m - 70) * 20) * 5); }, true);
    var demo = D.demo(k, function(){ ag.set(15); debut(); }), ro = k.readouts(["Fréquence cardiaque", "Fréquence respiratoire", "Air brassé", "Sang envoyé par le cœur", "O₂ consommé"]), nt = D.note(k);
    /* modèle : I de 0 à 1 */
    function mod(I){ var m = 220 - ag.value, fc = 70 + (m - 70) * I, fr = 14 + 26 * I, vt = 0.5 + 1.5 * I, q = fc * (70 + 50 * I) / 1000; return {fc: fc, fr: fr, vt: vt, vent: fr * vt, q: q, o: q * (50 + 100 * I) / 1000, m: m}; }
    function avance(dt){ var K = mod(Ie); hb += dt * K.fc / 60; br += dt * K.fr / 60; run += dt * (Ie > 0.02 ? 3 + 7 * Ie : 0); flux += dt * K.q * 7.2; T0 += dt; HI.push([T0, hb, br, K.vt]); while (HI.length > 2 && HI[1][0] < T0 - 10.2) HI.shift(); }
    function debut(){ HI = []; Ie = 0; for (var i = 0; i < 206; i++) avance(0.05); drive(0); }
    function drive(t){ Ie = 0.6 * D.ease(D.u(t, 6.9, 10.3)); it.set(Math.round(Ie * 20) * 5); }
    var TI = [[0, "Courir : pourquoi le cœur s'emballe ?", ""],
      [3.3, [["Au repos : "], ["70 battements par minute", RG]], ["et 14 respirations par minute", "et 14 respirations"]],
      [6.8, "Tu te mets à courir", ""],
      [10.5, [["Le cœur : "], ["151 battements par minute", RG]], ["plus de 2 fois plus vite qu'au repos", "2 fois plus vite qu'au repos"]],
      [14.2, [["Les poumons : "], ["6 fois plus d'air", AI]], ["30 respirations au lieu de 14, et plus profondes", "30 respirations, plus profondes"]],
      [18.2, [["Pour livrer "], ["7 fois plus de dioxygène", MU]], ["le muscle en consomme 1,66 L par minute au lieu de 0,25 L (× 6,8)", "1,66 L par minute au lieu de 0,25 L"]]];
    c.pointer(function(type, q){ var p = V.pt(q), g = G.g, h = g && Math.abs(p.y - g.y) < 30 && p.x > g.L - 20 && p.x < g.R + 20; if (type === "move"){ c.cv.style.cursor = h ? "ew-resize" : "default"; return; } if (type === "down" && h){ tire = true; demo.stop(); }
      if (tire && (type === "down" || type === "drag")){ var m = 220 - ag.value, f = g.v0 + (p.x - g.L) / (g.R - g.L) * (g.v1 - g.v0); it.set(D.clamp(Math.round((f - 70) / (m - 70) * 20) * 5, 0, 100)); Ie = it.value / 100; render(); } if (type === "up") tire = false; });
    function trace(ctx, C, m, s){ ctx.beginPath(); C.forEach(function(q, i){ var a = q.map(function(z){ return m(s * z[0], z[1]); }); if (!i) ctx.moveTo(a[0][0], a[0][1]); else ctx.bezierCurveTo(a[0][0], a[0][1], a[1][0], a[1][1], a[2][0], a[2][1]); }); ctx.closePath(); }
    function poumons(ctx, cx, y0, E, v){ var e = 1 + v; function m(x, y){ return [cx + x * E * (1 + v * 0.55), y0 + (y < 0.2 ? y : 0.2 + (y - 0.2) * e) * E]; }
      var tw = 0.05 * E; ctx.fillStyle = "#f3d9c4"; ctx.strokeStyle = "#a8616a"; ctx.lineWidth = 1.5; D.rr(ctx, cx - tw, y0 - 0.16 * E, 2 * tw, 0.4 * E, 3); ctx.fill(); ctx.stroke();
      [CT0, CT1].forEach(function(C, j){ var s = j ? 1 : -1; trace(ctx, C, m, s); ctx.fillStyle = "#f4a7a6"; ctx.fill(); ctx.save(); ctx.clip(); ctx.fillStyle = "rgba(190,70,84,.16)"; ctx.beginPath(); var a = m(s * 0.60, 0.75); ctx.ellipse(a[0], a[1], 0.2 * E, 0.62 * E, 0, 0, 6.2832); ctx.fill(); ctx.restore(); trace(ctx, C, m, s); ctx.strokeStyle = "#a8434f"; ctx.lineWidth = 2; ctx.stroke(); });
      ctx.lineCap = "round"; ARB.N.forEach(function(n, i){ if (i < 2 || n.w < 0.0085) return; var p = ARB.N[n.p], A = m(p.x, p.y), B = m(n.x, n.y); ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(B[0], B[1]); ctx.strokeStyle = "#fff1e4"; ctx.lineWidth = Math.max(1, n.w * E * 1.15); ctx.stroke(); }); }
    /* cœur : moitié bleue (sang pauvre), moitié rouge (sang riche), la pointe vers la droite de l'écran */
    function coeur(ctx, x, y, R, pu){ ctx.save(); ctx.translate(x, y); ctx.scale(1 + 0.11 * pu, 1 + 0.11 * pu); function forme(){ ctx.beginPath(); ctx.moveTo(-0.05 * R, -0.62 * R); ctx.bezierCurveTo(-0.5 * R, -0.95 * R, -1.02 * R, -0.62 * R, -0.95 * R, -0.08 * R); ctx.bezierCurveTo(-0.9 * R, 0.42 * R, -0.25 * R, 0.78 * R, 0.24 * R, 1.06 * R); ctx.bezierCurveTo(0.62 * R, 0.7 * R, 1.0 * R, 0.3 * R, 0.96 * R, -0.15 * R); ctx.bezierCurveTo(0.95 * R, -0.66 * R, 0.42 * R, -0.95 * R, -0.05 * R, -0.62 * R); ctx.closePath(); }
      forme(); ctx.fillStyle = "#c43a3a"; ctx.fill(); ctx.save(); ctx.clip(); ctx.fillStyle = "#4463a6"; ctx.beginPath(); ctx.moveTo(-1.2 * R, -1.2 * R); ctx.lineTo(-0.05 * R, -1.2 * R); ctx.lineTo(-0.05 * R, -0.1 * R); ctx.bezierCurveTo(-0.05 * R, 0.4 * R, 0.1 * R, 0.8 * R, 0.24 * R, 1.2 * R); ctx.lineTo(-1.2 * R, 1.2 * R); ctx.fill(); ctx.restore();
      function cav(px, py, rx, ry, a, col){ ctx.beginPath(); ctx.ellipse(px * R, py * R, rx * R, ry * R, a, 0, 6.2832); ctx.fillStyle = col; ctx.fill(); } var s = 1 - 0.28 * pu; cav(-0.52, -0.42, 0.25 + 0.05 * pu, 0.2 + 0.05 * pu, -0.3, "#86a2d8"); cav(0.44, -0.44, 0.25 + 0.05 * pu, 0.2 + 0.05 * pu, 0.3, "#f09a90"); cav(-0.40, 0.14, 0.25 * s, 0.34 * s, -0.55, "#86a2d8"); cav(0.42, 0.2, 0.22 * s, 0.38 * s, 0.35, "#f09a90");
      forme(); ctx.strokeStyle = "#5c1f2a"; ctx.lineWidth = 2.2 / (1 + 0.11 * pu); ctx.stroke(); ctx.restore(); }
    function muscle(ctx, x, y, L, h, ct, tend){ var l = L * (1 - 0.09 * ct), e = h * (1 + 0.22 * ct), i; if (tend){ ctx.save(); ctx.translate(x, y); ctx.lineCap = "round"; [-1, 1].forEach(function(s){ ctx.beginPath(); ctx.moveTo(s * l * 0.42, 0); ctx.lineTo(s * L * 0.66, 0); ctx.strokeStyle = "#a9a08c"; ctx.lineWidth = h * 0.24; ctx.stroke(); ctx.strokeStyle = "#f4ecd9"; ctx.lineWidth = h * 0.24 - 3; ctx.stroke(); }); ctx.restore(); return; } ctx.save(); ctx.translate(x, y); function f(){ ctx.beginPath(); ctx.moveTo(-l / 2, 0); ctx.bezierCurveTo(-l * 0.34, -e * 0.68, l * 0.34, -e * 0.68, l / 2, 0); ctx.bezierCurveTo(l * 0.34, e * 0.68, -l * 0.34, e * 0.68, -l / 2, 0); ctx.closePath(); } f(); ctx.fillStyle = "#c4504c"; ctx.fill(); ctx.save(); ctx.clip(); ctx.strokeStyle = "rgba(255,205,195,.38)"; ctx.lineWidth = 1.6; for (i = -4; i <= 4; i++){ ctx.beginPath(); ctx.moveTo(-l / 2, 0); ctx.bezierCurveTo(-l * 0.3, i * e * 0.15, l * 0.3, i * e * 0.15, l / 2, 0); ctx.stroke(); } ctx.restore(); f(); ctx.strokeStyle = "#7d2a2c"; ctx.lineWidth = 2; ctx.stroke(); ctx.restore(); }
    function bz(B, n){ var P = [], i, j, u, v; for (j = 1; j < B.length; j++){ var a = B[j - 1][B[j - 1].length - 1], b = B[j]; for (i = j > 1 ? 1 : 0; i <= n; i++){ u = i / n; v = 1 - u; P.push([v * v * v * a[0] + 3 * v * v * u * b[0][0] + 3 * v * u * u * b[1][0] + u * u * u * b[2][0], v * v * v * a[1] + 3 * v * v * u * b[0][1] + 3 * v * u * u * b[1][1] + u * u * u * b[2][1]]); } } var z = [0]; for (i = 1; i < P.length; i++) z.push(z[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); return {P: P, z: z, l: z[z.length - 1]}; }
    function ecg(p){ function g(a, w, h){ var d = (p - a) / w; return h * Math.exp(-d * d); } return g(0.18, 0.035, 0.14) + g(0.255, 0.018, -0.14) + g(0.30, 0.026, 1) + g(0.35, 0.02, -0.26) + g(0.52, 0.055, 0.26); }
    function bloc(ctx, x, y, a, n, l, col, mob){ D.T(ctx, n, x, y, {s: mob ? 24 : 29, w: 800, c: col, a: a, halo: true}); l.forEach(function(z, i){ D.T(ctx, z, x, y + (mob ? 20 : 23) + i * 16, {s: mob ? 13 : 14, w: 700, c: D.INK, a: a, halo: true}); }); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), K = mod(Ie), pc = K.fc / K.m * 100, cx = W / 2, i, zo = pc >= 60 && pc <= 70;
      if (on) D.head(ctx, W, h[1], h[2], null, D.u(t, h[0], h[0] + 0.3)); else D.head(ctx, W, [[Ie < 0.005 ? "Au repos : " : "Effort " + D.fx(Ie * 100, 0) + " % : "], [D.fx(K.fc, 0) + " battements/min", RG]], [D.fx(pc, 0) + " % du maximum à " + ag.value + " ans (" + K.m + ")" + (zo ? " : zone d'endurance" : ""), D.fx(pc, 0) + " % du maximum (" + K.m + ")" + (zo ? " : endurance" : "")]);
      /* organes : bat, respire, se contracte */
      var f = hb % 1, pu = Math.exp(-Math.pow((f - 0.36) / 0.10, 2)), resp = (1 - Math.cos(6.28318 * br)) / 2, am = 0.03 + 0.055 * (K.vt - 0.5), ct = Ie > 0.02 ? (1 - Math.cos(run)) / 2 : 0, yP = 112, EP = mob ? 112 : 122, yC = 284, RC = mob ? 40 : 45, yM = 386, LM = mob ? 170 : 200, bx = mob ? 122 : 150;
      var bP = yP + 0.86 * EP, kL = LM / 2;
      var VA = [bz([[[cx - 0.5 * RC, yC - 0.55 * RC]], [[cx - 0.85 * RC, yC - 1.25 * RC], [cx - 0.95 * RC, bP + 10], [cx - 0.36 * EP, bP - 14]]], 18), bz([[[cx + 0.36 * EP, bP - 14]], [[cx + 0.95 * RC, bP + 10], [cx + 0.85 * RC, yC - 1.25 * RC], [cx + 0.5 * RC, yC - 0.55 * RC]]], 18), bz([[[cx + 0.55 * RC, yC + 0.1 * RC]], [[cx + bx * 0.95, yC + 4], [cx + bx * 1.10, yM - 12], [cx + kL * 0.62, yM - 9]]], 26), bz([[[cx - kL * 0.62, yM - 9]], [[cx - bx * 1.10, yM - 12], [cx - bx * 0.95, yC + 4], [cx - 0.55 * RC, yC + 0.1 * RC]]], 26)], CO = [BP, RG, RG, BP];
      D.raw(ctx, function(){ muscle(ctx, cx, yM, LM, 58, ct * (0.35 + 0.65 * Ie), 1); var fd = dk ? 0.34 : 0.62; VA.forEach(function(v, j){ D.line(ctx, v.P, dk ? "#0d1626" : "#ffffff", 21); D.line(ctx, v.P, D.shade(CO[j], dk ? -0.2 : -0.12), 17); D.line(ctx, v.P, dk ? D.shade(CO[j], -0.5) : D.shade(CO[j], fd), 13); });
        VA.forEach(function(v, j){ var n = Math.round(v.l / 15), i, pas = v.l / n; for (i = 0; i < n; i++){ var z = ((i * pas + flux) % v.l + v.l) % v.l, m = 1; while (m < v.z.length - 1 && v.z[m] < z) m++; var u = (z - v.z[m - 1]) / (v.z[m] - v.z[m - 1]), x = D.lerp(v.P[m - 1][0], v.P[m][0], u), y = D.lerp(v.P[m - 1][1], v.P[m][1], u); D.disc(ctx, x, y, 4.6, CO[j]); D.disc(ctx, x, y, 1.9, D.shade(CO[j], 0.35)); } });
        poumons(ctx, cx, yP, EP, am * resp * 2); muscle(ctx, cx, yM, LM, 58, ct * (0.35 + 0.65 * Ie)); coeur(ctx, cx, yC, RC, pu);
        D.T(ctx, D.fx(K.o, 2) + " L de O_{2}/min", cx, yM + 0.5, {s: mob ? 15 : 17, w: 800, c: "#ffffff", halo: "#8a2f31", hw: 4}); });
      var mg = mob ? 14 : Math.max(18, cx - 232), md = W - mg; bloc(ctx, mg, 112, "left", D.fx(K.fr, 0), ["respirations", "par minute"], AI, mob); bloc(ctx, md, 112, "right", D.fx(K.vent, K.vent < 9.95 ? 1 : 0) + " L", ["d'air", "par minute"], AI, mob); bloc(ctx, mg, 246, "left", D.fx(K.fc, 0), ["battements", "par minute"], RG, mob); bloc(ctx, md, 246, "right", D.fx(K.q, 1) + " L", ["de sang", "par minute"], RG, mob);
      D.T(ctx, "pauvre en O_{2}", mg, 428, {s: 13.5, w: 800, c: BP, a: "left", halo: true}); D.T(ctx, "muscle", cx, 428, {s: 14, w: 800, c: MU, halo: true}); D.T(ctx, "riche en O_{2}", md, 428, {s: 13.5, w: 800, c: RG, a: "right", halo: true});
      /* carte : 10 s d'enregistrement, puis la réglette */
      var yc = 444, x0 = 26, x1 = W - 26, n = Math.round((x1 - x0) * 2.5), bas = [yc + 58, yc + 104], ix = 1, L1 = [], L2 = []; D.card(ctx, 10, yc, W - 20, H - yc - 10);
      for (i = 0; i <= n; i++){ var tt = T0 - 10 + 10 * i / n; while (ix < HI.length - 1 && HI[ix][0] < tt) ix++; var a = HI[ix - 1], b = HI[ix], u = D.clamp((tt - a[0]) / Math.max(1e-6, b[0] - a[0]), 0, 1), x = D.lerp(x0, x1, i / n); L1.push([x, bas[0] - 30 * ecg(((a[1] + (b[1] - a[1]) * u) % 1 + 1) % 1)]); L2.push([x, bas[1] - 13 * D.lerp(a[3], b[3], u) * (1 - Math.cos(6.28318 * (a[2] + (b[2] - a[2]) * u))) / 2]); }
      D.line(ctx, [[x0, bas[0] + 11], [x1, bas[0] + 11]], "#e3e7ed", 1); D.line(ctx, L1, RG, 1.9); D.line(ctx, L2, AI, 2.2); D.T(ctx, "cœur", x0, yc + 16, {s: 14, w: 800, c: RG, a: "left"}); D.T(ctx, "les 10 dernières secondes", x1, yc + 16, {s: 13, w: 600, c: D.MUT, a: "right"}); D.T(ctx, "respiration", x0, bas[0] + 21, {s: 14, w: 800, c: AI, a: "left", halo: true});
      var g = G.g = {L: x0 + 8, R: x1 - 8, y: yc + 142, v0: 60, v1: 210}, GX = function(v){ return D.lerp(g.L, g.R, (v - g.v0) / (g.v1 - g.v0)); }; D.raw(ctx, function(){ D.rr(ctx, g.L - 5, g.y - 5, g.R - g.L + 10, 10, 5); ctx.fillStyle = dk ? "#2b3c58" : "#e3e8ef"; ctx.fill(); D.rr(ctx, GX(70), g.y - 5, GX(K.fc) - GX(70), 10, 4); ctx.fillStyle = D.rgba(RG, dk ? 0.75 : 0.55); ctx.fill(); ctx.fillStyle = dk ? "rgba(95,211,154,.45)" : "rgba(15,122,92,.30)"; ctx.fillRect(GX(0.6 * K.m), g.y - 10, GX(0.7 * K.m) - GX(0.6 * K.m), 20); });
      D.line(ctx, [[GX(0.6 * K.m), g.y - 11], [GX(0.6 * K.m), g.y + 11]], VT, 2); D.line(ctx, [[GX(0.7 * K.m), g.y - 11], [GX(0.7 * K.m), g.y + 11]], VT, 2); D.line(ctx, [[GX(K.m), g.y - 11], [GX(K.m), g.y + 11]], D.INK, 2.4);
      if (!on) D.appel(ctx, GX(K.fc), g.y, 11, RG, T0); D.dot(ctx, GX(K.fc), g.y, RG, 9); var xz = GX(0.65 * K.m); D.T(ctx, "70", GX(70), g.y + 23, {s: 13, w: 700, c: D.MUT}); D.T(ctx, "max " + K.m, Math.min(GX(K.m), g.R - 18), g.y + 23, {s: 13, w: 700, c: D.INK}); D.T(ctx, mob ? "endurance" : "zone d'endurance", xz, g.y + 23, {s: 13, w: 800, c: VT});
      V.end();
      ro.set(0, D.fx(K.fc, 0) + " bpm"); ro.set(1, D.fx(K.fr, 0) + " /min"); ro.set(2, D.fx(K.vent, K.vent < 9.95 ? 1 : 0) + " L/min"); ro.set(3, D.fx(K.q, 1) + " L/min"); ro.set(4, D.fx(K.o, 2) + " L/min");
      nt(Ie < 0.005 ? "Au repos : 70 battements × 70 mL ≈ 4,9 L de sang par minute. Le muscle consomme peu : 0,25 L de O₂ par minute." : zo ? "Zone d'endurance : " + D.fx(pc, 0) + " % de la fréquence maximale (220 − âge = " + K.m + " battements par minute). Tu peux tenir longtemps." : pc < 60 ? D.fx(pc, 0) + " % de la fréquence maximale (" + K.m + ") : effort léger, sous la zone d'endurance (60 à 70 %)." : D.fx(pc, 0) + " % de la fréquence maximale (" + K.m + ") : effort intense, au-dessus de la zone d'endurance (60 à 70 %).", zo ? "ok" : ""); }
    debut(); k.draw(render);
    k.loop(function(){ var dt = tick(); if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; debut(); } drive(demo.t); } else { var d = it.value / 100 - Ie; Ie = Math.abs(d) < 0.004 ? it.value / 100 : Ie + d * (1 - Math.exp(-dt / 0.8)); } avance(dt); render(); }).play();
  }
});
})();
/* </v8 b3-c05-effort> */

/* ===== 4 · Altitude, tabac et hémoglobine ===== */
SFA.sim({
  id:"b3-c05-altitude", ch:"c05", tag:"Original · niche",
  titre:"Altitude et monoxyde de carbone : le sang transporte moins de O₂",
  resume:"En montagne la pression de l'air chute : l'hémoglobine se charge moins en O₂. Et le monoxyde de carbone (tabac, chauffage défectueux) prend sa place.",
  but:"Fais grimper l'alpiniste (glisse-le sur la pente ou règle l'altitude) et regarde dans la loupe : l'air inspiré contient toujours 21 % de O₂ (≈ 14 % dans l'alvéole), mais il y a moins de molécules à chaque inspiration ; les globules rouges du capillaire chargent alors moins de O₂ sur leur hémoglobine. Ajoute du monoxyde de carbone : il occupe des places de l'hémoglobine, même au niveau de la mer. Une démonstration tourne au départ.",
  aRetenir:"L'air inspiré contient toujours 21 % de O₂ (≈ 14 % dans l'alvéole, où il se mêle au CO₂ et à la vapeur d'eau), mais la pression de l'air diminue avec l'altitude : il y a moins de molécules de O₂ dans chaque litre d'air inspiré. Dans les poumons, le O₂ passe de l'air des alvéoles au sang et se fixe sur l'hémoglobine des globules rouges ; leur chargement (saturation) baisse quand la pression de O₂ baisse. Le monoxyde de carbone se fixe sur l'hémoglobine à la place de O₂ et réduit la quantité transportée, à toute altitude.",
  piege:"« Moins d'oxygène en altitude » ne veut pas dire que l'air contient moins de O₂ en pourcentage, mais qu'il y en a moins par litre d'air. Et il n'y a pas besoin d'altitude pour manquer d'oxygène : un fumeur a souvent 3 à 10 % de son hémoglobine occupée par le CO ; un chauffage ou un réchaud mal réglé dans une pièce fermée peut en faire fixer bien plus (maux de tête dès 10 à 20 %, perte de connaissance possible vers 40 %). Le CO est invisible et sans odeur. (Modèle simplifié : pression de l'air mesurée en montagne, courbe de saturation moyenne, 150 g d'hémoglobine par litre de sang. Près du sommet de l'Everest (vers 8 400 m), des alpinistes acclimatés sans oxygène en bouteille ont été mesurés vers 55 % de saturation. L'acclimatation augmente aussi la quantité d'hémoglobine en quelques semaines, ce qui n'est pas modélisé ici.)",
  build:function(k,S){
    var D = window.B6S, F = window.B3F, mob = window.innerWidth < 760;
    var c = k.canvas(0, {ratio: mob ? Math.min(1.55, 610 / Math.max(300, window.innerWidth - 56)) : 1.0});
    var demo = true, T = 0, dT = 0, drag = false, geo = null;
    function stop(){ demo = false; }
    var h = k.slider("Altitude", 0, 8800, 100, 0, "m", stop);
    var ac = k.slider("Acclimatation (respiration plus rapide)", 0, 100, 10, 0, "%", stop);
    var co = k.slider("Monoxyde de carbone fixé sur l'hémoglobine (tabac, chauffage défectueux)", 0, 40, 1, 0, "%", stop);
    k.button("▶ Démo", function(){ demo = true; dT = 0; });
    var ro = k.readouts(["Pression atmosphérique","Pression de O₂ dans les alvéoles","Hémoglobine chargée en O₂","O₂ transporté par litre de sang"]);
    var nt = k.note("","");
    function state(){
      /* pression barométrique en montagne (modèle de West, 1996), en kPa ; hyperventilation : plus forte en altitude, encore plus après acclimatation */
      var hh = h.value, A = ac.value/100, km = hh/1000, Patm = Math.exp(6.63268-0.1112*km-0.00149*km*km)*0.133322, pio2 = .2093*(Patm-6.3);
      var zf = 1 - Patm/101.325, paco2 = 5.3-zf*(2.7+2.6*A), pao2 = pio2 - paco2/.8, p50 = 3.57 - .5*A;
      var s = pao2>0 ? Math.pow(pao2,2.7)/(Math.pow(p50,2.7)+Math.pow(pao2,2.7)) : 0;
      return {patm:Patm, pao2:pao2, p50:p50, s:s, cont:201*(1-co.value/100)*s};
    }
    function grp(v){ return String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, " "); }
    function hash(i){ var x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
    /* pente : position de l'alpiniste pour une altitude a (0 à 8 800 m) */
    function slope(a){ var g = geo, u = a / 8849, x = g.x0 + (g.xs - g.x0) * (u + 0.06 * Math.sin(u * 9)); return [x, g.yb - (g.yb - g.yt) * u]; }
    c.cv.style.touchAction = "pan-y";
    c.pointer(function(t, p){
      if (!geo) return; var q = slope(h.value), near = Math.hypot(p.x - q[0], p.y - (q[1] - geo.ah * 0.5)) < Math.max(30, geo.ah * 0.6);
      if (t === "move"){ c.cv.style.cursor = drag ? "grabbing" : near ? "grab" : "default"; return; }
      if (t === "down" && near){ drag = true; stop(); }
      if (t === "drag" && drag){ var a = (geo.yb - p.y) / (geo.yb - geo.yt) * 8800; h.set(Math.round(Math.max(0, Math.min(8800, a)) / 100) * 100); k.redraw(); }
      if (t === "up") drag = false;
    });
    function mountains(ctx, W, H, g){
      var sky = ctx.createLinearGradient(0, 0, 0, H); sky.addColorStop(0, "#86aed6"); sky.addColorStop(0.55, "#cddff0"); sky.addColorStop(1, "#eaf1f7"); ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
      /* chaînes lointaines dans la brume */
      [[0.45, 0.22, "rgba(150,170,195,", 0.019, 1.3], [0.3, 0.16, "rgba(128,148,172,", 0.027, 0.4]].forEach(function(L){
        var y0 = g.yb - (g.yb - g.yt) * L[0], gg = ctx.createLinearGradient(0, y0 - (g.yb - g.yt) * L[1], 0, g.yb); gg.addColorStop(0, L[2] + ".75)"); gg.addColorStop(1, L[2] + ".25)");
        ctx.fillStyle = gg; ctx.beginPath(); ctx.moveTo(0, g.yb);
        for (var x = 0; x <= W + 10; x += W / 16) ctx.lineTo(x, y0 - (g.yb - g.yt) * L[1] * Math.abs(Math.sin(x * L[3] + L[4])) - 6 * Math.sin(x * 0.09));
        ctx.lineTo(W, g.yb); ctx.closePath(); ctx.fill(); });
      /* massif principal : face éclairée (gauche) et face à l'ombre (droite) */
      var pts = []; for (var a = 0; a <= 8800; a += 200) pts.push(slope(a));
      var R1 = [g.xs + (g.xs - g.x0) * 0.28, g.yt + (g.yb - g.yt) * 0.24], R2 = [g.xs + (g.xs - g.x0) * 0.62, g.yt + (g.yb - g.yt) * 0.42], R3 = [W + 10, g.yb - (g.yb - g.yt) * 0.22];
      function massif(){ ctx.beginPath(); ctx.moveTo(-10, g.yb + 4); pts.forEach(function(p){ ctx.lineTo(p[0], p[1]); }); ctx.lineTo(R1[0], R1[1]); ctx.lineTo(R2[0], R2[1]); ctx.lineTo(R3[0], R3[1]); ctx.lineTo(W + 10, H); ctx.lineTo(-10, H); ctx.closePath(); }
      var gm = ctx.createLinearGradient(g.x0, g.yt, g.xs + (g.xs - g.x0) * 0.4, g.yb); gm.addColorStop(0, "#a7aaa1"); gm.addColorStop(0.5, "#878b82"); gm.addColorStop(1, "#666b63");
      massif(); ctx.fillStyle = gm; ctx.fill();
      ctx.save(); massif(); ctx.clip();
      /* face à l'ombre */
      var go = ctx.createLinearGradient(g.xs, 0, R2[0], 0); go.addColorStop(0, "rgba(40,50,62,.42)"); go.addColorStop(1, "rgba(40,50,62,.22)");
      ctx.fillStyle = go; ctx.beginPath(); ctx.moveTo(g.xs, g.yt); ctx.lineTo(R1[0], R1[1]); ctx.lineTo(R2[0], R2[1]); ctx.lineTo(R2[0] - 10, g.yb); ctx.lineTo(g.xs + (g.xs - g.x0) * 0.05, g.yb); ctx.closePath(); ctx.fill();
      /* neige au-dessus de ≈ 4 000 m */
      var sn = slope(4000), gs = ctx.createLinearGradient(g.x0, g.yt, g.xs + 60, sn[1]); gs.addColorStop(0, "#ffffff"); gs.addColorStop(1, "#dfe7f0"); ctx.fillStyle = gs;
      ctx.beginPath(); ctx.moveTo(0, sn[1]); for (var xx = 0; xx <= W; xx += 12) ctx.lineTo(xx, sn[1] + 7 * Math.sin(xx * 0.13) + (xx > sn[0] ? (xx - sn[0]) * 0.22 : 0)); ctx.lineTo(W, 0); ctx.lineTo(0, 0); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "rgba(70,90,120,.22)"; ctx.beginPath(); ctx.moveTo(g.xs, g.yt); ctx.lineTo(R1[0], R1[1]); ctx.lineTo(R2[0], R2[1]); ctx.lineTo(g.xs + (g.xs - g.x0) * 0.1, sn[1] + 40); ctx.closePath(); ctx.fill();
      /* arêtes et couloirs */
      ctx.lineCap = "round";
      [[0.25, 0.9, 0.5], [0.45, 0.75, 0.62], [0.65, 0.55, 0.8], [0.85, 0.3, 1.0]].forEach(function(q, k2){ var p0 = slope(8800 * q[0]), p1 = [p0[0] + (g.xs - g.x0) * q[2] * 0.6, p0[1] + (g.yb - g.yt) * (1 - q[0]) * q[1]];
        ctx.strokeStyle = "rgba(50,58,68,.28)"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(p0[0] + 4, p0[1] + 4); ctx.quadraticCurveTo((p0[0] + p1[0]) / 2 + 6, (p0[1] + p1[1]) / 2 - 8, p1[0], p1[1]); ctx.stroke();
        ctx.strokeStyle = "rgba(255,255,255,.28)"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(p0[0] + 2, p0[1] + 6); ctx.quadraticCurveTo((p0[0] + p1[0]) / 2 + 3, (p0[1] + p1[1]) / 2 - 6, p1[0] - 3, p1[1]); ctx.stroke(); });
      ctx.strokeStyle = "rgba(40,50,62,.35)"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(g.xs, g.yt); ctx.lineTo(R1[0], R1[1]); ctx.lineTo(R2[0], R2[1]); ctx.stroke();
      ctx.restore();
      ctx.save(); ctx.strokeStyle = "rgba(60,75,95,.45)"; ctx.lineWidth = 1.6; ctx.beginPath(); pts.forEach(function(p, i){ if (i) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }); ctx.stroke(); ctx.restore();
      /* vallée, herbe éteinte */
      var gv = ctx.createLinearGradient(0, g.yb - 10, 0, H); gv.addColorStop(0, "#98a688"); gv.addColorStop(1, "#7f8e70"); ctx.fillStyle = gv; ctx.beginPath(); ctx.moveTo(0, g.yb - 6); ctx.quadraticCurveTo(W * 0.5, g.yb + 8, W, g.yb - 2); ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();
      /* règle des altitudes, avec deux repères */
      [[0, "0 m"], [2000, "2 000 m"], [6000, "6 000 m"]].forEach(function(q){ var y = g.yb - (g.yb - g.yt) * q[0] / 8849; ctx.strokeStyle = "rgba(255,255,255,.8)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(4, y); ctx.lineTo(12, y); ctx.stroke(); D.T(ctx, q[1], 14, y, {s: 12, w: 800, c: "#2b3644", a: "left", halo: "rgba(255,255,255,.8)"}); });
      var mbp = slope(4806), evp = slope(8849);
      ctx.save(); ctx.setLineDash([3, 4]); ctx.strokeStyle = "rgba(43,54,68,.5)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(12, evp[1]); ctx.lineTo(evp[0] - 4, evp[1]); ctx.moveTo(12, mbp[1]); ctx.lineTo(mbp[0] - 4, mbp[1]); ctx.stroke(); ctx.restore();
      D.T(ctx, "Everest 8 849 m", 14, evp[1] - 9, {s: 12, w: 800, c: "#2b3644", a: "left", halo: "rgba(255,255,255,.85)"}); D.T(ctx, "Mont-Blanc 4 806 m", 14, mbp[1] - 9, {s: 12, w: 700, c: "#2b3644", a: "left", halo: "rgba(255,255,255,.85)"});
    }
    function tentStove(ctx, x, y, s){
      D.shadow(ctx, x, y + 2, 40 * s, 6 * s, 0.3);
      var gt = ctx.createLinearGradient(x - 40 * s, 0, x + 40 * s, 0); gt.addColorStop(0, "#e2843a"); gt.addColorStop(1, "#a8551f"); ctx.fillStyle = gt;
      ctx.beginPath(); ctx.moveTo(x - 42 * s, y); ctx.lineTo(x, y - 40 * s); ctx.lineTo(x + 42 * s, y); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#3a2a20"; ctx.beginPath(); ctx.moveTo(x - 14 * s, y); ctx.lineTo(x, y - 30 * s); ctx.lineTo(x + 14 * s, y); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#6c7480"; ctx.fillRect(x - 6 * s, y - 7 * s, 12 * s, 7 * s);
      var fl = 0.8 + 0.2 * Math.sin(T * 13); ctx.fillStyle = "rgba(90,150,255,.9)"; ctx.beginPath(); ctx.ellipse(x, y - 10 * s, 4 * s, 5 * s * fl, 0, 0, 6.2832); ctx.fill();
      for (var i = 0; i < 4; i++){ var u = (T * 0.4 + i / 4) % 1; ctx.fillStyle = "rgba(90,90,100," + (0.35 * (1 - u)) + ")"; ctx.beginPath(); ctx.arc(x + Math.sin(u * 6 + i) * 6 * s, y - 34 * s - u * 40 * s, (4 + u * 10) * s, 0, 6.2832); ctx.fill(); }
    }
    function rbc(ctx, x, y, r, id, st, coF){
      D.shadow(ctx, x, y + r * 0.75, r * 0.9, r * 0.25, 0.25);
      var g = ctx.createRadialGradient(x, y, r * 0.15, x, y, r); g.addColorStop(0, "#e2685c"); g.addColorStop(0.55, "#c0332a"); g.addColorStop(0.85, "#a3221b"); g.addColorStop(1, "#7d1712");
      ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.82, 0, 0, 6.2832); ctx.fill();
      ctx.fillStyle = "rgba(255,190,180,.25)"; ctx.beginPath(); ctx.ellipse(x - r * 0.25, y - r * 0.3, r * 0.4, r * 0.18, -0.4, 0, 6.2832); ctx.fill();
      var sr = r * 0.24;
      [[-0.38, -0.3], [0.38, -0.3], [-0.38, 0.32], [0.38, 0.32]].forEach(function(o, j){ var key = hash(id * 4 + j), sx = x + o[0] * r, sy = y + o[1] * r;
        if (key < coF){ D.ball(ctx, sx, sy, sr, "#3a3f47"); }
        else if (key < coF + (1 - coF) * st.s){ D.ball(ctx, sx - sr * 0.45, sy, sr * 0.75, "#3d8fe0"); D.ball(ctx, sx + sr * 0.45, sy, sr * 0.75, "#3d8fe0"); }
        else { ctx.strokeStyle = "rgba(255,220,210,.85)"; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.arc(sx, sy, sr * 0.8, 0, 6.2832); ctx.stroke(); } });
    }
    function loupe(ctx, x, y, r, st){
      D.shadow(ctx, x + 6, y + r + 8, r * 0.8, 9, 0.3);
      ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.clip();
      var wy = y + r * 0.02;
      /* air de l'alvéole : toujours 21 % de O₂, mais moins de molécules en altitude */
      var ga = ctx.createLinearGradient(0, y - r, 0, wy); ga.addColorStop(0, "#f4f8fc"); ga.addColorStop(1, "#e3edf6"); ctx.fillStyle = ga; ctx.fillRect(x - r, y - r, 2 * r, wy - y + r);
      var nA = Math.round(32 * st.patm / 101.325), mr2 = Math.max(2.4, r * 0.026);
      for (var i = 0; i < nA; i++){ var hx = hash(i + 900), hy = hash(i + 1700), isO = hash(i + 2500) < 0.21, px = x - r + 10 + hx * (2 * r - 20) + Math.sin(T * 2 + i) * 3, py = y - r + 34 + hy * (wy - y + r - 44) + Math.cos(T * 1.7 + i) * 3;
        if (Math.hypot(px - x, py - y) > r - 8) continue;
        if (isO){ D.ball(ctx, px - mr2 * 0.8, py, mr2, "#4f86c0"); D.ball(ctx, px + mr2 * 0.8, py, mr2, "#4f86c0"); } else { D.ball(ctx, px - mr2 * 0.7, py, mr2 * 0.85, "#aab2bc"); D.ball(ctx, px + mr2 * 0.7, py, mr2 * 0.85, "#aab2bc"); } }
      /* paroi de l'alvéole et du capillaire */
      var gw = ctx.createLinearGradient(0, wy - 6, 0, wy + 8); gw.addColorStop(0, "#f0c3bd"); gw.addColorStop(1, "#d99a92"); ctx.fillStyle = gw; ctx.fillRect(x - r, wy - 5, 2 * r, 11);
      var gp = ctx.createLinearGradient(0, wy + 6, 0, y + r); gp.addColorStop(0, "#f6d7c9"); gp.addColorStop(1, "#ecbfae"); ctx.fillStyle = gp; ctx.fillRect(x - r, wy + 6, 2 * r, y + r - wy);
      /* O₂ qui traverse la paroi */
      var nX = Math.max(0, Math.round(st.pao2 / 4));
      for (i = 0; i < nX; i++){ var u = (T * 0.6 + i / Math.max(1, nX)) % 1, px2 = x - r * 0.6 + hash(i + 40) * r * 1.2; D.ball(ctx, px2, wy - 12 + u * 30, mr2 * 0.9, "#4f86c0", 1 - u * 0.7); }
      /* globules rouges qui circulent */
      var rr = r * 0.22, n = 5, span = 2 * r + 2 * rr;
      for (i = 0; i < n; i++){ var gx2 = x - r - rr + ((T * r * 0.22 + i * span / n) % span), gy2 = wy + 6 + (y + r - wy - 6) * (i % 2 ? 0.66 : 0.3) + Math.sin(T + i) * 2; rbc(ctx, gx2, gy2, rr, i + 10 * Math.floor((T * r * 0.22 + i * span / n) / span), st, co.value / 100); }
      ctx.restore();
      ctx.strokeStyle = "#57606b"; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.stroke(); ctx.strokeStyle = "rgba(255,255,255,.65)"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, r - 4, 3.5, 4.5); ctx.stroke();
      /* légende dans l'alvéole */
      var lw = D.tw(ctx, "O₂", 12, 800) + D.tw(ctx, "autres gaz", 12, 800) + 52, lx0 = x - lw / 2, ly0 = y - r * 0.62;
      ctx.save(); D.rr(ctx, lx0, ly0 - 10, lw, 20, 10); ctx.fillStyle = "rgba(255,255,255,.85)"; ctx.fill(); ctx.restore();
      D.ball(ctx, lx0 + 11, ly0, 4, "#4f86c0"); D.T(ctx, "O₂", lx0 + 19, ly0 + 0.5, {s: 12, w: 800, c: "#2b3644", a: "left"});
      var x2 = lx0 + 26 + D.tw(ctx, "O₂", 12, 800); D.ball(ctx, x2 + 6, ly0, 4, "#aab2bc"); D.T(ctx, "autres gaz", x2 + 14, ly0 + 0.5, {s: 12, w: 800, c: "#2b3644", a: "left"});
      return wy;
    }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, st = state(), coF = co.value / 100, oc = (1 - coF) * st.s;
      c.clear();
      var ah = mob ? 60 : 78, yb = mob ? H - 30 : H - 22, yt = mob ? 92 + ah * 1.15 : 74 + ah * 1.1;
      geo = {x0: mob ? 74 : 92, xs: mob ? W * 0.44 : W * 0.44, yb: yb, yt: yt, ah: ah};
      mountains(ctx, W, H, geo);
      /* alpiniste (on peut le faire glisser) */
      /* alpiniste posé sur la crête : pieds sur la pente (genoux calculés) */
      var q = slope(h.value), q2 = slope(Math.min(8849, h.value + 100)), q1 = slope(Math.max(0, h.value - 100)), d100 = Math.max(1, Math.hypot(q2[0] - q1[0], q2[1] - q1[1]) / 2);
      var walk = demo || drag, ph = T * (walk ? 3.2 : 0), sw = Math.sin(ph), da = 100 * 0.13 * ah / d100;
      var fN = slope(Math.max(0, Math.min(8849, h.value + da * (walk ? sw : 0.6)))), fF = slope(Math.max(0, Math.min(8849, h.value - da * (walk ? sw : 0.6))));
      var liftN = walk ? Math.max(0, Math.cos(ph)) * 0.05 * ah : 0, liftF = walk ? Math.max(0, -Math.cos(ph)) * 0.05 * ah : 0;
      var aN = [fN[0], fN[1] - 0.025 * ah - liftN], aF = [fF[0], fF[1] - 0.025 * ah - liftF], hip = [(aN[0] + aF[0]) / 2 - 0.05 * ah, Math.min(aN[1], aF[1]) - 0.4 * ah];
      var J = F.pose({x: hip[0], y: hip[1], h: ah, torso: 0.3, head: -0.15, armN: [0.5, 0.3], armF: [-0.2 + 0.2 * sw, 0.4]});
      var dir = Math.atan2(q2[1] - q1[1], q2[0] - q1[0]);
      J.kN = F.ik(hip[0], hip[1], aN[0], aN[1], J.L.th, J.L.sn, 1, 0); J.aN = aN; J.tN = [aN[0] + Math.cos(dir) * J.L.ft, aN[1] + Math.sin(dir) * J.L.ft];
      J.kF = F.ik(hip[0], hip[1], aF[0], aF[1], J.L.th, J.L.sn, 1, 0); J.aF = aF; J.tF = [aF[0] + Math.cos(dir) * J.L.ft, aF[1] + Math.sin(dir) * J.L.ft];
      if (coF > 0.11) tentStove(ctx, q[0] + ah * 0.62, q[1] + 2, mob ? 0.9 : 1.1);
      D.shadow(ctx, q[0] + 2, q[1] + 1, ah * 0.2, ah * 0.035, 0.38);
      F.draw(ctx, J, {shirt: "#c4412f", pants: "#2c3546", sleeves: true, pack: "#3f5f7f", hair: "#5a3a26", hat: "#2a5a8a", shoe: "#4a3a2c", over: function(cx, JJ){ var bt = slope(Math.min(8849, h.value + da * 1.6)); F.seg(cx, [JJ.wN[0] + 0.02 * ah, JJ.wN[1]], [bt[0], bt[1] - 1], 2, 2, "#5f6670", false); }});
      if (coF > 0.005 && coF <= 0.11){ var hd = J.head; for (var i2 = 0; i2 < 3; i2++){ var u2 = (T * 0.5 + i2 / 3) % 1; ctx.fillStyle = "rgba(120,120,130," + (0.4 * (1 - u2)) + ")"; ctx.beginPath(); ctx.arc(hd[0] + 10 + u2 * 8, hd[1] - 6 - u2 * 30, 2.5 + u2 * 6, 0, 6.2832); ctx.fill(); } }
      /* loupe : une alvéole pulmonaire et son capillaire */
      var lr = mob ? W * 0.24 : W * 0.185, lx = W - lr - (mob ? 10 : 18), ly = (mob ? 112 : 104) + lr;
      F.lab(ctx, "alvéole pulmonaire", lx, ly - lr - 12, {});
      var ch = F.at(J, 0.7, 0.02); F.lead(ctx, lx - lr * 0.97, ly + lr * 0.1, ch[0], ch[1]);
      loupe(ctx, lx, ly, lr, st);
      F.lab(ctx, "capillaire : globules rouges", lx, ly + lr + 14, {});
      var cx2 = lx - lr - 6, cy2 = ly + lr + 40, w1 = F.lab(ctx, "O₂ fixé", cx2 + 8, cy2, {a: "left", dot: "#4f86c0"}).w, w2 = F.lab(ctx, "CO", cx2 + 14 + w1, cy2, {a: "left", dot: "#3a3f47"}).w; F.lab(ctx, "libre", cx2 + 20 + w1 + w2, cy2, {a: "left", dot: "#e3b2aa"});
      /* courbe de saturation, avec le point du moment */
      var gw = mob ? 160 : 190, gh = mob ? 104 : 108, gx0 = W - gw - (mob ? 8 : 12), gy0 = cy2 + 16;
      D.card(ctx, gx0, gy0, gw, gh, {r: 10, fill: "rgba(255,255,255,.94)", stroke: false});
      D.T(ctx, "hémoglobine chargée", gx0 + 10, gy0 + 13, {s: 12, w: 800, c: "#5f6b7a", a: "left"});
      var pl = gx0 + 46, pr = gx0 + gw - 10, pt = gy0 + 26, pb = gy0 + gh - 20, XX = function(v){ return pl + v / 15 * (pr - pl); }, YY = function(v){ return pb - v * (pb - pt); };
      ctx.strokeStyle = "#d5dbe2"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(pl, pt); ctx.lineTo(pl, pb); ctx.lineTo(pr, pb); ctx.stroke();
      D.T(ctx, "100 %", pl - 4, pt, {s: 12, w: 700, c: "#5f6b7a", a: "right"}); D.T(ctx, "0 %", pl - 4, pb, {s: 12, w: 700, c: "#5f6b7a", a: "right"}); D.T(ctx, "0", pl, pb + 11, {s: 12, w: 700, c: "#5f6b7a"}); D.T(ctx, "15", pr, pb + 11, {s: 12, w: 700, c: "#5f6b7a", a: "right"}); D.T(ctx, "O₂ (kPa)", (pl + pr) / 2, pb + 11, {s: 12, w: 700, c: "#5f6b7a"});
      ctx.strokeStyle = "#c0392b"; ctx.lineWidth = 2.2; ctx.beginPath(); for (var k3 = 0; k3 <= 60; k3++){ var pv = k3 / 4, sv = Math.pow(pv, 2.7) / (Math.pow(st.p50, 2.7) + Math.pow(pv, 2.7)); if (k3) ctx.lineTo(XX(pv), YY(sv)); else ctx.moveTo(XX(pv), YY(sv)); } ctx.stroke();
      var pp = Math.max(0, Math.min(15, st.pao2)); D.ball(ctx, XX(pp), YY(st.s), 5, "#5b3fa8");
      /* aide : à droite du grimpeur, jamais sur la loupe ni sur la carte de la courbe */
      var glw = D.tw(ctx, "glisse l'alpiniste", 12, 800) + 16, glx = q[0] + ah * 0.45, gly = q[1] - ah * 0.55, lpx = lx - lr - 6, cardTop = gy0 - 4;
      var hitL = glx + glw > lpx && gly < ly + lr + 56, hitC = glx + glw > gx0 - 4 && gly > cardTop - 12 && gly < gy0 + gh + 12;
      if (hitL || hitC){ glx = Math.max(4, Math.min(gx0 - glw - 8, q[0] - glw / 2)); gly = q[1] - ah * 1.3; hitL = false; hitC = glx + glw > gx0 - 4 && gly > cardTop - 12; }
      if (!drag && (T < 6 || demo) && h.value < 3600 && !hitL && !hitC) F.lab(ctx, "glisse l'alpiniste", glx, gly, {a: "left", s: 12});
      /* cartouches : altitude, O₂ transporté */
      var cw = mob ? 150 : 172, chh = mob ? 76 : 58; D.card(ctx, 10, 10, cw, chh, {r: 10, fill: "rgba(255,255,255,.93)", stroke: false});
      D.T(ctx, "altitude · air " + S.fmt(st.patm, 0) + " kPa", 20, 24, {s: 12, w: 800, c: "#5f6b7a", a: "left"}); D.T(ctx, grp(h.value) + " m", 20, 48, {s: mob ? 20 : 22, w: 800, c: "#13233a", a: "left"});
      var rx = 10 + cw + 8, rw = W - rx - 10; D.card(ctx, rx, 10, rw, chh, {r: 10, fill: "rgba(255,255,255,.93)", stroke: false});
      D.T(ctx, mob ? "O₂ par litre de sang" : "O₂ transporté par litre de sang", rx + 10, 24, {s: 12, w: 800, c: "#5f6b7a", a: "left"});
      D.T(ctx, S.fmt(st.cont, 0) + " mL", rx + 10, 48, {s: mob ? 20 : 22, w: 800, c: st.cont < 150 ? "#a3281a" : "#1f5fa8", a: "left"});
      D.T(ctx, mob ? "places : O₂ " + S.fmt(oc * 100, 0) + " %" + (coF > 0 ? ", CO " + co.value + " %" : "") : "O₂ sur " + S.fmt(oc * 100, 0) + " %" + (coF > 0 ? " · CO " + co.value + " %" : "") + " des places", mob ? rx + 10 : rx + rw - 10, mob ? 68 : 48, {s: 12, w: 800, c: "#3d4b5e", a: mob ? "left" : "right"});
      ro.set(0, S.fmt(st.patm, 0) + " kPa"); ro.set(1, st.pao2 > 0 ? S.fmt(st.pao2, 1) + " kPa" : "≈ 0 kPa"); ro.set(2, S.fmt(oc * 100, 0) + " %"); ro.set(3, S.fmt(st.cont, 0) + " mL");
      var cov = co.value;
      nt.set(st.pao2 <= 0 || (st.s < .5 && ac.value < 50) ? "Sans acclimatation (montée brutale, comme lors d'une dépressurisation en avion), la pression de O₂ dans les alvéoles devient trop faible : hémoglobine chargée à " + S.fmt(st.s * 100, 0) + " % seulement, perte de connaissance en quelques minutes. Un alpiniste acclimaté (respiration beaucoup plus rapide) garde environ 55 à 65 % près du sommet de l'Everest (mesuré vers 8 400 m)." :
        cov >= 20 ? cov + " % de l'hémoglobine est occupée par le CO : intoxication grave (maux de tête, nausées, malaise, perte de connaissance possible). Il faut sortir à l'air libre et appeler les secours (15 ou 112). Le CO d'un chauffage ou d'un réchaud mal réglé est invisible et sans odeur." :
        st.s < .75 ? "Saturation inférieure à 75 % : hypoxie sévère. Les alpinistes de très haute altitude utilisent de l'oxygène en bouteille." :
        st.s < .9 ? "Saturation inférieure à 90 % : hypoxie, essoufflement, maux de tête (mal des montagnes). L'air inspiré contient toujours 21 % de O₂, mais il y a moins de molécules par litre : " + S.fmt(st.patm, 0) + " kPa au lieu de 101 kPa au niveau de la mer." :
        cov >= 5 ? "Même sans altitude, " + cov + " % de monoxyde de carbone sur l'hémoglobine réduisent d'autant le O₂ transporté : les places occupées par le CO ne peuvent plus fixer de O₂ (" + S.fmt(st.cont, 0) + " mL par litre de sang au lieu d'environ " + S.fmt(201 * st.s, 0) + " mL)." :
        "Saturation normale : l'hémoglobine est presque entièrement chargée en O₂ (" + S.fmt(st.s * 100, 0) + " %).", st.pao2 <= 0 || st.s < .9 || cov >= 20 ? "warn" : "ok");
    }
    k.draw(render);
    /* démo : montée jusqu'à 8 800 m, descente, puis un réchaud dans une tente au niveau de la mer */
    var L = k.loop(function(dt){ T += dt;
      if (demo){ dT += dt; var cyc = dT % 30, alt, cov;
        if (cyc < 11){ alt = 8800 * Math.min(1, cyc / 10); cov = 0; } else if (cyc < 18){ alt = 8800 * Math.max(0, 1 - (cyc - 11) / 6); cov = 0; } else { alt = 0; var u = (cyc - 18) / 12; cov = u < 0.7 ? 30 * Math.min(1, u / 0.5) : 30 * Math.max(0, 1 - (u - 0.7) / 0.3); }
        h.set(Math.round(alt / 100) * 100); co.set(Math.round(cov)); ac.set(Math.round(Math.max(0, Math.min(100, (alt - 1500) / 45)) / 10) * 10); }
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

/*B3D-ADD:b3-3d-coeur*/
SFA.sim({
  id:"b3-3d-coeur", ch:"c05", tag:"3D · cycle cardiaque",
  titre:"Un battement de cœur en 3D, synchronisé avec les pressions et le volume",
  resume:"Un cœur 3D qui bat et, dessous, le diagramme de Wiggers : valves, pression du ventricule gauche, volume et ECG au même instant.",
  but:"Lance le film (ralenti) ou avance phase par phase. Change la fréquence cardiaque : la diastole raccourcit, le ventricule se remplit moins, le débit finit par plafonner. Glisse sur le cœur pour le tourner.",
  aRetenir:"Un cycle cardiaque a 3 temps : systole des oreillettes (elles finissent de remplir les ventricules), systole des ventricules (valves auriculo-ventriculaires fermées, puis ouverture des valves de l'aorte et de l'artère pulmonaire : éjection), puis diastole (tout le cœur se relâche et se remplit). Les valves imposent un sens unique au sang. Débit cardiaque = fréquence × volume d'éjection systolique (≈ 5 L/min au repos). Modèle simplifié du cœur gauche.",
  piege:"Le sang rouge n'est pas « dans le cœur gauche parce qu'il est propre » : le cœur gauche reçoit le sang oxygéné des poumons, le cœur droit le sang pauvre en O₂ des organes. Et quand la fréquence monte beaucoup, c'est la diastole qui raccourcit le plus : le ventricule n'a plus le temps de se remplir, donc plus de fréquence ne veut plus dire plus de débit.",
  build:function(k, S){
    var B = window.B3D, c = k.canvas(340), w = k.canvas(250), cam = B.cam(0.35, 0.1, 8);
    var fc = k.slider("Fréquence cardiaque", 45, 190, 5, 75, "bpm");
    var spd = k.slider("Vitesse du film", 0.1, 1, 0.05, 0.35, "×");
    var rot = k.toggle("Rotation automatique", false, function(v){ cam.auto = v; });
    var ro = k.readouts(["Phase", "Volume d'éjection", "Débit cardiaque", "Systole / diastole"]);
    var nt = k.note("", "");
    cam.auto = false;
    var t = 0, playing = true, PH = ["Systole des oreillettes", "Contraction isovolumétrique", "Éjection", "Relaxation isovolumétrique", "Remplissage (diastole)"];
    var PCOL = ["#fde68a", "#fecaca", "#fca5a5", "#bfdbfe", "#dbeafe"];
    k.button("Lecture / pause", function(){ playing = !playing; }, true);
    k.button("Phase suivante", function(){ var m = model(); var s = m.st, i = 0; for (var q = 0; q < 5; q++) if (t >= s[q]) i = q; t = s[(i + 1) % 5] + 0.002; playing = false; });
    B.drag(c, cam, function(){ render(); });
    function model(){
      var T = 60 / fc.value, sc = Math.sqrt(T / 0.8), ta = Math.min(0.1 * sc, T * 0.14), ts = Math.min(0.3 * sc, T * 0.42);
      var te = ta + 0.12 * ts, tc = ta + 0.7 * ts, tE = ta + ts, Td = T - tE;
      var ESV = 55, g = function(x){ return 1 - Math.exp(-x / 0.14); };
      var EDVpre = ESV + (130 - 20 - ESV) * g(Td), EDV = EDVpre + 20 * Math.min(1, ta / 0.1), SV = EDV - ESV;
      var e0 = Math.exp(-(T - tc + te) / 0.6), P0 = 65 + 20.3 * e0 / (1 - e0), Pc = P0 + 20.3;
      return {T:T, ta:ta, ts:ts, te:te, tc:tc, tE:tE, Td:Td, ESV:ESV, EDVpre:EDVpre, EDV:EDV, SV:SV, P0:P0, Pc:Pc, st:[0, ta, te, tc, tE], g:g};
    }
    function at(m, x){      /* valeurs à l'instant x du cycle */
      var ph, V, Pv, Pao, a = 0;
      if (x < m.ta){ ph = 0; a = x / m.ta; V = m.EDVpre + (m.EDV - m.EDVpre) * (1 - Math.cos(Math.PI * a)) / 2; Pv = 6 + 4 * Math.sin(Math.PI * a); }
      else if (x < m.te){ ph = 1; V = m.EDV; var r = (x - m.ta) / (m.te - m.ta); Pv = 10 + (m.P0 - 10) * r * r; }
      else if (x < m.tc){ ph = 2; var u = (x - m.te) / (m.tc - m.te); V = m.EDV - m.SV * (1 - Math.cos(Math.PI * u)) / 2; Pv = m.P0 + 45 * Math.sin(Math.PI * u * 0.85); }
      else if (x < m.tE){ ph = 3; V = m.ESV; Pv = 8 + (m.Pc - 8) * Math.exp(-(x - m.tc) / 0.035); }
      else { ph = 4; var tau = x - m.tE; V = m.ESV + (m.EDVpre - m.ESV) * m.g(tau) / m.g(m.Td); Pv = 6 + 3 * (tau / m.Td); }
      if (ph === 2) Pao = Pv;
      else { var tauC = (x >= m.tc ? x - m.tc : x + m.T - m.tc); Pao = 65 + (m.Pc - 65) * Math.exp(-tauC / 0.6) + (ph === 3 && x - m.tc < 0.05 ? 3 * Math.sin(Math.PI * (x - m.tc) / 0.05) : 0); }
      return {ph:ph, V:V, Pv:Pv, Pao:Pao, a:a};
    }
    function ecg(m, x){
      function bump(c0, wd, h){ return h * Math.exp(-Math.pow((x - c0) / wd, 2)); }
      return bump(m.ta * 0.45, m.ta * 0.25, 0.15) + bump(m.ta - 0.005 > 0 ? m.ta + 0.012 : m.ta, 0.008, -0.12) + bump(m.ta + 0.03, 0.012, 1) + bump(m.ta + 0.046, 0.01, -0.22) + bump(m.ta + 0.7 * m.ts * 0.85, m.ts * 0.14, 0.3);
    }
    function render(){
      var m = model(), x = t % m.T, v = at(m, x), ph = v.ph;
      /* --- cœur 3D --- */
      B.background(c);
      var sc = B.scene(c, cam, Math.min(c.W / 4.6, c.H / 5.6), 4);
      var RED = B.hex("#dc2626"), BLU = B.hex("#2563eb"), DRED = B.hex("#b91c1c"), DBLU = B.hex("#1d4ed8");
      var atr = 0.42 - 0.12 * (ph === 0 ? Math.sin(Math.PI * v.a) : 0) + (ph >= 1 && ph <= 3 ? 0.05 : 0);
      var vr = 0.34 + 0.46 * Math.cbrt(v.V / 125), vrR = 0.3 + 0.42 * Math.cbrt(v.V / 125);
      var LA = [0.95, 0.95, -0.15], RA = [-0.95, 0.95, 0.1], LV = [0.6, -0.65, -0.1], RV = [-0.65, -0.55, 0.3];
      /* vaisseaux */
      sc.tube([-1.0, 1.2, 0.1], [-1.2, 2.0, 0.1], 0.17, DBLU); sc.label([-1.25, 2.25, 0.1], "veine cave", "#1d4ed8", 10, 0, 0);
      sc.tube([1.0, 1.1, -0.2], [1.35, 1.7, -0.3], 0.15, DRED); sc.label([1.4, 1.95, -0.3], "veines pulm.", "#b91c1c", 10, 0, 0);
      sc.tube([0.3, 0.1, 0.45], [0.05, 1.5, 0.5], 0.2, RED); sc.tube([0.05, 1.5, 0.5], [-0.3, 2.0, 0.5], 0.2, RED); sc.tube([-0.3, 2.0, 0.5], [-0.65, 1.8, 0.5], 0.2, RED); sc.label([0.0, 2.25, 0.5], "aorte", "#b91c1c", 10, 0, 0);
      sc.tube([-0.3, 0.1, 0.6], [-0.25, 1.1, 0.8], 0.17, BLU); sc.tube([-0.25, 1.1, 0.8], [0.5, 1.5, 0.8], 0.17, BLU); sc.label([0.55, 1.75, 0.8], "art. pulm.", "#1d4ed8", 10, 0, 0);
      /* cavités */
      sc.sphere(RA, atr, BLU, 0.92); sc.sphere(LA, atr, RED, 0.92);
      sc.sphere(RV, vrR, DBLU, 0.95); sc.sphere(LV, vr, DRED, 0.95);
      sc.label(RA, "OD", "#fff", 11, 0, 0); sc.label(LA, "OG", "#fff", 11, 0, 0); sc.label([RV[0], RV[1], RV[2] - 0.4], "VD", "#fff", 11, 0, 0); sc.label([LV[0], LV[1], LV[2] - 0.5], "VG", "#fff", 12, 0, 0);
      /* valves : ouverte (vert) ou fermée (rouge) */
      var avOpen = (ph === 0 || ph === 4), aoOpen = ph === 2;
      function valve(p, open, nm){ sc.sphere(p, 0.12, open ? B.hex("#16a34a") : B.hex("#f59e0b"), 1, "#fff"); }
      valve([0.85, 0.25, -0.2], avOpen); valve([-0.85, 0.25, 0.1], avOpen); valve([0.35, 0.15, -0.1], aoOpen); valve([-0.35, 0.15, 0.35], aoOpen);
      /* flux de sang */
      var q, n;
      if (ph === 2) for (q = 0; q < 5; q++){ n = ((t * 2 + q / 5) % 1); sc.sphere([0.4 - 0.1 * n, 0.2 + 2.0 * n, -0.15], 0.07, B.hex("#fecaca")); }
      if (avOpen) for (q = 0; q < 4; q++){ n = ((t * 2 + q / 4) % 1); sc.sphere([0.7 - 0.2 * n, 1.0 - 1.4 * n, -0.15], 0.07, B.hex("#fecaca")); sc.sphere([-0.7 + 0.15 * n, 1.0 - 1.4 * n, 0.15], 0.07, B.hex("#bfdbfe")); }
      sc.flush(); B.hint(c);
      var ctx = c.ctx; ctx.save(); ctx.font = "800 12px Mulish,system-ui,sans-serif"; ctx.fillStyle = "#0f1b2d"; ctx.fillText(PH[ph], 10, 18);
      ctx.font = "600 11px Mulish,system-ui,sans-serif"; ctx.fillStyle = "#16a34a"; ctx.fillText("● valve ouverte", 10, c.H - 44); ctx.fillStyle = "#f59e0b"; ctx.fillText("● valve fermée", 10, c.H - 28); ctx.restore();
      /* --- diagramme de Wiggers --- */
      w.clear(); var W = w.W, H = w.H, L = 44, R = W - 10, pw = R - L, c2 = w.ctx;
      var rows = [{y:8, h:34, n:"ECG"}, {y:50, h:110, n:"Pression (mmHg)"}, {y:168, h:70, n:"Volume VG (mL)"}];
      function X(tt){ return L + tt / m.T * pw; }
      var bounds = [[0, m.ta], [m.ta, m.te], [m.te, m.tc], [m.tc, m.tE], [m.tE, m.T]];
      bounds.forEach(function(b, i){ c2.fillStyle = PCOL[i]; c2.globalAlpha = 0.45; c2.fillRect(X(b[0]), 6, X(b[1]) - X(b[0]), 234); c2.globalAlpha = 1; });
      c2.font = "700 10px Mulish,system-ui,sans-serif"; c2.fillStyle = "#475569"; c2.textAlign = "left";
      rows.forEach(function(r){ c2.fillText(r.n, 4, r.y + 8); });
      c2.strokeStyle = "#94a3b8"; c2.lineWidth = 1; rows.forEach(function(r){ c2.strokeRect(L, r.y, pw, r.h); });
      function trace(r, f, lo, hi, col, lw){ c2.beginPath(); for (var i = 0; i <= 160; i++){ var tt = m.T * i / 160, val = f(tt), px = X(tt), py = r.y + r.h - (val - lo) / (hi - lo) * r.h; if (i) c2.lineTo(px, py); else c2.moveTo(px, py); } c2.strokeStyle = col; c2.lineWidth = lw || 2; c2.stroke(); }
      trace(rows[0], function(tt){ return ecg(m, tt); }, -0.4, 1.2, "#0f1b2d", 1.6);
      trace(rows[1], function(tt){ return at(m, tt).Pao; }, 0, 135, "#475569", 2);
      trace(rows[1], function(tt){ return at(m, tt).Pv; }, 0, 135, "#dc2626", 2.2);
      trace(rows[2], function(tt){ return at(m, tt).V; }, 40, 140, "#2563eb", 2.2);
      c2.font = "700 10px Mulish,system-ui,sans-serif"; c2.fillStyle = "#dc2626"; c2.fillText("VG", X(m.te) + 4, rows[1].y + 22); c2.fillStyle = "#475569"; c2.fillText("aorte", X(m.T) - 36, rows[1].y + rows[1].h - ((m.P0 + 8 - 0) / 135) * rows[1].h - 6);
      c2.fillStyle = "#64748b"; c2.fillText("0", L - 8, 248); c2.fillText(S.fmt(m.T, 2) + " s", R - 36, 248);
      c2.strokeStyle = "#0f1b2d"; c2.lineWidth = 1.5; c2.setLineDash([4, 3]); c2.beginPath(); c2.moveTo(X(x), 4); c2.lineTo(X(x), 240); c2.stroke(); c2.setLineDash([]);
      /* lecture */
      ro.set(0, PH[ph]); ro.set(1, S.fmt(m.SV, 0) + " mL"); ro.set(2, S.fmt(m.SV * fc.value / 1000, 1) + " L/min"); ro.set(3, S.fmt((m.ta + m.ts), 2) + " s / " + S.fmt(m.Td, 2) + " s");
      var msgs = ["Les oreillettes se contractent et finissent de remplir les ventricules (≈ 20 % du remplissage). Les valves auriculo-ventriculaires sont ouvertes, celles de l'aorte fermées.",
        "Les ventricules commencent à se contracter : toutes les valves sont fermées, la pression monte sans que le volume change (isovolumétrique).",
        "La pression du ventricule dépasse celle de l'aorte : la valve aortique s'ouvre et le sang est éjecté. Le volume chute de " + S.fmt(m.SV, 0) + " mL.",
        "La valve aortique se referme (le « dicrote » sur la pression de l'aorte) : le ventricule se relâche, toutes les valves fermées, pression qui s'effondre.",
        "Le cœur est relâché : les valves auriculo-ventriculaires s'ouvrent, le sang des oreillettes remplit passivement les ventricules."];
      var warn = fc.value > 150 ? " Fréquence très élevée : la diastole ne dure plus que " + S.fmt(m.Td, 2) + " s, le remplissage est incomplet et le volume d'éjection baisse." : "";
      nt.set(msgs[ph] + warn, warn ? "warn" : "");
    }
    k.draw(render);
    var Lp = k.loop(function(dt){ B.spin(cam, dt, 0.25); if (playing) t += dt * spd.value; render(); });
    Lp.play();
  }
});
/*B3D-ADD-END:b3-3d-coeur*/
