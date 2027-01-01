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

/* ===== 1 · Eutrophisation ===== */
/* <v8 b3-c10-eutrophisation> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : un champ, une maison et un étang coupé comme un aquarium ; les engrais ruissellent, l'eau verdit, le dioxygène s'effondre la nuit et les poissons remontent le ventre en l'air */
var Q = D.Q, H = 620, CP = "#c9660f";
SFA.sim({
  id:"b3-c10-eutrophisation", ch:"c10", tag:"Modèle chiffré · tombe souvent",
  titre:"Eutrophisation d'un étang : engrais, algues, manque d'oxygène",
  resume:"Dix fois plus de phosphore : l'eau verdit, et à l'aube il ne reste plus de O₂ pour les poissons.",
  but:"Glisse la barre du phosphore (engrais, lessives) et le point de la courbe pour changer l'heure ; règle aussi la température de l'eau. Glisse la maquette pour la tourner. Quels poissons passent la nuit ?",
  aRetenir:"Les engrais et rejets riches en phosphore et azote nourrissent les algues : elles prolifèrent. Elles respirent jour et nuit ; le jour, la photosynthèse produit plus de O₂ qu'elles n'en consomment, la nuit elle s'arrête. En mourant, elles sont décomposées par des bactéries qui consomment beaucoup de O₂. Le O₂ dissous chute (surtout au petit matin), jusqu'à étouffer poissons et invertébrés sensibles. La capacité de l'eau à dissoudre O₂ diminue quand l'eau se réchauffe.",
  piege:"L'eau verte et riche en algues semble « vivante » : c'est un signe de déséquilibre. Et le danger n'est pas en plein jour mais la nuit et à l'aube, quand les algues respirent sans produire de O₂. (Relations simplifiées, valeurs d'exemple.)",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 26.6, T0 = 0, G = {}, mem = {}, drag = null, orb = Q.orbite(c);
    var ph = k.slider("Phosphore dans l'eau", 5, 200, 5, 20, "µg/L", stop), tp = k.slider("Température de l'eau", 5, 28, 1, 18, "°C", stop), hr = k.slider("Heure du jour", 0, 23, 1, 6, "h", stop);
    var demo = D.demo(k, function(){ tp.set(18); orb.remet(); drive(0); }), ro = k.readouts(["Algues (chlorophylle)", "O₂ à cette heure", "O₂ minimal, à l'aube", "Poissons"]), nt = D.note(k);
    var P = 20, x = 0, mort = [0, 0, 0], pluie = 0;      /* phosphore, heures écoulées depuis 6 h (0 à 24), poissons remontés (0 vivant, 1 mort) */
    var ES = [["truite", 6, "#d4622a"], ["gardon", 4, "#4f78a8"], ["carpe", 2, "#a87a12"]];
    function stop(){ demo.stop(); P = +ph.value; x = (+hr.value - 6 + 24) % 24 || 24; pluie = 0; }
    /* modèle : algues B, dioxygène à saturation, moyenne abaissée par la décomposition, variation jour-nuit (minimum à 6 h, maximum à 18 h) */
    function eau(p, T){ var B = 0.28 * Math.pow(p, 0.96), sat = 14.6 - 0.39 * T + 0.0057 * T * T, A = 0.12 * B, m = sat - 0.1 * B; return {B:B, sat:sat, f:function(z){ return D.clamp(m - A * Math.cos(z / 24 * 6.2832), 0, 1.4 * sat); }}; }
    /* ---- démo : tout l'état vient du temps ---- */
    function dP(t){ return t < 6.6 ? 20 : t < 18 ? D.lerp(20, 200, D.ease(D.u(t, 6.6, 9.2))) : D.lerp(200, 100, D.ease(D.u(t, 18, 19))); }
    function dx(t){ return t < 6.6 ? D.lerp(0, 24, D.u(t, 1, 6)) : t < 18 ? 12 + 12 * D.u(t, 12.9, 15.7) : 12 + 12 * D.u(t, 19.2, 21.7); }
    function drive(t){ var d0 = t < 6.6 ? 0 : t < 18 ? 6.6 : 18, i, z; P = dP(t); x = dx(t); pluie = D.u(t, 6.5, 6.9) * (1 - D.u(t, 8.8, 9.4));
      mort = ES.map(function(e, j){ for (z = d0; z <= t; z += 0.1) if (eau(dP(z), 18).f(dx(z)) < e[1]) return D.ease((t - z) / 1.3); return 0; }); if (t >= 18 && t < 19) mort = mort.map(function(m, j){ return Math.max(m, 1 - D.ease(D.u(t, 18, 19))); });
      ph.set(Math.round(P / 5) * 5); hr.set(Math.floor((x + 6) % 24)); }
    var TI = [[0, "Qui étouffe les poissons ?"],
      [3.1, [["Eau claire : "], ["assez de O₂", "#1a5fa8"]], "même la nuit, tous respirent"],
      [6.6, [["Phosphore "], ["× 10", CP], [" : l'eau verdit"]], "l'engrais nourrit les algues"],
      [9.6, [["Le soir : "], ["10,3 mg/L de O₂", "#1a5fa8"]], "le jour, les algues en produisent"],
      [12.8, "La nuit, le O₂ est consommé", "algues et bactéries respirent"],
      [18, "Moitié moins d'engrais ?"],
      [21.9, [["Le coupable : "], ["trop d'engrais", CP]], "même à moitié dose, la truite étouffe"]];
    /* graphe de la carte : graduations à 14 px */
    function graphe(ctx, o){ var q = {}, i, A; for (i in o) q[i] = o[i]; q.xt = o.xt.map(function(z){ return [z[0], null]; }); q.yt = o.yt.map(function(z){ return [z[0], null]; }); A = D.plot(ctx, q); o.xt.forEach(function(z){ D.T(ctx, z[1], A.X(z[0]), A.B + 13, {s:14, w:600, c:D.MUT}); }); o.yt.forEach(function(z){ D.T(ctx, z[1], A.L - 8, A.Y(z[0]), {s:14, w:600, c:D.MUT, a:"right"}); }); return A; }
    /* ---- gestes ---- */
    c.pointer(function(type, q){ var p = V.pt(q), A = G.A, J = G.J, hj = J && p.x > J[0] - 14 && p.x < J[1] + 14 && Math.abs(p.y - J[2]) < 17, ha = A && p.x > A.L - 12 && p.x < A.R + 12 && p.y > A.T - 10 && p.y < A.B + 20; if (orb.geste(type, p, hj || ha || p.y > 424)) return;
      if (type === "move"){ c.cv.style.cursor = hj || ha ? "ew-resize" : p.y < 424 ? "grab" : "default"; return; } if (type === "down") drag = hj ? "p" : ha ? "h" : null;
      if (drag && (type === "down" || type === "drag")){ if (demo.on) stop(); if (drag === "p") ph.set(Math.round(D.clamp((p.x - J[0]) / (J[1] - J[0]) * 200, 5, 200) / 5) * 5); else { var z = D.clamp(Math.round(A.ix(p.x)), 1, 24); hr.set((z + 6) % 24); } stop(); } if (type === "up") drag = null; });
    /* ---- maquette : a de −1,2 à 1,2 ; terre de b = −0,7 à −0,05, étang de −0,05 à 0,8, profond de 0,6 ---- */
    var a0 = -1.2, a1 = 1.2, b0 = -0.7, bp = -0.05, b1 = 0.8, pr = 0.6, nv = -0.035;
    function rnd(i, s){ var v = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return v - Math.floor(v); }
    /* vue de la maquette, réduite et recentrée si, une fois tournée, elle sortait du cadre */
    function cadre(s, W, cy, dk){ var Y = Q.vue(s, W * 0.5 + s * 0.043, cy, dk, orb), X0 = 1e9, X1 = -1e9, Y0 = 1e9, Y1 = -1e9, f, h0 = 80, h1 = 424; if (!orb.a && !orb.e) return Y; [[a0, b0, 0.06], [a1, b0, 0.34], [a0, b1, 0], [a1, b1, 0], [a0, b0, -0.74], [a1, b0, -0.74], [a0, b1, -0.74], [a1, b1, -0.74]].forEach(function(p){ var q = Y.I(p[0] * 1.04, p[1] * 1.06, p[2]); X0 = Math.min(X0, q[0]); X1 = Math.max(X1, q[0]); Y0 = Math.min(Y0, q[1]); Y1 = Math.max(Y1, q[1]); }); f = Math.min(1, (W - 8) / (X1 - X0), (h1 - h0) / (Y1 - Y0)); var cx = W * 0.5 + s * 0.043, x0 = cx + (X0 - cx) * f, x1 = cx + (X1 - cx) * f, y0 = cy + (Y0 - cy) * f, y1 = cy + (Y1 - cy) * f; return Q.vue(s * f, cx + Math.max(0, 4 - x0) - Math.max(0, x1 - W + 4), cy + Math.max(0, h0 - y0) - Math.max(0, y1 - h1), dk, orb); }
    function face(Y, L){ return L.map(function(p){ return Y.I(p[0], p[1], p[2]); }); }
    function rempli(x2, L, col){ x2.beginPath(); L.forEach(function(p, i){ x2[i ? "lineTo" : "moveTo"](p[0], p[1]); }); x2.closePath(); x2.fillStyle = col; x2.fill(); }
    /* poisson de profil, nez vers +x, longueur 1 ; f = 0 truite, 1 gardon, 2 carpe ; g = part de gris (mort) */
    function poisson(x2, f, g, w){ var col = D.mix(["#c98352", "#a9bccf", "#cf9c33"][f], "#a4a9a6", g * 0.85), dos = D.mix(["#6f5a3a", "#4d6a8a", "#8a6216"][f], "#767c7a", g * 0.85), na = D.mix(["#b9683a", "#d2553a", "#a8761c"][f], "#8d918f", g * 0.85), e = [0.125, 0.155, 0.19][f], q = 0.05 * w;
      /* bord clair, pour que le poisson se détache de l'eau verte */
      x2.save(); x2.strokeStyle = "rgba(255,255,255,.95)"; x2.fillStyle = "rgba(255,255,255,.95)"; x2.lineWidth = 0.075; x2.lineJoin = "round"; x2.beginPath(); x2.moveTo(0.17, 0); x2.quadraticCurveTo(0.08, -0.03, -0.02 + q, -0.15); x2.quadraticCurveTo(0.045 + q * 0.5, 0, -0.02 + q, 0.15); x2.quadraticCurveTo(0.08, 0.03, 0.17, 0); if (f === 2){ x2.moveTo(0.34, -e * 0.7); x2.quadraticCurveTo(0.45, -e * 1.75, 0.68, -e * 0.86); } else { x2.moveTo(0.42, -e * 0.8); x2.quadraticCurveTo(0.46, -e * 1.9, 0.58, -e * 0.9); } x2.moveTo(0.34, e * 0.6); x2.quadraticCurveTo(0.27, e * 1.7, 0.43, e * 0.85); x2.moveTo(0.60, e * 0.8); x2.quadraticCurveTo(0.53, e * 1.75, 0.68, e * 0.8); x2.moveTo(1, 0.01); x2.bezierCurveTo(0.90, -e * 0.95, 0.62, -e * 1.22, 0.14, -0.028); x2.lineTo(0.14, 0.028); x2.bezierCurveTo(0.60, e * 1.22, 0.90, e * 0.95, 1, 0.01); x2.stroke(); x2.restore();
      x2.fillStyle = na; x2.beginPath(); x2.moveTo(0.17, 0); x2.quadraticCurveTo(0.08, -0.03, -0.02 + q, -0.15); x2.quadraticCurveTo(0.045 + q * 0.5, 0, -0.02 + q, 0.15); x2.quadraticCurveTo(0.08, 0.03, 0.17, 0); x2.fill();      /* queue */
      x2.beginPath(); if (f === 2){ x2.moveTo(0.34, -e * 0.7); x2.quadraticCurveTo(0.45, -e * 1.75, 0.68, -e * 0.86); } else { x2.moveTo(0.42, -e * 0.8); x2.quadraticCurveTo(0.46, -e * 1.9, 0.58, -e * 0.9); } x2.closePath(); x2.fill(); x2.beginPath(); x2.moveTo(0.34, e * 0.6); x2.quadraticCurveTo(0.27, e * 1.7, 0.43, e * 0.85); x2.closePath(); x2.fill(); x2.beginPath(); x2.moveTo(0.60, e * 0.8); x2.quadraticCurveTo(0.53, e * 1.75, 0.68, e * 0.8); x2.closePath(); x2.fill();
      function corps(){ x2.beginPath(); x2.moveTo(1, 0.01); x2.bezierCurveTo(0.90, -e * 0.95, 0.62, -e * 1.22, 0.14, -0.028); x2.lineTo(0.14, 0.028); x2.bezierCurveTo(0.60, e * 1.22, 0.90, e * 0.95, 1, 0.01); x2.closePath(); } corps(); x2.fillStyle = D.lin(x2, 0, -e, 0, e, [[0, dos], [0.42, col], [1, D.shade(D.mix(col, "#ffffff", 0.5), 0.1)]]); x2.fill();
      x2.save(); corps(); x2.clip(); if (f === 0){ x2.fillStyle = D.rgba(D.mix("#e2574c", "#9a9f9c", g), 0.6); x2.fillRect(0.14, -0.018, 0.7, 0.034); x2.fillStyle = "rgba(50,38,26,.7)"; for (var i = 0; i < 13; i++){ x2.beginPath(); x2.arc(0.2 + i * 0.052, -0.045 - 0.03 * (i * 0.618 % 1), 0.011, 0, 6.3); x2.fill(); } } else { x2.strokeStyle = "rgba(60,50,30,.22)"; x2.lineWidth = 0.009; for (i = 0; i < 9; i++){ x2.beginPath(); x2.arc(0.18 + i * 0.065, 0, e * 0.95, -1.05, 1.05); x2.stroke(); } } x2.restore();
      x2.strokeStyle = "rgba(40,30,20,.45)"; x2.lineWidth = 0.013; x2.beginPath(); x2.arc(0.74, 0, e * 0.72, -0.9, 0.9); x2.stroke(); x2.fillStyle = "#ffffff"; x2.beginPath(); x2.arc(0.895, -e * 0.2, 0.027, 0, 6.3); x2.fill(); x2.fillStyle = "#16202c"; x2.beginPath(); x2.arc(0.90, -e * 0.2, 0.016, 0, 6.3); x2.fill(); }
    var PS = [[0, -0.66, 0.54, -0.25, 0.76, 0.12, 0.14, 0.50, 0.3], [1, 0.10, 0.60, -0.21, 0.54, 0.12, 0.12, -0.46, 1.9], [1, 0.40, 0.18, -0.16, 0.48, 0.20, 0.08, 0.40, 4.4], [2, 0.68, 0.56, -0.36, 0.78, 0.12, 0.12, 0.34, 3.4]], PM = [[-0.72, 0.42], [-0.16, 0.26], [0.10, 0.66], [0.70, 0.40]];      /* place des poissons morts, à la surface */      /* espèce, centre a, b, c, longueur, rayons a et b du tour, vitesse, phase */
    function terre(x2, Y, n){ var sol = n ? ["#3f5f33", "#4a3826", "#3c2d1e"] : ["#9fce7e", "#9a7550", "#7f5d3d"], i;
      Y.boite(x2, a0, b0, -pr, a1 - a0, bp - b0, pr, sol); for (i = 1; i < 4; i++) Y.poly(x2, [[a1, b0, -i * 0.15], [a1, bp, -i * 0.15], [a1, bp, -i * 0.15 - 0.03], [a1, b0, -i * 0.15 - 0.03]], n ? "#33261a" : "#6e4f33");
      Y.poly(x2, [[-1.14, b0 + 0.05, 0.002], [0.30, b0 + 0.05, 0.002], [0.30, -0.17, 0.002], [-1.14, -0.17, 0.002]], n ? "#4b3a29" : "#b58a5e"); for (i = 0; i < 6; i++) Y.boite(x2, -1.12, b0 + 0.065 + i * 0.08, 0, 1.40, 0.036, 0.05, n ? "#3f6a34" : "#6cab45"); }
    function decor(x2, Y, n){ Q.vue(Y.S, Y.CX, Y.CY + pr * Y.vz, n, orb).socle(x2, a0, a1, b0, b1, {sol:n ? "#3a3a36" : "#cfc7a4", ep:0.12}); terre(x2, Y, n); Y.poly(x2, [[a0, bp, -pr], [a0, b1, -pr], [a0, b1, nv], [a0, bp, nv]], n ? "#1d3f5c" : "#a9d8ee"); Y.poly(x2, [[a0, bp, -pr], [a1, bp, -pr], [a1, bp, nv], [a0, bp, nv]], n ? "#2b4250" : "#8fb3b0"); for (var i = 0; i < 26; i++) Y.disque(x2, D.lerp(a0 + 0.05, a1 - 0.05, rnd(i, 1)), D.lerp(bp + 0.08, b1 - 0.05, rnd(i, 2)), -pr, 0.018 + 0.03 * rnd(i, 3), n ? "#5b5140" : "#a98f63", 0.8);
      Y.trie(x2, [[0.52, -0.46, function(){ Y.arbre(x2, 0.47, -0.50, 0.34, 0); }], [1.08, -0.56, function(){ Y.arbre(x2, 1.10, -0.58, 0.28, 0); }], [0.84, -0.40, function(){ Y.ombre(x2, 0.86, -0.38, 0.22, 0.2); Y.maison(x2, 0.68, -0.54, 0.34, 0.28, 0.20, "#f0e2c8", {toit:"pente", lum:n ? 0.8 : 0}); }]]);
      for (i = 0; i < 9; i++){ var z = -1.1 + i * 0.045 + (i > 4 ? 1.78 : 0), h = 0.13 + 0.10 * rnd(i, 7); Y.tige(x2, [z, bp + 0.03, -0.12], [z + 0.012, bp + 0.03, h], 0.012, n ? "#3e6a45" : "#5d9a4b"); if (i % 2) Y.tige(x2, [z + 0.011, bp + 0.03, h - 0.055], [z + 0.012, bp + 0.03, h], 0.026, "#7a4b28"); } }
    function etang(ctx, Y, dk, B, O){ var g = D.clamp(B / 40, 0, 1), jour = D.clamp(Math.sin(x / 24 * 6.2832) * 3, 0, 1), ca = D.mix(D.mix("#4aaee4", "#86b83a", Math.min(1, g * 1.7)), "#5d9a2c", Math.max(0, g * 1.7 - 1)), i, u, p, w; if (dk) ca = D.mix(ca, "#0c1a2c", 0.30);
      /* plantes du fond : il leur faut de la lumière */
      for (i = 0; i < 7; i++){ var za = -1.05 + i * 0.35, zb = 0.12 + 0.5 * rnd(i, 4), hh = (0.30 + 0.1 * rnd(i, 5)) * (1 - 0.75 * g); [0, 1, 2].forEach(function(j){ var q = Y.I(za + j * 0.03, zb, -pr), r = Y.I(za + j * 0.03, zb, -pr + hh * (1 - j * 0.16)), s = Math.sin(T0 * 1.2 + i + j) * Y.S * 0.03; ctx.strokeStyle = D.mix("#2f8a4a", "#7c7a3a", g); ctx.lineWidth = Y.S * 0.022; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(q[0], q[1]); ctx.quadraticCurveTo(q[0] - s, (q[1] + r[1]) / 2, r[0] + s, r[1]); ctx.stroke(); }); }
      /* algues mortes et bactéries sur le fond */
      for (i = 0; i < Math.round(g * 46); i++){ p = Y.I(D.lerp(a0 + 0.06, a1 - 0.06, rnd(i, 11)), D.lerp(0.25, b1 - 0.05, rnd(i, 12)), -pr + 0.012); w = rnd(i, 13) * 3.1 + Math.sin(T0 * 2 + i) * 0.25; if (i % 3){ ctx.strokeStyle = "#8a3fa8"; ctx.lineWidth = Math.max(2.4, Y.S * 0.026); ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(p[0] - Math.cos(w) * Y.S * 0.018, p[1] - Math.sin(w) * Y.S * 0.010); ctx.lineTo(p[0] + Math.cos(w) * Y.S * 0.018, p[1] + Math.sin(w) * Y.S * 0.010); ctx.stroke(); } else Y.disque(ctx, D.lerp(a0 + 0.06, a1 - 0.06, rnd(i, 11)), D.lerp(0.25, b1 - 0.05, rnd(i, 12)), -pr + 0.01, 0.045, "#5f5a26", 0.8); }
      for (i = 0; i < Math.round(g * 16); i++){ u = (T0 * 0.06 + rnd(i, 21)) % 1; p = Y.I(D.lerp(a0 + 0.1, a1 - 0.1, rnd(i, 22)), D.lerp(0.1, b1 - 0.06, rnd(i, 23)), nv - u * (pr - 0.05)); D.disc(ctx, p[0], p[1], Y.S * 0.016, "#7d6f2a"); }
      /* bulles de dioxygène le jour */
      for (i = 0; i < Math.round((4 + 30 * g) * jour); i++){ u = (T0 * 0.35 + rnd(i, 31)) % 1; p = Y.I(D.lerp(a0 + 0.08, a1 - 0.08, rnd(i, 32)), D.lerp(0.15, b1 - 0.05, rnd(i, 33)), -0.34 + u * 0.3); ctx.strokeStyle = "rgba(255,255,255,.9)"; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.arc(p[0], p[1], Y.S * (0.012 + 0.010 * rnd(i, 34)), 0, 6.3); ctx.stroke(); }
      /* l'eau : deux faces coupées et la surface */
      var fa = face(Y, [[a0, b1, nv], [a1, b1, nv], [a1, b1, -pr], [a0, b1, -pr]]), fb = face(Y, [[a1, bp, nv], [a1, b1, nv], [a1, b1, -pr], [a1, bp, -pr]]), fs = face(Y, [[a0, bp, nv], [a1, bp, nv], [a1, b1, nv], [a0, b1, nv]]), o0 = 0.40 + 0.26 * g, o1 = 0.56 + 0.22 * g;
      rempli(ctx, fa, D.lin(ctx, 0, fa[0][1], 0, fa[2][1], [[0, D.rgba(ca, o0)], [1, D.rgba(D.shade(ca, -0.28), o1)]])); rempli(ctx, fb, D.lin(ctx, 0, fb[0][1], 0, fb[2][1], [[0, D.rgba(D.mix(ca, "#123050", 0.25), o0 + 0.1)], [1, D.rgba(D.mix(ca, "#123050", 0.45), o1 + 0.08)]])); rempli(ctx, fs, D.rgba(D.mix(ca, "#ffffff", 0.18), 0.50 + 0.22 * g));
      /* algues : filaments à la surface, points dans l'eau */
      ctx.save(); rempli(ctx, fs, "rgba(0,0,0,0)"); ctx.clip(); for (i = 0; i < Math.round(3 + g * 62); i++) Y.disque(ctx, D.lerp(a0, a1, rnd(i, 41)) + 0.015 * Math.sin(T0 * 0.7 + i), D.lerp(bp, b1, rnd(i, 42)), nv, (0.03 + 0.07 * rnd(i, 43)) * (0.6 + 0.6 * g), i % 3 ? "#4f8f22" : "#77b032", 0.55); ctx.restore();
      for (i = 0; i < Math.round(g * 60); i++){ p = Y.I(D.lerp(a0 + 0.03, a1 - 0.03, rnd(i, 51)), b1, nv - 0.03 - 0.5 * Math.pow(rnd(i, 52), 1.5) + 0.01 * Math.sin(T0 + i)); D.disc(ctx, p[0], p[1], Y.S * (0.010 + 0.010 * rnd(i, 53)), i % 2 ? "#3c7a1c" : "#5f9c2a"); }
      aretes(ctx, dk, fs, fa); }
    /* poissons : ils nagent en rond devant l'eau ; morts, ils remontent le ventre en l'air */
    function poissons(ctx, Y){ ctx.save(); var NO = []; Y.trie(ctx, PS.map(function(s, j){ var m = mort[s[0]], an = T0 * s[7] + s[8], A = s[1] + s[5] * Math.cos(an) * (1 - 0.6 * m), B0 = s[2] + s[6] * Math.sin(an) * (1 - 0.6 * m), sg = s[7] < 0 ? -1 : 1, va = -s[5] * Math.sin(an) * sg, vb = s[6] * Math.cos(an) * sg, n = Math.hypot(va, vb), L = s[4], cc = D.lerp(s[3] + 0.02 * Math.sin(T0 * 1.3 + j), nv + 0.01, m); A = D.lerp(A, PM[j][0] + 0.02 * Math.sin(T0 * 0.6 + j), m); B0 = D.lerp(B0, PM[j][1], m); var sv = D.clamp(-Math.sin(an) * sg * 4, -1, 1); if (Math.abs(sv) < 0.5) sv = sv < 0 ? -0.5 : 0.5; if (m > 0.5) sv = sv < 0 ? -1 : 1; /* vus de bout, les poissons se présentent quand même de profil */ var ka = Math.cos(Math.PI / 4 + orb.a), kb = Math.sin(Math.PI / 4 + orb.a), kk = D.clamp(ka / 0.7, 0, 1); kk *= kk; va = kk + (1 - kk) * ka; vb = -(1 - kk) * kb; n = Math.hypot(va, vb); L *= 0.82 + 0.18 * kk; B0 = D.lerp(0.40, B0, kk); va *= L * sv / n; vb = vb * L * sv / n + L * 0.10 * Math.cos(an) * kk; var fl = m < 0.5 ? 1 - 2 * m : 1 - 2 * m; if (Math.abs(fl) < 0.12) fl = 0.12 * (fl < 0 ? -1 : 1); if (j !== 2) NO.push([ES[s[0]], A, B0, cc, m, L]); return [A, B0, function(){ Y.plan(ctx, [A - va / 2, B0 - vb / 2, cc], [va, vb, 0], [0, 0, -L * fl], function(q){ poisson(q, s[0], m, Math.sin(T0 * 9 + j) * (1 - m)); }); }]; })); ctx.restore(); G.NO = NO; }
    function aretes(ctx, dk, fs, fa){ ctx.strokeStyle = dk ? "rgba(200,225,255,.55)" : "rgba(255,255,255,.85)"; ctx.lineWidth = 1.6; ctx.lineJoin = "round"; ctx.beginPath(); [fs[3], fs[2], fs[1]].forEach(function(q, j){ ctx[j ? "lineTo" : "moveTo"](q[0], q[1]); }); ctx.moveTo(fs[2][0], fs[2][1]); ctx.lineTo(fa[2][0], fa[2][1]); ctx.stroke(); }
    /* phosphore qui ruisselle du champ et de la maison vers l'eau ; pluie */
    function ruissel(ctx, Y){ var n = Math.round(4 + P / 200 * 44), i, u, p; for (i = 0; i < n; i++){ u = (T0 * 0.22 + rnd(i, 61)) % 1; var A = D.lerp(-1.08, 1.0, rnd(i, 62)), Bs = A > 0.35 ? -0.24 : D.lerp(-0.6, -0.25, rnd(i, 63)), w = D.clamp(u / 0.62, 0, 1); p = Y.I(A + 0.06 * w, D.lerp(Bs, bp + 0.06, w), u < 0.62 ? 0.055 * (1 - w) : 0.0 - 0.3 * (u - 0.62)); ctx.save(); ctx.globalAlpha *= Math.min(1, u * 8, (1 - u) * 5); D.disc(ctx, p[0], p[1], Math.max(2.3, Y.S * 0.024), "#ffffff"); D.disc(ctx, p[0], p[1], Math.max(1.8, Y.S * 0.019), "#ee7d1a"); ctx.restore(); }
      if (pluie > 0){ ctx.save(); ctx.globalAlpha *= pluie * 0.75; ctx.strokeStyle = D.dk(ctx) ? "#9fc4ec" : "#3f7db8"; ctx.lineWidth = 1.5; ctx.lineCap = "round"; ctx.beginPath(); for (i = 0; i < 60; i++){ u = (T0 * 1.5 + rnd(i, 71)) % 1; p = Y.I(D.lerp(a0, a1, rnd(i, 72)), D.lerp(b0, b1 - 0.2, rnd(i, 73)), 0.5 * (1 - u)); if (p[1] < 92) continue; ctx.moveTo(p[0], p[1]); ctx.lineTo(p[0] + 2, p[1] - 9); } ctx.stroke(); ctx.restore(); } }
    function astre(ctx, X, Yy, nuit, h, dk){ D.raw(ctx, function(){ ctx.save(); ctx.fillStyle = dk ? "rgba(27,44,71,.95)" : "#ffffff"; ctx.shadowColor = dk ? "rgba(0,0,0,.5)" : "rgba(20,60,110,.28)"; ctx.shadowBlur = 10; ctx.shadowOffsetY = 3; D.rr(ctx, X - 46, Yy - 17, 92, 34, 17); ctx.fill(); ctx.restore(); ctx.save(); var ax = X - 27; if (nuit){ ctx.beginPath(); ctx.arc(ax, Yy, 10, -1.9, 1.75); ctx.arc(ax - 5, Yy + 0.5, 9.5, 1.2, -1.3, true); ctx.closePath(); ctx.fillStyle = dk ? "#dfe8f7" : "#41557c"; ctx.fill(); } else { ctx.strokeStyle = "#f0a818"; ctx.lineWidth = 2.4; ctx.lineCap = "round"; for (var i = 0; i < 8; i++){ var a = i * 0.7854 + T0 * 0.2; ctx.beginPath(); ctx.moveTo(ax + Math.cos(a) * 9, Yy + Math.sin(a) * 9); ctx.lineTo(ax + Math.cos(a) * 12, Yy + Math.sin(a) * 12); ctx.stroke(); } D.disc(ctx, ax, Yy, 6.5, "#f6bd2c"); } ctx.restore(); D.T(ctx, h + " h", X + 12, Yy + 0.5, {s:17, w:800, c:dk ? "#ffffff" : "#10305c"}); }); }
    function nom(L){ return L.length ? L.map(function(e){ return e[0]; }).join(", ") : "aucun"; }
    function render(){ var ctx = c.ctx, W = V.begin(), on = demo.on, t = demo.t, h = D.titre(t, TI), mob = W < 420, dk = D.dk(ctx), M = eau(P, +tp.value), O = M.f(x), mn = M.f(24), hh = Math.floor((x + 6) % 24 + 1e-6), viv = ES.filter(function(e){ return mn >= e[1]; }), mts = ES.filter(function(e){ return mn < e[1]; });
      Q.fond(ctx, c.W, c.H); var nuit = D.clamp(-Math.sin(x / 24 * 6.2832) * 2.4, 0, 1), f1 = function(v){ return D.fx(v, 1); };
      if (!dk && nuit > 0) D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, 0, 74, 0, 200, [[0, "rgba(16,32,74,0)"], [1, "rgba(16,32,74," + (0.5 * nuit).toFixed(3) + ")"]]); ctx.fillRect(-60, 74, W + 120, H - 74); });
      if (on) Q.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3)); else Q.head(ctx, W, [["À l'aube : "], [f1(mn) + " mg/L de O₂", mts.length === 3 ? "#c8372d" : mts.length ? CP : "#1a5fa8"]], !mts.length ? ["tous les poissons passent la nuit"] : mts.length === 3 ? ["aucun poisson ne passe la nuit"] : ["ne passe" + (mts.length > 1 ? "nt" : "") + " pas la nuit : " + nom(mts)]);
      var SS = Math.min(W / 3.62, 118), Y = cadre(SS, W, mob ? 216 : 218, dk);
      Q.scene(ctx, function(){ Q.calque(mem, ctx, W, H, "d", function(x2){ decor(x2, Y, dk); }); etang(ctx, Y, dk, M.B, O); ruissel(ctx, Y);
        if (!dk && nuit > 0){ ctx.save(); ctx.globalAlpha = 0.24 * nuit; ctx.fillStyle = "#0c1c48"; [[[a0, b0, 0], [a1, b0, 0], [a1, b0, -pr], [a1, b1, -pr], [a0, b1, -pr], [a0, b1, 0]]].forEach(function(L){ rempli(ctx, face(Y, L), "#0c1c48"); }); ctx.restore(); } poissons(ctx, Y); });
      /* noms des poissons */
      (G.NO || []).forEach(function(z){ var p = Y.I(z[1], z[2], z[3]); D.T(ctx, z[0][0], D.clamp(p[0], 34, W - 34), p[1] + (z[4] < 0.5 ? 1 : -1) * (z[5] * Y.S * 0.24 + 11), {s:mob ? 13 : 14, w:800, c:z[4] > 0.5 ? "#c8372d" : "#10305c", halo:true, hw:3.5}); });
      /* étiquettes */
      var ts = mob ? 14 : 15.5, pc = Y.I(-0.98, -0.5, 0.05), pe = Y.I(mob ? -0.92 : -0.84, b1, -0.52); Q.tag(ctx, mob ? 62 : 76, mob ? 112 : 108, [["phosphore", CP, ts], [D.fx(P, 0) + " µg/L", CP, ts]], pc[0], pc[1], W); astre(ctx, W - (mob ? 60 : 66), mob ? 104 : 104, x > 12.4 && x < 23.8, hh, dk);
      Q.tag(ctx, mob ? 62 : 78, 392, [["O₂ : " + f1(O) + " mg/L", O < 2 ? "#c8372d" : O < 6 ? CP : "#1a5fa8", ts]], pe[0], pe[1], W); if (!SFA.studio) orb.conseil(ctx, W - 88, 410, T0);
      /* carte du bas : phosphore à glisser, dioxygène au fil du jour et de la nuit */
      var x0 = 14, y0 = 424, w0 = W - 28; Q.carte(ctx, x0, y0, w0, H - y0 - 12); var gx = x0 + 16, jx0 = gx + (mob ? 84 : 92), jx1 = x0 + w0 - 24, jy = y0 + 20, px; G.J = [jx0, jx1, jy]; px = D.lerp(jx0, jx1, P / 200);
      D.T(ctx, "phosphore", gx, jy, {s:14, w:800, c:CP, a:"left"}); D.raw(ctx, function(){ D.rr(ctx, jx0, jy - 4, jx1 - jx0, 8, 4); ctx.fillStyle = dk ? "#2b3c58" : "#e4eaf1"; ctx.fill(); D.rr(ctx, jx0, jy - 4, Math.max(8, px - jx0), 8, 4); ctx.fillStyle = "#ee7d1a"; ctx.fill(); }); if (!on) D.appel(ctx, px, jy, 9, "#c9660f", T0); D.dot(ctx, px, jy, CP, 8);
      var mxo = on ? 11 : Math.max(11, M.f(12) * 1.06), A = G.A = graphe(ctx, {L:gx + 26, R:x0 + w0 - 86, T:y0 + 62, B:H - 41, x0:0, x1:24, y0:-0.8, y1:mxo, xt:[[0, "6 h"], [6, "12 h"], [12, "18 h"], [18, "0 h"], [24, "6 h"]], yt:[[0, "0"], [5, "5"], [10, "10"]]});
      D.raw(ctx, function(){ ctx.fillStyle = dk ? "rgba(120,150,210,.13)" : "rgba(28,48,100,.10)"; ctx.fillRect(A.X(12), A.T - 4, A.X(24) - A.X(12), A.B - A.T + 4); }); D.T(ctx, "O₂ dissous (mg/L)", gx, A.T - 15, {s:14, w:700, c:D.MUT, a:"left"}); D.T(ctx, "nuit", A.X(18), A.T - 15, {s:14, w:700, c:D.MUT});
      var ec = Math.max(16, A.Y(2) - A.Y(4)); ES.forEach(function(e, j){ var y = A.Y(e[1]), yl = A.Y(4) + (j - 1) * ec; D.line(ctx, [[A.L, y], [A.R + 3, y], [A.R + 10, yl]], e[2], 1.4, [4, 4]); D.T(ctx, e[0] + " " + e[1], A.R + 14, yl, {s:14, w:800, c:e[2], a:"left"}); });
      var C = [], R0 = [], z, M0 = eau(20, +tp.value), zf = on ? x : 24, zd = on && t >= 6.6 ? 12 : 0; for (z = 0; z <= 24.01; z += 0.25){ R0.push([A.X(z), A.Y(M0.f(z))]); if (z >= zd && z <= zf) C.push([A.X(z), A.Y(M.f(z))]); } if (on && t > 6.6) D.line(ctx, R0, dk ? "#5b6c86" : "#b4bfcd", 1.8, [3, 4]); if (on) C.push([A.X(x), A.Y(O)]); if (C.length > 1) D.line(ctx, C, D.BLUE, 3.2);
      if (!on) D.appel(ctx, A.X(x), A.Y(O), 9, "#1a5fa8", T0); D.dot(ctx, A.X(x), A.Y(O), O < 2 ? D.RED : D.BLUE, 7); V.end();
      ro.set(0, D.fx(M.B, 0) + " µg/L"); ro.set(1, f1(O) + " mg/L"); ro.set(2, f1(mn) + " mg/L"); ro.set(3, nom(on ? ES.filter(function(e, j){ return mort[j] < 0.05; }) : viv));
      nt(on ? "Une journée commence à 6 h. En pointillés gris : l'étang propre (20 µg/L de phosphore). Valeurs d'exemple." : !viv.length ? "Mort massive de poissons : à l'aube, il ne reste presque plus de O₂. C'est l'aboutissement de l'eutrophisation." : mts.length ? "Il manque du O₂ à l'aube pour : " + nom(mts) + ". L'écosystème s'appauvrit." + (+tp.value >= 24 ? " L'eau chaude dissout moins de O₂." : "") : "Eau bien oxygénée, même à l'aube : toutes les espèces survivent. Augmente le phosphore pour voir la bascule.", on ? "" : viv.length < 3 ? "warn" : "ok"); }
    k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else { var mn = eau(P, +tp.value).f(24); mort = mort.map(function(m, j){ var z = mn < ES[j][1] ? 1 : 0; return Math.abs(z - m) < 0.01 ? z : D.lerp(m, z, Math.min(1, dt * 2.5)); }); } render(); }).play(); drive(0);
  }
});
})();
/* </v8 b3-c10-eutrophisation> */

