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
SFA.sim({
  id:"b3-c07-stomates", ch:"c07", tag:"Modèle chiffré · animation",
  titre:"Le dilemme du stomate : respirer ou garder son eau",
  resume:"Lumière, humidité, eau du sol : le stomate s'ouvre ou se ferme. Que gagne la feuille, que perd-elle ?",
  but:"Règle la lumière, l'humidité de l'air et l'eau disponible dans le sol. Regarde les cellules de garde s'écarter : le CO₂ entre, l'eau sort. Lis l'ouverture, le CO₂ gagné et l'eau perdue.",
  aRetenir:"Quand les stomates s'ouvrent, le CO₂ entre (nécessaire à la photosynthèse) mais la vapeur d'eau sort (transpiration) : ouvrir, c'est gagner du carbone mais perdre de l'eau. La lumière provoque l'ouverture ; la sécheresse du sol provoque la fermeture, même en plein jour. La nuit, ils sont en général fermés.",
  piege:"Les plantes ne « respirent » pas seulement la nuit : leurs cellules respirent tout le temps. Et fermer les stomates par temps sec protège l'eau mais bloque aussi la photosynthèse (peu de CO₂ entre). (Modèle qualitatif, valeurs relatives.)",
  build:function(k,S){
    var c = k.canvas(0,{ratio:1.0});
    var li = k.slider("Lumière", 0, 100, 5, 80, "%");
    var rh = k.slider("Humidité de l'air", 10, 100, 5, 50, "%");
    var so = k.slider("Eau disponible dans le sol", 0, 100, 5, 80, "%");
    var ro = k.readouts(["Ouverture des stomates","CO₂ qui entre","Eau perdue","CO₂ gagné pour 1 d'eau perdue"]);
    var nt = k.note("","");
    var parts=[], seed=11, aS=0;
    function rnd(){ seed=(seed*16807)%2147483647; return seed/2147483647; }
    function state(){
      var Lf = Math.min(1,1.25*li.value/(li.value+25)), Wf = so.value>=40 ? 1 : .05+.95*so.value/40, Hf = .75+.25*Math.min(1,(rh.value-10)/60);
      if (li.value===0) Lf = 0;
      var a = Math.max(0,Math.min(1,Lf*Wf*Hf)), vpd = es(25)*(1-rh.value/100), ref = es(25)*.5;
      return {a:a, co2:a*100, h2o:a*vpd/ref*100, vpd:vpd};
    }
    var lp = k.loop(function(dt){
      var st=state(); aS += (st.a-aS)*Math.min(1,dt*3);
      if (rnd()<st.co2/100*dt*14) parts.push({t:0,x:.2+rnd()*.6,y:.97,a:0});
      if (rnd()<st.h2o/100*dt*14) parts.push({t:1,x:.47+rnd()*.06,y:.5,a:0});
      parts.forEach(function(p){ p.a+=dt; if (p.t===0){ var tx=.5, k1 = p.y>.66 ? 1.2 : 0; p.x += (tx-p.x)*dt*(p.y<.8?2.2:0); p.y -= dt*.22; } else { p.y += dt*.2; p.x += (rnd()-.5)*dt*.1 + (p.y>.64 ? (p.x<.5?-1:1)*dt*.12 : 0); } });
      parts = parts.filter(function(p){ return p.y>.34 && p.y<1 && p.a<6; });
      k.redraw();
    }); lp.play();
    k.draw(function(){
      var st=state(), g=c.ctx, W=c.W, H=c.H, tt=Date.now()/1000; c.clear();
      var sk=g.createLinearGradient(0,0,0,H); sk.addColorStop(0,"#dcecfa"); sk.addColorStop(.6,"#eef6fb"); sk.addColorStop(1,"#f3f8f0"); g.fillStyle=sk; g.fillRect(0,0,W,H);
      /* vapeur ambiante */
      g.fillStyle="rgba(120,190,225,.35)"; for (var i=0;i<Math.round(rh.value/3);i++){ var vx=((i*0.618+.1)%1)*W, vy=H*(.65+((i*0.37)%1)*.26); g.beginPath(); g.arc(vx,vy+Math.sin(tt+i)*3,2.2,0,6.3); g.fill(); }
      /* soleil */
      var L=li.value/100; D.glow(c,W*.14,H*.1,W*(.12+.2*L),"#f4c542",.2+.5*L); g.beginPath(); g.arc(W*.14,H*.1,12+6*L,0,6.3); g.fillStyle=L>0?"#f7c948":"#9aa4b2"; g.fill();
      if (L>0) for (i=0;i<7;i++){ var an=i*.9, rr=20+6*L; g.strokeStyle="#f4c542"; g.lineWidth=2; g.globalAlpha=.4+.6*L; g.beginPath(); g.moveTo(W*.14+Math.cos(an)*(rr),H*.1+Math.sin(an)*rr); g.lineTo(W*.14+Math.cos(an)*(rr+8),H*.1+Math.sin(an)*(rr+8)); g.stroke(); g.globalAlpha=1; }
      if (L===0) D.label(c,"nuit",W*.14,H*.1+30,{size:11,color:P.grey});
      /* feuille */
      var ly=H*.3, lh=H*.2;
      var lg=g.createLinearGradient(0,ly,0,ly+lh); lg.addColorStop(0,"#5fae6b"); lg.addColorStop(1,"#8cc98c"); g.fillStyle=lg; g.fillRect(0,ly,W,lh);
      g.fillStyle="#1d6a3a"; for (i=0;i<22;i++){ var cx2=((i*.073)%1)*W+8, cy2=ly+8+((i*7)%3)*12+ (i%2)*6; g.beginPath(); g.ellipse(cx2,cy2,6,3.4,0,0,6.3); g.fill(); }
      g.fillStyle="#d6eccb"; g.fillRect(0,ly+lh,W,H*.04); g.fillStyle="#e7f4de"; g.fillRect(0,ly-H*.03,W,H*.03);
      g.strokeStyle="#7ba87e"; g.lineWidth=1; g.strokeRect(-1,ly+lh,W+2,H*.04);
      D.text(c,"intérieur de la feuille (CO₂ utilisé par la photosynthèse)",W/2,ly+lh*.5,{size:11,color:"#0f3d22",halo:"rgba(255,255,255,.7)"});
      /* stomate : cellules de garde */
      var cx=W/2, cy=ly+lh+H*.02, gap=2+W*.075*aS, gw=W*.13;
      g.fillStyle="#2f8f4f"; g.strokeStyle="#1d5a33"; g.lineWidth=2;
      [-1,1].forEach(function(sd){ g.beginPath(); g.moveTo(cx+sd*gap/2,cy-H*.05); g.bezierCurveTo(cx+sd*(gap/2+gw*.9),cy-H*.05,cx+sd*(gap/2+gw*.9),cy+H*.07,cx+sd*gap/2,cy+H*.07); g.bezierCurveTo(cx+sd*(gap/2+gw*.28),cy+H*.04,cx+sd*(gap/2+gw*.28),cy-H*.02,cx+sd*gap/2,cy-H*.05); g.closePath(); g.fill(); g.stroke(); g.fillStyle="#1d5a33"; g.beginPath(); g.arc(cx+sd*(gap/2+gw*.55),cy+H*.01,3,0,6.3); g.fill(); g.fillStyle="#2f8f4f"; });
      D.label(c,"cellules de garde",cx-gw*1.8,cy+H*.095,{size:11,color:"#1d5a33"}); D.label(c,"pore",cx+gw*1.5,cy+H*.095,{size:11,color:P.ink});
      /* particules */
      parts.forEach(function(p){ var x=p.x*W,y=p.y*H; if (p.t===0){ D.dot(c,x,y,4.2,P.acc); } else { D.dot(c,x,y,3.4,P.teal); } });
      D.arrow(c,W*.86,H*.7,W*.86,H*.62,P.acc,2.5); D.label(c,"CO₂ entre",W*.97,H*.76,{size:11,color:P.acc,align:"right"});
      D.arrow(c,W*.14,H*.62,W*.14,H*.72,P.teal,2.5); D.label(c,"vapeur d'eau sort",W*.03,H*.76,{size:11,color:"#0b6a7a",align:"left"});
      /* sol */
      var sy=H*.9; g.fillStyle="#7a5232"; g.fillRect(0,sy,W,H-sy); g.fillStyle="rgba(90,170,220,.85)"; g.fillRect(0,H-(H-sy)*so.value/100,W,(H-sy)*so.value/100);
      D.text(c,"sol : eau disponible "+so.value+" %",W/2,sy+(H-sy)/2,{size:11,color:"#fff",halo:"rgba(40,25,10,.7)"});
      /* jauge d'ouverture */
      var gw2=Math.min(150,W*.4); D.rrect(c,W-gw2-10,H*.08,gw2,10,5); g.fillStyle="rgba(255,255,255,.8)"; g.fill(); D.rrect(c,W-gw2-10,H*.08,Math.max(6,gw2*st.a),10,5); g.fillStyle=P.green; g.fill();
      D.text(c,"ouverture "+S.fmt(st.a*100,0)+" %",W-10,H*.08+22,{size:11.5,color:P.ink,align:"right"});
      ro.set(0,S.fmt(st.a*100,0)+" %"); ro.set(1,S.fmt(st.co2,0)+" (réf. 100)"); ro.set(2,S.fmt(st.h2o,0)+" (réf. 100)"); ro.set(3, st.h2o>0.5 ? S.fmt(st.co2/st.h2o,2) : "—");
      nt.set(li.value===0 ? "La nuit (pas de lumière), les stomates sont fermés : presque plus d'échanges." : so.value<40 ? "Sol sec : la plante ferme ses stomates pour garder son eau, même en pleine lumière. Elle perd moins d'eau, mais fait moins de photosynthèse." : rh.value<30 ? "Air très sec : l'eau s'échappe vite, la plante risque de se faner. Plus l'air est sec, plus chaque stomate ouvert coûte cher en eau." : rh.value>=95 ? "Air presque saturé de vapeur : très peu d'eau s'échappe, même avec des stomates ouverts. Le CO₂ entre sans coûter d'eau." : st.a>.7 ? "Stomates bien ouverts : beaucoup de CO₂ entre, mais beaucoup d'eau s'échappe aussi." : "Ouverture partielle : compromis entre gain de CO₂ et perte d'eau.","ok");
    });
  }
});

