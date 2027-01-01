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
function es(T){ return .6108*Math.exp(17.27*T/(T+237.3)); }

/* ===== 1 · Coupe de feuille ===== */
/* <v8 b3-c07-coupe-feuille> */
(function(){
var D = SFA.LX8;
/* refonte vague 8 (31/12/2026) : une vraie coupe de feuille (cellules, chloroplastes, nervure) ; la lumière s'éteint en descendant, l'eau, le CO₂, le dioxygène et les sucres suivent leur trajet, le stomate s'ouvre et se ferme */
SFA.sim({
  id: "b3-c07-coupe-feuille", ch: "c07", tag: "Classique · tombe souvent",
  titre: "Coupe de feuille : à chaque tissu sa fonction",
  resume: "Lumière, eau, CO₂, dioxygène, sucres : suis leur trajet dans une feuille coupée, tissu par tissu, et ouvre le stomate.",
  but: "Clique un tissu de la coupe : son nom, son rôle et la part de lumière qu'il capte. En bas à gauche, attrape la poignée du stomate et ouvre-le ou ferme-le : regarde ce qui entre et ce qui sort.",
  aRetenir: "Épiderme supérieur transparent (protège, laisse passer la lumière) ; parenchyme palissadique : cellules allongées et serrées, riches en chloroplastes, là où l'essentiel de la lumière est capté ; parenchyme lacuneux : cellules espacées, l'air circule entre elles ; épiderme inférieur : stomates (le CO₂ entre, le dioxygène et la vapeur d'eau sortent) ; nervures : xylème (eau et sels minéraux) et phloème (sève élaborée : sucres).",
  piege: "Un stomate n'est pas un poil ni un trou fixe : c'est une ouverture entre deux cellules de garde, qui s'ouvre et se ferme. Le xylème amène l'eau (sève brute) vers la feuille ; le phloème emporte les sucres fabriqués. (Épaisseurs et absorption : ordres de grandeur d'une feuille de hêtre.)",
  build: function(k, S){
    var c = k.canvas(620, {studio: true}), V = D.view(c, 620), tick = D.clock(), GE = {}, TF = 28.6, PI = Math.PI, SC = 1.3, HF = 260;
    var TS = [{id: "epi", n: "Épiderme supérieur", s: ["épiderme", "supérieur"], y0: 0, y1: 22, a: 0.001, r: "transparent, il laisse passer la lumière ; sa cuticule de cire retient l'eau.", c: "#7a6a1c", h: "transparent, sous une cuticule de cire"},
      {id: "pal", n: "Parenchyme palissadique", s: ["parenchyme", "palissadique"], y0: 22, y1: 100, a: 0.0151, r: "cellules serrées, pleines de chloroplastes : l'essentiel de la photosynthèse.", c: "#1f7a3a", h: "cellules serrées, pleines de chloroplastes"},
      {id: "lac", n: "Parenchyme lacuneux", s: ["parenchyme", "lacuneux"], y0: 100, y1: 180, a: 0.008, r: "cellules espacées : l'air circule entre elles et amène le CO₂.", c: "#4d7d1e", h: "cellules espacées, l'air circule entre elles"},
      {id: "epb", n: "Épiderme inférieur", s: ["épiderme", "inférieur"], y0: 180, y1: 200, a: 0.001, r: "percé de stomates : le CO₂ entre, le dioxygène et la vapeur d'eau sortent.", c: "#0f7a5c", h: "percé de stomates"},
      {id: "ner", n: "Nervure", s: ["nervure"], y0: 0, y1: 0, a: 0, r: "le xylème apporte l'eau et les sels ; le phloème emporte les sucres.", c: "#1a5fa8", h: "xylème en haut, phloème en bas"}];
    var st = {T: 0, hl: 1, d: 200, drag: false, fx: {h: 1, c: 1, o: 1, s: 1}, sol: 1};
    var sel = k.seg("Tissu", [["epi", "Épiderme sup."], ["pal", "Palissadique"], ["lac", "Lacuneux"], ["epb", "Épiderme inf."], ["ner", "Nervure"]], "pal", stop);
    var ou = k.slider("Ouverture du stomate", 0, 100, 10, 80, "%", stop), ec = k.slider("Éclairement (plein soleil = 100 %)", 10, 100, 5, 100, "%", stop);
    var demo = D.demo(k, start), ro = k.readouts(["Lumière qui arrive au tissu", "Lumière absorbée dans le tissu", "Lumière qui traverse la feuille"]), nt = D.note(k);
    function stop(){ if (demo.on){ demo.stop(); ou.set(Math.round(ou.value / 10) * 10); } st.hl = 1; st.d = 200; st.sol = 1; st.fx = {h: 1, c: 1, o: 1, s: 1}; }
    function start(){ ec.set(100); drive(0); }
    function tis(id){ return TS.filter(function(q){ return q.id === id; })[0]; }
    function reste(z){ var I = 1; TS.forEach(function(q){ I *= Math.exp(-q.a * Math.max(0, Math.min(z, q.y1) - q.y0)); }); return I; }
    function pct(v){ return D.fx(v, v < 1 ? 1 : 0) + " %"; }
    function e(t, a, b){ return D.ease(D.u(t, a, b)); }
    var REP = [[0, "epi", 0], [1.6, "epi", 1], [4.4, "pal", 1], [7.6, "ner", 1], [10.2, "epb", 1], [13.2, "lac", 1], [16.2, "pal", 0], [19.2, "epb", 0], [22.2, "ner", 1], [25.2, "epb", 1]];
    function drive(t){ var r = D.titre(t, REP); sel.set(r[1]); st.hl = r[2] * D.u(t, r[0], r[0] + 0.4) * (t < 25.2 ? 1 : 0.5); st.sol = D.u(t, 0.3, 1); st.d = 22 * D.u(t, 1, 1.6) + 78 * e(t, 3.5, 4.4) + 100 * e(t, 4.7, 5.8);
      ou.set(100 * 0.9 * (e(t, 10, 11) - e(t, 25, 26))); st.fx = {h: D.u(t, 7.2, 7.8), c: D.u(t, 10.6, 11), o: D.u(t, 15.6, 16.2), s: D.u(t, 21.6, 22.2), v: D.u(t, 18.6, 19.2)}; }
    function titre(t){ return D.titre(t, [[0, "Que fait chaque tissu ?", ["une feuille coupée : 0,2 mm d'épaisseur"]],
      [1.6, [["Épiderme : laisse passer 98 %", "#a85a00"]], ["il est transparent, sous une cuticule de cire", "transparent, sous sa cuticule de cire"]],
      [4.4, [["Palissadique : capte 68 %", D.GREEN]], ["cellules serrées, pleines de chloroplastes : la photosynthèse", "cellules serrées, pleines de chloroplastes"]],
      [7.6, [["Xylème : l'eau arrive", D.BLUE]], ["par la nervure : la sève brute vient des racines", "la sève brute vient des racines"]],
      [10.2, "Le stomate s'ouvre : CO₂ entre", ["deux cellules de garde, dans l'épiderme inférieur", "deux cellules de garde s'écartent"]],
      [13.2, "Lacuneux : l'air circule", ["le CO₂ passe entre les cellules, jusqu'en haut", "le CO₂ passe entre les cellules"]],
      [16.2, [["Le dioxygène ressort", D.RED]], ["lumière + eau + CO₂ donnent sucres + dioxygène", "la photosynthèse le fabrique"]],
      [19.2, [["La vapeur d'eau sort aussi", D.BLUE]], ["la feuille transpire : l'eau monte dans la plante", "la feuille transpire"]],
      [22.2, [["Phloème : il emporte les sucres", "#a85a00"]], ["la sève élaborée nourrit toute la plante"]],
      [25.2, "Stomate fermé : plus de CO₂", ["l'eau est gardée, mais la photosynthèse ralentit"]]]); }
    /* ---- géométrie de la coupe (repère : coin haut gauche de la feuille) ---- */
    function geo(W){ var large = W >= 460, x0 = large ? 112 : 11, x1 = W - 72, w = x1 - x0, xs = Math.round(w * (large ? 0.3 : 0.29)), xv = Math.round(w * (large ? 0.76 : 0.76)); return {W: W, large: large, x0: x0, x1: x1, w: w, y0: 150, xs: xs, xv: xv, yv: 177, rv: 37}; }
    function voies(g){ var s = g.xs, v = g.xv; return {co: [[[s - 40, 338], [s - 12, 292], [s - 1, 258], [s - 3, 226], [s - 24, 196], [s - 22, 160], [s - 25, 128], [s - 26, 88]], [[s - 22, 344], [s - 6, 296], [s, 258], [s + 2, 226], [s + 24, 200], [s + 26, 162], [s + 25, 128], [s + 25, 74]]],
      ox: [[[s - 8, 66], [s - 8, 128], [s - 22, 160], [s - 24, 194], [s - 2, 226], [s + 1, 258], [s + 8, 292], [s + 20, 340]], [[s + 42, 96], [s + 42, 128], [s + 26, 162], [s + 24, 200], [s + 3, 226], [s + 1, 258], [s + 14, 290], [s + 40, 338]]],
      va: [[[v - 17, 166], [v - 44, 172], [s + 62, 182], [s + 40, 206], [s + 8, 226], [s + 2, 258], [s + 26, 290], [s + 76, 326]]], ph: [[[v - 10, 160], [v - 30, 138], [v - 38, 112], [v - 36, 80]], [[v + 10, 160], [v + 26, 138], [v + 32, 112], [v + 30, 84]]],
      su: [[[v - 54, 80], [v - 52, 118], [v - 36, 152], [v - 24, 188], [v - 6, 196]], [[v + 46, 84], [v + 44, 120], [v + 32, 156], [v + 22, 188], [v + 6, 197]]]}; }
    function rng(s){ return function(){ s = (s * 48271) % 2147483647; return s / 2147483647; }; }
    function dPoly(P, x, y){ var b = 1e9, i; for (i = 1; i < P.length; i++){ var a = P[i - 1], q = P[i], dx = q[0] - a[0], dy = q[1] - a[1], u = D.clamp(((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy), 0, 1); b = Math.min(b, Math.hypot(a[0] + u * dx - x, a[1] + u * dy - y)); } return b; }
    /* ---- cellules ---- */
    function chl(ctx, x, y, rx, ry, an){ ctx.save(); ctx.translate(x, y); ctx.rotate(an); ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, 0, 7); ctx.fillStyle = "#3c9444"; ctx.fill(); ctx.lineWidth = 0.9; ctx.strokeStyle = "#1f5c2d"; ctx.stroke(); ctx.beginPath(); ctx.ellipse(-rx * 0.15, -ry * 0.25, rx * 0.55, ry * 0.4, 0, 0, 7); ctx.fillStyle = "rgba(190,232,150,.75)"; ctx.fill(); ctx.restore(); }
    function noyau(ctx, x, y, r){ D.disc(ctx, x, y, r, "#8d7bb0"); D.disc(ctx, x + r * 0.2, y + r * 0.2, r * 0.42, "#54407f"); }
    function epid(ctx, x, y, w, h, bas, R){ ctx.beginPath(); var b = bas ? 1 : -1; D.rr(ctx, x + 0.8, y + 0.8, w - 1.6, h - 1.6, 6); ctx.fillStyle = D.lin(ctx, 0, y, 0, y + h, [[0, "#f3f9ee"], [1, "#dcecd3"]]); ctx.fill(); ctx.strokeStyle = "#7d9c72"; ctx.lineWidth = 1.7; ctx.stroke(); D.rr(ctx, x + 4.5, y + 4.5, w - 9, h - 9, 5); ctx.fillStyle = "rgba(200,226,238,.55)"; ctx.fill(); noyau(ctx, x + w * (0.25 + 0.5 * R()), y + h / 2 + b * (h / 2 - 6.5), 3.2); }
    function palis(ctx, x, y, w, h, R){ D.rr(ctx, x + 0.6, y, w - 1.2, h, w * 0.46); ctx.fillStyle = D.lin(ctx, x, 0, x + w, 0, [[0, "#b9dc9e"], [0.4, "#dcf0c6"], [1, "#a6cf8c"]]); ctx.fill(); ctx.strokeStyle = "#42794a"; ctx.lineWidth = 1.5; ctx.stroke(); D.rr(ctx, x + w * 0.36, y + 11, w * 0.28, h - 22, w * 0.14); ctx.fillStyle = "rgba(240,249,240,.85)"; ctx.fill();
      var n = Math.floor((h - 12) / 9.2), i, xx; for (i = 0; i < n; i++) [-1, 1].forEach(function(s){ xx = x + w / 2 + s * (w / 2 - 4.1); chl(ctx, xx, y + 9 + i * 9.2 + (s > 0 ? 3 : 0) + R() * 1.6, 2.6, 4.1, (R() - 0.5) * 0.3); }); chl(ctx, x + w / 2, y + 4.6, 4, 2.5, 0); chl(ctx, x + w / 2, y + h - 4.6, 4, 2.5, 0); noyau(ctx, x + w / 2, y + h * (0.35 + 0.3 * R()), 2.9); }
    function lacun(ctx, x, y, r, R){ var n = 3 + Math.floor(R() * 3), f = R() * 6.3, f2 = R() * 6.3, P = [], i, a, q; for (i = 0; i < 28; i++){ a = i / 28 * 2 * PI; q = r * (1 + 0.17 * Math.cos(n * a + f) + 0.08 * Math.cos(2 * a + f2)); P.push([x + q * Math.cos(a) * 1.06, y + q * Math.sin(a) * 0.96]); }
      function tr(m){ ctx.beginPath(); for (i = 0; i <= 28; i++){ var p = P[i % 28], z = P[(i + 1) % 28], X = function(v){ return x + (v - x) * m; }, Y = function(v){ return y + (v - y) * m; }; if (!i) ctx.moveTo(X((p[0] + z[0]) / 2), Y((p[1] + z[1]) / 2)); else ctx.quadraticCurveTo(X(p[0]), Y(p[1]), X((p[0] + z[0]) / 2), Y((p[1] + z[1]) / 2)); } ctx.closePath(); }
      ctx.save(); ctx.shadowColor = "rgba(20,60,30,.3)"; ctx.shadowBlur = 3; ctx.shadowOffsetY = 1; tr(1); ctx.fillStyle = D.rad(ctx, x - r * 0.3, y - r * 0.4, 1, r * 1.3, [[0, "#e3f3d0"], [1, "#a9d190"]]); ctx.fill(); ctx.restore(); ctx.strokeStyle = "#4d8450"; ctx.lineWidth = 1.5; ctx.stroke(); tr(0.52); ctx.fillStyle = "rgba(240,249,240,.8)"; ctx.fill(); var nc = Math.max(4, Math.round(r * 0.4)); for (i = 0; i < nc; i++){ q = P[Math.floor(i / nc * 28)]; chl(ctx, x + (q[0] - x) * 0.76, y + (q[1] - y) * 0.76, 3.7, 2.4, Math.atan2(q[1] - y, q[0] - x) + PI / 2); } noyau(ctx, x + r * 0.3 * Math.cos(f), y + r * 0.3 * Math.sin(f), 3); }
    /* coupe fixe, préparée une fois par largeur */
    var CA = {}; function coupe(g, ech, dk){ var key = Math.round(g.w) + "|" + ech.toFixed(2) + "|" + dk; if (CA.key === key) return CA.q; var q = document.createElement("canvas"), ctx = q.getContext("2d"), R = rng(4211), x, i, j, W = g.w, VO = voies(g); q.width = Math.ceil(W * ech); q.height = Math.ceil((HF + 14) * ech); ctx.scale(ech, ech); ctx.translate(0, 8);
      ctx.fillStyle = dk ? "#24443a" : "#e7f3ec"; ctx.fillRect(0, 10, W, HF - 20);
      /* épiderme supérieur et cuticule */
      for (x = -8; x < W; ){ var lw = 27 + R() * 11; epid(ctx, x, 0, lw, 28.6, false, R); x += lw; } ctx.beginPath(); ctx.moveTo(0, 1.5); ctx.lineTo(0, -4.5); for (x = 0; x <= W; x += 6) ctx.lineTo(x, -4.6 + 0.8 * Math.sin(x * 0.19)); ctx.lineTo(W, 1.5); ctx.closePath(); ctx.fillStyle = D.lin(ctx, 0, -5, 0, 2, [[0, "#f6e3a1"], [1, "#d9b75c"]]); ctx.fill(); ctx.strokeStyle = "#a5842f"; ctx.lineWidth = 0.9; ctx.stroke();
      /* lacuneux, d'abord les cellules du fond (plus sombres), puis devant ; on laisse libres la nervure, la chambre et le trajet des gaz */
      var ga = VO.co.concat(VO.ox), LC = []; [17.5, 14, 11, 8.6].forEach(function(mn){ for (i = 0; i < 900; i++){ var X = -12 + R() * (W + 24), Y = 128 + R() * 108, r = Math.min(19.5, Y - 126, 238 - Y, Math.hypot(X - g.xv, Y - g.yv) - g.rv - 1); if (r < mn) continue; ga.forEach(function(P){ r = Math.min(r, dPoly(P, X, Y) - 5.5); }); if (Y > 165) r = Math.min(r, Math.hypot((X - g.xs) / 1.15, Y - 238) - 25); LC.forEach(function(z){ r = Math.min(r, Math.hypot(X - z[0], Y - z[1]) - z[2] + 0.5); }); if (r >= mn) LC.push([X, Y, r]); } });
      LC.forEach(function(z){ lacun(ctx, z[0], z[1], z[2], R); });
      /* palissadique */
      var pw = W / Math.round(W / 17.6); for (i = 0; i < W / pw - 0.01; i++) palis(ctx, i * pw, 29.5 + R() * 1.5, pw, 98 + R() * 6, R);
      /* nervure : gaine, xylème en haut, phloème en bas */
      var xv = g.xv, yv = g.yv, rv = g.rv; ctx.save(); ctx.shadowColor = "rgba(20,60,30,.35)"; ctx.shadowBlur = 5; D.disc(ctx, xv, yv, rv, "#cfe3b4"); ctx.restore(); for (i = 0; i < 16; i++){ var a = i / 16 * 2 * PI, X = xv + (rv - 6) * Math.cos(a), Y = yv + (rv - 6) * Math.sin(a); ctx.beginPath(); ctx.ellipse(X, Y, 6.6, 5.6, a + PI / 2, 0, 7); ctx.fillStyle = "#e6f1d4"; ctx.fill(); ctx.strokeStyle = "#6d8f57"; ctx.lineWidth = 1.2; ctx.stroke(); }
      D.disc(ctx, xv, yv, rv - 11, "#efe6cf"); [[0, -15, 7.6], [-13, -9, 6.6], [13, -9, 6.6], [-6, -1.5, 5.8], [7, -1.2, 5.8], [-18, -0.5, 4], [18.5, -0.5, 4]].forEach(function(z){ D.disc(ctx, xv + z[0], yv + z[1], z[2], "#8a4b3c"); D.disc(ctx, xv + z[0], yv + z[1], z[2] - 1.8, D.rad(ctx, xv + z[0] - 1, yv + z[1] - 2, 0.5, z[2], [[0, "#d4ecfb"], [1, "#5fa8dc"]])); });
      [[-13, 9, 4.6], [-4.5, 9.5, 5], [5, 9.5, 5], [13.5, 9, 4.6], [-9, 17, 4.4], [0, 18.4, 4.8], [9, 17, 4.4]].forEach(function(z, i){ D.disc(ctx, xv + z[0], yv + z[1], z[2], "#a86d14"); D.disc(ctx, xv + z[0], yv + z[1], z[2] - 1.1, i % 3 === 1 ? "#f9d793" : "#f3bb55"); });
      /* épiderme inférieur : interrompu par le stomate */
      for (x = g.xs - 31; x > -40; ){ lw = 27 + R() * 10; epid(ctx, x - lw, 234, lw, 25, true, R); x -= lw; } for (x = g.xs + 31; x < W; ){ lw = 27 + R() * 10; epid(ctx, x, 234, lw, 25, true, R); x += lw; }
      ctx.fillStyle = "#dcbb62"; ctx.fillRect(0, 258.4, g.xs - 25, 2.6); ctx.fillRect(g.xs + 25, 258.4, W, 2.6); CA = {key: key, q: q}; return q; }
    /* cellules de garde, en coupe */
    function stomate(ctx, xs, o){ var gap = 1 + 11 * o, r = 9.6; [-1, 1].forEach(function(s){ var x = xs + s * (gap / 2 + r - 1), xe = xs + s * 32, xi = x + s * (r - 2); D.rr(ctx, Math.min(xe, xi), 235, Math.abs(xe - xi), 23.4, 4); ctx.fillStyle = "#e6f2dd"; ctx.fill(); ctx.strokeStyle = "#7d9c72"; ctx.lineWidth = 1.5; ctx.stroke(); ctx.save(); ctx.translate(x, 247); ctx.beginPath(); ctx.ellipse(0, 0, r, 12.4 + 0.8 * o, s * 0.1, 0, 7); ctx.shadowColor = "rgba(20,60,30,.4)"; ctx.shadowBlur = 4; ctx.fillStyle = D.rad(ctx, -2, -4, 1, 14, [[0, "#cdeab0"], [1, "#74b566"]]); ctx.fill(); ctx.shadowBlur = 0; ctx.strokeStyle = "#2c6a37"; ctx.lineWidth = 1.7; ctx.stroke(); ctx.beginPath(); ctx.ellipse(0, 0, r, 12.4 + 0.8 * o, s * 0.1, s > 0 ? PI * 0.72 : -PI * 0.28, s > 0 ? PI * 1.28 : PI * 0.28); ctx.strokeStyle = "#1c4a26"; ctx.lineWidth = 3.6; ctx.stroke(); chl(ctx, s * 2.6, -5, 3, 2, 0.4); chl(ctx, s * 3.4, 2, 3, 2, -0.3); chl(ctx, s * 1.4, 7.6, 3, 2, 0.1); ctx.restore(); }); }
    /* stomate vu de dessous */
    function face(ctx, x, y, w, h, o){ var cx = x + w / 2, cy = y + h / 2, i, H = h * 0.41, g = 1 + 15 * o, ep = 17; ctx.save(); D.rr(ctx, x, y, w, h, 9); ctx.clip(); ctx.fillStyle = "#dcecd0"; ctx.fillRect(x, y, w, h); ctx.strokeStyle = "#8fae83"; ctx.lineWidth = 1.6; [[-0.02, -0.1, 0.3, 0.42], [-0.05, 0.62, 0.28, 0.4], [0.72, -0.1, 0.32, 0.5], [0.74, 0.55, 0.32, 0.5]].forEach(function(z, n){ ctx.beginPath(); for (i = 0; i <= 30; i++){ var a = i / 30 * 2 * PI, q = 1 + 0.13 * Math.sin(5 * a + n * 1.7); ctx.lineTo(x + w * (z[0] + z[2] / 2) + w * 0.2 * q * Math.cos(a), y + h * (z[1] + z[3] / 2) + h * 0.3 * q * Math.sin(a)); } ctx.closePath(); ctx.fillStyle = "#eaf5e1"; ctx.fill(); ctx.stroke(); });
      /* fente */
      ctx.beginPath(); ctx.ellipse(cx, cy, g / 2 + 3, H * 0.72, 0, 0, 7); ctx.fillStyle = "#16321f"; ctx.fill();
      [-1, 1].forEach(function(s){ var a = g / 2, b = g / 2 + ep; ctx.beginPath(); ctx.moveTo(cx, cy - H); ctx.bezierCurveTo(cx + s * (b * 1.35), cy - H, cx + s * (b * 1.35), cy + H, cx, cy + H); ctx.quadraticCurveTo(cx + s * 1, cy + H * 0.7, cx + s * 0.4, cy + H * 0.6); ctx.quadraticCurveTo(cx + s * (a * 2 - 0.2), cy, cx + s * 0.4, cy - H * 0.6); ctx.quadraticCurveTo(cx + s * 1, cy - H * 0.7, cx, cy - H); ctx.closePath(); ctx.fillStyle = D.lin(ctx, cx, 0, cx + s * b, 0, [[0, "#6fae60"], [0.55, "#bfe3a3"], [1, "#74b566"]]); ctx.fill(); ctx.strokeStyle = "#2c6a37"; ctx.lineWidth = 1.7; ctx.stroke(); for (i = -2; i <= 2; i++) chl(ctx, cx + s * (g / 2 + ep * 0.5 - Math.abs(i) * (0.8 + 2.4 * o)), cy + i * H * 0.31, 3.3, 2.3, i * 0.3 * s); }); ctx.restore(); D.rr(ctx, x, y, w, h, 9); ctx.strokeStyle = "rgba(60,90,70,.5)"; ctx.lineWidth = 1.2; ctx.stroke(); return [cx + g / 2 + ep, cy]; }
    /* ---- molécules ---- */
    function bille(ctx, x, y, r, a){ D.disc(ctx, x, y, r, D.shade(a, -0.4)); D.disc(ctx, x, y, r - 0.7, a); D.disc(ctx, x - r * 0.3, y - r * 0.32, r * 0.32, "rgba(255,255,255,.6)"); }
    function mol(ctx, ty, x, y, r, an, al){ if (al <= 0.02) return; ctx.save(); ctx.globalAlpha *= Math.min(1, al); ctx.translate(x, y); D.disc(ctx, 0, 0, r * 2.5, {co: "rgba(90,104,128,.3)", ox: "rgba(224,70,50,.26)", va: "rgba(50,140,235,.5)", su: "rgba(242,154,46,.3)"}[ty]); ctx.rotate(an); if (ty === "co"){ bille(ctx, -r * 1.55, 0, r, "#d63a2f"); bille(ctx, r * 1.55, 0, r, "#d63a2f"); bille(ctx, 0, 0, r * 1.02, "#4a5566"); } else if (ty === "ox"){ bille(ctx, -r * 0.82, 0, r * 1.06, "#d63a2f"); bille(ctx, r * 0.82, 0, r * 1.06, "#d63a2f"); } else if (ty === "su"){ ctx.beginPath(); for (var i = 0; i < 6; i++) ctx.lineTo(r * 1.45 * Math.cos(i * PI / 3), r * 1.45 * Math.sin(i * PI / 3)); ctx.closePath(); ctx.fillStyle = "#f29a2e"; ctx.fill(); ctx.strokeStyle = "#8a4d08"; ctx.lineWidth = 1.3; ctx.stroke(); } else { bille(ctx, -r * 0.95, r * 0.72, r * 0.86, "#f4f8fd"); bille(ctx, r * 0.95, r * 0.72, r * 0.86, "#f4f8fd"); bille(ctx, 0, -r * 0.1, r * 1.02, "#d63a2f"); } ctx.restore(); }
    function sur(P, u){ var L = 0, i, S = [0]; for (i = 1; i < P.length; i++){ L += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); S.push(L); } var d = u * L; for (i = 1; i < P.length - 1 && S[i] < d; i++); var q = (d - S[i - 1]) / (S[i] - S[i - 1]); return [D.lerp(P[i - 1][0], P[i][0], q), D.lerp(P[i - 1][1], P[i][1], q)]; }
    var COL = {co: "#4a5566", ox: "#d63a2f", va: "#1f6fc4", ph: "#1f6fc4", su: "#c9720f"};
    function flux(ctx, L, ty, n, taux, vit, r){ if (taux <= 0.01) return; L.forEach(function(P, j){ ctx.save(); ctx.globalAlpha *= 0.5 * Math.min(1, taux * 1.6); if (!D.dk(ctx)) D.line(ctx, P, "rgba(255,255,255,.75)", 3.6); D.line(ctx, P, D.dk(ctx) ? {co: "#c3cede", ox: "#ff8d80", va: "#7fc0ff", ph: "#7fc0ff", su: "#ffc56b"}[ty] : COL[ty], 1.5, [5, 4]); ctx.restore(); for (var i = 0; i < n; i++){ if ((i * 0.618 + j * 0.31) % 1 >= taux) continue; var u = (st.T * vit + i / n + j * 0.5 / n) % 1, p = sur(P, u); mol(ctx, ty === "ph" ? "va" : ty, p[0] + 1.6 * Math.sin(st.T * 3 + i * 2), p[1] + 1.6 * Math.cos(st.T * 2.6 + i * 3), r, st.T * 0.8 + i * 1.3, Math.min(1, u * 9, (1 - u) * 9)); } }); }
    /* profondeur d'arrêt des rayons, tirée du modèle d'absorption */
    var ZQ = [], RZ = rng(90210); for (var iz = 0; iz < 60; iz++){ var qz = 1 - (iz * 0.61803 + 0.07) % 1, zz = 0; while (zz < 200 && reste(zz) > qz) zz += 1; ZQ.push([zz, RZ(), RZ()]); }
    function para(ctx, t, x, y, mx, s, lh, o){ var M = t.split(" "), l = "", n = 0; M.forEach(function(m, i){ var z = l ? l + " " + m : m; if (D.tw(ctx, z, s, 700) > mx && l && !/^[;:!?»]/.test(m)){ D.T(ctx, l, x, y + n * lh, o); n++; l = m; } else l = z; }); if (l) D.T(ctx, l, x, y + n * lh, o); return n + 1; }
    /* ---- gestes ---- */
    c.pointer(function(ty, q){ var p = V.pt(q), g = GE.g; if (!g) return; var h = GE.poi, surP = h && Math.hypot(p.x - h[0], p.y - h[1]) < 24, y = (p.y - g.y0) / SC, id = null; if (p.x > (g.large ? 12 : g.x0) && p.x < g.x1 && y > -8 && y < 212){ if (Math.hypot(p.x - g.x0 - g.xv, p.y - g.y0 - g.yv) < g.rv) id = "ner"; else TS.forEach(function(z){ if (y >= z.y0 - (z.id === "epi" ? 8 : 0) && y < z.y1 + (z.id === "epb" ? 12 : 0)) id = z.id; }); }
      if (ty === "move"){ c.cv.style.cursor = surP ? "ew-resize" : id ? "pointer" : "default"; return; }
      if (ty === "down"){ if (surP){ stop(); st.drag = p.x - h[0]; } else if (id){ stop(); sel.set(id); } }
      if (ty === "drag" && st.drag !== false) ou.set(D.clamp(Math.round(((p.x - st.drag - GE.cxf - 17.5) / 7.5) * 10) * 10, 0, 100));
      if (ty === "up") st.drag = false; k.redraw(); });
    function render(){
      var ctx = c.ctx, W = V.begin(), dk = D.dk(ctx), dem = demo.on, t = demo.t, g = GE.g = geo(W), mob = !g.large, o = ou.value / 100, E = ec.value, cur = tis(sel.value), Iin = reste(cur.y0) * E, Iout = reste(cur.y1) * E, Itr = reste(200) * E, ner = cur.id === "ner", i, F = st.fx, taux = o * D.lerp(0.25, 1, (E - 10) / 90);
      /* ---- bandeau ---- */
      if (dem){ var h = titre(t); D.head(ctx, W, h[1], h[2], null); }
      else D.head(ctx, W, ner ? [["Nervure : ", D.INK], ["eau et sucres", D.BLUE]] : [[{epi: "Épiderme sup. : ", pal: "Palissadique : ", lac: "Lacuneux : ", epb: "Épiderme inf. : "}[cur.id], D.INK], ["capte " + pct(Iin - Iout), D.GREEN]], ner ? ["le xylème amène l'eau, le phloème emporte les sucres", "eau par le xylème, sucres par le phloème"] : ["il reçoit " + pct(Iin) + " de la lumière ; " + cur.h, "il reçoit " + pct(Iin) + " de la lumière"]);
      /* ---- scène ---- */
      var Y0 = 90, HS = 408, yb = Y0 + HS, X = function(x){ return g.x0 + x; }, Y = function(y){ return g.y0 + y; }, zF = st.d * SC; D.card(ctx, 10, Y0, W - 20, HS); var ech = ctx.getTransform().a, im = coupe(g, ech, dk);
      D.raw(ctx, function(){ ctx.save(); D.rr(ctx, 11, Y0 + 1, W - 22, HS - 2, 11); ctx.clip();
        /* lumière au-dessus */
        ctx.fillStyle = D.lin(ctx, 0, Y0, 0, g.y0, [[0, dk ? "rgba(255,214,90,.22)" : "rgba(255,206,70,.38)"], [1, dk ? "rgba(255,214,90,.06)" : "rgba(255,206,70,.1)"]]); ctx.globalAlpha = st.sol * E / 100; ctx.fillRect(g.x0, Y0, g.w, g.y0 - Y0 - 4); ctx.globalAlpha = 1;
        ctx.fillStyle = D.lin(ctx, 0, Y(HF), 0, yb, dk ? [[0, "rgba(110,170,230,.16)"], [1, "rgba(110,170,230,.04)"]] : [[0, "rgba(120,180,232,.26)"], [1, "rgba(120,180,232,.08)"]]); ctx.fillRect(g.x0, Y(HF), g.w, yb - Y(HF));
        ctx.drawImage(im, X(0), Y(-8), g.w, HF + 14);
        ctx.save(); ctx.beginPath(); ctx.rect(g.x0, Y0, g.w, HS); ctx.clip(); ctx.translate(g.x0, g.y0); stomate(ctx, g.xs, o);
        /* tissu choisi : les autres s'effacent */
        if (st.hl > 0){ var v = dk ? "rgba(22,36,58," : "rgba(255,255,255,", al = (dk ? 0.62 : 0.6) * st.hl; ctx.fillStyle = v + al.toFixed(3) + ")"; ctx.beginPath(); ctx.rect(0, -8, g.w, HF + 12); if (ner){ ctx.moveTo(g.xv + g.rv + 1, g.yv); ctx.arc(g.xv, g.yv, g.rv + 1, 0, 2 * PI, true); } else { var a = cur.y0 * SC - (cur.id === "epi" ? 7 : 0), b = cur.y1 * SC + (cur.id === "epb" ? 2 : 0); ctx.moveTo(0, a); ctx.lineTo(0, b); ctx.lineTo(g.w, b); ctx.lineTo(g.w, a); ctx.closePath(); if (cur.id === "lac"){ ctx.moveTo(g.xv + g.rv, g.yv); ctx.arc(g.xv, g.yv, g.rv, 0, 2 * PI); } } ctx.fill("evenodd"); }
        /* rayons captés en chemin */
        var ph = cur.id === "epi" || cur.id === "pal" || !dem ? 1 : 0.45; ctx.save(); ctx.beginPath(); ctx.rect(0, -70, g.w, 70 + (zF >= HF - 0.5 ? 330 : zF)); ctx.clip(); ctx.lineCap = "round"; var np = Math.round((mob ? 34 : 56) * E / 100); for (i = 0; i < np; i++){ var z = ZQ[i], zm = z[0] >= 200 ? 330 : z[0] * SC, u = (st.T * 0.42 + z[2]) % 1, yy = -64 + u * (zm + 64) * 1.12, xx = z[1] * (g.w - 12) + 6; if (yy <= zm){ ctx.globalAlpha = 0.95 * st.sol * ph * Math.min(1, (330 - yy) / 40); D.line(ctx, [[xx, yy - 16], [xx, yy]], "#b97a00", 4); D.line(ctx, [[xx, yy - 16], [xx, yy]], "#ffd43a", 2.5); } else if (zm < 320){ var fl = (yy - zm) / ((zm + 64) * 0.12); ctx.globalAlpha = st.sol * ph * (1 - fl); D.disc(ctx, xx, zm, 3 + 7 * fl, "rgba(255,214,58,.75)"); } } ctx.restore();
        /* trajets */
        var VO = voies(g), rm = mob ? 3.5 : 3.9, tP = Math.max(0.15, taux); flux(ctx, VO.ph, "ph", 5, F.h * D.lerp(0.35, 0.9, taux), 0.2, rm); flux(ctx, VO.va, "va", 7, (F.v == null ? 1 : F.v) * o, 0.13, rm); flux(ctx, VO.co, "co", 5, F.c * taux, 0.15, rm); flux(ctx, VO.ox, "ox", 5, F.o * taux, 0.15, rm); flux(ctx, VO.su, "su", 5, F.s * taux, 0.17, rm);
        /* gaz qui attendent dehors quand le stomate est fermé */
        for (i = 0; i < (mob ? 6 : 9); i++){ var co = o < 0.05 && i < 4 && F.c > 0, xm = co ? g.xs - 30 + i * 20 : ((i * 0.618 + 0.08) % 1) * g.w; if (!co && F.c > 0 && xm > g.xs - 66 && xm < g.xs + (o >= 0.05 && (F.v > 0 || F.v == null) ? 175 : 66)) continue; mol(ctx, i % 2 && !co ? "ox" : "co", xm + 7 * Math.sin(st.T * 0.7 + i * 2), (co ? 284 : 312) + 8 * Math.sin(st.T * 0.9 + i * 1.7) + (i % 3) * 7, rm, st.T * 0.5 + i, 0.9); } ctx.restore();
        if (st.hl > 0){ ctx.globalAlpha = st.hl; ctx.strokeStyle = dk ? "#8fd3ff" : D.INK; ctx.lineWidth = 2.2; if (ner){ ctx.beginPath(); ctx.arc(X(g.xv), Y(g.yv), g.rv + 2, 0, 7); } else D.rr(ctx, g.x0 + 1, Y(cur.y0 * SC) - (cur.id === "epi" ? 7 : 0), g.w - 2, (cur.y1 - cur.y0) * SC + (cur.id === "epi" ? 7 : cur.id === "epb" ? 2 : 0), 4); ctx.stroke(); ctx.globalAlpha = 1; }
        /* colonne de lumière : largeur = part restante */
        var xl = g.x1 + 5, wl = 49, P = []; ctx.fillStyle = dk ? "rgba(255,255,255,.05)" : "rgba(19,35,58,.045)"; ctx.fillRect(xl, Y(-6), wl, HF + 12); ctx.beginPath(); ctx.moveTo(xl, Y(-40)); ctx.lineTo(xl + wl * E / 100, Y(-40)); for (i = 0; i <= 100; i++){ var zz = Math.min(st.d, i * 2); ctx.lineTo(xl + wl * E / 100 * reste(zz), Y(zz * SC)); } if (st.d >= 199.5) ctx.lineTo(xl + wl * E / 100 * reste(200), Y(HF + 26)); ctx.lineTo(xl, Y(st.d >= 199.5 ? HF + 26 : zF)); ctx.closePath(); ctx.globalAlpha = st.sol; ctx.fillStyle = D.lin(ctx, xl, 0, xl + wl, 0, [[0, "#f7b91d"], [1, "#ffdf7a"]]); ctx.fill(); ctx.globalAlpha = 1; ctx.restore(); });
      /* ---- textes ---- */
      if (st.hl > 0.5 || !dem){ D.tag(ctx, mob ? cur.n : cur.id === "ner" ? "Nervure" : cur.n, g.x0 + (mob ? 9 : 6), Y0 + 19, {s: 14, c: cur.c, a: "left"}); } else if (dem && t < 1.6) D.tag(ctx, "coupe de feuille", g.x0 + (mob ? 9 : 6), Y0 + 19, {s: 14, c: D.INK, a: "left"});
      D.T(ctx, "lumière", g.x1 + 30, Y0 + 12, {s: 12.6, w: 800, c: "#a85a00"}); function pl(z, dy){ if (st.d >= z - 0.5) D.T(ctx, pct(reste(z) * E), g.x1 + 54, Y(z * SC) + dy, {s: 14, w: 800, a: "right", c: D.INK, halo: true}); } pl(0, -14); pl(22, 9); pl(100, 10); pl(200, 10);
      if (g.large) TS.slice(0, 4).forEach(function(z){ var ym = Y((z.y0 + z.y1) / 2 * SC), on = z.id === cur.id && st.hl > 0.5, cl = on ? z.c : D.MUT; z.s.forEach(function(m, j){ D.T(ctx, m, g.x0 - 9, ym - 8 + j * 16, {s: 13, w: on ? 800 : 700, c: cl, a: "right"}); }); });
      if (g.large) D.T(ctx, "cuticule", g.x0 - 9, Y(-14), {s: 12.6, w: 700, c: "#8a6a10", a: "right"});
      /* nervure : traits de rappel vers l'air du dessous */
      var xx1 = X(g.xv) + 4, yl = Y(HF); D.line(ctx, [[X(g.xv) + 14, Y(g.yv - 9)], [X(g.xv) + 30, Y(g.yv + 34)], [X(g.xv) + 30, yl + 11]], D.BLUE, 1.5); D.line(ctx, [[X(g.xv) - 3, Y(g.yv + 18)], [X(g.xv) - 3, yl + 29]], D.OTX, 1.5); D.T(ctx, "xylème", X(g.xv) + 33, yl + 20, {s: 13.5, w: 800, c: D.BLUE, a: mob ? "right" : "center", halo: true}); D.T(ctx, "phloème", X(g.xv) - 3, yl + 38, {s: 13.5, w: 800, c: D.OTX, halo: true});
      D.T(ctx, "stomate", X(g.xs) + 33, yl + 13, {s: 13.5, w: 800, c: D.GREEN, a: "left", halo: true});
      var yg = yb - 14, ouvre = o >= 0.05; if (F.c > 0.4) D.T(ctx, ouvre ? "CO₂" : "CO₂ bloqué", X(g.xs) - (ouvre ? 44 : 0), yg, {s: 14, w: 800, c: D.INK, halo: true}); if (F.o > 0.4 && ouvre) D.T(ctx, "O₂", X(g.xs) + 27, yg, {s: 14, w: 800, c: D.RED, halo: true}); if ((F.v == null || F.v > 0.4) && ouvre) D.T(ctx, "vapeur d'eau", X(g.xs) + (mob ? 104 : 110), yg - 2, {s: 13.5, w: 800, c: D.BLUE, halo: true});
      /* ---- stomate vu de dessous, et rôle du tissu ---- */
      var Y1 = 506, wf = mob ? 122 : 150; D.card(ctx, 10, Y1, W - 20, 104); var hp; D.raw(ctx, function(){ hp = face(ctx, 20, Y1 + 9, wf, 66, o); }); GE.cxf = 20 + wf / 2; GE.poi = hp; if (!dem){ D.dot(ctx, hp[0], hp[1], D.GREEN, 7); if (st.drag === false) D.appel(ctx, hp[0], hp[1], 9, D.GREEN, st.T); }
      D.fit(ctx, ouvre ? ["stomate ouvert : " + D.fx(Math.round(o * 100), 0) + " %", "ouvert à " + D.fx(Math.round(o * 100), 0) + " %"] : ["stomate fermé"], 20 + wf / 2, Y1 + 90, wf + 2, {s: 13, w: 800, c: ouvre ? D.GREEN : D.RED});
      var xt = 20 + wf + 14, role = dem && t < 1.6 ? "la lumière, l'eau, les gaz et les sucres, à travers la feuille." : cur.r, tn = dem && t < 1.6 ? "Suis les trajets" : cur.n; D.fit(ctx, [tn, tn.replace("Parenchyme p", "P").replace("Parenchyme l", "L").replace("Épiderme supérieur", "Épiderme sup.").replace("Épiderme inférieur", "Épiderme inf.")], xt, Y1 + 18, W - 22 - xt, {s: 14.5, w: 800, c: dem && t < 1.6 ? D.INK : cur.c, a: "left"}); para(ctx, role, xt, Y1 + 38, W - 22 - xt, 13, 16.5, {s: 13, w: 700, a: "left"});
      V.end();
      /* ---- cases et note ---- */
      ro.set(0, ner ? "—" : st.d >= cur.y0 && (!dem || t >= 1.6) ? pct(Iin) : "?"); ro.set(1, ner ? "—" : st.d >= cur.y1 && (!dem || t >= 1.6) ? pct(Iin - Iout) : "?"); ro.set(2, st.d >= 199.5 ? pct(Itr) : "?");
      var fin = " Molécules et trajets : schéma, pas à l'échelle."; if (dem) nt("Rouge et gris : CO₂ ; deux boules rouges : dioxygène O₂ ; rouge et blanc : eau ; hexagone orange : sucre ; traits jaunes : lumière." + fin);
      else nt("<b>" + cur.n + "</b> : " + cur.r + (o < 0.05 ? " Stomate fermé : la feuille ne perd presque plus d'eau, mais le CO₂ n'entre plus et la photosynthèse ralentit." : o <= 0.4 ? " Stomate peu ouvert : moins d'eau perdue, mais aussi moins de CO₂ pour la photosynthèse." : " Stomate ouvert : le CO₂ entre, le dioxygène et la vapeur d'eau sortent.") + (E < 40 ? " Lumière faible : la photosynthèse ralentit aussi." : "") + fin, o < 0.05 ? "warn" : "ok");
    }
    start(); k.draw(render);
    k.loop(function(){ var dt = tick(); st.T += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } render(); }).play();
  }
});
})();
/* </v8 b3-c07-coupe-feuille> */

