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
function actY(t){ return t<=35 ? Math.pow(2,(t-35)/10) : Math.max(0,1-Math.pow((t-35)/20,2)); }

/* ===== 1 · Cycle du carbone ===== */
/* <v8 b3-c09-cycle-carbone> */
(function(){
var D = SFA.LX8;
/* refonte vague 8 (31/12/2026) : un paysage en coupe ; les atomes de carbone voyagent entre l'air, la forêt, le sol, l'océan et le charbon ; l'air se remplit quand on brûle du charbon.
   Modèle : dC/dt = (émis − reboisement)/2,12 − K (C − 280), solution exacte ; une molécule dessinée dans l'air = 20 GtC */
var PPM = 2.12, C0 = 280, CD = 425, KP = 0.0185, Q = 20, H = 620, GY = 300, YB = 408, MAXS = 84;
var CO2 = "CO\u2082", ANS = 100;
function modele(p, y){ var e = p.ef + p.df - p.rf, eq = C0 + e / (PPM * KP), C = eq + (CD - eq) * Math.exp(-KP * y), lim = C <= C0 + 1e-9; if (lim) C = C0; return {emis: p.ef + p.df, net: e, eq: Math.max(C0, eq), C: C, puits: KP * (C - C0) * PPM, lim: lim}; }
function bilan(m, p){ var r = m.lim ? m.emis : +(+m.puits.toFixed(1) + p.rf).toFixed(1); return {rep: r, dif: +(m.emis - r).toFixed(1)}; }
function hasard(n){ var s = n; return function(){ s = (s * 1664525 + 1013904223) % 4294967296; return s / 4294967296; }; }
SFA.sim({
  id: "b3-c09-cycle-carbone", ch: "c09", tag: "Modèle chiffré · tombe souvent",
  titre: "Le cycle du carbone : pourquoi le " + CO2 + " de l'air monte",
  resume: "Suis les atomes de carbone entre l'air, la forêt, le sol, l'océan et le charbon : quand on brûle du charbon, l'air se remplit.",
  but: "Regarde voyager les atomes de carbone. Tire la fumée de la centrale vers le haut ou vers le bas pour brûler plus ou moins de charbon, clique un arbre pour le couper, une souche pour replanter, puis glisse le point du graphe pour changer d'année.",
  aRetenir: "Le carbone circule entre l'atmosphère (" + CO2 + "), les êtres vivants (la photosynthèse le fixe, la respiration et la décomposition le libèrent), le sol, l'océan et les roches. La combustion du charbon, du pétrole et du gaz libère du carbone enfoui depuis des millions d'années. Les océans et les végétaux en absorbent environ la moitié ; le reste s'accumule dans l'air.",
  piege: "Les « puits » (forêts, océan) ne sont pas illimités : ici le modèle est linéaire et très simplifié, il ne prévoit pas leur saturation. Et pour stabiliser le " + CO2 + " de l'air, il faut ramener les émissions au niveau de ce que les puits absorbent, pas seulement les « réduire un peu ». (Valeurs de départ proches de 2025 : 425 ppm ; 1 ppm ≈ 2,12 GtC, milliards de tonnes de carbone.)",
  build: function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), G = {}, TF = 29.5, f1 = function(v){ return D.nz(v, 1); }, f0 = function(v){ return D.fx(v, 0); };
    var st = {p: {ef: 10, df: 1, rf: 0}, y: 0, run: false, T: 0, air: [], fin: [], vol: [], nat: 0, nat2: 1.1, vu: 1, drag: null, survol: null, n: 0, saute: 0};
    var rnd = hasard(7), hl = null;
    var sE = k.slider("Combustion : charbon, pétrole, gaz", 0, 15, 0.5, 10, "GtC/an", function(v){ regle("ef", v); });
    var sD = k.slider("Déforestation (carbone libéré)", 0, 3, 0.5, 1, "GtC/an", function(v){ regle("df", v); });
    var sR = k.slider("Reboisement (carbone repris en plus)", 0, 3, 0.5, 0, "GtC/an", function(v){ regle("rf", v); });
    var sA = k.slider("Année lue", 2025, 2125, 1, 2025, "", function(v){ stop(); st.run = false; saut(v - 2025); });
    k.button("Rejouer les 100 ans", function(){ stop(); saut(0); st.run = true; }, true);
    var demo = D.demo(k, start);
    var ro = k.readouts([CO2 + " de l'air, année lue", "Repris (puits, reboisement)", "S'ajoute dans l'air", "Équilibre à long terme"]), nt = D.note(k);
    function regle(q, v){ stop(); st.p[q] = v; saut(0); st.run = true; }
    function stop(){ if (!demo.on) return; demo.stop(); ["ef", "df", "rf"].forEach(function(q){ st.p[q] = Math.round(st.p[q] * 2) / 2; }); sE.set(st.p.ef); st.vu = 1; hl = null; st.run = false; range(); }
    function start(){ st.p = {ef: 0, df: 1, rf: 0}; sE.set(0); sD.set(1); sR.set(0); st.y = 0; st.air = []; st.fin = []; st.vol = []; st.nat = 0.3; st.nat2 = 1.1; st.run = false; st.saute = 0; rnd = hasard(7); hl = null; range(true); drive(0); }
    /* ---- les molécules de l'air : autant que le modèle en donne ---- */
    function cible(){ return D.clamp(Math.round(modele(st.p, st.y).C * PPM / Q), 0, MAXS); }
    function libre(){ var o = {}, i; st.air.forEach(function(a){ o[a.s] = 1; }); st.fin.forEach(function(a){ o[a.s] = 1; }); for (i = 0; i < MAXS; i++) if (!o[i]) return i; return -1; }
    function range(net){ var n = cible(), a, i; while (st.air.length > n){ i = st.air.length - 1; a = st.air.splice(i, 1)[0]; if (a.dehors) st.vol = st.vol.filter(function(v){ return v.a !== a; }); else st.fin.push(a); } while (st.air.length < n){ i = libre(); if (i < 0) break; st.air.push({s: i, al: net ? 1 : 0, f: false}); } }
    function saut(y){ st.y = D.clamp(y, 0, ANS); st.vol = st.vol.filter(function(v){ return v.ech; }); st.air.forEach(function(a){ if (a.dehors && !st.vol.some(function(v){ return v.a === a; })) a.dehors = false; }); range(); st.air.forEach(function(a, i){ a.f = i >= 45 && st.p.ef > 0; }); }
    /* évènements entre deux dates : une molécule tous les 20 GtC émis ou repris */
    function flux(y){ var m = modele(st.p, y); return {E: st.p.ef * y / Q, D: st.p.df * y / Q, A: ((st.p.ef + st.p.df) * y - PPM * (m.C - CD)) / Q}; }
    function avance(y){ var a = flux(st.y), b = flux(y), i, n; st.y = y;
      n = Math.floor(b.E + 0.5) - Math.floor(a.E + 0.5); for (i = 0; i < n; i++){ if (st.saute > 0){ st.saute--; continue; } monte("charbon"); }
      n = Math.floor(b.D + 0.5) - Math.floor(a.D + 0.5); for (i = 0; i < n; i++) monte("souche");
      n = Math.floor(b.A + 0.5) - Math.floor(a.A + 0.5); for (i = 0; i < n; i++) descend(); }
    function monte(d){ var s = libre(); if (s < 0 || !G.sl) return; var a = {s: s, al: 1, f: d === "charbon", dehors: true}; st.air.push(a); st.vol.push({a: a, u: 0, d: d === "charbon" ? 2 : 1.3, P: d === "charbon" ? chCharbon(s) : chSouche(s), f: a.f, mt: 1}); }
    function descend(){ var L = st.air.filter(function(a){ return !a.dehors && a.al > 0.9; }), a, mer = st.n++ % 2; if (!L.length || !G.sl) return; L.sort(function(p, q){ return dist(p.s, mer) - dist(q.s, mer); }); a = L[Math.floor(rnd() * Math.min(9, L.length))]; st.air.splice(st.air.indexOf(a), 1); st.vol.push({a: null, u: 0, d: 1.5, P: mer ? chMer(a.s, 0) : chArbre(a.s), f: a.f}); }
    function dist(s, mer){ var q = G.sl[s]; return Math.abs(q[0] - (mer ? (G.xo + G.x1) / 2 : (G.x0 + G.xf) / 2)); }
    /* échanges naturels : une molécule descend pendant qu'une autre monte à sa place */
    function echange(mer){ var L = st.air.filter(function(a){ return !a.dehors && a.al > 0.9 && dist(a.s, mer) < G.w * 0.2; }), a; if (!L.length) return; a = L[Math.floor(rnd() * L.length)]; a.dehors = true; st.vol.push({a: null, ech: 1, u: 0, d: 2.2, P: mer ? chMer(a.s, 0) : chArbre(a.s), f: a.f}); st.vol.push({a: a, ech: 1, mt: 1, u: 0, d: 2.2, P: mer ? chMer(a.s, 1) : chSol(a.s), f: false}); a.f = false; }
    /* ---- trajets : [x, y, 1 si le carbone est dans une molécule de CO2] ---- */
    function bez(a, b, d, m0, m1){ var o = [], i, u; for (i = 0; i <= 12; i++){ u = i / 12; o.push([(1 - u) * (1 - u) * a[0] + 2 * u * (1 - u) * b[0] + u * u * d[0], (1 - u) * (1 - u) * a[1] + 2 * u * (1 - u) * b[1] + u * u * d[1], D.lerp(m0, m1, u)]); } return o; }
    function vivants(){ return G.arb.filter(function(a, i){ return i >= coupes(); }); }
    function coupes(){ return Math.round(st.p.df / 0.5); }
    function chArbre(s){ var p = G.sl[s], L = vivants(), n = Math.round(st.p.rf / 0.5), a, q; if (n && (rnd() < 0.4 || !L.length)){ a = G.jeu[Math.floor(rnd() * n)]; q = [a[0], GY - 16]; } else if (L.length){ a = L[Math.floor(rnd() * L.length)]; q = [a.x + (rnd() - 0.5) * 20, a.y - a.h * (0.5 + 0.3 * rnd())]; } else q = [D.lerp(G.x0 + 14, G.xf - 10, rnd()), GY + 10]; return bez(p, [q[0], (p[1] + q[1]) / 2 - 10], q, 1, 1).concat([[q[0], q[1] + 5, 0]]); }
    function chSol(s){ var p = G.sl[s], x = D.lerp(G.x0 + 20, G.xf - 14, rnd()), y = GY + 14 + 6 * rnd(); return [[x, y, 0], [x, GY + 3, 1]].concat(bez([x, GY - 6], [x + 12, (GY + p[1]) / 2], p, 1, 1)); }
    function chSouche(s){ var p = G.sl[s], i = Math.floor(rnd() * Math.max(1, coupes())), a = G.arb[Math.min(5, i)]; return [[a.x, a.y - 7, 0], [a.x + 1, a.y - 14, 1]].concat(bez([a.x, a.y - 16], [a.x + 10, (a.y + p[1]) / 2 - 10], p, 1, 1)); }
    function chMer(s, mt){ var p = G.sl[s], x = D.lerp(G.xo + 30, G.x1 - 16, rnd()), y = 330 + rnd() * 34, P = bez(p, [x, (p[1] + 304) / 2 - 8], [x, 306], 1, 1).concat([[x - 4, 316, 0], [x + 3, y, 0]]); return mt ? P.reverse() : P; }
    function chCharbon(s, i0){ var p = G.sl[s], q = G.ch[i0 == null ? Math.floor(rnd() * G.ch.length) : i0], y1 = G.yc - hauteur(st.p.ef) * 0.6 - 8; return [[q[0], q[1], 0], [G.xs, 384, 0], [G.xs, GY - 10, 0], [G.xh, GY - 12, 0], [G.xc, GY - 10, 0], [G.xc, GY - 26, 1], [G.xc, G.yc - 2, 1]].concat(bez([G.xc, G.yc - 6], [G.xc, y1], p, 1, 1)); }
    function place(P, u){ var L = [0], i, d; for (i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); d = D.clamp(u, 0, 1) * L[P.length - 1]; for (i = 1; i < P.length - 1 && L[i] < d; i++); var z = (d - L[i - 1]) / Math.max(1e-6, L[i] - L[i - 1]), a = P[i - 1], b = P[i]; return [D.lerp(a[0], b[0], z), D.lerp(a[1], b[1], z), D.lerp(a[2], b[2], z)]; }
    function hauteur(e){ return e <= 0 ? 0 : 10 + e * 4.1; }
    /* ---- démo : l'état se déduit du temps t ---- */
    function drive(t){ var e; if (t < 20.7) e = 10 * D.ease(D.u(t, 5, 6.2)); else e = D.lerp(10, 4.5, D.ease(D.u(t, 20.7, 21.8))); st.p.ef = e; sE.set(Math.round(e * 2) / 2); st.vu = D.u(t, 8.6, 9);
      var y = t < 11.4 ? 0 : t < 20.5 ? ANS * D.u(t, 11.4, 17.2) : t < 22 ? 0 : ANS * D.u(t, 22, 25.6);
      if (y < st.y) saut(y); else if (y > st.y) avance(y); if (t > 17.3 + 2 && t < 20.5 || t > 25.7 + 2 || t > 20.6 && t < 21.9) range();
      sA.set(2025 + Math.round(st.y));
      /* l'atome suivi */
      if (!G.sl) return; if (t >= 1.3 && t < 5){ if (!hl || hl.k !== 1){ var p = G.sl[G.sA], a = G.arb[3], x = a.x + 5; hl = {k: 1, P: bez(p, [x, (p[1] + a.y - a.h * 0.7) / 2 - 12], [x, a.y - a.h * 0.72], 1, 1).concat([[x - 3, a.y - a.h * 0.6, 0], [a.x, a.y - a.h * 0.36, 0], [a.x + 1, GY + 8, 0], [a.x - 22, GY + 17, 0], [a.x - 30, GY + 10, 0], [a.x - 31, GY - 2, 1]], bez([a.x - 31, GY - 8], [a.x - 44, 235], p, 1, 1)), cache: G.sA}; } hl.u = t < 4.8 ? D.u(t, 1.3, 4.7) : 1; }
      else if (t >= 5.6 && t < 20.5){ if (!hl || hl.k !== 2) hl = {k: 2, P: chCharbon(G.sB, G.iB), s: G.sB}; hl.u = D.ease(D.u(t, 5.6, 8.5)); if (t >= 8.5 && !hl.pose){ hl.pose = 1; var s = libre(); st.air.push({s: s, al: 1, f: true}); hl.P = null; hl.sl = s; st.saute = 1; } if (t > 11.6) hl.off = 1; }
      else hl = null; }
    var FIN = modele({ef: 10, df: 1, rf: 0}, 100), FI2 = modele({ef: 4.5, df: 1, rf: 0}, 100);
    function titre(t){ var m = modele(st.p, st.y); return D.titre(t, [[0, "Pourquoi le " + CO2 + " monte-t-il ?", ["suis les atomes de carbone, de l'air au charbon", "suis les atomes de carbone"]],
        [1.7, "Forêt : autant pris que rendu", ["photosynthèse, puis respiration et décomposition", "le carbone descend, puis remonte"], D.GREEN],
        [5, "On brûle du charbon", ["un carbone enfoui depuis 300 millions d'années part dans l'air", "enfoui depuis 300 millions d'années", "enfoui depuis 300 Ma"]],
        [8.6, [["11 émis", D.RED], [", ", D.INK], ["5,7 repris", D.GREEN], [" par an", D.INK]], ["en milliards de tonnes : il en reste 5,3 dans l'air, + 2,5 ppm", "reste 5,3 GtC dans l'air : + 2,5 ppm"]],
        [11.4, [["En " + (2025 + Math.round(st.y)) + " : ", D.INK], [f0(m.C) + " ppm", D.RED]], ["les puits ne reprennent pas tout : l'air se remplit", "l'air se remplit de " + CO2]],
        [17.2, [["En 2125 : ", D.INK], [f0(FIN.C) + " ppm", D.RED]], ["+ " + f0(FIN.C - CD) + " ppm en 100 ans, si on ne change rien"]],
        [20.5, "Et si on brûle moins de charbon ?", ["10 → 4,5 GtC par an ; la déforestation ne change pas", "10 → 4,5 GtC par an"]],
        [22, [["En " + (2025 + Math.round(st.y)) + " : ", D.INK], [f0(m.C) + " ppm", D.GREEN]], ["les puits reprennent à peu près tout ce qui est émis", "émis ≈ repris"]],
        [25.6, [["Stable : " + f0(FI2.C) + " ppm en 2125", D.GREEN]], ["5,5 émis, 5,5 repris : l'air ne se remplit plus", "5,5 émis, 5,5 repris par an"]]]); }
    /* ---- gestes ---- */
    function vise(p){ var i, a, n = coupes(); if (Math.hypot(p.x - G.xc, p.y - G.yh) < 22) return {k: "ef"}; if (G.pt && Math.hypot(p.x - G.pt[0], p.y - G.pt[1]) < 24 || G.gr && p.x > G.gr.L - 4 && p.x < G.gr.R + 6 && p.y > G.gr.T - 6 && p.y < G.gr.B + 4) return {k: "an"};
      for (i = 0; i < Math.round(st.p.rf / 0.5); i++) if (Math.abs(p.x - G.jeu[i][0]) < 11 && p.y > GY - 34 && p.y < GY + 8) return {k: "jeu"};
      for (i = n - 1; i >= 0; i--){ a = G.arb[i]; if (Math.abs(p.x - a.x) < 17 && p.y > a.y - 28 && p.y < a.y + 8) return {k: "souche", i: i}; }
      for (i = 5; i >= n; i--){ a = G.arb[i]; if (Math.abs(p.x - a.x) < a.h * 0.34 && p.y > a.y - a.h && p.y < a.y + 6) return {k: "arbre", i: i}; } return null; }
    c.pointer(function(type, q){ var p = V.pt(q), z; if (!G.sl) return;
      if (type === "move"){ z = vise(p); st.survol = z; c.cv.style.cursor = !z ? "default" : z.k === "ef" ? "ns-resize" : z.k === "an" ? "ew-resize" : "pointer"; return; }
      if (type === "down"){ z = vise(p); st.drag = null; if (!z) return; stop(); if (z.k === "ef" || z.k === "an") st.drag = z.k; if (z.k === "ef") st.off = p.y - G.yh;
        if (z.k === "arbre" && st.p.df < 3){ sD.set(st.p.df + 0.5); regle("df", st.p.df + 0.5); } if (z.k === "souche" && st.p.rf < 3){ sR.set(st.p.rf + 0.5); regle("rf", st.p.rf + 0.5); } if (z.k === "jeu"){ sR.set(st.p.rf - 0.5); regle("rf", st.p.rf - 0.5); } }
      if ((type === "drag" || type === "down") && st.drag === "ef"){ var h = G.yc - 8 - (p.y - st.off), e = D.clamp(Math.round((h - 10) / 4.1 * 2) / 2, 0, 15); if (e !== st.p.ef){ sE.set(e); regle("ef", e); } }
      if ((type === "drag" || type === "down") && st.drag === "an"){ var y = D.clamp(Math.round(G.gr.ix(p.x)) - 2025, 0, ANS); st.run = false; saut(y); sA.set(2025 + y); }
      if (type === "up") st.drag = null; k.redraw(); });
    /* ---- géométrie ---- */
    function geo(W){ if (G.W === W) return; var x0 = 10, x1 = W - 10, w = x1 - x0, mob = W < 420, xf = x0 + w * 0.42, xo = x0 + w * 0.665, z = xo - xf, r = hasard(11), i, j, b, bd, m, n, d; G = {W: W, x0: x0, x1: x1, w: w, mob: mob, xf: xf, xo: xo, xs: xf + z * 0.17, xh: xf + z * 0.45, xc: xf + z * 0.72, yc: 204, kz: Math.min(1.4, z / 89), rc: mob ? 3.5 : 4.3, sl: []};
      G.yh = G.yc - 8;
      var fw = xf - x0, F = [[0.83, 0], [0.62, -9], [0.94, -9], [0.47, 0], [0.13, 0], [0.29, -9]]; G.arb = F.map(function(q, i){ return {x: x0 + fw * q[0], y: GY + q[1] + 3, h: q[1] ? 66 : 74, v: i, bk: q[1] < 0}; });
      G.jeu = [0.72, 0.9, 0.55, 0.38, 0.22, 0.05].map(function(q){ return [x0 + 6 + (fw - 12) * q, GY + 5]; });
      G.ch = []; for (j = 0; j < 4; j++) for (i = 0; i < 40; i++){ var x = x0 + 16 + i * 11 + (j % 2) * 5.5; if (x < xo - 4 - j * 3) G.ch.push([x, 371 + j * 9 + Math.sin(x * 0.03) * 3]); }
      function ok(x, y){ if (y > 190 && x < x0 + (mob ? 168 : 214) && y < 232 || y > 214 && x < xf + 6) return false; if (y > 246 && x < xo + 4) return false; if (Math.abs(x - G.xc) < 17) return false; if (y > 262 && x > xo) return false; if (y < 152 && x < x0 + 116 || y < 144 && x > x1 - 70) return false; return true; }
      for (n = 0; n < MAXS; n++){ b = null; bd = -1; for (i = 0; i < 60; i++){ var q = [x0 + 14 + r() * (w - 28), 132 + r() * 140]; if (!ok(q[0], q[1])) continue; m = 1e9; for (j = 0; j < G.sl.length; j++){ d = Math.hypot((q[0] - G.sl[j][0]) * (mob ? 1 : 0.8), q[1] - G.sl[j][1]); if (d < m) m = d; } if (m > bd){ bd = m; b = q; } } G.sl.push([b[0], b[1], r() * 6.28]); }
      /* l'atome suivi dans la forêt part d'une molécule proche ; celui du charbon arrive près de la cheminée */
      function pres(x, y, a, z){ var o = a, e = 1e9; for (var i = a; i < z; i++){ var d = Math.hypot(G.sl[i][0] - x, G.sl[i][1] - y); if (d < e){ e = d; o = i; } } return o; } G.sA = pres(x0 + fw * 0.42, 165, 0, 40); G.sB = 45; G.iB = 0; var e = 1e9; G.ch.forEach(function(q, i){ var d = Math.abs(q[0] - (xf - 26)) + Math.abs(q[1] - 380); if (d < e){ e = d; G.iB = i; } });
      st.vol = []; st.air.forEach(function(a){ a.dehors = false; }); if (hl) hl = null; }
    /* ---- dessin : atome de carbone, seul ou dans une molécule de CO2 ---- */
    function atome(ctx, x, y, r, o){ var dk = D.dk(ctx); ctx.save(); ctx.globalAlpha *= o.al == null ? 1 : o.al; ctx.translate(x, y);
      if (o.hl){ D.disc(ctx, 0, 0, r * 3.3, "rgba(244,197,66,.4)"); ctx.strokeStyle = "#e0a100"; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.arc(0, 0, r * 3.3, 0, 6.2832); ctx.stroke(); }
      if (o.m > 0){ ctx.save(); ctx.rotate(o.a || 0); [-1, 1].forEach(function(s){ var ox = s * r * 1.5 * o.m, ro = r * 0.86 * Math.min(1, o.m * 1.5); D.disc(ctx, ox, 0, ro, D.rad(ctx, ox - ro * 0.3, -ro * 0.35, 0, ro * 1.1, [[0, "#ff9d92"], [0.5, "#d8463a"], [1, "#a52a20"]])); }); ctx.restore(); }
      if (o.f){ ctx.strokeStyle = "#f08c00"; ctx.lineWidth = 1.7; ctx.beginPath(); ctx.arc(0, 0, r + 1.5, 0, 6.2832); ctx.stroke(); } else { D.disc(ctx, 0, 0, r + 0.8, dk || o.m > 0 ? "rgba(255,255,255,.75)" : "rgba(255,255,255,.85)"); }
      D.disc(ctx, 0, 0, r, D.rad(ctx, -r * 0.35, -r * 0.4, 0, r * 1.15, [[0, "#8a97ab"], [0.5, "#3c4759"], [1, "#1d2532"]])); ctx.restore(); }
    function houppier(ctx, x, y, h, v, bk, dk, T){ var B = bk ? (dk ? ["#1c4a39", "#2f6b50", "#4b8f6c"] : ["#4b8f6d", "#68ab85", "#a4d3b3"]) : (dk ? ["#175239", "#2b7d56", "#58a87c"] : ["#25704a", "#3f9464", "#86c795"]), L = [[0, 0.7, 0.23], [-0.19, 0.56, 0.18], [0.19, 0.57, 0.185], [-0.1, 0.83, 0.16], [0.12, 0.81, 0.165], [0.02, 0.52, 0.17]], sw = Math.sin(T * 0.9 + v * 1.7) * h * 0.008;
      ctx.beginPath(); L.forEach(function(q){ var cx = x + q[0] * h * (v % 2 ? -1 : 1) + sw * q[1] * 2, cy = y - q[1] * h; ctx.moveTo(cx + q[2] * h, cy); ctx.arc(cx, cy, q[2] * h, 0, 6.2832); }); ctx.fillStyle = B[0]; ctx.fill();
      L.forEach(function(q){ var cx = x + q[0] * h * (v % 2 ? -1 : 1) + sw * q[1] * 2, cy = y - q[1] * h, r = q[2] * h; ctx.fillStyle = D.rad(ctx, cx - r * 0.35, cy - r * 0.45, 0, r, [[0, B[2]], [0.55, B[1]], [1, D.rgba(B[0], 0)]]); ctx.beginPath(); ctx.arc(cx, cy, r, 0, 6.2832); ctx.fill(); }); }
    function arbre(ctx, a, T, dk, sv){ var x = a.x, y = a.y, h = a.h, w = h * 0.055; D.disc(ctx, 0, 0, 0, "#000"); ctx.fillStyle = "rgba(20,40,20,.16)"; ctx.beginPath(); ctx.ellipse(x + 3, y, h * 0.22, 3.2, 0, 0, 6.2832); ctx.fill();
      ctx.fillStyle = D.lin(ctx, x - w, 0, x + w * 1.4, 0, dk ? [[0, "#6d5139"], [1, "#3b2a1c"]] : [[0, "#a37b55"], [1, "#6b4a2e"]]); ctx.beginPath(); ctx.moveTo(x - w * 1.7, y); ctx.quadraticCurveTo(x - w * 0.9, y - h * 0.12, x - w * 0.7, y - h * 0.5); ctx.lineTo(x + w * 0.7, y - h * 0.5); ctx.quadraticCurveTo(x + w * 0.9, y - h * 0.12, x + w * 1.7, y); ctx.closePath(); ctx.fill(); houppier(ctx, x, y, h, a.v, a.bk, dk, T);
      if (sv){ ctx.strokeStyle = "rgba(224,138,30,.95)"; ctx.lineWidth = 1.8; ctx.setLineDash([4, 3]); ctx.beginPath(); ctx.ellipse(x, y - h * 0.64, h * 0.38, h * 0.38, 0, 0, 6.2832); ctx.stroke(); ctx.setLineDash([]); }
      [[-0.1, 0.66], [0.13, 0.78], [0.02, 0.38], [0.1, 0.55]].forEach(function(q){ atome(ctx, x + q[0] * h, y - q[1] * h, 2.3, {}); }); }
    function souche(ctx, a, T, sv){ var x = a.x, y = a.y, w = 6; ctx.fillStyle = D.lin(ctx, x - w, 0, x + w, 0, [[0, "#8d6843"], [1, "#5a3e26"]]); ctx.beginPath(); ctx.moveTo(x - w * 1.35, y + 1); ctx.lineTo(x - w, y - 8); ctx.lineTo(x + w, y - 8); ctx.lineTo(x + w * 1.35, y + 1); ctx.closePath(); ctx.fill(); ctx.fillStyle = "#dcb98a"; ctx.beginPath(); ctx.ellipse(x, y - 8, w, 2.6, 0, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "#a67c4f"; ctx.lineWidth = 0.8; ctx.beginPath(); ctx.ellipse(x, y - 8, w * 0.5, 1.3, 0, 0, 6.2832); ctx.stroke();
      if (sv){ ctx.strokeStyle = "rgba(15,122,92,.95)"; ctx.lineWidth = 1.8; ctx.setLineDash([4, 3]); ctx.beginPath(); ctx.arc(x, y - 7, 13, 0, 6.2832); ctx.stroke(); ctx.setLineDash([]); } }
    function jeune(ctx, x, y, h, dk){ ctx.fillStyle = "#7a5738"; ctx.fillRect(x - 1.2, y - h * 0.2, 2.4, h * 0.2); [0.16, 0.42, 0.66].forEach(function(q, i){ var w = h * (0.3 - i * 0.07); ctx.fillStyle = D.lin(ctx, x - w, 0, x + w, 0, dk ? [[0, "#5fae82"], [1, "#276448"]] : [[0, "#7ccf98"], [1, "#2f8a5b"]]); ctx.beginPath(); ctx.moveTo(x - w, y - h * q); ctx.lineTo(x, y - h * Math.min(1, q + 0.42)); ctx.lineTo(x + w, y - h * q); ctx.closePath(); ctx.fill(); }); }
    function centrale(ctx, T, e, dk){ var z = G.kz, xs = G.xs, xh = G.xh, xc = G.xc, g = GY + 2, on = e > 0, m0 = dk ? "#7f90aa" : "#c9d4e1", m1 = dk ? "#4c5b74" : "#93a4ba", i;
      /* cheminée */
      var w0 = 8.5 * z, w1 = 5.4 * z; ctx.save(); ctx.beginPath(); ctx.moveTo(xc - w0, g); ctx.lineTo(xc - w1, G.yc); ctx.lineTo(xc + w1, G.yc); ctx.lineTo(xc + w0, g); ctx.closePath(); ctx.fillStyle = D.lin(ctx, xc - w0, 0, xc + w0, 0, [[0, dk ? "#a7b4c8" : "#f2f5f9"], [0.45, m0], [1, m1]]); ctx.fill(); ctx.clip(); [[G.yc + 4, 10], [G.yc + 24, 10]].forEach(function(q){ ctx.fillStyle = D.lin(ctx, xc - w0, 0, xc + w0, 0, [[0, "#e2685d"], [1, "#a8342a"]]); ctx.fillRect(xc - w0, q[0], w0 * 2, q[1]); }); ctx.restore();
      /* chevalement du puits de mine : la molette tourne */
      ctx.strokeStyle = dk ? "#9fb0c8" : "#5a6b83"; ctx.lineWidth = 2; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(xs - 8 * z, g); ctx.lineTo(xs - 2.5, g - 44); ctx.moveTo(xs + 8 * z, g); ctx.lineTo(xs + 2.5, g - 44); ctx.moveTo(xs - 5.8 * z, g - 15); ctx.lineTo(xs + 5.8 * z, g - 15); ctx.moveTo(xs - 4.2 * z, g - 29); ctx.lineTo(xs + 4.2 * z, g - 29); ctx.moveTo(xs - 5.8 * z, g - 15); ctx.lineTo(xs + 4.2 * z, g - 29); ctx.stroke();
      ctx.save(); ctx.translate(xs, g - 48); ctx.rotate(on ? T * 2.2 : 0.4); D.disc(ctx, 0, 0, 7.4, dk ? "#22324c" : "#eef3f8"); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(0, 0, 7.4, 0, 6.2832); ctx.stroke(); ctx.lineWidth = 1.2; ctx.beginPath(); for (i = 0; i < 3; i++){ ctx.moveTo(7 * Math.cos(i * 1.047), 7 * Math.sin(i * 1.047)); ctx.lineTo(-7 * Math.cos(i * 1.047), -7 * Math.sin(i * 1.047)); } ctx.stroke(); ctx.restore();
      /* chaufferie */
      var L = xs + 9.5 * z, R = xc + 11 * z, t = g - 30; D.rr(ctx, L, t, R - L, 30, 2.5); ctx.fillStyle = D.lin(ctx, 0, t, 0, g, [[0, dk ? "#8b9cb6" : "#e4ebf3"], [1, m1]]); ctx.fill(); ctx.fillStyle = dk ? "#5d6e89" : "#7d90a9"; ctx.beginPath(); ctx.moveTo(L - 2, t + 1); ctx.lineTo(L + 4, t - 8); ctx.lineTo(xh + 8 * z, t - 8); ctx.lineTo(xh + 13 * z, t + 1); ctx.closePath(); ctx.fill();
      var nw = Math.max(3, Math.floor((R - L - 6) / 11)), pw = (R - L - 6) / nw; for (i = 0; i < nw; i++){ D.rr(ctx, L + 4.5 + i * pw, t + 7, pw - 3.5, 8, 1.5); ctx.fillStyle = on ? "rgba(255," + Math.round(190 + 18 * Math.sin(T * 5 + i)) + ",90,.98)" : dk ? "#33435e" : "#6d7f97"; ctx.fill(); } }
    function fumee(ctx, T, h, dk){ if (h <= 0) return; var n = 11, i, u, r; for (i = 0; i < n; i++){ u = (T * 0.22 + i / n) % 1; r = (4 + 9 * u) * G.kz; ctx.globalAlpha = 0.55 * (1 - u) * Math.min(1, u * 8) * Math.min(1, h / 24); D.disc(ctx, G.xc + Math.sin(u * 5 + i * 2.1) * 3.5 * u * G.kz, G.yc - 2 - u * h, r, dk ? "#8493ab" : "#76849a"); } ctx.globalAlpha = 1; }
    function scene(ctx, W, T){ var dk = D.dk(ctx), x0 = G.x0, x1 = G.x1, xf = G.xf, xo = G.xo, m = modele(st.p, st.y), i, a, n = coupes(), e = st.p.ef, on = demo.on, t = demo.t;
      D.card(ctx, x0, 90, G.w, YB - 90); ctx.save(); D.rr(ctx, x0, 90, G.w, YB - 90, 12); ctx.clip();
      D.raw(ctx, function(){
        ctx.fillStyle = D.lin(ctx, 0, 90, 0, GY + 6, dk ? [[0, "#13233f"], [1, "#27426a"]] : [[0, "#d3e6f7"], [1, "#f6fbff"]]); ctx.fillRect(x0, 90, G.w, GY - 80);
        ctx.fillStyle = dk ? "#22405a" : "#d3e5df"; ctx.beginPath(); ctx.moveTo(x0, GY + 6); ctx.lineTo(x0, 262); ctx.bezierCurveTo(x0 + G.w * 0.15, 236, x0 + G.w * 0.25, 278, x0 + G.w * 0.42, 262); ctx.bezierCurveTo(x0 + G.w * 0.52, 250, x0 + G.w * 0.6, 288, xo + 10, 300); ctx.lineTo(xo + 10, GY + 6); ctx.closePath(); ctx.fill();
        fumee(ctx, T, hauteur(e), dk);
        for (i = 5; i >= 0; i--){ a = G.arb[i]; if (a.bk){ if (i >= n) arbre(ctx, a, T, dk, st.survol && st.survol.k === "arbre" && st.survol.i === i); else souche(ctx, a, T, st.survol && st.survol.k === "souche" && st.survol.i === i); } }
        /* sous-sol : roches */
        ctx.fillStyle = D.lin(ctx, 0, GY, 0, YB, dk ? [[0, "#4b4a4c"], [1, "#2f3440"]] : [[0, "#d8c9b1"], [1, "#b3a18a"]]); ctx.fillRect(x0, GY + 2, G.w, YB - GY);
        ctx.strokeStyle = dk ? "rgba(255,255,255,.08)" : "rgba(90,65,40,.16)"; ctx.lineWidth = 1.4; [344, 358].forEach(function(y){ ctx.beginPath(); for (i = x0; i <= x1; i += 8) ctx.lineTo(i, y + Math.sin(i * 0.03) * 3); ctx.stroke(); });
        /* couche de charbon */
        ctx.beginPath(); for (i = x0; i <= xo + 4; i += 6) ctx.lineTo(i, 362 + Math.sin(i * 0.03) * 3); ctx.quadraticCurveTo(xo + 18, 384, xo - 8, 404); for (i = xo - 10; i >= x0; i -= 6) ctx.lineTo(i, 405 + Math.sin(i * 0.03) * 3); ctx.lineTo(x0, 404); ctx.closePath(); ctx.fillStyle = D.lin(ctx, 0, 360, 0, 406, dk ? [[0, "#0f141d"], [1, "#05080d"]] : [[0, "#39404d"], [1, "#1b2029"]]); ctx.fill();
        var pris = Math.round(st.p.ef * st.y / Q), L = G.ch.length; G.ch.forEach(function(q, j){ var rg = (j * 37) % L; if (rg < pris) { ctx.strokeStyle = "rgba(255,255,255,.16)"; ctx.lineWidth = 0.8; ctx.beginPath(); ctx.arc(q[0], q[1], 2.8, 0, 6.2832); ctx.stroke(); } else atome(ctx, q[0], q[1], 2.9, {al: 0.92}); });
        /* sol */
        ctx.beginPath(); ctx.moveTo(x0, GY + 2); ctx.lineTo(xo - 6, GY + 2); ctx.quadraticCurveTo(xo + 10, GY + 6, xo + 16, GY + 22); for (i = xo + 6; i >= x0; i -= 8) ctx.lineTo(i, GY + 31 + Math.sin(i * 0.05) * 2.5); ctx.lineTo(x0, GY + 30); ctx.closePath(); ctx.fillStyle = D.lin(ctx, 0, GY, 0, GY + 32, dk ? [[0, "#4a3524"], [1, "#6a4e36"]] : [[0, "#6f4e33"], [1, "#a27a54"]]); ctx.fill();
        ctx.strokeStyle = dk ? "#8a6a4c" : "#5b3f28"; ctx.lineWidth = 1.3; G.arb.forEach(function(a, i){ if (a.bk) return; [-1, 0, 1].forEach(function(s){ ctx.beginPath(); ctx.moveTo(a.x + s * 2, GY + 3); ctx.quadraticCurveTo(a.x + s * 5, GY + 9, a.x + s * 13, GY + 13 + (s ? 0 : 6)); ctx.stroke(); }); });
        for (i = 0; i < 9; i++) if (i !== 5) atome(ctx, x0 + 16 + (xf - x0 - 26) * i / 8, GY + (i % 2 ? 10 : 24), 2.4, {});
        ctx.fillStyle = D.lin(ctx, 0, GY - 2, 0, GY + 6, dk ? [[0, "#3f8f61"], [1, "#27603f"]] : [[0, "#7cc48c"], [1, "#4b9a62"]]); D.rr(ctx, x0 - 6, GY - 1, xo - x0 + 4, 6, 3); ctx.fill();
        /* puits de mine et cage */
        var xs = G.xs; ctx.fillStyle = dk ? "#0c1322" : "#2a303b"; ctx.fillRect(xs - 6, GY, 12, 72); ctx.fillStyle = dk ? "#1a2740" : "#454d5b"; ctx.fillRect(xs - 6, GY, 2, 72); var yc = e > 0 ? 334 + Math.sin(T * 1.1) * 26 : 360; ctx.strokeStyle = "#aab6c8"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(xs, GY - 40); ctx.lineTo(xs, yc - 5); ctx.stroke(); D.rr(ctx, xs - 4.6, yc - 5, 9.2, 10, 2); ctx.fillStyle = "#e0a63a"; ctx.fill();
        centrale(ctx, T, e, dk);
        for (i = 5; i >= 0; i--){ a = G.arb[i]; if (!a.bk){ if (i >= n) arbre(ctx, a, T, dk, st.survol && st.survol.k === "arbre" && st.survol.i === i); else souche(ctx, a, T, st.survol && st.survol.k === "souche" && st.survol.i === i); } }
        for (i = 0; i < Math.round(st.p.rf / 0.5); i++) jeune(ctx, G.jeu[i][0], G.jeu[i][1], 18 + 16 * Math.sqrt(st.y / ANS), dk);
        /* océan */
        var yo = 304; ctx.beginPath(); ctx.moveTo(xo - 2, yo); for (i = xo - 2; i <= x1 + 4; i += 4) ctx.lineTo(i, yo + Math.sin(i * 0.09 + T * 1.6) * 1.5); ctx.lineTo(x1 + 4, 398); ctx.quadraticCurveTo(xo + 74, 400, xo + 44, 372); ctx.quadraticCurveTo(xo + 24, 342, xo - 2, yo); ctx.closePath(); ctx.fillStyle = D.lin(ctx, 0, yo, 0, 398, dk ? [[0, "#2f7fb5"], [1, "#0f3a63"]] : [[0, "#6fbbe4"], [0.4, "#3d93cb"], [1, "#1d5f98"]]); ctx.fill(); ctx.strokeStyle = "rgba(255,255,255,.7)"; ctx.lineWidth = 1.6; ctx.beginPath(); for (i = xo; i <= x1 + 4; i += 4) ctx.lineTo(i, yo + 1 + Math.sin(i * 0.09 + T * 1.6) * 1.5); ctx.stroke();
        for (i = 0; i < 13; i++){ var ax = xo + 44 + (x1 - xo - 56) * ((i * 0.381) % 1), ay = 318 + (i * 29 % 66); if (ay > 352 && ax < xo + 62) ay -= 30; if (ay > 374 && ay < 396) ay = 330; atome(ctx, ax + Math.sin(T * 0.5 + i) * 3, ay + Math.cos(T * 0.6 + i * 1.3) * 2, 2.4, {}); }
        for (i = 0; i < 2; i++){ var sp = 7 + i * 3, ln = x1 - xo - 74, ph = (T * sp + i * 60) % (2 * ln), fx = xo + 60 + (ph < ln ? ph : 2 * ln - ph), dir = ph < ln ? 1 : -1, fy = 346 + i * 17 + Math.sin(T + i) * 2; ctx.save(); ctx.translate(fx, fy); ctx.scale(dir, 1); ctx.fillStyle = "rgba(220,240,255,.8)"; ctx.beginPath(); ctx.ellipse(0, 0, 6.5, 2.7, 0, 0, 6.2832); ctx.moveTo(-5.5, 0); ctx.lineTo(-10, -3); ctx.lineTo(-10, 3); ctx.closePath(); ctx.fill(); ctx.restore(); }
        /* l'air */
        st.fin.forEach(function(a){ var q = G.sl[a.s]; atome(ctx, q[0], q[1], G.rc, {m: 1, a: q[2], al: a.al, f: a.f}); });
        st.air.forEach(function(a){ if (a.dehors || hl && hl.k === 1 && a.s === hl.cache || hl && hl.k === 2 && hl.sl === a.s && !hl.off) return; var q = G.sl[a.s]; atome(ctx, q[0] + Math.sin(T * 0.7 + q[2] * 3) * 1.8, q[1] + Math.cos(T * 0.6 + q[2] * 5) * 1.8, G.rc, {m: 1, a: q[2] + Math.sin(T * 0.4 + q[2]) * 0.5, al: a.al, f: a.f}); });
        st.vol.forEach(function(v){ var q = place(v.P, D.ease(v.u)), al = v.a ? 1 : 1 - D.u(v.u, 0.9, 1); atome(ctx, q[0], q[1], G.rc, {m: q[2], a: v.u * 3, al: al, f: v.f}); });
        if (hl){ var q = hl.P ? place(hl.P, hl.u) : null; if (!q && hl.sl != null && !hl.off){ q = [G.sl[hl.sl][0], G.sl[hl.sl][1], 1]; } if (q) atome(ctx, q[0], q[1], G.rc * 1.35, {m: q[2], a: 0.4, hl: 1, f: hl.k === 2}); }
      });
      /* ---- textes ---- */
      var bl = {s: 13.5, w: 800, c: "#ffffff", halo: "rgba(40,26,14,.55)", hw: 3};
      D.raw(ctx, function(){ D.T(ctx, "sol", x0 + 14 + (xf - x0) * 0.62, GY + 17, bl); D.fit(ctx, ["charbon, pétrole, gaz", "charbon, pétrole"], x0 + (xf - x0) * 0.5, 350, xf - x0 - 16, {s: 13.5, w: 800, c: dk ? "#f0e4d2" : "#4a3218"}); D.T(ctx, "océan", (xo + 40 + x1) / 2 + 8, 384, {s: 13.5, w: 800, c: "#ffffff", halo: "rgba(10,45,80,.5)", hw: 3}); });
      D.seg(ctx, [["Air : ", D.INK], [f0(m.C) + " ppm", m.C > CD + 0.5 ? D.RED : m.C < CD - 0.5 ? D.GREEN : D.INK]], x0 + 13, 109, G.mob ? 16 : 17, "left"); D.T(ctx, 2025 + Math.round(st.y), x1 - 13, 109, {s: G.mob ? 18 : 20, w: 800, a: "right"});
      D.raw(ctx, function(){ atome(ctx, x0 + 24, 132, G.rc, {m: 1, a: 0}); }); D.T(ctx, "= 20 GtC", x0 + 24 + G.rc * 2.6 + 5, 132.5, {s: 12.4, w: 700, c: D.MUT, a: "left"});
      var g1 = on && t >= 1.3 && t < 5 ? (hl && hl.u > 0.42 ? 2 : 1) : 0, sz = G.mob ? 12.4 : 13; D.T(ctx, "↓ photosynthèse", x0 + 12, 204, {s: sz, w: 800, c: D.GREEN, a: "left", halo: true, hw: g1 === 1 ? 6 : 3}); D.T(ctx, G.mob ? "↑ respiration, décompos." : "↑ respiration, décomposition", x0 + 12, 221, {s: sz, w: 800, c: D.OTX, a: "left", halo: true, hw: g1 === 2 ? 6 : 3});
      D.T(ctx, G.mob ? "↓↑ échanges" : "↓↑ échanges air-océan", x1 - 12, 290, {s: sz, w: 800, c: D.BLUE, a: "right", halo: true, hw: 3});
      /* poignée : la hauteur de la fumée règle la combustion */
      G.yh = G.yc - 8 - hauteur(e); if (!(on && t < 5)){ if (!on) D.appel(ctx, G.xc, G.yh, 8, D.RED, T); D.dot(ctx, G.xc, G.yh, D.RED, 6.5); var tg = f1(on ? Math.round(e * 2) / 2 : e) + " GtC/an"; D.tag(ctx, D.pick(ctx, ["combustion : " + tg, tg], 13, 800, x1 - G.xc - 44), G.xc + 13, G.yh, {s: 13, c: D.RED, a: "left"}); }
      ctx.restore(); D.raw(ctx, function(){ ctx.strokeStyle = dk ? D.N.edge : "rgba(15,27,45,.12)"; ctx.lineWidth = 1; D.rr(ctx, x0 + 0.5, 90.5, G.w - 1, YB - 91, 12); ctx.stroke(); }); }
    function graphe(ctx, W){ var dk = D.dk(ctx), y0 = YB + 8, on = demo.on, t = demo.t, m = modele(st.p, st.y), i, bi = bilan(m, st.p), rep = bi.rep, dif = bi.dif; D.card(ctx, 10, y0, W - 20, H - 10 - y0);
      var deb = on && t < 8.6, L = 24, R = W - 24, ec = (R - L) / 19.5;
      if (deb) D.fit(ctx, ["et chaque année, combien de carbone reste dans l'air ?", "combien en reste-t-il dans l'air ?"], L, y0 + 18, R - L, {s: 14, w: 800, a: "left", c: D.MUT});
      else { ctx.save(); ctx.globalAlpha = st.vu; var s = 15, P = [["émis " + f1(m.emis), D.RED], [" − repris " + f1(rep), D.GREEN], [" = " + (dif < -0.04 ? "− " : dif > 0.04 ? "+ " : "") + f1(Math.abs(dif)), D.OTX], [" GtC/an", D.INK]]; if (D.segW(ctx, P, s) > R - L) s = 13.4; D.seg(ctx, P, L, y0 + 18, s, "left");
        D.raw(ctx, function(){ var a = m.emis * ec * st.vu, b = rep * ec * st.vu, yb = y0 + 31, h = 11, gr = D.nt(ctx, D.GREEN), rg = D.nt(ctx, D.ORANGE); D.rr(ctx, L, yb, R - L, h, 5); ctx.fillStyle = dk ? "rgba(140,165,210,.14)" : "rgba(19,35,58,.06)"; ctx.fill(); if (Math.max(a, b) > 1){ ctx.save(); D.rr(ctx, L, yb, Math.max(a, b), h, 5); ctx.clip(); ctx.fillStyle = gr; ctx.fillRect(L, yb, Math.min(a, b), h); ctx.fillStyle = rg; if (a > b) ctx.fillRect(L + b, yb, a - b, h); else if (b > a){ ctx.fillStyle = D.rgba(gr, 0.45); ctx.fillRect(L + a, yb, b - a, h); } ctx.restore(); } }); ctx.restore(); }
      /* graphe */
      var REF = {ef: 10, df: 1, rf: 0}, dem2 = on && t >= 20.5, mx = Math.max(560, modele(st.p, ANS).C + 15), stp = mx > 600 ? 100 : 50, yt = [[280, "280"]], q, bas = modele(st.p, ANS).C < 385; for (q = 300; q <= mx; q += stp) yt.push([q, q % 100 || q === 300 ? null : String(q)]);
      var a = D.plot(ctx, {L: 54, R: W - 30, T: y0 + 64, B: H - 34, x0: 2025, x1: 2125, y0: 262, y1: mx, xt: [[2025, "2025"], [2050, "2050"], [2075, "2075"], [2100, "2100"], [2125, "2125"]], yt: yt}); G.gr = a; D.T(ctx, CO2 + " (ppm)", 16, y0 + 53, {s: 12.4, w: 700, c: D.MUT, a: "left"});
      D.line(ctx, [[a.L, a.Y(280)], [a.R, a.Y(280)]], D.MUT, 1.3, [5, 4]); if (!bas || deb) D.fit(ctx, ["avant l'ère industrielle : 280 ppm"], a.L + 8, a.Y(280) - 9, a.R - a.L, {s: 12.4, w: 700, c: D.MUT, a: "left", halo: true});
      function courbe(p, y1){ var P = []; for (var y = 0; y < y1; y += 2) P.push([a.X(2025 + y), a.Y(modele(p, y).C)]); P.push([a.X(2025 + y1), a.Y(modele(p, y1).C)]); return P; }
      var dif2 = Math.abs(st.p.ef + st.p.df - st.p.rf - 11) > 0.01; if (dem2 || !on && dif2){ D.line(ctx, courbe(REF, ANS), "#98a5b6", 2, [3, 4]); var yr = a.Y(modele(REF, 78).C); D.T(ctx, "rythme de 2025", a.X(2060), a.Y(modele(REF, 35).C) - (modele(st.p, 35).C > modele(REF, 35).C ? -14 : 13), {s: 12.4, w: 700, c: D.MUT, halo: true}); }
      if (!deb){ var col = m.C > CD + 0.5 || m.net > m.puits + 0.4 ? D.RED : D.GREEN; if (!on) D.line(ctx, courbe(st.p, ANS), D.rgba(col, 0.3), 2.4); D.line(ctx, courbe(st.p, st.y), col, 3.4); }
      G.pt = [a.X(2025 + st.y), a.Y(m.C)]; if (!on && !st.run) D.appel(ctx, G.pt[0], G.pt[1], 9, D.INK, st.T); D.dot(ctx, G.pt[0], G.pt[1], deb ? D.INK : col, 6.5);
      var tx = f0(m.C), wt = D.tw(ctx, tx, 14, 800) / 2; D.T(ctx, tx, D.clamp(G.pt[0], a.L + wt + 4, a.R - wt + 8), G.pt[1] + (m.C < 345 || m.C > modele(REF, st.y).C + 0.5 || !(dem2 || !on && dif2) ? -17 : 17), {s: 14, w: 800, c: deb ? D.INK : col, halo: true}); }
    function render(){ var ctx = c.ctx, W = V.begin(); geo(W); var m = modele(st.p, st.y), on = demo.on, t = demo.t, dC = m.C - CD, an = 2025 + Math.round(st.y);
      scene(ctx, W, st.T); graphe(ctx, W);
      var h; if (on){ h = titre(t); D.head(ctx, W, h[1], h[2], null, 1, h[3]); } else { var ex = Math.round(dC); D.head(ctx, W, [["En " + an + " : ", D.INK], [f0(m.C) + " ppm", dC > 0.5 ? D.RED : dC < -0.5 ? D.GREEN : D.INK]], m.lim ? ["retour au niveau d'avant l'ère industrielle (limite du modèle)", "limite du modèle : 280 ppm"] : st.y < 0.5 ? ["tire la fumée, clique un arbre, glisse le point du graphe", "tire la fumée, clique un arbre"] : ex === 0 ? ["le " + CO2 + " de l'air est resté stable depuis 2025", "stable depuis 2025"] : [(ex > 0 ? "+ " : "− ") + Math.abs(ex) + " ppm depuis 2025 dans l'air", (ex > 0 ? "+ " : "− ") + Math.abs(ex) + " ppm depuis 2025"]); }
      V.end();
      var deb = on && t < 8.6, bi = bilan(m, st.p), rep = bi.rep, dif = bi.dif; ro.set(0, f0(m.C) + " ppm"); ro.set(1, deb ? "?" : f1(rep) + " GtC/an"); ro.set(2, deb ? "?" : (dif > 0.04 ? "+ " : dif < -0.04 ? "− " : "") + f1(Math.abs(dif)) + " GtC/an"); ro.set(3, on && t < 17.2 || on && t >= 20.5 && t < 25.6 ? "?" : f0(m.eq) + " ppm");
      var base = " Dessin : dans l'air, une molécule = 20 GtC (milliards de tonnes de carbone), cerclée d'orange si son carbone vient de la combustion. Ailleurs, les atomes ne sont pas à l'échelle, et les échanges naturels (équilibrés) sont en réalité bien plus grands.";
      if (deb) nt("Boule noire : un atome de carbone ; avec deux boules rouges (oxygène), c'est une molécule de " + CO2 + "." + base);
      else if (on && t >= 11.4 && t < 20.5) nt("Plus il y a de " + CO2 + " dans l'air, plus les puits en reprennent : l'écart se réduit, mais l'air continue de se remplir. L'équilibre ne viendrait qu'à 560 ppm environ, bien après 2125." + base, "warn");
      else if (on && t < 20.5) nt("En 2025 : 10 (combustion) + 1 (déforestation) = 11 GtC émis ; les puits en reprennent 5,7 ; il en reste 5,3, soit 5,3 / 2,12 ≈ 2,5 ppm de plus par an." + base);
      else if (on) nt("Avec 4,5 + 1 = 5,5 GtC par an, les émissions tombent au niveau de ce que les puits reprennent (5,7 GtC en 2025)." + base, "ok");
      else if (m.lim) nt("Les puits et le reboisement ont repris plus que les émissions : le modèle s'arrête à 280 ppm, le niveau d'avant l'ère industrielle." + base, "ok");
      else if (dif > 0.35) nt("En " + an + ", l'air gagne " + f1(dif) + " GtC par an, soit " + f1(dif / PPM) + " ppm. Pour stopper la hausse, il faudrait que les émissions tombent au niveau de ce que les puits reprennent." + base, "warn");
      else if (dif < -0.35) nt("En " + an + ", on reprend plus de carbone qu'on n'en émet : le " + CO2 + " de l'air diminue." + base, "ok");
      else nt("En " + an + ", émissions et puits s'équilibrent à peu près : le " + CO2 + " de l'air est presque stable." + base, "ok"); }
    start(); k.draw(render);
    k.loop(function(){ var dt = tick(), q; st.T += dt;
      if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); }
      else if (st.run){ q = Math.min(ANS, st.y + dt * 14); avance(q); sA.set(2025 + Math.round(q)); if (q >= ANS) st.run = false; }
      else if (!st.vol.some(function(v){ return !v.ech; })) range();
      st.air.forEach(function(a){ if (a.al < 1) a.al = Math.min(1, a.al + dt * 2.2); }); st.fin = st.fin.filter(function(a){ a.al -= dt * 2.2; return a.al > 0; });
      st.vol = st.vol.filter(function(v){ v.u += dt / v.d; if (v.u < 1) return true; if (v.a) v.a.dehors = false; return false; });
      /* les échanges naturels, toujours par paires */
      if (G.sl && !(demo.on && demo.t < 5)){ st.nat -= dt; if (st.nat < 0){ st.nat = 1.5; echange(0); } st.nat2 -= dt; if (st.nat2 < 0){ st.nat2 = 1.9; echange(1); } } else if (G.sl){ st.nat2 -= dt; if (st.nat2 < 0){ st.nat2 = 1.9; echange(1); } }
      render(); }).play();
  }
});
})();
/* </v8 b3-c09-cycle-carbone> */