/* ===== 2 · Pêche durable ===== */
SFA.sim({
  id:"b3-c10-peche-durable", ch:"c10", tag:"Modèle chiffré · défi",
  titre:"Pêche durable : jusqu'où peut-on prélever ?",
  resume:"Un stock de poissons se reproduit, la pêche prélève. Où est la limite avant l'effondrement ?",
  but:"Choisis un mode de gestion (quota fixe ou part prélevée), règle-le et regarde le bateau pêcher pendant 50 ans : les poissons nagent dans l'eau, la pêche les prélève. Teste le choc d'une mauvaise année.",
  aRetenir:"Un stock se renouvelle au maximum quand il vaut environ la moitié de sa capacité : c'est le rendement maximal durable (ici r × K / 4). Pêcher davantage ne donne pas plus de poissons : on vide le stock. Avec un quota fixe voisin du maximum, un seul choc (mauvaise année) peut provoquer l'effondrement.",
  piege:"« Plus de bateaux = plus de poissons » est faux au-delà d'un seuil. Un quota fixe est plus dangereux qu'une part fixe du stock : si le stock baisse, le quota ne s'ajuste pas. (Modèle logistique de Schaefer, simplifié ; stock en tonnes.)",
  build:function(k,S){
    var cs = k.canvas(0,{ratio:.5}), c1 = k.canvas(190), c2 = k.canvas(190);
    var md = k.seg("Gestion", [["q","Quota fixe (t/an)"],["f","Part du stock prélevée (%)"]], "q");
    var r = k.slider("Renouvellement naturel du stock (r)", .2, .8, .05, .4, "/an");
    var q = k.slider("Quota annuel", 0, 200, 10, 80, "t/an");
    var f = k.slider("Part du stock prélevée", 0, 80, 5, 20, "%");
    var sh = k.toggle("Mauvaise année à l'an 15 (stock − 25 %)", false);
    var yr = k.slider("Année affichée", 0, 50, 1, 50, "ans");
    var ro = k.readouts(["Rendement maximal durable","Stock après 50 ans","Prise la dernière année","Issue"]);
    var nt = k.note("","");
    var K = 1000, fish=[], play=false, seed=4, spl=[];
    function rnd(){ seed=(seed*16807)%2147483647; return seed/2147483647; }
    for (var qi=0;qi<70;qi++) fish.push({x:rnd(),y:.3+rnd()*.62,v:(rnd()-.5)*.06,ph:rnd()*6});
    k.button("Lancer le film (50 ans)", function(){ if (yr.value>=50) yr.set(0); play=true; lp.play(); }, true);
    var lp = k.loop(function(dt){ if (play){ var ny=yr.value+dt*4; if (ny>=50){ ny=50; play=false; } yr.set(ny); }
      fish.forEach(function(f2){ f2.x+=f2.v*dt*2+Math.sin(f2.ph+Date.now()/1500)*.0004; if (f2.x<0||f2.x>1){ f2.v*=-1; f2.x=Math.max(0,Math.min(1,f2.x)); } }); k.redraw(); }); lp.play();
    function sea(N,h2){
      var g=cs.ctx, W=cs.W, H=cs.H, tt=Date.now()/1000; cs.clear();
      var sk=g.createLinearGradient(0,0,0,H*.28); sk.addColorStop(0,"#d8ebf8"); sk.addColorStop(1,"#f1f8fc"); g.fillStyle=sk; g.fillRect(0,0,W,H*.28);
      var sw=g.createLinearGradient(0,H*.26,0,H); sw.addColorStop(0,"#79c3e6"); sw.addColorStop(1,"#1f6fa0"); g.fillStyle=sw; g.fillRect(0,H*.26,W,H*.74);
      g.strokeStyle="rgba(255,255,255,.5)"; g.lineWidth=2; g.beginPath(); for (var x=0;x<=W;x+=8){ var yy=H*.26+Math.sin(x/18+tt*2)*2; x?g.lineTo(x,yy):g.moveTo(x,yy); } g.stroke();
      /* bateau */
      var bx=W*.5+Math.sin(tt*.8)*8, by=H*.2+Math.sin(tt*1.6)*2;
      g.fillStyle="#b3402e"; g.beginPath(); g.moveTo(bx-46,by); g.lineTo(bx+46,by); g.lineTo(bx+32,by+17); g.lineTo(bx-32,by+17); g.closePath(); g.fill(); g.fillStyle="#f3efe6"; g.fillRect(bx-10,by-18,22,18); g.strokeStyle="#4a3a2a"; g.lineWidth=2; g.beginPath(); g.moveTo(bx+22,by-30); g.lineTo(bx+22,by); g.stroke();
      g.strokeStyle="#e8e2d2"; g.lineWidth=1.3; g.beginPath(); g.moveTo(bx-36,by-4); g.lineTo(bx-36,by+(H*.5)); g.stroke(); g.beginPath(); g.moveTo(bx-36,by+H*.5); g.lineTo(bx-70,by+H*.5-20); g.lineTo(bx-2,by+H*.5-20); g.closePath(); g.fillStyle="rgba(255,255,255,.18)"; g.fill();
      /* poissons */
      var nf=Math.round(Math.min(70,N/K*70+(N>1?1:0)));
      for (var i=0;i<nf;i++){ var f2=fish[i]; B3H.poisson(cs,f2.x*W,f2.y*H,Math.max(15,W*.045),f2.v>=0?1:-1,i%5?"#f2a33c":"#f0c24a"); }
      D.display(cs,S.fmt(N,0)+" t",W-62,H*.16,{w:104,h:46,caption:"stock",color:N<K*.3?"#a8321d":"#13233a"});
      D.label(cs,"prise : "+S.fmt(h2,0)+" t/an",8,H*.07,{size:11.5,color:"#fff",fill:"rgba(15,60,90,.7)",align:"left"});
      D.label(cs,"an "+Math.round(yr.value),8,H*.19,{size:11.5,color:"#fff",fill:"rgba(15,60,90,.7)",align:"left"});
      if (N<1) D.label(cs,"stock effondré",W/2,H*.62,{size:13,color:P.red});
    }
    function run(){
      var N = K, dt = .05, out = [], i, dead = null;
      for (i=0;i<=1000;i++){
        var t = i*dt; if (i%10===0) out.push([t,N,md.value==="q" ? (N>0?Math.min(q.value,N/dt):0) : f.value/100*N]);
        if (sh.value && i===300) N *= .75;
        var h = md.value==="q" ? Math.min(q.value,N/dt) : f.value/100*N;
        N = N + dt*(r.value*N*(1-N/K) - h);
        if (N <= 1e-6){ N = 0; if (dead===null) dead = t; }
      }
      return {out:out, dead:dead, N:N};
    }
    k.draw(function(){
      var o = run().out, res = run(), msy = r.value*K/4;
      var yi=Math.min(o.length-1,Math.round(yr.value*2)); sea(o[yi][1],o[yi][2]);
      c1.clear(); var ax = D.axes(c1,{x0:0,x1:50,y0:0,y1:K,xl:"année",yl:"stock (t)",stepX:10,stepY:250,l:50});
      D.fn(c1,ax,function(x){ return o[Math.min(o.length-1,Math.round(x*2))][1]; },P.teal,3);
      D.line(c1,ax.X(yr.value),ax.B,ax.X(yr.value),ax.T,P.grey,1.5,[4,4]);
      c1.ctx.save(); c1.ctx.setLineDash([5,4]); c1.ctx.strokeStyle = P.grey; c1.ctx.beginPath(); c1.ctx.moveTo(ax.L,ax.Y(K/2)); c1.ctx.lineTo(ax.R,ax.Y(K/2)); c1.ctx.stroke(); c1.ctx.restore(); T(c1,"stock de rendement maximal (K/2)",ax.R-4,ax.Y(K/2)-9,{size:12,align:"right",color:P.grey});
      /* diagramme production / prélèvement */
      c2.clear(); var bx = D.axes(c2,{x0:0,x1:K,y0:0,y1:Math.max(120,Math.ceil(Math.max(msy,md.value==="q"?q.value:0)/20)*20+40),xl:"stock N (t)",yl:"t/an",stepX:250,l:50,t:32});
      D.fn(c2,bx,function(x){ return r.value*x*(1-x/K); },P.green,3);
      if (md.value==="q"){ D.line(c2,bx.L,bx.Y(q.value),bx.R,bx.Y(q.value),P.red,2.5); T(c2,"quota",bx.R-4,bx.Y(q.value)-9,{size:12,align:"right",color:P.red}); }
      else { var fe = f.value/100, xe = fe>0 ? Math.min(K, bx.y1/fe) : K; D.line(c2,bx.X(0),bx.Y(0),bx.X(xe),bx.Y(fe*xe),P.red,2.5); T(c2,"prélèvement",bx.X(xe*.62),bx.Y(fe*xe*.62)-10,{size:12,align:"left",color:P.red}); }
      T(c2,"vert : renouvellement naturel du stock",c2.W/2,10,{size:12,color:P.green});
      var last = o[o.length-1], catchLast = last[2];
      ro.set(0,S.fmt(msy,0)+" t/an"); ro.set(1,S.fmt(res.N,0)+" t"); ro.set(2,S.fmt(catchLast,0)+" t"); 
      var coll = res.N < 1;
      ro.set(3, coll ? "effondrement" : (res.N < K*.3 ? "stock fragile" : "durable"));
      var over = md.value==="q" ? q.value>msy : f.value/100>=r.value;
      nt.set(coll ? (over ? "Prélèvement supérieur au renouvellement maximal : le stock s'effondre tôt ou tard." : "Le choc de la mauvaise année a fait passer le stock sous le point de non-retour : malgré un quota inférieur au maximum, il s'effondre.") : res.N<K*.3 ? "Le stock survit mais reste très bas : la moindre perturbation peut le faire disparaître." : "Gestion durable : le stock se stabilise et la pêche peut continuer chaque année.", coll ? "warn" : "ok");
    });
  }
});