/* ===== 2 · Stomates ===== */
/* <v8 b3-c07-stomates> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style 1 « labo épuré clair » : le dessous d'une feuille en coupe, en grand ; le pore s'ouvre et se ferme, le CO₂ entre (orange), l'eau sort (bleu) ; vue de face et deux barres dessous */
var KG = 1.55, H = 600, OR = "#c9660f", BL = D.BLUE, VE = D.GREEN;
function ha(i, j){ var s = Math.sin(i * 127.1 + j * 311.7 + 74.7) * 43758.5453; return s - Math.floor(s); }
SFA.sim({
  id:"b3-c07-stomates", ch:"c07", tag:"Modèle chiffré · animation",
  titre:"Le dilemme du stomate : respirer ou garder son eau",
  resume:"Lumière, humidité, eau du sol : le stomate s'ouvre ou se ferme. Que gagne la feuille, que perd-elle ?",
  but:"Règle la lumière et l'eau du sol (sur l'image ou avec les curseurs), puis l'humidité de l'air. Regarde les deux cellules de garde s'écarter : le CO₂ entre, l'eau sort. Compare les deux barres.",
  aRetenir:"Quand les stomates s'ouvrent, le CO₂ entre (nécessaire à la photosynthèse) mais la vapeur d'eau sort (transpiration) : ouvrir, c'est gagner du carbone mais perdre de l'eau. La lumière provoque l'ouverture ; la sécheresse du sol provoque la fermeture, même en plein jour. La nuit, ils sont en général fermés.",
  piege:"Les plantes ne « respirent » pas seulement la nuit : leurs cellules respirent tout le temps. Et fermer les stomates par temps sec protège l'eau mais bloque aussi la photosynthèse (peu de CO₂ entre). (Modèle qualitatif : 100 % = pore grand ouvert, air à 50 % d'humidité.)",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 24.6, T0 = 0, G = {}, drag = null, mem = {}, aS = 0.873;
    var li = k.slider("Lumière", 0, 100, 5, 80, "%", stop), rh = k.slider("Humidité de l'air", 10, 100, 5, 50, "%", stop), so = k.slider("Eau disponible dans le sol", 0, 100, 5, 80, "%", stop);
    var demo = D.demo(k, function(){ rh.set(50); drive(0); }), ro = k.readouts(["Ouverture des stomates", "CO₂ qui entre", "Eau perdue", "CO₂ gagné pour 1 d'eau perdue"]), nt = D.note(k), sC = true, sE = true, sol = 80, vis = 1;
    function stop(){ demo.stop(); sC = sE = true; vis = 1; }
    /* modèle : ouverture a ; le CO₂ entre comme a ; l'eau sort comme a et comme la sécheresse de l'air */
    function etat(l, h, w){ var Lf = l <= 0 ? 0 : Math.min(1, 1.25 * l / (l + 25)), Wf = w >= 40 ? 1 : 0.05 + 0.95 * w / 40, Hf = 0.75 + 0.25 * Math.min(1, (h - 10) / 60), a = D.clamp(Lf * Wf * Hf, 0, 1); return {a:a, co2:a * 100, h2o:a * (1 - h / 100) / 0.5 * 100}; }
    /* ---- démo : tout l'état vient du temps ---- */
    function drive(t){ sol = t < 12 ? 80 : D.lerp(80, 5, D.ease(D.u(t, 12.2, 14.4))); li.set(80); so.set(Math.round(sol / 5) * 5); sC = t >= 3.4 && t < 12 || t >= 14.8; sE = t >= 7.8 && t < 12 || t >= 14.8; vis = Math.min(1, 1 - D.u(t, TF - 0.4, TF)); if (t < TF - 0.4 && vis < 1) vis = 1; }
    var TI = [[0, "Une feuille ferme ses pores : pourquoi ?", ""],
      [3.4, [["Pore ouvert : "], ["le CO₂ entre", OR]], ["la feuille en a besoin pour la photosynthèse", "il sert à la photosynthèse"]],
      [7.8, [["Mais "], ["l'eau s'échappe", BL]], ["par le même pore, sous forme de vapeur"]],
      [12, "Le sol devient sec", ""],
      [14.8, [["Pore presque fermé : "], ["6 fois moins d'eau", BL]], ["et 6 fois moins de CO₂ : 15 % au lieu de 87 %"]],
      [19.2, [["Pour "], ["garder son eau", BL], [" quand le sol est sec"]], ["en échange, elle reçoit moins de CO₂ pour la photosynthèse", "en échange, elle reçoit moins de CO₂"]]];
    /* ---- gestes : les deux réglettes de l'image ---- */
    c.cv.style.touchAction = "pan-y"; c.pointer(function(type, q){ var p = V.pt(q), on = 0; if (!G.R) return; G.R.forEach(function(r, i){ if (Math.abs(p.y - r.y) < 24 && p.x > r.x0 - 16 && p.x < r.x1 + 16) on = i + 1; });
      if (type === "move"){ c.cv.style.cursor = on ? "ew-resize" : "default"; return; }
      if (type === "down" && on){ drag = on; stop(); } if ((type === "down" || type === "drag") && drag){ var r = G.R[drag - 1], v = Math.round(D.clamp((p.x - r.x0) / (r.x1 - r.x0), 0, 1) * 20) * 5; (drag === 1 ? li : so).set(v); } if (type === "up") drag = null; });
    /* ---- dessin ---- */
    function co2(ctx, x, y, a, r, al){ ctx.save(); ctx.globalAlpha *= al; ctx.translate(x, y); ctx.rotate(a); D.disc(ctx, -r * 1.15, 0, r * 0.86, "#e8862f"); D.disc(ctx, r * 1.15, 0, r * 0.86, "#e8862f"); D.disc(ctx, 0, 0, r, "#8f4206"); D.disc(ctx, -r * 0.3, -r * 0.3, r * 0.3, "rgba(255,255,255,.4)"); ctx.restore(); }
    function eau(ctx, x, y, a, r, al){ ctx.save(); ctx.globalAlpha *= al; ctx.translate(x, y); ctx.rotate(a); D.disc(ctx, -r * 0.85, r * 0.62, r * 0.55, "#a9d4f5"); D.disc(ctx, r * 0.85, r * 0.62, r * 0.55, "#a9d4f5"); D.disc(ctx, 0, 0, r, "#2077c9"); D.disc(ctx, -r * 0.3, -r * 0.34, r * 0.3, "rgba(255,255,255,.55)"); ctx.restore(); }
    function blob(ctx, x, y, r, n, e){ var i, P = []; for (i = 0; i < 9; i++){ var a = i / 9 * 6.2832, q = r * (1 + (ha(n, i) - 0.5) * 0.16); P.push([x + Math.cos(a) * q * (1 + (e || 0)), y + Math.sin(a) * q]); } ctx.beginPath(); for (i = 0; i < 9; i++){ var A = P[i], B = P[(i + 1) % 9], m = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2]; if (!i) ctx.moveTo((P[8][0] + A[0]) / 2, (P[8][1] + A[1]) / 2); ctx.quadraticCurveTo(A[0], A[1], m[0], m[1]); } ctx.closePath(); }
    function chloro(ctx, x, y, a, s){ ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.beginPath(); ctx.ellipse(0, 0, 7.2 * s, 4.3 * s, 0, 0, 6.2832); ctx.fillStyle = D.lin(ctx, 0, -4 * s, 0, 4 * s, [[0, "#4fae55"], [1, "#22763a"]]); ctx.fill(); ctx.strokeStyle = "rgba(15,70,35,.45)"; ctx.lineWidth = 0.8; ctx.stroke(); ctx.restore(); }
    function cellule(ctx, x, y, r, n, e){ ctx.save(); ctx.shadowColor = "rgba(30,80,40,.28)"; ctx.shadowBlur = 8; ctx.shadowOffsetY = 3; blob(ctx, x, y, r, n, e); ctx.fillStyle = D.rad(ctx, x - r * 0.3, y - r * 0.35, r * 0.1, r * 1.3, [[0, "#eefadf"], [0.6, "#c9e8b2"], [1, "#96cb86"]]); ctx.fill(); ctx.restore(); blob(ctx, x, y, r, n, e); ctx.strokeStyle = "#5c9a58"; ctx.lineWidth = 2; ctx.stroke(); var i, m = Math.round(r / 5.2); for (i = 0; i < m; i++){ var a = (i + ha(n, i + 20) * 0.5) / m * 6.2832; chloro(ctx, x + Math.cos(a) * r * 0.72 * (1 + (e || 0)), y + Math.sin(a) * r * 0.72, a + 1.5708, r / 38); } }
    /* cellule de garde en coupe : s = −1 à gauche, 1 à droite ; paroi épaisse du côté du pore */
    function garde(ctx, x, y, s, a){ var w = D.lerp(47, 42, a), h = D.lerp(37, 46, a), i; ctx.save(); ctx.translate(x, y); ctx.scale(s * KG, KG); function P(){ ctx.beginPath(); ctx.moveTo(0, -h * 0.30); ctx.bezierCurveTo(w * 0.10, -h * 0.66, w * 0.86, -h * 0.66, w, -h * 0.18); ctx.bezierCurveTo(w * 1.05, h * 0.10, w * 0.96, h * 0.52, w * 0.60, h * 0.54); ctx.bezierCurveTo(w * 0.34, h * 0.56, w * 0.08, h * 0.50, 0, h * 0.30); ctx.quadraticCurveTo(w * (0.02 + 0.08 * a), 0, 0, -h * 0.30); ctx.closePath(); }
      ctx.save(); ctx.shadowColor = "rgba(20,70,40,.35)"; ctx.shadowBlur = 8; ctx.shadowOffsetY = 3; P(); ctx.fillStyle = D.rad(ctx, w * 0.42, -h * 0.20, 2, w * 0.85, [[0, "#d6f2bf"], [0.55, "#8fd084"], [1, "#4fa35c"]]); ctx.fill(); ctx.restore(); P(); ctx.strokeStyle = "#1f6b3a"; ctx.lineWidth = 2.2; ctx.stroke();
      ctx.lineWidth = 5; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(2.5, -h * 0.29); ctx.quadraticCurveTo(w * (0.04 + 0.08 * a) + 2, 0, 2.5, h * 0.29); ctx.stroke(); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(2, h * 0.30); ctx.quadraticCurveTo(-3, h * 0.44, -4, h * 0.56); ctx.stroke();
      D.disc(ctx, w * 0.55, 0, 6.2, "#7fb0c9"); D.disc(ctx, w * 0.53, -1, 2.4, "#4d86a5"); [[0.34, -0.33], [0.72, -0.32], [0.80, 0.22], [0.42, 0.32]].forEach(function(q){ chloro(ctx, q[0] * w, q[1] * h, q[0] * 2, 0.72); }); ctx.restore(); }
    /* stomate vu de face */
    function face(ctx, x, y, s, a, dk){ ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.arc(0, 0, 46, 0, 6.2832); ctx.fillStyle = dk ? "#24405a" : "#e4f2d8"; ctx.fill(); ctx.save(); ctx.clip(); ctx.strokeStyle = dk ? "#456a8a" : "#a9cb98"; ctx.lineWidth = 1.6; [[-60, -8, -38, -18, -26, 2], [60, 8, 38, 18, 26, -2], [-14, 60, -6, 46, 2, 31], [16, -60, 6, -46, -2, -31], [-50, 40, -36, 26, -22, 22], [50, -40, 36, -26, 22, -22]].forEach(function(q){ ctx.beginPath(); ctx.moveTo(q[0], q[1]); ctx.quadraticCurveTo(q[2], q[3], q[4], q[5]); ctx.stroke(); }); ctx.restore();
      var g = 0.6 + 8.4 * a, w = 15 + 3 * a; ctx.beginPath(); ctx.ellipse(0, 0, g, 20, 0, 0, 6.2832); ctx.fillStyle = dk ? "#050b14" : "#173a2a"; ctx.fill(); [-1, 1].forEach(function(z){ ctx.save(); ctx.scale(z, 1); ctx.beginPath(); ctx.moveTo(0, -31); ctx.bezierCurveTo(w * 1.1 + g, -33, w + g * 1.5, -12, w + g * 1.5, 0); ctx.bezierCurveTo(w + g * 1.5, 12, w * 1.1 + g, 33, 0, 31); ctx.lineTo(0, 20); ctx.bezierCurveTo(g * 1.1, 15, g * 1.1, 8, g, 0); ctx.bezierCurveTo(g * 1.1, -8, g * 1.1, -15, 0, -20); ctx.closePath(); ctx.fillStyle = D.lin(ctx, 0, 0, w + g * 1.5, 0, [[0, "#3f9450"], [0.5, "#8ed083"], [1, "#4f9f58"]]); ctx.fill(); ctx.strokeStyle = "#1f6b3a"; ctx.lineWidth = 1.8; ctx.stroke(); [-18, -7, 7, 18].forEach(function(u, i){ chloro(ctx, g + w * (0.46 + (i % 3 ? 0.06 : 0)) - Math.abs(u) * 0.12, u, 1.57, 0.55); }); ctx.restore(); }); ctx.restore(); }
    function render(){ var ctx = c.ctx, W = V.begin(), dk = D.dk(ctx), mob = W < 420, on = demo.on, t = demo.t, l = li.value, h = rh.value, w = on ? sol : so.value, e = etat(l, h, w), a = aS, i, ti = D.titre(t, TI); ctx.save(); ctx.globalAlpha *= vis;
      if (on) D.head(ctx, W, ti[1], ti[2], null, D.u(t, ti[0], ti[0] + 0.3));
      else if (l === 0) D.head(ctx, W, [["Nuit : "], ["pore fermé", VE]], ["sans lumière, pas de photosynthèse : autant garder l'eau", "sans lumière, pas besoin de CO₂"]);
      else if (w < 40) D.head(ctx, W, [["Sol sec : pore ouvert à "], [D.fx(e.a * 100, 0) + " %", VE]], ["la feuille garde son eau, mais elle reçoit moins de CO₂", "elle garde son eau, mais reçoit moins de CO₂"]);
      else D.head(ctx, W, [["CO₂ : " + D.fx(e.co2, 0) + " %", OR], [" · "], ["eau : " + D.fx(e.h2o, 0) + " %", BL]], [h >= 95 ? "air humide : presque pas d'eau perdue" : h < 30 ? "air sec : l'eau s'échappe plus vite" : e.a > 0.7 ? "pore bien ouvert : le CO₂ entre, l'eau sort" : "pore à moitié ouvert : un compromis"]);
      /* ---- coupe de la feuille ---- */
      var X0 = 10, Y0 = 92, LW = W - 20, LH = 316, cx = W / 2, yE = 264, gap = 2 + 46 * a, gw = D.lerp(47, 42, a) * KG; D.card(ctx, X0, Y0, LW, LH);
      D.raw(ctx, function(){ ctx.save(); D.rr(ctx, X0, Y0, LW, LH, 12); ctx.clip();
        ctx.fillStyle = dk ? D.lin(ctx, 0, 300, 0, 408, [[0, "#1c3350"], [1, "#122339"]]) : D.lin(ctx, 0, 300, 0, 408, [[0, "#e6f2fb"], [1, "#cfe4f5"]]); ctx.fillRect(X0, Y0, LW, LH); ctx.fillStyle = dk ? "#2a4a3c" : "#f3faea"; ctx.fillRect(X0, Y0, LW, yE - Y0 + 8);
        D.Q.calque(mem, ctx, W, H, "feuille", function(x){ D.raw(x, function(){ x.save(); D.rr(x, X0, Y0, LW, LH, 12); x.clip(); [[-2, 106, 37], [-84, 114, 41], [84, 112, 42], [-170, 118, 42], [170, 118, 41], [-256, 116, 42], [256, 114, 42], [-44, 70, 36], [46, 70, 36], [-196, 198, 34, 0.06], [134, 192, 33, 0.06], [214, 196, 35], [-280, 200, 36], [296, 200, 36]].forEach(function(q, n){ cellule(x, cx + q[0], q[1], q[2], n + 1, q[3]); });
          x.restore(); }); }, null);
        /* lumière et obscurité sur les tissus */
        if (l > 0){ for (i = 0; i < 6; i++){ var rx = X0 + LW * (i + 0.2) / 6; ctx.beginPath(); ctx.moveTo(rx, Y0); ctx.lineTo(rx + 30, Y0); ctx.lineTo(rx + 2, yE - 30); ctx.lineTo(rx - 44, yE - 30); ctx.closePath(); ctx.fillStyle = D.lin(ctx, 0, Y0, 0, yE - 30, [[0, "rgba(255,214,70," + (0.42 * l / 100).toFixed(3) + ")"], [1, "rgba(255,214,70,0)"]]); ctx.fill(); } }
        /* épiderme : cellules incolores, cuticule dessous */
        [-1, 1].forEach(function(s){ var x0 = cx + s * (gap / 2 + gw - 3), xe = s > 0 ? W - 6 : 6, n, xa = x0, P = [150, 236, 320]; for (n = 0; n < 3; n++){ var xb = cx + s * P[n]; if (s > 0 ? xa > xe : xa < xe) break; var l0 = Math.min(xa, xb), ww = Math.abs(xb - xa); D.rr(ctx, l0, yE - 28, ww, 58, 14); ctx.fillStyle = D.lin(ctx, 0, yE - 28, 0, yE + 30, [[0, "#f7fcef"], [0.5, "#e3f1d3"], [1, "#c8dfb4"]]); ctx.fill(); ctx.strokeStyle = "#86ad72"; ctx.lineWidth = 1.8; ctx.stroke(); D.disc(ctx, l0 + ww / 2, yE + 3, 7, "#a9c9d6"); xa = xb; }
          ctx.strokeStyle = "#c79a2e"; ctx.lineWidth = 4.4; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(cx + s * (gap / 2 + gw * 0.8), yE + 32.5); ctx.lineTo(xe, yE + 32.5); ctx.stroke(); });
        garde(ctx, cx - gap / 2, yE, -1, a); garde(ctx, cx + gap / 2, yE, 1, a);
        if (l < 30){ ctx.fillStyle = "rgba(8,20,48," + (0.5 * (1 - l / 30)).toFixed(3) + ")"; ctx.fillRect(X0, Y0, LW, LH); }
        /* molécules : chacune passe par le pore ; leur nombre suit le débit */
        var L2 = Math.min(LW / 2 - 16, 190), N = 15, f = a, fe = a * (1 - h / 100) / 0.5; function voie(u, P){ var q = u * (P.length - 1), j = Math.min(P.length - 2, Math.floor(q)), z = q - j, A = P[Math.max(0, j - 1)], B = P[j], C = P[j + 1], E = P[Math.min(P.length - 1, j + 2)]; return [0, 1].map(function(m){ return 0.5 * (2 * B[m] + (C[m] - A[m]) * z + (2 * A[m] - 5 * B[m] + 4 * C[m] - E[m]) * z * z + (3 * B[m] - A[m] - 3 * C[m] + E[m]) * z * z * z); }); }
        for (i = 0; i < N; i++){ var p = T0 / 5.2 + i / N + 20, cy = Math.floor(p), u = p % 1, r1 = ha(i, cy % 97), r2 = ha(i + 40, cy % 89), z = (r1 - 0.5) * gap * 0.46, al = D.clamp((f * 1.02 - ha(i + 7, cy % 83)) * 9, 0, 1) * Math.min(1, u * 10, (1 - u) * 9); if (al > 0.02){ var q = voie(u, [[cx - 34 - L2 * (0.15 + 0.75 * r2), 398], [cx - 20 - 40 * r2, 350], [cx + z, yE + 36], [cx + z, yE - 30], [cx + (r1 - 0.42) * 46, 192], [cx + (r1 < 0.45 ? -1 : 1) * (28 + 44 * r2), 158]]); co2(ctx, q[0], q[1], T0 * (r2 - 0.5) * 3 + i, 5.6, al); }
          p = T0 / 4.6 + (i + 0.5) / N + 20; cy = Math.floor(p); u = p % 1; r1 = ha(i + 11, cy % 97); r2 = ha(i + 52, cy % 89); z = (r1 - 0.5) * gap * 0.46; al = D.clamp((fe * 1.02 - ha(i + 17, cy % 83) * (fe > 1 ? 1.02 : 1)) * 9, 0, 1) * Math.min(1, u * 10, (1 - u) * 6); if (al > 0.02){ q = voie(u, [[cx + (r2 - 0.5) * 120, 158], [cx + (r2 - 0.4) * 46, 194], [cx + z, yE - 30], [cx + z, yE + 36], [cx + 20 + 40 * r2, 350], [cx + 34 + L2 * (0.15 + 0.8 * r2), 402]]); eau(ctx, q[0], q[1], T0 * (r1 - 0.5) * 3, 5.4, al); } }
        /* CO₂ toujours présent dehors */
        for (i = 0; i < 4; i++) co2(ctx, cx - L2 * (0.25 + 0.2 * i) + 8 * Math.sin(T0 * 0.6 + i * 2), 352 + (i % 2) * 14 + 4 * Math.cos(T0 * 0.5 + i), T0 * 0.4 + i, 5.6, 0.8);
        ctx.restore(); });
      /* étiquettes */
      D.tag(ctx, "dans la feuille", 20, 109, {a:"left", s:13, c:"#2b6a3a"}); D.tag(ctx, mob ? "air, " + h + " % d'humidité" : "dehors : air à " + h + " % d'humidité", 20, 391, {a:"left", s:13, c:"#34618c"});
      var hi = dk ? "#22412f" : "#f4f9e6", hd = dk ? "#16283f" : "#e0eefa", xg = cx - gap / 2 - gw * 0.55; D.line(ctx, [[xg, yE - 26], [xg - 6, 210]], VE, 1.6); D.T(ctx, "cellule de garde", Math.max(xg + 24, 140), 200, {s:14, w:800, c:VE, a:"right", halo:hi});
      if (a > 0.02){ ctx.save(); ctx.globalAlpha *= D.clamp(a * 4, 0.45, 1); var t1 = "le CO₂ entre", t2 = "l'eau sort", w1 = D.tw(ctx, t1, 15, 800), w2 = D.tw(ctx, t2, 15, 800); D.T(ctx, t1, Math.max(cx - 84, 22 + w1), 322, {s:15, w:800, c:OR, a:"right", halo:hd}); D.T(ctx, t2, Math.min(cx + 84, W - 22 - w2), 322, {s:15, w:800, c:BL, a:"left", halo:hd}); ctx.restore(); }
      /* ---- deux réglettes ---- */
      D.card(ctx, 10, 418, W - 20, 54); G.R = [0, 1].map(function(j){ var x0 = j ? W / 2 + 14 : 30, x1 = j ? W - 30 : W / 2 - 14, v = j ? w : l, x = x0 + (x1 - x0) * v / 100, y = 455, co = j ? BL : "#b57a00"; D.T(ctx, (j ? "eau du sol : " : "lumière : ") + D.fx(v, 0) + " %", x0 - 6, 434, {s:14.5, w:800, c:co, a:"left"}); D.raw(ctx, function(){ D.line(ctx, [[x0, y], [x1, y]], dk ? "#2b3d58" : "#dde4ec", 7); }); if (x > x0) D.line(ctx, [[x0, y], [x, y]], j ? "#4b97dc" : "#f2bb2f", 7); if (!on && !drag) D.appel(ctx, x, y, 9, co, T0 + j * 0.4); D.dot(ctx, x, y, co, 8); return {x0:x0, x1:x1, y:y}; });
      /* ---- vue de face et bilan ---- */
      D.card(ctx, 10, 482, W - 20, 108); var xf = mob ? 62 : 74; D.raw(ctx, function(){ face(ctx, xf, 526, 0.83, a, dk); }); D.T(ctx, sC || sE ? "ouvert à " + D.fx(e.a * 100, 0) + " %" : "vu de face", xf, 578, {s:13.5, w:800, c:VE});
      var bx = mob ? 124 : 150, bw = W - bx - (mob ? 74 : 84), mx = 180; [["CO₂ qui entre", a * 100, OR, "#e8862f", sC, e.co2], ["eau perdue", a * (1 - h / 100) / 0.5 * 100, BL, "#4b97dc", sE, e.h2o]].forEach(function(q, j){ var y = 516 + j * 45; D.T(ctx, q[0], bx, y - 16, {s:14.5, w:800, c:q[2], a:"left"}); D.raw(ctx, function(){ D.rr(ctx, bx, y - 6, bw, 15, 7); ctx.fillStyle = dk ? "#24364f" : "#eef2f6"; ctx.fill(); D.rr(ctx, bx, y - 6, Math.max(3, bw * Math.min(1, q[1] / mx)), 15, 7); ctx.fillStyle = D.lin(ctx, 0, y - 6, 0, y + 9, [[0, D.shade(q[3], 0.22)], [1, q[3]]]); ctx.fill(); });
        D.line(ctx, [[bx + bw * 100 / mx, y - 9], [bx + bw * 100 / mx, y + 12]], D.MUT, 1.3, [3, 2]); D.T(ctx, q[4] ? D.fx(q[5], 0) + " %" : "?", W - 24, y + 1, {s:19, w:900, c:q[2], a:"right"}); }); D.T(ctx, "100 %", bx + bw * 100 / mx, 581, {s:12.5, w:700, c:D.MUT});
      ctx.restore(); V.end();
      /* cases et note */
      ro.set(0, sC || sE ? D.fx(e.a * 100, 0) + " %" : "?"); ro.set(1, sC ? D.fx(e.co2, 0) + " %" : "?"); ro.set(2, sE ? D.fx(e.h2o, 0) + " %" : "?"); ro.set(3, sC && sE ? e.h2o > 0.5 ? D.fx(e.co2 / e.h2o, 2) : "—" : "?");
      nt(on && !(sC && sE) ? (t < 3.4 ? "Ce pore s'appelle un <b>stomate</b> : deux cellules de garde, et un trou entre elles." : t < 12 ? "Le CO₂ de l'air entre par le pore ouvert et va jusqu'aux cellules vertes." : "L'eau du sol diminue : les cellules de garde se dégonflent et se rapprochent.") : l === 0 ? "La nuit, sans lumière, les stomates sont fermés : presque plus d'échanges." : w < 40 ? "Sol sec : la plante ferme ses stomates pour <b>garder son eau</b>, même en pleine lumière. Elle perd moins d'eau, mais elle fait moins de photosynthèse." : h < 30 ? "Air très sec : l'eau s'échappe vite, la plante risque de se faner. Plus l'air est sec, plus un stomate ouvert coûte cher en eau." : h >= 95 ? "Air presque saturé de vapeur : très peu d'eau s'échappe, même avec des stomates ouverts. Le CO₂ entre sans coûter d'eau." : e.a > 0.7 ? "Stomates bien ouverts : beaucoup de CO₂ entre, mais beaucoup d'eau s'échappe aussi." : "Ouverture partielle : un compromis entre le CO₂ gagné et l'eau perdue.", "ok"); }
    k.draw(render);
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); aS = etat(li.value, rh.value, sol).a; } else aS += (etat(li.value, rh.value, so.value).a - aS) * Math.min(1, dt * 4); render(); }).play(); drive(0);
  }
});
})();
/* </v8 b3-c07-stomates> */

