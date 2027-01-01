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
function actY(t){ return t<=35 ? Math.pow(2,(t-35)/10) : Math.max(0,1-Math.pow((t-35)/20,2)); }

/* ===== 1 · Bilan de la respiration ===== */
/* <v8 b3-c06-bilan> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : l'équation de la respiration se complète ; les masses passent des deux colonnes de gauche aux deux colonnes de droite, à travers la cellule, et l'énergie sort en rouge */
var M = D.M, H = 620, TF = 25, MG = 180.16, MO = 6 * 31.998, MC = 6 * 44.01, MW = 6 * 18.015, EK = 2803, GM = 250;
SFA.sim({
  id:"b3-c06-bilan", ch:"c06", tag:"Classique · tombe souvent",
  titre:"Le bilan de la respiration cellulaire",
  resume:"90 g de glucose et 96 g de dioxygène donnent 132 g de CO₂, 54 g d'eau et 1 400 kJ d'énergie.",
  but:"Glisse le haut des colonnes de gauche pour changer les masses de glucose et de dioxygène disponibles. Regarde ce qui est produit, ce qui reste, et comment l'énergie se partage entre ATP et chaleur.",
  aRetenir:"Respiration cellulaire : glucose + dioxygène → dioxyde de carbone + eau, avec libération d'énergie. Les masses se conservent : 180 g de glucose + 192 g de O₂ donnent 264 g de CO₂ + 108 g d'eau. L'énergie libérée (environ 15,6 kJ par gramme de glucose) est en partie stockée sous forme d'ATP (environ un tiers), le reste est de la chaleur.",
  piege:"L'énergie n'est pas « une matière » qui s'ajoute dans le bilan des masses. Le glucose ne devient pas de l'énergie : l'énergie est libérée quand il réagit avec le dioxygène. Et sans O₂, le glucose n'est pas entièrement dégradé (fermentation). (Valeurs arrondies.)",
  build:function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), T0 = 0, tire = null, G = {}, jeu = 1;
    var gl = k.slider("Glucose disponible", 0, 180, 1, 90, "g", stop), ox = k.slider("Dioxygène disponible", 0, 250, 1, 96, "g", stop);
    k.button("Lancer la réaction", function(){ stop(); jeu = 0; }, true);
    var demo = D.demo(k, function(){ gl.set(90); ox.set(96); jeu = 1; }), ro = k.readouts(["Énergie libérée", "dont ATP (≈ 32 %)", "CO₂ produit", "Eau produite", "Ce qui manque"]), nt = D.note(k);
    function stop(){ demo.stop(); jeu = 1; }
    var TI = [[0, "Que devient le sucre que tu manges ?", ""],
      [3.2, [["Le glucose "], ["entre dans tes cellules", "OR"]], ["avec le dioxygène que tu respires", "avec le dioxygène respiré"]],
      [6.8, [["Il en sort "], ["du CO_{2}", "VE"], [" et de l'eau"]], ""],
      [11, [["186 g avant, "], ["186 g après", "RO"]], ["rien ne se perd : 90 + 96 = 132 + 54", "90 + 96 = 132 + 54"]],
      [15, [["Et de l'énergie : "], ["1 400 kJ", "RO"]], ["un tiers pour faire marcher tes cellules (ATP), le reste en chaleur", "un tiers en ATP, le reste en chaleur"]],
      [19.4, [["Il repart en "], ["CO_{2}", "VE"], [" et en eau"]], ["tu les rejettes, et l'énergie reste pour tes muscles et ta chaleur", "et son énergie te fait bouger"]]];
    c.pointer(function(type, q){ var p = V.pt(q), z = null; (G.h || []).forEach(function(g){ if (Math.abs(p.x - g.x) < g.w / 2 + 8 && p.y > g.y - 24 && p.y < G.b + 8) z = g; }); if (type === "move"){ c.cv.style.cursor = z ? "ns-resize" : "default"; return; } if (type === "down" && z){ tire = z.s; stop(); }
      if (tire && (type === "down" || type === "drag")){ var m = Math.round((G.b - p.y) / G.e); tire.set(D.clamp(m, 0, tire === gl ? 180 : 250)); render(); } if (type === "up") tire = null; });
    /* molécules au trait : hexagone, deux, trois boules alignées, trois boules coudées */
    function mol(ctx, n, x, y, r, al){ ctx.save(); ctx.globalAlpha *= al; if (n === 0){ D.raw(ctx, function(){ ctx.beginPath(); for (var i = 0; i < 6; i++) ctx[i ? "lineTo" : "moveTo"](x + Math.cos(i * Math.PI / 3) * r * 2.1, y + Math.sin(i * Math.PI / 3) * r * 2.1); ctx.closePath(); ctx.fillStyle = M.pale(ctx, "OR", 0.65).slice(1); ctx.fill(); ctx.strokeStyle = M.col(ctx, "OR"); ctx.lineWidth = 2; ctx.lineJoin = "round"; ctx.stroke(); }); }
      else if (n === 1) [-1, 1].forEach(function(s){ M.cercle(ctx, x + s * r * 0.85, y, r, "BL", 1.8, M.pale(ctx, "BL", 0.65)); });
      else if (n === 2){ [-1, 1].forEach(function(s){ M.cercle(ctx, x + s * r * 1.5, y, r, "VE", 1.8, M.pale(ctx, "VE", 0.65)); }); M.cercle(ctx, x, y, r, "VE", 1.8, "VE"); }
      else { [-1, 1].forEach(function(s){ M.cercle(ctx, x + s * r * 1.1, y + r * 0.9, r * 0.62, "EN", 1.5, true); }); M.cercle(ctx, x, y, r, "EN", 1.8, M.pale(ctx, "EN", 0.75)); } ctx.restore(); }
    function cellule(ctx, x, y, a, b, act){ var i; M.zone(ctx, function(g){ g.ellipse(x, y, a, b, 0, 0, 6.2832); }, "OR", 0.09); D.raw(ctx, function(){ ctx.strokeStyle = M.col(ctx, "EN"); ctx.lineWidth = 2.2; ctx.beginPath(); ctx.ellipse(x, y, a, b, 0, 0, 6.2832); ctx.stroke(); ctx.lineWidth = 0.9; ctx.beginPath(); ctx.ellipse(x, y, a - 4.5, b - 4.5, 0, 0, 6.2832); ctx.stroke(); });
      M.cercle(ctx, x - a * 0.28, y - b * 0.34, b * 0.30, "EN", 1.5, M.pale(ctx, "EN", 0.86)); M.cercle(ctx, x - a * 0.28, y - b * 0.34, b * 0.09, "EN", 1, "EN");
      [[0.40, -0.26, 0.35], [-0.12, 0.42, -0.12]].forEach(function(m, j){ D.raw(ctx, function(){ ctx.save(); ctx.translate(x + m[0] * a, y + m[1] * b); ctx.rotate(m[2]); var rx = a * 0.33, ry = b * 0.21, w = Math.sin(T0 * 5 + j * 2) * 0.03 * act; ctx.scale(1 + w, 1 + w); ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, 0, 6.2832); ctx.fillStyle = M.pale(ctx, "RO", 0.86 - 0.14 * act).slice(1); ctx.fill(); ctx.strokeStyle = M.col(ctx, "RO"); ctx.lineWidth = 1.7; ctx.stroke(); ctx.lineWidth = 1.2; ctx.beginPath(); for (i = -2; i <= 2; i++){ var hh = ry * Math.sqrt(1 - i * i / 8.5), s = i % 2 ? 1 : -1; ctx.moveTo(i * rx * 0.34, s * hh); ctx.lineTo(i * rx * 0.34, -s * hh * 0.25); } ctx.stroke(); ctx.restore(); }); }); }
    function bez(p, u){ var v = 1 - u; return [v * v * p[0] + 2 * v * u * p[2] + u * u * p[4], v * v * p[1] + 2 * v * u * p[3] + u * u * p[5]]; }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), i;
      var xi = Math.min(gl.value / MG, ox.value / MO), s = on ? (t < 6.8 ? 0.30 * t / 6.8 : t < 19.4 ? D.lerp(0.30, 1, D.ease(D.u(t, 6.8, 10.9))) : D.ease(D.u(t, 19.5, 23.2))) : D.ease(jeu), ug = xi * MG, uo = xi * MO, co = xi * MC, ho = xi * MW, E = xi * EK, atp = 0.32 * E, rg = gl.value / MG, rx = ox.value / MO, tie = xi > 0 && Math.abs(rg - rx) <= 0.006 * Math.max(rg, rx);
      var vF = on ? D.u(t, 6.8, 7.3) : 1, vM = on ? t >= 11 : jeu >= 1, vE = on ? D.ease(D.u(t, 15, 16.2)) : D.ease(D.u(jeu, 0.9, 1)), vI = on ? D.u(t, 3.2, 3.7) : 1;
      M.page(ctx, c.W, c.H);
      if (on) M.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3)); else if (jeu < 1) M.head(ctx, W, "La réaction avance", ["le glucose et le dioxygène se transforment dans la cellule", "dans la cellule"]); else if (!xi) M.head(ctx, W, "Pas de respiration", ["il faut du glucose et du dioxygène", "il faut du glucose et du O_{2}"]); else M.head(ctx, W, tie ? "Tout est consommé" : rg < rx ? [["Il manque du "], ["glucose", "OR"]] : [["Il manque du "], ["dioxygène", "BL"]], tie ? [D.fx(ug, 0) + " g de glucose demandent " + D.fx(uo, 0) + " g de dioxygène", D.fx(ug, 0) + " g de glucose pour " + D.fx(uo, 0) + " g de O_{2}"] : rg < rx ? ["il reste " + D.fx(ox.value - uo, 0) + " g de dioxygène inutilisé", "il reste " + D.fx(ox.value - uo, 0) + " g de O_{2}"] : ["il reste " + D.fx(gl.value - ug, 0) + " g de glucose que la cellule ne peut pas respirer", "il reste " + D.fx(gl.value - ug, 0) + " g de glucose"]);
      /* équation, et la masse de chaque terme dessous */
      var P = [["C_{6}H_{12}O_{6}", "OR"], ["+", "EN"], ["6 O_{2}", "BL"], ["→", "EN"], ["6 CO_{2}", "VE"], ["+", "EN"], ["6 H_{2}O", "EN"]], es = mob ? 21 : 29, ga = mob ? 6 : 10, w, L; do { es -= 0.5; w = P.map(function(p){ return p[0] === "→" ? es * 1.25 : M.w(ctx, p[0], es); }); L = w.reduce(function(a, b){ return a + b; }, 0) + ga * 6; } while (L > W - 32); var x = (W - L) / 2, ye = 106, X = []; P.forEach(function(p, j){ X.push(x + w[j] / 2); if (j === 3) M.fl(ctx, x, ye, x + w[j], ye, "EN", 2, 9); else if (j > 3 && vF < 1){ if (j === 5) M.T(ctx, "?", x + w[j] / 2, ye, {s: es * 1.1, c: "GR", a: "center"}); } else { ctx.save(); if (j > 3) ctx.globalAlpha *= vF; M.T(ctx, p[0], x, ye, {s: es, c: p[1]}); ctx.restore(); } x += w[j] + ga; });
      var ms = mob ? 17 : 20, ym = ye + (mob ? 30 : 36), vals = [[0, ug, "OR", vI > 0.5], [2, uo, "BL", vI > 0.5], [4, co, "VE", vM], [6, ho, "EN", vM]]; vals.forEach(function(v){ if (v[0] > 3 && vF < 1) return; M.T(ctx, v[3] ? D.fx(v[1], 0) + " g" : "?", X[v[0]], ym, {s: ms, c: v[2], a: "center"}); }); M.T(ctx, "+", X[1], ym, {s: ms, a: "center"}); if (vF >= 1) M.T(ctx, "+", X[5], ym, {s: ms, a: "center"});
      if (vM && xi){ ctx.save(); if (on) ctx.globalAlpha *= D.u(t, 11, 11.5); [[0, 2], [4, 6]].forEach(function(g){ var a = X[g[0]] - w[g[0]] / 2 + 2, b = X[g[1]] + w[g[1]] / 2 - 2, m = (a + b) / 2; M.line(ctx, [[a, ym + 13], [a, ym + 18], [b, ym + 18], [b, ym + 13]], "RO", 1.3); M.line(ctx, [[m, ym + 18], [m, ym + 23]], "RO", 1.3); M.T(ctx, D.fx(ug + uo, 0) + " g", m, ym + 35, {s: ms, c: "RO", a: "center"}); }); ctx.restore(); }
      /* colonnes de masse, même échelle */
      var bw = mob ? 34 : 54, gp = mob ? 9 : 14, mg = mob ? 23 : Math.max(22, W / 2 - 236), yb = 440, e = 150 / GM, bx = [mg + bw / 2, mg + bw * 1.5 + gp, W - mg - bw * 1.5 - gp, W - mg - bw / 2], cx = W / 2, cy = 296, ca = mob ? 55 : 80, cb = mob ? 62 : 70, yT = function(m){ return yb - m * e; };
      G.b = yb; G.e = e; G.h = [{x: bx[0], y: yT(gl.value), w: bw, s: gl}, {x: bx[1], y: yT(ox.value), w: bw, s: ox}];
      var col = [["OR", gl.value, ug, gl.value - ug * s], ["BL", ox.value, uo, ox.value - uo * s], ["VE", 0, co, co * s], ["EN", 0, ho, ho * s]], noms = ["glucose", mob ? "O_{2}" : "dioxygène", "CO_{2}", "eau"];
      M.line(ctx, [[mg - 6, yb], [bx[1] + bw / 2 + 6, yb]], "EN", 1.6); M.line(ctx, [[bx[2] - bw / 2 - 6, yb], [W - mg + 6, yb]], "EN", 1.6);
      col.forEach(function(q, j){ var x0 = bx[j] - bw / 2, top = yT(q[3]); if (q[3] > 0.3){ M.zone(ctx, function(g){ g.rect(x0, top, bw, yb - top); }, q[0], q[0] === "EN" ? 0.16 : 0.30); M.line(ctx, [[x0, yb], [x0, top], [x0 + bw, top], [x0 + bw, yb]], q[0], 1.8); }
        if (j < 2){ var y1 = yT(q[1]); if (q[1] - q[3] > 1) M.line(ctx, [[x0, top], [x0, y1], [x0 + bw, y1], [x0 + bw, top]], q[0], 1.2, [4, 4]); var rl = q[3] > 1 && q[1] - q[3] > 1 && s >= 1 && (q[3] * e > 36 || top - 34 > y1 + 12); if (rl) M.T(ctx, "reste", bx[j], q[3] * e > 36 ? top + (yb - top) / 2 - 8 : top - 24, {s: 13.5, c: q[0], a: "center"}); if (rl) M.T(ctx, D.fx(q[3], 0) + " g", bx[j], q[3] * e > 36 ? top + (yb - top) / 2 + 9 : top - 9, {s: 14, c: q[0], a: "center"});
          M.T(ctx, D.fx(q[1], 0) + " g", bx[j], y1 - 21, {s: 16.5, c: q[0], a: "center", st: "b"}); M.poi(ctx, bx[j], y1, q[0], 7, on ? null : T0); }
        else if (vF >= 1 || !on) M.T(ctx, vM ? D.fx(q[3], 0) + " g" : "?", bx[j], top - 14, {s: 16.5, c: q[0], a: "center", st: "b"});
        M.T(ctx, j > 1 && vF < 1 ? "?" : noms[j], bx[j], yb + 16, {s: 15, c: q[0], a: "center"}); });
      /* cellule, trajets et molécules : pour 1 glucose, 6 O₂ entrent, 6 CO₂ et 6 H₂O sortent */
      var act = xi > 0 ? 1 : 0, pa = [[bx[0], Math.min(yT(gl.value) - 36, 330), bx[0] + 2, 196, cx - ca * 0.66, cy - cb * 0.76], [bx[1], Math.min(yT(ox.value) - 38, 340), bx[1] + 2, Math.min(236, yT(ox.value) - 66), cx - ca * 0.98, cy - cb * 0.2], [cx + ca * 0.98, cy - cb * 0.2, bx[2] - 2, Math.min(236, yT(co) - 66), bx[2], Math.min(yT(co) - 34, 340)], [cx + ca * 0.66, cy - cb * 0.76, bx[3] - 2, 196, bx[3], Math.min(yT(ho) - 34, 330)]];
      pa.forEach(function(p, j){ if (!act || (j > 1 && vF < 1)) return; var Q = [], u; for (u = 0; u <= 1.001; u += 0.05) Q.push(bez(p, Math.min(1, u))); M.line(ctx, Q, M.pale(ctx, ["OR", "BL", "VE", "EN"][j], 0.55), 1.4); var a = Q[18], b = Q[20]; M.fl(ctx, a[0], a[1], b[0], b[1], M.pale(ctx, ["OR", "BL", "VE", "EN"][j], 0.3), 1.4, 9); });
      cellule(ctx, cx, cy, ca, cb, act * (s > 0 && s < 1 ? 1 : 0.5)); M.T(ctx, "cellule", cx, cy - cb - 13, {s: 15, a: "center"});
      if (act && s < 1) pa.forEach(function(p, j){ if (j > 1 && (vF < 1)) return; var n = j ? 2 : 1, r = mob ? 4.4 : 5.6; if (!j && T0 % 4.4 > 2.2) return; for (i = 0; i < n; i++){ var u = (T0 / 2.2 + i / n + (j > 1 ? 0.25 : 0)) % 1, z = bez(p, u), al = Math.min(1, Math.min(u, 1 - u) * 9); mol(ctx, j, z[0], z[1], r, al); } });
      /* énergie : flèche, puis barre partagée */
      var xe = mg - 4, we = W - 2 * xe, ybar = 498, ef = we * E / EK * vE, ea = ef * 0.32; if (act && (on ? t >= 15 : true)){ var y0 = cy + cb + 6, y1 = ybar - 28; M.fl(ctx, cx, y0, cx, y1, "RO", 3.2, 13); D.raw(ctx, function(){ ctx.strokeStyle = M.col(ctx, "RO"); ctx.lineWidth = 2; ctx.lineCap = "round"; [-1, 1].forEach(function(z){ ctx.beginPath(); for (i = 0; i <= 20; i++){ var v = i / 20; ctx[i ? "lineTo" : "moveTo"](cx + z * (17 + 3.4 * Math.sin(v * 11 - T0 * 6)), D.lerp(y0 + 12, y1 - 12, v)); } ctx.stroke(); }); }); }
      var vu = on ? t >= 16.2 : jeu >= 1; M.T(ctx, mob ? "énergie" : "énergie libérée", xe, ybar - 14, {s: 16, c: "RO"}); M.T(ctx, vu ? D.fx(E, 0) + " kJ" : "?", W - xe, ybar - 14, {s: 18, c: "RO", st: "b", a: "right"});
      M.zone(ctx, function(g){ g.rect(xe, ybar, we, 20); }, "GR", 0.10); if (ef > 0.5){ M.zone(ctx, function(g){ g.rect(xe, ybar, ea, 20); }, "RO", 0.85); M.zone(ctx, function(g){ g.rect(xe + ea, ybar, ef - ea, 20); }, "RO", 0.28); M.line(ctx, [[xe, ybar], [xe + ef, ybar], [xe + ef, ybar + 20], [xe, ybar + 20], [xe, ybar]], "RO", 1.4); }
      M.T(ctx, "ATP : " + (vu ? D.fx(atp, 0) + " kJ" : "?"), xe, ybar + 36, {s: 15.5, c: "RO"}); M.T(ctx, "chaleur : " + (vu ? D.fx(E - atp, 0) + " kJ" : "?"), W - xe, ybar + 36, {s: 15.5, c: "RO", a: "right"});
      M.leg(ctx, W, 586, mob ? [["glucose : le sucre", "OR"], ["O_{2} : dioxygène", "BL"], ["CO_{2} : dioxyde de carbone", "VE"]] : [["glucose : le sucre", "OR"], ["O_{2} : dioxygène", "BL"], ["CO_{2} : dioxyde de carbone", "VE"]], mob ? 14.5 : 15.5);
      V.end();
      ro.set(0, vu ? D.fx(E, 0) + " kJ" : "?"); ro.set(1, vu ? D.fx(atp, 0) + " kJ" : "?"); ro.set(2, vM ? D.fx(co, 0) + " g" : "?"); ro.set(3, vM ? D.fx(ho, 0) + " g" : "?"); ro.set(4, !vM ? "?" : !xi ? (rg ? "dioxygène" : rx ? "glucose" : "les deux") : tie ? "rien" : rg < rx ? "glucose" : "dioxygène");
      nt(!xi ? "Il faut du glucose et du dioxygène pour que la respiration ait lieu." : !vM ? "Dans chaque cellule, le glucose réagit avec le dioxygène apporté par le sang." : tie ? "Proportions exactes : pour 180 g de glucose, il faut 192 g de O₂. Ici, tout le glucose et tout le dioxygène sont consommés." : rg > rx ? "Il manque du dioxygène : il reste " + D.fx(gl.value - ug, 0) + " g de glucose qui ne peut pas être entièrement dégradé par respiration (la cellule passerait à la fermentation)." : "Tout le glucose est consommé, il reste " + D.fx(ox.value - uo, 0) + " g de O₂ : c'est le glucose qui limite la réaction."); }
    k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; } else if (jeu < 1) jeu = Math.min(1, jeu + dt / 4); render(); }).play();
  }
});
})();
/* </v8 b3-c06-bilan> */

