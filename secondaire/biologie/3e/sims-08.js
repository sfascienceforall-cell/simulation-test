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
function fT(t){ return t<=30 ? Math.pow(2,(t-30)/10) : Math.max(0,1-Math.pow((t-30)/15,2)); }

/* ===== 1 · Plante aquatique ===== */
SFA.sim({
  id:"b3-c08-plante-aquatique", ch:"c08", tag:"Classique · tombe souvent",
  titre:"L'élodée et ses bulles de dioxygène",
  resume:"Rapproche la lampe, ajoute du CO₂ dissous : combien de bulles de O₂ par minute ?",
  but:"Règle la distance de la lampe et la quantité d'hydrogénocarbonate (source de CO₂ dissous). Compte les bulles. Éteins la lampe pour comparer.",
  aRetenir:"À la lumière, une plante verte aquatique rejette du dioxygène (bulles) : c'est la photosynthèse. Plus on rapproche la lampe, plus l'éclairement augmente (il varie comme 1 / distance²) et plus il y a de bulles, jusqu'à un plateau. Sans CO₂ dissous ou sans lumière, la production s'arrête.",
  piege:"Les bulles ne sont pas du CO₂ : c'est du dioxygène, produit à partir du CO₂ et de l'eau. L'éclairement ne diminue pas de moitié quand on double la distance : il est divisé par 4. Dans le noir, la plante respire : elle ne dégage plus de bulles. (Modèle simplifié, valeurs indicatives.)",
  build:function(k,S){
    var c = k.canvas(300);
    var ds = k.slider("Distance de la lampe", 10, 100, 5, 30, "cm");
    var cb = k.slider("CO₂ dissous (hydrogénocarbonate)", 0, 10, .5, 3, "g/L");
    var on = k.toggle("Lampe allumée", true);
    var ro = k.readouts(["Éclairement (20 cm = 100 %)","Bulles par minute","O₂ produit en 1 h"]);
    var nt = k.note("","");
    var bubbles = [], acc = 0;
    function rate(){ if (!on.value) return 0; var I = Math.pow(20/ds.value,2), C = .15 + cb.value; return 40*(I/(I+1))*(C/(C+1)); }
    var lp = k.loop(function(dt){
      acc += rate()/60*6*dt; while (acc >= 1){ acc -= 1; bubbles.push({x:0,y:0,s:.6+Math.random()*.8,ph:Math.random()*6}); }
      bubbles.forEach(function(b){ b.y += 40*b.s*dt; }); bubbles = bubbles.filter(function(b){ return b.y < 130; }); k.redraw();
    });
    lp.play();
    k.draw(function(){
      c.clear(); var g = c.ctx, r = rate(), bx = c.W*.55, by = 70, bw = Math.min(150,c.W*.42), bh = 170;
      /* bécher */
      rect(c,bx-bw/2,by,bw,bh,"rgba(170,215,245,.45)",P.ink,2.5,6);
      /* plante */
      g.save(); g.strokeStyle = "#2e8b57"; g.lineWidth = 3; g.beginPath(); g.moveTo(bx,by+bh-8); g.lineTo(bx,by+bh-80); g.stroke();
      for (var i=0;i<7;i++){ var yy = by+bh-14-i*10; g.fillStyle = "#3fa664"; g.beginPath(); g.ellipse(bx-9,yy,10,3.2,-.3,0,6.2832); g.fill(); g.beginPath(); g.ellipse(bx+9,yy-4,10,3.2,.3,0,6.2832); g.fill(); } g.restore();
      /* lampe et rayons */
      var lx = Math.max(18, bx-bw/2-12-(ds.value-10)/90*(bx-bw/2-40)), ly = by+bh*.45;
      if (on.value){ var nR = Math.max(1,Math.round(6/ (ds.value/20))); for (i=-2;i<=2;i++) D.line(c,lx+10,ly+i*10,bx-bw/2,ly+i*12,"rgba(244,197,66,.75)",1.5); }
      circ(c,lx,ly,12,on.value?"#ffe27a":"#ddd",P.ink,2); D.line(c,lx-5,ly+12,lx-5,ly+30,P.ink,3);
      T(c,"lampe",lx,ly+44,{size:12,color:P.grey}); T(c,"distance : "+ds.value+" cm",c.W/2,18,{size:13,color:P.ink});
      bubbles.forEach(function(b){ circ(c,bx+Math.sin(b.ph+b.y/18)*6, by+bh-72-b.y*1.0, 2.5*b.s+1.5,"rgba(255,255,255,.8)","#4a90c2",1.2); });
      T(c,"film accéléré ×6",c.W-8,c.H-8,{size:12,align:"right",color:P.grey});
      var I = Math.pow(20/ds.value,2)*100;
      ro.set(0,S.fmt(I,0)+" %"); ro.set(1,S.fmt(r,0)+" / min"); ro.set(2,S.fmt(r*60*.003,1)+" mL");
      nt.set(!on.value ? "Lampe éteinte : plus de photosynthèse, donc plus de bulles (la plante respire seulement)." : cb.value===0 ? "Presque pas de CO₂ dissous : la plante manque de matière première, la production est très faible." : r>=25 ? "Plateau : un autre facteur limite maintenant (ici, la capacité de la plante)." : "Rapproche la lampe ou ajoute du CO₂ : le nombre de bulles augmente.","ok");
    });
  }
});