/* ===== 3 · Transpiration ===== */
/* <v8 b3-c07-transpiration> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : un potomètre complet sur sa paillasse ; le rameau transpire, la bulle avance dans le tube gradué, le ventilateur souffle ; la courbe suit dans la carte du bas */
var Q = D.Q, H = 620, VT = "#0f7a5c", RG = "#c8372d", BL = "#1a5fa8", OG = "#b4530a";
SFA.sim({
  id:"b3-c07-transpiration", ch:"c07", tag:"Modèle chiffré · potomètre",
  titre:"Transpiration : chaleur, air sec, vent et stomates",
  resume:"Température, humidité, vent, stomates : de combien l'eau perdue par les feuilles change-t-elle ? La sève monte, la bulle du potomètre avance.",
  but:"Règle la température, l'humidité, le vent et l'ouverture des stomates. Regarde l'eau monter dans la tige et la bulle du potomètre avancer. Choisis le facteur à faire varier sur le graphe, et glisse le point. Glisse la maquette pour la tourner.",
  aRetenir:"La transpiration est l'évaporation de l'eau par les stomates. Elle augmente avec la température, quand l'air est sec et quand il y a du vent (qui emporte la vapeur) ; fermer les stomates la réduit fortement. Elle aspire l'eau depuis les racines par les vaisseaux de la tige (xylème) : c'est le moteur de la montée de la sève brute.",
  piege:"La plante ne « boit » pas par choix : l'eau est aspirée parce qu'elle s'évapore. Presque toute l'eau absorbée (plus de 95 %) est rejetée par transpiration ; une toute petite part sert à la photosynthèse et à la croissance. (Modèle simplifié : rameau de 200 cm² de feuilles, tube de 1 mm² de section ; valeurs d'exemple.)",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 25.6, T0 = 0, G = {}, mem = {}, drag = null, orb = Q.orbite(c);
    var fa = k.seg("Facteur sur le graphe", [["T", "Température"], ["v", "Vent"], ["h", "Humidité"], ["o", "Stomates"]], "T", stop);
    var T1 = k.slider("Température", 5, 40, 1, 22, "°C", stop), H1 = k.slider("Humidité de l'air", 10, 100, 5, 55, "%", stop), V1 = k.slider("Vitesse du vent", 0, 10, .5, 1, "m/s", stop), O1 = k.slider("Ouverture des stomates", 0, 100, 5, 100, "%", stop);
    var demo = D.demo(k, function(){ orb.remet(); bu = 12; vap = []; drive(0); }), ro = k.readouts(["Potomètre (200 cm² de feuilles)", "Eau perdue par m² de feuille", "Une feuille de 100 cm²", "Un arbre (200 m² de feuilles, 10 h)"]), nt = D.note(k);
    var t1 = 22, h1 = 55, v1 = 1, o1 = 100, sait = true, bu = 12, rot = 0, sev = 0, vap = [], gr = 7, acc = 0, ym = 20;
    function stop(){ if (demo.on) demo.stop(); sait = true; lis(); } function lis(){ t1 = +T1.value; h1 = +H1.value; v1 = +V1.value; o1 = +O1.value; }
    /* modèle : vapeur saturante, puis deux « résistances » en série, les stomates et l'air calme contre la feuille ; mmol/m²/s */
    function es(t){ return 0.6108 * Math.exp(17.27 * t / (t + 237.3)); } function E(t, h, v, o){ var gs = 0.35 * o / 100, gb = 0.5 + 0.9 * Math.sqrt(v); return gs > 0 ? 1 / (1 / gs + 1 / gb) * es(t) * (1 - h / 100) / 101.3 * 1000 : 0; } function mL(e){ return e * 64.8 * 0.02; }      /* mL par heure pour 200 cm² */
    /* ---- démo ---- */
    function drive(t){ var f = t < 13 ? "T" : "h", w = D.ease(D.u(t, 13.4, 15.4)), z = D.ease(D.u(t, TF - 0.9, TF - 0.1)); t1 = D.lerp(D.lerp(22, 35, D.ease(D.u(t, 7.8, 9.8))), 22, z); h1 = D.lerp(D.lerp(55, 20, w), 55, z); v1 = D.lerp(D.lerp(1, 6, w), 1, z); o1 = 100; if (fa.value !== f) fa.set(f); T1.set(Math.round(t1)); H1.set(Math.round(h1 / 5) * 5); V1.set(Math.round(v1 * 2) / 2); O1.set(100); sait = t >= 3.4 && t < 7.7 || t >= 10 && t < 13.2 || t >= 15.6 && t < TF - 0.9; }
    var va = [[22, 55, 1], [35, 55, 1], [35, 20, 6]].map(function(q){ return mL(E(q[0], q[1], q[2], 100)); }), VA = va.map(function(z){ return D.fx(z, 1); });
    var TI = [[0, "Quand une plante boit-elle le plus ?"],
      [3.4, [["À 22 °C : "], [VA[0] + " mL d'eau par heure", BL]], "la bulle avance quand la plante aspire l'eau"],
      [7.6, [["On chauffe à "], ["35 °C", OG]]],
      [10, [["Il fait chaud : "], [VA[1] + " mL par heure", BL]], "2 fois plus : l'eau s'évapore plus vite"],
      [13.2, [["Puis de l'"], ["air sec", OG], [" et du "], ["vent", OG]]],
      [15.6, [[VA[2] + " mL par heure", BL], [" : " + D.fx(va[2] / va[0], 0) + " fois plus"]], "le vent et l'air sec emportent la vapeur"],
      [19.8, [["Quand l'air est "], ["chaud, sec et venteux", OG]], ["l'eau s'évapore des feuilles et aspire celle du tube", "l'eau s'évapore et aspire celle du tube"]]];
    /* ---- paillasse : a de −0,99 à 0,98 ; 100 mm de tube = 0,80 ---- */
    var a0 = -0.99, a1 = 0.98, b0 = -0.44, b1 = 0.44, AP = 0.50, CT = 0.27, Z0 = -0.63, KM = 0.0080, FA = -0.55, FB = -0.27, FC = 0.86;
    var FE = [[0.62, 2.5, 0.38, 0.5], [0.66, -0.5, 0.40, 0.4], [0.76, 1.2, 0.38, 0.5], [0.80, -2.2, 0.36, 0.5], [0.89, 0.3, 0.40, 0.6], [0.94, 3.3, 0.36, 0.6], [1.02, 1.9, 0.33, 0.75], [1.06, -1.2, 0.32, 0.75], [1.14, 0.9, 0.26, 1.0], [1.16, -2.8, 0.26, 1.1]];
    function rng(){ gr = (gr * 16807) % 2147483647; return gr / 2147483647; }
    function trace(x, L, col){ x.beginPath(); L.forEach(function(p, i){ x[i ? "lineTo" : "moveTo"](p[0], p[1]); }); x.closePath(); x.fillStyle = col; x.fill(); }
    function rond(Y, a, b, cz, r, m){ var L = [], i; for (i = 0; i < (m || 28); i++){ var g = i / (m || 28) * 6.2832; L.push(Y.I(a, b + r * Math.cos(g), cz + r * Math.sin(g))); } return L; }
    function cadre(W, dk){ var ob = {a:-0.50 + orb.a * (orb.a < 0 ? 0.36 : 1.05), e:orb.e}, Y = Q.vue(1, 0, 0, dk, ob), X0 = 1e9, X1 = -1e9, Y0 = 1e9, Y1 = -1e9, f, h0 = 84, h2 = 402; [[a0, b0, 0], [a1, b0, 0], [a0, b1, 0], [a1, b1, 0], [a0, b0, -0.14], [a1, b0, -0.14], [a0, b1, -0.14], [a1, b1, -0.14], [AP, 0, 1.36], [FA, FB - 0.24, FC + 0.22], [AP + 0.45, 0, 0.9], [AP - 0.4, 0, 1.1]].forEach(function(p){ var q = Y.I(p[0], p[1], p[2]); X0 = Math.min(X0, q[0]); X1 = Math.max(X1, q[0]); Y0 = Math.min(Y0, q[1]); Y1 = Math.max(Y1, q[1]); }); f = Math.min((W - 18) / (X1 - X0), (h2 - h0) / (Y1 - Y0)); return Q.vue(f, W / 2 - f * (X0 + X1) / 2, (h0 + h2) / 2 - f * (Y0 + Y1) / 2, dk, ob); }
    /* feuille : deux moitiés de teintes différentes le long de la nervure */
    function feuille(x, Y, z, i, n){ var az = z[1] + 0.05 * v1 * 0.35 * Math.sin(T0 * (3 + v1 * 0.7) + i * 1.7), L = z[2], up = z[3] - 0.03 * v1 * Math.sin(T0 * (4 + v1 * 0.8) + i * 2.3) * 0.5, ca = Math.cos(az), sa = Math.sin(az), N = 10, mid = [], g = [], d = [], j; for (j = 0; j <= N; j++){ var u = j / N, l = L * (0.14 + 0.86 * u), cz = z[0] + L * (up * u - 0.62 * u * u), w = L * 0.27 * Math.sin(Math.PI * Math.pow(u, 0.78)), p = [AP + ca * l, sa * l, cz]; mid.push(Y.I(p[0], p[1], p[2])); g.push(Y.I(p[0] - sa * w, p[1] + ca * w, p[2] + w * 0.30)); d.push(Y.I(p[0] + sa * w, p[1] - ca * w, p[2] + w * 0.30)); }
      var s0 = Y.I(AP, 0, z[0] - 0.02); x.strokeStyle = n ? "#3c7a45" : "#4f9a4a"; x.lineWidth = Math.max(1.6, Y.S * 0.018); x.lineCap = "round"; x.beginPath(); x.moveTo(s0[0], s0[1]); x.lineTo(mid[0][0], mid[0][1]); x.stroke(); var k1 = n ? ["#2f7a45", "#3f9455"] : ["#3f9a50", "#5cb862"], sec = o1 < 30 ? 0.18 : 0; trace(x, mid.concat(g.slice().reverse()), D.mix(k1[0], "#a8a050", sec)); trace(x, mid.concat(d.slice().reverse()), D.mix(k1[1], "#b8b060", sec)); x.strokeStyle = n ? "rgba(200,240,190,.55)" : "rgba(235,255,220,.85)"; x.lineWidth = Math.max(1, Y.S * 0.010); x.beginPath(); mid.forEach(function(p, j){ x[j ? "lineTo" : "moveTo"](p[0], p[1]); }); x.stroke(); x.lineWidth = Math.max(0.6, Y.S * 0.005); [3, 5, 7].forEach(function(j){ x.beginPath(); [g, d].forEach(function(B){ x.moveTo(mid[j][0], mid[j][1]); x.lineTo(D.lerp(mid[j + 1][0], B[j + 1][0], 0.85), D.lerp(mid[j + 1][1], B[j + 1][1], 0.85)); }); x.stroke(); }); }
    function tige(x, Y, c0, c1, n){ var i, m = 9; Y.tige(x, [AP, 0, c0], [AP, 0, c1], 0.055, n ? "#3c7a45" : "#58a552"); Y.tige(x, [AP, 0, c0], [AP, 0, c1], 0.022, n ? "#7fc3ec" : "#bfe6fb"); for (i = 0; i < m; i++){ var u = ((i + sev) / m) % 1, p = Y.I(AP, 0, c0 + (c1 - c0) * u); D.disc(x, p[0], p[1], Math.max(1.7, Y.S * 0.016), "#1f6fc4"); } }
    /* tube gradué, réglette, petit bécher au bout, entonnoir à robinet */
    function decor(x, Y, n){ Y.socle(x, a0, a1, b0, b1, {sol:"parquet", ep:0.14}); }
    function tube(x, Y, n){ var aF = AP - 0.17, aE = -0.85, gl = n ? "#6f93bd" : "#cfe4f3", ea = n ? "#3f8cc8" : "#7cc4ee", i, p, q; [-0.50, 0.10].forEach(function(a){ Y.ombre(x, a, 0, 0.06, 0.2); Y.boite(x, a - 0.035, -0.05, 0, 0.07, 0.10, 0.03, n ? "#50678a" : "#8497b0"); Y.tige(x, [a, 0, 0.03], [a, 0, CT - 0.03], 0.03, n ? "#8ba0c0" : "#9fb0c6"); });
      Y.boite(x, Z0 - 0.05, 0.02, CT - 0.235, 100 * KM + 0.10, 0.012, 0.17, n ? ["#9fb0c8", "#b9c7db", "#8c9db8"] : ["#ffffff", "#fdfefe", "#dbe5ef"]); x.strokeStyle = n ? "#0f1c31" : "#2f4a6b"; for (i = 0; i <= 100; i += 10){ p = Y.I(Z0 + i * KM, 0.035, CT - 0.065); q = Y.I(Z0 + i * KM, 0.035, CT - (i % 50 ? 0.100 : 0.125)); x.lineWidth = i % 50 ? 1.1 : 1.8; x.beginPath(); x.moveTo(p[0], p[1]); x.lineTo(q[0], q[1]); x.stroke(); }
      Y.tige(x, [aE, 0, CT], [aE, 0, 0.06], 0.062, gl); Y.tige(x, [aE, 0, CT], [aE, 0, 0.06], 0.036, ea); Y.verre(x, aE, 0, 0, 0.12, 0.20, 0.13, "#7cc4ee");
      /* réserve d'eau au-dessus du tube */
      var ar = 0.235; Y.tige(x, [ar, 0, CT], [ar, 0, 0.50], 0.05, gl); Y.tige(x, [ar, 0, CT], [ar, 0, 0.50], 0.028, ea); var b = Y.I(ar, 0, 0.50), h = Y.I(ar, 0, 0.66), w0 = 0.02 * Y.rx, w1 = 0.085 * Y.rx, r1 = 0.085 * Y.ry; x.beginPath(); x.moveTo(b[0] - w0, b[1]); x.lineTo(h[0] - w1, h[1]); x.ellipse(h[0], h[1], w1, r1, 0, Math.PI, 0, true); x.lineTo(b[0] + w0, b[1]); x.closePath(); x.fillStyle = n ? "rgba(90,160,210,.55)" : "rgba(140,205,240,.75)"; x.fill(); x.strokeStyle = n ? "#a8c4e6" : "#5f86ab"; x.lineWidth = 1.4; x.stroke(); x.beginPath(); x.ellipse(h[0], h[1], w1, r1, 0, 0, 6.2832); x.fillStyle = n ? "#5aa0d2" : "#a9dcf6"; x.fill(); x.stroke(); Y.tige(x, [ar, -0.05, 0.40], [ar, 0.07, 0.40], 0.03, "#c8372d");
      Y.tige(x, [aE, 0, CT], [aF, 0, CT], 0.066, gl); Y.tige(x, [aE, 0, CT], [aF, 0, CT], 0.038, ea); var za = Z0 + bu * KM, al = D.clamp(Math.min((bu + 8) / 6, (101 - bu) / 5), 0, 1); x.save(); x.globalAlpha *= al; p = Y.I(za - 0.042, 0, CT); q = Y.I(za + 0.042, 0, CT); x.lineCap = "round"; x.strokeStyle = n ? "#0c1b33" : "#1a4f86"; x.lineWidth = Y.S * 0.088; x.beginPath(); x.moveTo(p[0], p[1]); x.lineTo(q[0], q[1]); x.stroke(); x.strokeStyle = "#ffffff"; x.lineWidth = Y.S * 0.064; x.stroke(); x.restore(); G.b = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; }
    function flacon(x, Y, n){ Y.ombre(x, AP, 0, 0.19, 0.24); Y.verre(x, AP, 0, 0, 0.18, 0.44, 0.38, n ? "#3f8cc8" : "#7cc4ee", function(z){ tige(z, Y, 0.08, 0.45, n); }); Y.cyl(x, AP, 0, 0.42, 0.155, 0.075, n ? "#8a5a33" : "#c98a52"); }
    function ventilo(x, Y, n){ var c0 = n ? "#8ba0c0" : "#dfe7f0", i, j; Y.ombre(x, FA, FB, 0.15, 0.24); Y.cyl(x, FA, FB, 0, 0.14, 0.04, n ? "#50678a" : "#5b6f8c"); Y.tige(x, [FA, FB, 0.04], [FA, FB, FC - 0.20], 0.04, n ? "#8ba0c0" : "#8497b0"); Y.tige(x, [FA - 0.09, FB, FC], [FA, FB, FC], 0.13, n ? "#50678a" : "#5b6f8c"); trace(x, rond(Y, FA + 0.02, FB, FC, 0.235), n ? "rgba(120,150,190,.16)" : "rgba(255,255,255,.35)");
      for (i = 0; i < 3; i++){ var L = [], g0 = rot + i * 2.0944; for (j = 0; j <= 12; j++){ var u = j / 12, r = 0.205 * Math.pow(Math.sin(Math.PI * Math.min(1, u * 0.5 + (u > 0.5 ? 0 : 0))), 0.6), g = g0 + (u < 0.5 ? -0.42 : 0.42) * Math.sin(u * Math.PI * 2) * (u < 0.5 ? 1 : -1); r = 0.205 * Math.sin(Math.PI * u); L.push(Y.I(FA + 0.03, FB + r * Math.cos(g0 + (u - 0.5) * 1.15), FC + r * Math.sin(g0 + (u - 0.5) * 1.15))); } trace(x, L, n ? "rgba(125,178,255,.80)" : "rgba(47,110,178,.85)"); }
      [0.235, 0.16, 0.08].forEach(function(r, m){ var P = rond(Y, FA + 0.045, FB, FC, r, 36); x.strokeStyle = n ? "#a8c4e6" : "#6f86a3"; x.lineWidth = m ? 1 : 2.6; x.beginPath(); P.concat([P[0]]).forEach(function(p, q){ x[q ? "lineTo" : "moveTo"](p[0], p[1]); }); x.stroke(); }); trace(x, rond(Y, FA + 0.05, FB, FC, 0.045), n ? "#a8c4e6" : "#2c5d96"); G.f = Y.I(FA, FB, FC); }
    function souffle(x, Y, n){ if (v1 < 0.3) return; var i; x.save(); x.lineCap = "round"; x.strokeStyle = n ? "#cfe4ff" : "#ffffff"; for (i = 0; i < 9; i++){ var u = (T0 * (0.22 + v1 * 0.13) + i * 0.377) % 1, a = FA + 0.1 + u * 0.95, b = FB + 0.30 * u + 0.16 * Math.sin(i * 2.4), cz = FC + 0.17 * Math.cos(i * 2.4) + 0.02 * Math.sin(u * 9 + i), l = 0.05 + 0.018 * v1, p = Y.I(a, b, cz), q = Y.I(a + l, b + 0.3 * l, cz); x.globalAlpha = Math.min(0.95, 0.35 + v1 * 0.1) * Math.min(1, u * 5, (1 - u) * 4); x.lineWidth = Math.max(1.4, Y.S * 0.014); x.beginPath(); x.moveTo(p[0], p[1]); x.lineTo(q[0], q[1]); x.stroke(); } x.restore(); }
    /* petite station : thermomètre et hygromètre */
    function station(x, Y, n){ Y.ombre(x, 0.84, -0.26, 0.10, 0.2); Y.boite(x, 0.70, -0.34, 0, 0.26, 0.06, 0.22, n ? "#31496d" : "#f1f5f9"); Y.plan(x, [0.72, -0.278, 0.20], [0.22, 0, 0], [0, 0, -0.18], function(z){ z.fillStyle = "#0e1f38"; z.fillRect(0, 0, 1, 1); z.fillStyle = "#ff9a5a"; z.fillRect(0.1, 0.16, 0.8 * D.clamp(t1 / 42, 0.05, 1), 0.24); z.fillStyle = "#6fb7ff"; z.fillRect(0.1, 0.58, 0.8 * h1 / 100, 0.24); }); G.s = Y.I(0.90, -0.27, 0.02); }
    /* ---- gestes ---- */
    var RNG = {T:[5, 40, [[10, "10"], [20, "20"], [30, "30"], [40, "40"]], "température (°C)", 1], v:[0, 10, [[0, "0"], [2, "2"], [4, "4"], [6, "6"], [8, "8"], [10, "10"]], "vent (m/s)", 0.5], h:[10, 100, [[25, "25"], [50, "50"], [75, "75"], [100, "100"]], "humidité de l'air (%)", 5], o:[0, 100, [[0, "0"], [25, "25"], [50, "50"], [75, "75"], [100, "100"]], "ouverture des stomates (%)", 5]};
    c.pointer(function(type, q){ var p = V.pt(q), A = G.A; if (!A) return; var hg = p.x > A.L - 14 && p.x < A.R + 14 && p.y > A.T - 20 && p.y < A.B + 24, hf = G.f && Math.hypot(p.x - G.f[0], p.y - G.f[1]) < 30; if (orb.geste(type, p, hg || hf || p.y > 404)) return;
      if (type === "move"){ c.cv.style.cursor = hg ? "ew-resize" : hf ? "pointer" : p.y < 404 ? "grab" : "default"; return; } if (type === "down"){ drag = hg ? "g" : null; if (hf){ stop(); V1.set(v1 > 0.3 ? 0 : 6); fa.set("v"); lis(); } }
      if (drag && (type === "down" || type === "drag")){ stop(); var r = RNG[fa.value], z = D.clamp(Math.round(A.ix(p.x) / r[4]) * r[4], r[0], r[1]); ({T:T1, v:V1, h:H1, o:O1})[fa.value].set(z); lis(); } if (type === "up") drag = null; });
    function graphe(ctx, o){ var q = {}, i, A; for (i in o) q[i] = o[i]; q.xt = o.xt.map(function(z){ return [z[0], null]; }); q.yt = o.yt.map(function(z){ return [z[0], null]; }); A = D.plot(ctx, q); o.xt.forEach(function(z){ D.T(ctx, z[1], A.X(z[0]), A.B + 13, {s:14, w:600, c:D.MUT}); }); o.yt.forEach(function(z){ D.T(ctx, z[1], A.L - 9, A.Y(z[0]), {s:14, w:600, c:D.MUT, a:"right"}); }); return A; }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, dk = D.dk(ctx), ti = D.titre(t, TI), e = E(t1, h1, v1, o1), m = mL(e), ref = mL(E(22, 55, 1, 100)), by = fa.value, tm = m < 0.05 ? "0" : D.fx(m, 1), f = m / ref;
      Q.fond(ctx, c.W, c.H); var ch = D.clamp((t1 - 24) / 14, 0, 1); if (ch > 0) D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, 0, 70, 0, 400, [[0, "rgba(255,170,80,0)"], [0.35, "rgba(255,160,70," + (0.42 * ch).toFixed(3) + ")"], [1, "rgba(255,170,80,0)"]]); ctx.fillRect(-400, 70, W + 800, 340); });
      if (on) Q.head(ctx, W, ti[1], ti[2], D.u(t, ti[0], ti[0] + 0.3));
      else Q.head(ctx, W, [[tm + " mL par heure", BL]], o1 === 0 ? ["stomates fermés : l'eau ne s'évapore plus, la bulle s'arrête", "stomates fermés : la bulle s'arrête"] : h1 >= 100 ? ["air saturé : l'eau ne s'évapore plus"] : f > 1.15 ? [D.nz(f, 1) + " fois plus qu'à 22 °C, 55 % d'humidité, vent faible", D.nz(f, 1) + " fois plus qu'au départ"] : f < 0.87 ? [D.fx(f * 100, 0) + " % de la valeur à 22 °C, 55 % d'humidité, vent faible", D.fx(f * 100, 0) + " % de la valeur de départ"] : ["eau aspirée par 200 cm² de feuilles"]);
      var Y = G.Y = cadre(W, dk);
      Q.scene(ctx, function(){ Q.calque(mem, ctx, W, H, "d" + Y.S.toFixed(2), function(x){ decor(x, Y, dk); });
        var L = [[-0.3, 0.0, function(){ tube(ctx, Y, dk); }], [FA, FB, function(){ ventilo(ctx, Y, dk); }], [AP - 0.01, 0, function(){ flacon(ctx, Y, dk); tige(ctx, Y, 0.49, 1.20, dk); }], [0.83, -0.31, function(){ station(ctx, Y, dk); }], [-0.1, -0.1, function(){ souffle(ctx, Y, dk); }]];
        FE.forEach(function(z, i){ L.push([AP + Math.cos(z[1]) * z[2] * 0.5, Math.sin(z[1]) * z[2] * 0.5, function(){ feuille(ctx, Y, z, i, dk); }]); }); Y.trie(ctx, L);
        vap.forEach(function(z){ var p = Y.I(z.a, z.b, z.c), al = Math.min(1, z.t * 4, (1.9 - z.t) * 1.4); if (al <= 0) return; ctx.save(); ctx.globalAlpha *= al; D.disc(ctx, p[0], p[1], Math.max(2.2, Y.S * 0.021), dk ? "#8fd0ff" : "#2f86d6"); D.disc(ctx, p[0] - 0.7, p[1] - 0.8, Math.max(0.8, Y.S * 0.007), "#ffffff"); ctx.restore(); }); });
      /* graduations, étiquettes */
      [0, 50, 100].forEach(function(z){ var p = Y.I(Z0 + z * KM, 0.035, CT - 0.18); D.raw(ctx, function(){ D.T(ctx, String(z), p[0], p[1], {s:12.5, w:800, c:"#24405f"}); }); });
      var fs = mob ? 14 : 15, bx = Y.I(Z0 + 30 * KM, 0.035, CT - 0.235); Q.tag(ctx, mob ? 84 : 104, 364, [[sait ? tm + " mL/h" : "? mL/h", BL, mob ? 17 : 19], ["eau aspirée", "#2c5d96", 14]], bx[0], bx[1], W);
      Q.tag(ctx, W - (mob ? 74 : 88), 364, [[D.fx(t1, 0) + " °C, air à " + D.fx(h1, 0) + " %", OG, fs], ["vent : " + D.nz(Math.round(v1 * 2) / 2, 1) + " m/s", "#2c5d96", fs]], G.s[0], G.s[1], W);
      if (!SFA.studio) orb.conseil(ctx, 92, 92, T0);
      /* carte du bas : eau aspirée selon le facteur choisi */
      var y0 = 408, x0 = 14, w0 = W - 28, r = RNG[by]; Q.carte(ctx, x0, y0, w0, H - y0 - 12); function fv(x, d){ return mL(E(by === "T" ? x : t1, by === "h" ? x : h1, by === "v" ? x : v1, by === "o" ? x : o1)); }
      var mx = Math.max(fv(r[0]), fv(r[1]), m), cib = on ? 20 : [5, 10, 20, 30, 40].filter(function(z){ return z >= mx * 1.02; })[0] || 50; ym = cib; var ps = ym / (ym === 5 ? 5 : ym === 30 ? 3 : 4), yt = [], i; for (i = 0; i <= ym + 1e-6; i += ps) yt.push([i, D.nz(i, 1)]);
      var A = G.A = graphe(ctx, {L:x0 + 44, R:x0 + w0 - 24, T:y0 + 38, B:H - 56, x0:r[0], x1:r[1], y0:0, y1:ym * 1.06, xt:r[2], yt:yt}); D.T(ctx, "eau aspirée (mL par heure)", x0 + 16, y0 + 18, {s:14, w:800, c:BL, a:"left"}); D.T(ctx, r[3], A.R + 8, A.B + 30, {s:14, w:700, c:D.MUT, a:"right"});
      var xv = {T:t1, v:v1, h:h1, o:o1}[by], K = [], lim = on && t < 9.9 ? t1 : r[1]; ctx.save(); ctx.beginPath(); ctx.rect(A.L - 2, A.T - 4, A.R - A.L + 8, A.B - A.T + 8); ctx.clip(); for (i = 0; i <= 80; i++){ var xx = r[0] + (Math.min(lim, r[1]) - r[0]) * (by === "v" ? i * i / 6400 : i / 80); K.push([A.X(xx), A.Y(fv(xx))]); } D.line(ctx, K, BL, 3.4); ctx.restore();
      var px = A.X(xv), py = A.Y(m); D.line(ctx, [[px, A.B], [px, py]], D.OTX, 1.8, [4, 4]); if (!on) D.appel(ctx, px, py, 9, BL, T0); D.dot(ctx, px, py, BL, 7.5); if (sait){ var dr = px > A.L + 76 && !(px < A.R - 90 && fv(xv - (r[1] - r[0]) * 0.1) > m); D.T(ctx, tm, px + (dr ? -14 : 14), py - 13, {s:16, w:900, c:BL, a:dr ? "right" : "left", halo:true}); } V.end();
      ro.set(0, sait ? (m ? "≈ " : "") + tm + " mL/h ; bulle : " + D.fx(m / 0.06, 0) + " mm/min" : "?"); ro.set(1, sait ? e ? D.fx(e, 1) + " mmol/m²/s ≈ " + D.fx(e * 64.8, 0) + " g/h" : "0" : "?"); ro.set(2, sait ? (e ? D.fx(e * 0.648, 1) : "0") + " g/h" : "?"); ro.set(3, sait ? (e ? "≈ " : "") + D.fx(e * 129.6, 0) + " L" : "?");
      nt(!sait && t < 3.5 ? "Un <b>potomètre</b> mesure l'eau absorbée : le rameau est relié à un tube gradué où avance une bulle d'air. Film accéléré 10 fois." : !sait ? "On change l'air autour des feuilles : regarde la vitesse de la bulle." : o1 === 0 ? "Stomates fermés : la perte d'eau est presque nulle (il reste un peu de perte par la cuticule, ignorée ici)." : h1 >= 100 ? "Air saturé de vapeur : l'eau ne peut plus s'évaporer, la bulle s'arrête, même avec des stomates ouverts." : f > 1.5 ? "Transpiration forte : " + D.nz(f, 1) + " fois la valeur de départ (22 °C, 55 %, 1 m/s). La plante doit trouver beaucoup d'eau dans le sol." : f < 0.6 ? "Transpiration faible (" + D.fx(f * 100, 0) + " % de la valeur de départ) : air frais, humide, calme ou stomates presque fermés." : "L'eau s'évapore par les stomates des feuilles ; elle aspire l'eau de la tige, puis celle du tube : la bulle avance. Film accéléré 10 fois.", "ok"); }
    k.draw(render);
    k.loop(function(){ var dt = tick(); T0 += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; bu = 12; } drive(demo.t); } else lis(); var m = mL(E(t1, h1, v1, o1)); rot += dt * v1 * 2.6; sev += dt * m * 0.16; bu += dt * m / 0.36; if (bu > 101) bu = -6;
      acc += dt * m * 1.15; while (acc >= 1){ acc -= 1; var z = FE[Math.floor(rng() * FE.length)], u = 0.35 + 0.6 * rng(); vap.push({a:AP + Math.cos(z[1]) * z[2] * u, b:Math.sin(z[1]) * z[2] * u, c:z[0] + 0.05 * rng(), t:0, d:rng() - 0.5}); } vap.forEach(function(z){ z.t += dt; z.c += dt * (0.13 + 0.04 * z.d); z.a += dt * (0.03 + v1 * 0.055); z.b += dt * 0.05 * z.d; }); vap = vap.filter(function(z){ return z.t < 1.9 && z.a < 1.5; }); render(); }).play(); drive(0);
  }
});
})();
/* </v8 b3-c07-transpiration> */