/* ===== 2 · Levures ===== */
/* <v8 b3-c06-levures> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : trois flacons identiques dans trois bains (glace, tiède, brûlant) ; les ballons ont leur vrai volume, les courbes se tracent dans la carte */
var Q = D.Q, H = 620, TF = 28, UC = 15.5, CB = "#1f6fc4", CM = "#d2700f", CH = "#c8372d";   /* UC : centimètres par unité de la maquette */
function actL(t){ return t <= 35 ? Math.pow(2, (t - 35) / 10) : Math.max(0, 1 - Math.pow((t - 35) / 20, 2)); }
/* sucre consommé (g) : vitesse 0,25 g/min à 35 °C, qui baisse quand il reste peu de sucre ; volume de CO₂ à la température du bain */
function serie(T, s0){ var v = 0.25 * actL(T), s = s0, out = [], dt = 0.05, Vm = 22.41 * (T + 273.15) / 273.15, i, m, r; for (i = 0; i <= 2400; i++){ if (i % 20 === 0) out.push([(s0 - s) / 180.16 * 2 * Vm, s, v * s / (1 + s) / 180.16 * 2 * Vm * 1000]); r = v * s / (1 + s) * dt / 2; m = Math.max(0, s - r); s = Math.max(0, s - v * m / (1 + m) * dt); } return out; }
function lit(L, t){ var j = Math.min(119, Math.floor(t)), f = t - j; return [0, 1, 2].map(function(n){ return L[j][n] + (L[j + 1][n] - L[j][n]) * f; }); }
SFA.sim({
  id:"b3-c06-levures", ch:"c06", tag:"Expérience virtuelle",
  titre:"Levures dans un flacon : le ballon qui se gonfle",
  resume:"Même sucre, mêmes levures, trois bains : en une heure, 1,4 L de CO₂ à 35 °C, 0,4 L à 5 °C et rien à 60 °C.",
  but:"Glisse le point le long des courbes pour faire avancer le temps. Règle le sucre et la température du bain du milieu, et compare avec la glace (5 °C) et le bain brûlant (60 °C). Glisse la maquette pour la tourner.",
  aRetenir:"Les levures libèrent de l'énergie en dégradant le sucre et rejettent du CO₂ qui gonfle le ballon. Sans dioxygène (flacon fermé), c'est une fermentation : glucose → alcool + CO₂ + peu d'énergie. La vitesse dépend de la température (optimum vers 35 °C), et la quantité totale de CO₂ dépend du sucre disponible.",
  piege:"Le ballon ne se gonfle pas plus vite à 60 °C : la chaleur tue les levures. Une température plus basse ralentit la production sans la supprimer. Et sans sucre, il n'y a presque pas de CO₂ : les levures n'ont plus de « carburant ». (Modèle simplifié, valeurs d'exemple ; CO₂ dissous négligé.)",
  build:function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), T0 = 0, mem = {}, orb = Q.orbite(c), G = {}, drag = false, tc = 60, cle = "", LL = [];
    var su = k.slider("Sucre au départ", 0, 10, 0.5, 5, "g", stop), tp = k.slider("Température du bain du milieu", 0, 70, 1, 35, "°C", stop), tm = k.slider("Temps écoulé", 0, 120, 1, 60, "min", stop);
    var demo = D.demo(k, function(){ su.set(5); tp.set(35); orb.remet(); drive(0); }), ro = k.readouts(["CO₂ produit (milieu)", "Sucre restant", "Vitesse de production", "Levures"]), nt = D.note(k);
    function stop(){ demo.stop(); tc = +tm.value; }
    function drive(t){ tc = t < 6.4 ? 4 * t / 6.4 : D.lerp(4, 60, D.ease(D.u(t, 6.4, 12.3))); tm.set(Math.round(tc)); }
    var TI = [[0, "Quel ballon va gonfler ?", ""],
      [3.2, "Même sucre, mêmes levures", ["seule la température du bain change", "seul le bain change"]],
      [6.5, "Une heure passe", ""],
      [12.5, [["À 35 °C : "], ["1,4 L de CO₂", CM]], ["les levures consomment le sucre et rejettent ce gaz", "gaz rejeté par les levures"]],
      [16.5, [["À 5 °C : "], ["0,4 L seulement", CB]], ["le froid ralentit les levures", "le froid les ralentit"]],
      [20, [["À 60 °C : "], ["rien", CH]], ["la chaleur a tué les levures", "la chaleur les a tuées"]],
      [23.3, [["Celui du "], ["bain tiède, à 35 °C", CM]], ["comme la pâte à pain, qui lève grâce à ce gaz", "la pâte à pain lève grâce à ce gaz"]]];
    c.pointer(function(type, q){ var p = V.pt(q), A = G.A, h = A && p.x > A.L - 14 && p.x < A.R + 16 && p.y > A.T - 14 && p.y < A.B + 24; if (orb.geste(type, p, h || drag || p.y > 424)) return; if (type === "move"){ c.cv.style.cursor = h ? "ew-resize" : p.y < 424 ? "grab" : "default"; return; } if (type === "down" && h) drag = true;
      if (drag && (type === "down" || type === "drag")){ demo.stop(); tm.set(D.clamp(Math.round(A.ix(p.x)), 0, 120)); tc = +tm.value; render(); } if (type === "up") drag = false; });
    var X = [-1.06, 0, 1.06], HF = 0.82, RF = 0.24, ZP = 0.13;   /* flacons : position, hauteur, rayon ; ZP hauteur du bloc chauffant */
    function prof(z){ return z < 0.52 ? RF : z < 0.68 ? RF - (RF - 0.085) * D.ease((z - 0.52) / 0.16) : 0.085; }
    function silh(x, Y, a, c0, z1){ var p = Y.I(a, 0, c0), i, n = 26; x.beginPath(); for (i = 0; i <= n; i++) x[i ? "lineTo" : "moveTo"](p[0] - prof(z1 * i / n) * Y.rx, p[1] - z1 * i / n * Y.vz); x.ellipse(p[0], p[1] - z1 * Y.vz, prof(z1) * Y.rx, prof(z1) * Y.ry, 0, Math.PI, 0); for (i = n; i >= 0; i--) x.lineTo(p[0] + prof(z1 * i / n) * Y.rx, p[1] - z1 * i / n * Y.vz); x.ellipse(p[0], p[1], RF * Y.rx, RF * Y.ry, 0, 0, Math.PI); x.closePath(); }
    /* un poste : bloc, bain, flacon, ballon ; v = volume (L), r = vitesse relative */
    function poste(ctx, Y, j, T, v, r, col, dk){ var a = X[j], I = Y.I, i, zb = ZP + 0.02, f = D.clamp(r / 90, 0, 1);
      Y.ombre(ctx, a, 0, 0.50, 0.2); Y.boite(ctx, a - 0.42, -0.42, 0, 0.84, 0.84, ZP, dk ? ["#46597a", "#2c3d5a", "#22314b"] : ["#eef2f7", "#c3ccd8", "#9eaaba"]);
      Y.poly(ctx, [[a - 0.30, 0.421, 0.03], [a + 0.30, 0.421, 0.03], [a + 0.30, 0.421, 0.10], [a - 0.30, 0.421, 0.10]], D.shade(col, dk ? -0.3 : 0)); Y.poly(ctx, [[a + 0.421, -0.30, 0.03], [a + 0.421, 0.30, 0.03], [a + 0.421, 0.30, 0.10], [a + 0.421, -0.30, 0.10]], D.shade(col, dk ? -0.45 : -0.2));
      var eau = dk ? "#3a78a8" : "#8ccbec", RB = 0.385, HB = 0.34, NV = 0.26;
      Y.verre(ctx, a, 0, ZP, RB, HB, NV, eau, function(x){
        /* flacon */
        silh(x, Y, a, zb, HF); x.fillStyle = dk ? "rgba(190,215,240,.22)" : "rgba(255,255,255,.62)"; x.fill(); x.save(); silh(x, Y, a, zb, HF); x.clip(); var p = I(a, 0, zb), nl = 0.40, q = I(a, 0, zb + nl), rx = RF * Y.rx, ry = RF * Y.ry; x.fillStyle = D.lin(x, p[0] - rx, 0, p[0] + rx, 0, [[0, "#d9b978"], [0.35, "#f4dfae"], [1, "#b8924f"]]); x.fillRect(p[0] - rx, q[1], 2 * rx, p[1] - q[1] + ry); x.beginPath(); x.ellipse(q[0], q[1], rx, ry, 0, 0, 6.2832); x.fillStyle = f > 0.02 ? "#fbf3dc" : "#ecd39b"; x.fill();
        for (i = 0; i < 34; i++){ var g = i * 2.39996, u = Math.sqrt((i * 0.618) % 1) * 0.88, w = (i * 0.7548) % 1, px = p[0] + Math.cos(g) * u * rx, py = D.lerp(p[1] + ry * 0.6, q[1] + ry * 1.05, w); D.disc(x, px, py, 1.5, "rgba(138,90,36,.62)"); }
        if (f > 0.01){ var nb = Math.round(4 + 14 * Math.sqrt(f)); for (i = 0; i < nb; i++){ var w2 = (T0 * (0.35 + 0.25 * ((i * 0.37) % 1)) + i * 0.618) % 1, bx = p[0] + Math.sin(i * 2.4) * rx * 0.78 + Math.sin(T0 * 3 + i) * 1.5; x.beginPath(); x.arc(bx, D.lerp(p[1] + ry * 0.5, q[1] + ry * 0.4, w2), 1.6 + 1.5 * w2, 0, 6.2832); x.fillStyle = "rgba(255,255,255,.55)"; x.fill(); x.strokeStyle = "rgba(255,255,255,.95)"; x.lineWidth = 1; x.stroke(); } for (i = 0; i < 9; i++){ var g2 = i * 2.4; D.disc(x, q[0] + Math.cos(g2) * rx * 0.72 * Math.sqrt((i + 1) / 9), q[1] + Math.sin(g2) * ry * 0.72 * Math.sqrt((i + 1) / 9), 2.6 + Math.sin(T0 * 2 + i) * 0.7, "#ffffff"); } }
        x.restore(); silh(x, Y, a, zb, HF); x.strokeStyle = dk ? "rgba(200,222,246,.8)" : "#7d9cbd"; x.lineWidth = 1.6; x.stroke(); x.strokeStyle = "rgba(255,255,255,.85)"; x.lineWidth = 3; x.lineCap = "round"; x.beginPath(); x.moveTo(p[0] - rx * 0.66, p[1] - 0.10 * Y.vz); x.lineTo(p[0] - rx * 0.66, p[1] - 0.48 * Y.vz); x.stroke();
        /* glace, puis l'eau devant le flacon */
        var W0 = I(a, 0, ZP + NV); x.save(); var b0 = I(a, 0, ZP); x.beginPath(); x.ellipse(W0[0], W0[1], RB * 0.94 * Y.rx, RB * 0.94 * Y.ry, 0, Math.PI, 0, true); x.lineTo(b0[0] + RB * 0.94 * Y.rx, b0[1]); x.ellipse(b0[0], b0[1], RB * 0.94 * Y.rx, RB * 0.94 * Y.ry, 0, 0, Math.PI); x.closePath(); x.fillStyle = D.rgba(eau, 0.42); x.fill(); x.restore();
        if (T < 9) Y.trie(x, [[0.27, 0.12], [-0.05, 0.29], [0.13, 0.25], [-0.26, 0.15], [0.29, -0.08], [-0.28, -0.08]].map(function(z, n){ return [a + z[0], z[1], function(){ Y.boite(x, a + z[0] - 0.045, z[1] - 0.045, ZP + NV - 0.05 + Math.sin(T0 * 1.3 + n) * 0.006, 0.09, 0.09, 0.09, ["#ffffff", "#d3ebfa", "#b4d9f0"]); }]; })); });
      if (T > 48) for (i = 0; i < 6; i++){ var z = (T0 * 0.28 + i / 6) % 1, sd = i % 2 ? 1 : -1, pv = I(a, 0, ZP + NV); D.disc(ctx, pv[0] + sd * (RB * 0.8 * Y.rx) + Math.sin(T0 + i * 2) * 3, pv[1] - z * 0.55 * Y.S, 4 + 8 * z, (dk ? "rgba(190,210,235," : "rgba(255,255,255,") + (0.55 * Math.sin(Math.PI * z)) + ")"); }
      /* ballon : sphère du volume réel, couchée quand elle est vide */
      var rr = Math.pow(3 * v * 1000 / (4 * Math.PI), 1 / 3) / UC, vide = D.clamp(1 - rr / 0.17, 0, 1), R = Math.max(rr, 0.075) * Y.rx, N = I(a, 0, zb + HF), L = R * (1 + 0.5 * vide), ha = R * 1.02 + L + 3; ctx.save(); ctx.translate(N[0], N[1]); ctx.rotate(0.95 * vide); ctx.beginPath(); ctx.moveTo(-5.5, 2); ctx.bezierCurveTo(-6.5, -6, -R, -ha * 0.24, -R, -ha * 0.53); ctx.bezierCurveTo(-R, -ha * 0.86, -R * 0.56, -ha, 0, -ha); ctx.bezierCurveTo(R * 0.56, -ha, R, -ha * 0.86, R, -ha * 0.53); ctx.bezierCurveTo(R, -ha * 0.24, 6.5, -6, 5.5, 2); ctx.closePath();
      ctx.fillStyle = D.rad(ctx, -R * 0.35, -ha * 0.68, 0, R * 1.75, [[0, D.shade(col, 0.62)], [0.45, D.shade(col, 0.16)], [1, D.shade(col, -0.24)]]); ctx.fill(); ctx.strokeStyle = D.shade(col, -0.34); ctx.lineWidth = 1.5; ctx.stroke(); if (R > 15){ ctx.fillStyle = "rgba(255,255,255,.55)"; ctx.beginPath(); ctx.ellipse(-R * 0.45, -ha * 0.76, R * 0.13, R * 0.22, 0.6, 0, 6.2832); ctx.fill(); } ctx.restore(); D.raw(ctx, function(){ D.rr(ctx, N[0] - 8.5, N[1] - 2.5, 17, 7, 3); ctx.fillStyle = D.shade(col, -0.3); ctx.fill(); });
      return {x: N[0], y: N[1] - ha * 0.53, R: R, h: N[1] - ha}; }
    function vol(v){ return v < 0.005 ? "0 L" : v < 0.095 ? D.fx(v, 2) + " L" : D.fx(v, 1) + " L"; }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), s0 = +su.value, Tm = +tp.value, TT = [5, Tm, 60], C = [CB, CM, CH], i;
      var kk = s0 + "/" + Tm; if (kk !== cle){ cle = kk; LL = TT.map(function(T){ return serie(T, s0); }); } var E = LL.map(function(L){ return lit(L, tc); }), vu = on ? [t >= 16.5, t >= 12.5, t >= 20] : [1, 1, 1];
      Q.fond(ctx, c.W, c.H); if (on) Q.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3)); else Q.head(ctx, W, [["À " + Tm + " °C : "], [vol(E[1][0]) + " de CO₂", CM]], s0 ? ["en " + D.fx(tc, 0) + " min, avec " + D.nz(s0, 1) + " g de sucre ; il en reste " + D.fx(E[1][1], 1) + " g", "en " + D.fx(tc, 0) + " min, avec " + D.nz(s0, 1) + " g de sucre"] : ["sans sucre, les levures n'ont rien à consommer", "sans sucre, rien à consommer"]);
      var SS = Math.min(W / 4.0, 94), Y = Q.cadre(SS, W * 0.5, 416 - 1.28 * SS, dk, orb, [[-1.7, -0.6, -0.2], [1.7, -0.6, -0.2], [1.7, 0.6, -0.2], [-1.7, 0.6, -0.2], [-1.06, 0, 1.9], [0, 0, 2.05], [1.06, 0, 1.6]], W, 76, 424), B = [];
      Q.scene(ctx, function(){ Q.calque(mem, ctx, W, H, "d", function(x){ Y.socle(x, -1.62, 1.62, -0.56, 0.56, {sol: "parquet", ep: 0.14}); }); Y.trie(ctx, [0, 1, 2].map(function(j){ return [X[j], 0, function(){ B[j] = poste(ctx, Y, j, TT[j], E[j][0], E[j][2], C[j], dk); }]; })); });
      /* volume écrit dans le ballon, ou à côté s'il est trop petit ; température au pied du bain */
      B.forEach(function(b, j){ if (!vu[j]) return; var tx = vol(E[j][0]), fs = b.R > 44 ? 21 : 16, rec = j ? 0 : Math.max(0, b.R + B[1].R - Math.hypot(b.x - B[1].x, b.y - B[1].y)) / 2; if (b.R > 27) D.raw(ctx, function(){ D.T(ctx, tx, b.x - rec * (B[1].x > b.x ? 1 : -1), b.y, {s: fs, w: 800, c: "#ffffff", halo: D.shade(C[j], -0.3), hw: 4}); }); else Q.tag(ctx, b.x, b.h - 22, [[tx, C[j], 15]], b.x, b.h - 2, W); });
      TT.forEach(function(T, j){ var p = Y.I(X[j], 0.66, 0.02); Q.tag(ctx, p[0] + 2, p[1], [[T + " °C", C[j], mob ? 15 : 17]], null, null, W); });
      if (!SFA.studio) orb.conseil(ctx, W - 92, 92, T0);
      /* carte : les trois courbes, tracées jusqu'à l'instant choisi */
      var x0 = 14, y0 = 432, w0 = W - 28, h0 = H - y0 - 12, vx = Math.max(LL[0][120][0], LL[1][120][0], 0.1), pas = vx > 1.5 ? 1 : vx > 0.5 ? 0.5 : 0.1, ym = Math.max(pas, Math.ceil(vx * 1.02 / pas) * pas), yt = []; for (i = 0; i * pas <= ym + 1e-9; i++) yt.push([i * pas, i ? D.nz(i * pas, 1) : null]); Q.carte(ctx, x0, y0, w0, h0);
      var A = G.A = D.plot(ctx, {L: x0 + 44, R: W - 32, T: y0 + 36, B: H - 48, x0: 0, x1: 120, y0: 0, y1: ym, xt: [[0, null], [30, "30"], [60, "60"], [90, "90"], [120, "120"]], yt: yt}); D.T(ctx, mob ? "CO₂ (L)" : "CO₂ dans le ballon (L)", x0 + 14, y0 + 17, {s: 14, w: 700, c: D.MUT, a: "left"}); D.T(ctx, "0", A.L - 20, A.B, {s: 12.2, w: 600, c: D.MUT, a: "right"}); D.T(ctx, "temps (min)", A.R, H - 24, {s: 13.5, w: 700, c: D.MUT, a: "right"}); D.T(ctx, D.fx(tc, 0) + " min", A.R, y0 + 17, {s: 17, w: 800, a: "right"});
      [2, 0, 1].forEach(function(j){ var P = [], m; if (!on) D.line(ctx, LL[j].map(function(z, n){ return [A.X(n), A.Y(z[0])]; }), D.rgba(C[j], 0.28), 2, [4, 4]); for (m = 0; m < tc; m++) P.push([A.X(m), A.Y(LL[j][m][0])]); P.push([A.X(tc), A.Y(E[j][0])]); D.line(ctx, P, C[j], 3.2); }); D.line(ctx, [[A.X(tc), A.T], [A.X(tc), A.B]], D.MUT, 1.3, [4, 4]);
      [2, 0, 1].forEach(function(j){ if (j === 1 && !on) D.appel(ctx, A.X(tc), A.Y(E[j][0]), 9, C[j], T0); D.dot(ctx, A.X(tc), A.Y(E[j][0]), C[j], j === 1 ? 7 : 5); });
      V.end();
      var e = E[1], q = on && t < 12.5, mort = Tm >= 55; ro.set(0, q ? "?" : D.fx(e[0] * 1000, 0) + " mL"); ro.set(1, q ? "?" : D.fx(e[1], 1) + " g"); ro.set(2, q ? "?" : D.fx(e[2], 0) + " mL/min"); ro.set(3, mort ? "mortes" : Tm < 8 ? "très lentes" : !s0 ? "sans sucre" : e[1] < 0.05 ? "plus de sucre" : "actives");
      nt(q ? "Trois flacons identiques : eau, " + D.nz(s0, 1) + " g de sucre et levures, fermés par un ballon. Seule la température du bain change." : mort ? "À 55 °C et plus, les levures sont tuées : aucune production de CO₂." : !s0 ? "Sans sucre, pas de CO₂ : rien à fermenter." : e[1] < 0.05 && tc > 0 ? "Dans le bain du milieu, le sucre est épuisé : le ballon cesse de grossir. Le volume final dépend du sucre de départ, la vitesse dépend de la température." : Tm < 10 ? "Au froid, les levures travaillent très lentement." : "Le ballon se gonfle d'autant plus vite que la température est proche de 35 °C."); }
    k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } render(); }).play(); drive(0);
  }
});
})();
/* </v8 b3-c06-levures> */

