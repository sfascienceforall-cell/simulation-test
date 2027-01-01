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
/* Biologie 4e · chapitre 1 · Niveaux d'organisation et observation de la cellule */
var B4 = window.B4 = {
  pal: (function(){ var p = SFA.draw.palette; return {acc:p.acc, red:p.red, green:p.green, violet:p.violet, amber:p.amber, teal:p.teal, ink:p.ink, grey:p.grey, light:p.light}; })(),
  ell: function(c, x, y, rx, ry, fill, stroke, lw, rot){
    var ctx = c.ctx; ctx.save(); ctx.beginPath(); ctx.ellipse(x, y, Math.max(0.5, rx), Math.max(0.5, ry), rot || 0, 0, 2 * Math.PI);
    if (fill){ ctx.fillStyle = fill; ctx.fill(); } if (stroke){ ctx.strokeStyle = stroke; ctx.lineWidth = lw || 1.5; ctx.stroke(); } ctx.restore();
  },
  rr: function(c, x, y, w, h, r, fill, stroke, lw){
    var ctx = c.ctx; ctx.save(); ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
    if (fill){ ctx.fillStyle = fill; ctx.fill(); } if (stroke){ ctx.strokeStyle = stroke; ctx.lineWidth = lw || 1.5; ctx.stroke(); } ctx.restore();
  },
  txt: function(c, s, x, y, col, size, align){ SFA.draw.text(c, s, x, y, {size:size || 12, color:col || "#0f1b2d", align:align || "center"}); },
  nice: function(v){ var p = Math.pow(10, Math.floor(Math.log10(v))), m = v / p; return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p; },
  /* longueur lisible à partir d'une taille en mètres */
  len: function(m){
    var S = SFA;
    if (m >= 1) return S.fmt(m, 1) + " m";
    if (m >= 0.01) return S.fmt(m * 100, 1) + " cm";
    if (m >= 0.001) return S.fmt(m * 1000, 1) + " mm";
    if (m >= 1e-6) return S.fmt(m * 1e6, 2) + " µm";
    return S.fmt(m * 1e9, 2) + " nm";
  },
  /* graine pseudo-aléatoire reproductible */
  rng: function(seed){ var s = seed >>> 0; return function(){ s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; },
  /* bruit déterministe 0..1 pour une case (i, j) */
  hash: function(i, j, s){ var x = Math.sin(i * 127.1 + j * 311.7 + (s || 0) * 74.7) * 43758.5453; return x - Math.floor(x); },
  ease: function(x){ x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); },
  /* hauteur du canevas adaptée à la largeur : ratio « étroit » sous la largeur bp (téléphone), « large » au-dessus */
  adapt: function(c, rNarrow, rWide, bp){
    try { Object.defineProperty(c, "ratio", {configurable:true, get:function(){ var w = c.cv.parentNode ? c.cv.parentNode.clientWidth : 600; return w < (bp || 480) ? rNarrow : rWide; }}); c.resize(); } catch (e){}
  },
  /* hexagone (cycle d'un sucre) */
  hex: function(c, x, y, r, fill, stroke, lw){ var ctx = c.ctx; ctx.save(); ctx.beginPath(); for (var i = 0; i < 6; i++){ var a = i * Math.PI / 3 + Math.PI / 6; i ? ctx.lineTo(x + r * Math.cos(a), y + r * Math.sin(a)) : ctx.moveTo(x + r * Math.cos(a), y + r * Math.sin(a)); } ctx.closePath(); if (fill){ ctx.fillStyle = fill; ctx.fill(); } if (stroke){ ctx.strokeStyle = stroke; ctx.lineWidth = lw || 1.2; ctx.stroke(); } ctx.restore(); },
  /* texte sur plusieurs lignes (largeur maxi en px) ; renvoie la hauteur utilisée */
  wrap: function(c, s, x, y, maxW, opt){
    opt = opt || {}; var ctx = c.ctx, size = opt.size || 11, lh = opt.lh || size * 1.3, words = String(s).split(" "), line = "", n = 0;
    ctx.save(); ctx.font = (opt.weight || 600) + " " + size + "px Mulish, system-ui, sans-serif";
    var lines = []; words.forEach(function(w){ var t = line ? line + " " + w : w; if (ctx.measureText(t).width > maxW && line){ lines.push(line); line = w; } else line = t; }); if (line) lines.push(line);
    ctx.restore();
    lines.forEach(function(L, i){ SFA.draw.text(c, L, x, y + i * lh, {size:size, color:opt.color || "#2c3a4e", align:opt.align || "left", weight:opt.weight || 600}); n++; });
    return n * lh;
  },
  /* couleur (approchée) d'une longueur d'onde visible, en [r, g, b] */
  lrgb: function(l){
    var r = 0, g = 0, b = 0;
    if (l < 440){ r = -(l - 440) / 60; b = 1; } else if (l < 490){ g = (l - 440) / 50; b = 1; } else if (l < 510){ g = 1; b = -(l - 510) / 20; } else if (l < 580){ r = (l - 510) / 70; g = 1; } else if (l < 645){ r = 1; g = -(l - 645) / 65; } else r = 1;
    return [Math.round(255 * r), Math.round(255 * g), Math.round(255 * b)];
  }
};

