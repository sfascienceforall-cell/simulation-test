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
/* <v8 b3-c08-plante-aquatique> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style 1 « labo épuré clair » : un grand bécher vu de face, trois tiges d'élodée, des chapelets de bulles ; la lampe se glisse, s'éteint, et le point suit sur la courbe */
var H = 600, VE = D.GREEN, OR = "#c9660f", JA = "#a86f00";
SFA.sim({
  id:"b3-c08-plante-aquatique", ch:"c08", tag:"Classique · tombe souvent",
  titre:"L'élodée et ses bulles de dioxygène",
  resume:"Rapproche la lampe, éteins-la, ajoute du CO₂ dissous : combien de bulles de dioxygène par minute ?",
  but:"Glisse la lampe vers le bécher, ou touche-la pour l'éteindre. Règle aussi la quantité d'hydrogénocarbonate (source de CO₂ dissous). Compte les bulles et suis le point sur la courbe.",
  aRetenir:"À la lumière, une plante verte aquatique rejette du dioxygène (bulles) : c'est la photosynthèse. Plus on rapproche la lampe, plus l'éclairement augmente (il varie comme 1 / distance²) et plus il y a de bulles, jusqu'à un plateau. Sans CO₂ dissous ou sans lumière, la production s'arrête.",
  piege:"Les bulles ne sont pas du CO₂ : c'est du dioxygène, produit à partir du CO₂ et de l'eau. L'éclairement ne diminue pas de moitié quand on double la distance : il est divisé par 4. Dans le noir, la plante respire : elle ne dégage plus de bulles. (Modèle simplifié, valeurs indicatives ; film accéléré 20 fois, distance pas à l'échelle.)",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 24.4, T0 = 0, G = {}, drag = null, mv = 0;
    var ds = k.slider("Distance de la lampe", 10, 100, 5, 30, "cm", stop), cb = k.slider("CO₂ dissous (hydrogénocarbonate)", 0, 10, .5, 3, "g/L", stop), on = k.toggle("Lampe allumée", true, stop);
    var demo = D.demo(k, function(){ cb.set(3); bul = []; ond = []; drive(0); }), ro = k.readouts(["Éclairement (20 cm = 100 %)", "Bulles par minute", "O₂ produit en 1 h"]), nt = D.note(k), d = 30, br = 1, sait = true, vu = [10, 100], bul = [], ond = [], acc = 0, gr = 11, ns = 0, vis = 1;
    function stop(){ demo.stop(); sait = true; vu = [10, 100]; vis = 1; }
    function R(x, C, lum){ if (!lum) return 0; var I = Math.pow(20 / x, 2), z = 0.15 + C; return 40 * (I / (I + 1)) * (z / (z + 1)); }
    /* ---- démo ---- */
    function drive(t){ var u = D.ease(D.u(t, 9.6, 11.6)); on.set(t < 3.9 || t >= 9.0); br = t < 9 ? 1 - D.u(t, 3.9, 4.2) : D.u(t, 9.0, 9.3); d = D.lerp(30, 10, u); ds.set(Math.round(d / 5) * 5); sait = t >= 5.6 && t < 9 || t >= 12; vu = t >= 16.6 ? [10, D.lerp(30, 100, D.ease(D.u(t, 16.6, 18.4)))] : t >= 9.6 ? [d, 30] : null; vis = 1; }
    var TI = [[0, "D'où viennent ces bulles ?", ""], [3.4, "On éteint la lampe", ""], [5.6, [["Dans le noir : "], ["aucune bulle", D.RED]], "sans lumière, la plante n'en fabrique plus"], [9, [["On rallume, et on "], ["approche la lampe", JA]], ""], [12, [["Tout près : "], [D.fx(R(10, 3, 1), 0) + " bulles par minute", VE]], ["à 30 cm, il y en avait " + D.fx(R(30, 3, 1), 0) + " par minute"]], [16.6, [["La plante fabrique du "], ["dioxygène", VE]], ["avec la lumière, l'eau et le CO₂ : c'est la photosynthèse", "grâce à la lumière : c'est la photosynthèse"]]];
    /* ---- gestes : glisser la lampe ou le point, toucher la lampe ---- */
    c.cv.style.touchAction = "pan-y"; c.pointer(function(type, q){ var p = V.pt(q), A = G.A; if (!A) return; var hl = Math.abs(p.x - G.lx) < 36 && p.y > 196 && p.y < 436, hg = p.x > A.L - 14 && p.x < A.R + 14 && p.y > A.T - 16 && p.y < A.B + 20;
      if (type === "move"){ c.cv.style.cursor = hl || hg ? "ew-resize" : "default"; return; } if (type === "down"){ drag = hl ? "l" : hg ? "g" : null; mv = 0; G.dx = p.x - G.lx; G.px = p.x; if (drag) stop(); }
      if (drag && (type === "drag" || type === "down" && drag === "g")){ mv = Math.max(mv, Math.abs(p.x - G.px)); if (drag === "g" || mv > 4) ds.set(D.clamp(Math.round((drag === "g" ? A.ix(p.x) : G.inv(p.x - G.dx)) / 5) * 5, 10, 100)); } if (type === "up"){ if (drag === "l" && mv <= 4) on.set(!on.value); drag = null; } });
    /* ---- dessin ---- */
    function feuille(ctx, x, y, a, l, w, c1, c2){ ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(l * 0.25, -w, l * 0.72, -w * 0.9, l, w * 0.25); ctx.bezierCurveTo(l * 0.66, w * 0.75, l * 0.25, w * 0.8, 0, 0); ctx.fillStyle = c1; ctx.fill(); ctx.strokeStyle = c2; ctx.lineWidth = 0.9; ctx.beginPath(); ctx.moveTo(l * 0.08, 0); ctx.quadraticCurveTo(l * 0.5, -w * 0.18, l * 0.92, w * 0.16); ctx.stroke(); ctx.restore(); }
    function brin(ctx, x0, y0, h, pen, ph, k0){ var N = Math.round(h / 12.5), i, f = function(u){ return [x0 + pen * u * u + 5 * Math.sin(T0 * 0.8 + ph + u * 2.2) * u, y0 - h * u]; }, P = [], fo = ["#1f6b36", "#2a8543", "#3f9f52", "#62bb62"]; for (i = 0; i <= 20; i++) P.push(f(i / 20)); D.line(ctx, P, "#2e7a3c", 6); D.line(ctx, P.map(function(p){ return [p[0] - 1, p[1]]; }), "#7cc46e", 2.2);
      [0, 1].forEach(function(av){ for (i = 1; i <= N; i++){ var u = i / (N + 0.7), q = f(u), l = k0 * (25 - 7 * u), w = 4.3 * k0, s = Math.sin(i * 2.1 + ph) * 0.12 + 0.03 * Math.sin(T0 * 1.6 + i); if (!av){ feuille(ctx, q[0], q[1], -0.62 + s, l * 0.86, w, fo[0], "#3f8f4e"); feuille(ctx, q[0], q[1], Math.PI + 0.62 + s, l * 0.86, -w, fo[0], "#3f8f4e"); } else { feuille(ctx, q[0], q[1], -0.12 + s, l, w, i % 2 ? fo[2] : fo[1], "#9bd68a"); feuille(ctx, q[0], q[1], Math.PI + 0.12 + s, l, -w, i % 2 ? fo[1] : fo[2], "#9bd68a"); feuille(ctx, q[0], q[1], (i % 2 ? 1.0 : 2.05) + s, l * 0.56, w * 0.95, fo[3], "#b5e5a0"); } } }); return f(1); }
    function render(){ var ctx = c.ctx, W = V.begin(), dk = D.dk(ctx), mob = W < 420, dem = demo.on, t = demo.t, i; if (!dem) d = D.lerp(d, ds.value, 0.25), br = D.lerp(br, on.value ? 1 : 0, 0.2); if (!dem && Math.abs(d - ds.value) < 0.05) d = ds.value; var lum = on.value, C = cb.value, r = R(dem ? d : ds.value, C, lum), rs = D.fx(r, 0), I = Math.pow(20 / (dem ? d : ds.value), 2), ti = D.titre(t, TI); ctx.save(); ctx.globalAlpha *= vis;
      if (dem) D.head(ctx, W, ti[1], ti[2], null, D.u(t, ti[0], ti[0] + 0.3)); else D.head(ctx, W, !lum ? [["Dans le noir : "], ["aucune bulle", D.RED]] : [["À " + ds.value + " cm : "], [rs + (rs === "1" || rs === "0" ? " bulle" : " bulles") + " par minute", VE]], !lum ? "sans lumière, pas de photosynthèse" : C < 0.5 ? ["presque pas de CO₂ : la plante manque de matière première", "presque pas de CO₂ dissous : elle en manque"] : I >= 2.9 ? "la lumière ne limite presque plus" : C < 2 ? "rapproche la lampe, ou ajoute du CO₂" : "rapproche la lampe : la plante reçoit plus de lumière");
      /* ---- scène ---- */
      var X0 = 10, Y0 = 92, LW = W - 20, LH = 356, BW = Math.min(mob ? 186 : 250, W * 0.56), bx = W - 26 - BW / 2, xg = bx - BW / 2, xd = bx + BW / 2, yb = 414, yt = 128, ye = 168, sol = 414, lmax = xg - (mob ? 24 : 30), lmin = 40; D.card(ctx, X0, Y0, LW, LH);
      var pos = function(z){ return D.lerp(lmax, lmin, Math.pow((z - 10) / 90, 0.62)); }; G.inv = function(x){ return 10 + 90 * Math.pow(D.clamp((lmax - x) / (lmax - lmin), 0, 1), 1 / 0.62); }; var lx = G.lx = pos(d), ly = 250, f = br * D.clamp(0.30 + 0.24 * Math.log(1 + 6 * I), 0.30, 1);
      D.raw(ctx, function(){ ctx.save(); D.rr(ctx, X0, Y0, LW, LH, 12); ctx.clip(); ctx.fillStyle = dk ? D.lin(ctx, 0, Y0, 0, sol, [[0, "#16263f"], [1, "#1d3352"]]) : D.lin(ctx, 0, Y0, 0, sol, [[0, "#fbfcfe"], [1, "#e9eff6"]]); ctx.fillRect(X0, Y0, LW, LH); ctx.fillStyle = dk ? D.lin(ctx, 0, sol - 12, 0, Y0 + LH, [[0, "#33476a"], [1, "#22324e"]]) : D.lin(ctx, 0, sol - 12, 0, Y0 + LH, [[0, "#dfe6ee"], [1, "#c6d1de"]]); ctx.fillRect(X0, sol - 12, LW, LH);
        /* ombres */
        ctx.save(); ctx.filter = "blur(6px)"; ctx.fillStyle = "rgba(20,40,70,.30)"; ctx.beginPath(); ctx.ellipse(bx + 14, yb + 2, BW * 0.52, 11, 0, 0, 6.2832); ctx.fill(); ctx.beginPath(); ctx.ellipse(lx - 4, sol + 2, 30, 7, 0, 0, 6.2832); ctx.fill(); ctx.restore();
        /* faisceau */
        if (br > 0.02){ var a0 = 0.62 * f, hx = lx + 21; ctx.beginPath(); ctx.moveTo(hx, ly - 24); ctx.lineTo(xd - 4, ly - 24 - (xd - hx) * 0.20); ctx.lineTo(xd - 4, ly + 24 + (xd - hx) * 0.34); ctx.lineTo(hx, ly + 24); ctx.closePath(); ctx.save(); ctx.clip(); ctx.fillStyle = D.lin(ctx, hx, 0, xd, 0, [[0, "rgba(255,214,84," + (0.85 * br).toFixed(3) + ")"], [0.45, "rgba(255,222,110," + a0.toFixed(3) + ")"], [1, "rgba(255,230,140," + (a0 * 0.35).toFixed(3) + ")"]]); ctx.fillRect(hx, Y0, xd - hx, LH); ctx.restore(); ctx.fillStyle = D.rad(ctx, hx, ly, 4, 66, [[0, "rgba(255,232,140," + (0.8 * br).toFixed(3) + ")"], [1, "rgba(255,232,140,0)"]]); ctx.fillRect(hx - 66, ly - 66, 132, 132); }
        /* lampe */
        ctx.fillStyle = D.lin(ctx, lx - 24, 0, lx + 24, 0, [[0, "#8ea0b6"], [0.35, "#dfe7f0"], [1, "#73859d"]]); D.rr(ctx, lx - 25, sol - 9, 50, 11, 5); ctx.fill(); ctx.fillStyle = D.lin(ctx, lx - 4, 0, lx + 4, 0, [[0, "#7e90a8"], [0.4, "#e6edf5"], [1, "#7e90a8"]]); ctx.fillRect(lx - 4, ly + 10, 8, sol - ly - 18); ctx.beginPath(); ctx.arc(lx - 3, ly, 9, 0, 6.2832); ctx.fillStyle = "#4b5d76"; ctx.fill();
        ctx.beginPath(); ctx.moveTo(lx - 22, ly - 10); ctx.quadraticCurveTo(lx - 6, ly - 15, lx + 19, ly - 30); ctx.lineTo(lx + 19, ly + 30); ctx.quadraticCurveTo(lx - 6, ly + 15, lx - 22, ly + 10); ctx.quadraticCurveTo(lx - 27, ly, lx - 22, ly - 10); ctx.closePath(); ctx.fillStyle = D.lin(ctx, 0, ly - 30, 0, ly + 30, [[0, "#5d86b6"], [0.35, "#2f6098"], [1, "#173a66"]]); ctx.fill(); ctx.beginPath(); ctx.ellipse(lx + 19, ly, 6, 30, 0, 0, 6.2832); ctx.fillStyle = D.mix("#9aa8ba", "#fff3b0", br); ctx.fill(); ctx.strokeStyle = "#173a66"; ctx.lineWidth = 1.6; ctx.stroke();
        /* eau */
        ctx.save(); D.rr(ctx, xg + 5, ye, BW - 10, yb - ye - 6, 15); ctx.clip(); ctx.fillStyle = D.lin(ctx, 0, ye, 0, yb, dk ? [[0, "rgba(70,140,195,.55)"], [1, "rgba(40,95,150,.72)"]] : [[0, "rgba(176,221,244,.80)"], [1, "rgba(112,180,222,.85)"]]); ctx.fillRect(xg, ye, BW, yb - ye); if (br > 0.02){ ctx.fillStyle = D.rad(ctx, xg + 4, ly + 20, 8, BW * 1.05, [[0, "rgba(255,240,150," + (0.85 * f).toFixed(3) + ")"], [0.5, "rgba(255,240,150," + (0.34 * f).toFixed(3) + ")"], [1, "rgba(255,240,150,0)"]]); ctx.fillRect(xg, ye, BW, yb - ye); }
        /* CO₂ dissous */
        var nc = Math.round(3 + C * 4.2); for (i = 0; i < (C ? nc : 1); i++){ var h1 = (i * 0.61803 + 0.13) % 1, h2 = (i * 0.41421 + 0.37) % 1, px = xg + 16 + (BW - 32) * h1 + 7 * Math.sin(T0 * 0.5 + i * 1.7), py = ye + 16 + (yb - ye - 40) * h2 + 6 * Math.cos(T0 * 0.43 + i * 2.3); D.disc(ctx, px, py, 3.4, "#e07a22"); D.disc(ctx, px - 1, py - 1, 1.1, "rgba(255,255,255,.7)"); }
        /* gravier et élodée */
        for (i = 0; i < 34; i++){ var gx = xg + 8 + (BW - 16) * ((i * 0.618 + 0.3) % 1), gy = yb - 10 - 7 * ((i * 0.414) % 1); ctx.beginPath(); ctx.ellipse(gx, gy, 6.5, 4.4, i, 0, 6.2832); ctx.fillStyle = ["#a9a093", "#c3bbae", "#8f887d", "#d3ccbf"][i % 4]; ctx.fill(); }
        var kb = mob ? 0.86 : 1.05; G.src = [brin(ctx, bx - BW * 0.22, yb - 14, mob ? 128 : 136, -12, 0.3, kb), brin(ctx, bx + BW * 0.23, yb - 14, mob ? 140 : 148, 12, 2.2, kb), brin(ctx, bx + 2, yb - 12, mob ? 164 : 170, 2, 4.1, kb * 1.08)];
        /* bulles */
        bul.forEach(function(b){ var s = G.src[b.s], y = s[1] - 4 + (ye - s[1] + 4) * b.u, x = s[0] + b.x * Math.min(1, b.u * 3) + 3.2 * Math.sin(b.u * 13 + b.p), q = b.r * (0.72 + 0.38 * b.u) * Math.min(1, b.u * 9 + 0.35); ctx.beginPath(); ctx.arc(x, y, q, 0, 6.2832); ctx.fillStyle = D.rad(ctx, x - q * 0.3, y - q * 0.35, q * 0.1, q, [[0, "rgba(255,255,255,.95)"], [0.55, "rgba(236,248,255,.62)"], [1, "rgba(150,205,236,.75)"]]); ctx.fill(); ctx.strokeStyle = dk ? "#d8eeff" : "#2c7cb0"; ctx.lineWidth = 1.4; ctx.stroke(); ctx.beginPath(); ctx.arc(x - q * 0.34, y - q * 0.36, q * 0.24, 0, 6.2832); ctx.fillStyle = "#ffffff"; ctx.fill(); });
        if (br < 0.99){ ctx.fillStyle = "rgba(10,24,56," + (0.42 * (1 - br)).toFixed(3) + ")"; ctx.fillRect(xg, ye, BW, yb - ye); } ctx.restore();
        /* surface, ondes, verre */
        ctx.beginPath(); ctx.ellipse(bx, ye, BW / 2 - 5, 8, 0, 0, 6.2832); ctx.fillStyle = dk ? "rgba(140,200,240,.45)" : "rgba(214,239,251,.92)"; ctx.fill(); ctx.strokeStyle = dk ? "#9fcdf0" : "#7fb6d8"; ctx.lineWidth = 1.3; ctx.stroke(); ond.forEach(function(o){ ctx.beginPath(); ctx.ellipse(o.x, ye, 4 + 22 * o.t, 1.4 + 5 * o.t, 0, 0, 6.2832); ctx.strokeStyle = "rgba(44,124,176," + (0.8 * (1 - o.t)).toFixed(3) + ")"; ctx.lineWidth = 1.5; ctx.stroke(); });
        var gl = dk ? "rgba(190,215,245,.85)" : "rgba(88,120,155,.85)"; ctx.strokeStyle = gl; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(xg - 5, yt); ctx.quadraticCurveTo(xg + 2, yt + 3, xg + 2, yt + 14); ctx.lineTo(xg + 2, yb - 18); ctx.quadraticCurveTo(xg + 2, yb, xg + 20, yb); ctx.lineTo(xd - 20, yb); ctx.quadraticCurveTo(xd - 2, yb, xd - 2, yb - 18); ctx.lineTo(xd - 2, yt + 14); ctx.quadraticCurveTo(xd - 2, yt + 3, xd + 5, yt); ctx.stroke(); ctx.lineWidth = 1.8; ctx.beginPath(); ctx.ellipse(bx, yt, BW / 2 + 5, 7, 0, 0, 6.2832); ctx.stroke();
        ctx.fillStyle = "rgba(255,255,255," + (dk ? 0.20 : 0.55) + ")"; D.rr(ctx, xg + 12, yt + 26, 6, 226, 3); ctx.fill(); D.rr(ctx, xg + 22, yt + 26, 2.5, 190, 1); ctx.fill(); D.rr(ctx, xd - 14, yt + 40, 3, 200, 1.5); ctx.fill();
        if (br < 0.99){ ctx.fillStyle = "rgba(10,24,56," + (0.34 * (1 - br)).toFixed(3) + ")"; ctx.fillRect(X0, Y0, LW, LH); } ctx.restore(); });
      /* compteur, distance, légende */
      var blanc = !dk && br < 0.5, ct = blanc ? "#ffffff" : VE; D.raw(ctx, function(){ D.T(ctx, "bulles par minute", 24, 112, {s:14.5, w:800, c:blanc ? "#ffffff" : D.nt(ctx, VE), a:"left"}); D.T(ctx, sait ? rs : "?", 24, 142, {s:38, w:900, c:blanc ? "#ffffff" : D.nt(ctx, VE), a:"left"}); });
      var yc = 192, x1 = bx, tx = D.fx(dem ? d : ds.value, 0) + " cm", cc = blanc ? "#ffe29a" : JA; D.raw(ctx, function(){ var q = blanc ? "#ffe29a" : D.nt(ctx, JA), xe = xg - 3; if (xe - lx - 19 > 14) D.line(ctx, [[lx + 19, yc - 4], [lx + 19, yc + 12]], q, 1.4); D.T(ctx, tx, Math.min(Math.max(lx + 6, 40), xg - 38), 178, {s:17, w:900, c:q, a:mob ? "center" : "center"}); if (xe - lx - 19 > 14) D.arrow(ctx, xe, yc + 4, lx + 20, yc + 4, q, 1.8, 8); });
      if (!dem || t > 1){ if (!dem) D.appel(ctx, lx, sol - 3, 9, "#1a5fa8", T0); } D.dot(ctx, lx, sol - 3, D.BLUE, 7);
      D.raw(ctx, function(){ var q = blanc || dk ? "#e6eef8" : "#3d4c61"; D.disc(ctx, 28, 434, 4.4, "#e07a22"); D.T(ctx, "CO₂ dissous", 38, 435, {s:13.5, w:700, c:q, a:"left"}); ctx.beginPath(); ctx.arc(mob ? 136 : 146, 434, 5, 0, 6.2832); ctx.fillStyle = "#eef8ff"; ctx.fill(); ctx.strokeStyle = "#2c7cb0"; ctx.lineWidth = 1.4; ctx.stroke(); D.T(ctx, "bulle", mob ? 146 : 156, 435, {s:13.5, w:700, c:q, a:"left"}); D.T(ctx, mob ? "film × 20" : "film accéléré 20 fois", W - 24, 435, {s:13.5, w:700, c:q, a:"right"}); });
      /* ---- courbe ---- */
      D.card(ctx, 10, 456, W - 20, 134); var A = G.A = D.plot(ctx, {L:48, R:W - 30, T:484, B:556, x0:10, x1:100, y0:0, y1:33, xt:[[10, null], [25, null], [50, null], [75, null], [100, null]], yt:[[0, null], [10, null], [20, null], [30, null]]}); [10, 25, 50, 75, 100].forEach(function(z){ D.T(ctx, String(z), A.X(z), A.B + 12, {s:13.5, w:600, c:D.MUT}); }); [0, 15, 30].forEach(function(z){ D.T(ctx, String(z), A.L - 9, A.Y(z), {s:13.5, w:600, c:D.MUT, a:"right"}); });
      D.T(ctx, "bulles par minute", 24, 471, {s:13.5, w:800, c:VE, a:"left"}); D.T(ctx, "distance de la lampe (cm)", W - 24, 581, {s:13.5, w:700, c:D.MUT, a:"right"});
      if (vu){ var K = []; for (i = 0; i <= 90; i++){ var z = vu[0] + (vu[1] - vu[0]) * i / 90; K.push([A.X(z), A.Y(R(z, C, 1))]); } if (vu[1] - vu[0] > 0.5) D.line(ctx, K, lum ? VE : D.MUT, lum ? 3.2 : 2, lum ? null : [5, 4]); } var qx = A.X(dem ? d : ds.value), qy = A.Y(dem && br > 0 && br < 1 ? r * br : r); D.line(ctx, [[qx, A.B], [qx, qy]], JA, 1.6, [4, 4]); if (!dem) D.appel(ctx, qx, qy, 9, "#0f7a5c", T0); D.dot(ctx, qx, qy, lum ? VE : D.RED, 7); if (sait && lum) D.T(ctx, rs, qx > A.R - 24 ? qx - 13 : qx + 14, Math.max(qy - 8, 489), {s:16, w:900, c:VE, a:qx > A.R - 24 ? "right" : "left", halo:true});
      ctx.restore(); V.end();
      ro.set(0, lum ? (I * 100 % 1 ? "≈ " : "") + D.fx(I * 100, 0) + " %" : "0 %"); ro.set(1, sait ? (r ? "≈ " : "") + rs + " / min" : "?"); ro.set(2, sait ? (r ? "≈ " + D.fx(r * 0.18, 1) : "0") + " mL" : "?");
      nt(dem && !sait ? (t < 3.4 ? "Cette plante verte, l'élodée, vit sous l'eau. À la lumière, des bulles sortent de ses tiges. Film accéléré 20 fois." : "On ne change qu'une chose à la fois : la lumière.") : !lum ? "Lampe éteinte : plus de photosynthèse, donc plus de bulles (la plante respire seulement)." : C < 0.5 ? "Presque pas de CO₂ dissous : la plante manque de matière première, la production est très faible." : I >= 2.9 ? "Près de la lampe, la courbe s'aplatit : la lumière ne limite presque plus, un autre facteur prend le relais (le CO₂, ou la plante elle-même)." : "Rapproche la lampe ou ajoute du CO₂ : le nombre de bulles augmente. À 2 fois plus loin, la plante reçoit 4 fois moins de lumière.", lum ? "ok" : ""); }
    k.draw(render);
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } var r = R(demo.on ? d : ds.value, cb.value, on.value); acc += r / 3 * dt; function al(){ gr = (gr * 16807) % 2147483647; return gr / 2147483647; } while (acc >= 1){ acc -= 1; ns = (ns + 1) % 4; bul.push({s:[2, 0, 1, 2][ns], u:0, x:(al() - 0.5) * 22, p:al() * 6, r:5.4 + 2.8 * al(), v:0.30 + 0.09 * al()}); }
      bul.forEach(function(b){ b.u += b.v * dt * (0.55 + b.u); if (b.u >= 1 && G.src){ ond.push({x:G.src[b.s][0] + b.x, t:0}); } }); bul = bul.filter(function(b){ return b.u < 1; }); ond.forEach(function(o){ o.t += dt * 1.6; }); ond = ond.filter(function(o){ return o.t < 1; }); render(); }).play(); drive(0);
  }
});
})();
/* </v8 b3-c08-plante-aquatique> */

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
/* <v8 b3-c08-test-iode> */
(function(){
var D = SFA.LX8;
/* refonte vague 8 (31/12/2026) : une seule grande feuille panachée passe d'étape en étape (cache et lumière, eau bouillante, alcool au bain-marie sans flamme, eau iodée) */
var TF = 26, DEB = [0, 4.2, 6.6, 9.4], FIN = [4.15, 6.5, 9.3, 12], RES = 11.3, H0 = 4;
/* contour d'une feuille (longueur 1, axe horizontal) ; f : largeur relative, bords légèrement irréguliers */
function contour(f, a, b, br){ var P = [], i, n = 44, h = function(u){ return 0.27 * Math.pow(Math.sin(Math.PI * Math.pow(u, 0.72)), 0.86); }; function v(u, s){ return f * h(u) * (1 + br * (0.55 * Math.sin(u * 23 + s * 2) + 0.45 * Math.sin(u * 41 + s))); }
  for (i = 0; i <= n; i++){ var u = i / n; P.push([a + (b - a) * u - 0.5, -v(u, 1)]); } for (i = n; i >= 0; i--){ var w = i / n; P.push([a + (b - a) * w - 0.5, v(w, 4)]); } return P; }
var BORD = contour(1, 0, 1, 0.035), COEUR = contour(0.76, 0.055, 0.9, 0.13);
SFA.sim({
  id: "b3-c08-test-iode", ch: "c08", tag: "Expérience virtuelle",
  titre: "Test à l'iode : où la feuille a-t-elle fabriqué de l'amidon ?",
  resume: "Une feuille panachée, un cache d'aluminium, quatre étapes : seule la partie verte et éclairée devient bleu-noir.",
  but: "Glisse le cache d'aluminium sur la feuille, choisis la lumière, la durée et le CO₂ : l'expérience se refait et l'eau iodée montre où il y a de l'amidon. Clique une étape en bas pour la revoir.",
  aRetenir: "Une partie du glucose fabriqué par la photosynthèse est stockée sous forme d'amidon, que l'eau iodée colore en bleu-noir. L'amidon n'apparaît que dans les parties vertes et éclairées, en présence de CO₂ : lumière, chlorophylle et CO₂ sont nécessaires. Étapes : eau bouillante, alcool chaud au bain-marie pour enlever la chlorophylle, rinçage, eau iodée.",
  piege: "Si la plante n'a pas été mise à l'obscurité avant, elle contient déjà de l'amidon : même la partie cachée bleuit et on ne peut plus conclure. Le brun-jaune est la couleur de l'eau iodée elle-même : il veut dire « pas d'amidon ». L'alcool est très inflammable : on le chauffe au bain-marie, sur une plaque électrique, jamais avec une flamme. (Quantités d'amidon qualitatives.)",
  build: function(k, S){
    var c = k.canvas(620, {studio: true}), V = D.view(c, 620), tick = D.clock(), G = {et: []}, st = {tau: 0, fin: FIN[0], v: 1, T: 0, m: 0.5, drag: false, aff: null};
    var pr = k.toggle("Plante mise à l'obscurité 48 h avant (plus d'amidon au départ)", true, refaire), lu = k.seg("Pendant l'expérience", [["l", "Lumière"], ["n", "Obscurité"]], "l", refaire), h = k.slider("Durée", 0, 8, 1, H0, "h", refaire);
    var al = k.toggle("Cache d'aluminium sur la feuille", true, refaire), cb = k.toggle("Air avec CO₂ (sinon : la potasse l'absorbe)", true, refaire), pa = k.toggle("Feuille panachée (bord blanc, sans chlorophylle)", true, refaire);
    k.button("Étape suivante", function(){ var e = etape(st.tau); stop(); aller((e + 1) % 4); }, true); var demo = D.demo(k, start);
    var ro = k.readouts(["Partie verte, hors du cache", "Partie verte, sous le cache", "Bord blanc"]), nt = D.note(k);
    function etape(t){ return t < DEB[1] ? 0 : t < DEB[2] ? 1 : t < DEB[3] ? 2 : 3; }
    function stop(){ if (demo.on){ st.tau = Math.min(12, demo.t); st.fin = FIN[etape(st.tau)]; st.v = 1; } demo.stop(); }
    function aller(i){ st.tau = DEB[i]; st.fin = FIN[i]; st.v = 1; }
    function refaire(){ stop(); st.tau = 1.6; st.fin = 12; st.v = 1.7; }   /* un réglage changé : l'expérience se rejoue en accéléré, jusqu'au résultat */
    function start(){ st.m = 0.5; st.drag = false; pr.set(true); lu.set("l"); h.set(H0); al.set(true); cb.set(true); pa.set(true); st.tau = 0; }
    /* quantité d'amidon (0 à 1), qualitative */
    function dose(){ var s0 = pr.value ? 0 : 0.55, reste = s0 * (1 - h.value / 48), ph = lu.value === "l" && cb.value; return {v: ph ? Math.min(1, s0 + 0.2 * h.value) : reste, m: reste, b: 0}; }
    function nom(s){ return s > 0.66 ? "bleu-noir" : s > 0.15 ? "bleu-violet" : "brun-jaune"; }
    function teinte(s){ return D.mix("#c9963f", "#17133f", D.clamp(s * 1.15, 0, 1)); }
    function zones(){ var d = dose(), L = [["v", lu.value === "n" ? "verte, à l'obscurité" : !cb.value ? "verte, sans CO₂" : "verte et éclairée", d.v]]; if (al.value) L.push(["m", "sous le cache", d.m]); if (pa.value) L.push(["b", "bord blanc", d.b]); return L; }
    function titre(t){ return D.titre(t, [[0, "Où se forme l'amidon ?", ["la feuille panachée : bord blanc, centre vert", "bord blanc, centre vert"]],
        [1.6, "Un cache, puis 4 h de lumière", ["l'aluminium arrête la lumière au milieu", "l'aluminium arrête la lumière"]],
        [4.2, "Eau bouillante : 1 min", ["les cellules meurent, la feuille s'assouplit", "la feuille s'assouplit"]],
        [6.6, "Alcool chaud, sans flamme", ["au bain-marie : la chlorophylle quitte la feuille", "la chlorophylle quitte la feuille"]],
        [9.4, "Eau iodée sur la feuille", ["la feuille décolorée est rincée, puis testée", "la feuille est rincée, puis testée"]],
        [RES, [["1 zone sur 3 devient bleu-noir", D.BLUE]], ["verte et éclairée : elle contient de l'amidon", "verte et éclairée : de l'amidon"]],
        [15, [["Sous le cache : pas d'amidon", D.OTX]], ["partie verte, mais sans lumière"]],
        [18.4, [["Bord blanc : pas d'amidon", D.OTX]], ["partie éclairée, mais sans chlorophylle"]],
        [21.8, "Il faut lumière et chlorophylle", ["et du CO₂ : enlève-le pour voir", "et du CO₂ : enlève-le pour voir"]]]); }
    /* ---- gestes ---- */
    c.pointer(function(type, q){ var p = V.pt(q), e = etape(demo.on ? demo.t : st.tau), i = -1, sc; G.et.forEach(function(R, j){ if (D.inBox(R, p)) i = j; }); sc = G.cache && e === 0 && al.value && D.inBox(G.cache, p, 12);
      if (type === "move"){ c.cv.style.cursor = i >= 0 ? "pointer" : sc ? "ew-resize" : "default"; return; }
      if (type === "down"){ if (i >= 0){ stop(); aller(i); } else if (sc){ stop(); st.drag = true; st.tau = 2.6; st.fin = 2.6; st.off = p.x - G.cache.x; } }
      if (type === "drag" && st.drag) st.m = D.clamp((p.x - st.off - G.x0) / G.L, 0.24, 0.74);
      if (type === "up" && st.drag){ st.drag = false; st.fin = 12; st.v = 1.8; } k.redraw(); });
    /* ---- objets ---- */
    function trace(ctx, P, x, y, L){ ctx.beginPath(); P.forEach(function(q, i){ if (i) ctx.lineTo(x + q[0] * L, y + q[1] * L); else ctx.moveTo(x + q[0] * L, y + q[1] * L); }); ctx.closePath(); }
    /* o : chl (chlorophylle restante), g (gouttes [x, y, rayon]), dv (virage au bleu), m, l (cache), om (ombre) */
    function feuille(ctx, x, y, L, o){ var d = dose(), i, bw = 0.17 * L, mx = x + (st.m - 0.5) * L;
      function dedans(cb0, cv, cm){ trace(ctx, BORD, x, y, L); ctx.fillStyle = pa.value ? cb0 : cv; ctx.fill(); ctx.save(); trace(ctx, BORD, x, y, L); ctx.clip(); if (pa.value) trace(ctx, COEUR, x, y, L); ctx.clip(); ctx.fillStyle = cv; ctx.fillRect(x - L / 2, y - L / 2, L, L); if (cm && al.value){ var g = ctx.createLinearGradient(mx - bw / 2 - 4, 0, mx + bw / 2 + 4, 0); g.addColorStop(0, D.rgba(cm, 0)); g.addColorStop(8 / (bw + 8), cm); g.addColorStop(1 - 8 / (bw + 8), cm); g.addColorStop(1, D.rgba(cm, 0)); ctx.fillStyle = g; ctx.fillRect(mx - bw / 2 - 4, y - L / 2, bw + 8, L); } ctx.restore(); }
      D.raw(ctx, function(){ ctx.save(); ctx.lineJoin = "round"; ctx.lineCap = "round"; var vert = D.mix("#efe3bd", "#3f9a4e", o.chl), pet = D.mix("#e3d6a8", "#6f9a4a", o.chl);
        ctx.strokeStyle = pet; ctx.lineWidth = L * 0.022; ctx.beginPath(); ctx.moveTo(x - L * 0.49, y); ctx.quadraticCurveTo(x - L * 0.55, y + L * 0.01, x - L * 0.6, y + L * 0.045); ctx.stroke();
        if (o.om){ ctx.save(); ctx.shadowColor = "rgba(15,27,45,.32)"; ctx.shadowBlur = 12; ctx.shadowOffsetY = 6; trace(ctx, BORD, x, y, L); ctx.fillStyle = "#e8e2c6"; ctx.fill(); ctx.restore(); }
        dedans(D.mix("#f3ecd2", "#f6f3dd", o.chl), vert, null);
        if (o.g && o.g.length){ ctx.save(); ctx.beginPath(); o.g.forEach(function(g){ ctx.moveTo(g[0] + g[2], g[1]); ctx.arc(g[0], g[1], g[2], 0, 6.2832); }); ctx.clip(); dedans(teinte(d.b * o.dv), teinte(d.v * o.dv), teinte(d.m * o.dv)); ctx.restore(); }
        /* volume et nervures */
        ctx.save(); trace(ctx, BORD, x, y, L); ctx.clip(); ctx.fillStyle = D.lin(ctx, 0, y - L * 0.27, 0, y + L * 0.27, [[0, "rgba(255,255,255,.26)"], [0.47, "rgba(255,255,255,.04)"], [0.5, "rgba(10,25,15,.13)"], [0.62, "rgba(10,25,15,.02)"], [1, "rgba(10,25,15,.18)"]]); ctx.fillRect(x - L / 2, y - L / 2, L, L);
        for (i = 0; i < 8; i++){ var u = 0.07 + i * 0.105, xa = x + (u - 0.5) * L, r = L * (0.29 - 0.017 * i); [-1, 1].forEach(function(s){ ctx.strokeStyle = "rgba(255,255,255,.34)"; ctx.lineWidth = L * 0.0052; ctx.beginPath(); ctx.moveTo(xa, y); ctx.quadraticCurveTo(xa + r * 0.34, y + s * r * 0.42, xa + r * 0.72, y + s * r * 0.78); ctx.stroke(); ctx.strokeStyle = "rgba(20,40,20,.12)"; ctx.beginPath(); ctx.moveTo(xa + 1.4, y + 1); ctx.quadraticCurveTo(xa + r * 0.34 + 1.4, y + s * r * 0.42 + 1, xa + r * 0.72 + 1.4, y + s * r * 0.78 + 1); ctx.stroke(); }); }
        ctx.strokeStyle = "rgba(255,255,255,.5)"; ctx.lineWidth = L * 0.011; ctx.beginPath(); ctx.moveTo(x - L * 0.49, y); ctx.lineTo(x + L * 0.46, y); ctx.stroke(); ctx.restore();
        trace(ctx, BORD, x, y, L); ctx.strokeStyle = D.mix("#b8a877", "#8fa878", o.chl); ctx.lineWidth = 1.3; ctx.stroke(); ctx.restore(); }); }
    function cache(ctx, x, y, L, al2){ var bw = 0.17 * L, mx = x + (st.m - 0.5) * L, hh = L * 0.31, i; D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha *= al2; ctx.shadowColor = "rgba(15,27,45,.35)"; ctx.shadowBlur = 9; ctx.shadowOffsetY = 4; ctx.beginPath(); ctx.moveTo(mx - bw / 2, y - hh); for (i = 1; i <= 6; i++) ctx.lineTo(mx - bw / 2 + bw * i / 6, y - hh + (i % 2 ? 2.5 : 0)); for (i = 6; i >= 0; i--) ctx.lineTo(mx - bw / 2 + bw * i / 6, y + hh + (i % 2 ? 2.5 : 0)); ctx.closePath();
        ctx.fillStyle = D.lin(ctx, mx - bw / 2, y - hh, mx + bw / 2, y + hh, [[0, "#cfd6df"], [0.22, "#f4f7fa"], [0.4, "#b3bdc9"], [0.58, "#e9eef4"], [0.8, "#a6b1bf"], [1, "#d5dce5"]]); ctx.fill(); ctx.shadowColor = "transparent"; ctx.strokeStyle = "rgba(90,104,124,.55)"; ctx.lineWidth = 1; ctx.stroke();
        ctx.strokeStyle = "rgba(255,255,255,.7)"; ctx.beginPath(); for (i = 0; i < 6; i++){ var yy = y - hh + 12 + i * (2 * hh - 24) / 5; ctx.moveTo(mx - bw * 0.42, yy); ctx.lineTo(mx + bw * (0.1 + 0.06 * (i % 3)), yy + 6 - 3 * (i % 2)); } ctx.stroke(); ctx.restore(); }); return [mx - bw / 2, y - hh, mx + bw / 2, y + hh]; }
    function lampe(ctx, x, y, tx, ty, lg, on){ var a = Math.atan2(ty - y, tx - x), nx = -Math.sin(a), ny = Math.cos(a), dk = D.dk(ctx), d = Math.hypot(tx - x, ty - y); D.raw(ctx, function(){ ctx.save();
        if (on){ ctx.beginPath(); ctx.moveTo(x + nx * 18, y + ny * 18); ctx.lineTo(tx + lg * 0.56, ty - lg * 0.2); ctx.lineTo(tx + lg * 0.4, ty + lg * 0.3); ctx.lineTo(tx - lg * 0.5, ty + lg * 0.26); ctx.lineTo(x - nx * 18, y - ny * 18); ctx.closePath(); ctx.fillStyle = D.rad(ctx, x, y, 10, d + lg * 0.5, [[0, dk ? "rgba(255,220,110,.5)" : "rgba(255,206,70,.62)"], [0.55, dk ? "rgba(255,220,110,.16)" : "rgba(255,214,90,.26)"], [1, "rgba(255,220,110,0)"]]); ctx.fill(); }
        ctx.translate(x, y); ctx.rotate(a); ctx.strokeStyle = dk ? "#8494ad" : "#6b7a8f"; ctx.lineWidth = 6; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(-22, 0); ctx.lineTo(-60, 0); ctx.stroke(); D.disc(ctx, 2, 0, 11, on ? "#fff3b8" : "#b8c0cb"); ctx.fillStyle = D.lin(ctx, 0, -21, 0, 21, [[0, "#5f6f86"], [0.35, "#a9b6c8"], [1, "#42506a"]]); ctx.beginPath(); ctx.moveTo(-26, -9); ctx.lineTo(4, -21); ctx.lineTo(4, 21); ctx.lineTo(-26, 9); ctx.closePath(); ctx.fill(); ctx.restore(); }); }
    function horloge(ctx, x, y, r, hh){ var dk = D.dk(ctx), i; D.raw(ctx, function(){ D.disc(ctx, x, y, r, dk ? "#22334f" : "#ffffff"); ctx.strokeStyle = dk ? "#9fb0c8" : "#33425a"; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, r - 4, -1.5708, -1.5708 + hh / 12 * 6.2832); ctx.closePath(); ctx.fillStyle = "rgba(224,138,30,.4)"; ctx.fill(); for (i = 0; i < 12; i++) D.disc(ctx, x + Math.sin(i * 0.5236) * (r - 5), y - Math.cos(i * 0.5236) * (r - 5), i % 3 ? 0.9 : 1.7, dk ? "#9fb0c8" : "#33425a"); var b = hh / 12 * 6.2832; D.line(ctx, [[x, y], [x + Math.sin(b) * r * 0.62, y - Math.cos(b) * r * 0.62]], dk ? "#ffc46b" : "#a85a00", 3); }); }
    function co2(ctx, x, y, r, a, op){ D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha *= op; ctx.translate(x, y); ctx.rotate(a); [[-1.75, "#d8453a"], [1.75, "#d8453a"], [0, D.dk(ctx) ? "#8d99ad" : "#454e5c"]].forEach(function(q){ D.disc(ctx, q[0] * r, 0, r, D.rad(ctx, q[0] * r - r * 0.35, -r * 0.35, 0, r * 1.5, [[0, D.shade(q[1], 0.5)], [0.5, q[1]], [1, D.shade(q[1], -0.3)]])); }); ctx.restore(); }); }
    function plaque(ctx, x, y, w){ var dk = D.dk(ctx); D.raw(ctx, function(){ ctx.save(); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.25)"; ctx.shadowBlur = 9; ctx.shadowOffsetY = 4; } D.rr(ctx, x - w / 2, y + 7, w, 36, 7); ctx.fillStyle = D.lin(ctx, 0, y, 0, y + 44, dk ? [[0, "#42536f"], [1, "#28374f"]] : [[0, "#f4f7fa"], [1, "#c3cedb"]]); ctx.fill(); ctx.restore(); D.rr(ctx, x - w / 2 + 14, y, w - 28, 8, 3); ctx.fillStyle = D.lin(ctx, x - w / 2, 0, x + w / 2, 0, [[0, "#55606f"], [0.5, "#c4553f"], [1, "#55606f"]]); ctx.fill(); D.disc(ctx, x + w / 2 - 24, y + 25, 9, dk ? "#1b2840" : "#8a97a8"); D.line(ctx, [[x + w / 2 - 24, y + 25], [x + w / 2 - 18, y + 20]], "#ffffff", 2); D.disc(ctx, x + w / 2 - 44, y + 25, 3, "#ff5a48"); D.T(ctx, "plaque électrique", x - w / 2 + 14, y + 26, {s: 12.5, w: 800, c: dk ? "#dfe8f6" : "#33425a", a: "left"}); }); }
    function becher(ctx, x, y, w, hh, niv, col, avant){ var dk = D.dk(ctx); D.raw(ctx, function(){ ctx.save(); if (!avant){ D.rr(ctx, x - w / 2 + 2, y - niv, w - 4, niv - 2, 9); ctx.fillStyle = col; ctx.fill(); D.line(ctx, [[x - w / 2 + 3, y - niv], [x + w / 2 - 3, y - niv]], dk ? "rgba(200,225,255,.55)" : "rgba(60,110,160,.5)", 1.6); }
        else { ctx.strokeStyle = dk ? "#a9bfdd" : "#7f95ae"; ctx.lineWidth = 2.6; ctx.lineJoin = "round"; ctx.beginPath(); ctx.moveTo(x - w / 2 - 6, y - hh - 3); ctx.quadraticCurveTo(x - w / 2, y - hh, x - w / 2, y - hh + 8); ctx.lineTo(x - w / 2, y - 10); ctx.quadraticCurveTo(x - w / 2, y, x - w / 2 + 10, y); ctx.lineTo(x + w / 2 - 10, y); ctx.quadraticCurveTo(x + w / 2, y, x + w / 2, y - 10); ctx.lineTo(x + w / 2, y - hh); ctx.stroke(); D.rr(ctx, x - w / 2 + 6, y - hh + 14, 4, hh * 0.62, 2); ctx.fillStyle = dk ? "rgba(255,255,255,.2)" : "rgba(255,255,255,.75)"; ctx.fill(); } ctx.restore(); }); }
    function bulles(ctx, x, y, w, hh, n, T, r0){ D.raw(ctx, function(){ for (var i = 0; i < n; i++){ var u = (T * (0.75 + 0.3 * ((i * 0.37) % 1)) + i * 0.618) % 1, r = r0 * (0.5 + u * 0.8), bx = x + w * (((i * 0.7548) % 1) - 0.5) + Math.sin(T * 5 + i) * 2.5; ctx.strokeStyle = "rgba(255,255,255,.95)"; ctx.fillStyle = "rgba(255,255,255,.4)"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(bx, y - hh * u, r, 0, 6.2832); ctx.fill(); ctx.stroke(); } }); }
    function vapeur(ctx, x, y, w, T, op){ D.raw(ctx, function(){ ctx.save(); ctx.lineCap = "round"; ctx.lineJoin = "round"; for (var i = 0; i < 6; i++){ var u = (T * 0.34 + i * 0.29) % 1, xx = x + (i - 2.5) * w / 6, j; ctx.strokeStyle = D.dk(ctx) ? "rgba(200,215,235," + (0.32 * op * Math.sin(u * 3.14)).toFixed(3) + ")" : "rgba(120,142,170," + (0.34 * op * Math.sin(u * 3.14)).toFixed(3) + ")"; ctx.lineWidth = 3.2; ctx.beginPath(); for (j = 0; j <= 12; j++){ var yy = y - 4 - u * 26 - j * 3.4, z = xx + Math.sin(j * 0.55 + T * 2 + i) * (2 + j * 0.35); if (j) ctx.lineTo(z, yy); else ctx.moveTo(z, yy); } ctx.stroke(); } ctx.restore(); }); }
    function pipette(ctx, x, y){ D.raw(ctx, function(){ ctx.save(); ctx.translate(x, y); ctx.rotate(0.42); ctx.shadowColor = "rgba(15,27,45,.25)"; ctx.shadowBlur = 6; ctx.shadowOffsetY = 3; ctx.fillStyle = D.lin(ctx, -13, 0, 13, 0, [[0, "#d8584a"], [0.4, "#ef9184"], [1, "#a5362b"]]); D.rr(ctx, -11, -142, 22, 44, 11); ctx.fill(); ctx.shadowColor = "transparent"; ctx.beginPath(); ctx.moveTo(-7, -98); ctx.lineTo(7, -98); ctx.lineTo(7, -34); ctx.lineTo(2.2, -8); ctx.lineTo(2.2, 0); ctx.lineTo(-2.2, 0); ctx.lineTo(-2.2, -8); ctx.lineTo(-7, -34); ctx.closePath(); ctx.fillStyle = "rgba(225,236,248,.75)"; ctx.fill(); ctx.strokeStyle = "#7f95ae"; ctx.lineWidth = 1.6; ctx.stroke(); ctx.beginPath(); ctx.moveTo(-5.6, -76); ctx.lineTo(5.6, -76); ctx.lineTo(5.6, -34); ctx.lineTo(1.4, -8); ctx.lineTo(1.4, -1); ctx.lineTo(-1.4, -1); ctx.lineTo(-1.4, -8); ctx.lineTo(-5.6, -34); ctx.closePath(); ctx.fillStyle = "#a8651a"; ctx.fill(); ctx.restore(); }); }
    function flammeNon(ctx, x, y){ D.raw(ctx, function(){ ctx.fillStyle = "#e8862a"; ctx.beginPath(); ctx.moveTo(x, y - 9); ctx.bezierCurveTo(x + 9, y, x + 7, y + 8, x, y + 8); ctx.bezierCurveTo(x - 7, y + 8, x - 8, y + 1, x - 3, y - 3); ctx.closePath(); ctx.fill(); ctx.strokeStyle = "#d3342a"; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.arc(x, y, 13, 0, 6.2832); ctx.moveTo(x - 9, y - 9); ctx.lineTo(x + 9, y + 9); ctx.stroke(); }); }
    /* ---- dessin ---- */
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = on ? demo.t : st.tau, T = st.T, e = etape(t), i, res = t >= RES, Z = zones(), nb = 0, ph = lu.value === "l"; Z.forEach(function(z){ if (z[2] > 0.15) nb++; });
      var faux = !pr.value && nb > 0 && (al.value || !ph || !cb.value || h.value === 0), hv = h.value, hc = on ? hv * D.u(t, 1.6, 4) : hv * D.u(t, 1.6, 3.9);
      /* bandeau */
      if (on){ var tt = titre(t); D.head(ctx, W, tt[1], tt[2]); }
      else if (e === 0) D.head(ctx, W, (al.value ? "Cache posé, " : "Pas de cache, ") + hv + " h " + (ph ? "de lumière" : "d'obscurité"), al.value ? ["glisse le cache, l'expérience se refait", "glisse le cache sur la feuille"] : ["puis on teste la feuille à l'eau iodée"]);
      else if (e < 3 || !res){ var q0 = [0, ["Eau bouillante : 1 min", ["les cellules meurent, la feuille s'assouplit", "la feuille s'assouplit"]], ["Alcool chaud, sans flamme", ["au bain-marie : la chlorophylle quitte la feuille", "la chlorophylle quitte la feuille"]], ["Eau iodée sur la feuille", ["la feuille décolorée est rincée, puis testée", "la feuille est rincée, puis testée"]]][e]; D.head(ctx, W, q0[0], q0[1]); }
      else { var nz = Z.length, big = nb === 0 ? "Aucune zone ne bleuit" : nz === 1 ? "Toute la feuille bleuit" : nb === nz ? "Toutes les zones bleuissent" : nb + " zone" + (nb > 1 ? "s" : "") + " sur " + nz + (nb > 1 ? " bleuissent" : " bleuit");
        D.head(ctx, W, [[big, nb ? D.BLUE : D.OTX]], faux ? ["il restait de l'amidon : on ne peut pas conclure", "amidon de départ : on ne peut pas conclure"] : nb ? ["la partie verte et éclairée contient de l'amidon", "verte et éclairée : de l'amidon"] : !ph ? ["sans lumière, pas d'amidon fabriqué"] : !cb.value ? ["sans CO₂, pas d'amidon fabriqué"] : ["0 h : pas le temps de fabriquer de l'amidon"]); }
      /* scène */
      var sy = 90, sb = 484, cx = W / 2, L = Math.min(W - 84, 360), L2 = Math.min(W - 128, 268), yA = 306, yB = 338, yD = 288, yP = 428; D.card(ctx, 10, sy, W - 20, sb - sy); ctx.save(); D.rr(ctx, 11, sy + 1, W - 22, sb - sy - 2, 11); ctx.clip();
      var a0 = 1 - D.u(t, 4.2, 4.6), a1 = Math.min(D.u(t, 4.3, 4.7), 1 - D.u(t, 9.4, 9.7)), a3 = D.u(t, 9.5, 9.85), inn = D.ease(D.u(t, 6.75, 7.2)), chl = 1 - D.ease(D.u(t, 7.6, 9)), x = cx, y, LL;
      if (t < 4.55){ y = yA; LL = L; } else if (t < 4.95){ var u1 = D.ease(D.u(t, 4.55, 4.95)); y = D.lerp(yA, 168, u1); LL = D.lerp(L, L2, u1); } else if (t < 6.6){ y = D.lerp(168, yB, D.ease(D.u(t, 4.95, 5.4))); LL = L2; } else if (t < 7.2){ y = D.lerp(yB, 168, D.ease(D.u(t, 6.6, 6.95))); LL = L2; } else if (t < 9.4){ y = D.lerp(168, yB, D.ease(D.u(t, 7.2, 7.6))); LL = L2; } else { var u4 = D.u(t, 9.4, 9.65), u5 = D.ease(D.u(t, 9.62, 9.92)); y = u5 > 0 ? D.lerp(168, yD, u5) : D.lerp(yB, 168, D.ease(u4)); LL = D.lerp(L2, L, u5); }
      if (a0 > 0){ ctx.save(); ctx.globalAlpha = a0; if (!ph) D.raw(ctx, function(){ ctx.fillStyle = dk ? "rgba(2,6,14,.55)" : "rgba(28,40,66,.72)"; ctx.fillRect(10, sy, W - 20, sb - sy); }); lampe(ctx, mob ? 52 : cx - L * 0.5, 134, cx, yA, L, ph); var cH = !ph && !dk ? "#eaf0fa" : D.INK;
        horloge(ctx, W - 54, 138, 27, on || st.tau < 4 ? hc : hv); D.raw(ctx, function(){ D.T(ctx, D.fx(hc, 0) + " h", W - 92, 138, {s: 20, w: 800, c: !ph && !dk ? cH : D.nt(ctx, D.INK), a: "right"}); });
        if (cb.value){ for (i = 0; i < 6; i++){ var cu = (T * 0.22 + i / 6) % 1, x0 = W - 22, y0 = 178 + (i * 31) % 52, x1 = cx + L * (0.1 + 0.3 * ((i * 0.41) % 1)), y1 = yA - L * 0.08; co2(ctx, D.lerp(x0, x1, cu), D.lerp(y0, y1, cu * cu) + Math.sin(T * 1.4 + i) * 4, mob ? 3.6 : 4.4, T * 0.6 + i, Math.min(1, cu * 5, (1 - cu) * 4)); } }
        ctx.restore(); }
      if (a1 > 0){ ctx.save(); ctx.globalAlpha = a1; var wb = L2 + (mob ? 56 : 74), hb = 196, dy = (1 - D.ease(D.u(t, 4.3, 4.7))) * 60; ctx.translate(0, dy); plaque(ctx, cx, yP, wb + 24); vapeur(ctx, cx, yP - hb + 14, wb * 0.8, T, 1); becher(ctx, cx, yP, wb, hb, 168, dk ? "rgba(74,140,210,.34)" : "rgba(120,185,235,.42)", false); bulles(ctx, cx, yP - 6, wb - 26, 158, inn > 0 ? 9 : 20, T, 3.4);
        if (inn > 0 && t < 9.7){ ctx.translate(0, -(1 - inn) * 230); ctx.globalAlpha = a1 * inn; becher(ctx, cx, yP - 9, L2 + (mob ? 24 : 32), 172, 148, D.rgba(D.mix("#6cb54a", dk ? "#8fb8d8" : "#f2f5ee", chl), D.lerp(0.62, 0.8, 1 - chl)), false); ctx.translate(0, (1 - inn) * 230); ctx.globalAlpha = a1; } ctx.restore(); }
      if (a3 > 0){ ctx.save(); ctx.globalAlpha = a3; D.raw(ctx, function(){ var rx = Math.min(W / 2 - 18, L * 0.63), ry = L * 0.345 + 14; ctx.save(); ctx.shadowColor = "rgba(15,27,45,.3)"; ctx.shadowBlur = 16; ctx.shadowOffsetY = 7; ctx.beginPath(); ctx.ellipse(cx, yD, rx, ry, 0, 0, 6.2832); ctx.fillStyle = D.lin(ctx, 0, yD - ry, 0, yD + ry, [[0, "#ffffff"], [1, "#d3dbe5"]]); ctx.fill(); ctx.restore(); ctx.beginPath(); ctx.ellipse(cx, yD + 1, rx - 9, ry - 8, 0, 0, 6.2832); ctx.fillStyle = D.lin(ctx, 0, yD - ry, 0, yD + ry, [[0, "#e4e9f0"], [0.3, "#f3f6f9"], [1, "#ffffff"]]); ctx.fill(); ctx.strokeStyle = "rgba(90,110,140,.25)"; ctx.lineWidth = 1; ctx.stroke(); }); ctx.restore(); }
      /* feuille */
      var gt = [], gx = [0.14, 0.36, 0.58, 0.78, 0.94]; if (t > 9.95) for (i = 0; i < 5; i++){ var gr = D.u(t, 10 + i * 0.16, 10.75 + i * 0.16); if (gr > 0) gt.push([x + (gx[i] - 0.5) * LL, y + (i % 2 ? -1 : 1) * LL * 0.04, LL * 0.46 * Math.pow(gr, 0.7)]); }
      feuille(ctx, x, y, LL, {chl: chl, g: gt, dv: D.ease(D.u(t, 10.75, RES)), om: t < 4.6 || t > 9.9}); G.x0 = x - LL / 2; G.L = LL; G.cache = null;
      if (al.value && t < 4.6){ var lv = D.ease(D.u(t, 4.2, 4.55)); G.cache = cache(ctx, x, y - lv * 120, LL, 1 - lv); G.cache.x = (G.cache[0] + G.cache[2]) / 2; if (!on && !st.drag && e === 0) D.appel(ctx, G.cache.x, y, 17, D.BLUE, T); }
      if (a1 > 0){ ctx.save(); ctx.globalAlpha = a1; ctx.translate(0, dy); if (inn > 0){ ctx.save(); ctx.globalAlpha = a1 * inn; ctx.translate(0, -(1 - inn) * 230); if (y > 250) D.raw(ctx, function(){ D.rr(ctx, cx - L2 / 2 - 9, yP - 157, L2 + 18, 146, 8); ctx.fillStyle = D.rgba("#5fae3f", 0.2 * (1 - chl)); ctx.fill(); }); becher(ctx, cx, yP - 9, L2 + (mob ? 24 : 32), 172, 148, "", true); ctx.restore(); } else if (y > 250) bulles(ctx, cx, yP - 20, L2 * 0.9, 140, 9, T + 3, 3); becher(ctx, cx, yP, wb, hb, 168, "", true); ctx.restore(); }
      /* textes de la scène */
      if (a0 > 0){ ctx.save(); ctx.globalAlpha = a0; var ck = !ph && !dk ? "#eaf0fa" : null; D.raw(ctx, function(){ D.fit(ctx, [pr.value ? "avant : 48 h à l'obscurité, plus d'amidon" : "sans obscurité avant : amidon déjà présent"], cx, 424, W - 44, {s: 14, w: 800, c: pr.value ? ck || D.nt(ctx, D.INK) : ck ? "#ffb3a8" : D.nt(ctx, D.RED)}); D.fit(ctx, [cb.value ? "l'air apporte du CO₂" : "potasse : l'air n'a plus de CO₂"], cx, 445, W - 44, {s: 14, w: 800, c: cb.value ? ck || D.nt(ctx, D.MUT) : ck ? "#ffb3a8" : D.nt(ctx, D.RED), halo: ck || !cb.value ? null : D.halo(ctx)}); }); ctx.restore(); }
      if (a1 > 0 && (t > 5.1 && t < 6.65 || t > 7.3)){ ctx.save(); ctx.globalAlpha = a1 * (t < 6.65 ? Math.min(D.u(t, 5.1, 5.4), 1 - D.u(t, 6.6, 6.65)) : D.u(t, 7.3, 7.6)); if (t < 6.65) D.T(ctx, "eau bouillante, 100 °C", cx, 112, {s: 16, w: 800, c: D.BLUE}); else { D.T(ctx, "alcool chaud", mob ? 22 : 40, 112, {s: 16, w: 800, c: D.GREEN, a: "left"}); D.T(ctx, "dans un bain-marie", mob ? 22 : 40, 131, {s: 14, w: 800, c: D.BLUE, a: "left"}); flammeNon(ctx, W - 36, 120); D.T(ctx, "inflammable", W - 56, 120, {s: 13.5, w: 800, c: D.RED, a: "right"}); } ctx.restore(); }
      if (a3 > 0 && t > 9.8 && t < 11.1){ var pu = D.u(t, 9.95, 10.75), px = cx + (D.lerp(gx[0], gx[4], pu) - 0.5) * L, py = yD - 34; pipette(ctx, px, py); if (pu < 1) D.raw(ctx, function(){ var gg = (t * 6.25) % 1; D.disc(ctx, px, py + 6 + gg * 24, 3.6, "#a8651a"); }); D.T(ctx, "eau iodée", mob ? 22 : 34, 112, {s: 16, w: 800, c: D.OTX, a: "left"}); }
      /* résultat : trois zones étiquetées */
      if (res){ ctx.save(); ctx.globalAlpha = D.u(t, RES, RES + 0.3); var hz = on ? (t < 15 ? "v" : t < 18.4 ? "m" : t < 21.8 ? "b" : "") : "", yT = 118, yL = 432, mx = cx + (st.m - 0.5) * L, dr = al.value && st.m < 0.44, uv = !al.value ? 0.3 : dr ? st.m + 0.25 : st.m - 0.25, pos = {m: [mx, yD - L * 0.13, D.clamp(mx, 84, W - 84), yT, 1], v: [cx + (uv - 0.5) * L, yD + L * 0.1, W * (dr ? 0.73 : 0.27), yL, -1], b: dr ? [cx - 0.27 * L, yD + L * 0.236, W * 0.25, yL, -1] : [cx + 0.2 * L, yD + L * 0.208, W * 0.75, yL, -1]};
        Z.forEach(function(z){ var p = pos[z[0]], ac = hz === z[0], ef = hz && !ac ? 0.55 : 1, cl = z[2] > 0.15 ? D.BLUE : D.OTX; ctx.save(); ctx.globalAlpha *= ef; D.raw(ctx, function(){ ctx.save(); ctx.lineCap = "round"; ctx.strokeStyle = "rgba(255,255,255,.95)"; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(p[2], p[3] + p[4] * 32); ctx.stroke(); ctx.strokeStyle = z[2] > 0.15 ? "#1a5fa8" : "#a85a00"; ctx.lineWidth = 2.4; ctx.stroke(); ctx.restore(); }); D.dot(ctx, p[0], p[1], cl, ac ? 7 + Math.sin(T * 5) : 5.5);
          D.fit(ctx, z[1], p[2], p[3] + (p[4] > 0 ? 0 : 0), W * 0.46, {s: mob ? 14 : 15.5, w: 800, c: D.INK}); D.T(ctx, nom(z[2]), p[2], p[3] + 20, {s: ac ? 18 : 17, w: 800, c: cl}); ctx.restore(); }); ctx.restore(); }
      ctx.restore();
      /* étapes, à cliquer */
      var ey = 492, eh = 118, cw = (W - 20) / 4, NM = [["lumière", ""], ["eau", "bouillante"], ["alcool", "au bain-marie"], ["eau", "iodée"]]; D.card(ctx, 10, ey, W - 20, eh); G.et = [];
      for (i = 0; i < 4; i++){ var xc = 10 + cw * (i + 0.5), act = i === e, fait = i < e || (i === 3 && res); G.et.push([10 + cw * i, ey, 10 + cw * (i + 1), ey + eh]);
        if (act) D.raw(ctx, function(){ D.rr(ctx, 10 + cw * i + 4, ey + 5, cw - 8, eh - 10, 9); ctx.fillStyle = dk ? "rgba(106,168,255,.16)" : "#e8f0fa"; ctx.fill(); ctx.strokeStyle = D.nt(ctx, D.BLUE); ctx.lineWidth = 1.8; ctx.stroke(); });
        icone(ctx, i, xc, ey + 42, fait || act ? 1 : 0.42); D.raw(ctx, function(){ D.disc(ctx, 10 + cw * i + 18, ey + 19, 9.5, act ? "#1a5fa8" : fait ? "#0f7a5c" : dk ? "#4a5b78" : "#9aa7b8"); D.T(ctx, i + 1, 10 + cw * i + 18, ey + 19.5, {s: 13, w: 800, c: "#ffffff"}); });
        var nl = i === 0 ? [ph ? "lumière" : "obscurité", hv + " h"] : NM[i], cc = act ? D.BLUE : fait ? D.INK : D.MUT; D.fit(ctx, nl[0], xc, ey + 82, cw - 12, {s: 13.5, w: 800, c: cc}); D.fit(ctx, i === 2 ? ["au bain-marie", "bain-marie"] : nl[1], xc, ey + 98, cw - 12, {s: 13.5, w: 800, c: cc}); }
      V.end();
      /* cases et note */
      ro.set(0, res ? verdict(Z[0][2]) : "?"); ro.set(1, !al.value ? "pas de cache" : res ? verdict(dose().m) : "?"); ro.set(2, !pa.value ? "feuille toute verte" : res ? verdict(0) : "?");
      if (!res) nt(["La plante a d'abord passé 48 h à l'obscurité pour épuiser son amidon. Le cache d'aluminium empêche une partie de la feuille de recevoir la lumière.", "L'eau bouillante tue les cellules et assouplit la feuille : plus rien ne se fabrique.", "La chlorophylle passe dans l'alcool chaud : la feuille se décolore, la couleur du test sera visible. L'alcool est très inflammable : bain-marie sur plaque électrique, jamais de flamme.", "La feuille, rincée à l'eau, est étalée puis couverte d'eau iodée, brun-jaune. Où la couleur va-t-elle changer ?"][e === 0 && !pr.value ? 4 : e] || "La plante n'a pas été mise à l'obscurité : elle contient déjà de l'amidon au départ.");
      else if (faux) nt("La plante contenait déjà de l'amidon au départ. " + (al.value ? "La partie verte sous le cache bleuit alors qu'elle n'a pas reçu de lumière" : "La partie verte bleuit alors qu'elle n'a pas pu en fabriquer") + " : on ne peut pas conclure. Mets d'abord la plante 48 h à l'obscurité.", "warn");
      else if (!nb) nt(!ph ? "Sans lumière, la feuille n'a pas fabriqué d'amidon : l'eau iodée reste brun-jaune partout." : !cb.value ? "Sans CO₂, la feuille éclairée n'a pas fabriqué d'amidon : le CO₂ est nécessaire à la photosynthèse." : "Durée nulle : la feuille n'a pas eu le temps de fabriquer de l'amidon.", "ok");
      else nt((Z[0][2] > 0.66 ? "Bleu-noir : il y a de l'amidon. " : "Bleu-violet : il y a un peu d'amidon. ") + (al.value ? "La partie cachée est verte mais n'a pas reçu de lumière. " : "") + (pa.value ? "Le bord blanc est éclairé mais n'a pas de chlorophylle. " : "") + (al.value && pa.value ? "La feuille fabrique donc de l'amidon seulement là où elle est verte et éclairée." : al.value ? "La lumière est donc nécessaire." : pa.value ? "La chlorophylle est donc nécessaire." : "Remets le cache ou le bord blanc pour comparer deux zones de la même feuille.") + (pr.value ? "" : " Attention : la plante n'a pas été mise à l'obscurité avant."), "ok");
    }
    function verdict(s){ return s > 0.66 ? "bleu-noir : amidon" : s > 0.15 ? "bleu-violet : un peu d'amidon" : "brun-jaune : pas d'amidon"; }
    function icone(ctx, i, x, y, op){ D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha *= op; var dk = D.dk(ctx), vs = dk ? "#a9bfdd" : "#6f86a0", j; ctx.lineCap = "round"; ctx.lineJoin = "round";
        function mini(xx, yy, l, a, b){ trace(ctx, BORD, xx, yy, l); ctx.fillStyle = a; ctx.fill(); trace(ctx, COEUR, xx, yy, l); ctx.fillStyle = b; ctx.fill(); }
        if (i === 0){ if (lu.value === "l"){ D.disc(ctx, x, y - 12, 8, "#f2b632"); ctx.strokeStyle = "#f2b632"; ctx.lineWidth = 2.2; for (j = 0; j < 8; j++){ var a = j * 0.7854; ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * 11, y - 12 + Math.sin(a) * 11); ctx.lineTo(x + Math.cos(a) * 14.5, y - 12 + Math.sin(a) * 14.5); ctx.stroke(); } } else { D.disc(ctx, x, y - 12, 9, "#8d9bb3"); D.disc(ctx, x + 5, y - 15, 8, dk ? "#1b2a42" : "#eef3f9"); } mini(x, y + 13, 42, "#e9ecca", "#3f9a4e"); if (al.value){ ctx.fillStyle = "#aeb9c6"; ctx.fillRect(x - 4, y + 1, 8, 24); } }
        if (i === 1 || i === 2){ ctx.fillStyle = i === 1 ? "rgba(90,165,225,.5)" : "rgba(108,181,74,.6)"; D.rr(ctx, x - 19, y - 8, 38, 28, 4); ctx.fill(); if (i === 1) for (j = 0; j < 5; j++) D.disc(ctx, x - 13 + j * 6.5, y + 12 - (j * 7) % 16, 2, "rgba(255,255,255,.9)"); else mini(x, y + 6, 32, "#f1e8c8", "#efe3bd"); if (i === 1) mini(x, y + 6, 32, "#e9ecca", "#3f9a4e"); ctx.strokeStyle = vs; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x - 21, y - 17); ctx.lineTo(x - 19, y - 14); ctx.lineTo(x - 19, y + 20); ctx.lineTo(x + 19, y + 20); ctx.lineTo(x + 19, y - 16); ctx.stroke(); if (i === 2){ ctx.beginPath(); ctx.moveTo(x - 25, y - 6); ctx.lineTo(x - 25, y + 26); ctx.lineTo(x + 25, y + 26); ctx.lineTo(x + 25, y - 6); ctx.stroke(); } }
        if (i === 3){ ctx.beginPath(); ctx.ellipse(x, y + 12, 27, 13, 0, 0, 6.2832); ctx.fillStyle = "#ffffff"; ctx.fill(); ctx.strokeStyle = vs; ctx.lineWidth = 1.6; ctx.stroke(); mini(x, y + 12, 40, "#efe3bd", "#efe3bd"); D.disc(ctx, x, y - 1, 3.4, "#a8651a"); ctx.strokeStyle = vs; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x + 2, y - 8); ctx.lineTo(x + 7, y - 20); ctx.stroke(); }
        ctx.restore(); }); }
    start(); k.draw(render);
    k.loop(function(){ var dt = tick(); st.T += dt; if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } } else if (st.tau < st.fin) st.tau = Math.min(st.fin, st.tau + dt * st.v); render(); }).play();
  }
});
})();
/* </v8 b3-c08-test-iode> */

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