/* ===== 3 · Espèce invasive ===== */
SFA.sim({
  id:"b3-c10-invasive", ch:"c10", tag:"Modèle chiffré",
  titre:"Espèce invasive : exclusion, coexistence ou échec ?",
  resume:"Une espèce introduite partage les ressources d'une espèce locale. Qui gagne ?",
  but:"Choisis un scénario (ou règle toi-même les effets de chaque espèce sur l'autre) et le nombre d'individus introduits. Lance le film : regarde les deux populations se partager (ou non) le milieu pendant 100 ans.",
  aRetenir:"Une espèce introduite peut exclure une espèce locale si elle exploite mieux les ressources (peu de prédateurs ou de maladies dans son nouveau milieu). Parfois il y a coexistence ; parfois l'envahisseur échoue. La rapidité de reproduction et le nombre d'individus introduits comptent.",
  piege:"Toutes les espèces introduites ne deviennent pas invasives : beaucoup disparaissent. Mais celles qui s'installent peuvent être très difficiles à éliminer. Et la disparition d'une espèce locale n'est pas sans effet sur le réseau : d'autres espèces en dépendent. (Modèle de compétition de Lotka-Volterra, simplifié ; capacité de 100 pour chaque espèce.)",
  build:function(k,S){
    var ca = k.canvas(0,{ratio:.62});
    var c = k.canvas(230);
    var sc = k.select("Scénario", [["x","À moi de régler"],["d","Envahisseur dominant"],["c","Coexistence"],["r","Espèce locale résistante"],["u","Duel incertain"]], "d", function(v){
      var T0 = {d:[1.5,.5],c:[.6,.6],r:[.5,1.5],u:[1.4,1.4]}; if (T0[v]){ al.set(T0[v][0]); be.set(T0[v][1]); }
    });
    var al = k.slider("Effet de l'envahisseur sur l'espèce locale", .2, 2, .1, 1.5, "×");
    var be = k.slider("Effet de l'espèce locale sur l'envahisseur", .2, 2, .1, .5, "×");
    var r2 = k.slider("Reproduction de l'envahisseur", .2, 1.2, .1, .8, "/an");
    var n0 = k.slider("Individus introduits", 1, 60, 1, 5, "");
    var yr = k.slider("Année affichée", 0, 100, 1, 100, "ans");
    var ro = k.readouts(["Espèce locale après 100 ans","Envahisseur après 100 ans","Issue"]);
    var nt = k.note("","");
    var agents = {a:[],b:[]}, play=false, seed=21, OUT=[];
    function rnd(){ seed=(seed*16807)%2147483647; return seed/2147483647; }
    function mk(){ return {x:rnd(),y:rnd(),vx:(rnd()-.5)*.12,vy:(rnd()-.5)*.12}; }
    for (var q=0;q<44;q++){ agents.a.push(mk()); agents.b.push(mk()); }
    k.button("Lancer le film (100 ans)", function(){ if (yr.value>=100) yr.set(0); play=true; lp.play(); }, true);
    var lp = k.loop(function(dt){ if (play){ var ny=yr.value+dt*12; if (ny>=100){ ny=100; play=false; } yr.set(ny); }
      ["a","b"].forEach(function(n){ agents[n].forEach(function(p){ p.vx+=(rnd()-.5)*.08*dt*20; p.vy+=(rnd()-.5)*.08*dt*20; p.vx*=.97; p.vy*=.97; p.x+=p.vx*dt*2; p.y+=p.vy*dt*2; if (p.x<.03||p.x>.97) p.vx*=-1; if (p.y<.05||p.y>.95) p.vy*=-1; p.x=Math.max(.02,Math.min(.98,p.x)); p.y=Math.max(.04,Math.min(.96,p.y)); }); }); k.redraw(); }); lp.play();
    function arena(n1,n2){
      var g=ca.ctx, W=ca.W, H=ca.H; ca.clear(); var bgc=g.createLinearGradient(0,0,0,H); bgc.addColorStop(0,"#d9ecc9"); bgc.addColorStop(1,"#bcdca6"); g.fillStyle=bgc; g.fillRect(0,0,W,H);
      g.fillStyle="rgba(255,255,255,.25)"; for (var i=0;i<30;i++){ g.beginPath(); g.arc(((i*.137)%1)*W,((i*.291)%1)*H,3,0,6.3); g.fill(); }
      function bug(p,col,dk){ var x=p.x*W,y=p.y*H,ang=Math.atan2(p.vy,p.vx); g.save(); g.translate(x,y); g.rotate(ang); g.fillStyle=col; g.strokeStyle=dk; g.lineWidth=1.2; g.beginPath(); g.ellipse(0,0,8,5,0,0,6.3); g.fill(); g.stroke(); g.fillStyle="#fff"; g.beginPath(); g.arc(5,-2,1.8,0,6.3); g.arc(5,2,1.8,0,6.3); g.fill(); g.restore(); }
      var ka=Math.round(Math.min(44,n1/100*44+(n1>.5?1:0))), kb=Math.round(Math.min(44,n2/100*44+(n2>.5?1:0)));
      for (i=0;i<ka;i++) bug(agents.a[i],"#52b36e","#1d5a33"); for (i=0;i<kb;i++) bug(agents.b[i],"#e2523c","#8a2316");
      D.legend(ca,[["#52b36e","Espèce locale : "+S.fmt(n1,0)],["#e2523c","Envahisseur : "+S.fmt(n2,0)]],6,6,{});
      D.label(ca,"année "+Math.round(yr.value),W-8,14,{size:11.5,color:P.ink,align:"right"});
    }
    k.draw(function(){
      var N1 = 100, N2 = n0.value, r1 = .5, dt = .02, out = [], i, a = al.value, b = be.value;
      for (i=0;i<=5000;i++){
        if (i%25===0) out.push([i*dt,N1,N2]);
        var d1 = function(x,y){ return r1*x*(1-(x+a*y)/100); }, d2 = function(x,y){ return r2.value*y*(1-(y+b*x)/100); };
        var k1a = d1(N1,N2), k1b = d2(N1,N2), k2a = d1(N1+dt/2*k1a,N2+dt/2*k1b), k2b = d2(N1+dt/2*k1a,N2+dt/2*k1b), k3a = d1(N1+dt/2*k2a,N2+dt/2*k2b), k3b = d2(N1+dt/2*k2a,N2+dt/2*k2b), k4a = d1(N1+dt*k3a,N2+dt*k3b), k4b = d2(N1+dt*k3a,N2+dt*k3b);
        N1 = Math.max(0,N1+dt*(k1a+2*k2a+2*k3a+k4a)/6); N2 = Math.max(0,N2+dt*(k1b+2*k2b+2*k3b+k4b)/6);
      }
      OUT=out; var ci=Math.min(out.length-1,Math.round(yr.value/.5)); arena(out[ci][1],out[ci][2]);
      c.clear(); var ax = D.axes(c,{x0:0,x1:100,y0:0,y1:110,xl:"temps (années)",yl:"effectif",stepX:20,stepY:25,l:46});
      D.fn(c,ax,function(x){ return out[Math.min(out.length-1,Math.round(x/.5))][1]; },P.green,3);
      D.fn(c,ax,function(x){ return out[Math.min(out.length-1,Math.round(x/.5))][2]; },P.red,3);
      D.line(c,ax.X(yr.value),ax.B,ax.X(yr.value),ax.T,P.grey,1.5,[4,4]);
      T(c,"espèce locale",ax.X(22),ax.T+8,{size:12,align:"left",color:P.green}); T(c,"envahisseur",ax.X(58),ax.T+8,{size:12,align:"left",color:P.red});
      var p1 = out[out.length-21][1], p2 = out[out.length-21][2], g1 = N1<1 || (N1<10 && N1<p1*.9), g2 = N2<1 || (N2<10 && N2<p2*.9);
      ro.set(0,N1<1 ? "disparue" : g1 ? S.fmt(N1,0)+" (en voie de disparition)" : S.fmt(N1,0)); ro.set(1,N2<1 ? "disparu" : g2 ? S.fmt(N2,0)+" (en voie de disparition)" : S.fmt(N2,0));
      var iss = g1 ? "exclusion de l'espèce locale" : g2 ? "échec de l'invasion" : "coexistence";
      ro.set(2,iss);
      nt.set(g1 ? "L'espèce locale est éliminée (ou condamnée) : l'envahisseur utilise mieux les ressources. Seule une intervention humaine précoce pourrait l'éviter." : g2 ? "L'envahisseur n'arrive pas à s'installer : l'espèce locale, bien établie, résiste." : "Les deux espèces coexistent, avec des effectifs réduits pour l'espèce locale (< 100).", g1 ? "warn" : "ok");
    });
  }
});