/* <v8 b4-c01-microscope> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : le microscope en volume sur sa paillasse, que l'on tourne ; dessous, le champ vu dans l'oculaire et le centre du champ vu de plus près */
var Q = D.Q, H = 620, BLE = "#1a5fa8", ROU = "#c8372d", VER = "#0f7a5c";
SFA.sim({
  id:"b4-c01-microscope", ch:"c01", tag:"Classique · microscope",
  titre:"Le microscope : grossir ou distinguer ?",
  resume:"Change l'objectif, l'oculaire et la mise au point d'un microscope : l'oculaire agrandit l'image, seul l'objectif fait apparaître des détails nouveaux.",
  but:"Clique la tourelle ou l'oculaire du microscope, et tourne la vis grise pour la mise au point. Le disque de gauche montre le champ, celui de droite le centre de plus près : deux grains voisins sont-ils confondus ou séparés ?",
  aRetenir:"Grossissement = grossissement de l'objectif × grossissement de l'oculaire. Plus on grossit, plus le champ observé est petit. L'oculaire agrandit l'image ; c'est l'objectif qui sépare les détails. Au microscope optique, deux points plus proches que 0,2 µm environ restent confondus ; le microscope électronique descend beaucoup plus bas.",
  piege:"Une image plus grosse n'est pas une image plus riche : si deux points sont confondus par l'objectif, un oculaire plus fort agrandit seulement la tache. Plus l'objectif est fort, plus la mise au point est délicate.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 26, T0 = 0, G = {}, mem = {}, drag = null, orb = Q.orbite(c), h3 = B4.hash;
    var obj = k.seg("Objectif", [[4, "×4"], [10, "×10"], [40, "×40"], [100, "×100"]], 40, stop), oc = k.seg("Oculaire", [[5, "×5"], [10, "×10"], [15, "×15"]], 10, stop);
    var spec = k.select("Préparation sur la lame", [["oig", "Épiderme d'oignon coloré"], ["sang", "Frottis de sang"], ["bac", "Bactéries E. coli"], ["vir", "Virus de la grippe"]], "oig", stop);
    var foc = k.slider("Vis de mise au point", -30, 30, 0.5, 0, "µm", stop);
    k.button("Image nette", function(){ stop(); foc.set(Z0[spec.value]); }, true);
    var demo = D.demo(k, function(){ orb.remet(); spec.set("oig"); foc.set(0); drive(0); }), ro = k.readouts(["Grossissement", "Champ observé", "Plus petit écart visible", "Taille apparente"]), nt = D.note(k);
    function stop(){ demo.stop(); }
    var NA = {4:0.10, 10:0.25, 40:0.65, 100:1.25}, FN = {5:20, 10:18, 15:12}, BAG = {4:"#d6453d", 10:"#e8b923", 40:"#4fa3dc", 100:"#ffffff"}, OB = [4, 10, 40, 100], LEN = {4:0.26, 10:0.33, 40:0.42, 100:0.45};
    var SZ = {oig:250, sang:7.5, bac:2, vir:0.1}, NOM = {oig:"cellule", sang:"globule", bac:"bactérie", vir:"virus"}, EC = {oig:0.45, sang:0.45, bac:0.8, vir:0.15}, N2 = {oig:"grains", sang:"grains", bac:"bactéries", vir:"virus"}, Z0 = {oig:0, sang:8, bac:-9, vir:5};
    /* ce que montre la maquette : tourelle (angle), oculaire posé, hauteur de l'oculaire que l'on change */
    var vu = {phi:2, oc:10, lift:0, obj:40, sens:0};
    function gr(o, q){ return o * q; }
    function res(o){ return 0.61 * 0.55 / NA[o]; }                                                  /* µm, lumière de 550 nm */
    function flouZ(o){ return Math.max(0, Math.abs(foc.value - Z0[spec.value]) - 0.55 / (NA[o] * NA[o]) / 2) * 2 * NA[o]; }   /* tache de défocalisation, µm */
    function sig(o){ var a = res(o) / 2, b = flouZ(o) / 2; return Math.sqrt(a * a + b * b); }
    function lon(u){ return u >= 1000 ? D.nz(u / 1000, 2) + " mm" : D.nz(u, u < 1 ? 2 : 0) + " µm"; }
    /* ---- démo ---- */
    function drive(t){ var o = t < 13.6 ? 40 : t < 25.2 ? 100 : 40, q = t < 7.3 ? 10 : t < 25.2 ? 15 : 10; if (+obj.value !== o) obj.set(o); if (+oc.value !== q) oc.set(q); if (+foc.value) foc.set(0); }
    var TI = [[0, "Grossir suffit-il pour mieux voir ?", null],
      [3.2, [["40 × 10 = "], ["400 fois plus gros", BLE]], ["objectif ×40, oculaire ×10 : on voit le noyau des cellules", "on voit le noyau des cellules"]],
      [7.2, "On met un oculaire plus fort", null],
      [9, [["600 fois : "], ["plus gros, pas plus net", ROU]], ["même objectif, donc mêmes détails : juste une tache agrandie", "même objectif, mêmes détails"]],
      [13.4, "On tourne la tourelle", null],
      [15.2, [["Objectif ×100 : "], ["deux grains !", VER]], ["écartés de 0,45 µm, ils étaient confondus jusqu'ici", "ils étaient confondus jusqu'ici"]],
      [20.2, "Seul l'objectif montre plus de détails", ["grossir ne suffit pas : l'oculaire agrandit, sans rien ajouter", "l'oculaire agrandit, sans rien ajouter"]]];
    /* ---- gestes ---- */
    function zone(p){ var g = G, d = function(z){ return z ? Math.hypot(p.x - z[0], p.y - z[1]) - z[2] : 99; }; return d(g.vis) < 0 ? "vis" : d(g.ocu) < 0 ? "ocu" : d(g.tou) < 0 ? "tou" : d(g.lam) < 0 ? "lam" : null; }
    c.pointer(function(type, q){ var p = V.pt(q), z = zone(p); if (orb.geste(type, p, z || p.y > G.yc)) return;
      if (type === "move"){ c.cv.style.cursor = z === "vis" ? "ew-resize" : z ? "pointer" : p.y < G.yc ? "grab" : "default"; return; }
      if (type === "down" && z){ stop(); if (z === "vis") drag = {x:p.x, f:+foc.value}; if (z === "tou") obj.set(OB[(OB.indexOf(+obj.value) + 1) % 4]); if (z === "ocu") oc.set({5:10, 10:15, 15:5}[oc.value]); if (z === "lam") spec.set({oig:"sang", sang:"bac", bac:"vir", vir:"oig"}[spec.value]); }
      if (type === "drag" && drag) foc.set(D.clamp(Math.round((drag.f + (p.x - drag.x) * 0.2) * 2) / 2, -30, 30)); if (type === "up") drag = null; });
    /* ---- flou gaussien (trois moyennes glissantes), sans filtre du navigateur ---- */
    function flou(x, n, s){ if (s < 0.35) return; var im = x.getImageData(0, 0, n, n), d = im.data, N = n * n, r, w = Math.sqrt(4 * s * s + 1), R = Math.max(1, Math.round((w - 1) / 2)), ch, i, j, q, a = new Float32Array(N), b = new Float32Array(N);
      function passe(u, v){ for (j = 0; j < n; j++){ var l = j * n, so = 0; for (i = -R; i <= R; i++) so += u[l + (i < 0 ? 0 : i >= n ? n - 1 : i)]; for (i = 0; i < n; i++){ v[i * n + j] = so / (2 * R + 1); so += u[l + Math.min(n - 1, i + R + 1)] - u[l + Math.max(0, i - R)]; } } }
      for (ch = 0; ch < 3; ch++){ for (q = 0; q < N; q++) a[q] = d[q * 4 + ch]; for (r = 0; r < 3; r++){ passe(a, b); passe(b, a); } for (q = 0; q < N; q++) d[q * 4 + ch] = a[q]; } x.putImageData(im, 0, 0); }
    function toile(n){ var cv = document.createElement("canvas"); cv.width = cv.height = n; return cv; }
    /* ---- préparations, en µm, centrées sur le détail observé ---- */
    function oignon(x, R, s){ var j, i, P = 66, fin = P * s > 5; x.fillStyle = "#f7e9b9"; x.fillRect(-R, -R, 2 * R, 2 * R);
      function yb(j, X){ return (j - 0.5) * P + (j ? 5 * Math.sin(X * 0.009 + j * 2.1) : 5 * Math.sin(X * 0.009)); } var L = 250, m = Math.ceil(R / L) + 2, M = Math.ceil(R / P) + 1;
      for (j = -M; j <= M; j++) for (i = -m; i <= m; i++){ var of = j ? 250 * h3(j, 3, 1) : -125, x0 = i * L + of + (i && j ? 50 * (h3(i, j, 2) - 0.5) : 0), x1 = (i + 1) * L + of + (i + 1 && j ? 50 * (h3(i + 1, j, 2) - 0.5) : 0), sk = 14 * (h3(i, j, 8) - 0.5), sk1 = 14 * (h3(i + 1, j, 8) - 0.5);
        x.beginPath(); x.moveTo(x0 - sk, yb(j, x0)); x.lineTo((x0 + x1) / 2, yb(j, (x0 + x1) / 2)); x.lineTo(x1 - sk1, yb(j, x1)); x.lineTo(x1 + sk1, yb(j + 1, x1)); x.lineTo((x0 + x1) / 2, yb(j + 1, (x0 + x1) / 2)); x.lineTo(x0 + sk, yb(j + 1, x0)); x.closePath(); x.fillStyle = ["#f8ebbf", "#f4e2a6", "#faf0cd"][Math.floor(h3(i, j, 4) * 3)]; x.fill(); x.lineJoin = "round"; x.strokeStyle = fin ? "#b07a2e" : "rgba(150,100,40,.5)"; x.lineWidth = Math.max(fin ? 4.5 : 3, 0.9 / s); x.stroke(); if (fin){ x.strokeStyle = "rgba(255,246,214,.8)"; x.lineWidth = 1.1; x.stroke(); }
        var c0 = !i && !j, nx = c0 ? 0 : x0 + L * (0.2 + 0.6 * h3(i, j, 5)), ny = c0 ? 0 : yb(j, nx) + P * (0.3 + 0.4 * h3(i, j, 6)); if (!c0 && h3(i, j, 7) < 0.12) continue; x.fillStyle = fin ? "#d08a3a" : "rgba(170,100,40,.75)"; x.beginPath(); x.ellipse(nx, ny, 10.5, 8.5, c0 ? 0 : h3(i, j, 9) * 3, 0, 6.2832); x.fill(); if (fin){ x.strokeStyle = "#8a4d16"; x.lineWidth = 1; x.stroke(); x.fillStyle = "#7a3d0f"; [[-4, 2.4], [3.8, -3]].forEach(function(q){ x.beginPath(); x.arc(nx + q[0], ny + q[1], 1.7, 0, 6.2832); x.fill(); }); } } }
    function sang(x, R, s){ var g = 9.4, a, b, n = Math.ceil(R / g) + 1; x.fillStyle = "#fdf3f2"; x.fillRect(-R, -R, 2 * R, 2 * R); if (3.75 * s < 0.7){ x.fillStyle = "#efbfc2"; x.fillRect(-R, -R, 2 * R, 2 * R); } else for (a = -n; a <= n; a++) for (b = -n; b <= n; b++){ if (h3(a, b, 9) < 0.1 || (Math.abs(a) < 2 && Math.abs(b) < 2)) continue; var X = a * g + (h3(a, b, 1) - 0.5) * 4, Y = b * g + (h3(a, b, 2) - 0.5) * 4; x.fillStyle = "#dd8089"; x.beginPath(); x.arc(X, Y, 3.75, 0, 6.2832); x.fill(); x.fillStyle = "#f2b9bd"; x.beginPath(); x.arc(X, Y, 1.7, 0, 6.2832); x.fill(); }
      var w = 90, m = Math.ceil(R / w) + 1; for (a = -m; a <= m; a++) for (b = -m; b <= m; b++){ if ((a || b) && h3(a, b, 7) > 0.4) continue; blanc(x, a * w + (a || b ? 30 * h3(a, b, 4) : 0), b * w + (a || b ? 30 * h3(a, b, 5) : 0)); } }
    function blanc(x, X, Y){ x.fillStyle = "#e6d6f0"; x.beginPath(); x.arc(X, Y, 6.4, 0, 6.2832); x.fill(); x.strokeStyle = "#b79bd0"; x.lineWidth = 0.3; x.stroke(); x.strokeStyle = "#5f3796"; x.lineWidth = 1.1; x.beginPath(); x.moveTo(X - 3.4, Y - 1.8); x.lineTo(X + 0.6, Y - 3.9); x.lineTo(X + 3.6, Y - 0.4); x.stroke(); x.fillStyle = "#5f3796"; [[-3.4, -1.4, 1.9], [0.6, -3.7, 1.8], [3.8, -0.2, 2]].forEach(function(q){ x.beginPath(); x.arc(X + q[0], Y + q[1], q[2], 0, 6.2832); x.fill(); }); }
    function batons(x, R, s){ var g = 5, a, b, n = Math.ceil(R / g) + 1; x.fillStyle = "#fdf4f6"; x.fillRect(-R, -R, 2 * R, 2 * R); if (2 * s < 0.35){ x.fillStyle = "rgba(208,86,127,.2)"; x.fillRect(-R, -R, 2 * R, 2 * R); return; } x.strokeStyle = "#c33a6d"; x.lineCap = "round"; x.lineWidth = 0.6; function bt(X, Y, an){ x.beginPath(); x.moveTo(X - 0.7 * Math.cos(an), Y - 0.7 * Math.sin(an)); x.lineTo(X + 0.7 * Math.cos(an), Y + 0.7 * Math.sin(an)); x.stroke(); }
      for (a = -n; a <= n; a++) for (b = -n; b <= n; b++){ if (h3(a, b, 3) > 0.55 || (!a && !b)) continue; bt(a * g + (h3(a, b, 1) - 0.5) * 3, b * g + (h3(a, b, 2) - 0.5) * 3, h3(a, b, 4) * 3.1416); } bt(-0.4, 0, 1.5708); bt(0.4, 0, 1.5708); }
    function virus(x, R, s){ var g = 1.1, a, b, n = Math.ceil(R / g) + 1; x.fillStyle = "#faf8fd"; x.fillRect(-R, -R, 2 * R, 2 * R); if (n > 60){ x.fillStyle = "rgba(107,74,160,.03)"; x.fillRect(-R, -R, 2 * R, 2 * R); return; } x.fillStyle = "#5b3c96"; function v(X, Y){ x.beginPath(); x.arc(X, Y, 0.05, 0, 6.2832); x.fill(); } for (a = -n; a <= n; a++) for (b = -n; b <= n; b++) if ((a || b) && h3(a, b, 3) < 0.5) v(a * g + 0.5 * h3(a, b, 1), b * g + 0.5 * h3(a, b, 2)); v(-0.075, 0); v(0.075, 0); }
    function noyau(x, R){ var i, a, r; x.fillStyle = "#f6e6b3"; x.fillRect(-R, -R, 2 * R, 2 * R); for (i = 0; i < 90; i++){ a = h3(i, 1, 11) * 6.2832; r = 11 + 40 * h3(i, 2, 12); x.fillStyle = "rgba(190,140,60,.45)"; x.beginPath(); x.arc(r * Math.cos(a), r * Math.sin(a), 0.5, 0, 6.2832); x.fill(); }
      x.strokeStyle = "#b07a2e"; x.lineWidth = 4.5; [-33, 33].forEach(function(y){ x.beginPath(); x.moveTo(-R, y); x.lineTo(R, y); x.stroke(); });
      x.fillStyle = "#efc282"; x.beginPath(); x.ellipse(0, 0, 10.5, 8.5, 0, 0, 6.2832); x.fill(); x.strokeStyle = "#96561a"; x.lineWidth = 0.5; x.stroke(); x.fillStyle = "#8c4a14"; [[-4, 2.4], [3.8, -3]].forEach(function(q){ x.beginPath(); x.arc(q[0], q[1], 1.7, 0, 6.2832); x.fill(); });
      for (i = 0; i < 330; i++){ a = h3(i, 3, 13) * 6.2832; r = 0.07 + 0.93 * Math.sqrt(h3(i, 4, 14)); var X = 9.8 * r * Math.cos(a), Y = 7.9 * r * Math.sin(a); if (Math.hypot(X, Y) < 0.95) continue; x.fillStyle = "rgba(165,98,36,.7)"; x.beginPath(); x.arc(X, Y, 0.14 + 0.13 * h3(i, 5, 15), 0, 6.2832); x.fill(); } x.fillStyle = "#351503"; [-0.225, 0.225].forEach(function(X){ x.beginPath(); x.arc(X, 0, 0.155, 0, 6.2832); x.fill(); }); }
    function globule(x, R, s){ sang(x, R, 9); x.fillStyle = "#4a1e86"; for (var i = 0; i < 46; i++){ var a = h3(i, 3, 21) * 6.2832, r = 1 + 4.6 * h3(i, 4, 22), X = r * Math.cos(a), Y = r * Math.sin(a); if (Y < 0) Y = -Y; x.globalAlpha = 0.55; x.beginPath(); x.arc(X, Y, 0.15, 0, 6.2832); x.fill(); } x.globalAlpha = 1; x.fillStyle = "#2a0a52"; [-0.225, 0.225].forEach(function(X){ x.beginPath(); x.arc(X, 0, 0.155, 0, 6.2832); x.fill(); }); }
    var cF = {}, cL = {};
    function champ(o, q, R){ var Df = FN[q] * 1000 / o, n = Math.max(60, Math.round(2 * R * 1.4)), s = n / Df, sg = sig(o) * s, cle = [spec.value, o, q, n, sg.toFixed(2)].join(); if (cF.k !== cle){ var cv = toile(n), x = cv.getContext("2d", {willReadFrequently:true}); x.translate(n / 2, n / 2); x.scale(s, s); ({oig:oignon, sang:sang, bac:batons, vir:virus})[spec.value](x, Df / 2 + 5, s); x.setTransform(1, 0, 0, 1, 0, 0); flou(x, n, sg); cF = {k:cle, cv:cv}; } return cF.cv; }
    function ppu(o, q, R){ return o * q * 0.03 * R / 82; }                                            /* px par µm dans la vue de près */
    function pres(o, q, R){ var n = Math.round(2 * R * 1.6), s = ppu(o, q, R) * n / (2 * R), sg = sig(o) * s, cle = [spec.value, o, q, n, sg.toFixed(2)].join(); if (cL.k !== cle){ var cv = toile(n), x = cv.getContext("2d", {willReadFrequently:true}); x.translate(n / 2, n / 2); x.scale(s, s); ({oig:noyau, sang:globule, bac:batons, vir:virus})[spec.value](x, n / 2 / s + 1, s); x.setTransform(1, 0, 0, 1, 0, 0); flou(x, n, sg); cL = {k:cle, cv:cv}; } return cL.cv; }
    /* ---- microscope en volume ---- */
    var AX = 0.14, ZT = 1.10, TH = 0.56;
    /* cylindre ou cône quelconque entre deux points de l'espace */
    function tube(x, Y, p, q, r0, r1, col, o){ o = o || {}; var A = Y.I(p[0], p[1], p[2]), B = Y.I(q[0], q[1], q[2]), K = Y.rx, dx = B[0] - A[0], dy = B[1] - A[1], l = Math.hypot(dx, dy), L = Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2]) * K, a = l > 0.01 ? Math.atan2(dy, dx) : -Math.PI / 2, e = Math.sqrt(Math.max(0, 1 - (l / L) * (l / L)));
      x.save(); x.translate(A[0], A[1]); x.rotate(a); var R = Math.max(r0, r1) * K, a0 = r0 * K, a1 = r1 * K, inv = Math.cos(a) < 0 ? -1 : 1, g = D.lin(x, 0, -R * inv, 0, R * inv, [[0, D.shade(col, -0.02)], [0.3, D.shade(col, 0.42)], [0.62, D.shade(col, -0.06)], [1, D.shade(col, -0.36)]]); x.fillStyle = g; x.beginPath(); x.ellipse(0, 0, a0 * e, a0, 0, Math.PI / 2, Math.PI * 1.5); x.lineTo(l, -a1); x.ellipse(l, 0, a1 * e, a1, 0, -Math.PI / 2, Math.PI / 2); x.closePath(); x.fill(); if (!o.nu){ x.beginPath(); x.ellipse(o.bas ? 0 : l, 0, (o.bas ? a0 : a1) * e, o.bas ? a0 : a1, 0, 0, 6.2832); x.fillStyle = o.haut || D.shade(col, 0.2); x.fill(); } x.restore(); }
    function dir(ph){ var n = [-Math.sin(TH), 0, -Math.cos(TH)], u = [Math.cos(TH), 0, -Math.sin(TH)], cp = Math.cos(ph) * Math.sin(TH), sp = Math.sin(ph) * Math.sin(TH), ct = Math.cos(TH); return [n[0] * ct + u[0] * cp, sp, n[2] * ct + u[2] * cp]; }
    function objectif(x, Y, v, ph, nu){ var d = dir(ph), L = LEN[v], f = function(z){ return [AX + d[0] * z, d[1] * z, ZT + d[2] * z]; }, arg = nu ? "#9fb0c6" : "#c6cfda"; tube(x, Y, f(0.04 + L), f(0.04 + L * 0.74), 0.028, 0.057, "#6f7d90", {bas:1, haut:"#20304a"}); tube(x, Y, f(0.04 + L * 0.74), f(0.05), 0.061, 0.061, arg, {nu:1}); tube(x, Y, f(0.04 + L * 0.60), f(0.04 + L * 0.46), 0.0635, 0.0635, BAG[v], {nu:1}); }
    function scope(x, Y, o){ var n = Y.n, bl = n ? "#a9b9d0" : "#e6ecf3", nv = n ? "#1a2c49" : "#2c4060", I = Y.I, dz = foc.value / 30 * 0.03, f = 0.5 + 0.5 * Math.sin(T0 * 5);
      Y.ombre(x, 0.02, 0.02, 0.56, 0.20);
      Y.boite(x, -0.56, -0.30, 0, 1.02, 0.60, 0.05, nv); Y.boite(x, -0.54, -0.28, 0.05, 0.98, 0.56, 0.11, bl);
      /* potence */ Y.boite(x, -0.54, -0.13, 0.16, 0.22, 0.26, 1.10, bl); Y.poly(x, [[-0.32, -0.07, 0.24], [-0.32, 0.07, 0.24], [-0.32, 0.07, 1.06], [-0.32, -0.07, 1.06]], n ? "#8294ad" : "#c3cedb");
      /* vis de mise au point : deux molettes sur le côté */ [[0.13, 0.20, 0.125, n ? "#3a4f70" : "#5b6f8e"], [0.20, 0.27, 0.075, n ? "#7f93b0" : "#aab8ca"]].forEach(function(m){ tube(x, Y, [-0.43, m[0], 0.46], [-0.43, m[1], 0.46], m[2], m[2], m[3]); });
      var ro1 = foc.value / 30 * 3.1416, i; for (i = 0; i < 12; i++){ var a = ro1 + i * 0.5236, p = I(-0.43 + 0.088 * Math.cos(a), 0.201, 0.46 + 0.088 * Math.sin(a)), q = I(-0.43 + 0.118 * Math.cos(a), 0.201, 0.46 + 0.118 * Math.sin(a)); D.line(x, [p, q], "rgba(255,255,255,.55)", 1.2); } var m0 = I(-0.43, 0.27, 0.46), m1 = I(-0.43 + 0.05 * Math.cos(ro1 - 1.57), 0.271, 0.46 - 0.05 * Math.sin(ro1 - 1.57)); D.line(x, [m0, m1], nv, 2); G.vis = [m0[0], m0[1], 0.17 * Y.rx];
      /* lampe et faisceau */ tube(x, Y, [AX, 0, 0.16], [AX, 0, 0.23], 0.12, 0.10, nv, {haut:"#ffe9a3"}); var L0 = I(AX, 0, 0.23); D.disc(x, L0[0], L0[1], 0.24 * Y.S, D.rad(x, L0[0], L0[1], 2, 0.24 * Y.S, [[0, "rgba(255,214,90,.75)"], [1, "rgba(255,214,90,0)"]]));
      function rai(z0, z1, r0, r1, al){ var a = I(AX, 0, z0), b = I(AX, 0, z1); x.fillStyle = "rgba(255,206,70," + al + ")"; x.beginPath(); x.moveTo(a[0] - r0 * Y.rx, a[1]); x.lineTo(b[0] - r1 * Y.rx, b[1]); x.lineTo(b[0] + r1 * Y.rx, b[1]); x.lineTo(a[0] + r0 * Y.rx, a[1]); x.fill(); for (var i = 0; i < 4; i++){ var u = (T0 * 0.8 + i / 4) % 1, P = I(AX, 0, D.lerp(z0, z1, u)); D.disc(x, P[0] + (i % 2 ? 1 : -1) * D.lerp(r0, r1, u) * Y.rx * 0.35, P[1], 2.1, "rgba(255,255,255,.95)"); } }
      rai(0.23, 0.465 + dz, 0.085, 0.045, 0.55);
      /* platine, lame et préparation */ tube(x, Y, [AX, 0, 0.38 + dz], [AX, 0, 0.47 + dz], 0.075, 0.095, n ? "#3a4f70" : "#5b6f8e", {nu:1}); Y.boite(x, -0.33, -0.10, 0.42 + dz, 0.14, 0.20, 0.09, nv); Y.boite(x, -0.22, -0.34, 0.47 + dz, 0.72, 0.68, 0.05, n ? "#22344f" : "#34455f"); var zp = 0.52 + dz; Y.disque(x, AX, 0, zp, 0.075, "#fff0b8", 0.95); Y.boite(x, AX - 0.10, -0.30, zp, 0.20, 0.60, 0.012, n ? ["#a9cfea", "#6d93b3", "#5c809f"] : ["#dff1fc", "#9cc3de", "#88b2cf"]);
      Y.disque(x, AX, 0, zp + 0.013, 0.085, {oig:"#e3b355", sang:"#d9626c", bac:"#d05b8a", vir:"#b6a3d6"}[spec.value], 0.9); Y.disque(x, AX, 0, zp + 0.013, 0.032, "#fff3c4", 0.95); [-0.25, 0.21].forEach(function(b){ Y.boite(x, AX - 0.16, b, zp + 0.012, 0.28, 0.04, 0.012, n ? "#8fa5c4" : "#aebccd"); }); var pl = I(AX, 0.24, zp); G.lam = [pl[0], pl[1], 0.13 * Y.rx];
      var tip = ZT - 0.04 - LEN[vu.obj]; if (o > 0.5) rai(zp + 0.013, Math.max(tip, zp + 0.02), 0.03, 0.026, 0.6);
      /* objectifs, du fond vers l'avant, puis la tourelle */ [0, 1, 2, 3].map(function(j){ var ph = (j - vu.phi) * 1.5708, d = dir(ph); return [Y.prof(d[0], d[1]), j, ph]; }).sort(function(a, b){ return a[0] - b[0]; }).forEach(function(z){ objectif(x, Y, OB[z[1]], z[2], n); });
      var nn = [-Math.sin(TH), 0, -Math.cos(TH)]; tube(x, Y, [AX + nn[0] * 0.085, 0, ZT + nn[2] * 0.085], [AX - nn[0] * 0.03, 0, ZT - nn[2] * 0.03], 0.165, 0.175, n ? "#22344f" : "#3c5070"); var t0 = I(AX, 0, ZT - 0.12); G.tou = [t0[0], t0[1], 0.20 * Y.rx];
      /* tête, tube incliné, oculaire */ Y.boite(x, -0.58, -0.13, 1.16, 0.86, 0.26, 0.20, bl); Y.poly(x, [[-0.50, 0.13, 1.22], [0.18, 0.13, 1.22], [0.18, 0.13, 1.245], [-0.50, 0.13, 1.245]], n ? "#4f79b5" : "#3f79b8"); var u = 0.7071, B0 = [0.08, 0, 1.33], at = function(z){ return [B0[0] + u * z, 0, B0[2] + u * z]; }; tube(x, Y, at(0), at(0.33), 0.105, 0.095, bl, {haut:nv}); var e = 0.33 + vu.lift * 0.34; if (vu.lift > 0.02) tube(x, Y, at(0.26), at(0.34), 0.082, 0.082, nv, {haut:"#0b1424"}); x.save(); x.globalAlpha *= 1 - 0.55 * vu.lift; tube(x, Y, at(e), at(e + 0.05 + vu.oc * 0.004), 0.078, 0.078, n ? "#5b7196" : "#4a5f80"); tube(x, Y, at(e + 0.05 + vu.oc * 0.004), at(e + 0.16), 0.092, 0.084, nv, {haut:"#0b1424"}); var E0 = at(e + 0.16), P = I(E0[0], 0, E0[2]), rr = 0.05 * Y.rx; D.disc(x, P[0], P[1], rr, o > 0.5 ? "rgba(255,232,150,.95)" : "rgba(120,140,170,.9)"); x.restore(); G.ocu = [P[0], P[1] + 6, 0.17 * Y.rx]; G.pO = P; G.pT = I(AX + 0.05, 0, ZT - 0.02 - LEN[vu.obj] * 0.62); }
    function decor(x, Y){ var n = Y.n; /* moitié d'oignon */ var p = Y.I(-0.52, 0.42, 0.13), R = 0.155, rx = R * Y.rx, ry = R * Y.ry, i; Y.ombre(x, -0.52, 0.42, 0.15, 0.24); x.fillStyle = D.lin(x, p[0] - rx, 0, p[0] + rx, 0, [[0, "#d98a45"], [0.35, "#f0b877"], [1, "#9c5520"]]); x.beginPath(); x.ellipse(p[0], p[1], rx, 0.15 * Y.vz + ry * 0.5, 0, 0, Math.PI); x.ellipse(p[0], p[1], rx, ry, 0, Math.PI, 6.2832); x.fill(); ["#c98fb4", "#fdf3ec", "#dcb0cb", "#fdf6ef", "#dcb0cb", "#fdf6ef", "#d3a0c0", "#f6ead0"].forEach(function(c1, i){ var q = 1 - i * 0.125; x.fillStyle = n ? D.shade(c1, -0.22) : c1; x.beginPath(); x.ellipse(p[0], p[1], rx * q * 0.97, ry * q * 0.97, 0, 0, 6.2832); x.fill(); }); }
    function flacon(x, Y){ var a = 0.74, b = -0.34; Y.ombre(x, a, b, 0.11, 0.24); Y.cyl(x, a, b, 0, 0.095, 0.26, Y.n ? "#7a4414" : "#b4661f"); Y.cyl(x, a, b, 0.07, 0.0965, 0.12, "#f4f7fa", {haut:"rgba(0,0,0,0)"}); Y.cyl(x, a, b, 0.26, 0.045, 0.05, Y.n ? "#1a2c49" : "#2c4060"); Y.cyl(x, a, b, 0.31, 0.036, 0.09, Y.n ? "#8a93a0" : "#3b4b62"); }
    /* ---- image ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), o = vu.obj, q = vu.oc, g = o * q, pu = spec.value, sg = sig(o), sep = EC[pu] >= 2 * sg, flu = flouZ(o) > 0.35 * res(o) + 0.05, lum = (1 - D.clamp(Math.abs(vu.sens) / 0.3, 0, 1)) * (1 - D.clamp(vu.lift * 6, 0, 1)), dit = !on || t >= 9, ix = {4:0, 10:1, 40:2, 100:3}[o];
      Q.fond(ctx, c.W, c.H); var deux = "deux " + N2[pu];
      if (on) Q.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3)); else if (lum < 0.5) Q.head(ctx, W, vu.lift > 0.02 ? "On change l'oculaire" : "On tourne la tourelle", null); else Q.head(ctx, W, [[o + " × " + q + " = "], [D.fx(g, 0) + " fois", BLE]], flu ? "image floue : tourne la vis de mise au point" : [deux + " à " + D.nz(EC[pu], 2) + " µm l'un" + (pu === "bac" ? "e" : "") + " de l'autre : " + (sep ? "séparé" : "confondu") + (pu === "bac" ? "e" : "") + "s", deux + " : " + (sep ? "séparé" : "confondu") + (pu === "bac" ? "e" : "") + "s"], 1, flu ? ROU : sep ? VER : ROU);
      var yc = G.yc = mob ? 408 : 390, SS = Math.min(W / 2.82, mob ? 122 : 116), pts = [[-0.98, -0.6], [0.98, -0.6], [0.98, 0.6], [-0.98, 0.6], [0.98, 0.6, -0.2], [-0.98, 0.6, -0.2], [0.98, -0.6, -0.2], [0.5, 0, 1.78], [-0.58, 0.13, 1.37], [-0.58, -0.13, 1.37]], Y = Q.cadre(SS, W * 0.5, yc - 0.95 * SS, dk, orb, pts, W, 78, yc - 6);
      Q.scene(ctx, function(){ Q.calque(mem, ctx, W, H, "d" + Y.S.toFixed(2) + Y.CX.toFixed(1) + Y.CY.toFixed(1), function(x){ Y.socle(x, -0.98, 0.98, -0.6, 0.6, {sol:"carrelage", pas:0.2, ep:0.12}); flacon(x, Y); }); scope(ctx, Y, lum); decor(ctx, Y); });
      var fs = mob ? 14 : 15; Q.tag(ctx, Math.max(W * 0.5 + 96, G.pO[0] + 84), G.pO[1] + 20, [["oculaire ×" + q, "#10305c", fs]], G.pO[0] + 0.09 * Y.rx, G.pO[1] + 12, W); Q.tag(ctx, G.pT[0] + (mob ? 104 : 118), G.pT[1] + 4, [["objectif ×" + o, "#10305c", fs]], G.pT[0] + 4, G.pT[1], W);
      if (!on){ D.raw(ctx, function(){ D.appel(ctx, G.vis[0], G.vis[1], 0.15 * Y.rx, dk ? "#9cc8ff" : "#1a5fa8", T0); }); } if (!SFA.studio) orb.conseil(ctx, 92, yc - 20, T0);
      /* carte : le champ, puis le centre vu de près */
      var x0 = 14, w0 = W - 28, h0 = H - yc - 14; Q.carte(ctx, x0, yc, w0, h0); var R = Math.min((w0 - 44) / 4, (h0 - 58) / 2), xa = x0 + w0 * 0.25 + 2, xb = x0 + w0 * 0.75 - 2, yy = yc + 29 + R, Ra = R * Math.min(1, FN[q] * q / 180), Df = FN[q] * 1000 / o, IA = champ(o, q, Ra), IB = pres(o, q, R);
      D.T(ctx, mob ? "dans l'oculaire" : "ce que tu vois dans l'oculaire", xa, yc + 15, {s:mob ? 13.5 : 14, w:800}); D.T(ctx, mob ? "centre, de plus près" : "le centre, de plus près", xb, yc + 15, {s:mob ? 13.5 : 14, w:800});
      D.raw(ctx, function(){ ctx.fillStyle = dk ? "rgba(120,170,235,.20)" : "rgba(60,130,210,.16)"; ctx.beginPath(); ctx.moveTo(xa, yy - 5); ctx.lineTo(xb - R * 0.25, yy - R * 0.97); ctx.lineTo(xb - R * 0.25, yy + R * 0.97); ctx.lineTo(xa, yy + 5); ctx.fill();
        D.disc(ctx, xa, yy, R + 3, "#0c1422"); ctx.save(); ctx.beginPath(); ctx.arc(xa, yy, Ra, 0, 6.2832); ctx.clip(); ctx.drawImage(IA, xa - Ra, yy - Ra, 2 * Ra, 2 * Ra); ctx.fillStyle = D.rad(ctx, xa, yy, Ra * 0.66, Ra, [[0, "rgba(10,18,32,0)"], [1, "rgba(10,18,32,.34)"]]); ctx.fillRect(xa - Ra, yy - Ra, 2 * Ra, 2 * Ra); ctx.restore();
        ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 3.6; ctx.beginPath(); ctx.arc(xa, yy, Math.max(7, R / ppu(o, q, R) * 2 * Ra / Df), 0, 6.2832); ctx.stroke(); ctx.strokeStyle = BLE; ctx.lineWidth = 1.9; ctx.stroke();
        D.disc(ctx, xb, yy, R + 3, dk ? "#7db2ff" : BLE); ctx.save(); ctx.beginPath(); ctx.arc(xb, yy, R, 0, 6.2832); ctx.clip(); ctx.drawImage(IB, xb - R, yy - R, 2 * R, 2 * R); ctx.restore();
        /* repères des deux détails */ var e = EC[pu] * ppu(o, q, R) / 2, yr = yy + Math.max(9, 0.17 * ppu(o, q, R) + 8) + (pu === "bac" ? 0.9 * ppu(o, q, R) : 0); if (lum > 0.5 && e > 0.9 && yr + 16 < yy + R){ [-1, 1].forEach(function(d){ D.line(ctx, [[xb + d * e, yr], [xb + d * e, yr + 11]], BLE, 2); }); if (yr + 34 < yy + R) D.T(ctx, D.nz(EC[pu], 2) + " µm", xb, yr + 23, {s:14, w:800, c:BLE, halo:"rgba(255,255,255,.88)"}); }
        if (lum < 1){ ctx.fillStyle = "rgba(8,14,26," + 0.86 * (1 - lum) + ")"; ctx.beginPath(); ctx.arc(xa, yy, R + 3, 0, 6.2832); ctx.fill(); ctx.beginPath(); ctx.arc(xb, yy, R + 3, 0, 6.2832); ctx.fill(); }
        /* échelle */ var ba = D.nice(Df / 4.2), bp = ba / Df * 2 * Ra; if (lum > 0.5){ D.line(ctx, [[xa - bp / 2, yy + Ra * 0.74], [xa + bp / 2, yy + Ra * 0.74]], "#ffffff", 6); D.line(ctx, [[xa - bp / 2, yy + Ra * 0.74], [xa + bp / 2, yy + Ra * 0.74]], "#13233a", 3); D.T(ctx, lon(ba), xa, yy + Ra * 0.74 - 13, {s:13.5, w:800, c:"#13233a", halo:"rgba(255,255,255,.88)"}); } });
      var ye = yy + R + 17; D.T(ctx, "largeur : " + (lum < 0.5 ? "?" : lon(Df)), xa, ye, {s:14, w:700, c:D.MUT}); D.T(ctx, lum < 0.5 || !dit ? deux + " ?" : flu ? "flou" : (mob ? N2[pu] : deux + " :") + " " + (sep ? "séparé" : "confondu") + (pu === "bac" ? "e" : "") + "s", xb, ye, {s:mob && pu === "bac" ? 13 : 14, w:800, c:lum < 0.5 || !dit ? D.MUT : flu ? D.RED : sep ? D.GREEN : D.RED});
      V.end();
      var tr = lum < 0.5, ap = SZ[pu] * g / 1000; ro.set(0, tr || (on && t < 3.2) ? "?" : "×" + D.fx(g, 0) + " (" + o + " × " + q + ")"); ro.set(1, tr ? "?" : lon(Df)); ro.set(2, tr || !dit ? "?" : D.nz(2 * sg, 2) + " µm"); ro.set(3, tr || (on && t < 3.2) ? "?" : NOM[pu] + " : " + D.nz(ap, ap < 1 ? 2 : 1) + " mm");
      nt(flu && !tr ? "L'image est floue. Plus l'objectif est fort, plus la mise au point est précise : tourne doucement la vis, ou clique « Image nette »." : pu === "vir" ? "Un virus mesure environ 0,1 µm : aucun objectif de microscope optique ne le montre nettement. Il faut un microscope électronique." : dit ? "Avec l'objectif ×" + o + ", deux points plus proches que " + D.nz(res(o), 2) + " µm environ se confondent, quel que soit l'oculaire (calcul pour une lumière verte)." + (o === 100 ? " Cet objectif s'emploie avec une goutte d'huile sur la lame." : "") : "L'image passe par deux lentilles : l'objectif, près de la lame, puis l'oculaire, près de l'œil. Leurs grossissements se multiplient.", flu ? "warn" : ""); }
    /* la tourelle tourne et l'oculaire se soulève : le champ s'éteint pendant ce temps */
    function bouge(dt){ var j = OB.indexOf(+obj.value), d = j - vu.phi; if (d > 2) d -= 4; if (d < -2) d += 4; var p = dt * 2.6; if (Math.abs(d) <= p){ vu.phi = j; vu.sens = 0; } else { vu.phi = (vu.phi + Math.sign(d) * p + 4) % 4; vu.sens = d; } vu.obj = Math.abs(d) < 0.5 ? +obj.value : vu.obj; if (+oc.value !== vu.oc){ vu.lift += dt * 2.6; if (vu.lift >= 1){ vu.lift = 1; vu.oc = +oc.value; } } else vu.lift = Math.max(0, vu.lift - dt * 2.6); }
    k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } bouge(dt); render(); }).play(); drive(0);
  }
});
})();
/* </v8 b4-c01-microscope> */

