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
/* <v8 b3-c05-thorax-modele> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : la cloche, ses deux ballons et la membrane à tirer, sur sa paillasse ; dans la carte, le vrai thorax fait la même chose et la pression se lit sur la courbe */
var Q = D.Q, H = 620, TF = 26.6, P0 = 101.3, AIR = "#1f6fc4", MB = "#c4574b";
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
  id:"b3-c05-thorax-modele", ch:"c05", tag:"Classique · tombe souvent",
  titre:"Le thorax-modèle : abaisse le diaphragme",
  resume:"Une cloche, deux ballons, une membrane : quand la membrane descend, la pression baisse et l'air entre.",
  but:"Tire l'anneau de la membrane (le diaphragme) vers le bas et regarde les ballons. Compare avec l'air enfermé sans ballon (loi de Boyle) et avec la cloche percée. Glisse la maquette pour la tourner.",
  aRetenir:"Quand le diaphragme descend (et que les côtes montent), le volume de la cage thoracique augmente : la pression qui y règne diminue, devient plus faible que la pression atmosphérique et l'air entre dans les poumons, qui se gonflent. À l'expiration, le volume diminue et l'air sort. Pour une quantité d'air fixée : pression × volume = constante (loi de Boyle).",
  piege:"Les poumons ne se gonflent pas « tout seuls » ni par des muscles à l'intérieur : ils suivent le volume du thorax. Si la cage thoracique est percée (pneumothorax), l'air entre dans l'espace autour du poumon et celui-ci ne suit plus le mouvement. (Modèle simplifié, ordres de grandeur.)",
  build:function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), T0 = 0, mem = {}, orb = Q.orbite(c), G = {}, tire = false, auto = 0, d = 0, vd = 0, Y = null;
    var mode = k.seg("Modèle", [["b", "Cloche + ballons"], ["s", "Air enfermé, sans ballon"], ["p", "Cloche percée"]], "b", function(){ demo.stop(); });
    var dv = k.slider("Volume gagné par la cloche (membrane tirée)", 0, 0.6, 0.01, 0, "L", function(){ demo.stop(); auto = 0; });
    k.button("▶ Respirer / pause", function(){ if (demo.on){ demo.stop(); auto = 0; } else if (auto) auto = 0; else auto = Math.acos(1 - D.clamp(dv.value, 0.001, 0.599) / 0.3) / 6.28318 + 1e-6; }, true);
    var demo = D.demo(k, function(){ auto = 0; orb.remet(); drive(0); }), ro = k.readouts(["Pression dans la cloche", "Pression atmosphérique", "Air dans les ballons"]), nt = D.note(k);
    /* ballons élastiques (0,5 kPa par litre), 1 L d'air enfermé dans la cloche au repos */
    function gonfle(z){ var a = 0, b = z, i; if (z <= 0) return 0; for (i = 0; i < 50; i++){ var x = (a + b) / 2; if (P0 * (1 - 1 / (1 + z - x)) - 0.5 * x > 0) a = x; else b = x; } return (a + b) / 2; }
    function etat(z, m){ var x = m === "b" ? gonfle(z) : 0; return {x: x, p: m === "b" ? P0 - 0.5 * x : m === "s" ? P0 / (1 + z) : P0}; }
    function cyc(t, a, b, n, h){ return h * (1 - Math.cos(6.28318 * n * (t - a) / (b - a))) / 2; }
    function prog(t){ return t < 3.2 ? cyc(t, 0, 3.2, 1, 0.5) : t < 7 ? cyc(t, 3.2, 7, 1, 0.5) : t < 11.5 ? 0.5 * D.ease(D.u(t, 7.1, 9.6)) : t < 15.2 ? 0.5 * (1 - D.ease(D.u(t, 11.6, 14))) : t < 21 ? (t < 15.9 ? 0 : cyc(t, 15.9, 21, 2, 0.5)) : cyc(t, 21, TF, 2, 0.5); }
    function drive(t){ var m = t >= 15.2 && t < 21 ? "p" : "b"; if (mode.value !== m) mode.set(m); d = prog(t); dv.set(Math.round(d * 100) / 100); }
    var TI = [[0, "Qui gonfle tes poumons ?", ""],
      [3.2, "Un modèle de ta poitrine", ["les ballons sont les poumons, la membrane est le diaphragme", "ballons : poumons, membrane : diaphragme"]],
      [7, [["La membrane descend : "], ["l'air entre", AIR]], ["plus de volume dans la cloche, donc moins de pression", "plus de volume, donc moins de pression"]],
      [11.5, [["Elle remonte : "], ["l'air sort", AIR]], ["moins de volume dans la cloche, donc plus de pression", "moins de volume, donc plus de pression"]],
      [15.2, "On perce la cloche", ""],
      [17.8, [["Percée : "], ["rien ne se gonfle", "#c8372d"]], ["l'air passe par le trou, la pression est la même partout", "la pression est la même partout"]],
      [21, [["Ton diaphragme "], ["gonfle tes poumons", MB]], ["il descend, le thorax s'agrandit, l'air entre", "il descend, l'air entre"]]];
    var CR = 0.78, R = 0.80, HJ = 1.18, NK = 0.13, DY = 0.40, TG = 0.25, E0 = -0.375;   /* hauteur de l'anneau, rayon et hauteur de la cloche, rayon du col, course de la membrane, tige ; E0 : maquette vue presque de face, pour voir la membrane descendre */
    c.pointer(function(type, q){ var p = V.pt(q), h = G.k && Math.hypot(p.x - G.k[0], p.y - G.k[1]) < 30; if (orb.geste(type, p, h || tire || p.y > 418)) return; if (type === "move"){ c.cv.style.cursor = h ? "ns-resize" : p.y < 418 ? "grab" : "default"; return; } if (type === "down" && h){ tire = true; demo.stop(); auto = 0; }
      if (tire && (type === "down" || type === "drag")){ dv.set(Math.round(D.clamp((p.y - G.k0) / (Y.vz * DY) * 0.6, 0, 0.6) * 100) / 100); d = dv.value; render(); } if (type === "up") tire = false; });
    function prof(z){ var u = z / HJ; return u < 0.6 ? R : Math.max(NK, R * Math.sqrt(Math.max(0, 1 - Math.pow((u - 0.6) / 0.4, 2.3) * 0.97))); }
    function silh(x, o, c0){ var i, p = Y.I(0, 0, c0); x.beginPath(); x.moveTo(p[0] - R * Y.rx, p[1]); for (i = 0; i <= 40; i++) x.lineTo(p[0] - prof(HJ * i / 40) * Y.rx, p[1] - HJ * i / 40 * Y.vz); for (i = 40; i >= 0; i--) x.lineTo(p[0] + prof(HJ * i / 40) * Y.rx, p[1] - HJ * i / 40 * Y.vz); if (o) x.ellipse(p[0], p[1], R * Y.rx, R * Y.ry, 0, 0, Math.PI); }
    function tube(x, A, B, w){ var a = Y.I(A[0], A[1], A[2]), b = Y.I(B[0], B[1], B[2]); x.lineCap = "round"; [[w, "#6f93b5"], [w - 2.4, "#eaf5ff"], [w * 0.3, "#ffffff"]].forEach(function(l){ x.strokeStyle = l[1]; x.lineWidth = Math.max(0.8, l[0]); x.beginPath(); x.moveTo(a[0], a[1]); x.lineTo(b[0], b[1]); x.stroke(); }); }
    function ballon(x, a, b, neck, f, n){ var p = Y.I(a, b, neck), ra = 0.30 * f, rb = 0.41 * f, rx = ra * Y.rx, ry = Math.hypot(rb * Y.vz, ra * Y.ry), cy = p[1] + rb * Y.vz * 1.06, i; x.save(); x.beginPath(); x.moveTo(p[0] - 4, p[1]); x.bezierCurveTo(p[0] - 5, p[1] + ry * 0.12, p[0] - rx, cy - ry * 0.75, p[0] - rx, cy); x.bezierCurveTo(p[0] - rx, cy + ry * 0.62, p[0] - rx * 0.55, cy + ry, p[0], cy + ry); x.bezierCurveTo(p[0] + rx * 0.55, cy + ry, p[0] + rx, cy + ry * 0.62, p[0] + rx, cy); x.bezierCurveTo(p[0] + rx, cy - ry * 0.75, p[0] + 5, p[1] + ry * 0.12, p[0] + 4, p[1]); x.closePath();
      x.fillStyle = D.rad(x, p[0] - rx * 0.35, cy - ry * 0.35, 0, Math.max(rx, ry) * 1.5, [[0, "rgba(255,196,188,.94)"], [0.5, "rgba(238,122,116,.93)"], [1, "rgba(176,58,64,.96)"]]); x.fill(); x.strokeStyle = "#a8383f"; x.lineWidth = 1.5; x.stroke(); x.clip();
      for (i = 0; i < n; i++){ var u = Math.sqrt((i + 0.5) / 13) * 0.8, g = i * 2.39996 + T0 * 0.5; D.disc(x, p[0] + Math.cos(g) * u * rx, cy + Math.sin(g * 1.0 + 0.4) * u * ry, 4.2, "rgba(255,255,255,.95)"); D.disc(x, p[0] + Math.cos(g) * u * rx, cy + Math.sin(g * 1.0 + 0.4) * u * ry, 3.2, AIR); } x.restore();
      x.fillStyle = "rgba(255,255,255,.55)"; x.beginPath(); x.ellipse(p[0] - rx * 0.42, cy - ry * 0.36, rx * 0.13, ry * 0.2, 0.35, 0, 6.2832); x.fill(); x.fillStyle = "#8d2f38"; D.rr(x, p[0] - 6, p[1] - 3, 12, 6, 2); x.fill(); }
    function scene(ctx, W, m, e, dk, fl){ var I = Y.I, i, zT = CR + HJ, jar = m === "s" ? 1 : 0;
      Q.calque(mem, ctx, W, H, "d", function(x){ Y.socle(x, -0.85, 0.85, -0.85, 0.85, {sol: "carrelage", ep: 0.14, pas: 0.2}); Y.ombre(x, 0, 0, 0.66, 0.24); });
      var pied = [225, 105, 345].map(function(g){ g *= Math.PI / 180; return [Math.cos(g) * (R + 0.05), Math.sin(g) * (R + 0.05)]; });
      function patte(p){ Y.tige(ctx, [p[0] * 1.02, p[1] * 1.02, 0.02], [p[0] * 0.98, p[1] * 0.98, CR - 0.02], 0.045, dk ? "#7c8ca6" : "#8b98aa"); Y.disque(ctx, p[0] * 1.02, p[1] * 1.02, 0.01, 0.06, dk ? "#56657e" : "#59677b"); }
      var dy = d / 0.6 * DY, O = I(0, 0, CR), rx = R * Y.rx, ry = R * Y.ry, ap = I(0, 0, CR - dy), qv = dy * Y.vz, fond = pied.filter(function(p){ return Y.prof(p[0], p[1]) < 0; }), dev = pied.filter(function(p){ return Y.prof(p[0], p[1]) >= 0; }); fond.forEach(patte);
      /* tige et anneau à tirer */
      var A = I(0, 0, CR - dy - 0.01), B = I(0, 0, CR - dy - TG); D.line(ctx, [[A[0], A[1]], [B[0], B[1]]], dk ? "#c2cede" : "#4a586c", 4); G.k = [B[0], B[1] + 9]; G.k0 = I(0, 0, CR - TG)[1] + 9; ctx.beginPath(); ctx.arc(G.k[0], G.k[1], 10, 0, 6.2832); ctx.lineWidth = 8; ctx.strokeStyle = "#7a2c26"; ctx.stroke(); ctx.lineWidth = 4.6; ctx.strokeStyle = "#f2a79c"; ctx.stroke(); if (!demo.on) D.appel(ctx, G.k[0], G.k[1], 15, MB, T0);
      /* membrane vue de dessous */
      if (dy > 0.002){ ctx.beginPath(); ctx.moveTo(O[0] - rx, O[1]); ctx.bezierCurveTo(O[0] - rx * 0.86, O[1] + ry * 0.45 + qv * 0.62, O[0] - rx * 0.55, O[1] + ry * 0.22 + qv, O[0], O[1] + ry * 0.22 + qv); ctx.bezierCurveTo(O[0] + rx * 0.55, O[1] + ry * 0.22 + qv, O[0] + rx * 0.86, O[1] + ry * 0.45 + qv * 0.62, O[0] + rx, O[1]); ctx.ellipse(O[0], O[1], rx, ry, 0, 0, Math.PI); ctx.fillStyle = D.lin(ctx, O[0] - rx, 0, O[0] + rx, 0, [[0, "#a8443b"], [0.35, "#dd7468"], [0.65, MB], [1, "#8a342e"]]); ctx.fill(); }
      /* verre, fond : teinte et bord arrière */
      silh(ctx, 1, CR); ctx.fillStyle = dk ? "rgba(140,185,235,.13)" : "rgba(255,255,255,.46)"; ctx.fill();
      /* membrane vue par-dessus, creusée quand on tire */
      ctx.save(); ctx.beginPath(); ctx.ellipse(O[0], O[1], rx - 1, ry - 1, 0, 0, 6.2832); ctx.fillStyle = MB; ctx.fill(); ctx.clip(); var q = dy * Y.vz; ctx.fillStyle = D.rad(ctx, O[0], O[1] + q * 0.75, 0, rx, [[0, D.mix("#d9796d", "#7c2b27", d / 0.6)], [0.55, D.mix("#d9796d", "#b54b41", d / 0.6)], [1, "#e08c80"]]); ctx.fillRect(O[0] - rx, O[1] - ry, 2 * rx, 2 * ry); [0.35, 0.68].forEach(function(s){ ctx.beginPath(); ctx.ellipse(O[0], O[1] + q * (1 - s) * 0.8, rx * s, ry * s, 0, 0, 6.2832); ctx.strokeStyle = "rgba(255,225,215,.30)"; ctx.lineWidth = 1.3; ctx.stroke(); }); ctx.restore();
      /* contenu */
      if (jar){ for (i = 0; i < 46; i++){ var g = 6.28318 * ((i * 0.8191725) % 1) + T0 * (0.25 + 0.02 * (i % 5)), u = Math.sqrt(((i * 0.6710436) % 1)) * 0.86, z = ((i * 0.5497005 + 0.04 * Math.sin(T0 * 0.9 + i)) % 1 + 1) % 1, zz = D.lerp(-dy * (1 - u) * 0.85 + 0.06, HJ * 0.86, z), rr = (prof(Math.max(0, zz)) - 0.06) * u, pp = I(Math.cos(g) * rr, Math.sin(g) * rr, CR + zz); D.disc(ctx, pp[0], pp[1], 4.6, "rgba(255,255,255,.95)"); D.disc(ctx, pp[0], pp[1], 3.5, AIR); } }
      else { var nz = CR + 0.97, yz = CR + 1.10, f = 0.34 + 0.66 * Math.pow(e.x / 0.6, 1 / 3), nb = Math.round(e.x * 22); Y.trie(ctx, [-0.235, 0.235].map(function(z){ return [z, -z, function(){ tube(ctx, [0, 0, yz], [z, -z, nz], 8); ballon(ctx, z, -z, nz, f, nb); }]; })); tube(ctx, [0, 0, zT + 0.32], [0, 0, yz], 11);
        if (Math.abs(fl) > 0.02) for (i = 0; i < 4; i++){ var w = ((T0 * 0.9 + i / 4) % 1), cc = D.lerp(zT + 0.34, yz, fl > 0 ? w : 1 - w), pa = I(0, 0, cc); D.disc(ctx, pa[0], pa[1], 3.3, AIR); } }
      /* anneau du support */
      ctx.beginPath(); ctx.ellipse(O[0], O[1], rx + 3, ry + 3, 0, 0, Math.PI); ctx.lineWidth = 9; ctx.strokeStyle = dk ? "#56657e" : "#66758a"; ctx.stroke(); ctx.lineWidth = 3; ctx.strokeStyle = dk ? "#8fa0ba" : "#b9c5d4"; ctx.stroke();
      /* verre, devant : parois, reflets, bouchon */
      silh(ctx, 0, CR); ctx.strokeStyle = dk ? "rgba(190,215,245,.85)" : "#7d9cbd"; ctx.lineWidth = 2.2; ctx.stroke(); ctx.beginPath(); ctx.ellipse(O[0], O[1], rx, ry, 0, 0, Math.PI); ctx.lineWidth = 3.4; ctx.stroke(); ctx.strokeStyle = "rgba(255,255,255,.85)"; ctx.lineCap = "round"; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(O[0] - rx * 0.80, O[1] - 0.14 * Y.vz); ctx.lineTo(O[0] - rx * 0.80, O[1] - 0.62 * HJ * Y.vz); ctx.quadraticCurveTo(O[0] - rx * 0.76, O[1] - 0.78 * HJ * Y.vz, O[0] - rx * 0.58, O[1] - 0.86 * HJ * Y.vz); ctx.stroke(); ctx.globalAlpha = 0.5; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(O[0] + rx * 0.86, O[1] - 0.2 * Y.vz); ctx.lineTo(O[0] + rx * 0.86, O[1] - 0.6 * HJ * Y.vz); ctx.stroke(); ctx.globalAlpha = 1;
      Y.cyl(ctx, 0, 0, zT - 0.03, NK + 0.02, 0.11, dk ? "#5d4a3d" : "#7a5a45"); if (!jar) tube(ctx, [0, 0, zT + 0.34], [0, 0, zT + 0.09], 11);
      /* trou dans la paroi */
      if (m === "p"){ var t0 = [O[0] + rx * 0.93, O[1] - 0.50 * Y.vz]; ctx.fillStyle = dk ? "#0c1830" : "#2b3a50"; ctx.beginPath(); ctx.ellipse(t0[0], t0[1], 6, 10, 0, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "#e0452f"; ctx.lineWidth = 3; ctx.stroke(); if (Math.abs(vd) > 0.02){ var s = vd > 0 ? -1 : 1; D.arrow(ctx, t0[0] + (s < 0 ? 42 : 8), t0[1], t0[0] + (s < 0 ? 8 : 42), t0[1], AIR, 4, 12); } G.t = t0; }
      dev.forEach(patte);
      /* sens de l'air dans le tube */
      if (!jar && Math.abs(fl) > 0.02){ var M = I(0, 0, zT + 0.36); if (fl > 0) D.arrow(ctx, M[0] - 21, M[1] + 2, M[0] - 21, M[1] + 34, AIR, 4, 12); else D.arrow(ctx, M[0] - 21, M[1] + 34, M[0] - 21, M[1] + 2, AIR, 4, 12); } }
    /* vrai thorax, dans la carte : v de 0 à 1, co = poumon affaissé */
    function trace(ctx, C, m, s){ ctx.beginPath(); C.forEach(function(q, i){ var a = q.map(function(z){ return m(s * z[0], z[1]); }); if (!i) ctx.moveTo(a[0][0], a[0][1]); else ctx.bezierCurveTo(a[0][0], a[0][1], a[1][0], a[1][1], a[2][0], a[2][1]); }); ctx.closePath(); }
    function thorax(ctx, cx, y0, E, v, co, dk){ function m0(x, y){ return [cx + x * E * (1 + 0.06 * v), y0 + (y < 0.2 ? y : 0.2 + (y - 0.2) * (1 + 0.16 * v)) * E]; } function m(x, y){ var s = x < 0 ? -1 : 1, kk = 1 - 0.42 * co; return y < 0.2 && Math.abs(x) < 0.05 ? m0(x, y) : m0(s * (0.09 + (Math.abs(x) - 0.09) * kk), 0.34 + (y - 0.34) * kk); } var i, pe = dk ? ["#2a3d5b", "#1d2e49"] : ["#f3dccb", "#e6c3ac"];
      ctx.beginPath(); ctx.moveTo(cx - 0.19 * E, y0 - 0.32 * E); ctx.bezierCurveTo(cx - 0.19 * E, y0 - 0.06 * E, cx - 0.44 * E, y0 - 0.06 * E, cx - 0.64 * E, y0 + 0.04 * E); ctx.bezierCurveTo(cx - 0.78 * E, y0 + 0.12 * E, cx - 0.77 * E, y0 + 0.4 * E, cx - 0.74 * E, y0 + 1.5 * E); ctx.lineTo(cx + 0.74 * E, y0 + 1.5 * E); ctx.bezierCurveTo(cx + 0.77 * E, y0 + 0.4 * E, cx + 0.78 * E, y0 + 0.12 * E, cx + 0.64 * E, y0 + 0.04 * E); ctx.bezierCurveTo(cx + 0.44 * E, y0 - 0.06 * E, cx + 0.19 * E, y0 - 0.06 * E, cx + 0.19 * E, y0 - 0.32 * E); ctx.fillStyle = D.lin(ctx, cx - 0.8 * E, 0, cx + 0.8 * E, 0, [[0, pe[1]], [0.3, pe[0]], [0.7, pe[0]], [1, pe[1]]]); ctx.fill();
      var b = m0(0.585, 1.0), h = m0(0, 0.9), yc = h[1] - 0.03 * E + 0.07 * E * v; ctx.beginPath(); ctx.moveTo(cx, y0 - 0.10 * E); ctx.bezierCurveTo(cx - 0.42 * E, y0 - 0.12 * E, cx - 0.60 * E, y0 + 0.35 * E, 2 * cx - b[0], b[1]); ctx.bezierCurveTo(cx - 0.36 * E, yc - 0.02 * E, cx - 0.2 * E, yc, cx, yc); ctx.bezierCurveTo(cx + 0.2 * E, yc, cx + 0.36 * E, yc - 0.02 * E, b[0], b[1]); ctx.bezierCurveTo(cx + 0.60 * E, y0 + 0.35 * E, cx + 0.42 * E, y0 - 0.12 * E, cx, y0 - 0.10 * E); ctx.fillStyle = dk ? "#3c1f2b" : "#8f4046"; ctx.fill();
      [CT0, CT1].forEach(function(C, j){ var s = j ? 1 : -1, a = m(s * 0.36, 0.34); trace(ctx, C, m, s); ctx.fillStyle = D.rad(ctx, a[0], a[1], 0, 0.75 * E, [[0, "#ffc3be"], [0.5, "#f08f90"], [1, "#c05a66"]]); ctx.fill(); ctx.strokeStyle = "#8d323f"; ctx.lineWidth = 1.2; ctx.stroke(); });
      ctx.lineCap = "round"; ARB.N.forEach(function(n, i){ if (i < 2 || n.w < 0.012) return; var p = ARB.N[n.p], A = p.y <= 0.2 ? m0(p.x, p.y) : m(p.x, p.y), B = m(n.x, n.y); ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(B[0], B[1]); ctx.strokeStyle = "#fff0e0"; ctx.lineWidth = Math.max(1, n.w * E); ctx.stroke(); });
      var t = m0(0, 0.21); ctx.strokeStyle = "#b07a66"; ctx.lineWidth = 0.085 * E; ctx.beginPath(); ctx.moveTo(cx, y0 - 0.32 * E); ctx.lineTo(cx, t[1]); ctx.stroke(); ctx.strokeStyle = "#fbe9da"; ctx.lineWidth = 0.055 * E; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(2 * cx - b[0], b[1]); ctx.bezierCurveTo(cx - 0.36 * E, yc - 0.02 * E, cx - 0.2 * E, yc, cx, yc); ctx.bezierCurveTo(cx + 0.2 * E, yc, cx + 0.36 * E, yc - 0.02 * E, b[0], b[1]); ctx.strokeStyle = "#7d2f2a"; ctx.lineWidth = 0.085 * E; ctx.stroke(); ctx.strokeStyle = "#dd7468"; ctx.lineWidth = 0.05 * E; ctx.stroke(); if (co > 0.5){ ctx.beginPath(); ctx.arc(cx + 0.60 * E, y0 + 0.52 * E, 4, 0, 6.2832); ctx.fillStyle = "#2b3a50"; ctx.fill(); ctx.strokeStyle = "#e0452f"; ctx.lineWidth = 2.4; ctx.stroke(); } }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), m = mode.value, e = etat(d, m), fl = m === "b" ? vd : 0, dd = m === "s" ? 1 : 2, rt = 1 + d;
      Q.fond(ctx, c.W, c.H); if (on) Q.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3)); else if (m === "s") Q.head(ctx, W, d < 0.005 ? "Air enfermé : 101,3 kPa" : [["Volume × " + D.nz(rt, 2) + " : "], ["pression ÷ " + D.nz(rt, 2), "#1a5fa8"]], ["pression × volume reste constant (loi de Boyle)", "pression × volume = constante"]); else if (m === "p") Q.head(ctx, W, [["Percée : "], ["rien ne se gonfle", "#c8372d"]], ["l'air passe par le trou, la pression est la même partout", "la pression est la même partout"]); else Q.head(ctx, W, d < 0.005 ? "Tire la membrane vers le bas" : [["Ballons : "], [D.fx(e.x, 2) + " L d'air", AIR]], d < 0.005 ? "" : ["la pression de la cloche a baissé de " + D.fx(P0 - e.p, 2) + " kPa", "pression : −" + D.fx(P0 - e.p, 2) + " kPa"]);
      var SS = Math.min(W / 3.1, 103), vue = {a: orb.a, e: D.clamp(orb.e + E0, -0.5, -0.24)}; Y = Q.cadre(SS, W * 0.5, 360, dk, vue, [[-0.9, -0.9, -0.2], [0.9, -0.9, -0.2], [0.9, 0.9, -0.2], [-0.9, 0.9, -0.2], [0, 0, 2.34]], W, 74, 418);
      Q.scene(ctx, function(){ scene(ctx, W, m, e, dk, fl); });
      var I = Y.I, ta = I(0, 0, CR + HJ + 0.34), tc = I(0, 0, CR + HJ * 0.80), xg = mob ? 66 : Math.max(76, W / 2 - 172), xd = W - xg; Q.tag(ctx, xg, 110, [["dans la cloche", null, 13.5], [D.fx(e.p, dd) + " kPa", "#1a5fa8", 16]], tc[0] - prof(HJ * 0.80) * Y.rx + 4, tc[1], W); Q.tag(ctx, xd, 110, [["dehors", null, 13.5], [m === "s" ? "101,3 kPa" : "101,30 kPa", "#0f7a5c", 16]], m === "s" ? null : ta[0] + 9, ta[1] + 8, W);
      var Oa = I(0, 0, CR), qa = d / 0.6 * DY * Y.vz; Q.tag(ctx, mob ? W - 54 : W / 2 + 178, mob ? 400 : Oa[1] + 46, [["membrane", "#a33a30", 14.5]], Oa[0] + R * Y.rx * 0.62, Oa[1] + R * Y.ry * 0.62 + qa * 0.55, W); if (!SFA.studio) orb.conseil(ctx, 92, 404, T0);
      /* carte : le thorax et la courbe */
      var x0 = 14, y0 = 424, w0 = W - 28, h0 = H - y0 - 12, xt = x0 + (mob ? 70 : 96), L = xt + (mob ? 110 : 138); Q.carte(ctx, x0, y0, w0, h0); ctx.save(); D.rr(ctx, x0, y0, w0, h0, 14); ctx.clip(); D.raw(ctx, function(){ thorax(ctx, xt, y0 + 48, mob ? 82 : 96, m === "p" ? d / 0.6 : m === "s" ? d / 0.6 : e.x / 0.6, m === "p" ? 1 : 0, dk); }); ctx.restore(); D.T(ctx, "ton thorax", x0 + 12, y0 + 16, {s: 14, w: 800, a: "left", halo: true});
      var s = m === "s", A = D.plot(ctx, {L: L, R: W - 30, T: y0 + 46, B: H - 52, x0: 0, x1: 0.6, y0: s ? 60 : 101, y1: s ? 105 : 101.34, xt: [[0, "0"], [0.2, "0,2"], [0.4, "0,4"], [0.6, "0,6"]], yt: s ? [[60, "60"], [80, "80"], [100, "100"]] : [[101, "101,0"], [101.1, "101,1"], [101.2, "101,2"], [101.3, "101,3"]]}); D.T(ctx, mob ? "pression (kPa)" : "pression dans la cloche (kPa)", A.R + 4, y0 + 17, {s: 13.5, w: 700, c: D.MUT, a: "right"}); D.T(ctx, "volume gagné (L)", A.R + 4, H - 27, {s: 13.5, w: 700, c: D.MUT, a: "right"});
      D.line(ctx, [[A.L, A.Y(P0)], [A.R, A.Y(P0)]], "#0f7a5c", 1.8, [5, 4]); var K = [], i; for (i = 0; i <= 40; i++) K.push([A.X(0.6 * i / 40), A.Y(etat(0.6 * i / 40, m).p)]); D.line(ctx, K, D.BLUE, 2.8); var px = A.X(d), py = A.Y(e.p); if (py - A.Y(P0) > 16) D.arrow(ctx, px, A.Y(P0), px, py - 9, "#c8372d", 2.4, 8); D.dot(ctx, px, py, D.BLUE, 6.5); D.T(ctx, "air du dehors", A.R - 10, A.Y(P0) - 11, {s: 13, w: 800, c: "#0f7a5c", a: "right"});
      V.end();
      ro.set(0, D.fx(e.p, dd) + " kPa"); ro.set(1, "101,3 kPa"); ro.set(2, m === "b" ? D.fx(e.x, 2) + " L" : m === "p" ? "0 L" : "pas de ballon");
      nt(m === "s" ? "Air enfermé : P × V = constante. Volume × " + D.nz(rt, 2) + ", donc pression " + D.fx(P0, 1) + " / " + D.nz(rt, 2) + D.sg(P0 / rt, 1) + D.fx(P0 / rt, 1) + " kPa. Dans un vrai thorax, cette baisse de pression fait entrer l'air." : m === "p" ? "Cloche percée : l'air entre aussi autour des ballons, la pression est la même partout et ils ne se gonflent plus. Pour un vrai poumon, c'est le pneumothorax." : d < 0.005 ? "Membrane au repos : la pression est la même dedans et dehors, l'air ne bouge pas." : "La pression dans la cloche est plus basse de " + D.fx(P0 - e.p, 2) + " kPa que dehors : les ballons contiennent " + D.fx(e.x, 2) + " L d'air entré par le tube."); }
    k.draw(render); k.loop(function(){ var dt = tick(), a = d; T0 += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else { if (auto){ auto += dt / 4; dv.set(Math.round(0.3 * (1 - Math.cos(6.28318 * auto)) * 100) / 100); d = 0.3 * (1 - Math.cos(6.28318 * auto)); } else d = dv.value; } var z = (d - a) / Math.max(0.001, dt); vd = Math.abs(z) > 3 ? 0 : z; render(); }).play(); drive(0);
  }
});
})();
/* </v8 b3-c05-thorax-modele> */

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
      D.T(ctx, "battements par minute", x0, g.y - 22, {s: 13, w: 600, c: D.MUT, a: "left", halo: true}); if (!on) D.appel(ctx, GX(K.fc), g.y, 11, RG, T0); D.dot(ctx, GX(K.fc), g.y, RG, 9); var xz = GX(0.65 * K.m); D.T(ctx, "70", GX(70), g.y + 23, {s: 13, w: 700, c: D.MUT}); D.T(ctx, "max " + K.m, Math.min(GX(K.m), g.R - 18), g.y + 23, {s: 13, w: 700, c: D.INK}); D.T(ctx, mob ? "endurance" : "zone d'endurance", xz, g.y + 23, {s: 13, w: 800, c: VT});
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
/* <v8 b3-3d-coeur> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « labo épuré » : un cœur de modèle anatomique, ouvert par l'avant, qu'on tourne au doigt ; cavités, valves et sang suivent le même cycle que les courbes */
var H = 620, INK = "#13233a", RG = "#c8372d", BU = "#2b62b8", OT = "#a85a00";
SFA.sim({
  id:"b3-3d-coeur", ch:"c05", tag:"3D · cycle cardiaque",
  titre:"Un battement de cœur en 3D, synchronisé avec les pressions et le volume",
  resume:"Un cœur ouvert qui bat et que tu fais tourner : valves, sang, volume et pression du ventricule gauche au même instant.",
  but:"Glisse sur le cœur pour le tourner. Glisse sur les courbes pour avancer ou reculer dans le battement. Change la fréquence cardiaque : le temps de remplissage raccourcit, et le débit augmente de moins en moins.",
  aRetenir:"Un battement a 3 temps : les oreillettes se contractent et finissent de remplir les ventricules ; les ventricules se contractent (systole) et éjectent le sang dans l'aorte et l'artère pulmonaire ; puis tout le cœur se relâche et se remplit (diastole). Les valves imposent un sens unique au sang. Débit cardiaque = fréquence × volume éjecté à chaque battement (≈ 5 L/min au repos). Modèle simplifié du cœur gauche.",
  piege:"Le cœur gauche ne contient pas un sang « plus propre » : il reçoit des poumons un sang riche en dioxygène, et le cœur droit reçoit des organes un sang pauvre en dioxygène (dessiné en bleu, mais il est rouge sombre). Quand la fréquence monte beaucoup, c'est le temps de remplissage qui raccourcit le plus : doubler la fréquence ne double pas le débit.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 24, T0 = 0, G = {}, yaw = -0.42, pit = 0.16, drag = null, last = null, cy = 0, joue = true, vu = false;
    var fc = k.slider("Fréquence cardiaque", 45, 190, 5, 75, "bpm", stop), spd = k.slider("Vitesse du film", 0.1, 1, 0.05, 0.35, "×", stop), rot = k.toggle("Rotation automatique", false);
    k.button("Lecture / pause", function(){ var j = joue && !demo.on; stop(); joue = !j; }, true); k.button("Phase suivante", function(){ stop(); var m = model(), x = (cy % 1) * m.T, i = 0, q; for (q = 0; q < 5; q++) if (x >= m.st[q] - 1e-6) i = q; cy = Math.floor(cy) + (i === 4 ? 1 : 0) + (m.st[(i + 1) % 5] + [0.5 * m.ta, 0.5 * (m.te - m.ta), 0.5 * (m.tc - m.te), 0.4 * (m.tE - m.tc), 0.4 * m.Td][(i + 1) % 5]) / m.T; joue = false; });
    var demo = D.demo(k, function(){ fc.set(75); yaw = -0.42; pit = 0.16; joue = true; drive(0); }), ro = k.readouts(["Phase", "Volume éjecté", "Débit cardiaque", "Contraction / relâchement"]), nt = D.note(k);
    function stop(){ demo.stop(); } function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.u(t, L[i - 1][0], L[i][0])); return r; }
    function drive(t){ cy = va(t, [[0, 0], [3.2, 2.5], [7, 3.125], [7.5, 3.125], [10.9, 3.497], [13.4, 3.499], [15.6, 6], [24.4, 17]]); }
    var NP = ["oreillettes en contraction", "contraction, valves fermées", "éjection", "relâchement, valves fermées", "remplissage"], TI = [[0, "Combien de sang ton cœur pompe-t-il ?"], [3.2, "Il se relâche et se remplit", "les valves d'entrée sont ouvertes"], [7.3, "Il se contracte et se vide", "les valves de sortie s'ouvrent vers les artères"], [11, [["72 mL", RG], [" à chaque battement"]], ["127 mL avant, 55 mL après, dans le ventricule gauche", "127 mL avant, 55 mL après"]], [15.6, "75 battements par minute", "72 mL × 75 = 5 400 mL"], [19, [["Il pompe "], ["5,4 litres", RG], [" par minute"]], "à peu près tout le sang de ton corps"]];
    /* ---- modèle : durées, volumes, pressions (cœur gauche, valeurs d'exemple) ---- */
    function model(){ var T = 60 / fc.value, sc = Math.sqrt(T / 0.8), ta = Math.min(0.1 * sc, T * 0.14), ts = Math.min(0.3 * sc, T * 0.42), te = ta + 0.12 * ts, tc = ta + 0.7 * ts, tE = ta + ts, Td = T - tE, ESV = 55, g = function(x){ return 1 - Math.exp(-x / 0.14); }, EP = ESV + (130 - 20 - ESV) * g(Td), EDV = EP + 20 * Math.min(1, ta / 0.1), e0 = Math.exp(-(T - tc + te) / 0.6), P0 = 65 + 20.3 * e0 / (1 - e0); return {T:T, ta:ta, ts:ts, te:te, tc:tc, tE:tE, Td:Td, ESV:ESV, EDVpre:EP, EDV:EDV, SV:EDV - ESV, P0:P0, Pc:P0 + 20.3, st:[0, ta, te, tc, tE], g:g}; }
    function at(m, x){ var ph, V, Pv, Pao, a = 0; if (x < m.ta){ ph = 0; a = x / m.ta; V = m.EDVpre + (m.EDV - m.EDVpre) * (1 - Math.cos(Math.PI * a)) / 2; Pv = 6 + 4 * Math.sin(Math.PI * a); } else if (x < m.te){ ph = 1; V = m.EDV; var r = (x - m.ta) / (m.te - m.ta); Pv = 10 + (m.P0 - 10) * r * r; } else if (x < m.tc){ ph = 2; var u = (x - m.te) / (m.tc - m.te); V = m.EDV - m.SV * (1 - Math.cos(Math.PI * u)) / 2; Pv = m.P0 + 45 * Math.sin(Math.PI * u * 0.85); } else if (x < m.tE){ ph = 3; V = m.ESV; Pv = 8 + (m.Pc - 8) * Math.exp(-(x - m.tc) / 0.019); } else { ph = 4; var z = x - m.tE; V = m.ESV + (m.EDVpre - m.ESV) * m.g(z) / m.g(m.Td); Pv = 6 + 3 * (z / m.Td); }
      if (ph === 2) Pao = Pv; else Pao = 65 + (m.Pc - 65) * Math.exp(-(x >= m.tc ? x - m.tc : x + m.T - m.tc) / 0.6); return {ph:ph, V:V, Pv:Pv, Pao:Pao, a:a}; }
    function ecg(m, x){ function b(c0, w, h){ return h * Math.exp(-Math.pow((x - c0) / w, 2)); } return b(m.ta * 0.45, m.ta * 0.25, 0.15) + b(m.ta + 0.012, 0.008, -0.12) + b(m.ta + 0.03, 0.012, 1) + b(m.ta + 0.046, 0.01, -0.22) + b(m.ta + 0.595 * m.ts, m.ts * 0.14, 0.3); }
    /* ---- gestes : tourner le cœur, parcourir le battement ---- */
    if (c.cv) c.cv.style.touchAction = "pan-y";
    c.pointer(function(type, q){ var p = V.pt(q), A = G.A, gr = A && p.y > 424; if (type === "move"){ c.cv.style.cursor = gr ? "ew-resize" : p.y > 84 ? "grab" : "default"; return; } if (type === "down"){ drag = gr ? "t" : p.y > 84 ? "r" : null; last = p; }
      if (drag === "t" && (type === "down" || type === "drag")){ stop(); joue = false; cy = Math.floor(cy) + D.clamp((p.x - A.L) / (A.R - A.L), 0, 0.999); } if (drag === "r" && type === "drag"){ yaw = D.clamp(yaw + (p.x - last.x) * 0.009, -0.95, 0.95); pit = D.clamp(pit + (p.y - last.y) * 0.006, -0.35, 0.6); last = p; vu = true; c.cv.style.cursor = "grabbing"; } if (type === "up") drag = null; });
    /* ---- forme du cœur (repère de coupe : x vers la droite, y vers le bas) ; dv = descente du plancher des valves, f = remplissage des ventricules ---- */
    function forme(f, qa){ var dv = 13 * (1 - f), g = {dv:dv, f:f};
      g.M = function(x, y, cx, K){ var w = D.clamp((y + 10) / 44, 0, 1); return [cx == null ? x : cx + (x - cx) * (1 - K * (1 - f) * w), y > -4 ? y + dv * (1 - D.clamp((y + 4) / 130, 0, 1)) : y + dv * D.clamp((y + 62) / 58, 0, 1)]; };
      g.A = function(x, y, cx){ return y > -8 ? [x, y + dv] : [cx + (x - cx) * (1 - qa), -46 + (y + 46) * (1 - qa) + dv * D.clamp((y + 84) / 76, 0, 1)]; }; return g; }
    function trace(x, P, fn){ x.beginPath(); P.forEach(function(s, i){ var q = [], j; for (j = 0; j < s.length; j += 2){ var z = fn(s[j], s[j + 1]); q.push(z[0], z[1]); } if (!i) x.moveTo(q[0], q[1]); else if (q.length === 2) x.lineTo(q[0], q[1]); else x.bezierCurveTo(q[0], q[1], q[2], q[3], q[4], q[5]); }); x.closePath(); }
    var OUT = [[-97, -8], [-108, 44, -68, 106, -12, 134], [10, 147, 30, 157, 46, 148], [98, 128, 119, 54, 103, -8], [92, -22, 62, -28, 34, -28], [-4, -32], [-46, -36], [-72, -28, -92, -24, -97, -8]], CVG = [[4, -20], [4, 4], [8, 50, 18, 92, 42, 121], [64, 104, 86, 52, 82, -4], [38, -4], [30, 3], [30, -20]], CVD = [[-84, -4], [-91, 40, -60, 92, -9, 115], [-7, 106, -10, 70, -14, 30], [-16, 10, -13, -12, -12, -32], [-38, -32], [-40, -4], [-46, -4]],
      COD = [[-84, -4], [-106, -20, -106, -76, -72, -86], [-46, -90, -38, -60, -41, -34], [-42, -20, -46, -12, -46, -4]], COG = [[38, -4], [30, -30, 34, -68, 62, -78], [96, -82, 108, -46, 97, -24], [92, -12, 84, -8, 82, -4]];
    var VX = {rpa:{w:19, c:0, p:[[-10, -94], [-44, -102], [-116, -100]]}, vcs:{w:24, c:0, p:[[-80, -168], [-79, -120], [-74, -74]]}, vci:{w:21, c:0, p:[[-120, 76], [-119, 36], [-113, 0], [-90, -24]]}, vp1:{w:15, c:1, p:[[146, -70], [118, -66], [88, -56]]}, vp2:{w:15, c:1, p:[[146, -36], [118, -36], [90, -38]]}, b1:{w:10, c:1, p:[[22, -138], [18, -176]]}, b2:{w:9, c:1, p:[[42, -146], [42, -178]]}, b3:{w:9, c:1, p:[[62, -146], [67, -174]]}, ao:{w:27, c:1, p:[[17, -16], [15, -58], [12, -100], [29, -134], [62, -145], [96, -130], [108, -100]], m:1}, tp:{w:26, c:0, p:[[-25, -28], [-23, -60], [-8, -90], [26, -103], [84, -101]], m:1}};
    function liss(P, n){ var L = [], i, j; n = n || 9; for (i = 0; i < P.length - 1; i++){ var a = P[Math.max(0, i - 1)], b = P[i], d = P[i + 1], e = P[Math.min(P.length - 1, i + 2)]; for (j = 0; j < n; j++) L.push(cr(a, b, d, e, j / n)); } L.push(P[P.length - 1]); return L; }
    function cr(a, b, d, e, u){ var u2 = u * u, u3 = u2 * u; return [0, 1].map(function(q){ return 0.5 * (2 * b[q] + (d[q] - a[q]) * u + (2 * a[q] - 5 * b[q] + 4 * d[q] - e[q]) * u2 + (3 * b[q] - a[q] - 3 * d[q] + e[q]) * u3); }); }
    function ligne(x, L, col, w, cap){ x.strokeStyle = col; x.lineWidth = w; x.lineJoin = "round"; x.lineCap = cap || "butt"; x.beginPath(); L.forEach(function(q, i){ x[i ? "lineTo" : "moveTo"](q[0], q[1]); }); x.stroke(); }
    /* dos du cœur : tranches empilées, de l'arrière vers la coupe */
    function dos(x, g, vs, z, n){ var u = z / 74, ks = Math.sqrt(Math.max(0, 1 - u * u)), co = function(h){ return D.shade(h, (n ? -0.28 : 0) - 0.40 * u + 0.06); }, mu = co("#bf5a4e"), i, kk; x.save(); x.translate(4, 62); x.scale(ks, ks); x.translate(-4, -62); trace(x, OUT, function(a, b){ return g.M(a, b, 4, 0.07); }); x.fillStyle = mu; x.fill(); x.restore();
      if (z < 44){ kk = Math.sqrt(1 - z * z / 1936); [[COD, -70, "#c9766a"], [COG, 68, "#c9766a"]].forEach(function(o){ x.save(); x.translate(o[1], -46); x.scale(kk, kk); x.translate(-o[1], 46); trace(x, o[0], function(a, b){ return g.A(a, b, o[1]); }); x.fillStyle = x.strokeStyle = co(o[2]); x.lineWidth = 13; x.lineJoin = "round"; x.fill(); x.stroke(); x.restore(); }); }
      for (i in vs){ var v = VX[i], r = v.w / 2 + 3.5; if (z < r) ligne(x, vs[i], co(v.c ? "#c9473d" : "#4a78c4"), 2 * Math.sqrt(r * r - z * z)); } }
    function vaisseau(x, L, w, rouge, n){ ligne(x, L, n ? (rouge ? "#8f322c" : "#2d4f8a") : rouge ? "#b23a31" : "#3a63ab", w + 7); ligne(x, L, n ? (rouge ? "#d07a72" : "#6d90cf") : rouge ? "#f3a79f" : "#a3c0ee", w); x.save(); x.globalAlpha *= 0.5; x.translate(-w * 0.18, -w * 0.10); ligne(x, L, "#ffffff", w * 0.16); x.restore(); }
    function cavite(x, P, fn, rouge, n, cx, cy0, r){ trace(x, P, fn); x.save(); x.fillStyle = D.rad(x, cx, cy0, r * 0.1, r, rouge ? (n ? [[0, "#a9473f"], [1, "#d07a72"]] : [[0, "#e0786e"], [1, "#f3a79f"]]) : (n ? [[0, "#4068ad"], [1, "#6d90cf"]] : [[0, "#7ba0de"], [1, "#a3c0ee"]])); x.fill(); x.clip(); trace(x, P, fn); x.strokeStyle = rouge ? "rgba(110,20,16,.38)" : "rgba(16,42,100,.36)"; x.lineWidth = 7; x.stroke(); x.restore(); trace(x, P, fn); x.strokeStyle = rouge ? "#8f2a24" : "#264c8f"; x.lineWidth = 1.3; x.stroke(); }
    function valveE(x, x1, x2, y, o, pa, pb){ var m = (x1 + x2) / 2, a = [D.lerp(m - 0.5, x1 + 6, o), y + D.lerp(10, 27, o)], b = [D.lerp(m + 0.5, x2 - 6, o), y + D.lerp(10, 27, o)]; x.strokeStyle = "rgba(255,246,226,.85)"; x.lineWidth = 0.9; [[a, pa], [b, pb]].forEach(function(z){ [-3, 3].forEach(function(d){ x.beginPath(); x.moveTo(z[0][0], z[0][1]); x.lineTo(z[1][0] + d, z[1][1]); x.stroke(); }); }); [["#7d4a2a", 5.4], ["#fff3d6", 3.4]].forEach(function(s){ x.strokeStyle = s[0]; x.lineWidth = s[1]; x.lineCap = "round"; x.beginPath(); x.moveTo(x1, y); x.quadraticCurveTo(D.lerp(x1 + (m - x1) * 0.55, x1 + 2, o), y + D.lerp(3, 14, o), a[0], a[1]); x.moveTo(x2, y); x.quadraticCurveTo(D.lerp(x2 + (m - x2) * 0.55, x2 - 2, o), y + D.lerp(3, 14, o), b[0], b[1]); x.stroke(); }); }
    function valveS(x, x1, x2, y, o){ var m = (x1 + x2) / 2, w = x2 - x1, yt = y - D.lerp(4, 17, o); [["#7d4a2a", 5], ["#fff3d6", 3]].forEach(function(s){ x.strokeStyle = s[0]; x.lineWidth = s[1]; x.lineCap = "round"; x.beginPath(); x.moveTo(x1, y); x.quadraticCurveTo(D.lerp(x1 + w * 0.26, x1 + 1, o), y + D.lerp(9, -8, o), D.lerp(m - 0.6, x1 + 3.5, o), yt); x.moveTo(x2, y); x.quadraticCurveTo(D.lerp(x2 - w * 0.26, x2 - 1, o), y + D.lerp(9, -8, o), D.lerp(m + 0.6, x2 - 3.5, o), yt); x.stroke(); }); }
    /* globules : ils attendent dans l'oreillette, passent la valve au remplissage, sortent à l'éjection */
    var CHG = [[146, -66], [68, -48], [60, 4], [47, 70], [18, -14], [13, -92], [60, -145], [109, -98]], CHD = [[-80, -166], [-70, -48], [-65, 4], [-40, 64], [-25, -26], [-21, -66], [26, -103], [86, -101]], AMP = [4, 16, 8, 17, 6, 7, 7, 6];
    function globules(x, g, m, t, N, side, col){ var n = Math.floor((t - m.tE) / m.T), Tf = m.Td + m.ta, q, j, i, L = (side ? CHG : CHD); for (q = n - 1; q <= n + 2; q++) for (j = 0; j < N; j++){ var h = (j + 0.5) / N, t0 = m.tE + q * m.T, tv = t0 + Tf * (0.04 + 0.86 * Math.pow(h, 1.4)), ts = t0 + Tf + (m.te - m.ta) + (m.tc - m.te) * (0.06 + 0.80 * h), s, dt = Math.min(0.15, Tf * 0.3); if (t < tv) s = 1 - Math.max(0, (tv - t) - 0.06 * m.T) / (1.05 * m.T); else if (t < ts) s = 1 + 2 * D.ease((t - tv) / dt); else if (t < ts + 0.12) s = 3 + 2 * D.ease((t - ts) / 0.12); else s = 5 + (t - ts - 0.12) / (0.42 * m.T) * 2; if (s <= 0 || s >= 7) continue; i = Math.min(6, Math.floor(s)); var P = (!side && j % 2) ? [[-120, 74]].concat(L.slice(1)) : side && j % 2 ? [[146, -36]].concat(L.slice(1)) : L, p = cr(P[Math.max(0, i - 1)], P[i], P[i + 1], P[Math.min(7, i + 2)], s - i); if (!side && j % 2 && s < 1) p = cr([-121, 110], [-120, 74], [-112, -4], [-70, -48], s < 0.6 ? s / 0.6 : 1), p = s < 0.6 ? p : [D.lerp(-112, -70, (s - 0.6) / 0.4), D.lerp(-4, -48, (s - 0.6) / 0.4)]; var am = D.lerp(AMP[i], AMP[i + 1], s - i), a = (j * 2.4 + q * 1.3), w = T0 * 0.5 + j; p = [p[0] + Math.cos(a) * am * Math.sqrt(((j * 7) % N + 0.5) / N) + Math.sin(w) * 0.8, p[1] + Math.sin(a) * am * Math.sqrt(((j * 7) % N + 0.5) / N) + Math.cos(w) * 0.8]; if (p[1] > -32 && s > 1.6 && s < 4.4) p = g.M(p[0], p[1], side ? 46 : -42, side ? 0.40 : 0.32);
        x.globalAlpha = Math.min(1, s * 6, (7 - s) * 4); x.beginPath(); x.ellipse(p[0], p[1], 4.6, 3.5, a, 0, 6.2832); x.fillStyle = col; x.fill(); x.beginPath(); x.ellipse(p[0], p[1], 2, 1.3, a, 0, 6.2832); x.fillStyle = "rgba(255,255,255,.38)"; x.fill(); } x.globalAlpha = 1; }
    function coeur(x, X0, Y0, f, m, xx, v, n){ var fi = D.clamp((v.V - 55) / 71.8, 0, 1.04), qa = v.ph === 0 ? 0.20 * Math.sin(Math.PI * v.a) : v.ph >= 1 && v.ph <= 3 ? -0.05 : -0.02, g = forme(fi, qa), vs = {}, i, z, ct = Math.cos(yaw), st = Math.sin(yaw), cp = Math.cos(pit), sp = Math.sin(pit), N = 26; for (i in VX) vs[i] = liss(VX[i].p.map(function(q){ return VX[i].m && q[1] > -62 ? g.M(q[0], q[1]) : i === "vci" || i === "vcs" || i === "vp1" || i === "vp2" ? q : q; }));
      function plan(zz){ x.setTransform(G.base); x.transform(ct * f, -(-st) * sp * f * 1, 0, cp * f, X0 + zz * st * f, Y0 - zz * ct * sp * f); } G.pt = function(a, b){ var q = g.M(a, b); return [X0 + q[0] * ct * f, Y0 + q[0] * st * sp * f + q[1] * cp * f]; };
      x.save(); G.base = x.getTransform(); x.save(); x.filter = "blur(7px)"; x.fillStyle = n ? "rgba(0,0,0,.5)" : "rgba(30,45,70,.20)"; x.beginPath(); x.ellipse(X0 + 20 * ct * f, 406, 78 * f, 9, 0, 0, 6.2832); x.fill(); x.restore();
      for (i = N; i >= 1; i--){ z = 73 * i / N; plan(z); dos(x, g, vs, z, n); } plan(0);
      /* coupe */
      vaisseau(x, vs.rpa, VX.rpa.w, 0, n); ["vcs", "vci"].forEach(function(q){ vaisseau(x, vs[q], VX[q].w, 0, n); }); ["vp1", "vp2", "b1", "b2", "b3"].forEach(function(q){ vaisseau(x, vs[q], VX[q].w, 1, n); });
      trace(x, OUT, function(a, b){ return g.M(a, b, 4, 0.07); }); x.fillStyle = D.lin(x, -90, -20, 90, 140, n ? [[0, "#a85a4e"], [1, "#7c3a33"]] : [[0, "#dd9183"], [0.5, "#cf7566"], [1, "#b95a4d"]]); x.fill(); x.save(); x.clip(); x.strokeStyle = n ? "rgba(255,210,200,.14)" : "rgba(255,235,228,.38)"; x.lineWidth = 1.1; for (i = 0; i < 9; i++){ x.save(); x.translate(4, 62); x.scale(1 - i * 0.05, 1 - i * 0.05); x.translate(-4, -62); trace(x, OUT, function(a, b){ return g.M(a, b, 4, 0.07); }); x.stroke(); x.restore(); } x.restore(); trace(x, OUT, function(a, b){ return g.M(a, b, 4, 0.07); }); x.strokeStyle = n ? "#4f211d" : "#8a3a32"; x.lineWidth = 2; x.stroke();
      [[COD, -70], [COG, 68]].forEach(function(o){ trace(x, o[0], function(a, b){ return g.A(a, b, o[1]); }); x.strokeStyle = n ? "#5f2a25" : "#9c463c"; x.lineWidth = 13; x.lineJoin = "round"; x.stroke(); x.strokeStyle = n ? "#a85a4e" : "#dc8f82"; x.lineWidth = 10.5; x.stroke(); });
      cavite(x, CVD, function(a, b){ return g.M(a, b, -42, 0.32); }, 0, n, -45, 40, 80); cavite(x, CVG, function(a, b){ return g.M(a, b, 46, 0.40); }, 1, n, 46, 44, 82); cavite(x, COD, function(a, b){ return g.A(a, b, -70); }, 0, n, -70, -46, 44); cavite(x, COG, function(a, b){ return g.A(a, b, 68); }, 1, n, 68, -46, 44);
      /* ouvertures entre cavités et vaisseaux */
      var yv = -4 + g.dv, ya = g.M(0, -20)[1], yp = g.M(0, -32)[1], lr = n ? "#c56f67" : "#f0a097", lb = n ? "#6688c8" : "#9bbaec"; x.fillStyle = lb; x.fillRect(-83, yv - 3, 36.4, 6); x.fillStyle = lr; x.fillRect(38.8, yv - 3, 42.4, 6); [["vcs", lb], ["vci", lb], ["vp1", lr], ["vp2", lr]].forEach(function(q){ var L = vs[q[0]]; ligne(x, L.slice(-7), q[1], VX[q[0]].w - 2); });
      vaisseau(x, vs.ao, VX.ao.w, 1, n); ligne(x, vs.b1.slice(0, 5), lr, 8); ligne(x, vs.b2.slice(0, 5), lr, 7); ligne(x, vs.b3.slice(0, 5), lr, 7); x.fillStyle = lr; x.fillRect(4.8, ya - 2, 24.4, 8);
      var T = m.T, oe = xx < m.ta - 0.012 ? 1 : xx < m.ta + 0.012 ? 1 - D.ease((xx - m.ta + 0.012) / 0.024) : xx < m.tE ? 0 : D.ease((xx - m.tE) / 0.045), os = xx < m.te ? 0 : xx < m.tc ? D.ease((xx - m.te) / 0.03) : 1 - D.ease((xx - m.tc) / 0.022);
      valveE(x, 38, 82, yv, oe, g.M(24, 74, 46, 0.4), g.M(69, 74, 46, 0.4)); valveS(x, 4.5, 29.5, ya, os); globules(x, g, m, cy * T, 11, 1, "#a81c16");
      valveE(x, -84, -46, yv, oe, g.M(-66, 62, -42, 0.32), g.M(-20, 66, -42, 0.32)); vaisseau(x, vs.tp, VX.tp.w, 0, n); x.fillStyle = lb; x.fillRect(-37.4, yp - 2, 24.8, 8); valveS(x, -37.5, -12.5, yp, os); globules(x, g, m, cy * T, 11, 0, "#234f9f"); x.restore(); return {oe:oe, os:os}; }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), m = model(), xx = (((cy % 1) + 1) % 1) * m.T, v = at(m, xx), ph = v.ph, deb = m.SV * fc.value / 1000, i;
      D.head(ctx, W, on ? h[1] : joue ? [[D.fx(m.SV, 0) + " mL", RG], [" × " + D.fx(fc.value, 0) + " ≈ "], [D.fx(deb, 1) + " L/min", RG]] : [["Les oreillettes se contractent", "Les valves se ferment", "Le sang est éjecté", "Les ventricules se relâchent", "Le cœur se remplit"][ph]], on ? h[2] || "" : joue ? ["volume éjecté à chaque battement × battements par minute", "volume éjecté × battements par minute"] : ["elles finissent de remplir les ventricules", ["les ventricules se contractent, toutes les valves sont fermées", "toutes les valves sont fermées"], "les valves de sortie sont ouvertes", "toutes les valves sont fermées", "les valves d'entrée sont ouvertes"][ph], null, on ? D.u(t, h[0], h[0] + 0.3) : 1);
      var f = mob ? 0.90 : 0.92, X0 = W / 2 - 6, Y0 = 92 + 178 * f * 1.0 + 2; D.raw(ctx, function(){ ctx.save(); ctx.beginPath(); ctx.rect(0, 84, W, 334); ctx.clip(); coeur(ctx, X0, Y0, f, m, xx, v, dk); ctx.restore(); });
      /* noms, reliés aux cavités */
      var P = G.pt, s = mob ? 13 : 14.5, nom = function(L, x, y, a, q, col, vol){ var w = 0; L.forEach(function(z){ w = Math.max(w, D.tw(ctx, z, s, 800)); }); var ex = a === "left" ? x + w / 2 : x - w / 2, up = q[1] < y, ym = y + (L.length - 1) * (s + 2) / 2, cote = Math.abs(q[1] - ym) < 46 && (a === "left" ? q[0] - x - w : x - w - q[0]) > 8; D.line(ctx, [cote ? [a === "left" ? x + w + 5 : x - w - 5, ym] : [ex, y + (up ? -10 : (L.length - 1) * (s + 2) + 10)], q], dk ? "#c4d2e8" : "#31435c", 1.3); D.raw(ctx, function(){ D.disc(ctx, q[0], q[1], 3, dk ? "#ffffff" : "#13233a"); }); L.forEach(function(z, i){ D.T(ctx, z, x, y + i * (s + 2), {s:s, w:800, c:col || INK, a:a, halo:dk ? "#0e1a2c" : "#eef1f5", hw:4}); }); if (vol) D.T(ctx, vol, x, y + L.length * (s + 2) + 3, {s:s + 4, w:900, c:INK, a:a, halo:dk ? "#0e1a2c" : "#eef1f5", hw:4}); };
      nom(["oreillette", "droite"], 14, 104, "left", P(-82, -56), BU); nom(["ventricule", "droit"], 14, 362, "left", P(-46, 58), BU); nom(["oreillette", "gauche"], W - 14, 104, "right", P(84, -58), RG); nom(["ventricule", "gauche"], W - 14, 344, "right", P(60, 62), RG, D.fx(v.V, 0) + " mL");
      if (!mob){ var pa = P(99, -128); D.T(ctx, "aorte", pa[0] + 20, pa[1] - 8, {s:s, w:800, c:RG, a:"left", halo:dk ? "#0e1a2c" : "#eef1f5", hw:4}); nom(["artère", "pulmonaire"], 14, 172, "left", P(-106, -100), BU); nom(["veines caves"], 14, 300, "left", P(-120, 50), BU); nom(["veines", "pulmonaires"], W - 14, 236, "right", P(130, -36), RG); } if (!SFA.studio && !vu) D.T(ctx, "glisse pour tourner", W / 2 + 4, 411, {s:12.5, w:700, c:D.MUT, halo:true});
      /* courbes : électrocardiogramme, pression, volume */
      var y0 = 422; D.card(ctx, 10, y0, W - 20, H - y0 - 10, 12); var L = mob ? 84 : 98, R = W - 26, X = function(z){ return L + z / m.T * (R - L); }; G.A = {L:L, R:R};
      var B = [[0, m.ta, "#f4d58a"], [m.ta, m.tE, "#f2b3aa"], [m.tE, m.T, "#b9d2f3"]], yb = H - 34; D.raw(ctx, function(){ B.forEach(function(b){ ctx.globalAlpha = dk ? 0.20 : 0.34; ctx.fillStyle = b[2]; ctx.fillRect(X(b[0]), y0 + 8, X(b[1]) - X(b[0]), yb - y0 - 8); }); ctx.globalAlpha = 1; });
      var RW = [{y:y0 + 12, h:24, n:["tracé", "électrique"], f:function(z){ return ecg(m, z); }, a:-0.3, b:1.1, c:"#5f6b7a"}, {y:y0 + 46, h:52, n:["pression", "(mmHg)"], f:function(z){ return at(m, z).Pv; }, a:0, b:135, c:OT}, {y:y0 + 108, h:42, n:["volume", "(mL)"], f:function(z){ return at(m, z).V; }, a:40, b:135, c:INK}]; function cb(r, fn, col, w, da){ var Q = [], i, z; for (i = 0; i <= 200; i++){ z = m.T * i / 200; Q.push([X(z), r.y + r.h - (fn(Math.min(z, m.T - 1e-6)) - r.a) / (r.b - r.a) * r.h]); } D.line(ctx, Q, col, w, da); }
      RW.forEach(function(r, i){ D.T(ctx, r.n[0], 20, r.y + r.h / 2 - 7, {s:12.5, w:800, c:r.c, a:"left"}); D.T(ctx, r.n[1], 20, r.y + r.h / 2 + 7, {s:12.3, w:700, c:i ? D.MUT : r.c, a:"left"}); if (i === 1) cb(r, function(z){ return at(m, z).Pao; }, "#8a94a3", 2, [5, 3]); cb(r, r.f, r.c, i ? 2.8 : 1.8); });
      [[X(m.ta / 2 + m.tE / 2), mob ? "contraction" : "contraction"], [X(m.tE / 2 + m.T / 2), "relâchement"]].forEach(function(z){ D.fit(ctx, [z[1]], z[0], yb + 12, 110, {s:13, w:800, c:INK}); });
      D.line(ctx, [[X(xx), y0 + 8], [X(xx), yb]], INK, 1.6); D.dot(ctx, X(xx), RW[2].y + RW[2].h - (v.V - 40) / 95 * RW[2].h, INK, 5); D.dot(ctx, X(xx), RW[1].y + RW[1].h - v.Pv / 135 * RW[1].h, OT, 5); D.T(ctx, "aorte", R - 3, RW[1].y + RW[1].h * (1 - (m.P0 + 8) / 135) - 8, {s:12.5, w:800, c:D.MUT, a:"right"}); V.end();
      ro.set(0, NP[ph]); ro.set(1, on && t < 11 ? "?" : D.fx(m.SV, 0) + " mL"); ro.set(2, on && t < 19 ? "?" : D.fx(deb, 1) + " L/min"); ro.set(3, D.fx(m.ta + m.ts, 2) + " s / " + D.fx(m.Td, 2) + " s");
      var MS = ["Les oreillettes se contractent et finissent de remplir les ventricules (20 mL de plus au repos). Les valves d'entrée des ventricules sont ouvertes, celles des artères fermées.", "Les ventricules commencent à se contracter : toutes les valves sont fermées, la pression monte sans que le volume change.", "La pression du ventricule dépasse celle de l'aorte : la valve de l'aorte s'ouvre et le sang est éjecté.", "La valve de l'aorte se referme : le ventricule se relâche, toutes les valves sont fermées, la pression s'effondre.", "Le cœur est relâché : les valves d'entrée s'ouvrent, le sang des oreillettes remplit les ventricules."], wn = fc.value > 150;
      nt(wn ? "Fréquence très élevée : le relâchement ne dure plus que " + D.fx(m.Td, 2) + " s, le remplissage est incomplet et le volume éjecté baisse." : on || joue ? "Le sang ne circule que dans un sens : les valves d'entrée s'ouvrent quand le cœur se relâche, les valves de sortie quand il se contracte. (Valeurs d'exemple, adulte au repos à 75 battements par minute.)" : MS[ph], wn ? "warn" : ""); }
    k.draw(render); k.loop(function(){ var dt = Math.min(tick(), 0.4); T0 += dt; if (rot.value && drag !== "r") yaw = 0.8 * Math.sin(T0 * 0.5); else if (demo.on && !vu && drag !== "r") yaw = -0.42 + 0.14 * Math.sin(T0 * 0.5); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else if (joue) cy += dt * spd.value / (60 / fc.value); render(); }).play(); drive(0);
  }
});
})();
/* </v8 b3-3d-coeur> */
/*B3D-ADD-END:b3-3d-coeur*/