/* ===== 4 · Comptage de stomates ===== */
/* <v8 b3-c07-comptage-stomates> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : l'épiderme au trait dans le champ du microscope, à l'échelle ; on compte, on divise par l'aire, on change d'endroit, puis on passe à la feuille entière */
var M = D.M, H = 600, AM = 0.040, AC = AM * AM * 0.8660254;      /* maille de l'épiderme (mm), aire d'une cellule (mm²) */
var DEN = {n:{s:460, i:0}, h:{s:0, i:210}, c:{s:0, i:390}, t:{s:120, i:200}, k:{s:28, i:28}}, KE = {n:1, h:2, c:3, t:4, k:5}, NOM = {n:"Nénuphar", h:"Hêtre", c:"Chêne", t:"Tomate", k:"Cactus"};
function ha(i, j, k){ var s = Math.sin(i * 127.1 + j * 311.7 + k * 74.7) * 43758.5453; return s - Math.floor(s); }
function cen(i, j){ return [AM * (i + j / 2 + (ha(i, j, 1) - 0.5) * 0.42), AM * (0.8660254 * j + (ha(i, j, 2) - 0.5) * 0.42)]; }
function som(i, j, v){ var a = v ? cen(i + 1, j + 1) : cen(i, j), b = cen(i + 1, j), d = cen(i, j + 1); return [(a[0] + b[0] + d[0]) / 3, (a[1] + b[1] + d[1]) / 3]; }      /* sommet commun à trois cellules */
/* stomates de la feuille dont le centre est à moins de r du point (x, y), en mm ; un au plus par cellule, avec la probabilité qui donne la bonne densité */
function stom(x, y, r, rho, sel){ var L = [], j0 = Math.floor((y - r) / (AM * 0.866)) - 2, j1 = Math.ceil((y + r) / (AM * 0.866)) + 1, i, j; for (j = j0; j <= j1; j++) for (i = Math.floor((x - r) / AM - j / 2) - 2; i <= Math.ceil((x + r) / AM - j / 2) + 1; i++) if (ha(i, j, 20 + sel) < rho * AC){ var p = som(i, j, 0), d = Math.hypot(p[0] - x, p[1] - y); if (d < r) L.push({x:p[0], y:p[1], a:ha(i, j, 7) * 3.1416, k:i + "," + j, d:d}); } return L.sort(function(a, b){ return a.x - b.x; }); }
/* parois sinueuses des cellules autour de (x, y) */
var PAR = {k:"", p:null};
function parois(x, y, r, amp){ var i0 = Math.round(x / AM), j0 = Math.round(y / AM), key = [i0, j0, r.toFixed(2), amp].join(), P, i, j; if (PAR.k === key) return PAR.p; P = new Path2D(); function arete(A, B, s){ var dx = B[0] - A[0], dy = B[1] - A[1], n, u, w; P.moveTo(A[0], A[1]); for (n = 1; n <= 12; n++){ u = n / 12; w = amp * Math.sin(u * 9.4248) * Math.sin(u * 3.1416) * s; P.lineTo(A[0] + dx * u - dy / AM * w, A[1] + dy * u + dx / AM * w); } }
  for (j = Math.floor((y - r) / (AM * 0.866)) - 2; j <= Math.ceil((y + r) / (AM * 0.866)) + 1; j++) for (i = Math.floor((x - r) / AM - j / 2) - 2; i <= Math.ceil((x + r) / AM - j / 2) + 1; i++){ var A = som(i, j, 0); [[i, j], [i - 1, j], [i, j - 1]].forEach(function(q, m){ arete(A, som(q[0], q[1], 1), ha(i, j, 11 + m) < 0.5 ? -1 : 1); }); }
  PAR.k = key; PAR.p = P; return P; }