/* <v8 b4-c01-zoom> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : un zoom continu de l'enfant à l'atome, objets au trait avec leur cote ; dessous, l'échelle où chaque saut divise la taille par 10 */
var M = D.M, H = 600, B = 176;
SFA.sim({
  id:"b4-c01-zoom", ch:"c01", tag:"Puissances de 10 · zoom",
  titre:"Zoom 10ⁿ : du mètre à l'atome",
  resume:"Un zoom continu, de l'enfant à l'atome : chaque saut sur l'échelle divise la taille par 10. Tu vois quand il faut changer d'instrument.",
  but:"Glisse l'anneau bleu le long de l'échelle, ou glisse directement dans le cadre : l'image zoome et la taille change dans l'égalité. Le trait vert dit avec quoi on peut encore voir l'objet.",
  aRetenir:"Chaque pas de l'échelle divise la taille par 10. Un globule rouge (7 µm) est environ 140 000 fois plus petit qu'un enfant d'1 m. L'œil nu distingue ≈ 0,1 mm, le microscope optique ≈ 0,2 µm ; au-delà, il faut un microscope électronique.",
  piege:"Sur cette échelle, des distances égales ne sont pas des différences égales : de 10⁻⁶ m à 10⁻⁷ m, on divise par 10, on ne retranche pas 10⁻⁷ m.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 26.4, T0 = 0, G = {}, drag = null, N = 0, h3 = B4.hash;
    var n = k.slider("Exposant n (taille = 10ⁿ m)", -10, 0, 0.1, -5, "", function(){ stop(); });
    /* nom, article, taille (m), texte de la taille, largeur et hauteur du dessin (taille = 1), cote verticale ?, dessin */
    var OB = [["enfant", "un enfant", 1, "1 m", 0.42, 1, 1, enfant], ["main d'adulte", "une main d'adulte", 0.18, "18 cm", 0.58, 1, 1, main], ["fourmi", "une fourmi", 5e-3, "5 mm", 1.06, 0.55, 0, fourmi], ["ovule humain", "un ovule humain", 1.2e-4, "0,12 mm", 1, 1, 0, ovule], ["globule rouge", "un globule rouge", 7e-6, "7 µm", 1, 1, 0, globule], ["bactérie", "une bactérie E. coli", 2e-6, "2 µm", 1.1, 0.4, 0, bacterie], ["mitochondrie", "une mitochondrie", 1e-6, "1 µm", 1, 0.52, 0, mito], ["virus de la grippe", "un virus de la grippe", 1e-7, "0,1 µm", 1, 1, 0, virus], ["ribosome", "un ribosome", 2.5e-8, "25 nm", 1, 0.96, 0, ribosome], ["ADN", "une molécule d'ADN, large de 2 nm", 2e-9, "2 nm", 1, 1.24, 0, adn], ["atome d'hydrogène", "un atome d'hydrogène", 1e-10, "0,1 nm", 1, 1, 0, atome]];
    OB.forEach(function(o){ o.n = Math.log(o[2]) / Math.LN10; }); var DI = OB.slice(1).map(function(o, i){ var a = OB[i]; return (a[4] * a[2] + o[4] * o[2]) / 2 + 0.12 * a[2]; });
    k.button("Objet suivant", function(){ var i, m = 0; stop(); for (i = 0; i < OB.length; i++) if (OB[i].n < N - 0.06){ m = i; break; } N = OB[m].n; n.set(Math.round(N * 10) / 10); }, true);
    var demo = D.demo(k, function(){ drive(0); }), ro = k.readouts(["Taille 10ⁿ m", "Fois plus petit qu'1 m", "Visible avec", "Objet le plus proche"]), nt = D.note(k);
    function stop(){ demo.stop(); N = +n.value; }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    function drive(t){ N = t < 3.2 ? D.lerp(0, -0.745, D.ease(D.u(t, 1, 3.2))) : t < 8 ? D.lerp(-0.745, -4, D.u(t, 3.2, 7.9)) : va(t, [[11.4, -4], [13.9, -7], [17.4, -7], [19.9, -10]]); n.set(Math.round(N * 10) / 10); }
    var TI = [[0, "Combien de zooms jusqu'à l'atome ?", null],
      [3.2, [["Un zoom : "], ["10 fois plus petit", "OR"]], ["chaque saut sur l'échelle divise la taille par 10", "chaque saut divise la taille par 10"]],
      [8, [["4 zooms : "], ["un ovule", "BL"]], ["0,12 mm : tout juste visible à l'œil nu"]],
      [11.4, "Encore 3 zooms", null],
      [14, [["7 zooms : "], ["un virus", "BL"]], ["0,1 µm : il faut un microscope électronique", "0,1 µm : microscope électronique"]],
      [17.4, "Et encore 3 zooms", null],
      [20, [["10 zooms : "], ["l'atome", "BL"]], ["0,1 nm : 1 m divisé dix fois de suite par 10", "0,1 nm : 1 m divisé dix fois par 10"]]];
    /* ---- gestes ---- */
    c.pointer(function(type, q){ var p = V.pt(q), A = G.A; if (!A) return; var ax = p.y > A.y - 34 && p.y < A.y + 44, ca = p.y > A.h0 && p.y < A.h1; if (type === "move"){ c.cv.style.cursor = ax || ca ? "ew-resize" : "default"; return; }
      if (type === "down" && (ax || ca)){ stop(); drag = {m:ax ? "a" : "c", x:p.x, n:N}; } if (drag && (type === "down" || type === "drag")){ var z = drag.m === "a" ? (A.L - p.x) / (A.R - A.L) * 10 : drag.n - (drag.x - p.x) / 90; if (drag.m === "a" || type === "drag"){ N = D.clamp(z, -10, 0); OB.forEach(function(o){ if (Math.abs(o.n - N) < 0.07) N = o.n; }); for (var e = 0; e >= -10; e--) if (Math.abs(e - N) < 0.05) N = e; n.set(Math.round(N * 10) / 10); } } if (type === "up") drag = null; });
    c.cv.style.touchAction = "pan-y";
    /* ---- plume : tout se dessine dans un repère où la taille de l'objet vaut 1 ---- */
    var x, LW, NU; function te(a){ return NU ? D.mix(a, "#101a2b", 0.70) : a; } function en(){ return NU ? "#eef2f8" : "#15191f"; }
    function bord(f, w){ if (f){ x.fillStyle = te(f); x.fill(); } x.strokeStyle = en(); x.lineWidth = (w || 1.7) * LW; x.lineJoin = x.lineCap = "round"; x.stroke(); }
    function ell(a, b, r, s, f, w){ x.beginPath(); x.ellipse(a, b, r, s == null ? r : s, 0, 0, 6.2832); bord(f, w); }
    function pt(a, b, r, al){ x.globalAlpha *= al || 1; x.fillStyle = en(); x.beginPath(); x.arc(a, b, r, 0, 6.2832); x.fill(); x.globalAlpha /= al || 1; }
    function trait(P, w, al){ x.save(); x.globalAlpha *= al || 1; x.beginPath(); P.forEach(function(p, i){ x[i ? "lineTo" : "moveTo"](p[0], p[1]); }); x.strokeStyle = en(); x.lineWidth = (w || 1.3) * LW; x.lineJoin = x.lineCap = "round"; x.stroke(); x.restore(); }
    /* réunion de bâtons arrondis : d'abord le contour, puis l'intérieur */
    function batons(L, f){ x.lineJoin = x.lineCap = "round"; [0, 1].forEach(function(z){ L.forEach(function(b){ x.beginPath(); b[0].forEach(function(p, i){ x[i ? "lineTo" : "moveTo"](p[0], p[1]); }); if (b[2]){ x.closePath(); x.fillStyle = z ? te(f) : en(); x.fill(); } x.strokeStyle = z ? te(f) : en(); x.lineWidth = b[1] + (z ? 0 : 3.4 * LW); x.stroke(); }); }); }
    function enfant(){ [-1, 1].forEach(function(s){ batons([[[[s * 0.05, 0.05], [s * 0.056, 0.43]], 0.082]], "#c9d3df"); ell(s * 0.066, 0.472, 0.052, 0.026, "#8f99a6"); batons([[[[s * 0.112, -0.215], [s * 0.152, -0.07], [s * 0.15, 0.055]], 0.046]], "#f3dcc8"); batons([[[[s * 0.10, -0.225], [s * 0.134, -0.13]], 0.066]], "#e6ecd9"); });
      batons([[[[0, -0.32], [0, -0.26]], 0.05]], "#f3dcc8"); batons([[[[-0.075, -0.235], [0.075, -0.235], [0.068, 0.045], [-0.068, 0.045]], 0.06, 1]], "#e6ecd9"); trait([[0, 0.075], [0, 0.10]], 1.2); ell(0, -0.405, 0.084, 0.095, "#f3dcc8"); x.beginPath(); x.moveTo(-0.088, -0.39); x.bezierCurveTo(-0.11, -0.53, 0.11, -0.53, 0.088, -0.39); x.bezierCurveTo(0.07, -0.45, 0.02, -0.455, -0.01, -0.45); x.bezierCurveTo(-0.05, -0.45, -0.075, -0.43, -0.088, -0.39); x.closePath(); bord("#a98f78"); }
    function main(){ batons([[[[-0.13, 0.06], [0.13, 0.06], [0.145, 0.24], [0.085, 0.40], [0.08, 0.47], [-0.08, 0.47], [-0.085, 0.40], [-0.14, 0.24]], 0.07, 1], [[[-0.135, 0.05], [-0.16, -0.30]], 0.083], [[[-0.045, 0.02], [-0.05, -0.455]], 0.087], [[[0.05, 0.03], [0.064, -0.36]], 0.083], [[[0.138, 0.06], [0.175, -0.21]], 0.072], [[[-0.13, 0.29], [-0.225, 0.14], [-0.275, 0.02]], 0.088]], "#f6e2d1");
      [[-0.142, -0.06, -0.153, -0.18], [-0.047, -0.10, -0.049, -0.27], [0.055, -0.07, 0.06, -0.20], [0.152, -0.03, 0.163, -0.11]].forEach(function(f){ [[f[0], f[1]], [f[2], f[3]]].forEach(function(p){ trait([[p[0] - 0.03, p[1]], [p[0] + 0.03, p[1]]], 1.1, 0.6); }); }); x.save(); x.globalAlpha *= 0.65; x.strokeStyle = en(); x.lineWidth = 1.2 * LW; x.beginPath(); x.moveTo(-0.155, 0.10); x.bezierCurveTo(-0.06, 0.12, 0.02, 0.08, 0.06, 0.20); x.moveTo(0.155, 0.10); x.bezierCurveTo(0.08, 0.10, 0.03, 0.10, -0.03, 0.055); x.moveTo(-0.10, 0.12); x.bezierCurveTo(0, 0.20, 0, 0.32, -0.02, 0.42); x.stroke(); x.restore(); }
    function fourmi(){ var w = function(i){ return 0.012 * Math.sin(T0 * 3 + i * 2.1); }; [[0.00, -0.13, -0.20, 0.55], [0.07, 0.07, 0.10, 0.55], [0.15, 0.24, 0.32, 0.55], [-0.02, -0.17, -0.26, 1], [0.06, 0.02, 0.03, 1], [0.14, 0.27, 0.38, 1]].forEach(function(l, i){ trait([[l[0], 0.02], [l[1], -0.11 + w(i)], [l[2], 0.24]], 2.6, l[3]); });
      ell(-0.30, 0.0, 0.20, 0.135, "#b9aa9c"); [-0.40, -0.30, -0.20].forEach(function(a, i){ x.beginPath(); x.ellipse(a - 0.03, 0, 0.04, [0.10, 0.128, 0.125][i], 0, -1.25, 1.25); x.strokeStyle = en(); x.lineWidth = 1.1 * LW; x.stroke(); }); ell(-0.085, 0.005, 0.03, 0.045, "#b9aa9c"); ell(0.075, -0.02, 0.14, 0.072, "#cbbfb3"); ell(0.30, -0.02, 0.105, 0.088, "#b9aa9c"); trait([[0.34, -0.09], [0.40, -0.21 + w(1)], [0.50, -0.15 + w(2)]], 2); trait([[0.31, -0.10], [0.345, -0.23 + w(3)], [0.45, -0.22 + w(4)]], 2); pt(0.325, -0.045, 0.016); trait([[0.395, 0.02], [0.43, 0.045], [0.40, 0.06]], 1.8); }
    function ovule(){ ell(0, 0, 0.5, 0.5, "#eef1f4"); ell(0, 0, 0.425, 0.425, "#fbedcb"); for (var i = 0; i < 70; i++){ var a = h3(i, 1, 3) * 6.2832, r = 0.40 * Math.sqrt(h3(i, 2, 4)); if (Math.hypot(r * Math.cos(a) - 0.08, r * Math.sin(a) + 0.06) > 0.15) pt(r * Math.cos(a), r * Math.sin(a), 0.006 + 0.006 * h3(i, 3, 5), 0.45); } ell(0.08, -0.06, 0.13, 0.13, "#ecd2a4"); pt(0.10, -0.08, 0.035); }
    function globule(){ ell(0, 0, 0.5, 0.5, "#f0bcb6"); x.save(); x.globalAlpha *= 0.7; ell(0, 0, 0.25, 0.25, "#f9e0dc", 1.1); x.restore(); [0.31, 0.37, 0.43].forEach(function(r, i){ x.save(); x.globalAlpha *= 0.45; x.beginPath(); x.arc(0, 0, r, 0.35 + i * 0.1, 1.9 - i * 0.1); x.strokeStyle = en(); x.lineWidth = 1 * LW; x.stroke(); x.restore(); }); }
    function gel(a, w, r){ x.beginPath(); x.moveTo(-a + r, -w); x.lineTo(a - r, -w); x.arc(a - r, 0, w, -1.5708, 1.5708); x.lineTo(-a + r, w); x.arc(-a + r, 0, w, 1.5708, 4.7124); x.closePath(); }
    function bacterie(){ [-0.07, 0.01, 0.08].forEach(function(y, j){ var P = [], i; for (i = 0; i <= 26; i++) P.push([-0.49 - i * 0.018, y * (1 + i * 0.05) + 0.05 * Math.min(1, i / 6) * Math.sin(i * 0.62 - T0 * 6 + j * 1.3)]); trait(P, 1.3); }); for (var i = 0; i < 14; i++){ var X = -0.33 + i * 0.051; trait([[X, -0.17], [X - 0.012, -0.215]], 1, 0.7); trait([[X, 0.17], [X + 0.012, 0.215]], 1, 0.7); } gel(0.5, 0.17, 0.17); bord("#e2ecd3"); gel(0.472, 0.142, 0.142); bord("#f2f7e9", 1.1); var P = []; for (i = 0; i <= 90; i++){ var u = i / 90; P.push([-0.26 + 0.52 * u + 0.05 * Math.sin(u * 41), 0.075 * Math.sin(u * 29) * Math.cos(u * 7)]); } trait(P, 1.5); for (i = 0; i < 26; i++) pt(-0.42 + 0.84 * h3(i, 1, 6), -0.11 + 0.22 * h3(i, 2, 7), 0.007, 0.5); }
    function mito(){ gel(0.5, 0.26, 0.26); bord("#f4dfc8"); var P = [], i, e = 0.215, a = 0.455, K = 8, L = 2 * (a - 0.20) / K; x.beginPath(); x.moveTo(-a + 0.20, -e); for (i = 0; i < K; i++){ var X = -a + 0.20 + i * L; if (i % 2 === 0){ x.lineTo(X + L * 0.3, -e); x.lineTo(X + L * 0.38, 0.075); x.quadraticCurveTo(X + L * 0.5, 0.125, X + L * 0.62, 0.075); x.lineTo(X + L * 0.7, -e); } x.lineTo(X + L, -e); } x.arc(a - 0.2, 0, e, -1.5708, 1.5708); for (i = K - 1; i >= 0; i--){ X = -a + 0.20 + i * L; if (i % 2){ x.lineTo(X + L * 0.7, e); x.lineTo(X + L * 0.62, -0.075); x.quadraticCurveTo(X + L * 0.5, -0.125, X + L * 0.38, -0.075); x.lineTo(X + L * 0.3, e); } x.lineTo(X, e); } x.arc(-a + 0.2, 0, e, 1.5708, 4.7124); x.closePath(); bord("#fdf4e8", 1.3); }
    function virus(){ var i, a; for (i = 0; i < 22; i++){ a = i / 22 * 6.2832; var C = Math.cos(a), Z = Math.sin(a); trait([[0.38 * C, 0.38 * Z], [0.47 * C, 0.47 * Z]], 1.6); if (i % 4){ trait([[0.48 * C - 0.028 * Z, 0.48 * Z + 0.028 * C], [0.48 * C + 0.028 * Z, 0.48 * Z - 0.028 * C]], 2.6); } else ell(0.475 * C, 0.475 * Z, 0.024, 0.024, "#ffffff", 1.2); } ell(0, 0, 0.385, 0.385, "#ddd5ee"); ell(0, 0, 0.335, 0.335, "#f1edf9", 1.1); for (i = 0; i < 7; i++){ var P = [], j, y = -0.21 + (i % 4) * 0.14, X = i < 4 ? -0.20 : 0.03, m = i < 4 ? 0.17 : 0.17; if (i >= 4) y += 0.07; for (j = 0; j <= 20; j++) P.push([X + m * j / 20, y + 0.022 * Math.sin(j * 1.25 + T0 * 2)]); trait(P, 1.5); } }
    function ribosome(){ x.beginPath(); x.moveTo(-0.40, -0.02); x.bezierCurveTo(-0.60, 0.20, -0.30, 0.48, 0, 0.47); x.bezierCurveTo(0.34, 0.48, 0.60, 0.20, 0.40, -0.02); x.bezierCurveTo(0.20, -0.07, -0.20, -0.07, -0.40, -0.02); x.closePath(); bord("#d5dee9"); x.beginPath(); x.moveTo(-0.37, -0.15); x.bezierCurveTo(-0.44, -0.34, -0.20, -0.50, 0.02, -0.46); x.bezierCurveTo(0.28, -0.50, 0.46, -0.30, 0.36, -0.15); x.bezierCurveTo(0.20, -0.11, -0.20, -0.11, -0.37, -0.15); x.closePath(); bord("#e9eef4"); var P = [], i; for (i = 0; i <= 40; i++) P.push([-0.62 + 1.24 * i / 40, -0.095 + 0.016 * Math.sin(i * 1.1 - T0 * 3)]); trait(P, 2); for (i = 0; i < 30; i++){ var a = h3(i, 1, 8) * 6.2832, r = Math.sqrt(h3(i, 2, 9)); pt(0.36 * r * Math.cos(a), 0.21 + 0.19 * r * Math.sin(a), 0.008, 0.4); } }
    function adn(){ var f = function(y, p){ return 0.47 * Math.sin(y * 3.696 + p + T0 * 0.5); }, i, y, j, seg = 44, y0 = -0.57, y1 = 0.57; for (y = y0 + 0.03; y < y1; y += 0.17){ var a = f(y, 0), b = f(y, 2.5); trait([[a, y], [b, y]], 2.2, 0.55); pt((a + b) / 2, y, 0.014); } var L = []; [0, 2.5].forEach(function(p){ var run = null, sg0 = 0; for (i = 0; i <= 70; i++){ y = D.lerp(y0, y1, i / 70); var sg = Math.cos(y * 3.696 + p + T0 * 0.5) >= 0 ? 1 : -1; if (!run || sg !== sg0){ if (run) run.P.push([f(y, p), y]); run = {P:run ? [run.P[run.P.length - 1].slice()] : [], s:sg, c:p}; L.push(run); sg0 = sg; } run.P.push([f(y, p), y]); } }); L.sort(function(a, b){ return a.s - b.s; }).forEach(function(q){ [0, 1].forEach(function(z){ x.beginPath(); q.P.forEach(function(p, m){ x[m ? "lineTo" : "moveTo"](p[0], p[1]); }); x.lineJoin = "round"; x.lineCap = z ? "round" : "butt"; x.strokeStyle = z ? te(q.c ? "#f2d9bd" : "#cfdcec") : en(); x.lineWidth = 0.085 + (z ? 0 : 3.2 * LW); x.stroke(); }); }); }
    function atome(){ for (var i = 0; i < 420; i++){ var q = Math.floor(T0 * 2.2 + h3(i, 7, 1)), a = h3(i, q, 2) * 6.2832, r = 0.5 * Math.pow(h3(i, q, 3), 0.85); pt(r * Math.cos(a), r * Math.sin(a), 0.0075, 0.55 * (1 - r * 1.2)); } x.save(); x.setLineDash([5 * LW, 4 * LW]); x.beginPath(); x.arc(0, 0, 0.5, 0, 6.2832); x.strokeStyle = en(); x.lineWidth = 1.4 * LW; x.stroke(); x.restore(); pt(0, 0, 0.022); }
    /* ---- image ---- */
    function lon(m){ var u = m >= 0.995 ? [1, "m"] : m >= 9.95e-5 ? [1e-3, "mm"] : m >= 9.95e-8 ? [1e-6, "µm"] : [1e-9, "nm"]; if (m < 0.995 && m >= 0.00995) u = [1e-2, "cm"]; var v = m / u[0], d = v >= 9.95 ? 0 : v >= 0.995 ? 1 : 2; return D.nz(+v.toPrecision(2), d) + " " + u[1]; }
    function render(){ var ctx = x = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), i, j; NU = D.dk(ctx); M.page(ctx, W, H);
      var ins = N > -4.02 ? 0 : N >= -6.72 ? 1 : 2, pr = 0; for (i = 1; i < OB.length; i++) if (Math.abs(OB[i].n - N) < Math.abs(OB[pr].n - N)) pr = i; var pl = OB[pr], ok = Math.abs(pl.n - N) < 0.25, ent = Math.abs(N - Math.round(N)) < 0.012, nn = ent ? Math.round(N) : Math.round(N * 10) / 10, ts = !ent && Math.abs(pl.n - N) < 0.003 ? pl[2] : Math.pow(10, nn);
      if (on) M.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3)); else { var vo = ["visible à l'œil nu", "visible au microscope optique", "visible au microscope électronique"][pl.n > -4 ? 0 : pl.n > -6.7 ? 1 : 2]; for (j = 0; j < OB.length - 1; j++) if (OB[j + 1].n <= N) break; M.head(ctx, W, ok ? [[pl[0][0].toUpperCase() + pl[0].slice(1) + " : "], [pl[3], "BL"]] : [["Vers "], [lon(ts), "BL"]], ok ? vo : ["entre " + OB[j][1] + " et " + OB[Math.min(10, j + 1)][1], "aucun objet de la liste à cette taille"]); }
      /* égalité vivante */
      var ex = D.nz(-nn, 1); M.eq(ctx, [["1 m ", "EN"], ["÷ 10^{" + ex + "}", "OR"], [ent ? " = " : " ≈ ", "EN"], [lon(ts), "BL"]], W / 2, 108, {s:mob ? 32 : 36, mx:W - 36});
      /* cadre et objets : la caméra glisse d'un objet au suivant */
      var fx = 16, fw = W - 32, h0 = 134, h1 = 404, cy = (h0 + h1) / 2, px = B / Math.pow(10, N), I = 0; while (I < OB.length - 2 && OB[I + 1].n > N) I++; var f = D.clamp((OB[I].n - N) / (OB[I].n - OB[I + 1].n), 0, 1), of = []; of[I + 1] = DI[I] * B / OB[I][2] * (1 - f); for (i = I; i >= 0; i--) of[i] = of[i + 1] - DI[i] * px; for (i = I + 2; i < OB.length; i++) of[i] = of[i - 1] + DI[i - 1] * px;
      D.raw(ctx, function(){ ctx.save(); ctx.beginPath(); ctx.rect(fx, h0, fw, h1 - h0); ctx.clip(); for (i = 0; i < OB.length; i++){ var o = OB[i], d = o[2] * px, X = W / 2 + of[i]; if (d < 2.4 || d > B * 60 || X + o[4] * d * 0.62 < fx || X - o[4] * d * 0.62 > fx + fw) continue; ctx.save(); ctx.globalAlpha *= D.clamp((d - 2.4) / 5, 0, 1) * (d > B * 1.6 ? D.clamp(1 - (d / B - 1.6) / 10, 0, 1) : 1); ctx.translate(X, cy); ctx.scale(d, d); LW = (d < 40 ? 0.55 + 0.45 * d / 40 : 1) / d; o[7](); ctx.restore(); } ctx.restore(); });
      M.line(ctx, [[fx, h0], [fx + fw, h0]], "CL", 1.2); M.line(ctx, [[fx, h1], [fx + fw, h1]], "CL", 1.2);
      /* cote et nom de l'objet le plus proche, nom de l'objet suivant */
      var dd = pl[2] * px, X0 = W / 2 + of[pr], occ = null; if (dd > 40 && dd < 222 && X0 - pl[4] * dd / 2 > fx + 4 && X0 + pl[4] * dd / 2 < fx + fw - 4){ var hy = pl[5] * dd / 2; if (pl[6]) M.cote(ctx, X0 - pl[4] * dd / 2 - 36, cy - dd / 2, X0 - pl[4] * dd / 2 - 36, cy + dd / 2, pl[3], "BL", 17); else { M.cote(ctx, X0 - dd / 2, cy - hy - 15, X0 + dd / 2, cy - hy - 15, pl[3], "BL", 17); [-1, 1].forEach(function(s){ M.line(ctx, [[X0 + s * dd / 2, cy - hy - 21], [X0 + s * dd / 2, cy - hy * (pl[5] > 0.9 && pl[5] < 1.1 ? 0.2 : 0.6)]], "BL", 0.8, [2, 3]); }); } var wn = M.w(ctx, pl[0], 17, "i"), xn = D.clamp(X0, fx + wn / 2 + 4, fx + fw - wn / 2 - 4); M.T(ctx, pl[0], xn, Math.min(h1 - 11, cy + hy + 18), {s:17, st:"i", a:"center"}); occ = [xn - wn / 2, xn + wn / 2]; }
      for (i = 0; i < OB.length; i++){ if (i === pr) continue; var q = OB[i], e = q[2] * px, Y = W / 2 + of[i], w1 = M.w(ctx, q[0], 15, "i"); if (e < 15 || e > 190 || Y - Math.max(w1, e) / 2 < fx + 4 || Y + Math.max(w1, e) / 2 > fx + fw - 4) continue; if (occ && Y + w1 / 2 > occ[0] - 10 && Y - w1 / 2 < occ[1] + 10) continue; M.T(ctx, q[0], Y, cy + q[5] * e / 2 + 16, {s:15, st:"i", c:"GR", a:"center"}); occ = occ ? [Math.min(occ[0], Y - w1 / 2), Math.max(occ[1], Y + w1 / 2)] : [Y - w1 / 2, Y + w1 / 2]; }
      /* échelle : un saut orange par division par 10 */
      var L = 30, R = W - 30, ya = 448, XA = function(z){ return L - z / 10 * (R - L); }; G.A = {L:L, R:R, y:ya, h0:h0, h1:h1}; M.fl(ctx, L - 8, ya, R + 16, ya, "EN", 1.4, 9);
      var NA = -N; for (i = 0; i < 10; i++){ var u = D.clamp(NA - i, 0, 1); if (u <= 0.02) break; var a0 = XA(-i), a1 = XA(-i - 1), hs = 15, P = []; for (j = 0; j <= 16; j++){ var z = j / 16 * u; P.push([D.lerp(a0, a1, z), ya - 3 - 4 * hs * z * (1 - z)]); } M.line(ctx, P, "OR", 2); if (u > 0.97){ var g = P[16], g0 = P[14]; M.fl(ctx, g0[0], g0[1], g[0], g[1], "OR", 2, 7); } if (i === Math.ceil(NA - 0.02) - 1) M.T(ctx, "÷ 10", (a0 + a1) / 2, ya - 29, {s:15, c:"OR", a:"center"}); }
      for (i = 0; i <= 10; i++){ M.line(ctx, [[XA(-i), ya - 4], [XA(-i), ya + 4]], "EN", 1.3); if (!mob || i % 2 === 0) M.T(ctx, i ? "10^{−" + i + "}" : "1", XA(-i), ya + 22, {s:15, c:"GR", a:"center"}); } [[0, "1 m"], [3, "1 mm"], [6, "1 µm"], [9, "1 nm"]].forEach(function(q){ M.T(ctx, q[1], XA(-q[0]), ya + 41, {s:mob ? 14 : 15.5, a:"center"}); });
      OB.forEach(function(o){ M.pt(ctx, XA(o.n), ya, "EN", 2.6); }); M.poi(ctx, XA(N), ya, "BL", 8, on ? null : T0);
      /* avec quoi voir */
      var yi = ya + 69; [[0, 4, ["à l'œil nu"]], [4, 6.7, ["microscope optique", "optique"]], [6.7, 10, ["microscope électronique", "électronique"]]].forEach(function(b, m){ var A0 = XA(-b[0]) + 2, A1 = XA(-b[1]) - 2, ac = m === ins, col = ac ? "VE" : "GR"; M.line(ctx, [[A0, yi], [A1, yi]], col, ac ? 3 : 1.3); M.line(ctx, [[A0, yi - 5], [A0, yi + 5]], col, 1.3); M.line(ctx, [[A1, yi - 5], [A1, yi + 5]], col, 1.3); M.T(ctx, M.pick(ctx, b[2], 15, "", A1 - A0 + 2), (A0 + A1) / 2, yi + 17, {s:mob ? 14 : 15, c:col, a:"center"}); });
      M.leg(ctx, W, H - 24, [["taille", "BL"], ["un saut : ÷ 10", "OR"], ["avec quoi on la voit", "VE"]], mob ? 14.5 : 16); V.end();
      ro.set(0, lon(ts)); var fo = 1 / ts; ro.set(1, ent ? D.fx(Math.round(fo), 0) : "≈ " + D.nz(+fo.toPrecision(2), 1)); ro.set(2, ["l'œil nu", "un microscope optique", "un microscope électronique"][ins]); ro.set(3, pl[0] + " (" + pl[3] + ")");
      nt(pr === 10 ? "Le nuage de points montre où l'électron peut se trouver ; le noyau est 100 000 fois plus petit que l'atome, son point est donc très grossi." : "Repère : " + pl[1] + (pr === 9 ? "" : ", " + pl[3]) + ". Les points noirs de l'échelle sont les onze objets de la page ; les dessins sont des schémas, à la bonne taille."); }
    k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } render(); }).play(); drive(0);
  }
});
})();
/* </v8 b4-c01-zoom> */