/* ===== 2 · Facteurs limitants ===== */
SFA.sim({
  id:"b3-c08-facteurs-limitants", ch:"c08", tag:"Modèle chiffré · manipulation directe",
  titre:"Facteurs limitants : la courbe qui plafonne",
  resume:"Fais varier un seul facteur, les autres étant fixés : la courbe monte puis plafonne. Quel est le facteur limitant ?",
  but:"Le tonneau de Liebig : le niveau d'eau (la photosynthèse) ne monte pas plus haut que la planche la plus courte. Tire sur le haut d'une planche (ou utilise les curseurs) et trouve le facteur limitant. Défi : atteindre 100 % en changeant le moins de facteurs possible.",
  aRetenir:"La vitesse de la photosynthèse dépend de la lumière, du CO₂ et de la température. Tant qu'un facteur est insuffisant, il limite le processus : en l'augmentant, la photosynthèse augmente ; une fois le plateau atteint, c'est un autre facteur qui limite. Pour augmenter la production, on agit sur le facteur limitant, pas sur les autres.",
  piege:"Augmenter un facteur qui n'est pas limitant ne change rien (plateau). Et trop de chaleur détruit les enzymes : la courbe de température monte puis retombe. (Modèle simplifié de type Blackman : valeurs indicatives, air = 420 ppm de CO₂.)",
  build:function(k,S){
    var cb = k.canvas(0,{ratio:.86});
    var c = k.canvas(250);
    var ab = k.seg("Courbe selon", [["L","Lumière"],["C","CO₂"],["T","Température"]], "L");
    var L = k.slider("Lumière", 0, 100, 5, 30, "% du plein soleil");
    var C = k.slider("CO₂", 0, 1500, 50, 400, "ppm");
    var Tt = k.slider("Température", 0, 45, 1, 22, "°C");
    var ro = k.readouts(["Photosynthèse","Facteur limitant"]);
    var nt = k.note("","");
    function fL(l){ return Math.min(1,l/60); } function fC(cc){ return Math.min(1,cc/800); }
    function P_(l,cc,t){ return 100*Math.min(fL(l),fC(cc),fT(t)); }
    var GE = [];
    function setStave(i,h){ h=Math.max(.04,Math.min(1,h)); if (i===0) L.set(Math.round(h*60/5)*5); else if (i===1) C.set(Math.round(h*800/50)*50); else Tt.set(Math.round(30+10*Math.log(h)/Math.LN2)); }
    var dr = -1;
    cb.pointer(function(type,p){ if (type==="down"){ dr=-1; GE.forEach(function(q,i){ if (p.x>=q.x-4 && p.x<=q.x+q.w+4 && p.y>=q.top-30 && p.y<=q.base+6) dr=i; }); }
      if (type==="up") dr=-1; if (dr>=0){ var q=GE[dr]; setStave(dr,(q.base-p.y)/q.hmax); k.redraw(); } });
    function barrel(){
      cb.clear(); var g=cb.ctx, W=cb.W, H=cb.H, a=fL(L.value), b=fC(C.value), t=fT(Tt.value), mn=Math.min(a,b,t), pp=100*mn;
      var bgc=g.createLinearGradient(0,0,0,H); bgc.addColorStop(0,"#eef6fb"); bgc.addColorStop(1,"#e5eef6"); g.fillStyle=bgc; g.fillRect(0,0,W,H);
      var bw=Math.min(W*.62,320), x0=(W-bw)/2-W*.06, base=H*.78, hmax=H*.62, sw=bw/3-6;
      var vals=[a,b,t], nm=["Lumière","CO₂","Température"], col=["#f2c14e","#8f9bad","#e0603f"], dk=["#b98a1a","#5e6a7d","#a8381d"], sub=[L.value+" %",C.value+" ppm",Tt.value+" °C"];
      GE=[]; g.fillStyle="#a9d6ee"; g.fillRect(x0-6,base-hmax*mn,bw+12,hmax*mn);
      g.fillStyle="rgba(255,255,255,.35)"; g.fillRect(x0-6,base-hmax*mn,bw+12,3); D.line(cb,x0-14,base-hmax*mn,x0+bw+14,base-hmax*mn,"#2f7fd1",2,[5,4]);
      vals.forEach(function(v,i){ var x=x0+i*(sw+9), h=Math.max(10,hmax*v), top=base-h;
        GE.push({x:x,w:sw,top:top,base:base,hmax:hmax});
        var gr=g.createLinearGradient(x,0,x+sw,0); gr.addColorStop(0,col[i]); gr.addColorStop(.5,"#fff7"); gr.addColorStop(1,col[i]);
        g.fillStyle=col[i]; D.rrect(c0b(),x,top,sw,h,5); g.fill(); g.fillStyle="rgba(255,255,255,.28)"; g.fillRect(x+4,top+4,5,h-8); g.strokeStyle=dk[i]; g.lineWidth=2; D.rrect(c0b(),x,top,sw,h,5); g.stroke();
        var low = v===mn && mn<.999;
        D.text(c0b(),nm[i],x+sw/2,base+17,{size:11.5,color:"#243044"}); D.text(c0b(),sub[i],x+sw/2,base+32,{size:11,color:P.grey});
        if (low) D.label(c0b(),"limitant",x+sw/2,top-16,{size:11,color:P.red});
        g.beginPath(); g.arc(x+sw/2,top-1,0,0,6.3); D.glow(cb,x+sw/2,top,16,"#6236c4",.3); g.beginPath(); g.arc(x+sw/2,top,6,0,6.3); g.fillStyle="#fff"; g.fill(); g.strokeStyle=P.violet; g.lineWidth=2.5; g.stroke(); });
      g.strokeStyle="#6c7a8c"; g.lineWidth=5; [.3,.78].forEach(function(f){ g.beginPath(); g.moveTo(x0-8,base-hmax*f*.9); g.lineTo(x0+bw+8,base-hmax*f*.9); g.stroke(); });
      g.fillStyle="#7a5232"; g.fillRect(x0-8,base,bw+16,6);
      D.display(cb,S.fmt(pp,0)+" %",W-Math.min(60,W*.16)-4,H*.1,{w:Math.min(110,W*.28),h:50,caption:"photosynthèse"});
      
    }
    function c0b(){ return cb; }
    k.draw(function(){
      barrel(); c.clear(); var m = ab.value, rg = {L:[0,100,"lumière (%)",L.value],C:[0,1500,"CO₂ (ppm)",C.value],T:[0,45,"température (°C)",Tt.value]}[m];
      var ax = D.axes(c,{x0:rg[0],x1:rg[1],y0:0,y1:105,xl:rg[2],yl:"photosynthèse (%)",stepY:25,l:50});
      var f = function(x){ return P_(m==="L"?x:L.value,m==="C"?x:C.value,m==="T"?x:Tt.value); };
      D.fn(c,ax,f,P.green,3.2); var p = f(rg[3]); D.dot(c,ax.X(rg[3]),ax.Y(p),7,P.violet);
      var a = fL(L.value), b = fC(C.value), t = fT(Tt.value), lim, mn = Math.min(a,b,t);
      lim = mn>=.999 ? "aucun (plateau)" : (t<=a && t<=b) ? "température" : (a<=b ? "lumière" : "CO₂");
      ro.set(0,S.fmt(p,0)+" %"); ro.set(1,lim);
      nt.set(mn>=.999 ? "Tous les facteurs sont suffisants : la photosynthèse est à son maximum." : "Facteur limitant : <b>"+lim+"</b>. Augmente-le pour faire monter la photosynthèse ; augmenter les autres ne change rien."+(t<.3&&Tt.value>35?" (À cette température, les enzymes sont détruites.)":""), mn>=.999 ? "ok" : "warn");
    });
  }
});