/* feuilles au trait : repère (x de −0,5 à 0,5 ; y de 0 en bas à 1 en haut) ; renvoie les points en mm autour du centre de la feuille */
function bordF(esp){ var P = [], n, u, w, i; if (esp === "n"){ for (i = 0; i <= 60; i++){ u = -Math.PI / 2 + 0.16 + (6.2832 - 0.32) * i / 60; P.push([Math.cos(u) * 0.46, 0.5 + Math.sin(u) * 0.46]); } P.push([0, 0.50]); return P; }
  if (esp === "k"){ for (i = 0; i < 60; i++){ u = 6.2832 * i / 60; P.push([Math.sin(u) * (0.30 + 0.05 * Math.cos(u)), 0.5 - Math.cos(u) * 0.48 + 0.02]); } return P; }
  for (n = 0; n < 2; n++) for (i = 0; i <= 70; i++){ u = n ? 1 - i / 70 : i / 70; if (esp === "h") w = 0.285 * Math.pow(Math.max(0, Math.sin(Math.PI * Math.pow(u, 0.88))), 0.86) * (1 + 0.016 * Math.cos(u * 50)); else if (esp === "c") w = 0.335 * Math.pow(Math.max(0, Math.sin(Math.PI * Math.pow(u, 1.25))), 0.72) * (0.80 + 0.26 * Math.cos(u * 31.4 - 1.2)); else w = 0.33 * Math.pow(Math.max(0, Math.sin(Math.PI * Math.pow(u, 0.72))), 0.9) * (0.90 + 0.17 * (1 - 2 * Math.abs((u * 7.5) % 1 - 0.55))); P.push([(n ? 1 : -1) * Math.max(0, w), 0.07 + 0.93 * u]); } return P; }