SFA.sim({
  id:"b4-c01-mesure", ch:"c01", tag:"Mesure",
  titre:"Mesurer une cellule avec la barre d'échelle",
  resume:"Déplace les deux extrémités d'une règle sur une micrographie et convertis en taille réelle.",
  but:"Glisse les points rouges (souris ou doigt) pour mesurer le noyau, puis compare avec la vraie valeur.",
  aRetenir:"Taille réelle = longueur mesurée sur l'image ÷ grossissement. Avec une barre d'échelle : taille réelle = (longueur mesurée ÷ longueur de la barre) × valeur de la barre.",
  piege:"Ne mesure pas en « cm sur l'écran » sans la barre d'échelle : l'image peut être agrandie ou réduite, seul le rapport avec la barre est fiable.",
  build:function(k, S){
    var c = k.canvas(0, {ratio:.72});
    var st = {bar:10, Dc:40, Dn:12, A:{x:0.3, y:0.88}, B:{x:0.55, y:0.88}, seed:3, rev:false, drag:null};
    function neu(){
      var bars = [5, 10, 20, 50], mult = [3, 3.5, 4, 4.5, 5], nf = [0.25, 0.3, 0.35, 0.4];
      st.bar = bars[Math.floor(Math.random() * bars.length)];
      st.Dc = Math.round(st.bar * mult[Math.floor(Math.random() * mult.length)] * 10) / 10;
      st.Dn = Math.round(st.Dc * nf[Math.floor(Math.random() * nf.length)] * 10) / 10;
      st.seed = 1 + Math.floor(Math.random() * 9999); st.rev = false;
      st.A = {x:0.3, y:0.9}; st.B = {x:0.5, y:0.9};
    }
    neu();
    var ro = k.readouts(["Longueur mesurée (image)", "Barre d'échelle (image)", "Taille réelle mesurée", "Vraie valeur"]);
    var nt = k.note("", "");
    k.button("Nouvelle image", function(){ neu(); }, true);
    k.button("Révéler la vraie valeur", function(){ st.rev = true; });
    function geo(){ var cellPx = 0.7 * c.H; var ppu = cellPx / st.Dc; return {cellPx:cellPx, ppu:ppu}; }
    c.pointer(function(type, p){
      var fx = p.x / c.W, fy = p.y / c.H;
      if (type === "down"){ var da = Math.hypot(fx - st.A.x, (fy - st.A.y) * c.H / c.W), db = Math.hypot(fx - st.B.x, (fy - st.B.y) * c.H / c.W); st.drag = da < db ? "A" : "B"; }
      if ((type === "down" || type === "drag") && st.drag){ st[st.drag] = {x:Math.max(0.02, Math.min(0.98, fx)), y:Math.max(0.03, Math.min(0.97, fy))}; k.redraw(); }
      if (type === "up") st.drag = null;
    });
    k.draw(function(){
      c.clear(); var ctx = c.ctx, W = c.W, H = c.H, g = geo(), cx = W / 2, cy = H * 0.46, rnd = B4.rng(st.seed);
      ctx.fillStyle = "#f3f5f9"; ctx.fillRect(0, 0, W, H);
      B4.ell(c, cx, cy, g.cellPx / 2, g.cellPx / 2 * 0.95, "rgba(150,200,170,.35)", B4.pal.green, 2.5);
      var nx = cx + (rnd() - 0.5) * (g.cellPx / 2 - st.Dn * g.ppu / 2) * 0.8, ny = cy + (rnd() - 0.5) * 0.3 * g.cellPx * 0.3;
      for (var i = 0; i < 7; i++){ var a = rnd() * 6.28, r = (0.2 + rnd() * 0.22) * g.cellPx; B4.ell(c, cx + Math.cos(a) * r, cy + Math.sin(a) * r * 0.9, g.cellPx * 0.04, g.cellPx * 0.02, "rgba(180,83,9,.4)", null, 0, rnd() * 3); }
      B4.ell(c, nx, ny, st.Dn * g.ppu / 2, st.Dn * g.ppu / 2, "rgba(30,63,143,.4)", B4.pal.acc, 2);
      B4.ell(c, nx + st.Dn * g.ppu * 0.1, ny - st.Dn * g.ppu * 0.1, st.Dn * g.ppu * 0.1, st.Dn * g.ppu * 0.1, "rgba(30,63,143,.65)");
      var bpx = st.bar * g.ppu, bx = W - 20 - bpx, by = H - 18;
      S.draw.line(c, bx, by, bx + bpx, by, B4.pal.ink, 4); S.draw.line(c, bx, by - 6, bx, by + 6, B4.pal.ink, 2); S.draw.line(c, bx + bpx, by - 6, bx + bpx, by + 6, B4.pal.ink, 2);
      B4.txt(c, st.bar + " µm", bx + bpx / 2, by - 14, B4.pal.ink, 13);
      var ax = st.A.x * W, ay = st.A.y * H, bx2 = st.B.x * W, by2 = st.B.y * H, Lpx = Math.hypot(bx2 - ax, by2 - ay);
      S.draw.line(c, ax, ay, bx2, by2, B4.pal.red, 3); S.draw.dot(c, ax, ay, 9, B4.pal.red); S.draw.dot(c, bx2, by2, 9, B4.pal.red);
      var real = Lpx / g.ppu;
      ro.set(0, S.fmt(Lpx, 0) + " px"); ro.set(1, S.fmt(bpx, 0) + " px = " + st.bar + " µm"); ro.set(2, S.fmt(real, 1) + " µm"); ro.set(3, st.rev ? S.fmt(st.Dn, 1) + " µm" : "?");
      if (st.rev){ var err = Math.abs(real - st.Dn) / st.Dn * 100; nt.set("Diamètre réel du noyau : " + S.fmt(st.Dn, 1) + " µm ; ta mesure : " + S.fmt(real, 1) + " µm (écart " + S.fmt(err, 0) + " %). " + (err <= 10 ? "Très bien !" : "Place les points exactement sur le bord du noyau."), err <= 10 ? "ok" : "warn"); }
      else nt.set("Mesure le diamètre du noyau (disque bleu) : règle = " + S.fmt(Lpx, 0) + " px ; barre = " + S.fmt(bpx, 0) + " px pour " + st.bar + " µm. Calcul : " + S.fmt(Lpx, 0) + " ÷ " + S.fmt(bpx, 0) + " × " + st.bar + " = " + S.fmt(real, 1) + " µm.", "");
    });
  }
});