/* ===== 3 · Test à l'iode ===== */
SFA.sim({
  id:"b3-c08-test-iode", ch:"c08", tag:"Expérience virtuelle",
  titre:"Test à l'iode : où la feuille a-t-elle fabriqué de l'amidon ?",
  resume:"Feuille éclairée ou dans le noir, bande d'aluminium, bord blanc, sans CO₂ : où l'iode bleuit-il ?",
  but:"Prépare la plante (obscurité préalable ou non, lumière, masque, CO₂, durée), puis compare la feuille avant et après le test.",
  aRetenir:"Le glucose fabriqué est stocké sous forme d'amidon, que l'iode colore en bleu-noir. L'amidon n'apparaît que dans les parties vertes éclairées et en présence de CO₂ : lumière, chlorophylle et CO₂ sont nécessaires. Procédure : ébouillanter, décolorer à l'alcool chaud, puis ajouter l'iode.",
  piege:"Si la plante n'a pas été mise à l'obscurité au préalable, elle contient déjà de l'amidon : le résultat est faussé (même la partie masquée peut bleuir). La coloration brun-jaune de l'iode seul n'est pas « de l'amidon ». (Quantités d'amidon qualitatives.)",
  build:function(k,S){
    var c = k.canvas(300);
    var pr = k.toggle("Plante mise à l'obscurité 48 h avant (sans amidon au départ)", true);
    var lu = k.seg("Éclairement", [["l","Lumière"],["n","Obscurité"]], "l");
    var h = k.slider("Durée", 0, 8, 1, 4, "h");
    var al = k.toggle("Bande d'aluminium au milieu de la feuille", true);
    var cb = k.toggle("Avec CO₂ (sinon : potasse qui l'absorbe)", true);
    var pa = k.toggle("Feuille panachée (bord blanc, sans chlorophylle)", true);
    var ro = k.readouts(["Zone verte éclairée","Zone sous l'aluminium","Bord blanc"]);
    var nt = k.note("","");
    function lv(){
      var S0 = pr.value ? 0 : .55, light = lu.value==="l" && cb.value, gain = light ? Math.min(1,S0+.2*h.value) : Math.max(0,S0-.08*h.value);
      var mask = Math.max(0,S0-.08*h.value);
      return {green:(lu.value==="l"&&cb.value)?gain:mask, mask:mask, white:Math.max(0,S0-.08*h.value)};
    }
    function leaf(x,y,w,hh){ var g = c.ctx; g.beginPath(); g.moveTo(x,y+hh/2); g.bezierCurveTo(x+w*.25,y-hh*.1,x+w*.75,y-hh*.1,x+w,y+hh/2); g.bezierCurveTo(x+w*.75,y+hh*1.1,x+w*.25,y+hh*1.1,x,y+hh/2); g.closePath(); }
    function colI(s){ return mix([206,170,105],[22,18,70],s); }
    k.draw(function(){
      c.clear(); var g = c.ctx, v = lv(), lw = Math.min(150,(c.W-40)/2), x1 = c.W/2-lw-10, x2 = c.W/2+10, y = 70, hh = 100;
      [[x1,"Avant le test",false],[x2,"Après décoloration + iode",true]].forEach(function(q){
        var x = q[0], after = q[2];
        g.save(); leaf(x,y,lw,hh); g.clip();
        g.fillStyle = after ? colI(v.green) : "#43a35e"; g.fillRect(x,y-10,lw,hh+20);
        if (pa.value){ g.lineJoin = "round"; leaf(x,y,lw,hh); g.lineWidth = 24; g.strokeStyle = after ? colI(v.white) : "#f4f7ee"; g.stroke(); }
        if (al.value){ g.fillStyle = after ? colI(v.mask) : "#b8bec6"; g.fillRect(x,y+hh*.38,lw,hh*.24); }
        g.strokeStyle = after ? "rgba(255,255,255,.18)" : "rgba(255,255,255,.55)"; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x,y+hh/2); g.lineTo(x+lw,y+hh/2); for (var i=1;i<4;i++){ g.moveTo(x+lw*i/4,y+hh/2); g.lineTo(x+lw*i/4+lw*.1,y+hh*.12); g.moveTo(x+lw*i/4,y+hh/2); g.lineTo(x+lw*i/4+lw*.1,y+hh*.88); } g.stroke();
        g.restore(); leaf(x,y,lw,hh); g.strokeStyle = P.ink; g.lineWidth = 2; g.stroke();
        T(c,q[1],x+lw/2,y-26,{size:12,color:P.ink});
      });
      D.arrow(c,c.W/2-8,y+hh/2,c.W/2+8,y+hh/2,P.grey,2);
      function lab(s){ return s>.66 ? "bleu-noir (beaucoup d'amidon)" : s>.2 ? "bleu-violet (un peu d'amidon)" : "brun-jaune (pas d'amidon)"; }
      T(c,"1) ébouillanter  2) décolorer (alcool chaud)  3) iode",c.W/2,y+hh+40,{size:12,color:P.grey});
      ro.set(0,lab(v.green)); ro.set(1,al.value ? lab(v.mask) : "—"); ro.set(2,pa.value ? lab(v.white) : "—");
      var noSyn = (lu.value==="n"||!cb.value), wrong = !pr.value && ((al.value && v.mask>.2) || (pa.value && v.white>.2) || (noSyn && v.green>.2));
      nt.set(wrong ? "Attention : la plante contenait déjà de l'amidon. Des zones qui n'ont pas pu en fabriquer (sous l'aluminium, bord blanc, ou feuille sans lumière ou sans CO₂) bleuissent aussi : l'expérience ne prouve plus rien. Mets d'abord la plante à l'obscurité." : (lu.value==="n"||!cb.value) ? "Sans lumière ou sans CO₂, il ne se forme pas d'amidon : la feuille reste brun-jaune après le test." : h.value===0 ? "Durée nulle : pas le temps de fabriquer de l'amidon." : "L'amidon n'apparaît que dans la partie verte éclairée : lumière, chlorophylle et CO₂ sont nécessaires à la photosynthèse.", wrong ? "warn" : "ok");
    });
  }
});