function nerv(esp){ var L = [], i, u, s; if (esp === "n"){ for (i = 0; i < 13; i++){ u = -Math.PI / 2 + 0.16 + (6.2832 - 0.32) * (i + 0.5) / 13; L.push([[0, 0.5], [Math.cos(u) * 0.24, 0.5 + Math.sin(u) * 0.24], [Math.cos(u) * 0.43, 0.5 + Math.sin(u) * 0.43]]); } return L; }
  if (esp === "k"){ for (i = 0; i < 17; i++){ var x = ((i % 3) - 1) * 0.17 + (Math.floor(i / 3) % 2 ? 0.07 : -0.02), y = 0.13 + Math.floor(i / 3) * 0.145; L.push([[x - 0.022, y - 0.02], [x + 0.022, y + 0.02]]); L.push([[x + 0.022, y - 0.02], [x - 0.022, y + 0.02]]); } return L; }
  L.push([[0, -0.06], [0.008, 0.45], [0, 0.985]]); var nb = esp === "h" ? 7 : 5; for (i = 0; i < nb; i++) for (s = -1; s < 2; s += 2){ u = 0.12 + i * 0.70 / nb; var z = u + (esp === "h" ? 0.19 : 0.15), B = bordF(esp), k = Math.round(D.clamp((z - 0.07) / 0.93, 0, 1) * 70), b = Math.abs(B[k][0]) * 0.93; L.push([[0, u], [s * b * 0.52, u + (z - u) * 0.40], [s * b, z]]); } return L; }