/* ===== 3 · Transpiration ===== */
SFA.sim({
  id:"b3-c07-transpiration", ch:"c07", tag:"Modèle chiffré · potomètre",
  titre:"Transpiration : chaleur, air sec, vent et stomates",
  resume:"Température, humidité, vent, stomates : de combien l'eau perdue par la feuille change-t-elle ? La sève monte, la bulle du potomètre avance.",
  but:"Règle la température, l'humidité, le vent et l'ouverture des stomates. Regarde l'eau monter dans la plante (xylème) et la bulle du potomètre avancer. Choisis le facteur à faire varier sur le graphe.",
  aRetenir:"La transpiration est l'évaporation de l'eau par les stomates. Elle augmente avec la température, quand l'air est sec et quand il y a du vent (qui emporte la vapeur) ; fermer les stomates la réduit fortement. Elle aspire l'eau depuis les racines par le xylème : c'est le moteur de la montée de sève.",
  piege:"La plante ne « boit » pas par choix : l'eau est aspirée parce qu'elle s'évapore. Presque toute l'eau absorbée (plus de 95 %) est rejetée par transpiration ; une toute petite part sert à la photosynthèse et à la croissance. (Modèle simplifié.)",
  build:function(k,S){
    var c0 = k.canvas(0,{ratio:.62}), c1 = k.canvas(190), c2 = k.canvas(70);
    var fa = k.seg("Facteur sur le graphe", [["T","Température"],["v","Vent"],["h","Humidité"],["o","Stomates"]], "T");
    var T1 = k.slider("Température", 5, 40, 1, 22, "°C");
    var H1 = k.slider("Humidité de l'air", 10, 100, 5, 55, "%");
    var V1 = k.slider("Vitesse du vent", 0, 10, .5, 1, "m/s");
    var O1 = k.slider("Ouverture des stomates", 0, 100, 5, 100, "%");
    var ro = k.readouts(["Eau perdue (par m² de feuille)","Une feuille de 100 cm²","Un arbre (200 m² de feuilles, 10 h)"]);
    var nt = k.note("","");
    function E(T,h,v,o){ var gs = .35*o/100, gb = .5+.9*Math.sqrt(v), gt = (gs>0) ? 1/(1/gs+1/gb) : 0, vpd = es(T)*(1-h/100); return gt*vpd/101.3*1000; }   /* mmol/m²/s */
    var pos = 0, flow = 0, vap = [], seed = 5;
    function rnd(){ seed=(seed*16807)%2147483647; return seed/2147483647; }
    var lp = k.loop(function(dt){
      var e = E(T1.value,H1.value,V1.value,O1.value), ref = E(22,55,1,100);
      pos += e*dt*.012; flow += e/ref*dt*1.2;
      if (rnd() < e/ref*dt*10) vap.push({x:.5+(rnd()-.3)*.22,y:.3+rnd()*.08,a:0});
      vap.forEach(function(p){ p.a+=dt; p.y -= dt*.08; p.x += dt*(.03+V1.value*.05); }); vap = vap.filter(function(p){ return p.a<3 && p.x<1.02; });
      k.redraw();
    }); lp.play();
    k.draw(function(){
      var e = E(T1.value,H1.value,V1.value,O1.value), by = fa.value, ref=E(22,55,1,100), g=c0.ctx, W=c0.W, H=c0.H, i;
      /* scène */
      c0.clear(); var sk=g.createLinearGradient(0,0,0,H*.8); sk.addColorStop(0,T1.value>28?"#fbe3c4":"#d8ebf8"); sk.addColorStop(1,"#eef7ee"); g.fillStyle=sk; g.fillRect(0,0,W,H);
      g.fillStyle="#7a5232"; g.fillRect(0,H*.82,W,H*.18); g.fillStyle="#5fae4a"; g.fillRect(0,H*.8,W,H*.03);
      var px=W*.42, top=H*.2;
      g.strokeStyle="#c9a27a"; g.lineWidth=2; for (i=0;i<5;i++){ g.beginPath(); g.moveTo(px,H*.82); g.quadraticCurveTo(px+(i-2)*W*.05,H*.9,px+(i-2)*W*.12,H*.97); g.stroke(); }
      g.strokeStyle="#3f8f4a"; g.lineWidth=12; g.lineCap="round"; g.beginPath(); g.moveTo(px,H*.82); g.lineTo(px,top+10); g.stroke();
      g.strokeStyle="#b6e0f2"; g.lineWidth=5; g.beginPath(); g.moveTo(px,H*.82); g.lineTo(px,top+10); g.stroke();
      var spd=e/ref; for (i=0;i<9;i++){ var yy=H*.82-((i/9+flow*.12)%1)*(H*.82-top-10); D.dot(c0,px,yy,2.6,"#2f7fd1"); }
      [[-1,.3],[1,.42],[-1,.54],[1,.64]].forEach(function(q,j){ g.strokeStyle="#3f8f4a"; g.lineWidth=3; g.beginPath(); g.moveTo(px,H*(q[1]+.2)); g.lineTo(px+q[0]*W*.1,H*(q[1]+.13)); g.stroke(); g.fillStyle=j%2?"#4ea65b":"#3a8f4f"; g.beginPath(); g.ellipse(px+q[0]*W*.17,H*(q[1]+.12),W*.085,H*.045,q[0]*-.45,0,6.3); g.fill(); });
      g.fillStyle="#3a8f4f"; g.beginPath(); g.ellipse(px,top-2,W*.12,H*.1,0,0,6.3); g.fill();
      vap.forEach(function(p){ g.globalAlpha=Math.max(0,1-p.a/3); D.dot(c0,p.x*W,p.y*H,3,"#7cc3e8"); g.globalAlpha=1; });
      /* vent */
      if (V1.value>0){ g.strokeStyle="rgba(90,110,140,.6)"; g.lineWidth=2; g.lineCap="round"; for (i=0;i<3;i++){ var wy=H*(.15+i*.14), wx=((Date.now()/(1200-V1.value*90))%1)*W*.35; g.beginPath(); g.moveTo(W*.02+wx,wy); g.lineTo(W*.02+wx+14+V1.value*3,wy); g.stroke(); } D.text(c0,"vent "+S.fmt(V1.value,1)+" m/s",8,H*.05,{size:11,color:P.grey,align:"left"}); }
      D.label(c0,"vapeur d'eau",W*.78,H*.18,{size:11,color:"#0b6a7a"}); D.label(c0,"xylème : eau aspirée",px+16,H*.74,{size:11,color:"#1f5f8f",align:"left"});
      D.label(c0,S.fmt(T1.value,0)+" °C · "+H1.value+" % d'humidité",W-8,H*.93,{size:11,color:P.ink,align:"right"});
      /* graphe */
      c1.clear(); var rng_ = {T:[5,40,"température (°C)",T1.value],v:[0,10,"vent (m/s)",V1.value],h:[10,100,"humidité (%)",H1.value],o:[0,100,"ouverture (%)",O1.value]}[by];
      var fv = function(x){ return E(by==="T"?x:T1.value,by==="h"?x:H1.value,by==="v"?x:V1.value,by==="o"?x:O1.value); };
      var ymax = Math.max(4,Math.ceil(Math.max(fv(rng_[0]),fv(rng_[1]),e)/2)*2+1);
      var ax = D.axes(c1,{x0:rng_[0],x1:rng_[1],y0:0,y1:ymax,xl:rng_[2],yl:"mmol/m²/s",l:50,t:26});
      D.fn(c1,ax,fv,P.teal,3.2); D.dot(c1,ax.X(rng_[3]),ax.Y(e),6,P.violet);
      c2.clear(); var g2 = c2.ctx, x0 = 24, x1 = c2.W-24, yy2 = 40;
      rect(c2,x0,yy2-9,x1-x0,18,"rgba(180,215,240,.5)",P.ink,2,9); T(c2,"potomètre : la bulle avance quand la plante absorbe",c2.W/2,13,{size:11.5,color:P.grey});
      var bx = x1 - 20 - ((pos*40) % (x1-x0-40)); rect(c2,bx-10,yy2-6,20,12,"#fff",P.ink,1.5,6);
      ro.set(0,S.fmt(e,1)+" mmol/m²/s ≈ "+S.fmt(e*64.8,0)+" g/h"); ro.set(1,S.fmt(e*.648,1)+" g/h"); ro.set(2,S.fmt(e*129.6,0)+" L");
      nt.set(O1.value===0 ? "Stomates fermés : la perte d'eau est presque nulle (il reste un peu de perte par la cuticule, ignorée ici)." : e>ref*1.5 ? "Transpiration forte : "+S.fmt(e/ref,1)+" fois la valeur de référence (22 °C, 55 %, 1 m/s). La plante doit trouver beaucoup d'eau dans le sol." : e<ref*.6 ? "Transpiration faible ("+S.fmt(e/ref,1)+" fois la référence) : air frais, humide, calme ou stomates presque fermés." : "Transpiration proche de la valeur de référence.","ok");
    });
  }
});