/* <v8 b4-c01-comparer> */
(function(){
var D = SFA.LX8;
/* refonte vague 8 (31/12/2026) : trois cellules dessinées en grand, une même structure s'allume dans chacune ou manque ; puis les trois à la même échelle */
var PT = {
  adn: {n: "ADN", c: "#6236c4", h: [1, 1, 1], p: [["ADN libre"], ["ADN dans le noyau", "ADN (noyau)"], ["ADN dans le noyau", "ADN (noyau)"]], s: ["libre chez la bactérie, dans le noyau chez les deux autres", "libre chez la bactérie, sinon dans le noyau"], ro: ["oui, libre", "oui, dans le noyau", "oui, dans le noyau"]},
  noyau: {n: "Noyau", c: "#1a5fa8", h: [0, 1, 1], p: [["pas de noyau"], ["un noyau"], ["un noyau"]], s: ["la bactérie n'en a pas : c'est une procaryote", "la bactérie n'en a pas : procaryote"], ro: ["non", "oui", "oui"]},
  mito: {n: "Mitochondries", c: "#c2560c", h: [0, 1, 1], p: [["pas de mitochondrie", "aucune"], ["mitochondries"], ["mitochondries"]], s: ["animale et végétale : la respiration s'y déroule", "la respiration s'y déroule"], ro: ["non", "oui", "oui"]},
  chloro: {n: "Chloroplastes", c: "#0f7a5c", h: [0, 0, 1], p: [["pas de chloroplaste", "aucun"], ["pas de chloroplaste", "aucun"], ["chloroplastes"]], s: ["ici, seule la cellule végétale fait la photosynthèse", "seule la végétale fait la photosynthèse"], ro: ["non", "non", "oui"]},
  paroi: {n: "Paroi", c: "#8a5a17", h: [1, 0, 1], p: [["paroi"], ["pas de paroi"], ["paroi de cellulose", "paroi"]], s: ["la cellule animale n'a que sa membrane", "l'animale n'a que sa membrane"], ro: ["oui", "non", "oui, cellulose"]},
  vac: {n: "Grande vacuole", c: "#0e7f96", h: [0, 0, 1], p: [["pas de grande vacuole", "pas de vacuole"], ["pas de grande vacuole", "pas de vacuole"], ["grande vacuole"]], s: ["une réserve d'eau et de sels, chez la végétale", "réserve d'eau, chez la végétale"], ro: ["non", "non", "oui"]},
  ribo: {n: "Ribosomes", c: "#3f5573", h: [1, 1, 1], p: [["ribosomes"], ["ribosomes"], ["ribosomes"]], s: ["ils fabriquent les protéines, dans toutes les cellules", "ils fabriquent les protéines"], ro: ["oui", "oui", "oui"]},
  mem: {n: "Membrane", c: "#b8336a", h: [1, 1, 1], p: [["membrane"], ["membrane"], ["membrane"]], s: ["elle limite la cellule et contrôle les échanges", "elle limite chaque cellule"], ro: ["oui", "oui", "oui"]}
}, OR = ["adn", "noyau", "mito", "chloro", "paroi", "vac", "ribo", "mem"], NOM = ["Bactérie", "Cellule animale", "Cellule végétale"], TA = [2, 20, 80];
SFA.sim({
  id: "b4-c01-comparer", ch: "c01", tag: "Comparaison · trois cellules",
  titre: "Bactérie, cellule animale, cellule végétale",
  resume: "Une même structure s'allume dans les trois cellules, ou manque : ADN, noyau, mitochondries, chloroplastes, paroi. Puis les trois cellules à la même échelle.",
  but: "Clique une structure dans une cellule (ou choisis-la dans la liste) : elle s'allume partout où elle existe. Passe ensuite à la même échelle pour comparer les tailles réelles.",
  aRetenir: "Toutes les cellules ont une membrane, des ribosomes et de l'ADN (rare exception : nos globules rouges, qui perdent leur ADN et leurs ribosomes en mûrissant). Les cellules eucaryotes (animales, végétales) ont un noyau délimité par une enveloppe et des mitochondries ; les bactéries (procaryotes) ont leur ADN libre dans le cytoplasme. Des trois, seule la cellule végétale a des chloroplastes, une grande vacuole et une paroi de cellulose.",
  piege: "Les bactéries ont bien de l'ADN : c'est l'enveloppe du noyau qui manque. Les cellules végétales ont aussi des mitochondries. Et une cellule de racine, à l'abri de la lumière, n'a pas de chloroplastes.",
  build: function(k, S){
    var H = 620, c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 25, TAU = 6.28319, G = {hit: []};
    var st = {T: 0, sel: null, prev: null, uc: 1, z: 0, zc: 0, su: "s", touch: false};
    var sg = k.seg("Structure à chercher", OR.map(function(p){ return [p, PT[p].n]; }), "", function(v){ stop(); choisir(v); });
    var se = k.seg("Échelle", [["p", "chaque cellule en grand"], ["m", "la même pour les trois"]], "p", function(v){ stop(); st.zc = v === "m" ? 1 : 0; if (v === "m"){ if (st.sel){ st.der = st.sel; st.prev = st.sel; st.sel = null; st.uc = 0; } sg.set(""); st.su = "t"; } else choisir(st.sel || st.der || "adn"); });
    var demo = D.demo(k, function(){ drive(0); }), ro = k.readouts(["Structure observée", "Bactérie", "Cellule animale", "Cellule végétale"]), nt = D.note(k);
    function choisir(p){ if (p !== st.sel){ st.prev = st.sel; st.sel = p; st.uc = 0; } st.su = "s"; sg.set(p); }
    function stop(){ if (demo.on){ demo.stop(); st.uc = 1; st.zc = st.z > 0.5 ? 1 : 0; se.set(st.zc ? "m" : "p"); if (!st.sel && !st.zc) choisir("adn"); st.su = st.zc ? "t" : "s"; } st.touch = true; }
    /* ---- démo : tout l'état se déduit de t ---- */
    var PL = [[0, null], [1.8, "adn"], [5.2, "noyau"], [8.4, "mito"], [11.5, "chloro"], [14.4, "paroi"], [17.4, null]];
    function drive(t){ var i = 0; PL.forEach(function(z, j){ if (t >= z[0]) i = j; }); st.sel = PL[i][1]; st.prev = i ? PL[i - 1][1] : null; st.uc = i ? D.u(t, PL[i][0], PL[i][0] + 0.45) : 1; st.z = st.zc = D.ease(D.u(t, 17.7, 20)); st.su = t >= 17.4 ? "t" : "s"; sg.set(st.sel || ""); se.set(t >= 17.7 ? "m" : "p"); }
    function entete(p){ var n = PT[p].h[0] + PT[p].h[1] + PT[p].h[2]; return [[[PT[p].n + " : " + n + (n > 1 ? " cellules" : " cellule") + " sur 3", PT[p].c]], PT[p].s]; }
    var TIT = [[["Bactérie : 10 fois plus petite", D.INK]], ["≈ 2 µm, contre ≈ 20 µm (animale) et ≈ 80 µm (végétale)", "≈ 2 µm, contre ≈ 20 et ≈ 80 µm"]];
    function titre(t){ if (t < 1.8) return ["Qu'ont-elles en commun ?", ["une bactérie, une cellule animale, une cellule végétale", "bactérie, animale, végétale"]]; if (st.sel) return entete(st.sel); if (t < 20) return ["Et à la même échelle ?", ["on ramène les trois dessins au même grossissement", "un seul grossissement pour les trois"]]; return TIT; }
    /* ---- gestes ---- */
    function vise(p){ var b = null, bd = 1e9; G.hit.forEach(function(h){ var d = Math.hypot(p.x - h[1], p.y - h[2]) - h[3]; if (d < 5 && d < bd){ bd = d; b = h[0]; } }); if (b) return b;
      (G.zo || []).forEach(function(z){ if (Math.abs(p.x - z[0]) < z[2] + 7 && Math.abs(p.y - z[1]) < z[3] + 7){ var e = Math.max(Math.abs(p.x - z[0]) - z[2], Math.abs(p.y - z[1]) - z[3]); b = e > -9 ? z[4] : z[5] && D.inBox(z[5], p) ? "vac" : "ribo"; } }); return b; }
    c.pointer(function(ty, q){ var p = V.pt(q), h = vise(p); if (ty === "move"){ c.cv.style.cursor = h ? "pointer" : "default"; return; } if (ty === "down" && h){ stop(); choisir(h); k.redraw(); } });
    /* ---- opacité et éclat d'une structure ---- */
    function va(s, p){ return !s || s === p ? 1 : s === "adn" && p === "noyau" ? 0.42 : s === "noyau" && p === "adn" ? 0.6 : 0.16; }
    function A(p){ return D.lerp(va(st.prev, p), va(st.sel, p), D.ease(st.uc)); }
    function E(p){ return st.sel === p ? D.ease(st.uc) * (0.72 + 0.28 * Math.sin(st.T * 4)) : 0; }
    function part(ctx, p, fn){ ctx.save(); ctx.globalAlpha *= A(p); fn(E(p)); ctx.restore(); }
    function lueur(ctx, p, e, b){ if (e > 0.02){ ctx.shadowColor = D.rgba(D.dk(ctx) ? D.shade(PT[p].c, 0.45) : PT[p].c, 0.9 * e); ctx.shadowBlur = b || 14; } }
    var RN = (function(){ var s = 7, L = [], i; function r(){ s = (s * 48271) % 2147483647; return s / 2147483647; } for (i = 0; i < 90; i++) L.push([r(), r(), r()]); return L; })();
    function H1(ctx, p, x, y, r){ var m = ctx.getTransform(), z = G.m0, X = m.a * x + m.c * y + m.e, Y = m.b * x + m.d * y + m.f; G.hit.push([p, (X - z.e) / z.a, (Y - z.f) / z.d, r * Math.hypot(m.a, m.b) / z.a]); }
    /* ---- organites ---- */
    function mito(ctx, x, y, a, L){ var h = L * 0.24; part(ctx, "mito", function(e){ ctx.translate(x, y); ctx.rotate(a); H1(ctx, "mito", 0, 0, L * 0.42); ctx.save(); lueur(ctx, "mito", e); D.rr(ctx, -L / 2, -h, L, 2 * h, h); ctx.fillStyle = D.lin(ctx, 0, -h, 0, h, [[0, "#ffd9ad"], [0.5, "#f0a35c"], [1, "#c86a24"]]); ctx.fill(); ctx.restore(); ctx.strokeStyle = "#93430c"; ctx.lineWidth = Math.max(1.1, L * 0.045); ctx.stroke();
        ctx.beginPath(); var n = 5, w = L * 0.74, i; for (i = 0; i < n; i++){ var xx = -w / 2 + w * i / (n - 1), u = i % 2 ? 1 : -1; ctx.moveTo(xx, u * h * 0.82); ctx.lineTo(xx + L * 0.02, -u * h * 0.34); } ctx.lineWidth = Math.max(1.1, L * 0.05); ctx.lineCap = "round"; ctx.strokeStyle = "#8f3f0a"; ctx.stroke(); }); }
    function chloro(ctx, x, y, a, L){ var h = L * 0.3; part(ctx, "chloro", function(e){ ctx.translate(x, y); ctx.rotate(a); H1(ctx, "chloro", 0, 0, L * 0.42); ctx.save(); lueur(ctx, "chloro", e, 16); ctx.beginPath(); ctx.ellipse(0, 0, L / 2, h, 0, 0, TAU); ctx.fillStyle = D.rad(ctx, -L * 0.14, -h * 0.4, 1, L * 0.56, [[0, "#b9e8a4"], [0.55, "#5fb356"], [1, "#2c7d3a"]]); ctx.fill(); ctx.restore(); ctx.strokeStyle = "#1d5a2b"; ctx.lineWidth = Math.max(1, L * 0.035); ctx.stroke();
        for (var i = -1; i <= 1; i++) for (var j = 0; j < 3; j++){ ctx.fillStyle = "#1f6b30"; D.rr(ctx, i * L * 0.25 - L * 0.08, (j - 1) * L * 0.085 - L * 0.028 + (i ? 0 : L * 0.02), L * 0.16, L * 0.056, 1); ctx.fill(); } }); }
    function noyau(ctx, x, y, r){ part(ctx, "noyau", function(e){ H1(ctx, "noyau", x, y, r * 0.95); ctx.save(); lueur(ctx, "noyau", e, 20); D.disc(ctx, x, y, r, D.rad(ctx, x - r * 0.35, y - r * 0.4, r * 0.05, r * 1.05, [[0, "#f3f7ff"], [0.55, "#c6d8f4"], [1, "#86a8dc"]])); ctx.restore(); ctx.strokeStyle = "#1a5fa8"; ctx.lineWidth = r * 0.07; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.stroke(); ctx.save(); ctx.setLineDash([r * 0.34, r * 0.13]); ctx.lineWidth = r * 0.045; ctx.beginPath(); ctx.arc(x, y, r * 0.88, 0, TAU); ctx.stroke(); ctx.restore(); D.disc(ctx, x + r * 0.36, y + r * 0.3, r * 0.2, "#5d7fbf"); });
      part(ctx, "adn", function(e){ lueur(ctx, "adn", e, 12); fil(ctx, x - r * 0.08, y - r * 0.06, r * 0.62, r * 0.6, r * 0.085, 3); }); }
    /* fil d'ADN pelotonné */
    function fil(ctx, x, y, a, b, w, sd, nu){ var i, n = nu ? 260 : 130, P = []; for (i = 0; i <= n; i++){ var s = i / n * TAU; P.push(nu ? [x + a * (0.74 * Math.cos(s) + 0.3 * Math.cos(11 * s + 0.6) * (0.75 + 0.25 * Math.sin(3 * s))), y + b * (0.52 * Math.sin(s) + 0.5 * Math.sin(10 * s) + 0.16 * Math.sin(4 * s + 1))] : [x + a * (0.6 * Math.sin(3 * s + sd) + 0.4 * Math.sin(7 * s + 1.3 * sd)), y + b * (0.6 * Math.cos(2 * s + sd * 0.7) + 0.4 * Math.sin(5 * s + sd))]); } [["#4a2399", 1], ["#8a63e0", 0.45]].forEach(function(z){ ctx.strokeStyle = z[0]; ctx.lineWidth = w * z[1]; ctx.lineJoin = "round"; ctx.beginPath(); P.forEach(function(q, j){ if (j) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.stroke(); ctx.shadowBlur = 0; }); }
    function ribos(ctx, L, r){ part(ctx, "ribo", function(e){ var R = r * (1 + 0.75 * e); L.forEach(function(q, i){ var x = q[0] + 1.6 * Math.sin(st.T * 1.3 + i * 2.1), y = q[1] + 1.6 * Math.cos(st.T * 1.1 + i * 1.7); D.disc(ctx, x, y, R, "#3f5573"); D.disc(ctx, x - R * 0.25, y - R * 0.3, R * 0.4, "#a9bbd3"); }); }); }
    function ombre(ctx, dk){ if (!dk){ ctx.shadowColor = "rgba(30,50,80,.24)"; ctx.shadowBlur = 14; ctx.shadowOffsetY = 5; } }
    /* ---- bactérie : L = longueur (2 µm), h = épaisseur ---- */
    function bacterie(ctx, L, h, dk){ var i, x, y, w = h * 0.085, P = [];
      ctx.lineCap = "round"; ctx.globalAlpha *= 1; ctx.save(); ctx.globalAlpha *= A("autre"); ctx.strokeStyle = dk ? "#d9b98a" : "#8a6a3c"; ctx.lineWidth = h * 0.045; ctx.beginPath(); for (i = 0; i <= 40; i++){ x = L / 2 + i / 40 * L * 0.28; y = Math.sin(i * 0.42 - st.T * 7) * h * 0.12 * Math.min(1, i / 8); if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y); } ctx.stroke(); ctx.lineWidth = Math.max(0.8, h * 0.018); ctx.beginPath(); for (i = 0; i < 12; i++){ x = -L * 0.32 + L * 0.64 * i / 11; var sg2 = i % 2 ? 1 : -1; ctx.moveTo(x, sg2 * h / 2); ctx.lineTo(x + Math.sin(st.T * 2 + i) * 2, sg2 * (h / 2 + h * 0.1)); } ctx.stroke(); ctx.restore();
      ctx.save(); ombre(ctx, dk); D.rr(ctx, -L / 2, -h / 2, L, h, h / 2); ctx.fillStyle = D.lin(ctx, 0, -h / 2, 0, h / 2, [[0, "#fffaf0"], [0.6, "#fbeccb"], [1, "#eccf98"]]); ctx.fill(); ctx.restore();
      part(ctx, "paroi", function(e){ lueur(ctx, "paroi", e, 18); D.rr(ctx, -L / 2 + w / 2, -h / 2 + w / 2, L - w, h - w, h / 2); ctx.strokeStyle = "#b07a2c"; ctx.lineWidth = w * (1 + 0.25 * e); ctx.stroke(); });
      part(ctx, "mem", function(e){ lueur(ctx, "mem", e, 12); var q = w * 1.65; D.rr(ctx, -L / 2 + q, -h / 2 + q, L - 2 * q, h - 2 * q, h / 2); ctx.strokeStyle = "#b8336a"; ctx.lineWidth = w * (0.38 + 0.3 * e); ctx.stroke(); });
      for (i = 0; i < 26; i++){ x = (RN[i][0] - 0.5) * L * 0.8; y = (RN[i][1] - 0.5) * h * 0.64; if (Math.abs(x) < L * 0.27 && Math.abs(y) < h * 0.22) y += (y < 0 ? -1 : 1) * h * 0.16; if (Math.abs(x) > L * 0.33) y *= 0.7; P.push([x, y]); } ribos(ctx, P, h * 0.026);
      part(ctx, "adn", function(e){ lueur(ctx, "adn", e, 14); fil(ctx, 0, 0, L * 0.27, h * 0.24, h * 0.04, 1.2, 1); H1(ctx, "adn", 0, 0, h * 0.24); H1(ctx, "adn", -L * 0.15, 0, h * 0.2); H1(ctx, "adn", L * 0.15, 0, h * 0.2); }); }
    /* ---- cellule animale : demi-axes a (20 µm de large), b ---- */
    function animale(ctx, a, b, dk){ var i, P = [], M; function bord(f){ ctx.beginPath(); for (var j = 0; j <= 72; j++){ var s = j / 72 * TAU, r = 0.965 * f * (1 + 0.032 * Math.sin(3 * s + 0.8 + 0.25 * Math.sin(st.T * 0.8)) + 0.02 * Math.sin(5 * s - st.T * 0.5)); if (j) ctx.lineTo(a * r * Math.cos(s), b * r * Math.sin(s)); else ctx.moveTo(a * r, b * r * Math.sin(s)); } ctx.closePath(); }
      ctx.save(); ombre(ctx, dk); bord(1); ctx.fillStyle = D.rad(ctx, -a * 0.25, -b * 0.3, a * 0.1, Math.max(a, b) * 1.1, [[0, "#fff8f6"], [0.65, "#fde3dc"], [1, "#f3bdb4"]]); ctx.fill(); ctx.restore();
      part(ctx, "mem", function(e){ lueur(ctx, "mem", e, 18); bord(1); ctx.strokeStyle = "#b8336a"; ctx.lineWidth = a * (0.034 + 0.02 * e); ctx.stroke(); ctx.shadowBlur = 0; bord(1); ctx.strokeStyle = "#f7c6d8"; ctx.lineWidth = a * 0.01; ctx.stroke(); });
      ctx.save(); ctx.globalAlpha *= A("autre"); ctx.strokeStyle = "#c98b9b"; ctx.lineCap = "round"; ctx.lineWidth = a * 0.024; for (i = 0; i < 3; i++){ ctx.beginPath(); ctx.ellipse(-a * 0.08, -b * 0.06, a * (0.47 + 0.075 * i), a * (0.47 + 0.075 * i), 0, 0.15 + 0.06 * i, 1.35 - 0.05 * i); ctx.stroke(); } ctx.restore();
      for (i = 0; i < 46; i++){ var q = Math.sqrt(0.2 + 0.8 * RN[i][0]) * 0.84, s = RN[i][1] * TAU, x = a * q * Math.cos(s), y = b * q * Math.sin(s); if (Math.hypot(x + a * 0.08, y + b * 0.06) > a * 0.43) P.push([x, y]); } ribos(ctx, P, a * 0.017);
      noyau(ctx, -a * 0.08, -b * 0.06, a * 0.37); M = [[0.55, -0.5, 0.7], [-0.42, -0.68, -0.4], [-0.68, 0.16, 1.35], [-0.32, 0.64, 0.35], [0.36, 0.72, -0.35], [0.72, 0.16, 1.7]]; M.forEach(function(m, j){ mito(ctx, a * m[0] + 2.2 * Math.sin(st.T * 0.9 + j * 1.9), b * m[1] + 2.2 * Math.cos(st.T * 0.7 + j), m[2] + 0.12 * Math.sin(st.T * 0.6 + j), a * 0.31); }); }
    /* ---- cellule végétale : demi-largeur a, demi-hauteur b (80 µm de haut) ---- */
    function vegetale(ctx, a, b, dk){ var w = a * 0.085, i, g = a * 0.36, P = [], vx0 = -a + w + g, vx1 = a - w - g, vy0 = -b + w + g * 1.12, vy1 = b - w - g * 1.12, ny = b * 0.2, nx = -a + w + a * 0.31, nr = a * 0.25;
      ctx.save(); ombre(ctx, dk); D.rr(ctx, -a, -b, 2 * a, 2 * b, a * 0.17); ctx.fillStyle = D.lin(ctx, -a, -b, a, b, [[0, "#f6fbea"], [0.6, "#e2f1cb"], [1, "#c5dfa3"]]); ctx.fill(); ctx.restore();
      part(ctx, "paroi", function(e){ lueur(ctx, "paroi", e, 20); D.rr(ctx, -a + w / 2, -b + w / 2, 2 * a - w, 2 * b - w, a * 0.15); ctx.strokeStyle = "#8d9a45"; ctx.lineWidth = w * (1 + 0.2 * e); ctx.stroke(); ctx.shadowBlur = 0; ctx.strokeStyle = "#cdd595"; ctx.lineWidth = w * 0.3; ctx.stroke(); });
      part(ctx, "mem", function(e){ lueur(ctx, "mem", e, 14); var q = w * 1.45; D.rr(ctx, -a + q, -b + q, 2 * a - 2 * q, 2 * b - 2 * q, a * 0.12); ctx.strokeStyle = "#b8336a"; ctx.lineWidth = a * (0.018 + 0.022 * e); ctx.stroke(); });
      part(ctx, "vac", function(e){ ctx.save(); lueur(ctx, "vac", e, 20); D.rr(ctx, vx0, vy0, vx1 - vx0, vy1 - vy0, a * 0.3); ctx.fillStyle = D.lin(ctx, vx0, vy0, vx1, vy1, [[0, "#e6f7fd"], [0.5, "#bfe5f4"], [1, "#8cc8e2"]]); ctx.fill(); ctx.restore(); ctx.strokeStyle = "#3d9cbb"; ctx.lineWidth = a * 0.018; ctx.stroke(); ctx.fillStyle = "rgba(255,255,255,.5)"; D.rr(ctx, vx0 + a * 0.1, vy0 + a * 0.22, a * 0.07, (vy1 - vy0) * 0.3, a * 0.035); ctx.fill(); });
      D.disc(ctx, nx, ny, nr * 1.24, "#e6f3d1");
      for (i = 0; i < 74; i++){ var u = RN[i][0], sd = i % 4, x = sd < 2 ? (sd ? 1 : -1) * (a - w - g * (0.2 + 0.62 * RN[i][2])) : (u - 0.5) * 1.6 * a, y = sd < 2 ? (u - 0.5) * 1.84 * b : (sd === 2 ? -1 : 1) * (b - w - g * (0.2 + 0.7 * RN[i][2])); if (Math.hypot(x - nx, y - ny) > nr * 1.15) P.push([x, y]); } ribos(ctx, P, a * 0.015);
      noyau(ctx, nx, ny, nr);
      var o = g * 0.52, C = [[-1, -0.62], [-1, -0.3], [-1, -0.02], [-1, 0.52], [1, -0.7], [1, -0.4], [1, 0.2], [1, 0.5]], d = 5 * Math.sin(st.T * 0.6); C.forEach(function(q, j){ chloro(ctx, q[0] * (a - w - o), b * q[1] - q[0] * d, 1.5708 + 0.07 * Math.sin(st.T * 0.8 + j * 2), a * 0.36); }); [[-0.42, -1], [0.3, -1], [-0.2, 1], [0.48, 1]].forEach(function(q, j){ chloro(ctx, a * q[0] + q[1] * d * 0.6, q[1] * (b - w - o), 0.08 * Math.sin(st.T * 0.7 + j), a * 0.36); });
      [[1, -0.13, 1.35], [-1, 0.73, 1.75], [1, 0.76, 1.4]].forEach(function(q, j){ mito(ctx, q[0] * (a - w - o), b * q[1] - q[0] * d, q[2] + 0.1 * Math.sin(st.T + j), a * 0.23); });
      return [vx0, vy0, vx1, vy1]; }
    /* ---- verdict sous une cellule : coche ou croix, et texte ---- */
    function verdict(ctx, i, x, y, mx){ if (!st.sel || st.uc < 0.35) { if (demo.on && demo.t < 1.8) D.T(ctx, "?", x, y, {s: 18, w: 800, c: D.MUT}); return; } var p = PT[st.sel], ok = p.h[i], s = 14, t = D.pick(ctx, p.p[i], 13.4, 800, mx - 40), w, col = ok ? D.GREEN : D.RED; while (s > 12.2 && D.tw(ctx, t, s, 800) > mx - 40) s -= 0.2; w = D.tw(ctx, t, s, 800) + 38;
      ctx.save(); ctx.globalAlpha *= D.u(st.uc, 0.35, 0.9); D.raw(ctx, function(){ D.rr(ctx, x - w / 2, y - 13, w, 26, 13); ctx.fillStyle = D.dk(ctx) ? D.rgba(D.nt(ctx, col), 0.16) : D.rgba(col, 0.09); ctx.fill(); }); D.disc(ctx, x - w / 2 + 14, y, 8.5, col); D.raw(ctx, function(){ var q = x - w / 2 + 14, cc = D.dk(ctx) ? "#0d1421" : "#ffffff"; if (ok) D.line(ctx, [[q - 3.8, y + 0.2], [q - 1, y + 3.2], [q + 4, y - 3]], cc, 2.2); else { D.line(ctx, [[q - 3, y - 3], [q + 3, y + 3]], cc, 2.2); D.line(ctx, [[q + 3, y - 3], [q - 3, y + 3]], cc, 2.2); } }); D.T(ctx, t, x - w / 2 + 27, y + 0.5, {s: s, w: 800, c: col, a: "left"}); ctx.restore(); }
    function barre(ctx, x, y, L, t){ D.line(ctx, [[x - L, y], [x, y]], D.INK, 3); D.line(ctx, [[x - L, y - 4], [x - L, y + 4]], D.INK, 1.6); D.line(ctx, [[x, y - 4], [x, y + 4]], D.INK, 1.6); D.T(ctx, t, x - L / 2, y - 11, {s: 12.4, w: 700}); }
    /* cote d'une longueur entre deux points */
    function cote(ctx, x0, y0, x1, y1){ D.arrow(ctx, (x0 + x1) / 2, (y0 + y1) / 2, x0, y0, D.INK, 1.8, 7); D.arrow(ctx, (x0 + x1) / 2, (y0 + y1) / 2, x1, y1, D.INK, 1.8, 7); }
    function render(){ var ctx = c.ctx, W = V.begin(), dk = D.dk(ctx), on = demo.on, t = demo.t, z = st.z, cw = (W - 20) / 2, xl = 10 + cw / 2, xr = W - 10 - cw / 2, xm = W / 2, h;
      G.hit = []; G.m0 = ctx.getTransform(); h = on ? titre(t) : st.su === "t" ? TIT : entete(st.sel); D.head(ctx, W, h[0], h[1]); D.card(ctx, 10, 90, W - 20, 520);
      D.raw(ctx, function(){ var q = dk ? "rgba(130,160,210,.18)" : "rgba(19,35,58,.10)"; D.line(ctx, [[xm, 102], [xm, 598]], q, 1); D.line(ctx, [[22, 268], [xm - 12, 268]], q, 1); });
      /* dimensions en grand, puis facteurs de réduction vers l'échelle commune (celle de la cellule végétale) */
      var bV = Math.min(217, (cw - 20) / 2 * 2.95), aV = Math.min((cw - 20) / 2, bV / 1.75), LB = Math.min(210, (cw - 18) / 1.29), hB = LB * 0.46, aA = Math.min(112, (cw - 18) / 2), bA = Math.min(122, aA * 1.42), pu = 2 * bV / 80, kB = D.lerp(1, 2 * pu / LB, z), kA = D.lerp(1, 20 * pu / (2 * aA), z), yB = 178, yA = 432, yV = 344, vb;
      D.T(ctx, NOM[0], 24, 108, {s: 14.5, w: 800, a: "left"}); D.T(ctx, W < 420 ? "Animale" : NOM[1], 24, 286, {s: 14.5, w: 800, a: "left"}); D.T(ctx, W < 420 ? "Végétale" : NOM[2], xm + 12, 108, {s: 14.5, w: 800, a: "left"});
      D.raw(ctx, function(){ ctx.save(); ctx.translate(xl - LB * 0.12 * (1 - z), yB + Math.sin(st.T * 1.4) * 2 * (1 - z)); ctx.rotate(-0.1); ctx.scale(kB, kB); bacterie(ctx, LB, hB, dk); ctx.restore(); ctx.save(); ctx.translate(xl, yA); ctx.scale(kA, kA); animale(ctx, aA, bA, dk); ctx.restore(); ctx.save(); ctx.translate(xr, yV); vb = vegetale(ctx, aV, bV, dk); ctx.restore(); });
      G.zo = [[xl - LB * 0.12 * (1 - z), yB, LB / 2 * kB, hB / 2 * kB, "paroi"], [xl, yA, aA * kA, bA * kA, "mem"], [xr, yV, aV, bV, "paroi", [xr + vb[0], yV + vb[1], xr + vb[2], yV + vb[3]]]];
      /* échelles : une barre par cellule, puis une seule ; les tailles n'apparaissent qu'avec le titre qui les donne */
      if (!on && z < 0.5){ ctx.save(); ctx.globalAlpha = 1 - 2 * z; barre(ctx, xm - 14, 114, LB / 4, "0,5 µm"); barre(ctx, xm - 14, 292, aA / 2, "5 µm"); barre(ctx, W - 24, 114, 0.25 * bV, "10 µm"); ctx.restore(); }
      if (z > 0.6){ ctx.save(); ctx.globalAlpha = D.u(z, 0.6, 1); var rb = 21; ctx.strokeStyle = D.BLUE; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(xl, yB, rb, 0, TAU); ctx.stroke(); if (!on || t >= 20){ D.T(ctx, "≈ 2 µm", xl + rb + 8, yB, {s: 15, w: 800, c: D.BLUE, a: "left"}); var ya = yA + bA * kA + 14; cote(ctx, xl - aA * kA, ya, xl + aA * kA, ya); D.T(ctx, "≈ 20 µm", xl, ya + 16, {s: 15, w: 800, c: D.BLUE}); cote(ctx, xr, yV - bV + 3, xr, yV + bV - 3); D.tag(ctx, "≈ 80 µm", xr, yV - 40, {s: 15, c: D.BLUE}); } if (!on || t < 20) barre(ctx, W - 24, 114, 10 * pu, "10 µm"); ctx.restore(); }
      verdict(ctx, 0, xl, 249, cw - 14); verdict(ctx, 1, xl, 583, cw - 14); verdict(ctx, 2, xr, 583, cw - 14);
      if (!on && !st.touch && G.hit.length) D.appel(ctx, xl, yA, 20, D.ORANGE, st.T);
      V.end();
      /* ---- cases et note ---- */
      var p = st.sel && PT[st.sel], att = on && (t < 1.8 || t >= 17.4 && t < 20); ro.set(0, on && t < 1.8 ? "?" : st.su === "t" ? "Taille" : p.n); [0, 1, 2].forEach(function(i){ ro.set(i + 1, att ? "?" : st.su === "t" ? "≈ " + TA[i] + " µm" : p.ro[i]); });
      nt(on && t < 1.8 ? "Trois cellules, dessins simplifiés. Clique une structure pour la chercher dans les trois." : att ? "Jusqu'ici, chaque cellule avait sa propre échelle. Avec un seul grossissement, laquelle devient la plus petite ?" : st.su === "t" ? "Ordres de grandeur : 2, 20 et 80 µm. La cellule animale est 20 ÷ 2 = 10 fois plus longue que la bactérie, donc environ 10³ = 1 000 fois plus volumineuse à forme égale ; la végétale est 80 ÷ 2 = 40 fois plus longue." : "<b>" + p.n + ".</b> " + NO[st.sel]);
    }
    var NO = {adn: "Les trois cellules ont de l'ADN. Chez la bactérie, il baigne dans le cytoplasme ; chez l'animale et la végétale, il est enfermé dans le noyau.", noyau: "Une cellule qui a un noyau est eucaryote (animale, végétale) ; une cellule sans noyau est procaryote (bactérie).", mito: "La cellule végétale en a aussi : elle respire, comme la cellule animale. La bactérie n'a pas d'organites entourés d'une membrane.", chloro: "Ils contiennent la chlorophylle : c'est là que se fait la photosynthèse. Toutes les cellules d'une plante n'en ont pas : celles des racines n'en ont pas.", paroi: "Rigide, elle entoure la membrane. Elle est en cellulose chez la plante, d'une autre matière chez la bactérie. La cellule animale n'en a pas.", vac: "Remplie d'eau et de sels minéraux, elle occupe presque toute la cellule végétale et repousse les organites contre la paroi.", ribo: "Présents dans toutes les cellules : ils assemblent les protéines. Ils sont dessinés plus gros qu'en vrai.", mem: "Toute cellule est limitée par une membrane plasmique. Chez la bactérie et la végétale, elle est plaquée sous la paroi."};
    drive(0); k.draw(render);
    k.loop(function(){ var dt = tick(); st.T += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else { st.uc = Math.min(1, st.uc + dt / 0.45); var d = st.zc - st.z; st.z = Math.abs(d) < 0.004 ? st.zc : st.z + d * Math.min(1, dt * 4.5); } render(); }).play();
  }
});
})();
/* </v8 b4-c01-comparer> */