/* ===== 2 · Lynx et lièvre ===== */
SFA.sim({
  id:"b3-c09-lynx-lievre", ch:"c09", tag:"Modèle chiffré · classique",
  titre:"Proies et prédateurs : lièvres et lynx",
  resume:"Deux populations qui s'influencent : les courbes oscillent, décalées. Change les paramètres et vois ce qui se passe.",
  but:"Règle la reproduction des proies, l'efficacité de la chasse et la mortalité des prédateurs. Observe les oscillations et le portrait de phase.",
  aRetenir:"Plus il y a de proies, plus les prédateurs prospèrent ; plus il y a de prédateurs, plus les proies diminuent, puis les prédateurs manquent de nourriture… : les deux populations oscillent, le maximum des prédateurs suivant celui des proies. Un écosystème est en équilibre dynamique, pas figé.",
  piege:"Le prédateur ne « détruit » pas sa proie : il la régule. Si la nourriture des proies est limitée, les oscillations s'amortissent vers un équilibre. Mais si cette limite est trop basse, les prédateurs disparaissent. (Modèle de Lotka-Volterra, simplifié ; nombres en unités arbitraires.)",
  build:function(k,S){
    var c1 = k.canvas(220), c2 = k.canvas(190);
    var r = k.slider("Reproduction des lièvres", .2, 1.2, .05, .55, "/an");
    var a = k.slider("Efficacité de la chasse", .01, .04, .0025, .02, "");
    var m = k.slider("Mortalité des lynx", .2, 1.2, .05, .8, "/an");
    var lim = k.toggle("Nourriture limitée pour les lièvres (plafond : 100)", false);
    var ro = k.readouts(["Équilibre : lièvres","Équilibre : lynx","Période des cycles","Issue"]);
    var nt = k.note("","");
    function run(){
      var H = 30, L = 15, dt = .02, out = [], Kc = 100, i, s;
      function d(h,l){ return [r.value*h*(lim.value ? 1-h/Kc : 1) - a.value*h*l, a.value*h*l - m.value*l]; }
      for (i=0;i<=3000;i++){
        if (i%10===0) out.push([i*dt,H,L]);
        var k1 = d(H,L), k2 = d(H+dt/2*k1[0],L+dt/2*k1[1]), k3 = d(H+dt/2*k2[0],L+dt/2*k2[1]), k4 = d(H+dt*k3[0],L+dt*k3[1]);
        H = Math.max(1e-3,H+dt*(k1[0]+2*k2[0]+2*k3[0]+k4[0])/6); L = Math.max(1e-3,L+dt*(k1[1]+2*k2[1]+2*k3[1]+k4[1])/6);
      }
      return out;
    }
    k.draw(function(){
      var o = run(), Hs = m.value/a.value, Ls = lim.value ? r.value*(1-Hs/100)/a.value : r.value/a.value, mx = 0, i;
      if (lim.value && Hs >= 100){ Hs = 100; Ls = 0; }
      o.forEach(function(q){ mx = Math.max(mx,q[1],q[2]); }); mx = Math.max(60,Math.ceil(mx/20)*20);
      c1.clear(); var ax = D.axes(c1,{x0:0,x1:60,y0:0,y1:mx,xl:"temps (années)",yl:"effectif",stepX:10,l:46});
      D.fn(c1,ax,function(x){ return o[Math.min(o.length-1,Math.round(x/.2))][1]; },P.amber,3);
      D.fn(c1,ax,function(x){ return o[Math.min(o.length-1,Math.round(x/.2))][2]; },P.violet,3);
      T(c1,"lièvres",ax.X(22),ax.T+8,{size:12,align:"left",color:P.amber}); T(c1,"lynx",ax.X(36),ax.T+8,{size:12,align:"left",color:P.violet});
      c2.clear(); var bx = D.axes(c2,{x0:0,x1:mx,y0:0,y1:mx,xl:"lièvres",yl:"lynx",l:46,stepX:Math.max(20,mx/5),stepY:Math.max(20,mx/5)});
      var g = c2.ctx; g.save(); g.strokeStyle = P.teal; g.lineWidth = 2; g.beginPath(); o.forEach(function(q,j){ if (j) g.lineTo(bx.X(q[1]),bx.Y(q[2])); else g.moveTo(bx.X(q[1]),bx.Y(q[2])); }); g.stroke(); g.restore();
      D.dot(c2,bx.X(Math.min(mx,Hs)),bx.Y(Math.min(mx,Ls)),5,P.red);
      /* période : écart entre deux maxima de lièvres */
      var pk = []; for (i=2;i<o.length-1;i++) if (o[i][1]>o[i-1][1] && o[i][1]>=o[i+1][1] && o[i][1]>Hs*1.05) pk.push(o[i][0]);
      var per = pk.length>=2 ? pk[1]-pk[0] : null, last = o[o.length-1], gone = last[2]<.5 || (lim.value && m.value/a.value>=100);
      ro.set(0,S.fmt(Hs,0)); ro.set(1,S.fmt(Ls,0)); ro.set(2, per ? S.fmt(per,1)+" ans" : "—");
      var amort = pk.length>=2 && (o[o.length-1][1]-Hs)<Hs*.05;
      ro.set(3, gone ? "lynx disparus" : lim.value && (Math.abs(last[1]-Hs)<Hs*.05) ? "équilibre stable" : "oscillations");
      nt.set(gone ? "La nourriture des lièvres est trop limitée pour faire vivre des lynx : les prédateurs disparaissent." : lim.value ? "Avec une nourriture limitée, les oscillations s'amortissent et les deux populations tendent vers un équilibre (point rouge)." : "Sans limite de nourriture, les cycles se répètent indéfiniment autour de l'équilibre (point rouge). Le maximum des lynx suit celui des lièvres.","ok");
    });
  }
});