SFA.sim({
  id:"b3-c07-comptage-stomates", ch:"c07", tag:"Original · microscope",
  titre:"Empreinte de feuille : compte les stomates",
  resume:"Au microscope, compte les stomates dans un champ, déduis la densité, puis le total sur la feuille. Plus tu comptes de champs, plus c'est juste.",
  but:"Touche chaque stomate pour le compter, ou laisse « Compter ce champ » le faire. Glisse la feuille sous le microscope, ou passe au champ suivant : la densité moyenne se précise. Compare les espèces et les faces.",
  aRetenir:"Densité de stomates = nombre de stomates ÷ aire du champ observé. Elle varie selon l'espèce, la face de la feuille et le milieu : feuille de nénuphar (flottante) : stomates sur la face supérieure ; feuille de hêtre ou de chêne : face inférieure (à l'ombre, moins de pertes d'eau) ; plante des milieux secs : peu de stomates.",
  piege:"Un seul champ ne suffit pas : le nombre varie d'un champ à l'autre par hasard. Il faut faire la moyenne de plusieurs champs. N'oublie pas de convertir : aire du champ en mm² (disque : π × rayon²) et 1 cm² = 100 mm². (Densités indicatives, champs d'exemple.)",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 25.4, T0 = 0, G = {}, dn = null, FL = [[-13.85, -11.0], [16.10, 12.0], [-9.00, 27.0], [12.0, -24.0], [-16.0, 9.0], [6.0, 2.0], [20.0, -6.0], [-5.0, -30.0]];
    var sp = k.select("Espèce", [["n", "Nénuphar"], ["h", "Hêtre"], ["c", "Chêne"], ["t", "Tomate"], ["k", "Cactus (raquette)"]], "h", function(v){ stop(); neuf(); if (!DEN[v][fa.value] && DEN[v][fa.value === "s" ? "i" : "s"]) fa.set(fa.value === "s" ? "i" : "s"); });
    var fa = k.seg("Face observée", [["s", "Supérieure"], ["i", "Inférieure"]], "i", function(){ stop(); neuf(); });
    var dia = k.slider("Diamètre du champ", .2, .6, .05, .4, "mm", function(){ stop(); voir = false; }), surf = k.slider("Surface de la feuille (une face)", 10, 200, 10, 50, "cm²", function(){ stop(); });
    var demo = D.demo(k, function(){ sp.set("h"); fa.set("i"); dia.set(.4); surf.set(50); drive(0); });
    k.button("Compter ce champ", function(){ stop(); auto = 0; }); k.button("Vérifier mon compte", function(){ stop(); voir = true; }); k.button("Champ suivant", function(){ stop(); suite(); });
    var ro = k.readouts(["Stomates comptés", "Densité dans ce champ", "Densité moyenne", "Total sur cette face"]), nt = D.note(k);
    /* état : position (mm), stomates marqués, champs notés, passage d'un champ à l'autre, comptage automatique */
    var off = FL[0].slice(), marks = {}, champs = [], trans = null, auto = null, voir = false, nf = 0, phase = 9, vis = 1;
    function neuf(){ marks = {}; champs = []; voir = false; auto = null; trans = null; }
    function stop(){ if (demo.on){ demo.stop(); vis = 1; if (trans && trans.u > 0){ off = trans.b.slice(); } trans = null; phase = 9; } }
    function dedans(x, y){ var s = sp.value + fa.value; return stom(x, y, dia.value / 2, DEN[sp.value][fa.value], KE[sp.value] + (fa.value === "s" ? 0 : 10)); }
    function aire(){ return Math.PI * dia.value * dia.value / 4; }
    function tous(L){ return L.every(function(q){ return marks[q.k]; }); }
    function suite(){ var L = dedans(off[0], off[1]); if (tous(L)) champs.push({n:L.length, d:L.length / aire(), x:off[0], y:off[1]}); if (champs.length > 40) champs.shift(); nf = (nf + 1) % 1000; var f = FL[nf % FL.length], r = Math.floor(nf / FL.length); trans = {a:off.slice(), b:[f[0] + r * 1.7 % 9, f[1] - r * 1.3 % 7], u:0}; voir = false; auto = null; }
    function mk(L, m){ L.forEach(function(q, i){ if (i < m) marks[q.k] = 1; }); }
    /* ---- démo : tout l'état vient du temps ---- */
    function drive(t){ var z = aire(), i, L; neuf(); nf = 0; function champ(i, u){ off = FL[i].slice(); L = dedans(off[0], off[1]); mk(L, Math.round(L.length * u)); } function note(i){ L = dedans(FL[i][0], FL[i][1]); champs.push({n:L.length, d:L.length / z, x:FL[i][0], y:FL[i][1]}); }
      phase = t < 3.4 ? 0 : t < 7.6 ? 1 : t < 11.2 ? 2 : t < 15.8 ? 3 : t < 19.4 ? 4 : 5;
      if (t < 3.4){ off = [FL[0][0] - 0.16 * Math.pow(1 - D.u(t, 0, 3.2), 2), FL[0][1]]; }
      else if (t < 11.2) champ(0, D.u(t, 3.7, 7.3));
      else if (t < 12.2){ note(0); trans = {a:FL[0], b:FL[1], u:D.u(t, 11.2, 12.2)}; }
      else if (t < 13.5){ note(0); champ(1, D.u(t, 12.2, 13.2)); nf = 1; }
      else if (t < 14.5){ note(0); note(1); trans = {a:FL[1], b:FL[2], u:D.u(t, 13.5, 14.5)}; }
      else { note(0); note(1); champ(2, D.u(t, 14.5, 15.5)); nf = 2; if (t > 15.6) note(2); }
      vis = Math.min(1, 1 - D.u(t, TF - 0.4, TF)); }
    function grand(v){ return v >= 999500 ? D.nz(v / 1e6, 2) + (v >= 1.995e6 ? " millions" : " million") : v >= 1e5 ? D.fx(Math.round(v / 1e4) * 1e4, 0) : D.fx(Math.round(v / 1e3) * 1e3, 0); }
    /* ---- gestes : toucher un stomate, glisser la feuille ---- */
    c.cv.style.touchAction = "pan-y"; c.pointer(function(type, q){ var p = V.pt(q), d; if (!G.R) return; d = Math.hypot(p.x - G.x, p.y - G.y) < G.R;
      if (type === "move"){ c.cv.style.cursor = d ? "pointer" : "default"; return; }
      if (type === "down" && d){ stop(); dn = {x:p.x, y:p.y, o:off.slice(), g:false, p:p}; }
      if (type === "drag" && dn){ dn.p = p; if (!dn.g && Math.hypot(p.x - dn.x, p.y - dn.y) > 7){ dn.g = true; trans = null; auto = null; voir = false; } if (dn.g) off = [dn.o[0] - (p.x - dn.x) / G.e, dn.o[1] - (p.y - dn.y) / G.e]; }
      if (type === "up" && dn){ if (!dn.g && !trans){ var best = null, bd = Math.max(15, 15e-3 * G.e); dedans(off[0], off[1]).forEach(function(s){ var z = Math.hypot(G.x + (s.x - off[0]) * G.e - dn.x, G.y + (s.y - off[1]) * G.e - dn.y); if (z < bd){ bd = z; best = s; } }); if (best){ if (marks[best.k]) delete marks[best.k]; else marks[best.k] = 1; } } dn = null; } });
    /* ---- dessin ---- */
    function stomate(ctx, x, y, a, e, mode){ var col = mode === 1 ? "BL" : mode === 2 ? "OR" : "EN", l = 0.0135 * e, w = 0.0100 * e; D.raw(ctx, function(){ ctx.save(); ctx.translate(x, y); ctx.rotate(a); if (mode === 3) ctx.globalAlpha *= 0.35; ctx.beginPath(); ctx.ellipse(0, 0, l, w, 0, 0, 6.2832); ctx.fillStyle = mode === 1 ? M.pale(ctx, "BL", 0.62).slice(1) : mode === 2 ? M.pale(ctx, "OR", 0.5).slice(1) : M.pale(ctx, "EN", 0.88).slice(1); ctx.fill(); ctx.strokeStyle = M.col(ctx, col); ctx.lineWidth = mode === 1 ? 2 : 1.4; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-l, 0); ctx.lineTo(-l * 0.5, 0); ctx.moveTo(l * 0.5, 0); ctx.lineTo(l, 0); ctx.lineWidth = 1; ctx.stroke(); ctx.beginPath(); ctx.moveTo(-l * 0.56, 0); ctx.quadraticCurveTo(0, -w * 0.62, l * 0.56, 0); ctx.quadraticCurveTo(0, w * 0.62, -l * 0.56, 0); ctx.fillStyle = M.col(ctx, col); ctx.fill();
      if (e > 560){ ctx.fillStyle = M.col(ctx, col); [[-0.45, 0.6], [0, 0.70], [0.45, 0.6]].forEach(function(q){ [-1, 1].forEach(function(s){ ctx.beginPath(); ctx.arc(q[0] * l, s * q[1] * w, Math.max(0.8, w * 0.10), 0, 6.2832); ctx.fill(); }); }); } ctx.restore(); }); }
    function champV(ctx, x, y, cx, cy, R, e, al){ if (al <= 0.02) return; var r = dia.value / 2, L = stom(x, y, r + 0.016, DEN[sp.value][fa.value], KE[sp.value] + (fa.value === "s" ? 0 : 10)); D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha *= al; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 6.2832); ctx.clip(); ctx.save(); ctx.translate(cx - x * e, cy - y * e); ctx.scale(e, e); ctx.strokeStyle = M.pale(ctx, "EN", 0.56).slice(1); ctx.lineWidth = 1.15 / e; ctx.lineJoin = "round"; ctx.stroke(parois(x, y, r, fa.value === "s" ? 0.0035 : 0.0068)); ctx.restore();
      L.forEach(function(q){ stomate(ctx, cx + (q.x - x) * e, cy + (q.y - y) * e, q.a, e, q.d >= r ? 3 : marks[q.k] ? 1 : voir ? 2 : 0); }); ctx.restore(); }); }
    function feuille(ctx, cx, cy, h, px, py){ var esp = sp.value, B = bordF(esp).map(function(p){ return [cx + p[0] * h, cy + (0.5 - p[1]) * h]; }); M.zone(ctx, function(g){ B.forEach(function(p, i){ g[i ? "lineTo" : "moveTo"](p[0], p[1]); }); g.closePath(); }, "VE", 0.10);
      nerv(esp).forEach(function(L, i){ D.raw(ctx, function(){ var P = L.map(function(p){ return [cx + p[0] * h, cy + (0.5 - p[1]) * h]; }); ctx.save(); ctx.strokeStyle = M.col(ctx, "VE"); ctx.globalAlpha *= i ? 0.55 : 0.9; ctx.lineWidth = i ? 1 : 1.7; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(P[0][0], P[0][1]); if (P.length > 2) ctx.quadraticCurveTo(P[1][0], P[1][1], P[2][0], P[2][1]); else ctx.lineTo(P[1][0], P[1][1]); ctx.stroke(); ctx.restore(); }); });
      M.line(ctx, B.concat([B[0]]), "VE", 1.7); var pt = [cx + px / 100 * h, cy + py / 100 * h]; return pt; }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 440, on = demo.on, t = demo.t, A = aire(), esp = sp.value, rho = DEN[esp][fa.value], qui = esp === "k" ? "la raquette" : "la feuille";
      var xy = trans ? trans.b : off, L = trans ? [] : dedans(off[0], off[1]), n = L.length, m = L.filter(function(q){ return marks[q.k]; }).length, plein = !trans && m === n && (on ? phase !== 0 : true), N = champs.length, moy = N ? champs.reduce(function(a, q){ return a + q.d; }, 0) / N : null, base = moy != null ? moy : plein ? n / A : null, tot = base == null ? null : base * surf.value * 100;
      var sd = on ? (phase === 2 || phase >= 3 && plein) : plein, sm = on ? phase >= 4 : moy != null, st = on ? phase === 5 : tot != null, d1 = D.fx(n / A, 0), dm = moy == null ? "?" : D.fx(moy, 0);
      M.page(ctx, W, H); ctx.save(); ctx.globalAlpha *= vis;
      /* titre */
      var TI = [[0, "Combien de stomates sur une feuille ?"], [3.4, [["On les "], ["compte", "BL"], [" dans un petit "], ["rond", "VE"]]], [7.6, [[D.fx(n, 0) + " stomates", "BL"], [" : "], [d1 + " par mm²", "RO"]], "densité = nombre de stomates ÷ aire observée"], [11.2, "Ailleurs, le nombre change"], [15.8, [["Moyenne de 3 champs : "], [dm + " par mm²", "RO"]]], [19.4, [["Une feuille : "], ["1 million de stomates", "BL"]], ["50 cm² de hêtre, avec environ 210 stomates par mm²", "50 cm² de hêtre, à 210 stomates par mm²"]]], ti = D.titre(t, TI);
      if (on) M.head(ctx, W, ti[1], ti[2], D.u(t, ti[0], ti[0] + 0.3));
      else if (!rho) M.head(ctx, W, [[NOM[esp] + " : "], ["aucun stomate ici", "RO"]], ["change de face : ils sont de l'autre côté"]);
      else if (voir && m < n) M.head(ctx, W, [["Il en manque "], [String(n - m), "OR"]], "les oubliés sont en orange : touche-les");
      else if (!trans && plein) M.head(ctx, W, [[D.fx(n, 0) + " stomate" + (n > 1 ? "s" : ""), "BL"], [" : "], [d1 + " par mm²", "RO"]], ["champ compté : passe au champ suivant, il sera noté", "passe au champ suivant : il sera noté"]);
      else M.head(ctx, W, [[m ? m + " compté" + (m > 1 ? "s" : "") : "Compte les stomates", "BL"]], ["touche chaque stomate, ou glisse la feuille pour changer d'endroit", "touche chaque stomate, ou glisse la feuille"]);
      /* équation */
      var ye = 118, es = {s:mob ? 20.5 : 29, mx:W - 36}, f5 = on ? phase === 5 : false, f4 = on && phase === 4;
      if (f5) M.eq(ctx, [[dm + " par mm²", "RO"], " × ", [D.fx(surf.value * 100, 0) + " mm²", "VE"], " ≈ ", [D.fx(Math.round(tot / 1e4) * 1e4, 0), "BL"]], W / 2, ye, es);
      else if (f4) M.eq(ctx, [{f:[[[champs.map(function(q){ return D.fx(q.d, 0); }).join(" + "), "RO"]], ["3 champs"]]}, " ≈ ", [dm + " par mm²", "RO"]], W / 2, ye, es);
      else M.eq(ctx, [["densité", "RO"], " = ", {f:[[[(trans ? "?" : on && phase === 0 ? "?" : String(m)) + " stomate" + (m > 1 || trans || phase === 0 ? "s" : ""), "BL"]], [[D.fx(A, 3) + " mm²", "VE"]]]}, sd && !trans && n ? " ≈ " : " = ", [sd && !trans ? d1 + " par mm²" : "?", "RO"]], W / 2, ye, es);
      /* champ du microscope */
      var R = G.R = mob ? 134 : 146, cx = G.x = mob ? 18 + R : 26 + R, cy = G.y = 164 + R, e = G.e = 2 * R / dia.value, lf = {n:0.92, h:0.58, c:0.80, t:0.70, k:0.72}[esp], av = W - 24 - cx - R, fh = mob ? Math.min(100, 58 / lf) : Math.min(236, av / lf), fx = mob ? W - 42 : cx + R + 10 + Math.max(av, 100) / 2, fy = mob ? 218 : 306, pos = trans ? [D.lerp(trans.a[0], trans.b[0], D.ease(trans.u)), D.lerp(trans.a[1], trans.b[1], D.ease(trans.u))] : off, pt = feuille(ctx, fx, fy, fh, pos[0], pos[1]);
      champs.slice(-8).forEach(function(q){ M.pt(ctx, fx + q.x / 100 * fh, fy + q.y / 100 * fh, "GR", mob ? 2 : 3); });
      if (!mob){ [[-1, pt[1] - 5], [1, pt[1] + 5]].forEach(function(q){ var dx = pt[0] - cx, dy = q[1] - cy, D0 = Math.hypot(dx, dy); if (D0 < R + 2) return; var a = Math.atan2(dy, dx) + q[0] * Math.acos(R / D0); M.line(ctx, [[pt[0], q[1]], [cx + Math.cos(a) * R, cy + Math.sin(a) * R]], "VE", 1, [4, 4]); }); }
      M.cercle(ctx, pt[0], pt[1], mob ? 4 : 5.5, "VE", 2, true); M.cercle(ctx, cx, cy, R, "VE", 1, true);
      if (trans){ var u = trans.u, v = trans.b[0] > trans.a[0] ? 1 : -1; if (u < 0.5) champV(ctx, trans.a[0] + v * u * u * 0.8, trans.a[1], cx, cy, R, e, 1 - D.u(u, 0.25, 0.5)); else champV(ctx, trans.b[0] - v * (1 - u) * (1 - u) * 0.8, trans.b[1], cx, cy, R, e, D.u(u, 0.5, 0.75)); } else champV(ctx, off[0], off[1], cx, cy, R, e, 1);
      M.cercle(ctx, cx, cy, R, "VE", 2.6); M.cote(ctx, cx - R, cy + R + 16, cx + R, cy + R + 16, D.nz(dia.value, 2) + " mm", "VE", 16);
      if (mob) M.T(ctx, "*" + (fa.value === "s" ? "dessus" : "dessous") + "* : " + surf.value + " cm²", W - 18, 155, {s:15, a:"right", c:"VE"}); else { M.T(ctx, fa.value === "s" ? "face supérieure" : "face inférieure", fx, 444, {s:16, a:"center", c:"VE", st:"i"}); M.T(ctx, surf.value + " cm²", fx, 465, {s:17, a:"center", c:"VE"}); }
      /* un point par champ noté, et la moyenne */
      var mx = Math.max.apply(null, champs.map(function(q){ return q.d; }).concat([rho * 1.35, 30, plein ? n / A : 0])), pas = D.nice(mx / 5), x1 = Math.ceil(mx / pas) * pas, ax = {L:mob ? 24 : 34, R:W - (mob ? 30 : 40)}, X = function(v){ return ax.L + v / x1 * (ax.R - ax.L); }, yA = 534, i; M.fl(ctx, ax.L - 2, yA, ax.R + 16, yA, "EN", 1.3, 9); for (i = 0; i <= x1 + 1e-6; i += pas){ M.line(ctx, [[X(i), yA - 4], [X(i), yA + 4]], "EN", 1.2); M.T(ctx, D.fx(i, 0), X(i), yA + 16, {s:14.5, c:"GR", a:"center"}); }
      if (!trans && sd && (!on || phase < 4) && plein && rho){ M.line(ctx, [[X(n / A), yA - 15], [X(n / A), yA]], "RO", 1, [3, 3]); M.cercle(ctx, X(n / A), yA - 15, 5, "RO", 1.8, true); } champs.forEach(function(q){ M.pt(ctx, X(q.d), yA, "RO", 4.6); });
      if (sm){ M.line(ctx, [[X(moy), yA - 20], [X(moy), yA + 7]], "RO", 2.6); M.T(ctx, "moyenne " + dm, D.clamp(X(moy), 74, W - 74), yA - 31, {s:16, a:"center", c:"RO"}); }
      M.leg(ctx, W, 579, [["stomates", "BL"], ["aire", "VE"], ["densité (par mm²)", "RO"]], 16); ctx.restore(); V.end();
      /* cases et note */
      ro.set(0, trans || on && phase === 0 ? "?" : m + (voir || plein ? " sur " + n : "")); ro.set(1, sd && !trans ? (n ? "≈ " : "") + d1 + " par mm²" : "?"); ro.set(2, sm ? "≈ " + dm + " par mm² (" + N + " champ" + (N > 1 ? "s" : "") + ")" : "?"); ro.set(3, st && tot != null ? (tot ? "≈ " + grand(tot) : "0") : "?");
      nt(on && phase < 2 ? "Chaque stomate est un petit trou entre deux cellules. On compte ceux dont le centre est dans le rond." : on && phase === 5 ? "50 cm² = 5 000 mm². À environ 210 stomates par mm², cela fait <b>environ 1 million</b> de stomates sur une seule feuille de hêtre, tous sur la face inférieure." : !rho ? "Sur cette face, pas de stomates : " + (esp === "n" ? "le dessous du nénuphar est dans l'eau, les échanges se font par le dessus." : "chez cet arbre, ils sont tous sur la face inférieure, à l'ombre.") : on && phase === 3 || N && N < 3 ? "Le nombre change d'un endroit à l'autre, par hasard. Il faut compter plusieurs champs, puis faire la moyenne." : N >= 3 ? "Moyenne de " + N + " champs : <b>" + dm + " par mm²</b>. Plus tu notes de champs, plus la moyenne se rapproche de la vraie densité (" + rho + " par mm² dans ce modèle)." : plein ? "Champ compté : " + n + " ÷ " + D.fx(A, 3) + " ≈ <b>" + d1 + " par mm²</b>. Passe au champ suivant : celui-ci sera noté sur l'axe." : "Touche chaque stomate (deux cellules autour d'un pore). On ne compte que ceux dont le centre est dans le rond.", plein || sm ? "ok" : ""); }
    k.draw(render);
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else { if (trans){ trans.u += dt / 1.0; if (trans.u >= 1){ off = trans.b.slice(); trans = null; } } if (auto != null && !trans){ var L = dedans(off[0], off[1]); auto += dt; mk(L, Math.ceil(L.length * auto / 2)); if (auto >= 2) auto = null; } } render(); }).play(); drive(0);
  }
});
})();
/* </v8 b3-c07-comptage-stomates> */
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