/* ===== 4 · Expérience de van Helmont ===== */
/* <v8 b3-c08-van-helmont> */
(function(){
var D = SFA.LX8;
/* refonte vague 8 (31/12/2026) : le saule grandit dans son pot, on le déterre et on le pose sur la balance ; la terre est pesée à part */
var M0 = 2.3, M5 = 76.7, S0 = 90.7, PERTE = 0.057, CARB = 0.48, TF = 26;
function hasard(s){ return function(){ s = (s + 0x6D2B79F5) >>> 0; var t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
/* squelette du saule, hauteur 1 : charpentières, rameaux qui retombent, racines */
var ARBRE = (function(){ var R = hasard(11), L = [], N = 13, i, j, rac = [];
  for (i = 0; i < N; i++){ var u = i / (N - 1), sd = i % 2 ? 1 : -1, a = sd * (1.42 - 1.4 * u + (R() - 0.5) * 0.12), y0 = 0.22 + 0.24 * u, ex = 0.45 * Math.sin(a), ey = 0.56 + 0.4 * Math.cos(a) + (R() - 0.5) * 0.03,
      l = {y0: y0, c: [ex * 0.42, y0 + (ey - y0) * 0.86 + 0.05], e: [ex, ey], b: ((i * 5) % N) / N * 2.6, tw: []}, nt = 10;
    for (j = 0; j < nt; j++){ var s = 0.36 + 0.64 * j / (nt - 1), q = bez([0, y0], l.c, l.e, s), h = Math.min(q[1] - 0.12, 0.14 + 0.3 * R()); l.tw.push({s: s, L: Math.max(0.07, h), o: sd * (0.25 + 0.5 * R()) + (R() - 0.5) * 0.6, k: Math.floor(R() * 4), r: R(), ph: R() * 6.28}); }
    L.push(l); }
  for (i = 0; i < 11; i++){ var v = i / 10 * 2 - 1; rac.push([v * (0.75 + 0.25 * R()), 0.55 + 0.45 * (1 - v * v) * (0.75 + 0.25 * R()), R()]); }
  return {L: L, rac: rac}; })();
function bez(a, b, c, u){ var w = 1 - u; return [w * w * a[0] + 2 * w * u * b[0] + u * u * c[0], w * w * a[1] + 2 * w * u * b[1] + u * u * c[1]]; }
SFA.sim({
  id: "b3-c08-van-helmont", ch: "c08", tag: "Histoire des sciences",
  titre: "Van Helmont et son saule : d'où vient la masse de l'arbre ?",
  resume: "Un saule de 2,3 kg grandit 5 ans dans un pot. On le déterre, on le pèse : 76,7 kg. Et la terre ? Elle n'a perdu que 57 g.",
  but: "Glisse le saule sur la balance pour le peser, remets-le dans son pot, et fais avancer les années sur la frise. Compare ce que l'arbre a gagné et ce que la terre a perdu, puis règle la teneur en eau du bois.",
  aRetenir: "Vers 1640, van Helmont fait pousser un saule de 2,3 kg dans 90,7 kg de terre séchée, arrosé à l'eau de pluie : cinq ans plus tard, l'arbre pèse 76,7 kg et la terre n'a perdu que 57 g. La masse de l'arbre ne vient donc pas de la terre. Elle vient surtout de l'eau et de l'air : le carbone de la matière sèche provient du CO₂ absorbé pendant la photosynthèse.",
  piege: "Conclure que « toute la masse vient de l'eau » est incomplet : c'est ce que van Helmont a cru, car il ne connaissait pas le rôle du CO₂ de l'air. Une grande part de la masse fraîche est de l'eau, mais la matière sèche (cellulose, sucres) est fabriquée à partir de CO₂ et d'eau. La terre, elle, fournit l'eau et un peu de sels minéraux.",
  build: function(k, S){
    var c = k.canvas(620, {studio: true}), V = D.view(c, 620), tick = D.clock(), G = {}, st = {a: 0, w: 1, wT: 1, T: 0, drag: null, mes: 0, co: 0, comp: 1, terre: 1, lcd: 1, pluie: 0};
    var an = k.slider("Années écoulées", 0, 5, 0.1, 0, "ans", function(v){ stop(); st.a = v; });
    var ea = k.slider("Teneur en eau du bois", 30, 60, 5, 50, "%", function(){ stop(); st.wT = 1; });
    var bt = k.button("Peser le saule / le replanter", function(){ stop(); st.wT = st.wT > 0.5 ? 0 : 1; }, true), demo = D.demo(k, start);
    var ro = k.readouts(["Masse du saule", "Masse de la terre", "Gain du saule", "Perte de la terre", "Carbone venu du CO₂ de l'air"]), nt = D.note(k);
    function masse(a){ return M0 * Math.pow(M5 / M0, a / 5); }
    function stop(){ if (demo.on){ st.wT = st.w > 0.5 ? 1 : 0; st.a = Math.round(st.a * 10) / 10; an.set(st.a); } demo.stop(); }
    function start(){ st.drag = null; ea.set(50); drive(0); }
    /* ---- démo : tout l'état se déduit du temps t ---- */
    function drive(t){ st.a = 5 * D.u(t, 2.9, 7.9); an.set(Math.round(st.a * 10) / 10);
      st.w = t < 5 ? 1 - D.ease(D.u(t, 1.7, 2.8)) : t < 16 ? D.ease(D.u(t, 8, 9.1)) : 1 - D.ease(D.u(t, 17.6, 18.7)); st.wT = st.w > 0.5 ? 1 : 0;
      st.lcd = t < 5 ? 1 : D.u(t, 9.1, 9.6); st.mes = D.u(t, 9.4, 10.6); st.terre = t < 5 ? 1 : D.u(t, 11.4, 11.8); st.comp = D.ease(D.u(t, 18.7, 20)); st.co = D.u(t, 18.4, 19); }
    function titre(t){ return D.titre(t, [[0, "D'où vient la masse d'un arbre ?", ["vers 1640, van Helmont fait pousser un saule", "van Helmont fait pousser un saule"]],
        [1.6, "Départ : saule 2,3 kg", ["il est planté dans 90,7 kg de terre sèche"]],
        [3.1, "Cinq ans de pluie", ["rien d'autre n'est ajouté que de l'eau de pluie", "on n'ajoute que de l'eau de pluie"]],
        [7.9, "On déterre, on pèse", ["le saule d'un côté, la terre séchée de l'autre", "le saule, puis la terre séchée"]],
        [9.5, [["Le saule a pris 74,4 kg", D.GREEN]], ["2,3 kg au départ, 76,7 kg cinq ans après"]],
        [11.4, [["La terre n'a perdu que 57 g", D.RED]], ["90,70 kg au départ, 90,64 kg à la fin"]],
        [14.6, "La terre n'est pas la source", ["57 g sur 74,4 kg : environ 0,08 % du gain", "57 g sur 74,4 kg : environ 0,08 %"]],
        [17.6, "La masse vient de l'eau et de l'air", ["l'eau par les racines, le CO₂ par les feuilles"]],
        [21.6, [["≈ 18 kg de carbone pris à l'air", D.INK]], ["les feuilles ont capté environ 65 kg de CO₂", "environ 65 kg de CO₂ captés"]]]); }
    /* ---- gestes ---- */
    function surArbre(p){ var h = G.h * 0.95; return p.y > G.by - h && p.y < G.by + 50 && Math.abs(p.x - G.tx) < Math.max(26, G.cw * 0.8); }
    c.pointer(function(type, q){ var p = V.pt(q), fr = p.y > G.fy - 18 && p.y < G.fy + 14 && p.x > G.f0 - 16 && p.x < G.f1 + 16, ar = !fr && surArbre(p);
      if (type === "move"){ c.cv.style.cursor = fr ? "ew-resize" : ar ? "grab" : "default"; return; }
      if (type === "down"){ if (fr){ stop(); st.drag = "f"; } else if (ar){ stop(); st.drag = "a"; st.off = p.x - G.tx; st.x0 = p.x; } }
      if (st.drag === "f"){ st.a = Math.round(D.clamp((p.x - G.f0) / (G.f1 - G.f0), 0, 1) * 50) / 10; an.set(st.a); }
      if (st.drag === "a" && type === "drag"){ st.w = D.clamp((G.xB - (p.x - st.off)) / (G.xB - G.xA), 0, 1); }
      if (type === "up"){ if (st.drag === "a"){ if (Math.abs(p.x - st.x0) < 5) st.wT = st.wT > 0.5 ? 0 : 1; else st.wT = st.w > 0.5 ? 1 : 0; } st.drag = null; }
      k.redraw(); });
    /* ---- objets ---- */
    function balance(ctx, x, y, w, nom, val, col){ var dk = D.dk(ctx); D.raw(ctx, function(){
        ctx.save(); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.22)"; ctx.shadowBlur = 9; ctx.shadowOffsetY = 4; } D.rr(ctx, x - w / 2 + 5, y + 7, w - 10, 47, 8); ctx.fillStyle = D.lin(ctx, 0, y + 7, 0, y + 54, dk ? [[0, "#3a4b69"], [1, "#263651"]] : [[0, "#fbfcfe"], [1, "#cfd8e4"]]); ctx.fill(); ctx.restore();
        D.rr(ctx, x - w / 2, y, w, 8, 4); ctx.fillStyle = D.lin(ctx, x - w / 2, 0, x + w / 2, 0, dk ? [[0, "#6d7f9c"], [0.4, "#a9b8cd"], [1, "#5b6c88"]] : [[0, "#9aa7b8"], [0.4, "#eef2f7"], [1, "#8896a9"]]); ctx.fill();
        D.rr(ctx, x - w / 2 + 12, y + 11, w - 24, 25, 5); ctx.fillStyle = "#13233a"; ctx.fill(); D.T(ctx, val, x, y + 24, {s: 18, w: 800, c: col}); D.T(ctx, nom, x, y + 45, {s: 12.5, w: 800, c: dk ? "#dfe8f6" : "#33425a"}); }); }
    function pot(ctx, x, y, w, h){ var i, t = w * 0.08, R = hasard(5), dk = D.dk(ctx); D.raw(ctx, function(){
        function tr(m, u){ ctx.beginPath(); ctx.moveTo(x - w / 2 + m, y + u); ctx.lineTo(x + w / 2 - m, y + u); ctx.lineTo(x + w * 0.4 - m, y + h - m); ctx.lineTo(x - w * 0.4 + m, y + h - m); ctx.closePath(); }
        ctx.save(); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.22)"; ctx.shadowBlur = 8; ctx.shadowOffsetY = 3; } tr(0, 0); ctx.fillStyle = D.lin(ctx, x - w / 2, 0, x + w / 2, 0, [[0, "#d98e62"], [0.3, "#e8a57c"], [1, "#a85f38"]]); ctx.fill(); ctx.restore();
        tr(7, 6); ctx.fillStyle = D.lin(ctx, 0, y, 0, y + h, [[0, "#6b4a30"], [1, "#4a3220"]]); ctx.fill(); ctx.save(); tr(7, 6); ctx.clip(); for (i = 0; i < 90; i++) D.disc(ctx, x - w / 2 + w * R(), y + 7 + (h - 14) * R(), 0.8 + 1.5 * R(), i % 3 ? "rgba(30,18,8,.35)" : "rgba(214,178,138,.42)"); ctx.restore();
        D.rr(ctx, x - w / 2 - 5, y - 4, 12, 13, 3); ctx.fillStyle = "#e0976b"; ctx.fill(); D.rr(ctx, x + w / 2 - 7, y - 4, 12, 13, 3); ctx.fillStyle = "#a85f38"; ctx.fill(); }); }
    function racines(ctx, x, y, d, w, a){ D.raw(ctx, function(){ ctx.save(); ctx.lineCap = "round"; ARBRE.rac.forEach(function(r, i){ if (a < 1.2 && i % 2) return; var u = D.clamp(0.75 + a * 0.05, 0, 1); ctx.strokeStyle = i % 2 ? "#c9a57c" : "#b58d62"; ctx.lineWidth = 1.2 + (0.4 + r[2]) * a * 0.42; ctx.beginPath(); ctx.moveTo(x, y - 2); ctx.quadraticCurveTo(x + r[0] * w * 0.35, y + d * r[1] * 0.25, x + r[0] * w * u, y + d * r[1]); ctx.stroke(); ctx.lineWidth = 0.9; ctx.beginPath(); ctx.moveTo(x + r[0] * w * 0.5, y + d * r[1] * 0.42); ctx.lineTo(x + r[0] * w * 0.42 + 5 * (r[2] - 0.5), y + d * Math.min(1, r[1] * 0.95)); ctx.stroke(); }); ctx.restore(); }); }
    var VERTS = ["#4c8a45", "#6aa857", "#86bd66", "#3b7440"];
    function saule(ctx, x, y, H, cw, a, T){ var kx = cw / 0.56, i, B = [[], [], [], []], bois = [], ram = [], lf = D.clamp(H * 0.036, 4.4, 7.4), dens = D.clamp(0.72 + a * 0.06, 0, 1);
      function P(q, sw){ return [x + q[0] * kx + (sw || 0) * q[1] * q[1] * 7, y - q[1] * H]; } var sw = Math.sin(T * 1.1) * 0.55 + Math.sin(T * 0.43) * 0.35;
      ARBRE.L.forEach(function(l, li){ var e = D.ease((a - l.b + 0.9) / 1.1); if (e <= 0.02) return; var o = [0, l.y0], p0 = P(o, sw), s, pt = [], n = 9; for (i = 0; i <= n; i++) pt.push(P(bez(o, l.c, l.e, i / n * e), sw)); bois.push([pt, 1 + (1.2 + 0.62 * a) * (1.15 - 0.5 * li / 12)]);
        l.tw.forEach(function(w){ if (w.s > e || w.r > dens + 0.1) return; var q = P(bez(o, l.c, l.e, w.s), sw), L = w.L * H * e, bal = Math.sin(T * 1.5 + w.ph) * L * 0.05, c1 = [q[0] + w.o * L * 0.34, q[1] + L * 0.18], e1 = [q[0] + w.o * L * 0.42 + bal, q[1] + L], nl = Math.max(3, Math.round(L / (lf * 0.62))); ram.push([q, c1, e1]);
          for (i = 0; i <= nl; i++){ var u = i / nl, r = bez(q, c1, e1, u), sd = i % 2 ? 1 : -1, an2 = 1.57 - sd * (0.62 - 0.25 * u) - w.o * 0.12; B[(w.k + (i % 5 === 0 ? 1 : 0)) % 4].push(r[0], r[1], r[0] + Math.cos(an2) * lf, r[1] + Math.sin(an2) * lf); } }); });
      D.raw(ctx, function(){ ctx.save(); ctx.lineCap = "round"; ctx.lineJoin = "round";
        ctx.save(); ctx.translate(x, y - H * 0.63); ctx.scale(cw * 0.8, H * 0.34); ctx.globalAlpha *= D.clamp(a / 2.5, 0, 1); ctx.fillStyle = D.rad(ctx, 0, 0, 0, 1, [[0, "rgba(58,112,56,.6)"], [0.6, "rgba(58,112,56,.34)"], [1, "rgba(58,112,56,0)"]]); ctx.beginPath(); ctx.arc(0, 0, 1, 0, 6.2832); ctx.fill(); ctx.restore();
        /* tronc effilé */
        var tb = 2 + a * 1.55, th = 0.5, t1 = P([0, th], sw), t2 = P([0, th * 0.5], sw); ctx.fillStyle = D.lin(ctx, x - tb, 0, x + tb, 0, [[0, "#a98560"], [0.45, "#87653f"], [1, "#5b4128"]]); ctx.beginPath(); ctx.moveTo(x - tb * 1.35, y + 1); ctx.quadraticCurveTo(x - tb * 0.8, y - H * 0.06, t2[0] - tb * 0.72, t2[1]); ctx.lineTo(t1[0] - tb * 0.3, t1[1]); ctx.lineTo(t1[0] + tb * 0.3, t1[1]); ctx.lineTo(t2[0] + tb * 0.72, t2[1]); ctx.quadraticCurveTo(x + tb * 0.8, y - H * 0.06, x + tb * 1.35, y + 1); ctx.closePath(); ctx.fill();
        bois.forEach(function(b){ var p = b[0]; for (i = 1; i < p.length; i++){ ctx.strokeStyle = "#7d5c3a"; ctx.lineWidth = Math.max(0.8, b[1] * (1.06 - 0.86 * i / p.length)); ctx.beginPath(); ctx.moveTo(p[i - 1][0], p[i - 1][1]); ctx.lineTo(p[i][0], p[i][1]); ctx.stroke(); } });
        ctx.strokeStyle = "#8b9a52"; ctx.lineWidth = 0.9; ctx.beginPath(); ram.forEach(function(r){ ctx.moveTo(r[0][0], r[0][1]); ctx.quadraticCurveTo(r[1][0], r[1][1], r[2][0], r[2][1]); }); ctx.stroke();
        [3, 0, 1, 2].forEach(function(q){ var z = B[q]; ctx.strokeStyle = VERTS[q]; ctx.lineWidth = lf * 0.36; ctx.beginPath(); for (i = 0; i < z.length; i += 4){ ctx.moveTo(z[i], z[i + 1]); ctx.lineTo(z[i + 2], z[i + 3]); } ctx.stroke(); }); ctx.restore(); }); }
    function co2(ctx, x, y, r, an2, al){ D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha *= al; ctx.translate(x, y); ctx.rotate(an2); [[-1.75, "#d8453a"], [1.75, "#d8453a"], [0, D.dk(ctx) ? "#8d99ad" : "#454e5c"]].forEach(function(q){ D.disc(ctx, q[0] * r, 0, q[0] ? r * 0.95 : r * 1.08, D.rad(ctx, q[0] * r - r * 0.35, -r * 0.35, 0, r * 1.5, [[0, D.shade(q[1], 0.5)], [0.5, q[1]], [1, D.shade(q[1], -0.3)]])); }); ctx.restore(); }); }
    function goutte(ctx, x, y, r, al){ D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha *= al; ctx.fillStyle = "#4b9be0"; ctx.beginPath(); ctx.moveTo(x, y - r * 2); ctx.quadraticCurveTo(x + r * 1.1, y - r * 0.4, x + r, y + r * 0.2); ctx.arc(x, y + r * 0.2, r, 0, Math.PI); ctx.quadraticCurveTo(x - r * 1.1, y - r * 0.4, x, y - r * 2); ctx.fill(); ctx.restore(); }); }
    /* petite masse marquée de 1 kg, remplie à la fraction f */
    function poids(ctx, x, y, w, h, col, f){ D.raw(ctx, function(){ var cn = D.nt(ctx, col), dk = D.dk(ctx); function forme(){ ctx.beginPath(); ctx.moveTo(x + w * 0.08, y + h); ctx.lineTo(x + w * 0.16, y + h * 0.34); ctx.lineTo(x + w * 0.36, y + h * 0.26); ctx.lineTo(x + w * 0.34, y); ctx.lineTo(x + w * 0.66, y); ctx.lineTo(x + w * 0.64, y + h * 0.26); ctx.lineTo(x + w * 0.84, y + h * 0.34); ctx.lineTo(x + w * 0.92, y + h); ctx.closePath(); }
        forme(); ctx.fillStyle = dk ? "rgba(150,180,230,.13)" : "rgba(19,35,58,.07)"; ctx.fill(); if (f > 0){ ctx.save(); if (f < 1){ ctx.beginPath(); ctx.rect(x, y + h - Math.max(1.6, h * f), w, h); ctx.clip(); } forme(); ctx.fillStyle = D.lin(ctx, x, 0, x + w, 0, [[0, D.shade(cn, 0.25)], [0.5, cn], [1, D.shade(cn, -0.18)]]); ctx.fill(); ctx.restore(); } }); }
    /* ---- dessin ---- */
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, a = st.a, m = masse(a), ter = S0 - PERTE * a / 5, gain = m - M0, perte = PERTE * a / 5 * 1000, sec = gain * (1 - ea.value / 100), eau = gain - sec, carb = sec * CARB, CO = carb * 44 / 12, pese = st.w > 0.995, ap = a > 0.001 && a < 4.999 ? "≈ " : "", i, T = st.T;
      var vu = on ? t < 2.9 || t >= 9.4 : pese, vuT = on ? t < 2.9 || t >= 11.4 : pese, vuC = on ? t >= 18.7 : pese;
      /* bandeau */
      if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2]); }
      else if (!pese) D.head(ctx, W, "Saule planté depuis " + D.nz(a, 1) + (a < 2 ? " an" : " ans"), ["glisse-le sur la balance pour le peser"]);
      else if (a < 0.05) D.head(ctx, W, [["Saule ", D.INK], ["2,3 kg", D.GREEN], [" · terre ", D.INK], ["90,7 kg", D.RED]], ["fais avancer les années sur la frise", "fais avancer les années"]);
      else D.head(ctx, W, [["Saule ", D.INK], ["+ " + D.fx(gain, 1) + " kg", D.GREEN], [" · terre ", D.INK], ["− " + D.fx(perte, 0) + " g", D.RED]], ap ? ["après " + D.nz(a, 1) + (a < 2 ? " an" : " ans") + " (masses estimées entre 0 et 5 ans)", "masses estimées entre 0 et 5 ans"] : ["après 5 ans : la terre n'a presque rien donné", "la terre n'a presque rien donné"]);
      /* scène */
      var sy = 90, sb = 478, xA = 10 + (W - 20) * (mob ? 0.275 : 0.29), xB = W - xA, yp = sb - 62, bw = mob ? 126 : 156, pw = mob ? 112 : 140, ph = 68, ys = yp - ph + 6; D.card(ctx, 10, sy, W - 20, sb - sy);
      ctx.save(); D.rr(ctx, 11, sy + 1, W - 22, sb - sy - 2, 11); ctx.clip();
      D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, 0, sy, 0, sb, dk ? [[0, "rgba(70,120,190,.16)"], [1, "rgba(70,120,190,0)"]] : [[0, "#e6f1fa"], [0.8, "#ffffff"]]); ctx.fillRect(10, sy, W - 20, sb - sy); ctx.fillStyle = dk ? "#1c2c46" : "#e7ecf2"; ctx.fillRect(10, sb - 14, W - 20, 14); });
      var q3 = Math.pow(m / M5, 0.27), H = 214 * q3, cw = Math.min(xA - 18, 116) * q3, rd = 12 + 38 * q3, plante = st.w < 0.005, xt = D.lerp(xB, xA, st.w), yB = ys + 2, yA = yp - rd + 2, by = D.lerp(yB, yA, st.w) - 44 * Math.sin(Math.PI * st.w), pousse = plante && (on ? t < 8 && t > 2.7 : true);
      G.xA = xA; G.xB = xB; G.tx = xt; G.by = by; G.h = H; G.cw = cw;
      /* affichages des balances : le pot est taré, la terre n'est pesée que sans l'arbre */
      var lA = st.w < 0.995 ? "– – –" : on && t > 5 ? D.fx(m * st.lcd, 1) + " kg" : ap + D.fx(m, 1) + " kg", lB = st.w < 0.995 ? "– – –" : on && t > 5 && t < 11.4 ? "séchage…" : ap + D.fx(ter, 2) + " kg";
      balance(ctx, xA, yp, bw, "le saule", lA, "#7ee0a8"); balance(ctx, xB, yp, bw, "la terre seule", lB, "#ffb9a8"); pot(ctx, xB, yp - ph, pw, ph);
      /* ouverture : la silhouette de l'arbre adulte */
      if (on && t < 2.4){ ctx.save(); ctx.globalAlpha = 0.13 * (1 - D.u(t, 1.6, 2.4)); saule(ctx, xA, yp - 48, 214, Math.min(xA - 18, 116), 5, T); ctx.restore(); ctx.save(); ctx.globalAlpha = 1 - D.u(t, 1.6, 2.2); D.T(ctx, "5 ans après ?", xA, sy + 132, {s: 16, w: 800, c: D.GREEN, halo: true}); ctx.restore(); }
      if (st.w < 0.3){ D.raw(ctx, function(){ ctx.save(); ctx.beginPath(); ctx.moveTo(xB - pw / 2 + 7, yp - ph - 120); ctx.lineTo(xB + pw / 2 - 7, yp - ph - 120); ctx.lineTo(xB + pw * 0.4 - 7, yp - 7); ctx.lineTo(xB - pw * 0.4 + 7, yp - 7); ctx.closePath(); ctx.clip(); racines(ctx, xt, by, rd, pw * 0.36 * q3 + 5, a); ctx.restore(); }); } else racines(ctx, xt, by, rd, (pw * 0.36 * q3 + 5) * (0.8), a);
      saule(ctx, xt, by, H, cw, a, T);
      /* eau de pluie et CO2 */
      var fl = on ? (t > 2.8 && t < 8 ? Math.min(D.u(t, 2.8, 3.2), 1 - D.u(t, 7.6, 8)) : D.u(t, 18.7, 19.2)) : plante ? 1 : 0, fc = on ? D.u(t, 18.9, 19.4) : fl;
      if (fl > 0){ for (i = 0; i < 14; i++){ var gv = (T * 0.62 + i * 0.371) % 1, gx = xB - pw * 0.42 + pw * 0.84 * ((i * 0.618) % 1), gy = D.lerp(sy + 40, ys - 3, gv * gv * 0.35 + gv * 0.65); goutte(ctx, gx, gy, mob ? 2.5 : 3, fl * Math.min(1, gv * 6) * 0.9); }
        ctx.save(); ctx.globalAlpha = fl; var yl = ys - 26, xl = mob ? 20 : xB - pw / 2 - 150, wl = D.T(ctx, "eau de pluie", xl, yl, {s: 14.5, w: 800, c: D.BLUE, a: "left"}); D.arrow(ctx, xl + wl + 8, yl + 2, xB - pw / 2 + 12, ys + 1, D.BLUE, 2.6, 10); ctx.restore(); }
      if (fc > 0){ ctx.save(); ctx.globalAlpha = fc; var yc = sy + 92; D.T(ctx, "CO₂ de l'air", mob ? 20 : 34, yc - 20, {s: 14.5, w: 800, c: D.INK, a: "left"});
        for (i = 0; i < 9; i++){ var cv = (T * 0.2 + i / 9) % 1, y0 = yc + 4 + (i * 47) % 112, x0 = 30, ex = xB - cw * (0.55 - 0.5 * ((i * 0.37) % 1)), ey = by - H * (0.42 + 0.4 * ((i * 0.53) % 1)), cx1 = D.lerp(x0, ex, cv), cy1 = D.lerp(y0, ey, D.ease(cv)) + Math.sin(T * 1.6 + i * 2) * 4; co2(ctx, cx1, cy1, mob ? 3.8 : 4.6, T * 0.5 + i, Math.min(1, cv * 8, (1 - cv) * 6)); } ctx.restore(); }
      ctx.restore();
      /* frise des années */
      var fy = sy + 22, f0 = mob ? 84 : 86, f1 = W - 34; G.fy = fy; G.f0 = f0; G.f1 = f1; var X = function(v){ return f0 + (f1 - f0) * v / 5; };
      D.T(ctx, "année", 22, fy, {s: 13, w: 800, c: D.MUT, a: "left"}); D.raw(ctx, function(){ D.line(ctx, [[f0, fy], [f1, fy]], dk ? "#3a4c6b" : "#c3cfdd", 5); }); D.line(ctx, [[f0, fy], [X(a), fy]], D.GREEN, 5);
      for (i = 0; i <= 5; i++){ D.raw(ctx, function(){ D.disc(ctx, X(i), fy, 3.4, i <= a ? D.nt(ctx, D.GREEN) : dk ? "#5b6c88" : "#9aa9bc"); }); D.T(ctx, i, X(i), fy + 17, {s: 13, w: 800, c: Math.abs(i - a) < 0.3 ? D.GREEN : D.MUT, halo: true}); }
      D.dot(ctx, X(a), fy, D.GREEN, 8); if (!on && !st.drag){ if (a < 0.05) D.appel(ctx, X(a), fy, 10, D.GREEN, T); else if (plante) D.appel(ctx, xt, by - H * 0.4, 16, D.GREEN, T); }
      /* ce qui a changé, à côté des balances */
      if (st.w > 0.995 && a > 0.05){ var xv = D.clamp((xA + cw + W - 10) / 2, xA + cw + 62, W - 74), gm = on ? st.mes : 1, tm = on ? st.terre : 1; if (!mob) xv = xB;
        if (gm > 0){ ctx.save(); ctx.globalAlpha = Math.min(1, gm * 3); D.T(ctx, "le saule a gagné", xv, sy + 78, {s: 13.5, w: 800, c: D.INK}); D.T(ctx, "+ " + D.fx(gain * D.ease(gm), 1) + " kg", xv, sy + 104, {s: mob ? 24 : 30, w: 800, c: D.GREEN}); ctx.restore(); }
        if (tm > 0){ ctx.save(); ctx.globalAlpha = tm; D.T(ctx, "la terre a perdu", xv, sy + 164, {s: 13.5, w: 800, c: D.INK}); D.T(ctx, "− " + D.fx(perte, 0) + " g", xv, sy + 190, {s: mob ? 24 : 30, w: 800, c: D.RED}); D.arrow(ctx, xB, sy + 210, xB, yp - ph - 10, D.RED, 2.6, 11); ctx.restore(); } }
      /* 74 masses de 1 kg contre un grain */
      var cy = 486; D.card(ctx, 10, cy, W - 20, 124); var pas = (W - 44) / 25, pwz = Math.min(pas - 1.6, 15), ge = vu ? gain * (on && t > 5 ? D.ease(st.mes) : 1) : 0, cp = on ? st.comp : 1;
      var tl = !vu ? "gain du saule : ?" : "gain du saule : " + (a < 0.05 ? "0 kg" : ap + D.fx(gain, 1) + " kg"); D.T(ctx, tl, 22, cy + 17, {s: 14, w: 800, c: D.GREEN, a: "left"}); (function(){ var tx = "1 masse = 1 kg", w = D.tw(ctx, tx, 12.5, 700); poids(ctx, W - 22 - w - 17, cy + 11, 11, 12, "#8492a6", 1); D.T(ctx, tx, W - 22, cy + 17, {s: 12.5, w: 700, c: D.MUT, a: "right"}); })();
      for (i = 0; i < 75; i++){ var f = D.clamp(ge - i, 0, 1), cl = "#3f8f5a"; if (cp > 0 && f > 0){ var zc = i + 0.5 < eau ? "#3b86cf" : i + 0.5 < gain - carb ? "#3f8f5a" : D.OTX; cl = D.mix("#3f8f5a", zc, cp); } poids(ctx, 22 + (i % 25) * pas + (pas - pwz) / 2, cy + 31 + Math.floor(i / 25) * 16, pwz, 13.5, cl, f); }
      var y2 = cy + 90, y3 = cy + 109;
      if (vuC && a > 0.05){ ctx.save(); ctx.globalAlpha = cp; var P1 = mob ? [["eau ", D.INK], [D.fx(eau, 1), D.BLUE], [" · mat. sèche ", D.INK], [D.fx(sec, 1), D.GREEN], [" (carbone ", D.INK], [D.fx(carb, 1), D.OTX], [") kg", D.INK]] : [["eau ", D.INK], [D.fx(eau, 1) + " kg", D.BLUE], ["  ·  matière sèche ", D.INK], [D.fx(sec, 1) + " kg", D.GREEN], [", dont carbone ", D.INK], [D.fx(carb, 1) + " kg", D.OTX]]; var s1 = mob ? 13 : 14; while (s1 > 12 && D.segW(ctx, P1, s1) > W - 44) s1 -= 0.2; D.seg(ctx, P1, 22, y2, s1, "left"); ctx.restore(); }
      else D.fit(ctx, vu && a > 0.05 ? ["et de quoi est faite cette masse ?"] : ["chaque masse remplie : 1 kg gagné par l'arbre"], 22, y2, W - 44, {s: 13, w: 700, c: D.MUT, a: "left"});
      var w3 = D.T(ctx, !vuT ? "perte de la terre : ?" : "perte de la terre : " + (a < 0.05 ? "0 g" : ap + D.fx(perte, 0) + " g"), 22, y3, {s: 14, w: 800, c: D.RED, a: "left"}); poids(ctx, 22 + w3 + 10, y3 - 7, pwz, 13.5, D.RED, vuT ? perte / 1000 : 0); if (vuT && a > 0.05) D.fit(ctx, ["une masse remplie à " + D.fx(perte / 10, 1) + " %", "remplie à " + D.fx(perte / 10, 1) + " %"], 22 + w3 + 16 + pwz, y3, W - 44 - w3 - 16 - pwz, {s: 12.5, w: 700, c: D.MUT, a: "left"});
      V.end();
      /* cases et note */
      ro.set(0, vu ? ap + D.fx(m, 1) + " kg" : "?"); ro.set(1, vuT ? ap + D.fx(ter, 2) + " kg" : "?"); ro.set(2, vu ? ap + D.fx(gain, 1) + " kg" : "?"); ro.set(3, vuT ? ap + D.fx(perte, 0) + " g" : "?"); ro.set(4, vuC ? (a < 0.05 ? "0 kg" : "≈ " + D.fx(carb, 1) + " kg") : "?");
      var hy = "Hypothèses de l'estimation : bois à " + ea.value + " % d'eau, matière sèche à 48 % de carbone.";
      if (on && t < 11.4) nt("Van Helmont pèse le saule et la terre séchée, plante, arrose à l'eau de pluie pendant cinq ans, puis pèse de nouveau. Entre les deux, la croissance dessinée est une estimation.");
      else if (on && t < 18.7) nt("Le saule a gagné 74,4 kg et la terre a perdu 57 g, soit 0,057 / 74,4 ≈ 0,08 % du gain : la terre ne fournit pas la masse de l'arbre.", "ok");
      else if (!on && !pese) nt("Le saule est dans son pot : il pousse avec l'eau de pluie et le CO₂ de l'air. Pour connaître sa masse et celle de la terre, glisse-le sur la balance (ou clique dessus).");
      else if (a < 0.05) nt("Départ : un jeune saule de 2,3 kg et 90,7 kg de terre séchée. Fais avancer les années sur la frise ou avec le curseur.");
      else nt("Perte de la terre : " + ap + D.fx(perte, 0) + " g, soit " + D.fx(perte / 1000 / gain * 100, 2) + " % du gain. Pour fabriquer sa matière sèche, l'arbre a capté environ " + D.fx(CO, CO < 10 ? 1 : 0) + " kg de CO₂, soit " + D.fx(carb, 1) + " kg de carbone. " + hy + (ap ? " Van Helmont n'a pesé qu'au début et à la fin : ici, les masses sont estimées." : ""), "ok");
    }
    start(); k.draw(render);
    k.loop(function(){ var dt = tick(); st.T += dt; if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); } else if (st.drag !== "a"){ var d = st.wT - st.w; st.w = Math.abs(d) < 0.012 ? st.wT : st.w + d * Math.min(1, dt * 5); } render(); }).play();
  }
});
})();
/* </v8 b3-c08-van-helmont> */
})();