/* ===== 3 · Mini-écosystème en bocal ===== */
SFA.sim({
  id:"b3-c09-bocal", ch:"c09", tag:"Défi",
  titre:"Un écosystème en bocal : équilibre ou effondrement ?",
  resume:"Plantes, animaux, lumière : peut-on fermer un bocal et le laisser vivre un mois ?",
  but:"Règle la masse de plantes, le nombre d'escargots et l'éclairage, puis fais défiler les jours (ou lance le film). Défi : garde tous les animaux en vie pendant 30 jours.",
  aRetenir:"Un bocal fermé échange de l'énergie (lumière) mais pas de matière : pour durer, la photosynthèse des plantes doit produire autant de O₂ que la respiration de tous les êtres vivants en consomme. Trop d'animaux, trop peu de plantes ou trop peu de lumière : le dioxygène s'épuise et les animaux meurent.",
  piege:"Les plantes respirent aussi, jour et nuit. Et l'équilibre n'est pas figé : un léger déséquilibre s'accumule jour après jour. (Modèle très simplifié : CO₂ supposé non limitant, nourriture non modélisée, plantes toujours vivantes.)",
  build:function(k,S){
    var cj = k.canvas(0,{ratio:.74}), c1 = k.canvas(190), c2 = k.canvas(110);
    var pl = k.slider("Plantes (masse)", 5, 60, 1, 24, "g");
    var an = k.slider("Animaux (escargots)", 0, 20, 1, 5, "");
    var li = k.slider("Intensité lumineuse", 10, 100, 5, 70, "%");
    var ph = k.slider("Heures d'éclairage par jour", 0, 24, 1, 12, "h");
    var dy = k.slider("Jour affiché", 0, 30, 1, 0, "j");
    var ro = k.readouts(["O₂ produit par jour (brut)","O₂ consommé par jour","Bilan par jour","Issue après 30 jours"]);
    var nt = k.note("","");
    var bub=[], seed=9, play=false;
    function rnd(){ seed=(seed*16807)%2147483647; return seed/2147483647; }
    k.button("Lancer le film (30 jours)", function(){ if (dy.value>=30) dy.set(0); play=!play; lp.play(); }, true);
    var lp = k.loop(function(dt){ if (play){ var nd=dy.value+dt*2.2; if (nd>=30){ nd=30; play=false; } dy.set(nd); }
      var on = (li.value>0 && ph.value>0); if (on && rnd()<dt*pl.value*.25) bub.push({x:.28+rnd()*.44,y:.58,a:0});
      bub.forEach(function(b){ b.a+=dt; b.y-=dt*.12; b.x+=Math.sin(b.a*4+b.x*10)*.0007; }); bub=bub.filter(function(b){ return b.y>.2 && b.a<5; }); k.redraw(); }); lp.play();
    var VG = 2000, TOT = .2094*VG;
    function f(l){ return 1.3*l/(l+30); }
    function run(){
      var o2 = TOT, n = an.value, out = [], gross = pl.value*.9*f(li.value), resp = pl.value*.1, i;
      for (i=0;i<=720;i++){
        var hrs = i%24, on = hrs < ph.value, dO = (on ? gross : 0) - resp - n*1.5;
        if (i%24===0) out.push([i/24,o2/VG*100,n]);
        o2 = Math.max(0,Math.min(.35*VG,o2 + dO)); if (o2/VG*100 < 12) n = Math.max(0,n*(1-.03)); 
      }
      return out;
    }
    function scene(o2d,nd){
      var g=cj.ctx, W=cj.W, H=cj.H, tt=Date.now()/1000; cj.clear();
      var bgc=g.createLinearGradient(0,0,0,H); bgc.addColorStop(0,"#eef3f8"); bgc.addColorStop(1,"#dfe8f0"); g.fillStyle=bgc; g.fillRect(0,0,W,H);
      g.fillStyle="#b9a182"; g.fillRect(0,H*.92,W,H*.08);
      var jx=W*.24, jw=W*.52, jy=H*.2, jh=H*.7, k1=Math.max(0,Math.min(1,(o2d-8)/13));
      /* lampe */
      var Lv=li.value/100*(ph.value>0?1:0); g.fillStyle="#6b7686"; g.fillRect(W*.43,H*.02,W*.14,6); g.fillStyle="#6b7686"; g.beginPath(); g.moveTo(W*.4,H*.02+6); g.lineTo(W*.6,H*.02+6); g.lineTo(W*.56,H*.1); g.lineTo(W*.44,H*.1); g.closePath(); g.fill();
      if (Lv>0){ var bm=g.createLinearGradient(0,H*.1,0,H*.7); bm.addColorStop(0,"rgba(255,235,140,"+(.55*Lv)+")"); bm.addColorStop(1,"rgba(255,235,140,0)"); g.fillStyle=bm; g.beginPath(); g.moveTo(W*.44,H*.1); g.lineTo(W*.56,H*.1); g.lineTo(jx+jw,H*.8); g.lineTo(jx,H*.8); g.closePath(); g.fill(); }
      D.glow(cj,W*.5,H*.1,40,"#f4c542",.15+.55*Lv);
      D.label(cj,Lv>0?"lumière "+li.value+" % · "+ph.value+" h/jour":"lampe éteinte",W*.5,H*.015+0,{size:10.5,color:P.ink,base:"top"});
      /* air du bocal */
      g.save(); D.rrect(cj,jx,jy,jw,jh,18); g.clip(); g.fillStyle="rgba(190,225,245,"+(.3+.2*k1)+")"; g.fillRect(jx,jy,jw,jh); if (k1<.55){ g.fillStyle="rgba(110,95,70,"+(.45*(1-k1/.55))+")"; g.fillRect(jx,jy,jw,jh); }
      g.fillStyle="#8a6a45"; g.fillRect(jx,jy+jh*.82,jw,jh*.18); g.fillStyle="#6f5434"; for (var i=0;i<14;i++){ g.beginPath(); g.arc(jx+((i*.071+.05)%1)*jw,jy+jh*(.86+(i%3)*.05),2.5,0,6.3); g.fill(); }
      /* plantes */
      var np=Math.max(1,Math.round(pl.value/8));
      for (i=0;i<np;i++){ var px=jx+jw*(.12+.76*(i+.5)/np), ph2=jh*(.28+.3*((i*37)%5)/5); g.strokeStyle="#3f8f4a"; g.lineWidth=3; g.beginPath(); g.moveTo(px,jy+jh*.82); g.quadraticCurveTo(px+Math.sin(tt+i)*3,jy+jh*.82-ph2*.6,px,jy+jh*.82-ph2); g.stroke();
        for (var q=0;q<4;q++){ var yy=jy+jh*.82-ph2*(q+1)/4.6, sd=q%2?1:-1; g.fillStyle=q%2?"#4ea65b":"#3a8f4f"; g.beginPath(); g.ellipse(px+sd*11,yy,12,5,sd*-.5,0,6.3); g.fill(); } }
      /* escargots */
      for (i=0;i<an.value;i++){ var alive=i<nd, sx=jx+jw*.1+((i*0.137+.05)%.8)*jw+(alive?Math.sin(tt*.4+i)*6:0), sy=jy+jh*.82+4; g.globalAlpha=alive?1:.35;
        g.fillStyle=alive?"#d9b383":"#999"; g.beginPath(); g.ellipse(sx,sy,9,3.2,0,0,6.3); g.fill(); g.fillStyle=alive?"#b9783d":"#888"; g.beginPath(); g.arc(sx-2,sy-5,6,0,6.3); g.fill(); g.strokeStyle="#6b3f17"; g.lineWidth=1; g.beginPath(); g.arc(sx-2,sy-5,3.2,0,5); g.stroke(); g.globalAlpha=1; }
      bub.forEach(function(b){ g.globalAlpha=.8; g.beginPath(); g.arc(jx+(b.x-.24)/.52*jw*.0+b.x*W*1-jx*0,jy+(b.y-.2)/.7*jh*0+b.y*H,2.6,0,6.3); g.strokeStyle=P.acc; g.lineWidth=1.3; g.stroke(); g.globalAlpha=1; });
      g.restore();
      D.rrect(cj,jx,jy,jw,jh,18); g.strokeStyle="#7fa3bd"; g.lineWidth=3; g.stroke(); g.fillStyle="#8b5a2b"; D.rrect(cj,jx+jw*.2,jy-12,jw*.6,16,5); g.fill();
      /* jauge O2 */
      var gx=W-34, gt=H*.2, gh=H*.62; D.rrect(cj,gx,gt,14,gh,7); g.fillStyle="#fff"; g.fill(); g.strokeStyle="#aab4c1"; g.lineWidth=1.5; g.stroke();
      var fh=gh*Math.min(1,o2d/30); g.save(); D.rrect(cj,gx,gt,14,gh,7); g.clip(); g.fillStyle=o2d<12?P.red:P.acc; g.fillRect(gx,gt+gh-fh,14,fh); g.restore();
      g.strokeStyle=P.red; g.lineWidth=2; g.beginPath(); g.moveTo(gx-6,gt+gh*(1-12/30)); g.lineTo(gx+20,gt+gh*(1-12/30)); g.stroke();
      D.text(cj,"O₂",gx+7,gt-10,{size:11,color:P.ink}); D.text(cj,S.fmt(o2d,1)+" %",gx+7,gt+gh+12,{size:11,color:o2d<12?P.red:P.ink}); D.text(cj,"12 %",gx-12,gt+gh*(1-12/30),{size:10.5,color:P.red,align:"right"});
      D.label(cj,"jour "+Math.round(dy.value)+" · "+nd+" / "+an.value+" escargots vivants",10,H-12,{size:11.5,color:nd<an.value?P.red:P.green,align:"left"});
    }
    k.draw(function(){
      var o = run(), g1 = pl.value*.9*f(li.value)*ph.value, rp = pl.value*.1*24, ra = an.value*1.5*24, last = o[o.length-1];
      var di = Math.max(0,Math.min(29,Math.floor(dy.value))), o2d = o[di][1]+(o[Math.min(30,di+1)][1]-o[di][1])*(dy.value-di), nd = Math.round(o[Math.min(30,Math.round(dy.value))][2]);
      scene(o2d,nd);
      c1.clear(); var ax = D.axes(c1,{x0:0,x1:30,y0:0,y1:35,xl:"jour",yl:"O₂ dans l'air (%)",stepX:5,stepY:10,l:50});
      c1.ctx.fillStyle = "rgba(180,35,24,.09)"; c1.ctx.fillRect(ax.L,ax.Y(12),ax.R-ax.L,ax.Y(0)-ax.Y(12)); T(c1,"zone mortelle (< 12 %)",ax.R-4,ax.Y(6),{size:12,align:"right",color:P.red});
      D.fn(c1,ax,function(x){ var j = Math.min(29,Math.floor(x)), f = x-j; return o[j][1]+(o[j+1][1]-o[j][1])*f; },P.acc,3);
      c2.clear(); var bx = D.axes(c2,{x0:0,x1:30,y0:0,y1:Math.max(5,an.value+1),xl:"jour",yl:"animaux",stepX:5,l:50});
      D.fn(c2,bx,function(x){ var j = Math.min(29,Math.floor(x)), f = x-j; return o[j][2]+(o[j+1][2]-o[j][2])*f; },P.violet,3);
      var net = g1-rp-ra;
      ro.set(0,S.fmt(g1,0)+" mL"); ro.set(1,S.fmt(rp+ra,0)+" mL"); ro.set(2,(net>=0?"+":"")+S.fmt(net,0)+" mL"); ro.set(3, last[2]<an.value*.5 ? "effondrement ("+S.fmt(last[2],0)+" animaux)" : last[2]<an.value ? "pertes ("+S.fmt(last[2],0)+" animaux)" : "équilibre");
      nt.set(an.value===0 ? "Sans animaux, les plantes seules produisent un excédent de O₂ : rien ne le consomme." : last[2]<an.value ? "Effondrement : le O₂ passe sous 12 % et des animaux meurent. Ajoute des plantes, de la lumière ou retire des animaux." : net<-20 ? "Bilan négatif : le O₂ baisse chaque jour, l'effondrement n'est qu'une question de temps." : "L'équilibre tient 30 jours : la photosynthèse compense la respiration de tous.", last[2]<an.value ? "warn" : "ok");
    });
  }
});