/* ===== 4 · Bioindicateur ===== */
/* <v8 b3-c10-bioindicateur> */
(function(){
var D = SFA.LX8;
/* refonte vague 8 (31/12/2026) : un ruisseau en coupe, un tuyau de rejet, un filet à déplacer ; le bac de tri montre les invertébrés trouvés, l'indice en donne la qualité de l'eau */
var TF = 28, KM = 6, X0 = 0.3, X1 = 5.3, FOND = 10, TAU = 2, XR = 2;
/* nom, au pluriel, sensibilité (1 à 5), pollution à partir de laquelle il disparaît (%), genre : valeurs d'exemple */
var TX = [["Perle", "perles", 5, 15], ["Éphémère", "éphémères", 4, 25], ["Trichoptère", "trichoptères", 4, 30], ["Gammare", "gammares", 3, 45], ["Aselle", "aselles", 2, 65], ["Sangsue", "sangsues", 2, 70], ["Chironome", "chironomes", 1, 90], ["Tubifex", "tubifex", 1, 101]];
var QL = [[9, "très bonne", "#3b86cf", "#1a5fa8"], [7, "bonne", "#3ba66b", "#0f7a5c"], [5, "moyenne", "#e8c02e", "#8a6a00"], [3, "médiocre", "#e8862a", "#a85a00"], [-1, "mauvaise", "#d8453a", "#c8372d"]];
function qual(ib){ for (var i = 0; i < QL.length; i++) if (ib >= QL[i][0]) return QL[i]; return QL[4]; }
function hasard(s){ return function(){ s = (s + 0x6D2B79F5) >>> 0; var t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
/* ---- les huit invertébrés, longueur s, tête à gauche (dessins originaux) ---- */
function trait(ctx, P, col, w){ ctx.strokeStyle = col; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(P[0], P[1]); if (P.length === 6) ctx.quadraticCurveTo(P[2], P[3], P[4], P[5]); else for (var i = 2; i < P.length; i += 2) ctx.lineTo(P[i], P[i + 1]); ctx.stroke(); }
function ell(ctx, x, y, a, b, col, bd, r){ ctx.beginPath(); ctx.ellipse(x, y, a, b, r || 0, 0, 6.2832); ctx.fillStyle = col; ctx.fill(); if (bd){ ctx.strokeStyle = bd; ctx.lineWidth = 0.008; ctx.stroke(); } }
function insecte(ctx, T, o){ var i, g = Math.sin(T * 2.2) * 0.012, b = ctx.createLinearGradient(0, -0.07, 0, 0.07); b.addColorStop(0, o.c1); b.addColorStop(0.45, o.c2); b.addColorStop(1, o.c0);
  (o.cer === 3 ? [-1, 0, 1] : [-1, 1]).forEach(function(s){ trait(ctx, [0.25, s * 0.012, 0.37, s * 0.03 + g, 0.5, s * 0.095 + g * 2], o.c0, 0.013); });
  [-1, 1].forEach(function(s){ trait(ctx, [-0.23, s * 0.025, -0.35, s * 0.05 - g, -0.5, s * (o.cer === 3 ? 0.07 : 0.13) - g * 2], o.c0, 0.011);
    [[-0.14, -0.2, -0.27], [-0.075, -0.07, -0.02], [-0.015, 0.05, 0.12]].forEach(function(q, j){ var m = Math.sin(T * 3 + j * 2 + s) * 0.01; trait(ctx, [q[0], s * 0.05, q[1] + m, s * 0.135, q[2] + m, s * 0.2], o.c0, 0.021); trait(ctx, [q[2] + m, s * 0.2, q[2] + m + (j ? 0.025 : -0.025), s * 0.225], o.c0, 0.012); }); });
  if (o.br) for (i = 0; i < 7; i++) [-1, 1].forEach(function(s){ var a = Math.sin(T * 9 - i * 0.7) * 0.25; ell(ctx, 0.05 + i * 0.027, s * (0.062 - i * 0.003), 0.033, 0.013, "rgba(206,214,160,.95)", o.c0, s * (0.85 + a)); });
  ctx.beginPath(); ctx.moveTo(0, -0.05); ctx.quadraticCurveTo(0.15, -0.056, 0.265, -0.018); ctx.lineTo(0.265, 0.018); ctx.quadraticCurveTo(0.15, 0.056, 0, 0.05); ctx.closePath(); ctx.fillStyle = b; ctx.fill(); ctx.strokeStyle = o.c0; ctx.lineWidth = 0.008; ctx.stroke();
  for (i = 1; i < 9; i++){ var x = 0.02 + i * 0.026, h = 0.05 - i * 0.0036; trait(ctx, [x, -h, x + 0.008, 0, x, h], o.c0, 0.008); }
  [[-0.125, 0.06], [-0.07, 0.068], [-0.012, 0.062]].forEach(function(q){ ctx.beginPath(); ctx.ellipse(q[0], 0, 0.036, q[1], 0, 0, 6.2832); ctx.fillStyle = b; ctx.fill(); ctx.strokeStyle = o.c0; ctx.lineWidth = 0.009; ctx.stroke(); });
  [-1, 1].forEach(function(s){ ell(ctx, -0.02, s * 0.038, 0.05, 0.02, o.c0, null, s * 0.25); }); ell(ctx, -0.195, 0, 0.047, 0.056, b, o.c0); [-1, 1].forEach(function(s){ ell(ctx, -0.2, s * 0.042, 0.014, 0.014, "#1c1a16"); }); trait(ctx, [-0.17, -0.02, -0.19, 0, -0.17, 0.02], o.c1, 0.012); }
var GALETS = (function(){ var R = hasard(21), P = [], i, C = ["#8d8577", "#a89a80", "#6f6a60", "#c0b191", "#7c6a50", "#98a0a3"]; for (i = 0; i < 62; i++){ var u = (i + 0.5) / 62; P.push([-0.13 + 0.56 * u, (R() * 2 - 1) * (0.082 - 0.022 * u), 0.019 + 0.014 * R(), C[Math.floor(R() * 6)], R() * 3]); } return P; })();
var BETES = [
  function(ctx, T){ insecte(ctx, T, {cer: 2, c0: "#5d421a", c1: "#d9ae5c", c2: "#a87b34"}); },
  function(ctx, T){ insecte(ctx, T, {cer: 3, br: true, c0: "#4f4f28", c1: "#c4c088", c2: "#8d8a50"}); },
  function(ctx, T){ var d = Math.sin(T * 1.3) * 0.022 - 0.01, i; [-1, 1].forEach(function(s){ [[-0.27, -0.36], [-0.23, -0.29], [-0.19, -0.2]].forEach(function(q, j){ trait(ctx, [q[0] + d, s * 0.03, q[1] + d, s * 0.1, q[1] - 0.045 + d + Math.sin(T * 3 + j) * 0.01, s * 0.14], "#4a3015", 0.018); }); }); D_ell(-0.17, 0.1, 0.048, "#d8bb6a"); D_ell(-0.25, 0.055, 0.045, "#a87a35"); D_ell(-0.32, 0.045, 0.042, "#5d3b17"); ell(ctx, -0.335 + d, -0.02, 0.009, 0.009, "#fff2d0");
    function D_ell(x, a, b, c){ ell(ctx, x + d, 0, a, b, c, "#4a3015"); }
    ctx.beginPath(); ctx.moveTo(-0.15, -0.09); ctx.lineTo(0.44, -0.064); ctx.quadraticCurveTo(0.475, 0, 0.44, 0.064); ctx.lineTo(-0.15, 0.09); ctx.quadraticCurveTo(-0.115, 0, -0.15, -0.09); ctx.fillStyle = "#5f5646"; ctx.fill(); GALETS.forEach(function(g){ ell(ctx, g[0], g[1], g[2], g[2] * 0.78, g[3], "rgba(40,32,20,.55)", g[4]); }); var h = ctx.createLinearGradient(0, -0.09, 0, 0.09); h.addColorStop(0, "rgba(255,255,255,.3)"); h.addColorStop(0.5, "rgba(255,255,255,0)"); h.addColorStop(1, "rgba(30,20,8,.38)"); ctx.fillStyle = h; ctx.fillRect(-0.15, -0.095, 0.6, 0.19); },
  function(ctx, T){ var i, b = Math.sin(T * 2.4) * 0.03; function P(u){ return [-0.27 + 0.53 * u, 0.02 - (0.15 + b) * Math.sin(Math.PI * (u * 0.92 + 0.02)) + 0.1 * u * u]; }
    [[-0.5, -0.1], [-0.47, 0.0]].forEach(function(q, j){ trait(ctx, [-0.29, 0.0 + j * 0.02, -0.39, -0.1 + j * 0.06, q[0], q[1] + b], "#8a5a26", 0.014); }); for (i = 0; i < 8; i++){ var p = P(0.1 + i * 0.095), m = Math.sin(T * 6 + i * 0.8) * 0.018; trait(ctx, [p[0], p[1] + 0.05, p[0] - 0.03 + m, p[1] + 0.13, p[0] + (i < 4 ? -0.03 : 0.045) + m, p[1] + 0.2 - i * 0.008], "#9c6a30", 0.016); }
    [0, 1, 2].forEach(function(j){ var q = P(0.99); trait(ctx, [q[0], q[1], q[0] + 0.06, q[1] + 0.02 + j * 0.02, q[0] + 0.1 - j * 0.02, q[1] + 0.02 + j * 0.045], "#9c6a30", 0.014); });
    for (i = 11; i >= 0; i--){ var u = i / 11, q2 = P(u), a = Math.cos(Math.PI * u) * -0.75, h = 0.088 * (1 - 0.52 * u), g = ctx.createLinearGradient(0, q2[1] - h, 0, q2[1] + h); g.addColorStop(0, "#edc083"); g.addColorStop(0.5, "#cf9248"); g.addColorStop(1, "#a06a2e"); ell(ctx, q2[0], q2[1], 0.038, h, g, "#7a4c1c", a); } var hd = P(0); ell(ctx, hd[0] - 0.022, hd[1] + 0.008, 0.045, 0.052, "#d79c52", "#7a4c1c"); ell(ctx, hd[0] - 0.035, hd[1] - 0.006, 0.011, 0.016, "#1c1a16"); },
  function(ctx, T){ var i; [-1, 1].forEach(function(s){ trait(ctx, [-0.25, s * 0.03, -0.36, s * 0.13, -0.5, s * 0.11 + Math.sin(T * 2 + s) * 0.02], "#4f483d", 0.013); trait(ctx, [-0.27, s * 0.015, -0.33, s * 0.035], "#4f483d", 0.011); for (i = 0; i < 7; i++){ var x = -0.19 + i * 0.053, d = -0.05 + i * 0.026, m = Math.sin(T * 5 + i * 1.1 + s) * 0.012; trait(ctx, [x, s * 0.07, x + d * 0.6 + m, s * 0.15, x + d * 1.6 + m, s * 0.21], "#5a5246", 0.016); } trait(ctx, [0.28, s * 0.022, 0.34, s * 0.04, 0.42, s * 0.075], "#5a5246", 0.018); });
    var g = ctx.createLinearGradient(0, -0.1, 0, 0.1); g.addColorStop(0, "#b8ad9a"); g.addColorStop(0.5, "#8b8070"); g.addColorStop(1, "#5f564a"); ctx.beginPath(); ell(ctx, 0.235, 0, 0.075, 0.078, g, "#453e34"); for (i = 6; i >= 0; i--) ell(ctx, -0.185 + i * 0.056, 0, 0.037, 0.07 + 0.025 * Math.sin(Math.PI * (i + 1) / 8), g, "#453e34"); ell(ctx, -0.24, 0, 0.036, 0.05, g, "#453e34"); [-1, 1].forEach(function(s){ ell(ctx, -0.25, s * 0.034, 0.009, 0.009, "#1c1a16"); }); for (i = 0; i < 7; i++) ell(ctx, -0.18 + i * 0.056, -0.028, 0.01, 0.012, "rgba(255,248,225,.5)"); },
  function(ctx, T){ var i, n = 30, H = [], B = []; function P(u){ return [-0.43 + 0.84 * u, 0.055 * Math.sin(u * 6.2 - T * 2.2)]; } for (i = 0; i <= n; i++){ var u = i / n, p = P(u), h = 0.018 + 0.066 * Math.pow(Math.sin(Math.PI * Math.min(1, u * 0.93 + 0.03)), 0.75); H.push([p[0], p[1] - h]); B.push([p[0], p[1] + h]); } var e = P(1); ell(ctx, e[0] + 0.015, e[1], 0.042, 0.055, "#6b6638", "#33311a"); ctx.beginPath(); H.concat(B.slice().reverse()).forEach(function(q, j){ if (j) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.closePath(); var g = ctx.createLinearGradient(0, -0.12, 0, 0.12); g.addColorStop(0, "#9a9354"); g.addColorStop(0.5, "#6a6637"); g.addColorStop(1, "#45431f"); ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = "#33311a"; ctx.lineWidth = 0.009; ctx.stroke();
    for (i = 1; i < n; i++) trait(ctx, [H[i][0], H[i][1], P(i / n)[0] + 0.008, P(i / n)[1], B[i][0], B[i][1]], "rgba(35,33,15,.34)", 0.006); for (i = 2; i < n - 1; i += 2){ var q = P(i / n); ell(ctx, q[0], q[1] - 0.026, 0.009, 0.006, "rgba(226,190,90,.9)"); ell(ctx, q[0], q[1] + 0.026, 0.009, 0.006, "rgba(226,190,90,.9)"); } [-1, 1].forEach(function(s){ ell(ctx, -0.418, P(0)[1] + s * 0.009, 0.006, 0.006, "#15140a"); }); },
  function(ctx, T){ var i, n = 13, L = []; for (i = 0; i <= n; i++){ var u = i / n; L.push([-0.36 + 0.72 * u, 0.12 * Math.sin(u * 6.6 + 0.6) * Math.cos(T * 2.6 - u * 2) * 0.65 + 0.075 * Math.sin(u * 5)]); } trait(ctx, [L[n][0], L[n][1], L[n][0] + 0.045, L[n][1] - 0.045], "#a32020", 0.018); trait(ctx, [L[n][0], L[n][1], L[n][0] + 0.055, L[n][1] + 0.015], "#a32020", 0.018); trait(ctx, [L[1][0], L[1][1], L[1][0] + 0.005, L[1][1] + 0.075], "#a32020", 0.02);
    for (i = n; i >= 1; i--){ var a = Math.atan2(L[i][1] - L[i - 1][1], L[i][0] - L[i - 1][0]), g = ctx.createRadialGradient(L[i][0] - 0.008, L[i][1] - 0.02, 0, L[i][0], L[i][1], 0.055); g.addColorStop(0, "#ff8d7c"); g.addColorStop(0.45, "#d23a34"); g.addColorStop(1, "#a01c1c"); ell(ctx, L[i][0], L[i][1], 0.039, 0.037, g, "rgba(110,14,14,.6)", a); } ell(ctx, L[0][0] - 0.008, L[0][1], 0.034, 0.029, "#6a3212", "#3d1a08"); ell(ctx, L[0][0] - 0.016, L[0][1] - 0.009, 0.007, 0.007, "#120a05"); },
  function(ctx, T){ var i, j; for (i = 0; i < 9; i++){ var b = -0.24 + i * 0.06, h = 0.24 + 0.11 * Math.sin(i * 2.3), P = []; for (j = 0; j <= 12; j++){ var u = j / 12; P.push(b + 0.075 * u * Math.sin(T * 3.4 + i * 1.3 + u * 5) + (i - 4) * 0.025 * u, 0.17 - h * u); } ctx.lineJoin = "round"; trait(ctx, P, "#8e1f26", 0.032); trait(ctx, P, i % 2 ? "#e06a66" : "#cf4a4c", 0.02); } ctx.beginPath(); ctx.moveTo(-0.42, 0.21); ctx.quadraticCurveTo(-0.3, 0.12, -0.12, 0.145); ctx.quadraticCurveTo(0.05, 0.11, 0.2, 0.15); ctx.quadraticCurveTo(0.34, 0.14, 0.42, 0.21); ctx.closePath(); ctx.fillStyle = "#6a5640"; ctx.fill(); for (i = 0; i < 12; i++) ell(ctx, -0.3 + i * 0.054, 0.18 + 0.015 * Math.sin(i * 4), 0.008, 0.006, "rgba(230,205,165,.5)"); }
];
SFA.sim({
  id: "b3-c10-bioindicateur", ch: "c10", tag: "Original · niche",
  titre: "Bioindicateurs : lire la qualité d'une rivière dans le filet",
  resume: "Un filet dans un ruisseau, en amont puis en aval d'un rejet : les larves et les vers trouvés disent si l'eau est propre.",
  but: "Glisse le filet le long du ruisseau et regarde quels invertébrés arrivent dans le bac de tri. Compare l'amont et l'aval du rejet, puis cache le rejet et retrouve-le grâce aux animaux.",
  aRetenir: "Certains invertébrés (larves de perles, ou plécoptères, d'éphémères, de trichoptères) exigent une eau propre et bien oxygénée : leur présence indique une bonne qualité. D'autres (aselles, larves rouges de chironomes, tubifex) supportent une eau très polluée. L'indice biotique combine la sensibilité du groupe le plus exigeant et la diversité.",
  piege: "L'absence d'une espèce sensible ne prouve pas à elle seule une pollution (courant, fond, saison jouent aussi). Et ces indicateurs réagissent surtout aux pollutions organiques, qui font baisser le dioxygène de l'eau : ils ne remplacent pas des analyses chimiques. (Indice SFA simplifié, inspiré des indices biotiques utilisés en France ; valeurs d'exemple.)",
  build: function(k, S){
    var c = k.canvas(620, {studio: true}), V = D.view(c, 620), tick = D.clock(), G = {}, st = {x: 0.8, r: 80, xr: XR, my: false, T: 0, drag: false, haut: 0, pop: TX.map(function(){ return 0; }), vu: [], sait: 1};
    var sx = k.slider("Position du filet le long du ruisseau", X0, X1, 0.1, 0.8, "km", function(v){ stop(); bouge(v); }), sr = k.slider("Pollution organique au point de rejet", 10, 100, 5, 80, "%", function(v){ stop(); st.r = v; });
    var tm = k.toggle("Cacher le rejet (à toi de le retrouver)", false, function(v){ stop(); st.my = v; if (v){ var n; do { n = Math.round((1 + 3.2 * Math.random()) * 10) / 10; } while (Math.abs(n - st.xr) < 0.5); st.xr = n; st.vu = []; if (st.r < 60){ st.r = 80; sr.set(80); } st.x = X0; marque(X0, X0); sx.set(X0); } }), demo = D.demo(k, start);
    var ro = k.readouts(["Groupes trouvés", "Le plus sensible trouvé", "Indice biotique", "Qualité de l'eau"]), nt = D.note(k);
    function pol(x){ return x < st.xr - 1e-9 ? FOND : FOND + (st.r - FOND) * Math.exp(-(x - st.xr) / TAU); }
    function releve(x){ var p = pol(x), P = TX.map(function(q){ return p < q[3]; }), n = 0, s = 0, m = -1; P.forEach(function(v, i){ if (v){ n++; if (TX[i][2] > s){ s = TX[i][2]; m = i; } } }); return {p: p, P: P, n: n, s: s, m: m, ib: 1.5 * s + 0.5 * Math.min(5, n)}; }
    function marque(a, b){ for (var i = Math.round(Math.min(a, b) * 10); i <= Math.round(Math.max(a, b) * 10); i++) st.vu[i] = 1; }
    function bouge(v){ marque(st.x, v); st.x = v; }
    function stop(){ if (demo.on){ var t = demo.t; st.vu = []; if (t > 2.2) marque(0.7, 0.9); if (t > 8.6) marque(2, 2.3); st.x = Math.round(st.x * 10) / 10; if (t > 15.4) marque(2.2, st.x); marque(st.x, st.x); sx.set(st.x); st.haut = 0; } demo.stop(); st.sait = 1; }
    function start(){ st.r = 80; st.xr = XR; st.my = false; st.drag = false; tm.set(false); sr.set(80); drive(0); }
    /* ---- démo : tout l'état se déduit du temps t ---- */
    function drive(t){ st.x = t < 15.4 ? D.lerp(0.8, 2.2, D.ease(D.u(t, 6.5, 8.1))) : D.lerp(2.2, 5, D.u(t, 15.4, 20)); sx.set(Math.round(st.x * 10) / 10); st.haut = t < 5 ? 1 - D.ease(D.u(t, 0.7, 1.5)) : Math.min(D.ease(D.u(t, 6, 6.6)), 1 - D.ease(D.u(t, 7.9, 8.4))); st.sait = t < 6 ? D.u(t, 1.8, 2.5) : t < 8 ? 1 - D.u(t, 6, 6.4) : D.u(t, 8.4, 8.8); }
    function titre(t){ var R = releve(st.x), q = qual(R.ib); return D.titre(t, [[0, "Cette eau est-elle propre ?", ["on pose un filet : que trouve-t-on ?"]],
        [2.3, [["En amont : 10 sur 10", QL[0][3]]], ["il y a des perles : eau propre, riche en O₂", "des perles : eau propre, riche en O₂"]],
        [6, "Un tuyau rejette de l'eau sale", ["on déplace le filet juste après le rejet"]],
        [8.7, [["Après le rejet : 2,5 sur 10", QL[4][3]]], ["il ne reste que les chironomes et les tubifex", "seuls restent chironomes et tubifex"]],
        [12.4, "Où sont passées les perles ?", ["moins de dioxygène dans l'eau : elles meurent", "moins de O₂ dans l'eau : elles meurent"]],
        [15.4, [["Plus loin : " + D.nz(R.ib, 1) + " sur 10", q[3]]], ["l'eau s'épure, les groupes reviennent un à un", "les groupes reviennent un à un"]],
        [20.2, [["3 km après : 8,5 sur 10", QL[1][3]]], ["bonne qualité, mais les perles manquent encore", "bonne, mais sans les perles"]],
        [24, "Les animaux jugent l'eau", ["des espèces sensibles : l'eau est propre", "des espèces sensibles : eau propre"]]]); }
    /* ---- gestes ---- */
    c.pointer(function(type, q){ var p = V.pt(q), sur = G.net && Math.abs(p.x - G.net[0] - 12) < 36 && p.y > 92 && p.y < 292, riv = p.y > 92 && p.y < 320 && p.x > 12;
      if (type === "move"){ c.cv.style.cursor = sur ? "grab" : riv ? "pointer" : "default"; return; }
      if (type === "down" && riv){ stop(); st.drag = true; st.off = sur ? p.x - G.net[0] : 0; }
      if (type !== "up" && st.drag){ var v = Math.round(D.clamp(G.ix(p.x - st.off), X0, X1) * 10) / 10; bouge(v); sx.set(v); } if (type === "up") st.drag = false; k.redraw(); });
    /* ---- décor ---- */
    var FONDS = (function(){ var R = hasard(9), P = [], i; for (i = 0; i < 46; i++) P.push([(i + R() * 0.9) / 46, R(), 7 + 11 * R(), ["#9aa3ab", "#b4a994", "#7f8890", "#a8937a", "#c2bfb6"][Math.floor(R() * 5)], R()]); return P; })();
    function eauCol(p, dk){ return D.mix(D.mix(dk ? "#2f7fb5" : "#a5d8f0", dk ? "#8d7b35" : "#b9a45e", D.clamp((p - 10) / 45, 0, 1)), dk ? "#6b5520" : "#8f7434", D.clamp((p - 45) / 55, 0, 1)); }
    function filet(ctx, x, yf, lb, T){ D.raw(ctx, function(){ var i, h = 58, dk = D.dk(ctx), y0 = yf - h, b = Math.sin(T * 2.3) * 2; ctx.save(); ctx.lineJoin = "round"; ctx.lineCap = "round";
        function poche(){ ctx.beginPath(); ctx.moveTo(x, y0 + 3); ctx.quadraticCurveTo(x + lb * 0.55, y0 + 9 + b, x + lb, yf - h * 0.42 + b); ctx.lineTo(x + lb, yf - h * 0.2 + b); ctx.quadraticCurveTo(x + lb * 0.5, yf - 2 + b * 0.5, x, yf - 2); ctx.closePath(); } poche(); ctx.fillStyle = "rgba(255,255,255,.5)"; ctx.fill(); ctx.save(); ctx.clip(); ctx.strokeStyle = "rgba(50,80,115,.42)"; ctx.lineWidth = 0.9; for (i = -10; i < 16; i++){ ctx.beginPath(); ctx.moveTo(x + i * 5, y0); ctx.lineTo(x + i * 5 + h * 0.8, yf); ctx.moveTo(x + i * 5 + h * 0.8, y0); ctx.lineTo(x + i * 5, yf); ctx.stroke(); } ctx.restore(); poche(); ctx.strokeStyle = "rgba(50,80,115,.75)"; ctx.lineWidth = 1.4; ctx.stroke();
        D.rr(ctx, x + lb - 3, yf - h * 0.45 + b, 9, h * 0.28, 3); ctx.fillStyle = "#e0976b"; ctx.fill();
        ctx.strokeStyle = D.lin(ctx, x - 4, 0, x + 4, 0, [[0, "#e4b777"], [1, "#a8743a"]]); ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x, y0 + 4); ctx.lineTo(x, y0 - 104); ctx.stroke(); ctx.strokeStyle = "#33425a"; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(x, y0 - 82); ctx.lineTo(x, y0 - 104); ctx.stroke();
        ctx.strokeStyle = dk ? "#d5deea" : "#4b5b73"; ctx.lineWidth = 4.4; D.rr(ctx, x - 5, y0, 10, h, 4); ctx.stroke(); ctx.restore(); }); }
    function tuyau(ctx, x, y, ys, T, deb){ D.raw(ctx, function(){ ctx.save(); if (deb > 0){ var w = 5 + 8 * deb; ctx.fillStyle = D.lin(ctx, x - w, 0, x + w, 0, [[0, "#7c6128"], [0.45, "#a98a45"], [1, "#6a5220"]]); ctx.beginPath(); ctx.moveTo(x - w, y + 5); ctx.lineTo(x + w, y + 5); ctx.quadraticCurveTo(x + w + 3, (y + ys) / 2, x + w + 5, ys + 7); ctx.lineTo(x - w - 2, ys + 7); ctx.quadraticCurveTo(x - w - 1, (y + ys) / 2, x - w, y + 5); ctx.fill(); ctx.strokeStyle = "rgba(255,240,200,.45)"; ctx.lineWidth = 1.5; for (var i = 0; i < 3; i++){ var u = (T * 1.7 + i / 3) % 1; ctx.beginPath(); ctx.moveTo(x - w * 0.5 + i * w * 0.5, D.lerp(y + 8, ys, u)); ctx.lineTo(x - w * 0.5 + i * w * 0.5, Math.min(ys + 5, D.lerp(y + 8, ys, u) + 9)); ctx.stroke(); } }
        ctx.lineWidth = 6; ctx.strokeStyle = "#8b96a5"; ctx.beginPath(); ctx.arc(x, y, 15, 0, 6.2832); ctx.fillStyle = "#2c3442"; ctx.fill(); ctx.stroke(); ctx.strokeStyle = "rgba(255,255,255,.55)"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(x, y, 17, 3.4, 5.3); ctx.stroke(); if (deb > 0){ ctx.save(); ctx.beginPath(); ctx.arc(x, y, 12, 0, 6.2832); ctx.clip(); ctx.fillStyle = "#8f7434"; ctx.fillRect(x - 13, y + 3, 26, 12); ctx.restore(); } ctx.restore(); }); }
    /* ---- dessin ---- */
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, T = st.T, R = releve(st.x), q = qual(R.ib), i, sait = on ? (t >= 2.3 && t < 6 || t >= 8.7) : true, dx = st.x - st.xr, av = dx > -1e-9;
      var lieu = st.my ? "au km " + D.nz(st.x, 1) : st.r <= FOND ? "au km " + D.nz(st.x, 1) : Math.abs(dx) < 0.05 ? "au point de rejet" : D.nz(Math.abs(dx), 1) + " km en " + (av ? "aval" : "amont");
      if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2]); }
      else D.head(ctx, W, [["Indice : ", D.INK], [D.nz(R.ib, 1) + " sur 10", q[3]]], st.my ? [lieu + " : qualité " + q[1] + ". Où est le rejet ?", lieu + " : " + q[1] + ". Où est le rejet ?"] : [lieu + (Math.abs(dx) < 0.05 || st.r <= FOND ? "" : " du rejet") + " : qualité " + q[1]]);
      /* ruisseau en coupe */
      var y0 = 90, y1 = 328, ys = 170, yb = 274, L = 24, Rr = W - 24, X = function(v){ return L + (Rr - L) * v / KM; }; G.ix = function(p){ return (p - L) / (Rr - L) * KM; }; D.card(ctx, 10, y0, W - 20, y1 - y0); ctx.save(); D.rr(ctx, 11, y0 + 1, W - 22, y1 - y0 - 2, 11); ctx.clip();
      D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, 0, y0, 0, ys, dk ? [[0, "#16243a"], [1, "#1d3350"]] : [[0, "#eef6fb"], [1, "#ffffff"]]); ctx.fillRect(10, y0, W - 20, ys - y0);
        /* berge du fond, herbes */
        ctx.fillStyle = D.lin(ctx, 0, 118, 0, ys + 6, dk ? [[0, "#35583f"], [1, "#24402f"]] : [[0, "#b9d7a6"], [1, "#8fb87e"]]); ctx.beginPath(); ctx.moveTo(10, 130); for (i = 0; i <= 24; i++) ctx.lineTo(10 + (W - 20) * i / 24, 127 + 4 * Math.sin(i * 1.3) + 2 * Math.sin(i * 2.9)); ctx.lineTo(W - 10, ys + 6); ctx.lineTo(10, ys + 6); ctx.closePath(); ctx.fill();
        ctx.lineCap = "round"; for (i = 0; i < 26; i++){ var hx = 14 + (W - 28) * ((i * 0.618) % 1), hh = 13 + (i * 7) % 15, sw = Math.sin(T * 1.2 + i) * 2; ctx.strokeStyle = i % 3 ? (dk ? "#4d8059" : "#6fa05f") : (dk ? "#6a9a5c" : "#8fb35e"); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(hx, ys - 2); ctx.quadraticCurveTo(hx + 1, ys - hh * 0.7, hx + (i % 2 ? 5 : -5) + sw, ys - 5 - hh); ctx.stroke(); }
        /* eau : la teinte suit la pollution le long du ruisseau */
        var g = ctx.createLinearGradient(L, 0, Rr, 0); for (i = 0; i <= 48; i++) g.addColorStop(i / 48, eauCol(st.my ? FOND : pol(KM * i / 48), dk)); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(10, yb + 14); ctx.lineTo(10, ys); for (i = 0; i <= 40; i++) ctx.lineTo(10 + (W - 20) * i / 40, ys + 1.8 * Math.sin(i * 0.9 - T * 3)); ctx.lineTo(W - 10, yb + 14); ctx.closePath(); ctx.fill(); ctx.fillStyle = D.lin(ctx, 0, ys, 0, yb, [[0, "rgba(255,255,255,.32)"], [0.25, "rgba(255,255,255,0)"], [1, "rgba(12,40,70,.2)"]]); ctx.fill();
        ctx.strokeStyle = "rgba(255,255,255,.75)"; ctx.lineWidth = 1.6; ctx.beginPath(); for (i = 0; i <= 40; i++){ var wx = 10 + (W - 20) * i / 40, wy = ys + 1.8 * Math.sin(i * 0.9 - T * 3); if (i) ctx.lineTo(wx, wy); else ctx.moveTo(wx, wy); } ctx.stroke();
        for (i = 0; i < 11; i++){ var fu = (T * 0.11 + i * 0.618) % 1, fy = ys + 16 + (i * 29) % 78, fx = 10 + (W - 20) * fu; ctx.strokeStyle = "rgba(255,255,255," + (0.42 * Math.sin(Math.PI * fu)).toFixed(3) + ")"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(fx, fy); ctx.quadraticCurveTo(fx + 12, fy - 3, fx + 26, fy); ctx.stroke(); }
        /* fond de galets */
        ctx.fillStyle = D.lin(ctx, 0, yb, 0, yb + 24, dk ? [[0, "#5b5140"], [1, "#3d3629"]] : [[0, "#c9b892"], [1, "#a8946b"]]); ctx.fillRect(10, yb + 8, W - 20, 22); FONDS.forEach(function(f){ var a = f[2] * (mob ? 0.72 : 1), px = 12 + (W - 24) * f[0], py = yb + 9 + f[1] * 9; ctx.beginPath(); ctx.ellipse(px, py, a, a * 0.6, 0, 0, 6.2832); ctx.fillStyle = D.lin(ctx, 0, py - a * 0.6, 0, py + a * 0.6, [[0, D.shade(f[3], dk ? -0.15 : 0.3)], [1, D.shade(f[3], dk ? -0.5 : -0.2)]]); ctx.fill(); });
        if (!st.my) for (i = 0; i < 46; i++){ var pu = (T * 0.085 + i * 0.618) % 1, kx = st.xr + (KM - st.xr + 0.3) * pu, dn = (pol(kx) - FOND) / 90; if ((i * 0.37) % 1 < dn * 1.25){ var py2 = D.lerp(ys + 6, ys + 12 + (i * 37) % 84, D.ease(D.u(pu, 0, 0.12))); D.disc(ctx, X(kx) + Math.sin(T + i) * 2, py2, 1.6 + (i % 3) * 0.8, "rgba(84,62,20,.7)"); } } });
      if (!st.my){ tuyau(ctx, X(st.xr), 137, ys, T, (st.r - FOND) / 90); var lt = st.r > FOND ? "rejet" : "pas de rejet"; D.T(ctx, lt, X(st.xr) + (st.xr > 2.05 ? -24 : 24), 107, {s: 14, w: 800, c: D.INK, a: st.xr > 2.05 ? "right" : "left", halo: true}); }
      D.T(ctx, "courant", W - 54, 106, {s: 12.8, w: 800, c: D.MUT, a: "right"}); D.arrow(ctx, W - 48, 106.5, W - 22, 106.5, D.MUT, 2.4, 9);
      /* filet */
      var fx2 = X(st.x), yn = yb + 6 - 76 * st.haut, lb = mob ? 34 : 46; if (st.sait > 0.02 && st.haut < 0.05) D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha = 0.5 * st.sait; ctx.fillStyle = D.lin(ctx, 0, yn - 20, 0, y1, [[0, "rgba(255,255,255,.75)"], [1, "rgba(255,255,255,.1)"]]); ctx.beginPath(); ctx.moveTo(fx2 + 2, yn - 6); ctx.lineTo(fx2 + lb, yn - 14); ctx.lineTo(Math.min(W - 26, fx2 + lb + 50), 292); ctx.lineTo(Math.max(26, fx2 - 40), 292); ctx.closePath(); ctx.fill(); ctx.restore(); });
      filet(ctx, fx2, yn, lb, T); G.net = [fx2, yn]; if (!on && !st.drag) D.appel(ctx, fx2, yn - 76, 14, D.BLUE, T);
      /* ruban de qualité : seulement là où le filet est passé */
      D.raw(ctx, function(){ ctx.fillStyle = dk ? "#16243a" : "#ffffff"; ctx.fillRect(10, 294, W - 20, y1 - 294); var pas = (Rr - L) / 60; D.rr(ctx, L, 299, Rr - L, 9, 4); ctx.fillStyle = dk ? "#2a3b57" : "#e3e9f0"; ctx.fill(); for (i = 0; i <= 60; i++){ var kv = i / 10, v = on ? (t > 2.3 && kv > 0.65 && kv < 0.95 || t > 8.7 && kv > 1.95 && kv < 2.35 || t > 15.4 && kv > 2.15 && kv <= st.x + 0.03) : st.vu[i]; if (v){ ctx.fillStyle = qual(releve(kv).ib)[2]; ctx.fillRect(D.clamp(X(kv) - pas / 2, L, Rr), 299, pas + 0.6, 9); } } });
      for (i = 0; i <= KM; i++) D.T(ctx, i === 0 ? "km 0" : i, i === 0 ? L - 2 : X(i), 318, {s: 12.4, w: 700, c: D.MUT, a: i === 0 ? "left" : i === KM ? "right" : "center"}); D.raw(ctx, function(){ var tx = X(st.x); ctx.fillStyle = D.nt(ctx, D.INK); ctx.beginPath(); ctx.moveTo(tx, 309); ctx.lineTo(tx - 5, 300 - 4); ctx.lineTo(tx + 5, 300 - 4); ctx.closePath(); ctx.fill(); });
      ctx.restore();
      /* bac de tri */
      var ty = 336; D.card(ctx, 10, ty, W - 20, 274); D.T(ctx, sait ? "dans le filet : " + R.n + (mob ? "" : R.n > 1 ? " groupes" : " groupe") + " sur 8" : "dans le filet : ?", 22, ty + 17, {s: 14, w: 800, a: "left"}); D.fit(ctx, mob ? ["● sensibilité, 1 à 5"] : ["pastille : sensibilité, de 1 à 5"], W - 22, ty + 17, W * 0.45, {s: 12.6, w: 700, c: D.MUT, a: "right"});
      var bx = 16, by = ty + 32, bw = W - 32, bh = 182, cw = bw / 4, rh = bh / 2; D.raw(ctx, function(){ ctx.save(); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.22)"; ctx.shadowBlur = 8; ctx.shadowOffsetY = 3; } D.rr(ctx, bx, by, bw, bh, 12); ctx.fillStyle = "#ffffff"; ctx.fill(); ctx.restore(); ctx.lineWidth = 3; ctx.strokeStyle = "#5c7fae"; D.rr(ctx, bx + 1.5, by + 1.5, bw - 3, bh - 3, 11); ctx.stroke(); D.rr(ctx, bx + 6, by + 6, bw - 12, bh - 12, 8); ctx.fillStyle = D.lin(ctx, 0, by, 0, by + bh, [[0, "#dce9f3"], [0.12, "#eef5fa"], [1, "#f6fafc"]]); ctx.fill();
        ctx.strokeStyle = "rgba(120,160,200,.22)"; ctx.lineWidth = 1.4; for (i = 0; i < 5; i++){ var rx = bx + bw * ((i * 0.41 + 0.13) % 1), ry = by + bh * ((i * 0.63 + 0.2) % 1), ru = (T * 0.25 + i * 0.2) % 1; ctx.globalAlpha = 1 - ru; ctx.beginPath(); ctx.ellipse(D.clamp(rx, bx + 50, bx + bw - 50), D.clamp(ry, by + 28, by + bh - 28), 40 * ru, 18 * ru, 0, 0, 6.2832); ctx.stroke(); } ctx.globalAlpha = 1; });
      for (i = 0; i < 8; i++){ var cx = bx + cw * (i % 4 + 0.5), cy = by + rh * Math.floor(i / 4) + 38, la = Math.min(cw * 0.86, 98), a = on ? (R.P[i] ? D.u(st.sait * 1.6 - (i * 0.6) / 8, 0, 0.6) : 0) : st.pop[i], gh = 1 - a, CB = ["#c8372d", "#c26a14", "#a98500", "#0f7a5c", "#0f7a5c"][TX[i][2] - 1]; if (on && st.sait >= 1 && t > 8) a = st.pop[i], gh = 1 - a;
        D.raw(ctx, function(){ ctx.save(); ctx.translate(cx, cy - 6 * (1 - D.ease(a))); ctx.rotate(i === 7 || i === 3 ? 0 : -0.12 + 0.05 * Math.sin(T * 0.7 + i)); ctx.scale(la, la); ctx.lineCap = "round"; ctx.lineJoin = "round";
          if (a > 0){ ctx.save(); ctx.globalAlpha = a; ctx.save(); ctx.globalAlpha = a * 0.13; ell(ctx, 0.02, i === 7 ? 0.22 : 0.13, 0.34, 0.05, "#13233a"); ctx.restore(); BETES[i](ctx, T + i); ctx.restore(); } ctx.restore();
          if (gh > 0 && a < 0.5){ ctx.save(); ctx.globalAlpha = gh * 0.6; ctx.setLineDash([4, 4]); ctx.strokeStyle = "#93a5ba"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.ellipse(cx, cy, la * 0.33, 15, -0.1, 0, 6.2832); ctx.stroke(); ctx.restore(); }
          var pr = sait && R.P[i], ny = by + rh * (Math.floor(i / 4) + 1) - 17 + (i > 3 ? -2 : 0), bd = mob ? 0 : 18, nw = Math.min(D.tw(ctx, TX[i][0], mob ? 12.6 : 14, 800), cw - 6 - bd), nx = cx - (nw + bd) / 2; if (sait && i === R.m){ D.rr(ctx, nx - 5, ny - 10.5, nw + bd + 10, 21, 10.5); ctx.fillStyle = "rgba(26,95,168,.14)"; ctx.fill(); ctx.strokeStyle = "#1a5fa8"; ctx.lineWidth = 1.4; ctx.stroke(); }
          var px = mob ? cx - cw / 2 + 17 : nx + 7, py = mob ? by + rh * Math.floor(i / 4) + (i > 3 ? 13 : 17) : ny; D.disc(ctx, px, py, 7.8, pr || !sait ? CB : "#aab5c3"); D.T(ctx, TX[i][2], px, py + 0.5, {s: 12.2, w: 800, c: "#ffffff"}); D.fit(ctx, TX[i][0], nx + bd, ny, cw - 6 - bd, {s: mob ? 12.6 : 14, w: 800, c: pr || !sait ? "#13233a" : "#7c8899", a: "left"}); }); }
      /* indice et échelle de qualité */
      var fy2 = ty + 230, P1 = sait ? [["1,5 × ", D.INK], [String(R.s), D.BLUE], [" + 0,5 × ", D.INK], [String(Math.min(5, R.n)), D.BLUE], [" = ", D.INK], [D.nz(R.ib, 1), q[3]]] : [["indice : ?", D.MUT]]; D.seg(ctx, P1, 22, fy2, mob ? 14 : 16, "left"); if (sait) D.fit(ctx, mob ? [q[1]] : ["qualité " + q[1]], W - 22, fy2, W * 0.4, {s: mob ? 14 : 16, w: 800, c: q[3], a: "right"});
      var gy = ty + 252, gl = 24, gr = W - 24, Q = function(v){ return gl + (gr - gl) * v / 10; }; D.raw(ctx, function(){ ctx.save(); D.rr(ctx, gl, gy - 5, gr - gl, 10, 5); ctx.clip(); [[0, 3, 4], [3, 5, 3], [5, 7, 2], [7, 9, 1], [9, 10, 0]].forEach(function(z){ ctx.fillStyle = QL[z[2]][2]; ctx.fillRect(Q(z[0]), gy - 5, Q(z[1]) - Q(z[0]) - 1.5, 10); }); ctx.restore(); if (sait){ var gx = D.clamp(Q(st.ibv), gl + 13, gr - 13); D.disc(ctx, gx, gy, 14, "#ffffff"); ctx.strokeStyle = q[2]; ctx.lineWidth = 3.4; ctx.beginPath(); ctx.arc(gx, gy, 13, 0, 6.2832); ctx.stroke(); D.T(ctx, D.nz(R.ib, 1), gx, gy + 0.5, {s: 13, w: 800, c: "#13233a"}); } });
      V.end();
      /* cases et note */
      ro.set(0, sait ? R.n + " sur 8" : "?"); ro.set(1, sait ? TX[R.m][1] + " (" + R.s + ")" : "?"); ro.set(2, sait ? D.nz(R.ib, 1) + " / 10" : "?"); ro.set(3, sait ? q[1] : "?");
      var fo = "Indice = 1,5 × sensibilité du groupe le plus exigeant + 0,5 × nombre de groupes (5 au plus)", ca = " = 1,5 × " + R.s + " + 0,5 × " + Math.min(5, R.n) + " = " + D.nz(R.ib, 1) + ".";
      if (!sait) nt("Le filet, ouvert face au courant, retient les petits animaux du fond. On les trie dans un bac blanc pour les reconnaître. " + fo + ".");
      else if (st.my) nt("Rejet caché : la couleur de l'eau ne t'aide plus. Déplace le filet : l'endroit où les perles et les éphémères disparaissent d'un coup est celui du rejet. Décoche la case pour vérifier. " + fo + ca, R.ib >= 7 ? "ok" : "warn");
      else if (st.r <= FOND) nt("Pas de rejet : l'eau reste propre tout le long du ruisseau et les huit groupes sont présents. " + fo + ca, "ok");
      else if (!av) nt("En amont du rejet, l'eau est propre et bien oxygénée : les groupes exigeants sont là. " + fo + ca, "ok");
      else if (R.ib < 5) nt("La pollution organique nourrit des bactéries qui consomment le dioxygène de l'eau : les groupes exigeants disparaissent, les plus tolérants restent. " + fo + ca, "warn");
      else if (dx < 0.25) nt("Juste après le rejet, la pollution organique fait baisser le dioxygène de l'eau : les groupes les plus exigeants manquent déjà. " + fo + ca, R.ib >= 7 ? "ok" : "warn");
      else nt("Plus loin du rejet, la pollution est diluée et dégradée : l'eau s'épure peu à peu et des groupes reviennent. " + fo + ca + " Pollution, distances et seuils : valeurs d'exemple.", R.ib >= 7 ? "ok" : "warn");
    }
    st.ibv = 10; start(); k.draw(render);
    k.loop(function(){ var dt = tick(), i, R; st.T += dt; if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); }
      R = releve(st.x); for (i = 0; i < 8; i++){ var c1 = R.P[i] && (!demo.on || st.sait >= 1) ? 1 : 0; st.pop[i] = demo.on && st.sait < 1 ? (R.P[i] ? st.sait : 0) : D.clamp(st.pop[i] + (c1 ? 1 : -1) * dt * 3.2, 0, 1); } st.ibv += (R.ib - st.ibv) * Math.min(1, dt * 9); render(); }).play();
  }
});
})();
/* </v8 b3-c10-bioindicateur> */
})();