/*B3D-ADD:b3-3d-feuille*/
SFA.sim({
  id:"b3-3d-feuille", ch:"c07", tag:"3D · feuille",
  titre:"Une feuille en 3D : un bloc découpé et ses stomates qui s'ouvrent",
  resume:"Un bloc de feuille que tu tournes et coupes : tissus, stomates et échanges de gaz (CO₂, O₂, vapeur d'eau) selon la lumière et l'eau.",
  but:"Fais glisser le curseur « Coupe » pour ouvrir le bloc et surligne chaque tissu. Règle la lumière et l'eau du sol : les stomates s'ouvrent ou se ferment, les gaz circulent. Retourne la feuille pour voir les stomates côté inférieur.",
  aRetenir:"De haut en bas : épiderme supérieur (protège, cuticule cireuse), tissu palissadique (cellules allongées, riches en chloroplastes : l'essentiel de la photosynthèse), tissu lacuneux (cellules arrondies séparées par des lacunes d'air : circulation des gaz), épiderme inférieur avec les stomates. Les nervures contiennent le xylème (eau et sels minéraux montent) et le phloème (sucres). Les stomates laissent entrer le CO₂ et sortir O₂ et vapeur d'eau : ouverts, la feuille photosynthétise mais perd de l'eau.",
  piege:"Les stomates ne sont pas des trous permanents : ce sont deux cellules de garde qui s'ouvrent ou se ferment. Fermés, ils économisent l'eau mais arrêtent l'entrée de CO₂, donc la photosynthèse. Et ils se trouvent surtout sous la feuille, pas dessus.",
  build:function(k, S){
    var B = window.B3D, c = k.canvas(440), cam = B.cam(0.55, 0.4, 8);
    var cut = k.slider("Coupe", 0, 100, 5, 45, "%");
    var tis = k.select("Surligner un tissu", [["all","Tous les tissus"],["epi","Épiderme supérieur"],["pal","Tissu palissadique"],["lac","Tissu lacuneux"],["ner","Nervure (xylème et phloème)"],["inf","Épiderme inférieur et stomates"]], "all");
    var lum = k.slider("Lumière", 0, 100, 5, 80, "%");
    var eau = k.slider("Eau disponible dans le sol", 0, 100, 5, 70, "%");
    var rot = k.toggle("Rotation automatique", false, function(v){ cam.auto = v; });
    k.button("Retourner la feuille", function(){ flip = !flip; }, true);
    var ro = k.readouts(["Ouverture des stomates", "CO₂ entrant", "O₂ produit", "Vapeur d'eau perdue"]);
    var nt = k.note("", "");
    cam.auto = false;
    var flip = false, apS = 0.5, parts = [], T = 0, spawn = {a:0, b:0, c:0};
    var X0 = -1.6, X1 = 1.6, Z1 = 1.2;
    var Y = {epi:[0.55, 0.68], pal:[0.12, 0.55], lac:[-0.35, 0.12], inf:[-0.48, -0.35]};
    var COL = {epi:B.hex("#d9ecd2"), pal:B.hex("#6fbf5a"), lac:B.hex("#a9d98e"), inf:B.hex("#d9ecd2")};
    var NAMES = {epi:"épiderme supérieur", pal:"tissu palissadique", lac:"tissu lacuneux", inf:"épiderme inférieur", ner:"nervure"};
    var FUNC = {all:"", epi:"Épiderme supérieur : une seule couche de cellules transparentes recouvertes d'une cuticule cireuse. Il protège et laisse passer la lumière.",
      pal:"Tissu palissadique : cellules allongées serrées, pleines de chloroplastes, juste sous la lumière. C'est là que se fait l'essentiel de la photosynthèse.",
      lac:"Tissu lacuneux : cellules arrondies avec de grands espaces d'air (lacunes). Les gaz y circulent vers et depuis les stomates ; il fait aussi un peu de photosynthèse.",
      ner:"Nervure : le xylème (bleu) amène l'eau et les sels minéraux depuis la racine ; le phloème (jaune) transporte les sucres fabriqués vers le reste de la plante.",
      inf:"Épiderme inférieur : il porte la plupart des stomates. Chaque stomate est formé de deux cellules de garde qui règlent l'ouverture."};
    var seed = 7; function rr(){ seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }
    var LAC = []; for (var i = 0; i < 12; i++) for (var j = 0; j < 3; j++) LAC.push([X0 + 0.14 + i * 0.27 + (rr() - 0.5) * 0.08, -0.3 + j * 0.15 + (rr() - 0.5) * 0.05, rr()]);
    var STS = [[-1.1, 0.5], [0.8, 0.4], [-0.2, 0.9], [1.2, -0.1], [-1.2, -0.5], [0.3, -0.6]];
    function zc(){ return -1.2 + cut.value / 100 * 2.3; }
    B.drag(c, cam, function(){ render(); });
    function box(x0, x1, y0, y1, z0, z1, col, al){
      var z = z0;
      sc.poly([[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], col, [0, 1, 0], al);
      sc.poly([[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]], col, [0, -1, 0], al);
      sc.poly([[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], col, [0, 0, 1], al);
      sc.poly([[x0, y0, z0], [x0, y1, z0], [x0, y1, z1], [x0, y0, z1]], col, [-1, 0, 0], al);
      sc.poly([[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]], col, [1, 0, 0], al);
      sc.poly([[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]], col, [0, 0, -1], al, "rgba(60,90,50,.5)", true);
    }
    var sc;
    function al(t){ return tis.value === "all" || tis.value === t ? 1 : 0.22; }
    function step(dt){
      T += dt;
      var light = lum.value / 100, water = eau.value / 100, target = (light > 0.08 ? Math.min(1, light / 0.55) : 0) * Math.min(1, water / 0.5);
      apS += (target - apS) * Math.min(1, dt * 1.6);
      var zcut = zc(), sts = STS.filter(function(s){ return s[1] >= zcut + 0.1; }).concat([[0.3, zcut + 0.0]]);
      spawn.a += dt * 3.5 * apS; spawn.b += dt * 3.5 * apS * light; spawn.c += dt * 4 * apS;
      while (spawn.a >= 1){ spawn.a -= 1; var s = sts[Math.floor(Math.random() * sts.length)]; parts.push({t:"co2", x:s[0], z:s[1], u:0}); }
      while (spawn.b >= 1){ spawn.b -= 1; var s2 = sts[Math.floor(Math.random() * sts.length)]; parts.push({t:"o2", x:s2[0], z:s2[1], u:0}); }
      while (spawn.c >= 1){ spawn.c -= 1; var s3 = sts[Math.floor(Math.random() * sts.length)]; parts.push({t:"h2o", x:s3[0], z:s3[1], u:0}); }
      parts.forEach(function(p){ p.u += dt * 0.45; });
      parts = parts.filter(function(p){ return p.u < 1 && p.z >= zcut - 0.01; });
    }
    function pos(p){
      var u = p.u, x = p.x, z = p.z;
      if (p.t === "co2"){ return u < 0.5 ? [x, -1.4 + (-0.42 + 1.4) * (u / 0.5), z] : [x + 0.1 * (u - 0.5) * 2, -0.42 + (0.3 + 0.42) * ((u - 0.5) / 0.5), z]; }
      if (p.t === "o2"){ return u < 0.5 ? [x + 0.1 - 0.1 * (u / 0.5), 0.3 + (-0.42 - 0.3) * (u / 0.5), z] : [x, -0.42 + (-1.4 + 0.42) * ((u - 0.5) / 0.5), z]; }
      return u < 0.4 ? [x - 0.1 + 0.1 * (u / 0.4), -0.1 + (-0.42 + 0.1) * (u / 0.4), z] : [x, -0.42 + (-1.3 + 0.42) * ((u - 0.4) / 0.6), z];
    }
    function render(){
      B.background(c);
      var tgt = flip ? -0.95 : 0.4; if (Math.abs(cam.pitch - tgt) > 0.02 && !cam.hold) cam.pitch += (tgt - cam.pitch) * 0.12;
      sc = B.scene(c, cam, Math.min(c.W / 4.2, c.H / 3.6), 4);
      var zcut = zc(), x0 = X0, x1 = X1;
      ["epi", "pal", "lac", "inf"].forEach(function(t){ box(x0, x1, Y[t][0], Y[t][1], zcut, Z1, COL[t], al(t)); });
      /* cuticule */
      sc.poly([[x0, 0.69, zcut], [x1, 0.69, zcut], [x1, 0.69, Z1], [x0, 0.69, Z1]], B.hex("#7dd3fc"), [0, 1, 0], 0.35 * al("epi"));
      /* face de coupe : cellules */
      var zf = zcut - 0.005, a;
      for (a = 0; a < 11; a++){ var xa = x0 + a * 0.29 + 0.01; sc.poly([[xa, 0.57, zf], [xa + 0.27, 0.57, zf], [xa + 0.27, 0.66, zf], [xa, 0.66, zf]], B.hex("#eaf5e5"), null, al("epi"), "#7aa36d"); }
      for (a = 0; a < 16; a++){ var xp = x0 + a * 0.2 + 0.02; sc.poly([[xp, 0.14, zf], [xp + 0.17, 0.14, zf], [xp + 0.17, 0.53, zf], [xp, 0.53, zf]], B.hex("#9bd67f"), null, al("pal"), "#4d8a3a");
        for (var q = 0; q < 3; q++) sc.sphere([xp + 0.085, 0.22 + q * 0.12, zf - 0.02], 0.035, B.hex("#15803d"), al("pal")); }
      LAC.forEach(function(L){ sc.sphere([L[0], L[1], zf - 0.03], 0.1, B.hex("#bfe3a3"), al("lac"), "#5e9f46"); if (L[2] > 0.4) sc.sphere([L[0] + 0.02, L[1], zf - 0.06], 0.03, B.hex("#15803d"), al("lac")); });
      var open = apS;
      for (a = 0; a < 11; a++){ var xi = x0 + a * 0.29 + 0.01, isSt = Math.abs(xi + 0.135 - 0.3) < 0.2; if (isSt) continue; sc.poly([[xi, -0.47, zf], [xi + 0.27, -0.47, zf], [xi + 0.27, -0.36, zf], [xi, -0.36, zf]], B.hex("#eaf5e5"), null, al("inf"), "#7aa36d"); }
      /* stomate coupé : deux cellules de garde */
      var gw = 0.025 + 0.05 * open; sc.sphere([0.3 - gw - 0.06, -0.415, zf - 0.03], 0.075, B.hex("#2f9e44"), al("inf"), "#14532d"); sc.sphere([0.3 + gw + 0.06, -0.415, zf - 0.03], 0.075, B.hex("#2f9e44"), al("inf"), "#14532d");
      /* nervure */
      sc.tube([-0.55, -0.02, zcut], [-0.55, -0.02, Z1], 0.16, B.hex("#cbd5e1"), 0.5 * al("ner") + 0.5 * (tis.value === "ner" ? 1 : 0));
      sc.tube([-0.55, 0.02, zcut], [-0.55, 0.02, Z1], 0.07, B.hex("#60a5fa"), al("ner")); sc.tube([-0.55, -0.1, zcut], [-0.55, -0.1, Z1], 0.05, B.hex("#fbbf24"), al("ner"));
      sc.sphere([-0.55, 0.02, zcut - 0.01], 0.07, B.hex("#60a5fa"), al("ner")); sc.sphere([-0.55, -0.1, zcut - 0.01], 0.05, B.hex("#fbbf24"), al("ner"));
      /* stomates à la surface inférieure */
      STS.forEach(function(s){ if (s[1] < zcut + 0.1) return; var g = 0.02 + 0.05 * open; sc.sphere([s[0] - g - 0.05, -0.49, s[1]], 0.06, B.hex("#2f9e44"), al("inf"), "#14532d"); sc.sphere([s[0] + g + 0.05, -0.49, s[1]], 0.06, B.hex("#2f9e44"), al("inf"), "#14532d"); });
      /* rayons de lumière */
      var li = lum.value / 100; for (a = 0; a < 5; a++){ var lx = -1.3 + a * 0.65, off = (T * 0.8 + a * 0.3) % 1; sc.line([lx, 1.9 - 0.2 * off, 0.3], [lx, 1.0 - 0.2 * off, 0.3], 0.06, B.hex("#facc15"), 0.15 + 0.8 * li); }
      /* gaz */
      var GC = {co2:B.hex("#475569"), o2:B.hex("#ef4444"), h2o:B.hex("#38bdf8")};
      parts.forEach(function(p){ sc.sphere(pos(p), p.t === "o2" ? 0.065 : 0.06, GC[p.t]); });
      sc.label([1.5, 1.95, 0.3], "lumière", "#a16207", 10, 0, 0);
      if (tis.value !== "all" && tis.value !== "ner") sc.label([x1 + 0.05, (Y[tis.value][0] + Y[tis.value][1]) / 2, zcut], NAMES[tis.value], "#14532d", 10, 6, 0, "left");
      if (tis.value === "ner") sc.label([-0.55, 0.3, zcut], "xylème / phloème", "#1d4ed8", 10, 0, -4);
      sc.flush(); B.hint(c);
      var ctx = c.ctx; ctx.save(); ctx.font = "700 11px Mulish,system-ui,sans-serif"; ctx.textBaseline = "middle";
      [["CO₂ (entre)", "#475569"], ["O₂ (sort)", "#ef4444"], ["vapeur d'eau (sort)", "#38bdf8"]].forEach(function(q, n){ ctx.fillStyle = q[1]; ctx.beginPath(); ctx.arc(14, 16 + n * 17, 5, 0, 6.3); ctx.fill(); ctx.fillStyle = "#0f1b2d"; ctx.fillText(q[0], 24, 16 + n * 17); }); ctx.restore();
      var light = lum.value / 100;
      ro.set(0, S.fmt(apS * 100, 0) + " %"); ro.set(1, S.fmt(apS * 100, 0) + " %"); ro.set(2, S.fmt(apS * light * 100, 0) + " %"); ro.set(3, S.fmt(apS * 100, 0) + " %");
      var msg = FUNC[tis.value], kind = "";
      if (!msg){ msg = "Sous la lumière, les cellules de garde se gonflent et ouvrent le stomate : le CO₂ entre, l'O₂ et la vapeur d'eau sortent."; }
      if (light < 0.08){ msg = "Dans l'obscurité, les stomates se ferment : pas de photosynthèse, donc ni entrée de CO₂ ni production d'O₂. " + (tis.value === "all" ? "" : FUNC[tis.value]); kind = "warn"; }
      else if (eau.value < 25){ msg = "Sol sec : les stomates se ferment pour économiser l'eau. Bonne nouvelle pour l'eau, mauvaise pour la photosynthèse (plus de CO₂ qui entre). C'est le dilemme de la feuille. " + (tis.value === "all" ? "" : FUNC[tis.value]); kind = "warn"; }
      nt.set(msg, kind);
    }
    k.draw(render);
    var L = k.loop(function(dt){ B.spin(cam, dt, 0.25); step(dt); render(); });
    L.play();
  }
});
/*B3D-ADD-END:b3-3d-feuille*/