/* ===== 4 · Croissance d'une population de levures ===== */
SFA.sim({
  id:"b3-c09-croissance-levures", ch:"c09", tag:"Modèle chiffré",
  titre:"Croissance d'une population de levures : sucre limité",
  resume:"Une population qui explose, puis plafonne quand le sucre manque. Compte les levures au microscope.",
  but:"Le fermenteur contient de l'eau sucrée et quelques levures, à la température choisie (48 h en accéléré). Au microscope, une goutte est posée sur une cellule de comptage : le rectangle encadré contient 0,01 mm³, donc chaque levure comptée dedans vaut 0,1 million par mL. Regarde le liquide se troubler, les bulles de CO₂ sortir, le sucre baisser. Règle le sucre de départ, la température et la population initiale ; glisse sur le graphique pour revenir à un instant.",
  aRetenir:"Une population croît d'abord de façon exponentielle (chaque levure bourgeonne et en produit d'autres), puis ralentit quand les ressources se raréfient et atteint un plafond : la capacité du milieu. Cette capacité dépend des ressources (ici le sucre) ; la vitesse dépend de la température (optimum vers 35 °C ; au-delà de 40 °C environ, les levures ne se multiplient plus). Sans sucre, la population finit par diminuer.",
  piege:"Le plafond n'est pas « la fin de la reproduction » : naissances et morts s'équilibrent un moment, puis les morts l'emportent quand le sucre est épuisé. En échelle linéaire, la phase exponentielle ressemble à un coude ; en échelle logarithmique, c'est une droite. (Modèle simplifié : rendement de 2 millions de levures par mL pour 1 g/L de sucre, mortalité 2 % par heure.)",
  build:function(k,S){
    var D = window.B6S, F = window.B3F, mob = window.innerWidth < 760;
    var c = k.canvas(0, {ratio: mob ? Math.min(1.55, 610 / Math.max(300, window.innerWidth - 56)) : 1.0});
    var T = 0, tH = 0, hold = 0, auto = true, scrub = false, R = null, gx = null, bub = [], trap = [];
    function restart(){ R = run(); tH = 0; hold = 0; auto = true; }
    var s0 = k.slider("Sucre au départ", 1, 20, 1, 10, "g/L", restart);
    var tp = k.slider("Température", 10, 45, 1, 30, "°C", restart);
    var n0 = k.slider("Population de départ", .1, 2, .1, .2, "million/mL", restart);
    var lg = k.toggle("Échelle logarithmique (population)", false);
    k.button("▶ Rejouer", function(){ restart(); });
    var ro = k.readouts(["Capacité du milieu (théorique)","Maximum atteint","Temps pour doubler (début)"]);
    var nt = k.note("","");
    var Y = 2, KS = .5, DR = .02;
    function run(){
      var N = n0.value, Sg = s0.value, mu0 = .55*growT(tp.value), dt = .05, out = [], i, Dd = 0;
      for (i=0;i<=960;i++){
        var mu = mu0*Sg/(KS+Sg); if (i%4===0) out.push([i*dt,N,Sg,mu,Dd]);
        var dN = (mu-DR)*N, dS = -mu*N/Y;
        Dd += DR*N*dt; N = Math.max(1e-6,N+dt*dN); Sg = Math.max(0,Sg+dt*dS);
      }
      var mx = 0, tm = 0; out.forEach(function(q){ if (q[1] > mx){ mx = q[1]; tm = q[0]; } });
      return {out:out, mu0:mu0, max:mx, tmax:tm};
    }
    /* effet de la température sur la multiplication des levures (propre à cette simulation) : optimum vers 35 °C, arrêt vers 42 °C */
    function growT(t){ return t <= 35 ? Math.pow(2, (t - 35) / 10) : Math.max(0, 1 - Math.pow((t - 35) / 7, 2)); }
    R = run();
    function at(t){ var f = Math.max(0, Math.min(R.out.length - 1.001, t / 0.2)), i = Math.floor(f), q = f - i, a = R.out[i], b = R.out[i + 1]; return [t, a[1] + (b[1] - a[1]) * q, a[2] + (b[2] - a[2]) * q, a[3] + (b[3] - a[3]) * q, a[4] + (b[4] - a[4]) * q]; }
    function f1(x){ return x.toFixed(1).replace(".", ","); }
    var GEO = null;
    function hash(i){ var x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
    c.cv.style.touchAction = "pan-y";
    c.pointer(function(t, p){
      if (!gx) return; var inG = p.x > gx.L - 8 && p.x < gx.R + 8 && p.y > gx.T - 8 && p.y < gx.B + 14;
      if (t === "move"){ c.cv.style.cursor = inG ? "ew-resize" : "default"; return; }
      if (t === "down" && inG){ scrub = true; auto = false; }
      if ((t === "down" || t === "drag") && scrub){ tH = Math.max(0, Math.min(48, (p.x - gx.L) / (gx.R - gx.L) * 48)); k.redraw(); }
      if (t === "up") scrub = false;
    });
    function bench(ctx, W, H, by){
      var g = ctx.createLinearGradient(0, 0, 0, by); g.addColorStop(0, "#eef2f6"); g.addColorStop(1, "#dce3ea"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, by);
      ctx.strokeStyle = "rgba(255,255,255,.7)"; ctx.lineWidth = 1; for (var y = by - 40; y > 0; y -= 40){ ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
      for (var x = 20; x < W; x += 40){ ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, by); ctx.stroke(); }
      var gb = ctx.createLinearGradient(0, by, 0, H); gb.addColorStop(0, "#c9d1da"); gb.addColorStop(0.06, "#eef1f5"); gb.addColorStop(1, "#d3dae2"); ctx.fillStyle = gb; ctx.fillRect(0, by, W, H - by);
    }
    function flask(ctx, x, y, w, h, st){
      /* plaque chauffante */
      var ph = h * 0.12, py = y + h; D.shadow(ctx, x, py + ph + 3, w * 0.7, 7, 0.3);
      var gp = ctx.createLinearGradient(0, py, 0, py + ph); gp.addColorStop(0, "#f1f3f6"); gp.addColorStop(1, "#aab3be"); ctx.fillStyle = gp; D.rr(ctx, x - w * 0.62, py, w * 1.24, ph, 6); ctx.fill();
      ctx.fillStyle = "#13261d"; D.rr(ctx, x - w * 0.3, py + ph * 0.22, w * 0.6, ph * 0.56, 3); ctx.fill();
      D.T(ctx, tp.value + " °C", x, py + ph * 0.5 + 0.5, {s: 12, w: 800, c: "#7ef0b8", mono: true});
      if (tp.value > 36){ ctx.fillStyle = "rgba(255,110,60," + Math.min(0.5, (tp.value - 36) / 18) + ")"; ctx.fillRect(x - w * 0.6, py - 2, w * 1.2, 3); }
      /* erlenmeyer */
      var nw = w * 0.22, nh = h * 0.3, bx = x - w / 2, path = function(){ ctx.beginPath(); ctx.moveTo(x - nw / 2, y); ctx.lineTo(x - nw / 2, y + nh); ctx.lineTo(bx, py - 6); ctx.quadraticCurveTo(bx, py, bx + 8, py); ctx.lineTo(bx + w - 8, py); ctx.quadraticCurveTo(bx + w, py, bx + w, py - 6); ctx.lineTo(x + nw / 2, y + nh); ctx.lineTo(x + nw / 2, y); ctx.closePath(); };
      var lv = y + nh + (h - nh) * 0.32;
      ctx.save(); path(); ctx.clip();
      var turb = Math.min(1, st.N / 30), gl = ctx.createLinearGradient(bx, 0, bx + w, 0);
      gl.addColorStop(0, "rgba(" + Math.round(236 - 20 * turb) + "," + Math.round(214 - 30 * turb) + "," + Math.round(140 - 10 * turb) + "," + (0.55 + 0.4 * turb) + ")"); gl.addColorStop(0.4, "rgba(250,236,180," + (0.45 + 0.45 * turb) + ")"); gl.addColorStop(1, "rgba(205,180,110," + (0.6 + 0.35 * turb) + ")");
      ctx.fillStyle = gl; ctx.fillRect(bx, lv, w, py - lv);
      ctx.fillStyle = "rgba(255,250,235," + (0.15 + 0.5 * turb) + ")"; ctx.fillRect(bx, lv, w, 3);
      bub.forEach(function(b){ ctx.strokeStyle = "rgba(255,255,255,.85)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(bx + b.x * w, b.y, b.r, 0, 6.2832); ctx.stroke(); });
      ctx.restore();
      var gg = ctx.createLinearGradient(bx, 0, bx + w, 0); gg.addColorStop(0, "rgba(255,255,255,.55)"); gg.addColorStop(0.12, "rgba(255,255,255,.08)"); gg.addColorStop(0.85, "rgba(255,255,255,.05)"); gg.addColorStop(1, "rgba(255,255,255,.45)");
      path(); ctx.fillStyle = gg; ctx.fill(); ctx.strokeStyle = "rgba(110,130,150,.8)"; ctx.lineWidth = 1.6; ctx.stroke();
      /* bouchon et tube vers le flacon laveur */
      ctx.fillStyle = "#8a6a4a"; D.rr(ctx, x - nw * 0.62, y - 10, nw * 1.24, 14, 3); ctx.fill();
      return {lv: lv, bx: bx, py: py, top: y - 10};
    }
    function trapJar(ctx, x, y, w, h, fx, fy){
      var sg = x > fx ? 1 : -1;
      D.shadow(ctx, x, y + h + 3, w * 0.7, 5, 0.3);
      ctx.strokeStyle = "rgba(120,130,140,.9)"; ctx.lineWidth = 3; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(fx, fy); ctx.lineTo(fx, fy - 8); ctx.quadraticCurveTo(fx, fy - 18, fx + 12 * sg, fy - 18); ctx.lineTo(x - 10 * sg, fy - 18); ctx.quadraticCurveTo(x, fy - 18, x, fy - 8); ctx.lineTo(x, y + h - 10); ctx.stroke();
      var wl = y + h * 0.3; ctx.fillStyle = "rgba(140,195,235,.5)"; ctx.fillRect(x - w / 2 + 2, wl, w - 4, y + h - wl - 2);
      trap.forEach(function(b){ ctx.fillStyle = "rgba(255,255,255,.9)"; ctx.beginPath(); ctx.arc(x + b.x, b.y, b.r, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "rgba(90,140,190,.6)"; ctx.lineWidth = 0.8; ctx.stroke(); });
      var gg = ctx.createLinearGradient(x - w / 2, 0, x + w / 2, 0); gg.addColorStop(0, "rgba(255,255,255,.5)"); gg.addColorStop(0.2, "rgba(255,255,255,.05)"); gg.addColorStop(1, "rgba(255,255,255,.35)");
      D.rr(ctx, x - w / 2, y, w, h, 6); ctx.fillStyle = gg; ctx.fill(); ctx.strokeStyle = "rgba(110,130,150,.8)"; ctx.lineWidth = 1.5; ctx.stroke();
      return wl;
    }
    function scope(ctx, x, y, r, st){
      D.shadow(ctx, x + 5, y + r + 8, r * 0.8, 9, 0.3);
      ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.clip();
      var g = ctx.createRadialGradient(x, y, r * 0.2, x, y, r); g.addColorStop(0, "#fbf8ee"); g.addColorStop(0.85, "#efe8d4"); g.addColorStop(1, "#cbbf9c"); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
      /* quadrillage de la cellule de comptage */
      var gw = r * 1.1, gh = r * 0.88, gx0 = x - gw / 2, gy0 = y - gh / 2;
      ctx.strokeStyle = "rgba(70,80,100,.4)"; ctx.lineWidth = 1; for (var i = -6; i <= 6; i++){ ctx.beginPath(); ctx.moveTo(x + i * gw / 5, y - r); ctx.lineTo(x + i * gw / 5, y + r); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x - r, y + i * gh / 4); ctx.lineTo(x + r, y + i * gh / 4); ctx.stroke(); }
      ctx.strokeStyle = "rgba(50,60,80,.8)"; ctx.lineWidth = 1.2; [-4, 0, 4].forEach(function(o){ ctx.strokeRect(gx0 - o, gy0 - o, gw + 2 * o, gh + 2 * o); });
      /* levures : même densité dans le rectangle et autour ; n vivantes et nD mortes dans le rectangle */
      var nIn = Math.round(st.N * 10), nDead = Math.round(st.Dd * 10), cr0 = Math.max(2.4, r * 0.026), grow = st.mu > 0.02, ratio = (Math.PI * r * r - gw * gh) / (gw * gh);
      function cells(nRect, seed, dead){
        var nOut = Math.round(nRect * ratio), k1 = 0, placed = 0;
        for (k1 = 0; placed < nRect && k1 < nRect * 2 + 10; k1++){ var px = gx0 + cr0 + hash(seed + k1 * 2) * (gw - 2 * cr0), py = gy0 + cr0 + hash(seed + k1 * 2 + 1) * (gh - 2 * cr0); placed++; cell(px, py, seed + k1, dead); }
        placed = 0;
        for (k1 = 0; placed < nOut && k1 < nOut * 4 + 40; k1++){ var qx = x - r + hash(seed + 90000 + k1 * 2) * 2 * r, qy = y - r + hash(seed + 90001 + k1 * 2) * 2 * r;
          if (qx > gx0 && qx < gx0 + gw && qy > gy0 && qy < gy0 + gh) continue; if (Math.hypot(qx - x, qy - y) > r + cr0) continue; placed++; cell(qx, qy, seed + 50000 + k1, dead); }
      }
      function cell(px, py, id, dead){
        var cr = cr0 * (0.75 + 0.5 * hash(id + 911)), an = hash(id + 3) * 3;
        ctx.fillStyle = dead ? "#5c6370" : "#e2cd9c"; ctx.beginPath(); ctx.ellipse(px, py, cr, cr * 0.82, an, 0, 6.2832); ctx.fill();
        ctx.strokeStyle = dead ? "rgba(40,44,52,.7)" : "rgba(150,122,70,.75)"; ctx.lineWidth = 0.8; ctx.stroke();
        if (!dead){ ctx.fillStyle = "rgba(255,252,240,.85)"; ctx.beginPath(); ctx.arc(px - cr * 0.3, py - cr * 0.3, cr * 0.32, 0, 6.2832); ctx.fill();
          if (grow && hash(id + 333) < 0.4){ var bs = ((T * 0.6 + hash(id + 77)) % 1) * 0.6, ba = hash(id + 5) * 6.28; ctx.fillStyle = "#ecdcb2"; ctx.beginPath(); ctx.arc(px + Math.cos(ba) * cr * (0.95 + bs * 0.4), py + Math.sin(ba) * cr * (0.95 + bs * 0.4), cr * (0.25 + bs * 0.7), 0, 6.2832); ctx.fill(); ctx.strokeStyle = "rgba(150,122,70,.7)"; ctx.stroke(); } }
      }
      cells(nDead, 7000, true); cells(nIn, 1, false);
      /* légende dans le zoom */
      var lw = D.tw(ctx, "vivante", 12, 800) + D.tw(ctx, "morte", 12, 800) + 60, lx0 = x - lw / 2, ly0 = y + r * 0.66;
      ctx.fillStyle = "rgba(255,255,255,.9)"; D.rr(ctx, lx0, ly0 - 11, lw, 22, 11); ctx.fill();
      ctx.fillStyle = "#e2cd9c"; ctx.beginPath(); ctx.arc(lx0 + 13, ly0, 5, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "rgba(150,122,70,.9)"; ctx.stroke(); D.T(ctx, "vivante", lx0 + 22, ly0 + 0.5, {s: 12, w: 800, c: "#2b3644", a: "left"});
      var lx2 = lx0 + 34 + D.tw(ctx, "vivante", 12, 800); ctx.fillStyle = "#5c6370"; ctx.beginPath(); ctx.arc(lx2 + 6, ly0, 5, 0, 6.2832); ctx.fill(); D.T(ctx, "morte", lx2 + 15, ly0 + 0.5, {s: 12, w: 800, c: "#2b3644", a: "left"});
      ctx.restore();
      ctx.strokeStyle = "#3d454f"; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(x, y, r + 2, 0, 6.2832); ctx.stroke();
      return {gx0: gx0, gy0: gy0, gw: gw, gh: gh, nIn: nIn, nDead: nDead};
    }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, st0 = at(tH), st = {N: st0[1], S: st0[2], mu: st0[3], Dd: st0[4]};
      c.clear();
      var gH = mob ? 166 : 166, gy = H - gH - (mob ? 10 : 6), by = gy - (mob ? 14 : 16);
      bench(ctx, W, H, by - 30);
      /* fermenteur et flacon laveur */
      var fw = mob ? W * 0.4 : W * 0.36, fh = mob ? (by - 168) * 1.0 : by * 0.66, fx = mob ? W * 0.33 : W * 0.2, fy = by - fh - fh * 0.12 - 4;
      var FL = flask(ctx, fx, fy, fw, fh, st);
      var tw = mob ? 40 : 54, th = mob ? 60 : 96, tx = mob ? 26 : fx + fw * 0.5 + 58, ty = by - th - 4; GEO = {lv: FL.lv, py: FL.py, ty: ty, th: th};
      trapJar(ctx, tx, ty, tw, th, fx, FL.top);
      D.T(ctx, "CO₂", mob ? tx : tx - tw / 2 - 6, mob ? ty - 30 : ty + 10, {s: 12, w: 800, c: "#3d4b5e", a: mob ? "center" : "right"});
      /* étiquette du fermenteur : sucre restant */
      D.tag(ctx, "sucre : " + S.fmt(st.S, 1) + " g/L", fx, FL.lv + (FL.py - FL.lv) * 0.45, {s: 12, c: "#7a5208"});
      /* microscope */
      var mr = mob ? W * 0.25 : Math.min(W * 0.24, (by - 40) * 0.42), mx = W - mr - (mob ? 10 : 20), my = mob ? 84 + mr : 14 + mr + 24;
      ctx.strokeStyle = "rgba(29,42,58,.4)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(fx + fw * 0.3, FL.lv + 20); ctx.lineTo(mx - mr * 0.96, my + mr * 0.25); ctx.stroke();
      var sc = scope(ctx, mx, my, mr, st);
      var cap1 = sc.nIn + " levures vivantes dans 0,01 mm³", cap2 = "→ " + f1(sc.nIn / 10) + " millions par mL"; F.lab(ctx, mob ? sc.nIn + " vivantes / 0,01 mm³" : cap1, mx, my + mr + 16, {s: 13}); F.lab(ctx, cap2, mx, my + mr + 42, {s: 13, c: "#1f6a42"});
      /* chiffres en grand */
      var cw = mob ? W * 0.5 - 14 : W - 2 * mr - 60;
      D.card(ctx, 10, 10, mob ? W - 20 : 236, mob ? 64 : 92, {r: 12, fill: "rgba(255,255,255,.94)", stroke: false});
      D.T(ctx, "t = " + S.fmt(tH, 0) + " h", 22, mob ? 30 : 32, {s: 24, w: 800, c: "#13233a", a: "left"});
      D.T(ctx, f1(sc.nIn / 10) + " millions/mL", mob ? W - 22 : 22, mob ? 30 : 60, {s: 18, w: 800, c: "#2e7d4f", a: mob ? "right" : "left"});
      D.T(ctx, sc.nIn + " vivantes · " + sc.nDead + " mortes", 22, mob ? 56 : 84, {s: 13, w: 700, c: "#3d4b5e", a: "left"});
      /* graphique (on peut glisser) */
      var L = mob ? 42 : 48, Rr = W - 14, Tt = gy + 46, Bb = gy + gH - 22; gx = {L: L, R: Rr, T: Tt, B: Bb};
      D.card(ctx, 8, gy, W - 16, gH, {r: 10, fill: "rgba(255,255,255,.95)", stroke: false});
      var Kc = n0.value + Y * s0.value, o = R.out, ymax = Math.max(5, Math.ceil(Math.max(Kc, R.max) * 1.08 / 5) * 5), lgv = lg.value;
      var X = function(t){ return L + t / 48 * (Rr - L); }, Yf = lgv ? function(v){ return Bb - (Math.log10(Math.max(0.05, v)) + 1.3) / (Math.log10(ymax) + 1.3) * (Bb - Tt); } : function(v){ return Bb - v / ymax * (Bb - Tt); };
      ctx.strokeStyle = "#e3e7ed"; ctx.lineWidth = 1; for (var tt = 0; tt <= 48; tt += 8){ ctx.beginPath(); ctx.moveTo(X(tt), Tt); ctx.lineTo(X(tt), Bb); ctx.stroke(); D.T(ctx, tt + (tt === 48 ? " h" : ""), X(tt), Bb + 10, {s: 12, w: 700, c: "#5f6b7a"}); }
      (lgv ? [0.1, 1, 10] : [0, 10, 20, 30, 40].filter(function(v){ return v <= ymax; })).forEach(function(v){ if (lgv && v > ymax) return; D.T(ctx, S.fmt(v, v < 1 ? 1 : 0), L - 5, Yf(v), {s: 12, w: 700, c: "#5f6b7a", a: "right"}); });
      D.T(ctx, "population (millions/mL)" + (lgv ? ", échelle log." : ""), L + 4, gy + 11, {s: 12, w: 800, c: "#2e7d4f", a: "left"});
      if (!mob) D.T(ctx, "glisse pour choisir l'instant", Rr, gy + 11, {s: 12, w: 700, c: "#5f6b7a", a: "right"});
      ctx.save(); ctx.setLineDash([5, 4]); ctx.strokeStyle = "#8a95a3"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(L, Yf(Kc)); ctx.lineTo(Rr, Yf(Kc)); ctx.stroke(); ctx.restore();
      /* sucre (aire dorée, échelle à droite implicite : 0 → sucre de départ) */
      ctx.fillStyle = "rgba(226,170,50,.18)"; ctx.beginPath(); ctx.moveTo(X(0), Bb); o.forEach(function(q){ if (q[0] <= 48) ctx.lineTo(X(q[0]), Bb - q[2] / Math.max(1, s0.value) * (Bb - Tt) * 0.5); }); ctx.lineTo(X(48), Bb); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "#2e8b57"; ctx.lineWidth = 2.6; ctx.lineJoin = "round"; ctx.beginPath(); o.forEach(function(q, i){ if (q[0] > 48) return; var xx = X(q[0]), yy = Yf(q[1]); if (i) ctx.lineTo(xx, yy); else ctx.moveTo(xx, yy); }); ctx.stroke();
      var cx = X(tH); ctx.strokeStyle = "rgba(19,35,58,.6)"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(cx, Tt - 4); ctx.lineTo(cx, Bb); ctx.stroke(); D.ball(ctx, cx, Yf(st.N), 5.5, "#2e8b57");
      F.lab(ctx, "maximum possible : " + f1(Kc) + " millions/mL", cx > (L + Rr) / 2 ? L + 8 : Rr - 4, Yf(Kc) - 13, {a: cx > (L + Rr) / 2 ? "left" : "right"});
      D.T(ctx, "sucre", X(1.2), Bb - (Bb - Tt) * 0.5 - 8, {s: 12, w: 800, c: "#9a6a10", a: "left"});
      var mu0 = R.mu0, mue = mu0 * s0.value / (KS + s0.value), td = mue > DR ? Math.LN2 / (mue - DR) : null;
      ro.set(0, S.fmt(Kc, 1) + " million/mL"); ro.set(1, S.fmt(R.max, 1) + " vers " + S.fmt(R.tmax, 0) + " h"); ro.set(2, td && td < 100 ? S.fmt(td, 1) + " h" : "pas de croissance");
      nt.set(mu0 <= DR ? (tp.value > 35 ? "À " + tp.value + " °C, il fait trop chaud : les levures ne se multiplient plus (arrêt vers 42 °C) et la population ne fait que diminuer." : "Il fait trop froid : les levures ne se multiplient presque pas.") : (tp.value > 37 ? "Au-delà de 35 °C, la chaleur freine les levures (arrêt vers 42 °C). " : "") + "Au début, la population double toutes les " + S.fmt(td, 1) + " h (phase exponentielle). Capacité du milieu ≈ population de départ + 2 × sucre = " + S.fmt(Kc, 1) + " millions/mL ; le maximum réellement atteint (" + S.fmt(R.max, 1) + " vers " + S.fmt(R.tmax, 0) + " h) est un peu plus bas, car des levures meurent pendant la croissance. Une fois le sucre épuisé, la population diminue. Plus de sucre : plafond plus haut. Plus chaud (jusqu'à ≈ 35 °C) : plafond atteint plus vite, mais pas plus haut.", "ok");
    }
    k.draw(render);
    var Lp = k.loop(function(dt){ T += dt;
      if (auto){ if (tH >= 48){ hold += dt; if (hold > 2.5){ tH = 0; hold = 0; } } else tH = Math.min(48, tH + dt * 3); }
      var st = at(tH), prod = st[3] * st[1];
      if (Math.random() < dt * Math.min(45, prod * 6)) bub.push({x: 0.25 + Math.random() * 0.5, y: 9999, r: 1.2 + Math.random() * 2.2, v: 24 + Math.random() * 24});
      if (Math.random() < dt * Math.min(18, prod * 2.5)) trap.push({x: (Math.random() - 0.5) * 6, y: 9999, r: 2.5 + Math.random() * 2.5, v: 30});
      render();
      if (!GEO) return; var lv = GEO.lv, py = GEO.py;
      bub.forEach(function(b){ if (b.y > 9000) b.y = py - 4; b.y -= b.v * dt; }); bub = bub.filter(function(b){ return b.y > lv; });
      var ty = GEO.ty, th = GEO.th, wl = ty + th * 0.3; trap.forEach(function(b){ if (b.y > 9000) b.y = ty + th - 12; b.y -= b.v * dt; }); trap = trap.filter(function(b){ return b.y > wl; });
    });
    Lp.play();
  }
});
})();