/* ===== 4 · Comptage de stomates ===== */
SFA.sim({
  id:"b3-c07-comptage-stomates", ch:"c07", tag:"Original · niche",
  titre:"Empreinte de feuille : compte les stomates",
  resume:"Au microscope, compte les stomates dans un champ, déduis la densité et le total sur la feuille. Plus tu comptes de champs, plus c'est juste.",
  but:"Touche les stomates pour les marquer. Vérifie, puis passe à un autre champ : la densité moyenne se précise. Compare les espèces et les faces.",
  aRetenir:"La densité de stomates = nombre de stomates ÷ aire du champ observé. Elle varie selon l'espèce, la face de la feuille et le milieu : feuille de nénuphar (flottante) : stomates sur la face supérieure ; feuille d'arbre : surtout face inférieure (à l'ombre, moins de pertes d'eau) ; plante des milieux secs : peu de stomates.",
  piege:"Un seul champ ne suffit pas : le nombre varie d'un champ à l'autre par hasard. Il faut moyenner plusieurs champs. N'oublie pas de convertir l'aire du champ en mm² (disque : π × rayon²). (Densités indicatives.)",
  build:function(k,S){
    var c = k.canvas(330);
    var sp = k.select("Espèce", [["n","Nénuphar"],["h","Hêtre"],["c","Chêne"],["t","Tomate"],["k","Cactus (raquette)"]], "h");
    var fa = k.seg("Face observée", [["s","Supérieure"],["i","Inférieure"]], "i");
    var dia = k.slider("Diamètre du champ", .2, .6, .05, .4, "mm");
    var surf = k.slider("Surface de la feuille", 10, 200, 10, 50, "cm²");
    var seed = 1, marks = {}, revealed = false, dens = [];
    var DEN = {n:{s:460,i:0},h:{s:0,i:210},c:{s:0,i:390},t:{s:120,i:200},k:{s:28,i:28}};
    k.button("Vérifier", function(){ revealed = true; }, true);
    k.button("Autre champ", function(){ var d = pts(); dens.push(d.n/(Math.PI*Math.pow(dia.value/2,2))); seed++; marks = {}; revealed = false; });
    k.button("Effacer les moyennes", function(){ dens = []; });
    var ro = k.readouts(["Stomates marqués","Densité d'après ce champ","Densité moyenne (champs vus)","Total sur la feuille"]);
    var nt = k.note("","");
    function rho(){ return DEN[sp.value][fa.value]; }
    function pois(lam,r){ var L_ = Math.exp(-Math.min(lam,700)), p = 1, n = 0; if (lam>50){ var u1 = r(), u2 = r(); return Math.max(0,Math.round(lam + Math.sqrt(lam)*Math.sqrt(-2*Math.log(u1+1e-9))*Math.cos(6.2832*u2))); } do { n++; p *= r(); } while (p > L_); return n-1; }
    function pts(){
      var area = Math.PI*Math.pow(dia.value/2,2), r = rng(seed*977 + (sp.value.charCodeAt(0))*31 + (fa.value==="s"?7:0)), lam = rho()*area, n = pois(lam,r), R = Math.min(c.W,330)/2-12, arr = [], tries = 0;
      while (arr.length < n && tries < 4000){ tries++; var a = r()*6.2832, d = Math.sqrt(r())*(R-8), x = d*Math.cos(a), y = d*Math.sin(a), ok = true; for (var i=0;i<arr.length;i++) if (Math.hypot(arr[i].x-x,arr[i].y-y) < 12) { ok = false; break; } if (ok) arr.push({x:x,y:y,a:r()*3.1416}); }
      return {n:arr.length, p:arr, R:R};
    }
    c.pointer(function(type,q){ if (type!=="down") return; var d = pts(), cx = c.W/2, cy = c.H/2, best = -1, bd = 16; d.p.forEach(function(s,i){ var dd = Math.hypot(cx+s.x-q.x,cy+s.y-q.y); if (dd<bd){ bd = dd; best = i; } }); if (best>=0){ if (marks[best]) delete marks[best]; else marks[best] = 1; k.redraw(); } });
    k.draw(function(){
      c.clear(); var g = c.ctx, d = pts(), cx = c.W/2, cy = c.H/2, area = Math.PI*Math.pow(dia.value/2,2), r0 = rng(seed*13+5);
      g.save(); g.beginPath(); g.arc(cx,cy,d.R,0,6.2832); g.clip(); g.fillStyle = "#e7f2dc"; g.fillRect(cx-d.R,cy-d.R,2*d.R,2*d.R);
      g.strokeStyle = "#b9d4a8"; g.lineWidth = 1; for (var i=-12;i<=12;i++) for (var j=-12;j<=12;j++){ var bx = cx+i*22+(r0()-.5)*8+(j%2)*11, by = cy+j*19+(r0()-.5)*8; g.beginPath(); g.ellipse(bx,by,11,9.5,0,0,6.2832); g.stroke(); }
      g.restore(); g.save(); g.strokeStyle = P.ink; g.lineWidth = 3; g.beginPath(); g.arc(cx,cy,d.R,0,6.2832); g.stroke(); g.restore();
      var cnt = 0; d.p.forEach(function(s,i){
        var on = !!marks[i], miss = revealed && !on;
        g.save(); g.translate(cx+s.x,cy+s.y); g.rotate(s.a); g.fillStyle = on ? "#2e8b57" : miss ? "#f0a030" : "#6a8f5a"; g.strokeStyle = "#1d5a33"; g.lineWidth = 1.2;
        g.beginPath(); g.ellipse(0,-3.5,6.5,3.6,0,0,6.2832); g.fill(); g.stroke(); g.beginPath(); g.ellipse(0,3.5,6.5,3.6,0,0,6.2832); g.fill(); g.stroke(); g.restore();
        if (on) cnt++;
      });
      if (d.n===0) T(c,"Aucun stomate sur cette face",c.W/2,cy,{size:14,color:P.grey,bg:"rgba(255,255,255,.8)"});
      T(c,"champ ø "+S.fmt(dia.value,2)+" mm = "+S.fmt(area,3)+" mm²",c.W/2,c.H-10,{size:12,color:P.grey});
      var dd = cnt/area, mean = dens.length ? dens.reduce(function(a,b){ return a+b; },0)/dens.length : null;
      ro.set(0,cnt+(revealed ? " sur "+d.n : "")); ro.set(1,S.fmt(dd,0)+" /mm²"); ro.set(2, mean===null ? "—" : S.fmt(mean,0)+" /mm² ("+dens.length+" champ"+(dens.length>1?"s":"")+")"); ro.set(3,S.sci(((mean===null?dd:mean))*surf.value*100,2)+" stomates");
      nt.set(revealed ? (cnt===d.n ? "Compte juste : "+d.n+" stomates. Passe à un autre champ pour moyenner." : "Tu en as marqué "+cnt+" sur "+d.n+" (les orange sont oubliés).") : "Touche chaque stomate (paire de cellules de garde) pour le marquer, puis « Vérifier ». Valeur réelle de l'espèce : voir après quelques champs.", revealed && cnt===d.n ? "ok" : "");
    });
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