/* ===== 3 · Effort et énergie ===== */
SFA.sim({
  id:"b3-c06-effort-energie", ch:"c06", tag:"Chiffré · utile",
  titre:"Combien d'énergie, de O₂ et de glucose pour une activité ?",
  resume:"Du sommeil à la course : dépense d'énergie, dioxygène consommé et équivalent en glucose.",
  but:"Une démonstration passe d'une activité à l'autre : regarde le cœur, les poumons et les muscles de la jambe travailler, le dioxygène (points bleus) et le glucose (points orangés) aller vers les muscles, et les compteurs se remplir pendant la durée choisie (temps accéléré). Touche une activité dans la bande du bas, ou un organe pour savoir ce qu'il fait ; règle ta masse et la durée.",
  aRetenir:"Plus l'activité est intense, plus les cellules musculaires réalisent de respiration cellulaire : elles consomment plus de glucose et de dioxygène et rejettent plus de CO₂ et de chaleur. Pour les approvisionner, le cœur bat plus vite et la respiration s'accélère. Même au repos (ou en dormant), les cellules respirent en continu.",
  piege:"Le corps utilise un mélange de glucose et de lipides : l'équivalent en glucose est un repère, pas ce qui est « brûlé » exactement. Et la plus grande part de l'énergie finit en chaleur : environ les trois quarts pendant un effort, la quasi-totalité au repos (aucun travail mécanique). (Valeurs moyennes à partir des MET : 1 MET ≈ 1 kcal par kg et par heure, soit 3,5 mL de O₂ par kg et par minute ; fréquences du cœur et de la respiration indicatives.)",
  build:function(k,S){
    var D = window.B6S, F = window.B3F, mob = window.innerWidth < 760;
    var c = k.canvas(0, {ratio: mob ? Math.min(1.45, 610 / Math.max(300, window.innerWidth - 56)) : 1.02});
    var ACT = [["0.95","Dormir","Dormir (0,95 MET)","dormir"],["1.3","Devoir","Assis, faire un devoir (1,3 MET)","devoir assis"],["3.5","Marche","Marche à 5 km/h (3,5 MET)","marche"],["4","Vélo","Vélo tranquille (4 MET)","vélo tranquille"],["8.3","Jogging","Jogging à 8 km/h (8,3 MET)","jogging"],["9.8","Course","Course à 10 km/h (9,8 MET)","course"]];
    var demo = 2, tA = 0, chrono = 0, T = 0, tip = null, hits = [], tabs = [], fade = 1, prevAct = null;
    function stop(){ demo = -1; chrono = 0; }
    var ac = k.select("Activité", ACT.map(function(a){ return [a[0], a[2]]; }), "3.5", function(){ stop(); change(); });
    var kg = k.slider("Masse corporelle", 30, 90, 1, 55, "kg", stop);
    var mn = k.slider("Durée", 10, 120, 5, 60, "min", stop);
    k.button("▶ Démo : toutes les activités", function(){ demo = 0; ac.set(ACT[0][0]); change(); });
    var ro = k.readouts(["Énergie dépensée","O₂ consommé","Équivalent glucose","Dont chaleur"]);
    var nt = k.note("","");
    function change(){ chrono = 0; fade = 0; }
    function idx(){ for (var i = 0; i < ACT.length; i++) if (Math.abs(+ACT[i][0] - +ac.value) < 1e-6) return i; return 2; }
    var parts = [], rnd = Math.random;
    c.cv.style.touchAction = "manipulation";
    c.pointer(function(t, p){
      if (t === "move"){ var on = tabs.some(function(b){ return p.x > b.x && p.x < b.x + b.w && p.y > b.y && p.y < b.y + b.h; }) || hits.some(function(h){ return Math.hypot(p.x - h.x, p.y - h.y) < h.r; }); c.cv.style.cursor = on ? "pointer" : "default"; return; }
      if (t !== "down") return;
      for (var i = 0; i < tabs.length; i++){ var b = tabs[i]; if (p.x > b.x && p.x < b.x + b.w && p.y > b.y && p.y < b.y + b.h){ stop(); ac.set(ACT[b.i][0]); change(); k.redraw(); return; } }
      var best = null, bd = 1e9; hits.forEach(function(h){ var d = Math.hypot(p.x - h.x, p.y - h.y); if (d < h.r && d < bd){ bd = d; best = h; } });
      tip = best ? {x: best.x, y: best.y, txt: best.txt, at: T} : null;
    });
    /* ---------- décor ---------- */
    function room(ctx, W, H, fy){
      var g = ctx.createLinearGradient(0, 0, 0, fy); g.addColorStop(0, "#eef2f5"); g.addColorStop(1, "#dde4ea"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, fy);
      ctx.fillStyle = "rgba(255,255,255,.55)"; for (var x = 30; x < W; x += 120) ctx.fillRect(x, 0, 2, fy);
      var gf = ctx.createLinearGradient(0, fy, 0, H); gf.addColorStop(0, "#9aa3ad"); gf.addColorStop(1, "#c4cbd2"); ctx.fillStyle = gf; ctx.fillRect(0, fy, W, H - fy);
      ctx.strokeStyle = "rgba(60,70,80,.12)"; ctx.lineWidth = 1; for (var y = fy + 10, s = 10; y < H; s *= 1.3, y += s){ ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
      ctx.fillStyle = "#f4f6f8"; ctx.fillRect(0, fy - 6, W, 6); ctx.fillStyle = "rgba(40,50,60,.25)"; ctx.fillRect(0, fy, W, 2);
    }
    function treadmill(ctx, x0, x1, dy, h, v, t){
      D.shadow(ctx, (x0 + x1) / 2, dy + h * 0.07, (x1 - x0) * 0.62, h * 0.03, 0.35);
      var gb = ctx.createLinearGradient(0, dy - 4, 0, dy + h * 0.06); gb.addColorStop(0, "#5b636e"); gb.addColorStop(1, "#262b31");
      ctx.fillStyle = gb; D.rr(ctx, x0, dy - 3, x1 - x0, h * 0.06, 6); ctx.fill();
      ctx.fillStyle = "#1b1f24"; ctx.fillRect(x0 + 6, dy - 3, x1 - x0 - 12, 5);
      ctx.save(); ctx.beginPath(); ctx.rect(x0 + 6, dy - 3, x1 - x0 - 12, 5); ctx.clip(); ctx.strokeStyle = "rgba(255,255,255,.18)"; ctx.lineWidth = 1;
      var off = (t * v * h * 0.9) % 14; for (var xx = x1 + 14 - off; xx > x0; xx -= 14){ ctx.beginPath(); ctx.moveTo(xx, dy - 3); ctx.lineTo(xx - 3, dy + 2); ctx.stroke(); } ctx.restore();
      /* montant et console */
      var mx = x1 - 6; F.seg(ctx, [mx, dy], [mx + h * 0.05, dy - h * 0.62], h * 0.035, h * 0.03, "#7d8792", false);
      F.seg(ctx, [mx - h * 0.02, dy - h * 0.5], [mx - h * 0.2, dy - h * 0.5], h * 0.025, h * 0.025, "#4a525c", false);
      var cx = mx + h * 0.05, cy = dy - h * 0.66; ctx.save(); ctx.translate(cx, cy); ctx.rotate(-0.35);
      var gc = ctx.createLinearGradient(0, -h * 0.05, 0, h * 0.05); gc.addColorStop(0, "#56606b"); gc.addColorStop(1, "#2c3238"); ctx.fillStyle = gc; D.rr(ctx, -h * 0.09, -h * 0.045, h * 0.16, h * 0.09, 5); ctx.fill();
      ctx.fillStyle = "#0e2a22"; D.rr(ctx, -h * 0.075, -h * 0.03, h * 0.13, h * 0.055, 3); ctx.fill(); ctx.restore();
      return [cx, cy];
    }
    function bike(ctx, hip, h, th){
      var cxk = hip[0] + 0.12 * h, cyk = hip[1] + 0.43 * h, fy = cyk + 0.2 * h;
      D.shadow(ctx, hip[0] + 0.1 * h, fy + 2, 0.42 * h, 0.035 * h, 0.35);
      F.seg(ctx, [hip[0] - 0.3 * h, fy], [hip[0] + 0.45 * h, fy], 0.04 * h, 0.04 * h, "#3a4048", false);
      F.seg(ctx, [hip[0] - 0.02 * h, hip[1] + 0.03 * h], [cxk, cyk], 0.05 * h, 0.05 * h, "#c8ccd2", false);
      F.seg(ctx, [cxk, cyk], [hip[0] + 0.34 * h, fy], 0.05 * h, 0.05 * h, "#c8ccd2", false);
      F.seg(ctx, [cxk - 0.05 * h, cyk], [hip[0] - 0.2 * h, fy], 0.045 * h, 0.045 * h, "#aab0b8", false);
      F.seg(ctx, [cxk, cyk], [hip[0] + 0.36 * h, hip[1] - 0.12 * h], 0.045 * h, 0.04 * h, "#c8ccd2", false);
      F.seg(ctx, [hip[0] + 0.36 * h, hip[1] - 0.12 * h], [hip[0] + 0.33 * h, hip[1] - 0.2 * h], 0.03 * h, 0.03 * h, "#3a4048", false);
      /* volant d'inertie */
      var fx = hip[0] + 0.33 * h, fyy = cyk + 0.02 * h, r = 0.13 * h, gw = ctx.createRadialGradient(fx - r * 0.3, fyy - r * 0.3, r * 0.1, fx, fyy, r);
      gw.addColorStop(0, "#e9edf1"); gw.addColorStop(0.7, "#9aa3ad"); gw.addColorStop(1, "#5d6670"); ctx.fillStyle = gw; ctx.beginPath(); ctx.arc(fx, fyy, r, 0, 6.2832); ctx.fill();
      ctx.strokeStyle = "rgba(40,50,60,.35)"; ctx.lineWidth = 1.2; for (var i = 0; i < 5; i++){ var a = th * 2 + i * 1.2566; ctx.beginPath(); ctx.moveTo(fx, fyy); ctx.lineTo(fx + Math.cos(a) * r * 0.85, fyy + Math.sin(a) * r * 0.85); ctx.stroke(); }
      /* selle */
      ctx.fillStyle = "#24282e"; ctx.beginPath(); ctx.ellipse(hip[0] - 0.01 * h, hip[1] + 0.035 * h, 0.07 * h, 0.018 * h, 0, 0, 6.2832); ctx.fill();
      return {crank: [cxk, cyk], bar: [hip[0] + 0.33 * h, hip[1] - 0.2 * h]};
    }
    function bed(ctx, x0, x1, y, h){
      D.shadow(ctx, (x0 + x1) / 2, y + h * 0.2, (x1 - x0) * 0.58, h * 0.03, 0.35);
      var gw = ctx.createLinearGradient(0, y, 0, y + h * 0.18); gw.addColorStop(0, "#b48a62"); gw.addColorStop(1, "#7c5a3c"); ctx.fillStyle = gw; D.rr(ctx, x0, y + h * 0.04, x1 - x0, h * 0.14, 5); ctx.fill();
      ctx.fillStyle = "#8a6646"; ctx.fillRect(x0, y - h * 0.12, h * 0.04, h * 0.32);
      var gm = ctx.createLinearGradient(0, y - h * 0.03, 0, y + h * 0.05); gm.addColorStop(0, "#f6f7fa"); gm.addColorStop(1, "#cfd6df"); ctx.fillStyle = gm; D.rr(ctx, x0 + h * 0.04, y - h * 0.03, x1 - x0 - h * 0.05, h * 0.08, 8); ctx.fill();
      var gp = ctx.createRadialGradient(x0 + h * 0.13, y - h * 0.06, 2, x0 + h * 0.14, y - h * 0.04, h * 0.1); gp.addColorStop(0, "#ffffff"); gp.addColorStop(1, "#d5dbe4"); ctx.fillStyle = gp; ctx.beginPath(); ctx.ellipse(x0 + h * 0.14, y - h * 0.045, h * 0.1, h * 0.035, 0, 0, 6.2832); ctx.fill();
    }
    function desk(ctx, x, y, h, fy){
      D.shadow(ctx, x + 0.15 * h, fy + 2, 0.3 * h, 0.03 * h, 0.3);
      var gt = ctx.createLinearGradient(0, y, 0, y + 0.03 * h); gt.addColorStop(0, "#c9a57a"); gt.addColorStop(1, "#94714c"); ctx.fillStyle = gt; ctx.fillRect(x - 0.08 * h, y, 0.42 * h, 0.03 * h);
      ctx.fillStyle = "#7d5f40"; ctx.fillRect(x + 0.28 * h, y + 0.03 * h, 0.025 * h, fy - y - 0.03 * h); ctx.fillRect(x - 0.06 * h, y + 0.03 * h, 0.02 * h, fy - y - 0.03 * h);
      ctx.fillStyle = "#fbfbf7"; ctx.save(); ctx.translate(x + 0.02 * h, y - 0.004 * h); ctx.fillRect(0, -0.006 * h, 0.16 * h, 0.008 * h); ctx.restore();
    }
    function chair(ctx, hip, h, fy){
      ctx.fillStyle = "#4f5964"; ctx.fillRect(hip[0] - 0.1 * h, hip[1] + 0.03 * h, 0.2 * h, 0.03 * h);
      F.seg(ctx, [hip[0] - 0.09 * h, hip[1] + 0.04 * h], [hip[0] - 0.13 * h, hip[1] - 0.3 * h], 0.03 * h, 0.03 * h, "#4f5964", false);
      ctx.fillStyle = "#3d454e"; ctx.fillRect(hip[0] - 0.08 * h, hip[1] + 0.06 * h, 0.02 * h, fy - hip[1] - 0.06 * h); ctx.fillRect(hip[0] + 0.07 * h, hip[1] + 0.06 * h, 0.02 * h, fy - hip[1] - 0.06 * h);
    }
    /* ---------- organes (planche médicale par-dessus le corps) ---------- */
    function organs(ctx, J, st){
      var h = J.h, br = 1 + 0.07 * Math.sin(st.bph), lu = F.at(J, 0.7, -0.005), he = F.at(J, 0.62, 0.035), ab = F.at(J, 0.28, 0.02);
      ctx.save(); ctx.globalAlpha = 0.9;
      /* trachée */
      ctx.strokeStyle = "rgba(200,120,120,.8)"; ctx.lineWidth = Math.max(1.5, h * 0.012); ctx.beginPath(); var tr = F.at(J, 1.08, 0.03); ctx.moveTo(tr[0], tr[1]); ctx.lineTo(lu[0] + h * 0.01, lu[1] - h * 0.04); ctx.stroke();
      [[-0.012, 0.75], [0.01, 1]].forEach(function(o){ var p = [lu[0] + o[0] * h, lu[1]], g = ctx.createRadialGradient(p[0] - h * 0.015, p[1] - h * 0.03, 1, p[0], p[1], h * 0.08);
        g.addColorStop(0, "rgba(255,205,205," + (0.9 * o[1]) + ")"); g.addColorStop(0.6, "rgba(232,140,145," + (0.85 * o[1]) + ")"); g.addColorStop(1, "rgba(180,80,90," + (0.8 * o[1]) + ")");
        ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(p[0], p[1], h * 0.048 * br, h * 0.088 * br, J.t, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "rgba(150,60,70,.55)"; ctx.lineWidth = 1; ctx.stroke(); });
      var hb = 1 + 0.12 * Math.pow(Math.max(0, Math.sin(st.hph)), 6), gh = ctx.createRadialGradient(he[0] - h * 0.008, he[1] - h * 0.01, 1, he[0], he[1], h * 0.03 * hb);
      gh.addColorStop(0, "#f07a6e"); gh.addColorStop(0.6, "#c8352c"); gh.addColorStop(1, "#7c1a16"); ctx.fillStyle = gh;
      ctx.beginPath(); ctx.ellipse(he[0], he[1], h * 0.03 * hb, h * 0.037 * hb, J.t + 0.5, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "rgba(90,20,15,.5)"; ctx.lineWidth = 1; ctx.stroke();
      /* muscles de la cuisse et du mollet (jambe proche) */
      var m = st.mus, kn = J.kN, an = J.aN, hp = J.hip;
      function muscle(p, q, w){ var mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2, L = Math.hypot(q[0] - p[0], q[1] - p[1]), a = Math.atan2(q[1] - p[1], q[0] - p[0]);
        var g = ctx.createRadialGradient(mx, my, 1, mx, my, L * 0.55); g.addColorStop(0, "rgba(235," + Math.round(120 - 60 * m) + ",70," + (0.35 + 0.55 * m) + ")"); g.addColorStop(1, "rgba(200,60,50,0)");
        ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(mx, my, L * 0.5, w, a, 0, 6.2832); ctx.fill(); }
      muscle([hp[0] + (kn[0] - hp[0]) * 0.1, hp[1] + (kn[1] - hp[1]) * 0.1], kn, h * 0.04); muscle(kn, [kn[0] + (an[0] - kn[0]) * 0.75, kn[1] + (an[1] - kn[1]) * 0.75], h * 0.026);
      ctx.restore();
      return {lu: lu, he: he, ab: ab, th: [(hp[0] + kn[0]) / 2, (hp[1] + kn[1]) / 2], mo: F.at(J, 1.16, 0.075)};
    }
    function flow(ctx, pts, u, col, r){
      var n = pts.length - 1, f = u * n, i = Math.min(n - 1, Math.floor(f)), q = f - i, a = pts[i], b = pts[i + 1];
      var x = a[0] + (b[0] - a[0]) * q, y = a[1] + (b[1] - a[1]) * q; D.ball(ctx, x, y, r, col);
    }
    /* ---------- bocal de sucres et éprouvette de O₂ ---------- */
    function jar(ctx, x, y, w, h, n, nMax){
      D.shadow(ctx, x + w / 2, y + h + 3, w * 0.6, 5, 0.3);
      var cols = Math.max(4, Math.floor((w - 10) / 11)), cs = (w - 10) / cols, rows = Math.ceil(nMax / cols), ch = Math.min(cs, (h - 14) / Math.max(1, rows));
      for (var i = 0; i < n; i++){ var cx = x + 5 + (i % cols) * cs + (Math.floor(i / cols) % 2) * cs * 0.15, cy = y + h - 5 - (Math.floor(i / cols) + 1) * ch;
        var g = ctx.createLinearGradient(cx, cy, cx + cs, cy + ch); g.addColorStop(0, "#ffffff"); g.addColorStop(1, "#d9dee6"); ctx.fillStyle = g; ctx.fillRect(cx + 0.5, cy + 0.5, cs - 1.5, ch - 1.5); ctx.strokeStyle = "rgba(120,130,145,.5)"; ctx.lineWidth = 0.8; ctx.strokeRect(cx + 0.5, cy + 0.5, cs - 1.5, ch - 1.5); }
      var gl = ctx.createLinearGradient(x, 0, x + w, 0); gl.addColorStop(0, "rgba(255,255,255,.55)"); gl.addColorStop(0.15, "rgba(255,255,255,.08)"); gl.addColorStop(0.85, "rgba(255,255,255,.05)"); gl.addColorStop(1, "rgba(255,255,255,.4)");
      D.rr(ctx, x, y, w, h, 10); ctx.fillStyle = gl; ctx.fill(); ctx.strokeStyle = "rgba(110,130,150,.75)"; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.fillStyle = "#8a6a48"; D.rr(ctx, x - 3, y - 9, w + 6, 11, 4); ctx.fill();
    }
    function tube(ctx, x, y, w, h, frac, maxL){
      D.shadow(ctx, x + w / 2, y + h + 3, w * 0.7, 5, 0.3);
      var lv = y + h - 4 - (h - 8) * Math.min(1, frac), g = ctx.createLinearGradient(x, 0, x + w, 0); g.addColorStop(0, "rgba(90,150,215,.55)"); g.addColorStop(0.4, "rgba(150,195,240,.45)"); g.addColorStop(1, "rgba(60,120,190,.6)");
      ctx.save(); D.rr(ctx, x, y, w, h, w / 2.2); ctx.clip(); ctx.fillStyle = g; ctx.fillRect(x, lv, w, y + h - lv); ctx.restore();
      var gl = ctx.createLinearGradient(x, 0, x + w, 0); gl.addColorStop(0, "rgba(255,255,255,.6)"); gl.addColorStop(0.2, "rgba(255,255,255,.1)"); gl.addColorStop(1, "rgba(255,255,255,.35)");
      D.rr(ctx, x, y, w, h, w / 2.2); ctx.fillStyle = gl; ctx.fill(); ctx.strokeStyle = "rgba(110,130,150,.75)"; ctx.lineWidth = 1.5; ctx.stroke();
      var step = maxL > 300 ? 100 : maxL > 120 ? 50 : maxL > 50 ? 20 : 10;
      for (var v = step; v < maxL; v += step){ var yy = y + h - 4 - (h - 8) * v / maxL; ctx.strokeStyle = "rgba(60,80,100,.55)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x + w - 8, yy); ctx.lineTo(x + w, yy); ctx.stroke();
        }
    }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, i = idx(), A = ACT[i], met = +A[0], m = kg.value, dur = mn.value;
      var kJ = met * 4.184 * m * dur / 60, o2 = met * 3.5 * m * dur / 1000, glu = kJ / 15.6, vo2 = met * 3.5 * m / 1000;
      var fr = Math.min(1, chrono / 4.5), tmin = fr * dur, kJc = kJ * fr, o2c = o2 * fr, gluc = glu * fr;
      var hr = 60 + 11 * (met - 1), rr = 12 + 2.5 * (met - 1), hf = i <= 1 ? 1 : 0.75, bedTop = null;
      c.clear(); hits = []; tabs = [];
      var stripH = mob ? 108 : 110, fy = H - stripH - (mob ? 12 : 14), top = 8;
      room(ctx, W, H, fy);
      if (i <= 1){ var wx = mob ? W * 0.08 : W * 0.36, wy = mob ? 96 : 104, ww = mob ? W * 0.4 : W * 0.28, wh = Math.min(fy * 0.28, 110);
        var gs = ctx.createLinearGradient(0, wy, 0, wy + wh); if (i === 0){ gs.addColorStop(0, "#1b2a4a"); gs.addColorStop(1, "#3d5480"); } else { gs.addColorStop(0, "#9cc7ea"); gs.addColorStop(1, "#dcecf7"); }
        ctx.fillStyle = "#f7f8fa"; ctx.fillRect(wx - 6, wy - 6, ww + 12, wh + 12); ctx.fillStyle = gs; ctx.fillRect(wx, wy, ww, wh);
        if (i === 0){ D.ball(ctx, wx + ww * 0.72, wy + wh * 0.32, 9, "#f3ead0"); ctx.fillStyle = "rgba(255,255,255,.8)"; [[0.2, 0.3], [0.4, 0.6], [0.55, 0.2], [0.85, 0.75]].forEach(function(q){ ctx.fillRect(wx + ww * q[0], wy + wh * q[1], 1.6, 1.6); }); }
        ctx.fillStyle = "#f7f8fa"; ctx.fillRect(wx + ww / 2 - 2, wy, 4, wh); ctx.fillRect(wx, wy + wh / 2 - 2, ww, 4); }
      /* grand compteur */
      var big = S.fmt(kJc, 0) + " kJ", cw = Math.max(D.tw(ctx, big, mob ? 26 : 30, 800) + 28, mob ? 196 : 230);
      D.card(ctx, 10, top + 6, cw, mob ? 64 : 70, {r: 12, fill: "rgba(255,255,255,.92)", stroke: false});
      D.T(ctx, "énergie dépensée", 22, top + 20, {s: 12, w: 800, c: "#5f6b7a", a: "left"});
      D.T(ctx, big, 22, top + (mob ? 44 : 47), {s: mob ? 26 : 30, w: 800, c: "#a3281a", a: "left"});
      D.T(ctx, "en " + S.fmt(tmin, 0) + " min · " + A[3], 22, top + (mob ? 63 : 68), {s: 12, w: 700, c: "#3d4b5e", a: "left"});
      /* chronomètre (temps accéléré) */
      var chx = 10 + cw + (mob ? 22 : 25) + 14, chy = top + (mob ? 38 : 41), chr = mob ? 22 : 25;
      D.shadow(ctx, chx, chy + chr + 4, chr, 4, 0.25);
      var gc = ctx.createRadialGradient(chx - chr * 0.3, chy - chr * 0.3, 2, chx, chy, chr); gc.addColorStop(0, "#ffffff"); gc.addColorStop(1, "#d3d9e1"); ctx.fillStyle = gc; ctx.beginPath(); ctx.arc(chx, chy, chr, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "#7d8794"; ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = "#7d8794"; ctx.fillRect(chx - 3, chy - chr - 6, 6, 5);
      ctx.fillStyle = "rgba(163,40,26,.25)"; ctx.beginPath(); ctx.moveTo(chx, chy); ctx.arc(chx, chy, chr - 3, -1.5708, -1.5708 + 6.2832 * fr); ctx.closePath(); ctx.fill();
      D.cap(ctx, chx, chy, chx + Math.sin(fr * 6.2832) * (chr - 5), chy - Math.cos(fr * 6.2832) * (chr - 5), 2, "#a3281a");
      if (!mob || W > 380) D.T(ctx, "temps accéléré", chx, chy + chr + 13, {s: 12, w: 700, c: "#5f6b7a"});
      /* zone de la scène */
      var colX = mob ? W * 0.7 : W * 0.72, sceneR = colX - 6, ph = (fy - (mob ? 82 : 92)) / 1.1, cx0 = mob ? W * 0.36 : W * 0.37;
      var phase = T, J, st = {bph: T * rr / 60 * 6.2832, hph: T * hr / 60 * 3.1416, mus: Math.min(1, (met - 0.9) / 9)}, kind = i, h = ph, sp = 0, cons = null;
      ctx.save(); ctx.globalAlpha = Math.min(1, fade * 2.5);
      if (kind === 0){
        /* couché */
        h = mob ? Math.min(h * 1.25, (W - 16) / 1.12) : Math.min(h, (sceneR - 16) / 1.12); cx0 = 10 + h * 0.62; bedTop = fy - h * 0.46; var by = fy - h * 0.22; bed(ctx, cx0 - h * 0.62, cx0 + h * 0.48, by, h);
        J = F.pose({x: 0, y: 0, h: h * 0.92, torso: 0, head: 0, legN: [0.02, 0.02], legF: [0.05, 0.04], armN: [0.05, 0.1], armF: [0.08, 0.1], footN: 0.1, footF: 0.1});
        ctx.save(); ctx.translate(cx0 - h * 0.08, by - h * 0.065); ctx.rotate(-1.5708);
        F.draw(ctx, J, {shirt: "#7d93b5", pants: "#6f84a6", sleeves: true, over: function(cx, JJ){ cons = organs(cx, JJ, st); cons.M = cx.getTransform(); }}); ctx.restore();
        var gbl = ctx.createLinearGradient(0, by - h * 0.12, 0, by + h * 0.06); gbl.addColorStop(0, "rgba(176,196,222,.96)"); gbl.addColorStop(1, "rgba(110,135,172,.98)");
        var bx0 = cx0 - h * 0.02, bx1 = cx0 + h * 0.5; ctx.fillStyle = gbl; ctx.beginPath(); ctx.moveTo(bx0, by + h * 0.05); ctx.quadraticCurveTo(bx0 - h * 0.01, by - h * 0.1, bx0 + h * 0.06, by - h * 0.1); ctx.quadraticCurveTo((bx0 + bx1) / 2, by - h * 0.13, bx1 - h * 0.1, by - h * 0.2); ctx.quadraticCurveTo(bx1 + h * 0.03, by - h * 0.2, bx1 + h * 0.02, by + h * 0.06); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = "rgba(255,255,255,.35)"; ctx.lineWidth = 1.2; for (var fq = 1; fq < 4; fq++){ ctx.beginPath(); ctx.moveTo(bx0 + fq * (bx1 - bx0) / 4, by - h * 0.11); ctx.quadraticCurveTo(bx0 + fq * (bx1 - bx0) / 4 + 6, by - h * 0.02, bx0 + fq * (bx1 - bx0) / 4 + 2, by + h * 0.05); ctx.stroke(); }
      } else if (kind === 1){
        var hip = [cx0 - h * 0.08, fy - h * 0.27]; chair(ctx, hip, h, fy); desk(ctx, hip[0] + h * 0.22, hip[1] - h * 0.05, h, fy);
        J = F.pose({x: hip[0], y: hip[1], h: h, torso: 0.18, head: 0.35, legN: [1.5708, 1.5708], legF: [1.5, 1.5], footN: 0, footF: 0});
        var desk_y = hip[1] - h * 0.05, wr = [hip[0] + h * 0.3, desk_y - h * 0.015 + Math.sin(T * 5) * 1.2], el = F.ik(J.sho[0], J.sho[1], wr[0], wr[1], J.L.ua, J.L.fa, -0.3, 1);
        J.eN = el; J.wN = wr; var wr2 = [hip[0] + h * 0.26, desk_y - h * 0.015]; J.eF = F.ik(J.sho[0], J.sho[1], wr2[0], wr2[1], J.L.ua, J.L.fa, -0.3, 1); J.wF = wr2;
        F.draw(ctx, J, {shirt: "#5c7fa8", pants: "#3a4558", sleeves: true, over: function(cx, JJ){ cons = organs(cx, JJ, st); }});
      } else if (kind === 3){
        var hipB = [cx0 - h * 0.08, fy - h * 0.63], th = T * 6.2832 * 60 / 60, bk = bike(ctx, hipB, h, th), rk = 0.075 * h;
        J = F.pose({x: hipB[0], y: hipB[1], h: h, torso: 0.55, head: -0.35});
        [["N", th], ["F", th + Math.PI]].forEach(function(q){ var pd = [bk.crank[0] + Math.cos(q[1]) * rk, bk.crank[1] + Math.sin(q[1]) * rk], an = [pd[0] - 0.02 * h, pd[1] - 0.025 * h];
          J["k" + q[0]] = F.ik(hipB[0], hipB[1], an[0], an[1], J.L.th, J.L.sn, 1, -0.2); J["a" + q[0]] = an; J["t" + q[0]] = [an[0] + J.L.ft * 0.97, an[1] + J.L.ft * 0.2]; });
        J.wN = [bk.bar[0] - 0.01 * h, bk.bar[1]]; J.eN = F.ik(J.sho[0], J.sho[1], J.wN[0], J.wN[1], J.L.ua, J.L.fa, -0.2, 1); J.wF = [bk.bar[0] - 0.03 * h, bk.bar[1] - 0.01 * h]; J.eF = F.ik(J.sho[0], J.sho[1], J.wF[0], J.wF[1], J.L.ua, J.L.fa, -0.2, 1);
        F.draw(ctx, J, {shirt: "#3f7d6a", shorts: "#2a3240", over: function(cx, JJ){ cons = organs(cx, JJ, st); }});
        ctx.fillStyle = "#2a2f36"; ctx.beginPath(); ctx.arc(bk.crank[0], bk.crank[1], 0.03 * h, 0, 6.2832); ctx.fill();
      } else {
        var run = kind >= 4, v = kind === 2 ? 5 : kind === 4 ? 8 : 10, dyk = fy - h * 0.1, x0t = cx0 - h * (mob ? 0.4 : 0.45), x1t = Math.min(cx0 + h * (mob ? 0.36 : 0.42), colX - 10 - h * 0.15);
        var co = treadmill(ctx, x0t, x1t, dyk, h, v / 3.6 / 1.7, T);
        D.T(ctx, S.fmt(v, 1) + " km/h", co[0] - h * 0.01, co[1] + 1, {s: 11, w: 800, c: "#7ef0b8", mono: true});
        var cad = run ? (kind === 4 ? 1.35 : 1.45) : 0.9; phase = T * cad * 6.2832;
        var duty = run ? 0.38 : 0.62, Sx = run ? 0.26 * h : 0.15 * h, lift = run ? 0.15 * h : 0.05 * h, hy = dyk - 0.03 * h - (run ? 0.42 : 0.482) * h + (run ? -0.022 * h * Math.cos(2 * phase) : 0.01 * h * Math.cos(2 * phase));
        var hipT = [cx0 - 0.02 * h, hy], axOf = function(ps){ ps = ((ps % 6.2832) + 6.2832) % 6.2832; if (ps < 6.2832 * duty) return 1 - 2 * ps / (6.2832 * duty); var u2 = (ps - 6.2832 * duty) / (6.2832 * (1 - duty)); return -1 + 2 * u2 * u2 * (3 - 2 * u2); };
        J = F.pose({x: hipT[0], y: hipT[1], h: h, torso: run ? 0.16 : 0.05, head: run ? -0.08 : 0, armN: [-(run ? 0.75 : 0.45) * axOf(phase), run ? 1.5 : 0.25], armF: [-(run ? 0.75 : 0.45) * axOf(phase + Math.PI), run ? 1.5 : 0.25]});
        [["N", phase], ["F", phase + Math.PI]].forEach(function(q){ var ps = ((q[1] % 6.2832) + 6.2832) % 6.2832, ax, ay, ft;
          if (ps < 6.2832 * duty){ var u = ps / (6.2832 * duty); ax = Sx * (1 - 2 * u); ay = dyk - 0.03 * h; ft = [J.L.ft, 0.004 * h]; }
          else { var u2 = (ps - 6.2832 * duty) / (6.2832 * (1 - duty)), e = u2 * u2 * (3 - 2 * u2); ax = -Sx + 2 * Sx * e; ay = dyk - 0.03 * h - lift * Math.sin(Math.PI * u2); var fa = -0.5 * Math.sin(Math.PI * u2); ft = [J.L.ft * Math.cos(fa), -J.L.ft * Math.sin(fa)]; }
          var an = [hipT[0] + ax, ay]; J["k" + q[0]] = F.ik(hipT[0], hipT[1], an[0], an[1], J.L.th, J.L.sn, 1, -0.3); J["a" + q[0]] = an; J["t" + q[0]] = [an[0] + ft[0], an[1] + ft[1]]; });
        D.shadow(ctx, hipT[0] + 0.02 * h, dyk - 1, 0.24 * h, 0.022 * h, 0.4);
        F.draw(ctx, J, {shirt: run ? "#b5523b" : "#4f6f9a", shorts: "#2a3240", over: function(cx, JJ){ cons = organs(cx, JJ, st); }});
      }
      ctx.restore();
      /* flux : O₂ (bleu) bouche → poumons → cœur → muscles ; glucose (orangé) ventre → muscles */
      if (cons){
        var P = function(p){ if (!cons.M) return p; var mm = cons.M, dpr = window.devicePixelRatio || 1; return [(mm.a * p[0] + mm.c * p[1] + mm.e) / dpr, (mm.b * p[0] + mm.d * p[1] + mm.f) / dpr]; };
        var lu = P(cons.lu), he = P(cons.he), ab = P(cons.ab), thg = P(cons.th), mo = P(cons.mo);
        var nO = 4, spd = 0.12 + 0.05 * met, pr = Math.max(2.2, h * 0.008);
        for (var q = 0; q < nO; q++){ var u = ((T * spd + q / nO) % 1); flow(ctx, [lu, he, thg], u, "#4f86c0", pr); }
        var nG = 3; for (q = 0; q < nG; q++){ var u3 = ((T * spd * 0.8 + q / nG + 0.37) % 1); flow(ctx, [ab, [(ab[0] + thg[0]) / 2 + h * 0.03, (ab[1] + thg[1]) / 2], thg], u3, "#c9963c", pr); }
        /* chaleur : halo chaud sur le corps */
        var hc = F.at(J, 0.5, 0), hcp = P(hc); S.draw.glow(c, hcp[0], hcp[1], h * 0.55, "#ff7038", Math.min(0.34, 0.06 + 0.03 * met));
        hits.push({x: lu[0], y: lu[1], r: h * 0.08, txt: "poumons : " + S.fmt(rr, 0) + " respirations/min environ, pour faire entrer le O₂"});
        hits.push({x: he[0], y: he[1], r: h * 0.05, txt: "cœur : ≈ " + Math.round(hr / 5) * 5 + " battements/min, il pousse le sang vers les muscles"});
        hits.push({x: thg[0], y: thg[1], r: h * 0.09, txt: "ton corps consomme " + S.fmt(vo2, 2) + " L de O₂ par minute, surtout dans les muscles"});
        hits.push({x: ab[0], y: ab[1], r: h * 0.06, txt: "glucose apporté par le sang (réserves, repas)"});
        /* étiquettes sobres à gauche, lignes de rappel fines */
        var lx = mob ? 6 : 12, labs = [["poumons", lu, "#d07a86"], [mob ? "cœur" : "cœur ≈ " + Math.round(hr / 5) * 5 + " /min", he, "#c0392b"], ["muscles", thg, "#d9733a"]];
        if (kind !== 0){
          var ys = [lu[1] - h * 0.06, he[1] + h * 0.07, thg[1] + h * 0.02].map(function(y, j){ return Math.max(top + 110 + j * 30, y); });
          labs.forEach(function(L, j){ var tw2 = D.tw(ctx, L[0], 12, 800) + 29, ex = Math.min(L[1][0] - h * 0.06, lx + tw2 + 30);
            F.lead(ctx, lx + tw2, ys[j], L[1][0], L[1][1]);
            F.lab(ctx, L[0], lx, ys[j], {a: "left", dot: L[2]}); });
        }
      }
      /* colonne de droite : glucose et O₂ */
      var jw = mob ? Math.min(74, W - colX - 60) : Math.min(84, (W - colX) * 0.5), jx = colX + 4, jy = mob ? 128 : 122, jh = (bedTop !== null && mob ? bedTop : fy) - jy - 80;
      var nMax = Math.ceil(9.8 * 4.184 * kg.value * mn.value / 60 / 15.6 / 5), nC = Math.round(gluc / 5);
      D.T(ctx, "glucose", jx + jw / 2, jy - 26, {s: 12, w: 800, c: "#9a5a08"});
      jar(ctx, jx, jy, jw, jh, nC, Math.max(nMax, 10));
      D.T(ctx, S.fmt(gluc, 0) + " g", jx + jw / 2, jy + jh + 20, {s: 18, w: 800, c: "#9a5a08"});
      var tx = jx + jw + (mob ? 14 : 22), tw3 = mob ? 26 : 30, maxL = Math.max(20, 9.8 * 3.5 * kg.value * mn.value / 1000);
      var nS = Math.round(gluc / 5), ccx = (jx + tx + tw3) / 2; D.T(ctx, "≈ " + nS + (nS > 1 ? " morceaux" : " morceau"), ccx, jy + jh + 42, {s: mob ? 15 : 16, w: 800, c: "#9a5a08"}); D.T(ctx, "de sucre", ccx, jy + jh + 60, {s: 13, w: 800, c: "#9a5a08"});
      D.T(ctx, "O₂", tx + tw3 / 2, jy - 26, {s: 12, w: 800, c: "#1f5fa8"});
      tube(ctx, tx, jy - 6, tw3, jh + 6, o2c / maxL, maxL);
      D.T(ctx, S.fmt(o2c, o2c < 10 ? 1 : 0) + " L", tx + tw3 / 2, jy + jh + 20, {s: 18, w: 800, c: "#1f5fa8"});
      /* chaleur */
      if (cons){ var hp0 = P(J.head); F.lab(ctx, kind <= 1 ? "chaleur ≈ 100 %" : "chaleur ≈ 75 %", kind === 0 ? (mob ? 10 : hp0[0] + h * 0.3) : hp0[0] - h * 0.11, kind === 0 ? hp0[1] - h * (mob ? 0.17 : 0.2) : hp0[1] - h * 0.02, {a: kind === 0 ? "left" : "right", dot: "#e0662a"}); }
      /* bande du bas : énergie de chaque activité (on peut la toucher) */
      var sy = fy + 8, sx0 = 8, sw = W - 16; D.card(ctx, sx0, sy, sw, stripH, {r: 10, fill: "rgba(255,255,255,.94)", stroke: false});
      D.T(ctx, mob ? "énergie en " + dur + " min (kJ)" : "énergie en " + dur + " min (kJ) · touche une activité", sx0 + 10, sy + 13, {s: 13, w: 800, c: "#5f6b7a", a: "left"});
      var kMax = 9.8 * 4.184 * m * dur / 60, cw6 = (sw - 12) / 6;
      ACT.forEach(function(a, j){ var on = j === i, x = sx0 + 6 + j * cw6, kj = +a[0] * 4.184 * m * dur / 60, bh = Math.max(3, (stripH - 66) * kj / kMax), bb = sy + stripH - 36;
        if (on){ ctx.fillStyle = "rgba(19,35,58,.06)"; D.rr(ctx, x + 2, sy + 20, cw6 - 4, stripH - 22, 8); ctx.fill(); }
        var gb = ctx.createLinearGradient(x, 0, x + cw6, 0); gb.addColorStop(0, on ? "#c4503c" : "#c3cbd5"); gb.addColorStop(1, on ? "#8e2a1c" : "#9aa5b2"); ctx.fillStyle = gb; D.rr(ctx, x + cw6 * 0.3, bb - bh, cw6 * 0.4, bh, 3); ctx.fill();
        D.T(ctx, S.fmt(kj, 0), x + cw6 / 2, bb + 11, {s: 13, w: 800, c: on ? "#a3281a" : "#3d4b5e"});
        D.T(ctx, a[1], x + cw6 / 2, bb + 27, {s: 13, w: on ? 900 : 700, c: on ? "#13233a" : "#5f6b7a"});
        tabs.push({x: x, y: sy, w: cw6, h: stripH, i: j}); });
      /* info-bulle */
      if (tip && T - tip.at < 4){ var tw4 = Math.min(W - 12, D.tw(ctx, tip.txt, 12, 800) + 20), tx2 = D.cl(tip.x - tw4 / 2, 6, W - tw4 - 6), ty2 = Math.max(top + 80, tip.y - 40);
        D.card(ctx, tx2, ty2, tw4, 28, {r: 8, fill: "#13233a", stroke: false}); ctx.save(); ctx.beginPath(); ctx.rect(tx2, ty2, tw4, 28); ctx.clip(); D.T(ctx, tip.txt, tx2 + tw4 / 2, ty2 + 14.5, {s: 12, w: 800, c: "#fff"}); ctx.restore(); }
      else tip = null;
      ro.set(0, S.fmt(kJ, 0) + " kJ"); ro.set(1, S.fmt(o2, 1) + " L"); ro.set(2, S.fmt(glu, 0) + " g"); ro.set(3, S.fmt(kJ * hf, 0) + " kJ");
      nt.set(A[2].replace(/ \(.*/, "") + " pendant " + dur + " min pour " + m + " kg : " + S.fmt(kJ, 0) + " kJ, soit " + S.fmt(o2, 1) + " L de O₂ consommés par les cellules (" + S.fmt(vo2, 2) + " L par minute) et l'équivalent de " + S.fmt(glu, 0) + " g de glucose (≈ " + S.fmt(glu / 5, 0) + " morceaux de sucre de 5 g, ou " + S.fmt(kJ / 2250, 2) + " tablette de chocolat de 100 g). " + (i <= 1 ? "Au repos, il n'y a pas de travail mécanique : la quasi-totalité de cette énergie (≈ " + S.fmt(kJ, 0) + " kJ) devient de la chaleur." : "Environ les trois quarts (≈ " + S.fmt(kJ * 0.75, 0) + " kJ) deviennent de la chaleur, le reste fait bouger les muscles."), "ok");
    }
    k.draw(render);
    var L = k.loop(function(dt){ T += dt; chrono += dt; fade = Math.min(1, fade + dt);
      if (demo >= 0 && chrono > 7){ demo = (demo + 1) % ACT.length; ac.set(ACT[demo][0]); change(); }
      render(); });
    ac.set(ACT[2][0]); L.play();
  }
});

/* ===== 4 · Dette d'oxygène ===== */
SFA.sim({
  id:"b3-c06-dette-oxygene", ch:"c06", tag:"Modèle chiffré",
  titre:"Sprint, dette d'oxygène et acide lactique",
  resume:"Un sprint demande plus de O₂ que ce que le corps peut livrer : le manque est comblé sans O₂ (lactate), puis remboursé.",
  but:"Un coureur équipé d'un masque d'analyse des gaz se repose, sprinte puis récupère (temps accéléré). L'écran de l'analyseur trace le besoin en O₂ (pointillés) et le O₂ réellement consommé ; la loupe montre ses cellules musculaires, où le lactate (points verts) s'accumule. Règle l'intensité et la durée du sprint ; glisse sur l'écran pour revenir à un instant précis.",
  aRetenir:"Quand l'effort dépasse ce que les poumons, le cœur et le sang peuvent apporter en O₂, les muscles produisent une partie de l'énergie sans O₂ (fermentation lactique) : le lactate s'accumule, ce qui s'accompagne d'une fatigue. Après l'effort, la consommation de O₂ reste élevée un moment (la « dette d'oxygène ») : le lactate est éliminé et les réserves sont reconstituées. C'est pourquoi on reste essoufflé après l'arrivée.",
  piege:"Le lactate n'est pas un « déchet qui reste » : il est repris par le foie, le cœur et les muscles. Et la dette d'oxygène n'est pas due à un manque pendant la récupération, mais à ce qui s'est passé pendant l'effort. (Modèle simplifié : consommation maximale de O₂ de 3,0 L/min, 0,3 L/min au repos ; ici la dette rembourse exactement le déficit, alors qu'en réalité l'O₂ consommé après l'effort dépasse un peu le déficit.)",
  build:function(k,S){
    var D = window.B6S, F = window.B3F, mob = window.innerWidth < 760;
    var c = k.canvas(0, {ratio: mob ? Math.min(1.55, 610 / Math.max(300, window.innerWidth - 56)) : 1.04});
    var touched = false, auto = true, tSim = 0, T = 0, hold = 0, scrub = false, R = null, gx = null;
    function restart(){ R = run(); tSim = 0; hold = 0; auto = true; }
    var it = k.slider("Intensité du sprint (100 % = effort juste maximal en O₂)", 110, 250, 10, 200, "%", restart);
    var du = k.slider("Durée du sprint", 10, 120, 5, 40, "s", restart);
    k.button("▶ Rejouer la course", function(){ restart(); });
    var ro = k.readouts(["Déficit en O₂ (anaérobie)","Lactate maximal","Dette remboursée (O₂ en plus)","Retour du lactate sous 4 mmol/L"]);
    var nt = k.note("","");
    var REST = .3, VMAX = 3.0, T0 = 60;
    function run(){
      var dt = .5, out = [], v = REST, def = 0, lac = 1, t0 = T0, t1 = T0 + du.value, Dm = it.value/100*VMAX, tau = 30, tr = null, vEnd = 0, lEnd = 1, rep = 0, capped = false, kl = Math.LN2/20, i;
      for (i=0;i<=2400;i++){
        var t = i*dt, dem = (t>=t0 && t<t1) ? Dm : REST;
        if (t >= t0 && t < t1){
          v += (Math.min(Dm,VMAX)-v)*(1-Math.exp(-dt/tau)); def += Math.max(0,Dm-v)*dt/60;
          if (def > 5){ def = 5; capped = true; } lac = 1 + 3.5*def;
        } else if (t >= t1){
          if (tr === null){ vEnd = v; lEnd = lac; tr = Math.max(.5, def/Math.max(.05,vEnd-REST)); }
          v = REST + (vEnd-REST)*Math.exp(-(t-t1)/60/tr); rep += (v-REST)*dt/60;
          lac = 1 + (lEnd-1)*Math.exp(-kl*(t-t1)/60);
        }
        out.push([t/60,v,lac,dem]);
      }
      var back = lEnd>4 ? Math.log((lEnd-1)/3)/kl : 0;
      return {out:out, def:def, lmax:lEnd, rep:rep, back:back, capped:capped, t1:t1, tr:tr, Dm:Dm, vEnd:vEnd};
    }
    R = run();
    function tEnd(){ return Math.min(1200, Math.max(240, R.t1 + 180 * R.tr + 20)); }
    function f1(x){ return x.toFixed(1).replace(".", ","); }
    function f2(x){ return x.toFixed(2).replace(".", ","); }
    function at(t){ var i = Math.max(0, Math.min(R.out.length - 1, Math.round(t * 2))); return R.out[i]; }
    c.cv.style.touchAction = "pan-y";
    c.pointer(function(t, p){
      if (!gx) return;
      var inG = p.x > gx.L - 10 && p.x < gx.R + 10 && p.y > gx.T - 10 && p.y < gx.B + 16;
      if (t === "move"){ c.cv.style.cursor = inG ? "ew-resize" : "default"; return; }
      if (t === "down" && inG){ scrub = true; auto = false; touched = true; }
      if ((t === "down" || t === "drag") && scrub){ tSim = Math.max(0, Math.min(gx.TM, (p.x - gx.L) / (gx.R - gx.L) * gx.TM)); k.redraw(); }
      if (t === "up") scrub = false;
    });
    /* stade : piste en perspective, tribunes floues, défilement pendant le sprint */
    function stadium(ctx, W, H, y0, hy, off){
      var gs = ctx.createLinearGradient(0, y0, 0, hy); gs.addColorStop(0, "#bcd6ee"); gs.addColorStop(1, "#e6eef5"); ctx.fillStyle = gs; ctx.fillRect(0, y0, W, hy - y0);
      /* tribunes */
      var tb = hy - (hy - y0) * 0.55, gt = ctx.createLinearGradient(0, tb, 0, hy); gt.addColorStop(0, "#7d8796"); gt.addColorStop(1, "#5b6574"); ctx.fillStyle = gt; ctx.fillRect(0, tb, W, hy - tb);
      var cols = ["#c95a4a", "#e0b04a", "#4a7fc9", "#e8e8e8", "#5aa36e", "#a86ab8"];
      for (var r = 0; r < 5; r++){ var yy = tb + 6 + r * (hy - tb - 8) / 5; for (var x = -((off * 0.25) % 14) - 14; x < W + 14; x += 14){ var q = Math.abs(Math.floor((x + off * 0.25) / 14) * 7 + r * 3) % 6; ctx.fillStyle = cols[q]; ctx.globalAlpha = 0.55; ctx.beginPath(); ctx.arc(x + (r % 2) * 7, yy, 3.2, 0, 6.2832); ctx.fill(); ctx.globalAlpha = 1; } }
      ctx.fillStyle = "#e9ecef"; ctx.fillRect(0, hy - 6, W, 6);
      /* gazon puis piste */
      var py = hy + (H - hy) * 0.18, gg = ctx.createLinearGradient(0, hy, 0, py); gg.addColorStop(0, "#6c9a55"); gg.addColorStop(1, "#5d8c48"); ctx.fillStyle = gg; ctx.fillRect(0, hy, W, py - hy);
      var gp = ctx.createLinearGradient(0, py, 0, H); gp.addColorStop(0, "#b4523c"); gp.addColorStop(1, "#cf6a4e"); ctx.fillStyle = gp; ctx.fillRect(0, py, W, H - py);
      ctx.strokeStyle = "rgba(255,255,255,.85)"; for (var l = 0; l < 5; l++){ var ly = py + (H - py) * (Math.pow((l + 0.15) / 4.4, 1.25)); ctx.lineWidth = 1 + l * 0.5; ctx.beginPath(); ctx.moveTo(0, ly); ctx.lineTo(W, ly); ctx.stroke(); }
      /* repères au sol qui défilent */
      ctx.fillStyle = "rgba(255,255,255,.7)"; for (var m = -((off) % 160); m < W + 40; m += 160){ ctx.save(); ctx.translate(m, py + (H - py) * 0.52); ctx.transform(1, 0, -0.6, 1, 0, 0); ctx.fillRect(0, 0, 4, (H - py) * 0.2); ctx.restore(); }
      return py;
    }
    function loupe(ctx, x, y, r, st, tm){
      D.shadow(ctx, x + 4, y + r + 6, r * 0.8, 6, 0.25);
      ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.clip();
      var g = ctx.createLinearGradient(x - r, y - r, x + r, y + r); g.addColorStop(0, "#e9a3a0"); g.addColorStop(1, "#c96e6c"); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
      /* deux fibres musculaires striées et un capillaire entre elles */
      var fh = r * 0.62;
      [[y - r * 0.52], [y + r * 0.52]].forEach(function(q){ var fy = q[0], gf = ctx.createLinearGradient(0, fy - fh / 2, 0, fy + fh / 2); gf.addColorStop(0, "#f2b8b3"); gf.addColorStop(0.5, "#dc8580"); gf.addColorStop(1, "#b55a58");
        ctx.fillStyle = gf; D.rr(ctx, x - r - 10, fy - fh / 2, 2 * r + 20, fh, fh / 2); ctx.fill();
        ctx.strokeStyle = "rgba(120,40,45,.22)"; ctx.lineWidth = 1.4; for (var sx = x - r; sx < x + r; sx += 7){ ctx.beginPath(); ctx.moveTo(sx, fy - fh / 2 + 3); ctx.lineTo(sx + 1, fy + fh / 2 - 3); ctx.stroke(); }
        for (var mi = 0; mi < 3; mi++){ var mx = x - r * 0.6 + mi * r * 0.6, my = fy + (mi % 2 ? 4 : -5); ctx.fillStyle = "#a8484a"; ctx.beginPath(); ctx.ellipse(mx, my, 8, 4, 0.2, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "rgba(255,220,210,.6)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(mx - 5, my); ctx.quadraticCurveTo(mx, my - 3, mx + 5, my); ctx.stroke(); } });
      var gc = ctx.createLinearGradient(0, y - 9, 0, y + 9); gc.addColorStop(0, "#d24a3e"); gc.addColorStop(0.5, "#e86a5c"); gc.addColorStop(1, "#a8302a"); ctx.fillStyle = gc; ctx.fillRect(x - r, y - 8, 2 * r, 16);
      for (var b = 0; b < 6; b++){ var bx = x - r + ((tm * (20 + 60 * st.v / 3) + b * 2 * r / 6) % (2 * r)); ctx.fillStyle = "#b8231c"; ctx.beginPath(); ctx.ellipse(bx, y, 5, 3.4, 0, 0, 6.2832); ctx.fill(); }
      /* O₂ qui entre dans les fibres */
      var nO = Math.round(2 + 2 * st.v / 3);
      for (var o = 0; o < nO; o++){ var u = (tm * 0.7 + o / nO) % 1, side = o % 2 ? 1 : -1, ox = x - r * 0.8 + ((o * 37) % 100) / 100 * r * 1.6; D.ball(ctx, ox, y + side * (6 + u * r * 0.45), 2.6, "#4f86c0", 1 - u * 0.6); }
      /* lactate */
      var nL = Math.min(30, Math.round((st.lac - 1) * 2)), rnd = 0;
      for (var l = 0; l < nL; l++){ rnd = (l * 9301 + 49297) % 233280 / 233280; var rnd2 = (l * 4271 + 1237) % 1000 / 1000, side2 = l % 2 ? 1 : -1;
        var lx = x - r * 0.9 + rnd * r * 1.8 + Math.sin(tm * 2 + l) * 2, ly = y + side2 * (r * 0.32 + rnd2 * r * 0.42) + Math.cos(tm * 2.3 + l) * 2;
        D.ball(ctx, lx, ly, 3, "#7f9e4a"); }
      ctx.restore();
      ctx.strokeStyle = "#5d6670"; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.stroke(); ctx.strokeStyle = "rgba(255,255,255,.6)"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(x, y, r - 3, 3.6, 4.6); ctx.stroke();
    }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, TM = tEnd() / 60, tm = tSim / 60, cur = at(tSim), v = cur[1], lac = cur[2], dem = cur[3];
      var ph = tSim < T0 ? 0 : tSim < R.t1 ? 1 : 2;
      c.clear();
      /* ---------- écran de l'analyseur (en haut) ---------- */
      var sx = 8, sy = 8, sw = W - 16, sh = mob ? 150 : 140;
      D.card(ctx, sx, sy, sw, sh, {r: 12, fill: "#1d2633", stroke: false, sa: 0.3});
      var L = sx + 34, Rr = sx + sw - 14, Tt = sy + 30, Bb = sy + sh - 24, ymax = Math.max(4, Math.ceil(R.Dm + 0.5));
      gx = {L: L, R: Rr, T: Tt, B: Bb, TM: tEnd()};
      var X = function(m){ return L + m / TM * (Rr - L); }, Y = function(q){ return Bb - q / ymax * (Bb - Tt); };
      D.T(ctx, mob ? "Analyseur de gaz · O₂ (L/min)" : "Analyseur de gaz · O₂ consommé (L/min)", sx + 12, sy + 14, {s: 12, w: 800, c: "#cfe0f0", a: "left"});
      ctx.strokeStyle = "rgba(255,255,255,.08)"; ctx.lineWidth = 1; for (var gy = 0; gy <= ymax; gy++){ ctx.beginPath(); ctx.moveTo(L, Y(gy)); ctx.lineTo(Rr, Y(gy)); ctx.stroke(); if (gy % (ymax > 5 ? 3 : 2) === 0) D.T(ctx, String(gy), L - 6, Y(gy), {s: 12, w: 700, c: "#8ea3b8", a: "right"}); }
      var stepM = TM > 12 ? 4 : TM > 6 ? 2 : 1; for (var gm = 0; gm <= TM + 1e-6; gm += stepM){ if (X(gm) > Rr - 30) continue; D.T(ctx, String(gm), X(gm), Bb + 12, {s: 12, w: 700, c: "#8ea3b8"}); }
      D.T(ctx, "min", Rr, Bb + 12, {s: 12, w: 700, c: "#8ea3b8", a: "right"});
      ctx.save(); ctx.setLineDash([2, 4]); ctx.strokeStyle = "rgba(200,215,230,.5)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(L, Y(REST)); ctx.lineTo(Rr, Y(REST)); ctx.stroke(); ctx.restore();
      D.T(ctx, "repos", Rr - 4, Y(REST) - 8, {s: 12, w: 700, c: "#a9bccf", a: "right"});
      /* aires : déficit (orange) et dette (bleu) jusqu'à l'instant affiché */
      var o = R.out, j, nUp = Math.min(o.length - 1, Math.round(tSim * 2));
      ctx.save(); ctx.beginPath(); ctx.rect(L, Tt - 4, Rr - L, Bb - Tt + 8); ctx.clip();
      ctx.fillStyle = "rgba(240,150,60,.38)"; ctx.beginPath(); var first = true;
      for (j = T0 * 2; j <= Math.min(nUp, Math.round(R.t1 * 2)); j++){ var p = o[j]; if (first){ ctx.moveTo(X(p[0]), Y(p[3])); first = false; } else ctx.lineTo(X(p[0]), Y(p[3])); }
      for (j = Math.min(nUp, Math.round(R.t1 * 2)); j >= T0 * 2; j--) ctx.lineTo(X(o[j][0]), Y(o[j][1]));
      if (!first) ctx.fill();
      if (nUp > T0 * 2){ ctx.fillStyle = "rgba(80,150,230,.28)"; ctx.beginPath(); ctx.moveTo(X(T0 / 60), Y(0)); for (j = T0 * 2; j <= Math.min(nUp, Math.round(R.t1 * 2)); j++) ctx.lineTo(X(o[j][0]), Y(o[j][1])); ctx.lineTo(X(o[Math.min(nUp, Math.round(R.t1 * 2))][0]), Y(0)); ctx.closePath(); ctx.fill(); }
      if (nUp > R.t1 * 2){ ctx.fillStyle = "rgba(80,150,230,.42)"; ctx.beginPath(); ctx.moveTo(X(R.t1 / 60), Y(REST)); for (j = Math.round(R.t1 * 2); j <= nUp; j++) ctx.lineTo(X(o[j][0]), Y(o[j][1])); ctx.lineTo(X(o[nUp][0]), Y(REST)); ctx.closePath(); ctx.fill(); }
      /* besoin (pointillés) et consommation */
      ctx.setLineDash([5, 4]); ctx.strokeStyle = "#f3c37a"; ctx.lineWidth = 1.8; ctx.beginPath(); for (j = 0; j <= nUp; j += 2){ var pd = o[j]; if (j) ctx.lineTo(X(pd[0]), Y(pd[3])); else ctx.moveTo(X(pd[0]), Y(pd[3])); } ctx.stroke(); ctx.setLineDash([]);
      ctx.strokeStyle = "#7fd0ff"; ctx.lineWidth = 2.6; ctx.beginPath(); for (j = 0; j <= nUp; j += 2){ var pc = o[j]; if (j) ctx.lineTo(X(pc[0]), Y(pc[1])); else ctx.moveTo(X(pc[0]), Y(pc[1])); } ctx.stroke();
      ctx.restore();
      var hx = X(tm); D.ball(ctx, hx, Y(v), 5, "#7fd0ff"); ctx.strokeStyle = "rgba(255,255,255,.35)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(hx, Tt - 4); ctx.lineTo(hx, Bb); ctx.stroke();
      /* valeurs dans les aires */
      var defNow = 0, repNow = 0; for (j = 1; j <= nUp; j++){ var pp = o[j]; if (pp[0] * 60 >= T0 && pp[0] * 60 < R.t1) defNow += Math.max(0, pp[3] - pp[1]) * 0.5 / 60; else if (pp[0] * 60 >= R.t1) repNow += (pp[1] - REST) * 0.5 / 60; }
      if (R.capped) defNow = Math.min(defNow, 5);
      function dl(txt, x, y, col, al){ var w = D.tw(ctx, txt, 13, 800) + 10, x0 = al === "right" ? x - w : al === "left" ? x : x - w / 2; x0 = Math.max(L + 2, Math.min(Rr - w, x0)); ctx.fillStyle = "rgba(29,38,51,.92)"; D.rr(ctx, x0, y - 10, w, 20, 5); ctx.fill(); D.T(ctx, txt, x0 + w / 2, y, {s: 13, w: 800, c: col}); }
      if (ph >= 1) dl("besoin " + f1(R.Dm) + " L/min", X(R.t1 / 60) + 8, Y(R.Dm), "#f3c37a", "left");
      if (ph >= 1) dl("déficit " + f1(defNow) + " L", X(T0 / 60) - 6, Y((R.Dm + 2.6) / 2), "#f6b66a", "right");
      if (ph === 2){ dl((mob ? "dette : " : "dette remboursée : ") + f1(repNow) + " L sur " + f1(R.def) + " L", Rr, Y(Math.min(ymax * 0.6, R.vEnd + 1.1)), "#9fd2ff", "right"); }
      /* ---------- stade ---------- */
      var y0 = sy + sh + 6, hy = y0 + (H - y0) * (mob ? 0.2 : 0.24);
      var off = 0; if (tSim > T0){ var ts = Math.min(tSim, R.t1) - T0; off = ts * 7.5 * 9; }
      var py = stadium(ctx, W, H, y0, hy, off);
      /* coureur */
      var gyr = H - (mob ? 22 : 14), h = (gyr - y0) * (mob ? 0.82 : 0.9), cx0 = mob ? W * 0.3 : W * 0.4, J, phase = T * 2.3 * 6.2832;
      var exc = Math.max(0, Math.min(1, (v - REST) / Math.max(0.1, R.vEnd - REST))), br = 0.25 + 1.6 * (v - REST) / 2.7;
      var st = {v: v, lac: lac};
      D.shadow(ctx, cx0, gyr, h * 0.22, h * 0.035, 0.35);
      if (ph === 1){
        var duty = 0.34, Sx = 0.22 * h, lift = 0.18 * h, hyy = gyr - 0.03 * h - 0.45 * h - 0.02 * h * Math.cos(2 * phase), hip = [cx0, hyy];
        var axOf = function(ps){ ps = ((ps % 6.2832) + 6.2832) % 6.2832; if (ps < 6.2832 * duty) return 0.8 - 1.8 * ps / (6.2832 * duty); var u2 = (ps - 6.2832 * duty) / (6.2832 * (1 - duty)); return -1 + 1.8 * u2 * u2 * (3 - 2 * u2); };
        J = F.pose({x: hip[0], y: hip[1], h: h, torso: 0.22, head: -0.12, armN: [-0.9 * axOf(phase), 1.45], armF: [-0.9 * axOf(phase + Math.PI), 1.45]});
        [["N", phase], ["F", phase + Math.PI]].forEach(function(q){ var ps = ((q[1] % 6.2832) + 6.2832) % 6.2832, ax, ay, ft;
          if (ps < 6.2832 * duty){ var u = ps / (6.2832 * duty); ax = Sx * (0.8 - 1.8 * u); ay = gyr - 0.03 * h; ft = [J.L.ft, 0.004 * h]; }
          else { var u2 = (ps - 6.2832 * duty) / (6.2832 * (1 - duty)), e = u2 * u2 * (3 - 2 * u2); ax = -Sx + 1.8 * Sx * e; ay = gyr - 0.03 * h - lift * Math.sin(Math.PI * u2); var fa = -0.6 * Math.sin(Math.PI * u2); ft = [J.L.ft * Math.cos(fa), -J.L.ft * Math.sin(fa)]; }
          var an = [hip[0] + ax, ay]; J["k" + q[0]] = F.ik(hip[0], hip[1], an[0], an[1], J.L.th, J.L.sn, 1, -0.3); J["a" + q[0]] = an; J["t" + q[0]] = [an[0] + ft[0], an[1] + ft[1]]; });
      } else if (ph === 2 && exc > 0.45){
        /* plié en deux, mains posées sur les genoux, souffle court */
        var bob = Math.sin(T * 6.2832 * br * 0.5) * 0.008 * h, hip2 = [cx0 - 0.09 * h, gyr - 0.03 * h - 0.43 * h + bob], aN2 = [cx0 + 0.04 * h, gyr - 0.03 * h], aF2 = [cx0 - 0.03 * h, gyr - 0.03 * h];
        J = F.pose({x: hip2[0], y: hip2[1], h: h, torso: 1.0 + Math.sin(T * 6.2832 * br * 0.5) * 0.025, head: -0.8});
        J.kN = F.ik(hip2[0], hip2[1], aN2[0], aN2[1], J.L.th, J.L.sn, 1, 0); J.aN = aN2; J.tN = [aN2[0] + J.L.ft, aN2[1] + 0.004 * h];
        J.kF = F.ik(hip2[0], hip2[1], aF2[0], aF2[1], J.L.th, J.L.sn, 1, 0); J.aF = aF2; J.tF = [aF2[0] + J.L.ft, aF2[1] + 0.004 * h];
        var onThigh = function(k){ var dx = k[0] - hip2[0], dy = k[1] - hip2[1], Lt = Math.hypot(dx, dy); return [hip2[0] + dx * 0.86 - dy / Lt * 0.05 * h, hip2[1] + dy * 0.86 + dx / Lt * 0.05 * h]; };
        J.wN = onThigh(J.kN); J.eN = F.ik(J.sho[0], J.sho[1], J.wN[0], J.wN[1], J.L.ua, J.L.fa, -1, 0);
        J.wF = onThigh(J.kF); J.eF = F.ik(J.sho[0], J.sho[1], J.wF[0], J.wF[1], J.L.ua, J.L.fa, -1, 0); J.bent = true;
      } else {
        var hip3 = [cx0, gyr - 0.03 * h - 0.492 * h];
        J = F.pose({x: hip3[0], y: hip3[1], h: h, torso: 0.02, head: 0, armN: [0.06, 0.25 + 0.05 * Math.sin(T * 3)], armF: [0.1, 0.3], footN: 0.02, footF: 0.02});
      }
      var bph = T * 6.2832 * br * 0.5;
      F.draw(ctx, J, {shirt: "#2f5d8a", shorts: "#1f2733", mask: true, pack: "#3c4654", farArmOff: J.bent ? 0 : 0.028, over: function(cx, JJ){
        var lu = F.at(JJ, 0.7, 0), s2 = 1 + 0.09 * Math.sin(bph) * Math.min(1, br), gl = cx.createRadialGradient(lu[0], lu[1] - h * 0.02, 1, lu[0], lu[1], h * 0.09);
        gl.addColorStop(0, "rgba(255,205,205,.85)"); gl.addColorStop(1, "rgba(200,90,100,.75)"); cx.fillStyle = gl; cx.beginPath(); cx.ellipse(lu[0], lu[1], h * 0.045 * s2, h * 0.082 * s2, JJ.t, 0, 6.2832); cx.fill();
        cx.strokeStyle = "rgba(150,60,70,.5)"; cx.lineWidth = 1; cx.stroke();
        var th = [(JJ.hip[0] + JJ.kN[0]) / 2, (JJ.hip[1] + JJ.kN[1]) / 2], a = Math.atan2(JJ.kN[1] - JJ.hip[1], JJ.kN[0] - JJ.hip[0]), m = Math.min(1, (lac - 1) / 10);
        var gm = cx.createRadialGradient(th[0], th[1], 1, th[0], th[1], h * 0.12); gm.addColorStop(0, "rgba(225,90,60," + (0.25 + 0.45 * m) + ")"); gm.addColorStop(1, "rgba(225,90,60,0)");
        cx.fillStyle = gm; cx.beginPath(); cx.ellipse(th[0], th[1], h * 0.12, h * 0.045, a, 0, 6.2832); cx.fill();
        st.th = th; st.head = JJ.head; }});
      /* buée de la respiration */
      var nb = 3, hd = st.head; for (var b = 0; b < nb; b++){ var u = ((bph / 6.2832 + b / nb) % 1); ctx.save(); ctx.globalAlpha = 0.35 * (1 - u) * Math.min(1, 0.3 + br); ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(hd[0] + h * 0.09 + u * h * 0.12, hd[1] + h * 0.03 - u * h * 0.03, 3 + u * 8, 0, 6.2832); ctx.fill(); ctx.restore(); }
      /* loupe sur la cuisse */
      var lr = mob ? Math.min(66, W * 0.18) : Math.min(84, W * 0.16), lxp = W - lr - (mob ? 12 : 22), lyp = mob ? y0 + lr + 70 : y0 + lr + 70;
      ctx.strokeStyle = "rgba(29,42,58,.4)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(st.th[0], st.th[1]); ctx.lineTo(lxp - lr * 0.95, lyp + lr * 0.3); ctx.stroke();
      loupe(ctx, lxp, lyp, lr, st, T);
      F.lab(ctx, "cellules musculaires", lxp, lyp + lr + 15, {});
      var lgx = lxp - lr; var w1 = F.lab(ctx, "lactate", lgx, lyp + lr + 43, {a: "left", dot: "#7f9e4a"}).w; F.lab(ctx, "O₂", lgx + w1 + 6, lyp + lr + 43, {a: "left", dot: "#4f86c0"});
      /* grands chiffres */
      var bx0 = mob ? 10 : W * 0.5, by0 = y0 + 12, bw0 = mob ? W * 0.5 : lxp - lr - W * 0.5 - 14;
      D.card(ctx, lxp - lr - 6, lyp - lr - 54, lr * 2 + 12, 44, {r: 10, fill: "rgba(255,255,255,.92)", stroke: false});
      D.T(ctx, "lactate", lxp - lr + 6, lyp - lr - 42, {s: 12, w: 800, c: "#5f6b7a", a: "left"});
      D.T(ctx, f1(lac) + " mmol/L", lxp - lr + 6, lyp - lr - 23, {s: mob ? 17 : 19, w: 800, c: "#55801a", a: "left"});
      var phTxt = ph === 0 ? "repos" : ph === 1 ? "sprint !" : "récupération", mm = Math.floor(tSim / 60), ss = Math.floor(tSim % 60);
      D.card(ctx, 10, y0 + 8, mob ? 150 : 172, 50, {r: 10, fill: "rgba(255,255,255,.92)", stroke: false});
      D.T(ctx, phTxt + " · " + mm + " min " + (ss < 10 ? "0" : "") + ss + " s", 20, y0 + 21, {s: 12, w: 800, c: ph === 1 ? "#a3281a" : "#5f6b7a", a: "left"});
      D.T(ctx, "O₂ : " + f2(v) + " L/min", 20, y0 + 43, {s: mob ? 17 : 19, w: 800, c: "#1f5fa8", a: "left"});
      if (!touched && !mob) D.T(ctx, "glisse sur l'écran pour choisir l'instant", Rr, sy + 14, {s: 12, w: 700, c: "#a9bccf", a: "right"});
      ro.set(0, S.fmt(R.def, 1) + " L"); ro.set(1, S.fmt(R.lmax, 1) + " mmol/L"); ro.set(2, S.fmt(R.rep, 1) + " L"); ro.set(3, R.back <= 0 ? "immédiat" : "≈ " + S.fmt(R.back, 0) + " min");
      nt.set((R.capped ? "Déficit maximal atteint (≈ 5 L) : épuisement. Aucun humain ne peut maintenir cette intensité aussi longtemps. " : "") + "Pendant le sprint, le besoin (" + S.fmt(R.Dm, 1) + " L/min) dépasse ce que le corps peut livrer (3,0 L/min au plus, atteint progressivement) : il manque " + S.fmt(R.def, 1) + " L de O₂, compensés par la fermentation lactique (lactate jusqu'à " + S.fmt(R.lmax, 1) + " mmol/L). Après l'arrivée, le coureur reste essoufflé : il consomme " + S.fmt(R.rep, 1) + " L de O₂ en plus du repos, c'est la dette d'oxygène. Le lactate redescend sous 4 mmol/L " + (R.back <= 0 ? "aussitôt." : "en ≈ " + S.fmt(R.back, 0) + " min."), R.capped ? "warn" : "ok");
    }
    k.draw(render);
    var Lp = k.loop(function(dt){ T += dt;
      if (auto){ var rate = tSim < T0 ? 14 : tSim < R.t1 ? 5 : 36; if (tSim >= tEnd()){ hold += dt; if (hold > 2.5){ tSim = 0; hold = 0; } } else tSim = Math.min(tEnd(), tSim + dt * rate); }
      render(); });
    Lp.play();
  }
});
})();
