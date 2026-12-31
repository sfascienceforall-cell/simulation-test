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
/* Biologie 4e · chapitre 2 · Organites et leurs fonctions */
/* <v8 b4-c02-visite> */
(function(){
var D = SFA.LX8;
/* organites en coupe, en volume, dessinés à l'échelle (unité : µm) ; g.q = pixels par µm, à fixer avant de dessiner ; nuit comprise. Partagé par les simulations du chapitre 2 */
D.CEL = D.CEL || (function(){
  var g = {q: 25, dk: false, rot: 0}, TAU = 6.28319;
  var LI = { cyt: ["#fffdfa", "#fdf0e3", "#efceb0"], cb: "#d9a884", memb: "#a65f3b", tete: "#c98a5f",
    noy: ["#f3f6fe", "#ccd8f6", "#97ade3"], noyM: "#3c56a8", chro: "#5b74c6", nuc: ["#8199df", "#3b519f"],
    rer: ["#d8f2f4", "#1a7f92"], rib: "#2d3a55", rel: ["#e2effb", "#4a8cc4"], gol: ["#eee6fc", "#6a3fc6"], ves: ["#ffffff", "#ddcff8", "#7a55d0"],
    mit: ["#fff0d4", "#f7c982", "#d98f38"], mitI: ["#ffd9a0", "#e98f35"], mitM: "#a9560a", lys: ["#fdeaf3", "#eba3c6", "#cf5f98"], lysM: "#a02560",
    chl: ["#d6f0c8", "#86cc7c", "#4c9f55"], chlM: "#246d38", gra: ["#3f9a4d", "#1c6330"], ami: "#fbfdf2", vac: ["#f2fafe", "#cde7f8", "#93c6e8"], vacM: "#3486c4",
    par: ["#e6efc6", "#c3d694", "#93ae5b"], parM: "#6d8a38", omb: "rgba(70,45,25,.22)", bri: "rgba(255,255,255,.75)" };
  var NU = { cyt: ["#35496f", "#26385a", "#162641"], cb: "#0e1a2f", memb: "#e3a57f", tete: "#ffc9a4",
    noy: ["#5a72ba", "#40569a", "#26376b"], noyM: "#a8bcf6", chro: "#9db2f4", nuc: ["#d0dafd", "#7d94e4"],
    rer: ["#17505d", "#58c8d9"], rib: "#eef3fd", rel: ["#1f4468", "#83c0ee"], gol: ["#46307e", "#bb9ff8"], ves: ["#a88cec", "#5d43a4", "#cdb9fb"],
    mit: ["#8a5a20", "#6f4413", "#4b2c08"], mitI: ["#dd8f34", "#a8611a"], mitM: "#ffca78", lys: ["#e58fb8", "#a8436f", "#702546"], lysM: "#fba6cc",
    chl: ["#5aa661", "#357c40", "#1d5429"], chlM: "#9be6a4", gra: ["#174f25", "#0b3216"], ami: "#dff2cf", vac: ["#37638e", "#254a70", "#173350"], vacM: "#83c6f5",
    par: ["#7f9a4c", "#617a34", "#445a20"], parM: "#bcd880", omb: "rgba(0,0,0,.35)", bri: "rgba(255,255,255,.32)" };
  g.rng = function(s){ var a = s >>> 0; return function(){ a = (a + 0x6D2B79F5) >>> 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
  g.set = function(ctx, q){ g.q = q; g.dk = D.dk(ctx); g.p = g.dk ? NU : LI; return g.p; };
  g.lw = function(w, px){ return Math.max(w, (px || 1) / g.q); };
  g.pts = function(ctx, P, close){ ctx.beginPath(); for (var i = 0; i < P.length; i++){ if (i) ctx.lineTo(P[i][0], P[i][1]); else ctx.moveTo(P[i][0], P[i][1]); } if (close) ctx.closePath(); };
  function hl(){ var a = -2.27 - g.rot; return [Math.cos(a), Math.sin(a)]; }   /* direction de la lumière dans le repère tourné : toujours en haut à gauche à l'écran */
  g.boule = function(ctx, x, y, r, C, m, lw){ var h = hl(); ctx.beginPath(); ctx.arc(x, y, Math.max(0, r), 0, TAU); ctx.fillStyle = D.rad(ctx, x + h[0] * r * 0.4, y + h[1] * r * 0.4, r * 0.05, r * 1.25, [[0, C[0]], [0.55, C[1]], [1, C[2]]]); ctx.fill(); if (m){ ctx.strokeStyle = m; ctx.lineWidth = lw || g.lw(0.04, 1.1); ctx.stroke(); } };
  /* tube creux : membrane, lumière */
  g.tube = function(ctx, P, w, C, m, e){ e = Math.min(w * 0.36, e || g.lw(0.045, 1)); ctx.lineJoin = ctx.lineCap = "round"; g.pts(ctx, P); ctx.strokeStyle = m; ctx.lineWidth = w; ctx.stroke(); ctx.strokeStyle = C; ctx.lineWidth = Math.max(0.01, w - 2 * e); ctx.stroke(); };
  /* points posés des deux côtés d'une ligne, au pas donné */
  g.rang = function(P, w, pas){ var o = [], i, d = pas / 2, L; for (i = 1; i < P.length; i++){ var a = P[i - 1], b = P[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (!l) continue; var nx = -(b[1] - a[1]) / l, ny = (b[0] - a[0]) / l; while (d < l){ var x = a[0] + (b[0] - a[0]) * d / l, y = a[1] + (b[1] - a[1]) * d / l; o.push([x + nx * w, y + ny * w], [x - nx * w, y - ny * w]); d += pas; } d -= l; } return o; };
  /* ribosome : petite et grande sous-unités quand il est assez gros, sinon un point */
  g.ribs = function(ctx, L, r, cull){ r = r || Math.max(0.021, 0.85 / g.q); var big = r * g.q > 2, i, p, pas = g.q < 15 ? 5 : g.q < 40 ? 2 : 1; ctx.fillStyle = g.p.rib; ctx.beginPath(); for (i = 0; i < L.length; i++){ if (pas > 1 && L.dense && i % (2 * pas) > 1) continue; p = L[i]; if (cull && !cull(p[0], p[1])) continue; ctx.moveTo(p[0] + r, p[1]); ctx.arc(p[0], p[1], Math.max(0, r), 0, TAU); if (big){ ctx.moveTo(p[0] + r * 1.2, p[1] - r * 0.95); ctx.arc(p[0] + r * 0.5, p[1] - r * 0.95, Math.max(0, r * 0.7), 0, TAU); } } ctx.fill(); };
  /* réticulum rugueux : un seul sac replié autour du noyau (cx, cy) */
  g.rerP = function(cx, cy, r0, dr, n, a0, a1, hm){ var P = [], i, j, N = 46; for (i = 0; i < n; i++){ var r = r0 + i * dr, b0 = a0 + 0.08 * (i % 3), b1 = a1 - 0.07 * ((i + 1) % 3); if (hm){ var mx = Math.asin(Math.min(1, hm / r)); b0 = Math.max(b0, -mx); b1 = Math.min(b1, mx); } for (j = 0; j <= N; j++){ var u = i % 2 ? 1 - j / N : j / N, a = D.lerp(b0, b1, u), rr = r + 0.07 * Math.sin(a * 9 + i * 1.7); P.push([cx + rr * Math.cos(a), cy + rr * Math.sin(a)]); }
      if (i < n - 1){ var e = i % 2 ? b0 : b1, s = i % 2 ? -1 : 1; for (j = 1; j < 6; j++){ var z = j / 6 * Math.PI, m = r + dr * (1 - Math.cos(z)) / 2, ae = e + s * Math.sin(z) * dr * 0.5 / r; P.push([cx + m * Math.cos(ae), cy + m * Math.sin(ae)]); } } } return P; };
  g.rer = function(ctx, P, R, w, cull, r){ g.tube(ctx, P, w, g.p.rer[0], g.p.rer[1]); R.dense = 1; g.ribs(ctx, R, r, cull); };
  /* réticulum lisse : réseau de tubes sans ribosomes */
  g.rel = function(ctx, x, y, s, a){ ctx.save(); ctx.translate(x, y); ctx.rotate(a || 0); ctx.scale(s, s); var w = 0.24, e = Math.min(0.085, g.lw(0.045, 1) / s), i, L = [[[-1.7, 0.1], [-1.1, -0.55], [-0.4, -0.2], [0.2, -0.65], [0.9, -0.3], [1.6, -0.55]], [[-1.5, 0.75], [-0.8, 0.35], [-0.1, 0.7], [0.6, 0.25], [1.2, 0.6], [1.75, 0.2]], [[-1.1, -0.55], [-0.8, 0.35]], [[0.2, -0.65], [-0.1, 0.0], [-0.1, 0.7]], [[0.9, -0.3], [0.6, 0.25]], [[1.6, -0.55], [1.75, 0.2]], [[-1.7, 0.1], [-1.5, 0.75]]];
    function tr(P){ ctx.beginPath(); ctx.moveTo(P[0][0], P[0][1]); if (P.length < 3){ ctx.lineTo(P[1][0], P[1][1]); return; } for (var j = 1; j < P.length - 1; j++){ var c = P[j], n = j < P.length - 2 ? [(c[0] + P[j + 1][0]) / 2, (c[1] + P[j + 1][1]) / 2] : P[j + 1]; ctx.quadraticCurveTo(c[0], c[1], n[0], n[1]); } }
    var ys = [[-1.7, 0.1], [-1.1, -0.42], [-0.8, 0.45], [0.2, -0.52], [-0.1, 0.58], [0.9, -0.38], [0.6, 0.36], [1.6, -0.55], [1.75, 0.2], [-1.5, 0.75]]; L[2] = [ys[1], ys[2]]; L[3] = [ys[3], [-0.15, 0], ys[4]]; L[4] = [ys[5], ys[6]]; ctx.lineCap = ctx.lineJoin = "round";
    for (i = 0; i < 2; i++){ ctx.strokeStyle = i ? g.p.rel[0] : g.p.rel[1]; ctx.lineWidth = i ? Math.max(0.02, w - 2 * e) : w; L.forEach(function(P){ tr(P); ctx.stroke(); }); } ctx.restore(); };
  /* appareil de Golgi : pile de sacs aplatis ; face d'arrivée à gauche, de sortie à droite ; s = longueur des sacs */
  g.golgi = function(ctx, x, y, s, a, n){ n = n || 5; ctx.save(); ctx.translate(x, y); ctx.rotate(a || 0); var w = s * 0.075, e = Math.min(w * 0.36, g.lw(0.045, 1)), p = s * 0.115, i; for (i = n - 1; i >= 0; i--){ var h = s / 2 * [0.84, 0.97, 1, 0.93, 0.8, 0.7][i], xx = (i - (n - 1) / 2) * p, b = s * 0.17, C = g.dk ? D.mix("#6a4fb4", "#3a2570", i / (n - 1)) : D.mix("#f4eefe", "#cdb8f4", i / (n - 1)); ctx.lineCap = "round";
        for (var z = 0; z < 2; z++){ var k = z ? e : 0, col = z ? C : g.p.gol[1]; ctx.beginPath(); ctx.moveTo(xx + b, -h); ctx.quadraticCurveTo(xx - b, 0, xx + b, h); ctx.strokeStyle = col; ctx.lineWidth = Math.max(0.01, w - 2 * k); ctx.stroke(); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(xx + b, -h, Math.max(0, w * 0.78 - k), 0, TAU); ctx.fill(); ctx.beginPath(); ctx.arc(xx + b, h, Math.max(0, w * 0.78 - k), 0, TAU); ctx.fill(); if (z){ ctx.beginPath(); ctx.moveTo(xx + b, -h); ctx.quadraticCurveTo(xx - b, 0, xx + b, h); ctx.strokeStyle = C; ctx.lineWidth = Math.max(0.01, w - 2 * k); ctx.stroke(); } } } ctx.restore(); };
  g.ves = function(ctx, x, y, r){ g.boule(ctx, x, y, r, g.p.ves, g.p.ves[2], g.lw(0.035, 1.1)); };
  /* mitochondrie : membrane externe, membrane interne repliée en crêtes, matrice ; L × h en µm */
  g.mito = function(ctx, x, y, L, h, a){ var A = L / 2, B = h / 2, e = h * 0.1, i, p = g.p; ctx.save(); ctx.translate(x, y); ctx.rotate(a); var up = Math.sin(a + g.rot + Math.PI / 2) >= 0 ? 1 : -1; ctx.lineJoin = "round";
    D.rr(ctx, -A, -B, L, h, B); ctx.fillStyle = D.lin(ctx, 0, -B * up, 0, B * up, [[0, p.mit[0]], [0.55, p.mit[1]], [1, p.mit[2]]]); ctx.fill(); ctx.strokeStyle = p.mitM; ctx.lineWidth = g.lw(0.035, 1.1); ctx.stroke();
    var a1 = A - e, b1 = B - e, x0 = -a1 + b1, x1 = a1 - b1, n = Math.max(3, Math.round((x1 - x0 + b1) / (h * 0.36))), c = h * 0.052, st = (x1 - x0 + b1 * 0.7) / n; ctx.beginPath(); ctx.moveTo(x0, -b1);
    for (i = 0; i < n; i++) if (i % 2 === 0){ var u = x0 - b1 * 0.35 + (i + 0.5) * st, d = b1 * (0.42 + 0.12 * ((i * 7) % 3)), yy = u < x0 || u > x1 ? -Math.sqrt(Math.max(0, b1 * b1 - Math.pow(u < x0 ? x0 - u : u - x1, 2))) : -b1; ctx.lineTo(Math.max(x0, u - c * 2.2), yy); ctx.quadraticCurveTo(u - c, yy, u - c, yy + c * 1.6); ctx.lineTo(u - c, d - c); ctx.arc(u, d - c, Math.max(0, c), Math.PI, 0, true); ctx.lineTo(u + c, yy + c * 1.6); ctx.quadraticCurveTo(u + c, yy, Math.min(x1, u + c * 2.2), yy); }
    ctx.lineTo(x1, -b1); ctx.arc(x1, 0, Math.max(0, b1), -Math.PI / 2, Math.PI / 2);
    for (i = n - 1; i >= 0; i--) if (i % 2 === 1){ u = x0 - b1 * 0.35 + (i + 0.5) * st; d = -b1 * (0.42 + 0.12 * ((i * 5) % 3)); if (u > x1 || u < x0) continue; ctx.lineTo(u + c * 2.2, b1); ctx.quadraticCurveTo(u + c, b1, u + c, b1 - c * 1.6); ctx.lineTo(u + c, d + c); ctx.arc(u, d + c, Math.max(0, c), 0, Math.PI, true); ctx.lineTo(u - c, b1 - c * 1.6); ctx.quadraticCurveTo(u - c, b1, u - c * 2.2, b1); }
    ctx.lineTo(x0, b1); ctx.arc(x0, 0, Math.max(0, b1), Math.PI / 2, Math.PI * 1.5); ctx.closePath(); ctx.fillStyle = D.lin(ctx, 0, -B * up, 0, B * up, [[0, p.mitI[0]], [1, p.mitI[1]]]); ctx.fill(); ctx.lineWidth = g.lw(0.025, 0.8); ctx.stroke(); ctx.restore(); };
  g.lyso = function(ctx, x, y, r){ g.boule(ctx, x, y, r, g.p.lys, g.p.lysM); ctx.fillStyle = g.p.lysM; [[-0.3, 0.1, 0.13], [0.25, 0.32, 0.1], [0.2, -0.28, 0.12], [-0.1, 0.5, 0.08], [0.5, 0, 0.08], [-0.25, -0.4, 0.07]].forEach(function(z){ ctx.beginPath(); ctx.arc(x + z[0] * r, y + z[1] * r, Math.max(0, z[2] * r), 0, TAU); ctx.fill(); }); };
  /* chloroplaste : double enveloppe, stroma, piles de thylakoïdes (grana), grain d'amidon */
  g.chloro = function(ctx, x, y, L, h, a){ var A = L / 2, B = h / 2, p = g.p, h0; ctx.save(); ctx.translate(x, y); ctx.rotate(a); var up = Math.sin(a + g.rot + Math.PI / 2) >= 0 ? 1 : -1; ctx.lineJoin = "round";
    function f(k){ ctx.beginPath(); ctx.moveTo(-A + k, 0); ctx.bezierCurveTo(-A + k, -B * 1.05 + k, -A * 0.45, -B + k, 0, -B + k); ctx.bezierCurveTo(A * 0.45, -B + k, A - k, -B * 1.05 + k, A - k, 0); ctx.bezierCurveTo(A - k, B * 1.05 - k, A * 0.45, B - k, 0, B - k); ctx.bezierCurveTo(-A * 0.45, B - k, -A + k, B * 1.05 - k, -A + k, 0); ctx.closePath(); }
    f(0); ctx.fillStyle = D.lin(ctx, 0, -B * up, 0, B * up, [[0, p.chl[0]], [0.5, p.chl[1]], [1, p.chl[2]]]); ctx.fill(); ctx.strokeStyle = p.chlM; ctx.lineWidth = g.lw(0.06, 1.2); ctx.stroke(); if (g.q * L > 90){ f(h * 0.055); ctx.lineWidth = g.lw(0.035, 0.8); ctx.stroke(); }
    ctx.strokeStyle = p.gra[0]; ctx.lineWidth = g.lw(0.05, 0.7); ctx.beginPath(); [[-0.72, -0.12, 0.7, -0.2], [-0.7, 0.14, 0.74, 0.12], [-0.4, 0.42, 0.45, 0.44], [-0.45, -0.46, 0.5, -0.44]].forEach(function(z){ ctx.moveTo(z[0] * A, z[1] * B); ctx.lineTo(z[2] * A, z[3] * B); }); ctx.stroke();
    [[-0.66, 0, 4], [-0.36, -0.16, 6], [-0.05, 0.1, 6], [0.3, -0.12, 6], [0.62, 0.06, 4]].forEach(function(z){ var w = L * 0.115, n = z[2], e = h * 0.105; for (var i = 0; i < n; i++){ var yy = z[1] * B + (i - (n - 1) / 2) * e; D.rr(ctx, z[0] * A - w / 2, yy - e * 0.36, w, e * 0.72, e * 0.34); ctx.fillStyle = i % 2 ? p.gra[0] : p.gra[1]; ctx.fill(); } });
    ctx.beginPath(); ctx.ellipse(0.13 * A, 0.62 * B, Math.max(0, L * 0.075), Math.max(0, h * 0.085), 0, 0, TAU); ctx.fillStyle = p.ami; ctx.fill(); ctx.restore(); };
  /* noyau : enveloppe double percée de pores, chromatine, nucléole */
  var CH = (function(){ var r = g.rng(77), o = [], i, j; for (i = 0; i < 26; i++){ var a = r() * TAU, d = Math.sqrt(r()) * 0.8, x = d * Math.cos(a), y = d * Math.sin(a), th = r() * TAU, P = [[x, y]]; for (j = 0; j < 16; j++){ th += (r() - 0.5) * 1.9; x += 0.055 * Math.cos(th); y += 0.055 * Math.sin(th); if (Math.hypot(x, y) > 0.86){ th += 2.2; x *= 0.95; y *= 0.95; } P.push([x, y]); } o.push(P); } return o; })();
  g.noyau = function(ctx, x, y, r, o){ o = o || {}; var p = g.p, i, np = o.np || 22, h = hl(); ctx.save(); ctx.translate(x, y); ctx.beginPath(); ctx.arc(0, 0, Math.max(0, r), 0, TAU); ctx.fillStyle = D.rad(ctx, h[0] * r * 0.4, h[1] * r * 0.4, r * 0.08, r * 1.3, [[0, p.noy[0]], [0.55, p.noy[1]], [1, p.noy[2]]]); ctx.fill();
    ctx.lineCap = ctx.lineJoin = "round"; ctx.save(); ctx.globalAlpha *= 0.62; ctx.strokeStyle = p.chro; ctx.lineWidth = g.lw(0.055, 1); CH.forEach(function(P, j){ ctx.beginPath(); P.forEach(function(q, k){ var w = 0.012 * Math.sin((o.T || 0) * 1.1 + j + k * 0.5); if (k) ctx.lineTo((q[0] + w) * r, (q[1] - w) * r); else ctx.moveTo((q[0] + w) * r, (q[1] - w) * r); }); ctx.stroke(); }); ctx.restore();
    /* chromatine serrée contre l'enveloppe */
    ctx.save(); ctx.globalAlpha *= 0.5; ctx.strokeStyle = p.chro; ctx.lineWidth = r * 0.07; for (i = 0; i < np; i++) if (i % 3 !== 1){ ctx.beginPath(); ctx.arc(0, 0, Math.max(0, r * 0.915), (i + 0.24) / np * TAU, (i + 0.76) / np * TAU); ctx.stroke(); } ctx.restore();
    if (o.nu !== 0) g.boule(ctx, -r * 0.2, r * 0.16, r * 0.24, [p.nuc[0], p.nuc[1], p.nuc[1]]);
    var e = Math.max(0.11, 1.6 / g.q), ga = 0.075 / r; ctx.lineCap = "butt"; ctx.strokeStyle = g.dk ? "#2a3d74" : "#e9eefc"; ctx.lineWidth = e * 1.5; ctx.beginPath(); ctx.arc(0, 0, Math.max(0, r), 0, TAU); ctx.stroke(); ctx.lineCap = "round"; ctx.strokeStyle = p.noyM; ctx.lineWidth = g.lw(0.045, 1.2);
    for (i = 0; i < np; i++){ var a0 = i / np * TAU + ga, a1 = (i + 1) / np * TAU - ga; if (g.q > 45){ ctx.beginPath(); ctx.arc(0, 0, Math.max(0, r + e / 2), a0, a1); ctx.quadraticCurveTo((r) * Math.cos(a1 + ga * 0.7), r * Math.sin(a1 + ga * 0.7), (r - e / 2) * Math.cos(a1), (r - e / 2) * Math.sin(a1)); ctx.arc(0, 0, Math.max(0, r - e / 2), a1, a0, true); ctx.quadraticCurveTo(r * Math.cos(a0 - ga * 0.7), r * Math.sin(a0 - ga * 0.7), (r + e / 2) * Math.cos(a0), (r + e / 2) * Math.sin(a0)); ctx.stroke(); } else { ctx.lineWidth = g.lw(0.09, 2); ctx.beginPath(); ctx.arc(0, 0, Math.max(0, r), a0, a1); ctx.stroke(); } }
    ctx.restore(); };
  /* corps d'une cellule animale : contour P (points), demi-axes a, b ; tranche de la coupe dessous */
  g.corps = function(ctx, P, a, b, cull){ var p = g.p, h = hl(), d = [-h[0] * 0.42, -h[1] * 0.42]; if (!cull){ ctx.save(); if (!g.dk){ ctx.shadowColor = p.omb; ctx.shadowBlur = 16; ctx.shadowOffsetY = 6; } ctx.translate(d[0], d[1]); g.pts(ctx, P, 1); ctx.fillStyle = p.cb; ctx.fill(); ctx.restore(); ctx.save(); ctx.translate(d[0], d[1]); g.pts(ctx, P, 1); ctx.strokeStyle = p.memb; ctx.lineWidth = g.lw(0.05, 1.2); ctx.stroke(); ctx.restore(); }
    g.pts(ctx, P, 1); ctx.save(); ctx.clip(); ctx.fillStyle = p.cyt[1]; ctx.fillRect(-a * 1.3, -b * 1.3, a * 2.6, b * 2.6); ctx.save(); ctx.scale(a * 1.06, b * 1.06); ctx.fillStyle = D.rad(ctx, h[0] * 0.25, h[1] * 0.25, 0.05, 1.2, [[0, p.cyt[0]], [0.62, p.cyt[1]], [1, p.cyt[2]]]); ctx.fillRect(-1.4, -1.4, 2.8, 2.8); ctx.restore(); ctx.restore(); g.memb(ctx, P, cull); };
  /* membrane : deux feuillets ; de près, une double rangée de têtes */
  g.memb = function(ctx, P, cull, col){ var p = g.p, i, j; ctx.lineJoin = "round"; if (g.q < 48 || !cull){ g.pts(ctx, P, 1); ctx.strokeStyle = col || p.memb; ctx.lineWidth = g.lw(0.11, 2.6); ctx.stroke(); ctx.strokeStyle = g.dk ? "#8a5a3c" : "#e9c3a4"; ctx.lineWidth = g.lw(0.04, 0.9); ctx.stroke(); return; }
    var e = 0.05, Q = []; for (i = 0; i < P.length; i++){ var A = P[i], B = P[(i + 1) % P.length], l = Math.hypot(B[0] - A[0], B[1] - A[1]); if (!cull(A[0], A[1]) && !cull(B[0], B[1])) continue; var nx = -(B[1] - A[1]) / l, ny = (B[0] - A[0]) / l, n = Math.max(1, Math.round(l / 0.048)); for (j = 0; j < n; j++){ var u = (j + 0.5) / n; Q.push([A[0] + (B[0] - A[0]) * u, A[1] + (B[1] - A[1]) * u, nx, ny]); } }
    ctx.lineCap = "butt"; g.pts(ctx, P, 1); ctx.strokeStyle = g.dk ? "#5b3d2b" : "#f7e3d1"; ctx.lineWidth = 2 * e; ctx.stroke(); ctx.strokeStyle = col || p.memb; ctx.lineWidth = g.lw(0.012, 0.7); ctx.beginPath(); Q.forEach(function(q){ ctx.moveTo(q[0] + q[2] * e, q[1] + q[3] * e); ctx.lineTo(q[0] + q[2] * 0.008, q[1] + q[3] * 0.008); ctx.moveTo(q[0] - q[2] * e, q[1] - q[3] * e); ctx.lineTo(q[0] - q[2] * 0.008, q[1] - q[3] * 0.008); }); ctx.stroke();
    ctx.fillStyle = p.tete; ctx.strokeStyle = col || p.memb; ctx.beginPath(); Q.forEach(function(q){ [e, -e].forEach(function(s){ var x = q[0] + q[2] * s, y = q[1] + q[3] * s; ctx.moveTo(x + 0.019, y); ctx.arc(x, y, 0.019, 0, TAU); }); }); ctx.fill(); ctx.stroke(); };
  /* loupe : anneau, reflet, manche (angle a) */
  g.loupe = function(ctx, x, y, R, a, H){ var dk = D.dk(ctx), c = Math.cos(a), s = Math.sin(a); ctx.save(); ctx.translate(x, y); ctx.save(); ctx.rotate(a); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.35)"; ctx.shadowBlur = 10; ctx.shadowOffsetY = 5; } D.rr(ctx, R + 1, -5, 12, 10, 2); ctx.fillStyle = D.lin(ctx, 0, -5, 0, 5, [[0, "#eef2f7"], [0.5, "#9aa8ba"], [1, "#5d6b7e"]]); ctx.fill(); D.rr(ctx, R + 11, -8, H, 16, 7); ctx.fillStyle = D.lin(ctx, 0, -8, 0, 8, dk ? [[0, "#7f93b3"], [0.45, "#4b5f80"], [1, "#2c3a54"]] : [[0, "#5a6d8c"], [0.4, "#2b3b57"], [1, "#141f33"]]); ctx.fill(); ctx.restore();
    if (!dk){ ctx.shadowColor = "rgba(15,27,45,.35)"; ctx.shadowBlur = 12; ctx.shadowOffsetY = 5; } ctx.beginPath(); ctx.arc(0, 0, Math.max(0, R + 1.5), 0, TAU); ctx.strokeStyle = D.lin(ctx, -R, -R, R, R, dk ? [[0, "#e6eefb"], [0.5, "#8497b6"], [1, "#4d5f7e"]] : [[0, "#ffffff"], [0.35, "#b9c5d4"], [0.7, "#7a889b"], [1, "#4b586b"]]); ctx.lineWidth = 7; ctx.stroke(); ctx.shadowColor = "transparent"; ctx.beginPath(); ctx.arc(0, 0, Math.max(0, R - 2), 0, TAU); ctx.strokeStyle = dk ? "rgba(10,18,32,.6)" : "rgba(25,40,65,.35)"; ctx.lineWidth = 1.2; ctx.stroke();
    ctx.beginPath(); ctx.arc(0, 0, Math.max(0, R - 9), -2.75, -1.95); ctx.strokeStyle = g.p.bri; ctx.lineWidth = 5; ctx.lineCap = "round"; ctx.stroke(); ctx.beginPath(); ctx.arc(0, 0, Math.max(0, R - 9), -1.8, -1.68); ctx.stroke(); ctx.restore(); };
  return g;
})();
/* refonte vague 8 (31/12/2026) : une cellule en coupe, dessinée à l'échelle ; une loupe se promène et grossit chaque organite ; la cellule végétale à la même échelle, puis en entier */
SFA.sim({
  id: "b4-c02-visite", ch: "c02", tag: "Exploration",
  titre: "Visite guidée de la cellule",
  resume: "Promène une loupe sur une cellule en coupe : noyau, réticulum, Golgi, mitochondries… puis compare avec une cellule de feuille.",
  but: "Attrape la loupe et fais-la glisser sur la cellule, ou clique un endroit pour l'y envoyer. Règle son grossissement, puis passe de la cellule animale à la cellule végétale : quels éléments sont en plus ?",
  aRetenir: "Chaque organite a une fonction précise : noyau (ADN), ribosomes (assemblent les protéines), réticulum et appareil de Golgi (fabriquent, modifient, trient), mitochondries (ATP), lysosomes (digestion), chloroplastes (photosynthèse), vacuole (eau, réserves, turgescence).",
  piege: "Le noyau n'est pas un « cerveau » qui pense : il contient l'ADN, dont des copies (ARN messagers) dirigent la fabrication des protéines. Et les cellules végétales ont aussi des mitochondries.",
  build: function(k, S){
    var g = D.CEL, c = k.canvas(560, {studio: true}), V = D.view(c, 560), tick = D.clock(), TAU = 6.28319, G = {}, TF = 28.4, Y0 = 90, HC = 460;
    var ORG = {
      noyau: {t: "Noyau", s: "≈ 6 µm", c: "#3c56a8", r: ["il contient l'ADN, l'information génétique", "il contient l'ADN"], ro: "contient l'ADN", f: "<b>Noyau.</b> Il contient l'ADN, entouré d'une double enveloppe percée de pores. Les gènes y sont recopiés en ARN messagers, qui sortent par les pores."},
      nucleole: {t: "Nucléole", s: "≈ 1,5 µm", c: "#3c56a8", r: ["zone du noyau où se préparent les ribosomes", "on y prépare les ribosomes"], ro: "prépare les ribosomes", f: "<b>Nucléole.</b> Zone sombre du noyau : on y fabrique les sous-unités des ribosomes."},
      rer: {t: "Ribosomes", s: "≈ 25 nm", c: "#147083", r: ["posés sur le réticulum, ils assemblent les protéines", "ils assemblent les protéines"], ro: "assemblent les protéines", f: "<b>Réticulum endoplasmique rugueux.</b> Réseau de sacs couvert de ribosomes : les ribosomes assemblent les acides aminés en protéines ; celles qui sont à exporter ou destinées à la membrane entrent dans le réticulum."},
      rel: {t: "Réticulum lisse", s: "tubes de ≈ 0,1 µm", c: "#2f78b5", r: ["des tubes sans ribosomes : il fabrique des lipides", "sans ribosomes : il fait des lipides"], ro: "fabrique des lipides", f: "<b>Réticulum endoplasmique lisse.</b> Réseau de tubes sans ribosomes : synthèse de lipides, détoxication dans le foie, réserve de calcium dans le muscle."},
      golgi: {t: "Appareil de Golgi", s: "≈ 3 µm", c: "#6236c4", r: ["il modifie, trie et emballe les protéines", "il trie et emballe les protéines"], ro: "trie et emballe les protéines", f: "<b>Appareil de Golgi.</b> Pile de sacs aplatis : il modifie et trie les protéines, puis les emballe dans des vésicules à destination de la membrane ou de l'extérieur."},
      mito: {t: "Mitochondrie", s: "≈ 2 µm", c: "#a85a00", r: ["elle respire : elle fournit l'énergie (ATP)", "elle fournit l'énergie (ATP)"], ro: "respiration : fournit l'ATP", f: "<b>Mitochondrie.</b> Siège de la respiration cellulaire : elle utilise le dioxygène et libère l'énergie des nutriments sous forme d'ATP. Sa membrane interne est repliée en crêtes."},
      lyso: {t: "Lysosome", s: "≈ 0,7 µm", c: "#a02560", r: ["ses enzymes digèrent les déchets de la cellule", "il digère les déchets"], ro: "digère les déchets", f: "<b>Lysosome.</b> Petit sac rempli d'enzymes digestives : il digère les déchets et les particules captées."},
      ves: {t: "Vésicule", s: "≈ 0,1 à 0,5 µm", c: "#6236c4", r: ["elle transporte des protéines d'un sac à l'autre", "elle transporte des protéines"], ro: "transporte des protéines", f: "<b>Vésicule.</b> Petit sac qui se détache d'un organite et fusionne avec le suivant : réticulum → Golgi → membrane."},
      memb: {t: "Membrane", s: "≈ 7 nm", c: "#a04e24", r: ["très fine, elle contrôle les entrées et les sorties", "elle contrôle entrées et sorties"], ro: "contrôle entrées et sorties", f: "<b>Membrane plasmique.</b> Double couche de lipides qui délimite la cellule et contrôle ce qui entre et ce qui sort (perméabilité sélective)."},
      chloro: {t: "Chloroplaste", s: "≈ 5 µm", c: "#246d38", r: ["il fait la photosynthèse, grâce à la lumière", "il fait la photosynthèse"], ro: "photosynthèse", f: "<b>Chloroplaste.</b> Il contient la chlorophylle et réalise la photosynthèse : avec la lumière, le CO₂ et l'eau, il fabrique des sucres et libère du dioxygène."},
      vac: {t: "Vacuole", s: "jusqu'à 90 % du volume", c: "#2a70a8", r: ["une réserve d'eau qui garde la cellule gonflée", "réserve d'eau, elle gonfle la cellule"], ro: "réserve d'eau, turgescence", f: "<b>Grande vacuole.</b> Réserve d'eau, d'ions et de substances. En se remplissant, elle garde la cellule gonflée (turgescence)."},
      paroi: {t: "Paroi", s: "≈ 0,5 µm", c: "#55702a", r: ["en cellulose, rigide : elle donne sa forme à la cellule", "rigide, elle donne la forme"], ro: "forme rigide, protection", f: "<b>Paroi cellulosique.</b> Enveloppe rigide autour de la membrane : elle donne sa forme à la cellule et l'empêche d'éclater."},
      cyto: {t: "Cytoplasme", s: "", c: "#13233a", r: ["le milieu où baignent les organites", "là où baignent les organites"], ro: "milieu des organites", f: "<b>Cytoplasme.</b> Milieu riche en eau, entre la membrane et le noyau, où baignent les organites."},
      ext: {t: "Milieu extérieur", s: "", c: "#5f6b7a", r: ["la loupe est sortie de la cellule", "la loupe est sortie de la cellule"], ro: "hors de la cellule", f: "La loupe est sortie de la cellule : ramène-la sur un organite."}
    };
    /* ---- la cellule animale, en µm ---- */
    var A = {a: 10.8, b: 9.2, n: [-3.7, -0.4, 3.1], gol: [4.95, -1.1, 3], rel: [1.7, 5.35, 1.05], w: 0.34,
      m: [[7.35, -4.3, 2.3, 0.86, 0.95], [-8.1, -3.7, 2.1, 0.78, -0.95], [-8.6, 1.4, 2, 0.76, 1.42], [-6.3, 4.9, 2.4, 0.84, 0.55], [-2.3, 6.6, 2.1, 0.8, 0.02], [5.7, 4.9, 2.3, 0.84, -0.5], [8.7, 1.9, 2, 0.78, 1.25], [2.9, -6.3, 2.4, 0.86, 0.14], [-4.2, -6.2, 2, 0.76, -0.2], [4.3, 2.0, 1.9, 0.74, 0.35]],
      l: [[-6.5, -5.3, 0.34], [-5.0, 4.0, 0.36], [0.2, -7.1, 0.32], [6.75, 0.75, 0.36], [3.9, 6.3, 0.3]]};
    A.P = g.rerP(A.n[0], A.n[1], 3.86, 0.64, 4, -1.32, 1.0); A.R = g.rang(A.P, 0.196, 0.105);
    /* ---- la cellule végétale ---- */
    var B = {a: 23.6, b: 18.2, e: 0.75, n: [-19, -7.2, 3.1], gol: [-21.2, 4.2, 2.8], w: 0.34, c: [], m: [[20.4, -15.6, 2.2, 0.85, 0.8], [20.5, 15.4, 2.1, 0.8, -0.8], [-20.3, 15.5, 2.2, 0.85, 0.75], [-14.6, -16.2, 2.1, 0.8, 0.1], [-21.8, 0.4, 2, 0.78, 1.5]]};
    [-9, -2.6, 3.8, 10.2, 16.2].forEach(function(x){ B.c.push([x, -16, 0]); }); [-10, -3.4, 3.2, 9.8].forEach(function(y){ B.c.push([21.4, y, Math.PI / 2]); }); [16, 9.6, 3.2, -3.2, -9.6, -15.6].forEach(function(x){ B.c.push([x, 16, Math.PI]); }); B.c.push([-21.4, 10.6, -Math.PI / 2]);
    B.P = g.rerP(B.n[0], B.n[1], 3.8, 0.62, 2, -0.95, 1.15); B.R = g.rang(B.P, 0.196, 0.105);
    function arr(a, b, r){ var P = [], i, j, C = [[a - r, -b + r, -1], [a - r, b - r, 0], [-a + r, b - r, 1], [-a + r, -b + r, 2]]; C.forEach(function(q, n){ for (j = 0; j <= 10; j++){ var z = (q[2] + j / 10) * Math.PI / 2; P.push([q[0] + r * Math.cos(z), q[1] + r * Math.sin(z)]); } var e = C[(n + 1) % 4], z1 = (e[2]) * Math.PI / 2, f = [e[0] + r * Math.cos(z1), e[1] + r * Math.sin(z1)], d = P[P.length - 1]; for (i = 1; i < 14; i++) P.push([D.lerp(d[0], f[0], i / 14), D.lerp(d[1], f[1], i / 14)]); }); return P; }
    B.C = arr(B.a, B.b, 5); B.V = (function(){ var L = arr(19.1, 13.7, 7), R = 5.35, n = L.length, i, o = [], i0 = -1; function in_(p){ return Math.hypot(p[0] - B.n[0], p[1] - B.n[1]) < R; } for (i = 0; i < n; i++) if (!in_(L[i]) && in_(L[(i + n - 1) % n])) i0 = i; for (i = 0; i < n; i++){ var p = L[(i0 + i) % n]; if (!in_(p)) o.push(p); } var a0 = Math.atan2(o[o.length - 1][1] - B.n[1], o[o.length - 1][0] - B.n[0]), a1 = Math.atan2(o[0][1] - B.n[1], o[0][0] - B.n[0]); if (a1 > a0) a1 -= 0; for (i = 1; i < 16; i++){ var z = D.lerp(a0, a1, i / 16); o.push([B.n[0] + R * Math.cos(z), B.n[1] + R * Math.sin(z)]); } var Z = [], d = 0; o.push(o[0]); for (i = 1; i < o.length; i++){ var A1 = o[i - 1], B1 = o[i], l = Math.hypot(B1[0] - A1[0], B1[1] - A1[1]); while (d < l){ Z.push([D.lerp(A1[0], B1[0], d / l), D.lerp(A1[1], B1[1], d / l)]); d += 0.6; } d -= l; } for (var q = 0; q < 7; q++) Z = Z.map(function(p, j){ var u = Z[(j + 1) % Z.length], v = Z[(j + Z.length - 1) % Z.length]; return [(2 * p[0] + u[0] + v[0]) / 4, (2 * p[1] + u[1] + v[1]) / 4]; }); o = Z; return o; })();
    function libres(n, sd, ok){ var r = g.rng(sd), o = [], z = 0; while (o.length < n && z++ < 9000){ var p = [(r() * 2 - 1), (r() * 2 - 1)], q = ok(p); if (q) o.push(q); } return o; }
    A.F = libres(420, 5, function(p){ var x = p[0] * A.a, y = p[1] * A.b, d = Math.hypot(x - A.n[0], y - A.n[1]); return p[0] * p[0] + p[1] * p[1] < 0.82 && d > 3.4 && !(x > A.n[0] && d < 6.3) ? [x, y] : null; });
    B.F = libres(520, 9, function(p){ var x = p[0] * 23, y = p[1] * 17.6, d = Math.hypot(x - B.n[0], y - B.n[1]); return d > 3.5 && !(Math.abs(x) < 19.6 && Math.abs(y) < 14.2 && d > 5.4) ? [x, y] : null; });
    function mpos(M, i, T){ var z = M[i]; return [z[0] + 0.13 * Math.sin(T * 0.7 + i * 1.9), z[1] + 0.13 * Math.cos(T * 0.6 + i * 2.7), z[2], z[3], z[4] + 0.07 * Math.sin(T * 0.8 + i)]; }
    function cpos(i, T){ var z = B.c[i], d = 0.62 * Math.sin(T * 0.45 - i * 0.22); return [z[0] + d * Math.cos(z[2]), z[1] + d * Math.sin(z[2]), z[2] + 0.05 * Math.sin(T * 0.7 + i)]; }
    function bord(z, f){ var i = Math.round(((z % TAU + TAU) % TAU) / TAU * 150) % 150, p = G.C[i]; f = f || 1; return [p[0] * f, p[1] * f]; }
    function contour(T){ var P = [], i; for (i = 0; i < 150; i++){ var z = i / 150 * TAU, r = 1 / Math.hypot(Math.cos(z) / A.a, Math.sin(z) / A.b) * (1 + 0.03 * Math.sin(2 * z + 0.9) + 0.022 * Math.sin(3 * z + 2.2) + 0.007 * Math.sin(5 * z + T * 0.8)); P.push([r * Math.cos(z), r * Math.sin(z)]); } return P; }
    /* ---- étapes : [organite, cellule, x, y, rayon du champ en µm] ---- */
    var ET = {noyau: [0, -1.75, 0.95, 1.95], rer: [0, 0.9, 0.95, 0.72], golgi: [0, 4.95, -1.1, 1.75], mito: [0, 7.35, -4.3, 1.35], memb: [0, 10.35, -0.6, 0.62], lyso: [0, 6.75, 0.75, 0.7], rel: [0, 1.7, 5.35, 1.6], nucleole: [0, -4.32, 0.1, 1.3], chloro: [1, 3.8, -16, 3.1], vac: [1, 13, -10.6, 5.6], paroi: [1, -11, 17.9, 1.5]};
    var SA = ["noyau", "nucleole", "rer", "rel", "golgi", "mito", "lyso", "memb"], SV = ["chloro", "vac", "paroi"];
    var st = {T: 0, m: 0, cell: 0, P: [-9, -9], z: 3, la: 0, key: null, goal: null, drag: 0, off: [0, 0], vu: {}, wake: 9, pris: 0};
    var typ = k.seg("Cellule", [["a", "Animale"], ["v", "Végétale"]], "a", function(v){ stop(); st.cell = v === "a" ? 0 : 1; va(st.cell ? "chloro" : "noyau", 1); });
    var sel = k.select("Envoyer la loupe sur", [["", "un organite…"]].concat(SA.concat(SV).map(function(q){ return [q, ORG[q].t + (SV.indexOf(q) >= 0 ? " (végétale)" : "")]; })), "", function(v){ stop(); if (v){ var e = ET[v]; if (e[0] !== st.cell){ st.cell = e[0]; typ.set(e[0] ? "v" : "a"); va(v, 1); } else va(v, 0); } });
    var zo = k.slider("Grossissement de la loupe", 1.5, 8, 0.1, 3, "×", function(v){ stop(); st.z = v; });
    var demo = D.demo(k, start), ro = k.readouts(["Dans la loupe", "Taille réelle", "Rôle"]), nt = D.note(k);
    function stop(){ if (demo.on){ st.cell = st.m > 0.5 ? 1 : 0; if (st.la < 0.99){ var e = ET[st.cell ? "chloro" : "noyau"]; st.P = [e[1], e[2]]; } st.vu = {}; } demo.stop(); st.la = 1; st.wake = 9; st.goal = null; }
    function va(q, saut){ var e = etape(q); if (saut){ st.P = [e[1], e[2]]; st.goal = null; } else st.goal = [e[1], e[2]]; if (G.R){ st.z = zed(e[3], st.cell); zo.set(st.z); } }
    function etape(q){ var e = ET[q]; if (q === "memb"){ var b = G.C ? bord(-0.05, 0.988) : [10.35, -0.6]; e = [0, b[0], b[1], e[3]]; } return e; }
    function zed(f, cel){ return Math.round(D.clamp(G.R / (G.Q[cel] * f), 1.5, 8) * 10) / 10; }
    function start(){ st.m = 0; st.cell = 0; typ.set("a"); sel.set(""); st.vu = {}; st.goal = null; drive(0); }
    /* ---- démo ---- */
    var PL = [["noyau", 1.5, 4.9], ["rer", 4.9, 8.1], ["golgi", 8.1, 11.3], ["mito", 11.3, 14.4], ["memb", 14.4, 17.3], ["chloro", 19.5, 22.4], ["vac", 22.4, 25.2], ["paroi", 25.2, 28.4]];
    function drive(t){ var i, p = null, q = null, u; for (i = 0; i < PL.length; i++) if (t >= PL[i][1]) { p = PL[i - 1]; q = PL[i]; }
      st.m = D.ease(D.u(t, 17.4, 18.9)); if ((st.m > 0.5 ? 1 : 0) !== st.cell){ st.cell = st.m > 0.5 ? 1 : 0; typ.set(st.cell ? "v" : "a"); }
      st.la = t < 17 ? D.u(t, 0.15, 0.6) : t < 18.9 ? 1 - D.u(t, 17.1, 17.5) : D.u(t, 19.3, 19.7); st.key = null; st.vu = {};
      var e0, e1; if (!q){ e0 = [0, -11.5, 6.8, 1.95]; e1 = ET.noyau; u = D.ease(D.u(t, 0.4, 1.5)); } else { e1 = etape(q[0]); e0 = !p || ET[p[0]][0] !== e1[0] ? (q[0] === "chloro" ? [1, -4, -8, 3.1] : e1) : etape(p[0]); if (q[0] === "chloro") u = D.ease(D.u(t, 19.3, 20)); else u = q[0] === "noyau" ? 1 : D.ease(D.u(t, q[1] - 0.05, q[1] + 0.75)); }
      if (!q && t < 1.5) st.P = [D.lerp(e0[1], e1[1], u), D.lerp(e0[2], e1[2], u)]; else st.P = [D.lerp(e0[1], e1[1], u), D.lerp(e0[2], e1[2], u)];
      if (q && (q[0] === "mito" || q[0] === "chloro") && u > 0){ var m = q[0] === "mito" ? mpos(A.m, 0, st.T) : cpos(2, st.T); st.P = [D.lerp(e0[1], m[0], u), D.lerp(e0[2], m[1], u)]; }
      if (G.R){ st.z = Math.exp(D.lerp(Math.log(zed(e0[3], e1[0])), Math.log(zed(e1[3], e1[0])), u)); zo.set(Math.round(st.z * 10) / 10); }
      for (i = 0; i < PL.length; i++) if (t >= PL[i][1] + 0.5 || i === 0 && t >= PL[0][1]) { st.key = PL[i][0]; st.vu[PL[i][0]] = 1; } if (t >= 17.3 && t < 20) st.key = null; if (t >= 17.3) SA.forEach(function(z){ st.vu[z] = 0; }); }
    function titre(t){ if (t < 1.5) return ["Qu'y a-t-il dans une cellule ?", ["une cellule animale en coupe : promenons une loupe", "une cellule animale en coupe"]]; if (t >= 17.3 && t < 20) return ["Et dans une feuille ?", ["même échelle : la cellule végétale est bien plus grande", "la cellule végétale est plus grande"]]; var o = ORG[st.key]; return [[[o.t + (st.key === "vac" ? " : " : " "), o.c], [o.s, o.c]], o.r]; }
    /* ---- ce qui se trouve sous la loupe ---- */
    function dans(x, y){ var i, z, C = st.cell ? B : A, T = st.T, d, M = C.m;
      function boite(q, m){ var dx = x - q[0], dy = y - q[1], co = Math.cos(q[4]), s = Math.sin(q[4]); return Math.abs(dx * co + dy * s) < q[2] / 2 + m && Math.abs(-dx * s + dy * co) < q[3] / 2 + m; }
      for (i = 0; i < M.length; i++) if (boite(mpos(M, i, T), 0.08)) return "mito";
      if (boite([C.gol[0], C.gol[1], 2, C.gol[2] + 0.3, 0], 0)) return "golgi";
      d = Math.hypot(x - C.n[0], y - C.n[1]); if (Math.hypot(x - C.n[0] + 0.62, y - C.n[1] - 0.5) < 0.85) return "nucleole"; if (d < C.n[2] + 0.2) return "noyau";
      for (i = 0; i < C.P.length; i += 2) if (Math.hypot(x - C.P[i][0], y - C.P[i][1]) < 0.42) return "rer";
      if (st.cell){ for (i = 0; i < B.c.length; i++){ z = cpos(i, T); if (boite([z[0], z[1], 5, 2.3, z[2]], 0.05)) return "chloro"; } var ex = Math.abs(x) - B.a, ey = Math.abs(y) - B.b, cx = Math.max(0, Math.abs(x) - B.a + 5), cy = Math.max(0, Math.abs(y) - B.b + 5), r = cx && cy ? Math.hypot(cx, cy) - 5 : Math.max(ex, ey); if (r > 1) return "ext"; if (r > 0.05) return "paroi"; if (r > -0.35) return "memb"; if (Math.abs(x) < 19.1 && Math.abs(y) < 13.7 && d > 5.35) return "vac"; return "cyto"; }
      for (i = 0; i < A.l.length; i++) if (Math.hypot(x - A.l[i][0], y - A.l[i][1]) < A.l[i][2] + 0.1) return "lyso";
      if (Math.abs(x - A.rel[0]) < 1.9 && Math.abs(y - A.rel[1]) < 0.95) return "rel"; for (i = 0; i < G.v.length; i++) if (Math.hypot(x - G.v[i][0], y - G.v[i][1]) < G.v[i][2] + 0.05) return "ves";
      var P = G.C, a = Math.atan2(y, x), n = Math.round((a < 0 ? a + TAU : a) / TAU * 150) % 150, best = -1e9; for (i = -6; i <= 6; i++){ z = P[(n + i + 150) % 150]; } z = P[n]; best = Math.hypot(x, y) - Math.hypot(z[0], z[1]); return best > 0.4 ? "ext" : best > -0.4 ? "memb" : "cyto"; }
    function cible(){ var f = G.R / (G.Q[st.cell] * st.z), q = dans(st.P[0], st.P[1]), i, j, z; if (q !== "cyto" && q !== "ext" && q !== "vac") return q; for (j = 1; j < 3; j++) for (i = 0; i < 8; i++){ z = dans(st.P[0] + f * 0.3 * j * Math.cos(i * TAU / 8), st.P[1] + f * 0.3 * j * Math.sin(i * TAU / 8)); if (z !== "cyto" && z !== "ext" && z !== "vac") return z; } return q; }
    /* ---- dessin des deux cellules (repère en µm) ---- */
    function vesicules(T){ var o = [], i, u; for (i = 0; i < 4; i++){ u = (T * 0.09 + i / 4) % 1; o.push([D.lerp(1.95, 4.1, u), -1.6 + 0.9 * ((i * 0.37) % 1) + 0.12 * Math.sin(u * 6 + i), 0.13]); } for (i = 0; i < 5; i++){ u = (T * 0.07 + i / 5) % 1; o.push([D.lerp(5.95, 10.2, u), D.lerp(-1.1, -2.2 + 3 * ((i * 0.618) % 1), u) + 0.1 * Math.sin(u * 7 + i), 0.24]); } return o; }
    function animale(ctx, cull){ var T = st.T, p = g.p, i; g.corps(ctx, G.C, A.a, A.b, cull); g.ribs(ctx, A.F, 0, cull); g.rel(ctx, A.rel[0], A.rel[1], A.rel[2], 0.05); g.rer(ctx, A.P, A.R, A.w, cull); g.noyau(ctx, A.n[0], A.n[1], A.n[2], {T: T});
      g.golgi(ctx, A.gol[0], A.gol[1], A.gol[2], 0); G.v.forEach(function(v){ g.ves(ctx, v[0], v[1], v[2]); }); A.l.forEach(function(l){ g.lyso(ctx, l[0], l[1], l[2]); }); for (i = 0; i < A.m.length; i++){ var z = mpos(A.m, i, T); if (!cull || Math.hypot(z[0] - cull.x, z[1] - cull.y) < cull.r + 1.4) g.mito.apply(null, [ctx].concat(z)); } }
    function vegetale(ctx, cull, voisines){ var T = st.T, p = g.p, i, e = B.e, a = B.a + e, b = B.b + e; ctx.save(); if (!g.dk && !cull){ ctx.shadowColor = p.omb; ctx.shadowBlur = 12; ctx.shadowOffsetY = 4; }
      if (voisines) [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function(n){ ctx.save(); ctx.shadowColor = "transparent"; ctx.globalAlpha *= 0.5; ctx.translate(n[0] * (2 * a + 0.35), n[1] * (2 * b + 0.35)); D.rr(ctx, -a, -b, 2 * a, 2 * b, 5.6); ctx.fillStyle = p.par[1]; ctx.fill(); D.rr(ctx, -B.a, -B.b, 2 * B.a, 2 * B.b, 5); ctx.fillStyle = g.dk ? "#24402f" : "#eef6e2"; ctx.fill(); ctx.restore(); });
      D.rr(ctx, -a, -b, 2 * a, 2 * b, 5.6); ctx.fillStyle = p.par[1]; ctx.fill(); ctx.restore(); D.rr(ctx, -a, -b, 2 * a, 2 * b, 5.6); ctx.strokeStyle = p.parM; ctx.lineWidth = g.lw(0.06, 1.3); ctx.stroke(); ctx.lineWidth = g.lw(0.035, 0.5); for (i = 1; i < 4; i++){ var z = e * i / 4; ctx.strokeStyle = i % 2 ? p.par[0] : p.par[2]; ctx.lineWidth = g.lw(0.09, 0.8); D.rr(ctx, -a + z, -b + z, 2 * (a - z), 2 * (b - z), 5.6 - z); ctx.stroke(); }
      g.pts(ctx, B.C, 1); ctx.fillStyle = g.dk ? D.lin(ctx, 0, -18, 0, 18, [[0, "#2f5440"], [1, "#1b3427"]]) : D.lin(ctx, 0, -18, 0, 18, [[0, "#f6fbec"], [1, "#dfeecb"]]); ctx.fill(); g.memb(ctx, B.C, cull);
      g.ribs(ctx, B.F, 0, cull); var h = -2.27 - g.rot; g.pts(ctx, B.V, 1); ctx.fillStyle = D.rad(ctx, 13 * Math.cos(h), 13 * Math.sin(h), 1, 34, [[0, p.vac[0]], [0.55, p.vac[1]], [1, p.vac[2]]]); ctx.fill(); ctx.strokeStyle = p.vacM; ctx.lineWidth = g.lw(0.12, 1.8); ctx.stroke();
      ctx.fillStyle = p.bri; for (i = 0; i < 16; i++){ var x = -13 + 27 * ((i * 0.618) % 1) + 0.8 * Math.sin(T * 0.4 + i), y = -10.5 + 21 * ((i * 0.377 + T * 0.004) % 1); if (Math.hypot(x - B.n[0], y - B.n[1]) < 6.5) continue; ctx.beginPath(); ctx.arc(x, y, Math.max(0, 0.16 + 0.1 * (i % 3)), 0, TAU); ctx.fill(); }
      g.rer(ctx, B.P, B.R, B.w, cull); g.noyau(ctx, B.n[0], B.n[1], B.n[2], {T: T}); g.golgi(ctx, B.gol[0], B.gol[1], B.gol[2], 0); for (i = 0; i < B.m.length; i++){ var m = mpos(B.m, i, T); g.mito.apply(null, [ctx].concat(m)); }
      for (i = 0; i < B.c.length; i++){ var q = cpos(i, T); if (!cull || Math.hypot(q[0] - cull.x, q[1] - cull.y) < cull.r + 2.8) g.chloro(ctx, q[0], q[1], 5, 2.3, q[2]); } }
    /* ---- légendes : [organite, ancre x, y (µm), décalage paysage, décalage portrait (px)] ---- */
    var HB = Y0 + 22, BB = Y0 + HC - 22, LEG = [[["noyau", ["noyau"], -3.7, -1.7, [0, 0], [0, 0]], ["rer", ["réticulum et ribosomes", "réticulum rugueux"], 0.3, -4.4, [0.27, HB, 1], [0.72, HB, 1]], ["golgi", ["appareil de Golgi"], 5.2, -2.5, [0.625, HB, 1], [0.44, BB, 1]], ["mito", ["mitochondrie"], 7.5, -4.6, [0.89, HB + 8, 1], [0.82, BB, 1]], ["memb", ["membrane"], 0, 0, [0.88, BB - 14, 1], [0.17, HB + 4, 1]], ["rel", ["réticulum lisse"], 1.7, 6.0, [0.58, BB, 1], [0.2, BB - 28, 1]], ["lyso", ["lysosome"], -5.0, 4.0, [0.32, BB, 1], null]],
      [["noyau", ["noyau"], -19, -7.2, [0, 0], [0, 0]], ["chloro", ["chloroplaste"], 3.8, -15.2, [0, 38], [-74, 26]], ["vac", ["grande vacuole"], 1, 1, [0, 0], [0, 0]], ["paroi", ["paroi"], -9.6, 18.4, [0, -56], [62, 0]], ["mito", ["mitochondrie"], 20.4, 15.4, [-60, -46], [66, -48]], ["golgi", ["appareil de Golgi", "Golgi"], -20.4, 4.2, [90, 20], [-28, 46]]]];
    function ech(px){ var L = [0.1, 0.2, 0.5, 1, 2, 5, 10, 20], i = 0; while (i < 7 && L[i + 1] * px <= 66) i++; return L[i]; }
    function render(){ var ctx = c.ctx, W = V.begin(), dk = D.dk(ctx), port = W < 470, on = demo.on, t = demo.t, cw = W - 20, i; g.rot = port ? Math.PI / 2 : 0; G.port = port; G.R = Math.round(D.clamp(W * 0.2, 70, 96)); G.Q = [port ? Math.min((cw - 12) / 20.1, (HC - 16) / 23.4) : Math.min((cw - 16) / 23.4, (HC - 24) / 20.1), port ? Math.min((cw - 14) / 38.6, (HC - 14) / 49.6) : Math.min((cw - 16) / 49.6, (HC - 16) / 38.6)];
      G.C = contour(st.T); if (!G.ok){ G.ok = 1; if (on) drive(t); else va("noyau", 1); }
      var q = Math.exp(D.lerp(Math.log(G.Q[0]), Math.log(G.Q[1]), st.m)), ox = W / 2, oy = Y0 + HC / 2; G.q = q; G.ox = ox; G.oy = oy; G.v = vesicules(st.T); if (!on) st.key = cible();
      var o = ORG[st.key], h = on ? titre(t) : [[[o.t + (st.key === "vac" ? " : " : " "), o.c], [o.s, o.c]], o.r]; D.head(ctx, W, h[0], h[1]);
      D.card(ctx, 10, Y0, cw, HC); ctx.save(); D.rr(ctx, 11, Y0 + 1, cw - 2, HC - 2, 12); ctx.clip();
      function scene(z, cull){ var ca = on ? (t < 18 ? 1 : 1 - D.u(t, 19.1, 19.5)) : 1 - D.u(st.m, 0.8, 1), cb = D.u(st.m, 0.12, 0.45); D.raw(ctx, function(){ g.set(ctx, q * z); ctx.save(); ctx.translate(ox, oy); ctx.rotate(g.rot); ctx.scale(q, q); if (cb > 0){ ctx.save(); ctx.globalAlpha *= cb; vegetale(ctx, cull, !cull); ctx.restore(); } if (ca > 0){ ctx.save(); ctx.globalAlpha *= ca; animale(ctx, cull); ctx.restore(); } ctx.restore(); }); }
      scene(1, null); var L0 = ecran(st.P), L = dansCarte(L0);
      /* légendes déjà découvertes */
      LEG[st.m > 0.5 ? 1 : 0].forEach(function(l){ if (on && !st.vu[l[0]]) return; if (st.m > 0.02 && st.m < 0.98) return; var z = l[port ? 5 : 4]; if (!z) return; var a = l[0] === "memb" ? bord(port ? 2.6 : 0.66) : [l[2], l[3]], tx = D.pick(ctx, l[1], 14, 800, port ? 135 : 220), w = D.tw(ctx, tx, 14, 800) / 2 + 4; a = ecran(a); var x = D.clamp(z[2] ? z[0] * W : a.x + z[0], 18 + w, W - 18 - w), y = z[2] ? z[1] : a.y + z[1], dx = x - a.x, dy = y - a.y; if (st.la > 0.3){ var nx = D.clamp(L.x, x - w, x + w), ny = D.clamp(L.y, y - 9, y + 9); if (Math.hypot(nx - L.x, ny - L.y) < G.R + 7) return; var hx = L.x + Math.cos(G.an || 0) * (G.R + 34), hy = L.y + Math.sin(G.an || 0) * (G.R + 34); if (Math.abs(hx - x) < w + 26 && Math.abs(hy - y) < 34) return; }
        if (Math.hypot(dx, dy) > 14){ var yl = y + (Math.abs(dy) > 12 ? D.clamp(a.y - y, -9, 9) : 0), xl = Math.abs(dy) > 12 ? x : x + D.clamp(a.x - x, -w, w); D.line(ctx, [[xl, yl], [a.x, a.y]], dk ? "rgba(16,28,48,.8)" : "rgba(255,255,255,.8)", 3.4); D.line(ctx, [[xl, yl], [a.x, a.y]], D.INK, 1.3); D.disc(ctx, a.x, a.y, 2.6, D.INK); } D.T(ctx, tx, x, y, {s: 14, w: 800, c: dk && l[0] === "noyau" ? D.INK : ORG[l[0]].c, halo: dk ? "rgba(16,28,48,.9)" : true, hw: 5}); });
      /* échelle */
      var e = ech(q), xe = 24, ye = Y0 + HC - 18, le = D.fx(e, e < 1 ? 1 : 0) + " µm"; D.raw(ctx, function(){ D.rr(ctx, xe - 8, ye - 21, Math.max(e * q, D.tw(ctx, le, 13, 800)) + 16, 32, 8); ctx.fillStyle = dk ? "rgba(16,28,48,.82)" : "rgba(255,255,255,.86)"; ctx.fill(); }); D.line(ctx, [[xe, ye + 4], [xe + e * q, ye + 4]], D.INK, 3); D.T(ctx, le, xe, ye - 9, {s: 13, w: 800, a: "left"});
      /* loupe */
      if (st.la > 0.01){ var R = G.R, f = R / (q * st.z), an = angle(L, W); G.an = an; ctx.save(); ctx.globalAlpha = st.la; ctx.save(); ctx.beginPath(); ctx.arc(L.x, L.y, Math.max(0, R), 0, TAU); ctx.fillStyle = dk ? "#16243a" : "#ffffff"; ctx.fill(); ctx.clip(); ctx.translate(L.x, L.y); ctx.scale(st.z, st.z); ctx.translate(-L0.x, -L0.y); var cull = function(x, y){ return Math.hypot(x - st.P[0], y - st.P[1]) < f + 0.25; }; cull.x = st.P[0]; cull.y = st.P[1]; cull.r = f; scene(st.z, cull); ctx.restore();
        D.raw(ctx, function(){ ctx.fillStyle = D.rad(ctx, L.x, L.y, R * 0.7, R, [[0, "rgba(20,35,60,0)"], [1, dk ? "rgba(5,10,20,.4)" : "rgba(20,35,60,.16)"]]); ctx.beginPath(); ctx.arc(L.x, L.y, Math.max(0, R), 0, TAU); ctx.fill(); g.loupe(ctx, L.x, L.y, R, an, port ? 34 : 46); });
        var e2 = ech(q * st.z), w2 = e2 * q * st.z, l2 = e2 < 0.15 ? "100 nm" : D.fx(e2, e2 < 1 ? 1 : 0) + " µm", b2 = Math.max(w2, D.tw(ctx, l2, 12.4, 800)) + 14, y2 = L.y + R * 0.66; D.raw(ctx, function(){ D.rr(ctx, L.x - b2 / 2, y2 - 15, b2, 27, 7); ctx.fillStyle = dk ? "rgba(16,28,48,.88)" : "rgba(255,255,255,.9)"; ctx.fill(); }); D.line(ctx, [[L.x - w2 / 2, y2 + 7], [L.x + w2 / 2, y2 + 7]], D.INK, 2.6); D.T(ctx, l2, L.x, y2 - 4.5, {s: 12.4, w: 800});
        if (!on && !st.pris) D.appel(ctx, L.x, L.y, R + 6, D.ORANGE, st.T); var gx = "× " + D.nz(st.z, 1), ag = an + Math.PI + 0.35, gy = Math.max(Y0 + 18, L.y + Math.sin(ag) * (R + 4)), gw = D.tagW(ctx, gx, 13) / 2; D.tag(ctx, gx, D.clamp(L.x + Math.cos(ag) * (R + 4), 16 + gw, W - 16 - gw), gy, {s: 13, c: D.INK}); ctx.restore(); }
      ctx.restore(); V.end();
      var cache = on && !st.key; ro.set(0, cache ? "?" : st.key === "rer" ? "Réticulum rugueux" : o.t); ro.set(1, cache ? "?" : st.key === "rer" ? "ribosome ≈ 25 nm" : o.s || "—"); ro.set(2, cache ? "?" : o.ro);
      nt((cache ? "" : o.f + " ") + "Cellules dessinées à l'échelle (barre en bas à gauche) ; ribosomes, membranes, tubes et paroi sont épaissis pour rester visibles." + (st.cell && !cache ? " Seule la cellule végétale a une paroi, des chloroplastes et une grande vacuole." : "")); }
    function ecran(p){ return G.port ? {x: G.ox - p[1] * G.q, y: G.oy + p[0] * G.q} : {x: G.ox + p[0] * G.q, y: G.oy + p[1] * G.q}; }
    function mic(p){ return G.port ? [(p.y - G.oy) / G.q, -(p.x - G.ox) / G.q] : [(p.x - G.ox) / G.q, (p.y - G.oy) / G.q]; }
    function borne(p){ return {x: D.clamp(p.x, 16, G.ox * 2 - 16), y: D.clamp(p.y, Y0 + 6, Y0 + HC - 6)}; }
    function dansCarte(p){ var m = G.R + 9; return {x: D.clamp(p.x, 10 + m, G.ox * 2 - 10 - m), y: D.clamp(p.y, Y0 + m, Y0 + HC - m)}; }
    function angle(L, W){ var sx = D.clamp((W * 0.5 + 24 - L.x) / 50, -1, 1), sy = L.y > Y0 + HC - G.R - 60 ? -0.9 : 0.9; if (Math.abs(sx) < 0.35) sx = sx < 0 ? -0.35 : 0.35; return Math.atan2(sy, sx); }
    /* ---- gestes ---- */
    c.pointer(function(type, z){ var p = V.pt(z), L; if (!G.R) return; L = dansCarte(ecran(st.P)); var d = Math.hypot(p.x - L.x, p.y - L.y), hs = d < G.R + 8 && st.la > 0.5; if (type === "move"){ c.cv.style.cursor = hs ? "grab" : p.y > Y0 && p.y < Y0 + HC ? "crosshair" : "default"; return; }
      if (type === "down" && p.y > Y0 && p.y < Y0 + HC){ stop(); st.pris = 1; sel.set(""); L = ecran(st.P); st.drag = 1; if (hs){ st.off = [L.x - p.x, L.y - p.y]; c.cv.style.cursor = "grabbing"; } else { st.off = [0, 0]; st.goal = mic(borne(p)); } }
      if (type === "drag" && st.drag){ st.goal = null; st.P = mic(borne({x: p.x + st.off[0], y: p.y + st.off[1]})); st.wake = 9; } if (type === "up") st.drag = 0; if (type !== "move") k.redraw(); });
    start(); k.draw(function(){ st.wake = 9; render(); });
    k.loop(function(){ var dt = tick(); st.T += dt; if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); } else { var u = st.cell - st.m; if (Math.abs(u) > 0.001) st.m = D.clamp(st.m + (u > 0 ? 1 : -1) * dt * 0.9, 0, 1); if (st.goal){ var e = Math.min(1, dt * 6); st.P = [D.lerp(st.P[0], st.goal[0], e), D.lerp(st.P[1], st.goal[1], e)]; if (Math.hypot(st.P[0] - st.goal[0], st.P[1] - st.goal[1]) < 0.02) st.goal = null; } } render(); }).play();
  }
});
})();
/* </v8 b4-c02-visite> */

/* <v8 b4-c02-secretion> */
(function(){
var D = SFA.LX8;
/* refonte vague 8 (31/12/2026) : une cellule du pancréas en coupe ; on suit une protéine du ribosome jusqu'à l'exocytose, puis la vague des 48 protéines marquées ; courbes tracées en même temps. Utilise D.CEL (défini avec b4-c02-visite, même fichier) */
SFA.sim({
  id: "b4-c02-secretion", ch: "c02", tag: "Marquage",
  titre: "Le trajet d'une protéine exportée (marquage radioactif)",
  resume: "Suis une protéine dans une cellule du pancréas : ribosome, réticulum, appareil de Golgi, vésicule, puis dehors. Et bloque une étape.",
  but: "On a marqué 48 protéines au même moment. Fais glisser le curseur sur le graphique pour avancer ou reculer dans le temps : où sont-elles ? Change la température, ou clique « bloquer » entre le réticulum et l'appareil de Golgi.",
  aRetenir: "Une protéine exportée suit toujours : ribosome du réticulum rugueux → Golgi → vésicules de sécrétion → membrane → extérieur (exocytose). Le marquage se déplace d'un compartiment au suivant : c'est ce que montre l'expérience de marquage suivi dans le temps (pulse-chase).",
  piege: "Ce modèle est volontairement simplifié (chaque étape a un taux constant) : les temps réels dépendent des cellules. Retiens l'ORDRE des compartiments, pas les valeurs exactes.",
  build: function(k, S){
    var g = D.CEL, H = 600, c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TAU = 6.28319, G = {}, TF = 28.5, Y0 = 90, HS = 310, YG = 408, HG = 182;
    var K1 = 0.07, K2 = 0.05, K3 = 0.03, NP = 48, NG = 16, FO = 28, CO = ["#147083", "#6236c4", "#a85a00", "#0f7a5c"], NOM = ["réticulum", "Golgi", "vésicules", "extérieur"], PRO = "#e8622c";
    /* parts du marquage dans les quatre compartiments, t en min à 37 °C (solution exacte) */
    function parts(t){ var a = Math.exp(-K1 * t), b = Math.exp(-K2 * t), d = Math.exp(-K3 * t), R = a, Go = K1 / (K2 - K1) * (a - b), Ve = K1 * K2 * (a / ((K2 - K1) * (K3 - K1)) + b / ((K1 - K2) * (K3 - K2)) + d / ((K1 - K3) * (K2 - K3))); return [R, Go, Ve, Math.max(0, 1 - R - Go - Ve)]; }
    /* instant où la part p des protéines a quitté le compartiment n (0, 1, 2) */
    function quand(p, n){ var a = 0, b = 900, i; for (i = 0; i < 50; i++){ var m = (a + b) / 2, q = parts(m), r = q[0] + (n > 0 ? q[1] : 0) + (n > 1 ? q[2] : 0); if (1 - r < p) a = m; else b = m; } return (a + b) / 2; }
    var r0 = g.rng(12), PR = [], GR = [], i0; for (i0 = 0; i0 < NP; i0++){ var p0 = (i0 + 0.5) / NP; PR.push({T1: quand(p0, 0), T2: quand(p0, 1), T3: quand(p0, 2), s: (i0 * 0.618) % 1, x: r0() * 2 - 1, y: r0() * 2 - 1, a: r0(), b: r0(), c: r0()}); }
    for (i0 = 0; i0 < NG; i0++){ var m0 = PR[3 * i0 + 1]; GR.push({T2: m0.T2, T3: m0.T3, y: ((i0 * 0.618 + 0.2) % 1) * 2 - 1, col: Math.floor(i0 / 4) % 2, row: [1, 3, 0, 2][i0 % 4]}); } var F = PR[FO], TS = [F.T1, GR[Math.floor(FO / 3)].T2, GR[Math.floor(FO / 3)].T3];
    var st = {T: 0, z: 1, ch: 1, co: 1, pal: 1, drag: 0, jeu: 0, pris: 0};
    var tm = k.slider("Temps après le marquage", 0, 180, 1, 0, "min", function(){ stop(); st.jeu = 0; st.pris = 1; });
    var Te = k.slider("Température du milieu", 4, 37, 1, 37, "°C", function(){ stop(); });
    var bl = k.toggle("Bloquer le passage réticulum → Golgi", false, function(){ stop(); }), zo = k.toggle("Zoom sur la protéine suivie", false, function(){ stop(); });
    k.button("Laisser passer le temps", function(){ stop(); if (st.t >= 179.5) st.t = 0; st.jeu = 1; }, true);
    var demo = D.demo(k, start), ro = k.readouts(["Réticulum", "Golgi", "Vésicules", "Extérieur"]), nt = D.note(k);
    st.t = 0;
    function stop(){ if (demo.on){ st.jeu = 0; st.t = Math.round(st.t); } demo.stop(); st.ch = 1; st.co = 1; st.pal = 1; st.exo = 0; st.t = st.jeu ? st.t : tm.value; }
    function start(){ Te.set(37); bl.set(false); zo.set(false); st.jeu = 0; drive(0); }
    function f(){ return Math.pow(2, (Te.value - 37) / 10); }
    /* ---- démo ---- */
    function drive(t){ var b = t >= 21; if (bl.value !== b) bl.set(b);
      st.z = t < 5 ? 1 + 2.6 * D.ease(D.u(t, 0.7, 1.7)) * (1 - D.ease(D.u(t, 3.7, 4.8))) : 1 + 1.5 * D.ease(D.u(t, 10.2, 11)) * (1 - D.ease(D.u(t, 13.2, 14))); st.ch = D.u(t, 1.3, 3.5); st.exo = t > 9 && t < 14.1; st.pal = t < 21 ? D.ease(D.u(t, 13.9, 14.6)) : 1; st.co = t < 4.2 ? 0 : 1;
      st.t = t < 21 ? cles(t, [[4.3, 0], [6.3, TS[0]], [8.7, TS[1]], [11.1, TS[2]], [14, TS[2] + 6], [18, 180]]) : cles(t, [[22, 0], [24.4, 180]]); tm.set(Math.round(st.t)); }
    function cles(t, L){ if (t <= L[0][0]) return L[0][1]; for (var i = 1; i < L.length; i++) if (t < L[i][0]) return D.lerp(L[i - 1][1], L[i][1], (t - L[i - 1][0]) / (L[i][0] - L[i - 1][0])); return L[L.length - 1][1]; }
    var d1 = Math.round(TS[0]), d2 = Math.round(TS[1]), d3 = Math.round(TS[2]), fin = Math.round(100 * parts(180)[3]);
    function titre(t){ return D.titre(t, [[0, "Comment sort une protéine ?", ["une cellule du pancréas fabrique une enzyme à exporter", "une enzyme fabriquée par le pancréas"]],
        [1.5, [["Un ribosome l'assemble", CO[0]]], ["elle entre dans le réticulum à mesure qu'elle s'allonge", "elle entre dans le réticulum"]],
        [4.1, [["Réticulum : pendant " + d1 + " min", CO[0]]], ["elle s'y replie, puis une vésicule l'emporte", "elle s'y replie, une vésicule l'emporte"]],
        [6.4, [["Golgi : jusqu'à " + d2 + " min", CO[1]]], ["elle y est modifiée, triée et emballée", "modifiée, triée et emballée"]],
        [8.8, [["Vésicule : jusqu'à " + d3 + " min", CO[2]]], ["elle attend près de la membrane", "elle attend près de la membrane"]],
        [11.1, [["Dehors après " + d3 + " min", CO[3]]], ["la vésicule fusionne avec la membrane : exocytose", "elle fusionne avec la membrane : exocytose"]],
        [14, "Et les 47 autres ?", ["marquées en même temps, elles suivent la même route", "elles suivent la même route"]],
        [17.8, [["À 3 h : " + fin + " % dehors", CO[3]]], ["toujours le même ordre : réticulum, Golgi, vésicules", "réticulum, Golgi, vésicules : même ordre"]],
        [21, "Et si le passage est bloqué ?", ["plus aucune vésicule ne part du réticulum", "aucune vésicule ne quitte le réticulum"]],
        [24.3, [["Rien ne sort : 0 % dehors", D.RED]], ["toutes les protéines restent dans le réticulum", "tout reste dans le réticulum"]]]); }
    /* ---- plan de la cellule, en µm, selon la largeur ---- */
    function plan(W){ if (G.W === W) return G.L; var mob = W < 470, q = W / (mob ? 21 : 24), L = {q: q, w: (W - 20) / q, h: (HS - 62) / 2 / q, mob: mob}; L.xm = L.w - (mob ? 4.1 : 4.7); L.n = mob ? [3.05, 0.1, 2.15] : [3.35, 0.1, 2.3]; var dr = mob ? 0.86 : 0.9, R0 = L.n[2] + 0.85;
      L.wt = mob ? 0.46 : 0.5; L.P = g.rerP(L.n[0], L.n[1], R0, dr, 4, -1.22, 1.22, L.h * 0.93 - 0.75); L.R = g.rang(L.P, L.wt / 2 + 0.05, 0.27); L.R.dense = 1; var xr = L.n[0] + R0 + 3 * dr + 0.3; L.s = mob ? 4.4 : 4.7; L.p = L.s * 0.115; L.xg = D.lerp(xr, L.xm, mob ? 0.33 : 0.36); L.rv = mob ? 0.62 : 0.68; L.xr = xr;
      L.C = function(om){ var P = [], A = L.h, B = L.h * 0.86, x0 = 0.55, i; function cn(x, y, r, a0){ for (var j = 0; j <= 9; j++){ var a = a0 + j / 9 * Math.PI / 2; P.push([x + r * Math.cos(a), y + r * Math.sin(a)]); } }
        cn(x0 + 2.6, -A + 2.6, 2.6, Math.PI); cn(L.xm - 1.1, -B + 1.1, 1.1, -Math.PI / 2); om.slice().sort(function(a, b){ return a.y - b.y; }).forEach(function(o){ var p = o.p, h = p > L.rv ? Math.sqrt(Math.max(0, L.rv * L.rv - (p - L.rv) * (p - L.rv))) : L.rv, r = (h * h + p * p) / (2 * p), cx = L.xm - p + r, a = Math.atan2(-h, p - r), b = -TAU - a; for (var j = 0; j <= 18; j++){ var z = D.lerp(a, b, j / 18); P.push([cx + r * Math.cos(z), o.y + r * Math.sin(z)]); } }); cn(L.xm - 1.1, B - 1.1, 1.1, 0); cn(x0 + 2.6, A - 2.6, 2.6, Math.PI / 2); return P; };
      G.W = W; G.L = L; return L; }
    function sur(P, z){ z = D.clamp(z, 0, P.length - 1.001); var i = Math.floor(z), u = z - i; return [D.lerp(P[i][0], P[i + 1][0], u), D.lerp(P[i][1], P[i + 1][1], u)]; }
    function hero(L){ var a = sur(L.P, 156 + 33), b = sur(L.P, 156 + 33.5), l = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = -(b[1] - a[1]) / l, ny = (b[0] - a[0]) / l, s = (a[0] - L.n[0]) * nx + (a[1] - L.n[1]) * ny > 0 ? 1 : -1; return {x: a[0], y: a[1], nx: nx * s, ny: ny * s}; }
    /* où est chaque protéine à l'instant t (en min) ; renvoie [x, y, compartiment, enveloppe] */
    function lieux(L, t, b, fz){ var o = {p: [], v: [], om: [], tr: []}, u = t * fz, i, T = st.T;
      GR.forEach(function(q, n){ var X, Y, vie = q.T3 - q.T2, a = Math.min(5, vie * 0.3), sx = L.xm - L.rv - 0.45 - q.col * (L.rv * 2 + (L.mob ? 0.1 : 0.32)), sy = (q.row - 1.5) * L.h * 0.4 + (q.col ? L.h * 0.13 : -L.h * 0.07), gx = L.xg + 2.6 * L.p + L.s * 0.09, gy = q.y * L.s * 0.28, dy = q.y * L.h * 0.62; q.on = 0; if (b || u < q.T2) return;
        if (u < q.T2 + a){ var e = D.ease((u - q.T2) / a); X = D.lerp(gx, sx, e); Y = D.lerp(gy, sy, e); q.on = 1; q.r = L.rv * D.clamp(0.4 + (u - q.T2) / a * 1.6, 0, 1); } else if (u < q.T3 - 4){ X = sx; Y = sy; q.on = 1; q.r = L.rv; } else if (u < q.T3){ e = D.ease((u - q.T3 + 4) / 4); X = D.lerp(sx, L.xm - L.rv, e); Y = D.lerp(sy, dy, e); q.on = 1; q.r = L.rv; } else { q.on = 2; q.e = (u - q.T3) / 5; X = L.xm - L.rv; Y = dy; if (q.e < 1) o.om.push({y: dy, p: Math.max(0.03, 2 * L.rv * (1 - D.ease(q.e)))}); }
        if (q.on === 1){ var w = u < q.T3 - 4 ? 1 : D.clamp((q.T3 - u) / 4, 0, 1); X += 0.07 * w * Math.sin(T * 1.3 + n); Y += 0.07 * w * Math.cos(T * 1.1 + n * 2); o.v.push([X, Y, q.r]); } q.X = X; q.Y = Y; q.dy = dy; });
      for (i = 0; i < NP; i++){ var z = PR[i], q = GR[Math.floor(i / 3)], x, y, C = 0, env = 0, dx = b ? 1e9 : Math.min(3.5, z.T1 * 0.6), s0 = i === FO ? 156 + 33 : 4 + z.s * 192, s1 = 156 + 23 + z.x * 11, th = b ? 60 : z.T1 - dx, w = b ? D.lerp(s0, s1, 0.3 * (1 - Math.exp(-u / 60))) : D.lerp(s0, s1, D.ease(u / th));
        var S = sur(L.P, w + 0.5 * Math.sin(T * 0.8 + i)), a3 = i % 3 / 3 * TAU + T * 0.5 + i, gv = z.y * 0.78, hx = L.s * 0.46, dep = sur(L.P, s1), ge = [L.xg - 2 * L.p + L.s * 0.17 * gv * gv, gv * hx];
        if (b || u < th){ x = S[0]; y = S[1] + 0.05 * Math.sin(T * 1.7 + i * 2); } else if (u < z.T1){ var e1 = (u - th) / dx; x = D.lerp(dep[0], ge[0] - 0.35, D.ease(e1)); y = D.lerp(dep[1], ge[1], D.ease(e1)); env = Math.min(1, e1 * 6) * Math.min(1, (1 - e1) * 5); }
        else if (q.on === 0 || u < q.T2){ C = 1; var pg = D.clamp((u - z.T1) / Math.max(0.5, q.T2 - z.T1), 0, 0.999) * 5, j = Math.floor(pg), jj = Math.min(4, j + D.ease((pg - j - 0.6) / 0.4)); y = ge[1] + 0.05 * Math.sin(T * 1.4 + i); x = L.xg + (jj - 2) * L.p + L.s * 0.17 * gv * gv; if (u > q.T2 - 2){ var e2 = D.ease((u - q.T2 + 2) / 2); y = D.lerp(y, q.y * L.s * 0.28, e2); x = D.lerp(x, L.xg + 2.6 * L.p + L.s * 0.09, e2); } }
        else if (q.on === 1){ C = 2; x = q.X + q.r * 0.46 * Math.cos(a3); y = q.Y + q.r * 0.46 * Math.sin(a3); }
        else { C = 3; var ea = D.ease(D.clamp((u - q.T3) / 4, 0, 1)), e3 = D.ease(D.clamp((u - q.T3 - 2.5) / 12, 0, 1)), ox1 = D.lerp(q.X + L.rv * 0.4 * Math.cos(a3), L.xm + 0.7 + 0.3 * Math.cos(a3), ea), oy1 = q.dy + L.rv * 0.4 * Math.sin(a3), tx = L.xm + 0.75 + z.b * (L.w - L.xm - 1.5), ty = z.c * 2 * L.h * 0.9 - L.h * 0.9; x = D.lerp(ox1, tx, e3) + 0.12 * ea * Math.sin(T * 0.6 + i); y = D.lerp(oy1, ty, e3) + 0.12 * ea * Math.cos(T * 0.5 + i * 1.7); }
        o.p.push([x, y, C, env]); } return o; }
    function prot(ctx, x, y, r, al, suivi, pl){ var p = g.dk ? ["#ffd9b8", "#ff9a5c", "#d9581f"] : ["#ffd2ae", PRO, "#a83408"], bo = g.dk ? "#5a1f06" : "#8c2b06"; if (pl != null && pl < 1){ var pa = g.dk ? ["#8f7263", "#745243", "#573a2c"] : ["#fdeee4", "#f4cbb3", "#e2a98b"]; p = p.map(function(v, i){ return D.mix(pa[i], v, pl); }); bo = D.mix(g.dk ? "#3e281d" : "#cf9474", bo, pl); } ctx.save(); ctx.globalAlpha *= al; if (suivi){ ctx.fillStyle = D.rad(ctx, x, y, r * 0.6, r * 2.6, [[0, "rgba(255,150,40,.55)"], [1, "rgba(255,150,40,0)"]]); ctx.beginPath(); ctx.arc(x, y, Math.max(0, r * 2.6), 0, TAU); ctx.fill(); } [[0, 0, 1], [0.62, 0.34, 0.68], [-0.5, 0.52, 0.66]].forEach(function(z, i){ if (i && !suivi && r * g.q < 5) return; g.boule(ctx, x + z[0] * r, y + z[1] * r, r * z[2], p, bo, g.lw(0.02, 0.7)); }); ctx.restore(); }
    function render(){ var ctx = c.ctx, W = V.begin(), dk = D.dk(ctx), on = demo.on, t = demo.t, L = plan(W), b = bl.value, fz = f(), i, u = b ? 0 : st.t * fz, P = b ? [1, 0, 0, 0] : parts(u), im = P.indexOf(Math.max.apply(null, P)), pc = P.map(function(v){ return D.fx(100 * v, 0) + " %"; });
      /* ---- bandeau ---- */
      if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2]); } else if (b) D.head(ctx, W, [["Rien ne sort : 0 % dehors", D.RED]], ["passage bloqué : tout reste dans le réticulum", "tout reste dans le réticulum"]);
      else D.head(ctx, W, [["À " + D.fx(st.t, 0) + " min : ", D.INK], [["surtout réticulum", "surtout Golgi", "surtout vésicules", "surtout dehors"][im], CO[im]]], (Te.value < 37 ? ["au froid (" + D.fx(Te.value, 0) + " °C), tout est ralenti : " + pc[im] + " du marquage s'y trouve", "ralenti à " + D.fx(Te.value, 0) + " °C : " + pc[im] + " s'y trouve"] : [["le réticulum contient ", "l'appareil de Golgi contient ", "les vésicules contiennent ", "à l'extérieur, on trouve "][im] + pc[im] + " du marquage", pc[im] + " du marquage s'y trouve"]));
      /* ---- la cellule ---- */
      D.card(ctx, 10, Y0, W - 20, HS); var q = L.q, z = st.z, E = lieux(L, st.t, b, fz), fo = E.p[FO], he = hero(L), oy = Y0 + 57 + (HS - 62) / 2, e = D.clamp((z - 1) / 1.5, 0, 1), cible = st.ch < 1 ? [he.x + he.nx * 0.1, he.y + he.ny * 0.1] : st.exo ? [L.xm - 0.4, GR[Math.floor(FO / 3)].dy] : [fo[0], fo[1]], C0 = [L.w / 2, 0], C = [D.lerp(C0[0], cible[0], D.ease(e)), D.lerp(C0[1], cible[1], D.ease(e))], Oy = D.lerp(oy, Y0 + HS / 2, D.ease(e));
      ctx.save(); D.rr(ctx, 11, Y0 + 1, W - 22, HS - 2, 12); ctx.clip(); D.raw(ctx, function(){ g.rot = 0; var p = g.set(ctx, q * z); ctx.save(); ctx.translate(W / 2, Oy); ctx.scale(q * z, q * z); ctx.translate(-C[0], -C[1]);
        /* canal, où sortent les enzymes */
        ctx.fillStyle = D.lin(ctx, L.xm - 1, 0, L.w, 0, dk ? [[0, "#1f3f60"], [1, "#1a3049"]] : [[0, "#d3e9f7"], [1, "#eef7fc"]]); D.rr(ctx, L.xm - 2.2, -L.h, L.w - L.xm + 3.2, 2 * L.h, 1.4); ctx.fill();
        var CP = L.C(E.om); ctx.save(); if (!dk){ ctx.shadowColor = p.omb; ctx.shadowBlur = 12; ctx.shadowOffsetY = 4; } g.pts(ctx, CP, 1); ctx.fillStyle = D.rad(ctx, L.xm * 0.42, -L.h * 0.4, 1, L.xm * 0.72, [[0, p.cyt[0]], [0.55, p.cyt[1]], [1, p.cyt[2]]]); ctx.fill(); ctx.restore(); g.memb(ctx, CP);
        g.noyau(ctx, L.n[0], L.n[1], L.n[2], {T: st.T, np: 18}); g.tube(ctx, L.P, L.wt, p.rer[0], p.rer[1]); g.ribs(ctx, L.R, 0.075);
        [[L.xg + 0.2, -L.h * 0.76, 2.1, 0.8, -0.1], [2.3, L.h * 0.78, 2, 0.76, 0.5], [2.2, -L.h * 0.76, 2, 0.76, -0.45]].forEach(function(m, j){ g.mito(ctx, m[0] + 0.1 * Math.sin(st.T * 0.7 + j), m[1], m[2], m[3], m[4] + 0.05 * Math.sin(st.T + j)); });
        g.golgi(ctx, L.xg, 0, L.s, 0);
        E.v.forEach(function(v){ g.boule(ctx, v[0], v[1], v[2], dk ? ["#8a6a3a", "#5d4420", "#3d2b10"] : ["#fffaf0", "#fbe6bd", "#eec981"], dk ? "#ffc877" : "#a86b12", g.lw(0.06, 1.5)); });
        if (b){ var xb = (L.xr + L.xg - 2 * L.p - L.s * 0.05) / 2; ctx.strokeStyle = dk ? "#ff8a80" : "#c8372d"; ctx.lineWidth = g.lw(0.12, 2.6); ctx.setLineDash([0.42, 0.26]); ctx.beginPath(); ctx.moveTo(xb, -L.h * 0.62); ctx.quadraticCurveTo(xb + 0.55, 0, xb, L.h * 0.62); ctx.stroke(); ctx.setLineDash([]); }
        /* protéines marquées */
        var rp = L.mob ? 0.17 : 0.155; E.p.forEach(function(v, j){ if (j === FO) return; if (v[3] > 0) { ctx.save(); ctx.globalAlpha *= v[3]; g.boule(ctx, v[0], v[1], 0.32, g.p.ves, g.p.ves[2], g.lw(0.04, 1.1)); ctx.restore(); } prot(ctx, v[0], v[1], rp, 1, 0, st.pal); });
        /* le ribosome qui assemble la protéine suivie */
        if (st.ch < 1 || on && t < 4.6){ var nb = 15, m = st.ch * nb, fold = D.ease(D.u(st.ch, 0.86, 1)), rb = 0.2, rx = he.x + he.nx * (L.wt / 2 + rb * 0.75), ry = he.y + he.ny * (L.wt / 2 + rb * 0.75), al = on ? 1 - D.u(t, 4.2, 4.6) : 1; ctx.save(); ctx.globalAlpha *= al;
          for (i = 0; i < 7; i++){ var ph = (st.T * 0.55 + i / 7) % 1, an = Math.atan2(he.ny, he.nx) + (i % 3 - 1) * 0.55, dd = 1.5 * (1 - ph) + 0.12; if (st.ch < 0.9) g.boule(ctx, rx + Math.cos(an) * dd, ry + Math.sin(an) * dd, 0.055, dk ? ["#ffd9b8", "#ff9a5c", "#d9581f"] : ["#ffd2ae", PRO, "#a83408"]); }
          g.boule(ctx, rx + he.nx * rb * 0.95, ry + he.ny * rb * 0.95, rb * 0.72, dk ? ["#f4f7fd", "#c3cfe6", "#8d9dbd"] : ["#7f8fae", "#46567a", "#28344f"], dk ? "#e8eefc" : "#1d2740"); g.boule(ctx, rx, ry, rb, dk ? ["#f4f7fd", "#c3cfe6", "#8d9dbd"] : ["#7f8fae", "#46567a", "#28344f"], dk ? "#e8eefc" : "#1d2740");
          if (fold < 1){ var tx2 = -he.ny, ty2 = he.nx, B = [], fx = fo[0], fy = fo[1]; for (i = 0; i < m; i++){ var s = (m - i) * 0.085, ix = -he.nx, iy = -he.ny, sa = L.wt / 2 + 0.05, bx, by; if (s < sa){ bx = rx + ix * s; by = ry + iy * s; } else { var l2 = s - sa; bx = rx + ix * (sa + 0.1 * Math.sin(l2 * 7) + 0.05) + tx2 * l2 * 0.85; by = ry + iy * (sa + 0.1 * Math.sin(l2 * 7) + 0.05) + ty2 * l2 * 0.85; } B.push([D.lerp(bx, fx + 0.1 * Math.cos(i * 2.4), fold), D.lerp(by, fy + 0.1 * Math.sin(i * 2.4), fold)]); } if (B.length){ g.pts(ctx, B); ctx.strokeStyle = dk ? "#ffb98a" : "#b8481a"; ctx.lineWidth = 0.035; ctx.stroke(); B.forEach(function(v){ g.boule(ctx, v[0], v[1], 0.055, dk ? ["#ffd9b8", "#ff9a5c", "#d9581f"] : ["#ffd2ae", PRO, "#a83408"]); }); } } ctx.restore(); }
        if (st.ch > 0.86){ if (fo[3] > 0){ ctx.save(); ctx.globalAlpha *= fo[3]; g.boule(ctx, fo[0], fo[1], 0.46, g.p.ves, g.p.ves[2], g.lw(0.05, 1.4)); ctx.restore(); } prot(ctx, fo[0], fo[1], L.mob ? 0.24 : 0.215, D.u(st.ch, 0.86, 1), 1); }
        ctx.restore(); });
      function px(x, y){ return [W / 2 + (x - C[0]) * q * z, Oy + (y - C[1]) * q * z]; }
      /* noms et pourcentages au-dessus de chaque compartiment */
      var X4 = [0.31, 0.525, 0.705, 0.895], al2 = 1 - D.u(e, 0, 0.5), s1 = L.mob ? 12.8 : 14.5; if (al2 > 0){ ctx.save(); ctx.globalAlpha = al2; for (i = 0; i < 4; i++){ var xx = X4[i] * W, nm = i === 3 && L.mob ? "dehors" : NOM[i], w4 = D.tw(ctx, nm, s1, 800) / 2; xx = D.clamp(xx, 16 + w4, W - 17 - w4); D.T(ctx, nm, xx, Y0 + 17, {s: s1, w: 800, c: CO[i]}); D.T(ctx, on && t < 4.3 || on && t >= 21 && t < 22 ? "?" : pc[i], xx, Y0 + 38, {s: L.mob ? 17 : 20, w: 800, c: CO[i]}); } ctx.restore(); }
      if (e > 0.6){ var hx = px(he.x + he.nx * 0.62, he.y + he.ny * 0.62); ctx.save(); ctx.globalAlpha = D.u(e, 0.6, 1); if (on && st.ch < 1){ D.T(ctx, "ribosome", D.clamp(hx[0] + 62, 60, W - 60), hx[1] + 8, {s: 14, w: 800, c: D.INK, halo: true}); var hp = px(he.x - he.nx * L.wt * 1.5, he.y - he.ny * L.wt * 1.5); D.T(ctx, "réticulum", D.clamp(hp[0] - 40, 60, W - 60), hp[1] - 28, {s: 14, w: 800, c: CO[0], halo: true}); D.T(ctx, "acides aminés", D.clamp(hx[0] + 80, 74, W - 74), hx[1] + 62, {s: 14, w: 800, c: D.OTX, halo: true}); } else if (st.exo){ var gx = GR[Math.floor(FO / 3)], mv = px(L.xm, gx.dy - 1.9), me = px(L.xm + 1.6, gx.dy + 1.9); D.T(ctx, "membrane", mv[0] - 12, mv[1], {s: 14, w: 800, c: "#a04e24", a: "right", halo: true}); D.T(ctx, "extérieur", D.clamp(me[0], 50, W - 56), me[1], {s: 14, w: 800, c: CO[3]}); } ctx.restore(); }
      else { var xc = px((L.xm + L.w) / 2 + 0.05, L.h - 0.62); if (al2 > 0.5){ D.T(ctx, "canal", D.clamp(xc[0], 34, W - 34), xc[1], {s: 12.8, w: 700, c: D.MUT}); var xn = px(L.n[0], L.n[1] - L.n[2] * 0.5); D.T(ctx, "noyau", xn[0], xn[1], {s: 13, w: 800, c: dk ? D.INK : "#3c56a8", halo: dk ? "rgba(38,55,107,.9)" : "rgba(235,240,252,.95)"}); } }
      /* étiquette de la protéine suivie */
      if (!(on && t >= 21) && st.ch >= 1){ var pf = px(fo[0], fo[1]), tx = "protéine suivie", wx = D.tw(ctx, tx, 13, 800) / 2 + 8, up = st.exo ? -1 : pf[1] > oy ? -1 : 1, yx = D.clamp(pf[1] + up * (st.exo ? -52 : -34), Y0 + 66, Y0 + HS - 44), xx2 = D.clamp(pf[0], 16 + wx, W - 16 - wx); if (up > 0 && Math.abs(yx - pf[1]) < 18) yx = pf[1] + 34; D.line(ctx, [[pf[0], pf[1] + (yx > pf[1] ? 7 : -7)], [xx2 === pf[0] ? pf[0] : D.lerp(pf[0], xx2, 0.5), yx]], D.OTX, 1.4); D.tag(ctx, tx, xx2, yx, {s: 13, c: D.OTX}); }
      /* bouton « bloquer » dans la scène */
      if (al2 > 0.5){ var tb = b ? "bloqué" : "bloquer", xb2 = px((L.xr + L.xg - 2 * L.p) / 2 + 0.1, 0)[0], yb2 = Y0 + HS - 20, wb = D.tagW(ctx, tb, 13.5); xb2 = D.clamp(xb2, 16 + wb / 2, W - 16 - wb / 2); if (b) D.tag(ctx, tb, xb2, yb2, {s: 13.5, bg: dk ? "#b8372e" : "#c8372d"}); else D.tag(ctx, tb, xb2, yb2, {s: 13.5, c: D.RED}); G.bb = [xb2 - wb / 2, yb2 - 12, xb2 + wb / 2, yb2 + 12]; } else G.bb = null;
      ctx.restore();
      /* ---- courbes ---- */
      D.card(ctx, 10, YG, W - 20, HG); D.fit(ctx, ["où sont les 48 protéines marquées ? (en %, selon le temps en min)", "part des protéines marquées (%), temps en min", "protéines marquées (%), temps en min"], 22, YG + 17, W - 44, {s: 13.5, w: 800, a: "left"});
      var xt = []; for (i = 0; i <= 180; i += L.mob ? 60 : 30) xt.push([i, String(i)]); var a = D.plot(ctx, {L: 58, R: W - 30, T: YG + 48, B: YG + HG - 26, x0: 0, x1: 180, y0: 0, y1: 100, xt: xt, yt: [[0, "0"], [50, "50"], [100, "100"]]}); G.a = a; if (st.co){ function cb(n, t1){ var Q = [], s; for (s = 0; s <= 90; s++){ var tt = t1 * s / 90, v = b ? [1, 0, 0, 0] : parts(tt * fz); Q.push([a.X(tt), a.Y(100 * v[n])]); } return Q; }
        for (i = 0; i < 4; i++){ if (!on){ ctx.save(); ctx.globalAlpha = 0.28; D.line(ctx, cb(i, 180), CO[i], 2); ctx.restore(); } if (st.t > 0) D.line(ctx, cb(i, st.t), CO[i], i === im ? 3.6 : 2.6); }
        var xc2 = a.X(st.t); D.line(ctx, [[xc2, a.T - 6], [xc2, a.B]], D.INK, 1.5, [4, 3]); for (i = 0; i < 4; i++) D.disc(ctx, xc2, a.Y(100 * P[i]), 4.4, CO[i]); var tg = D.fx(st.t, 0) + " min", wt = D.tagW(ctx, tg, 13) / 2; D.dot(ctx, xc2, a.B - 2, D.INK, 5.2); if (!on && !st.pris) D.appel(ctx, xc2, a.B - 2, 7, D.ORANGE, st.T); G.cu = xc2; D.tag(ctx, tg, D.clamp(xc2, a.L - 2 + wt, W - 16 - wt), a.T - 4, {s: 13, c: D.INK}); }
      V.end();
      var ca = on && (t < 4.3 || t >= 21 && t < 22); for (i = 0; i < 4; i++) ro.set(i, ca ? "?" : pc[i]);
      if (on && t < 14) nt("Schéma : ribosomes et protéines sont très agrandis. La protéine suivie est l'une des 48 protéines marquées au même moment. Durées d'exemple, à 37 °C.");
      else if (b) nt("Passage bloqué dès le départ : aucune vésicule ne quitte le réticulum, donc rien n'atteint l'appareil de Golgi ni l'extérieur. Schéma simplifié.", "warn");
      else nt("Chaque point est une protéine marquée (48 au total). Durées moyennes d'exemple à " + D.fx(Te.value, 0) + " °C : réticulum " + D.fx(1 / K1 / fz, 0) + " min, Golgi " + D.fx(1 / K2 / fz, 0) + " min, vésicules " + D.fx(1 / K3 / fz, 0) + " min." + (Te.value < 37 ? " Au froid, tout est ralenti : ici " + D.nz(1 / fz, 1) + " fois plus lent qu'à 37 °C (modèle : deux fois plus lent tous les 10 °C)." : " Baisse la température : tout ralentit."), ""); }
    /* ---- gestes ---- */
    c.pointer(function(type, z){ var p = V.pt(z), a = G.a, ig = a && p.y > a.T - 16 && p.y < a.B + 24 && p.x > a.L - 14 && p.x < a.R + 14, ib = D.inBox(G.bb, p, 5); if (type === "move"){ c.cv.style.cursor = ig ? "ew-resize" : ib ? "pointer" : "default"; return; }
      if (type === "down"){ if (ib){ var v = !bl.value; stop(); bl.set(v); if (st.t < 1){ st.t = 0; st.jeu = 1; } } else if (ig){ stop(); st.jeu = 0; st.drag = 1; st.pris = 1; } }
      if (type !== "up" && st.drag && a){ st.t = Math.round(D.clamp(a.ix(p.x), 0, 180)); tm.set(st.t); } if (type === "up") st.drag = 0; k.redraw(); });
    start(); k.draw(function(){ render(); });
    k.loop(function(){ var dt = tick(); st.T += dt; if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); } else { if (st.jeu){ st.t = Math.min(180, st.t + dt * 12); tm.set(Math.round(st.t)); if (st.t >= 180) st.jeu = 0; } var zc = zo.value ? 2.6 : 1; st.z += (zc - st.z) * Math.min(1, dt * 4); if (Math.abs(zc - st.z) < 0.004) st.z = zc; } render(); }).play();
  }
});
})();
/* </v8 b4-c02-secretion> */

/* <v8 b4-c02-specialisees> */
(function(){
var D = SFA.LX8;
/* refonte vague 8 (31/12/2026) : cinq cellules à la même échelle ; la caméra s'approche de chacune (organites vivants), et une bande d'ADN montre le gène utilisé. Utilise D.CEL (défini avec b4-c02-visite, même fichier) */
SFA.sim({
  id: "b4-c02-specialisees", ch: "c02", tag: "Comparaison",
  titre: "Cellules spécialisées : qui a quoi ?",
  resume: "Cinq cellules à la même échelle (cœur, pancréas, foie, globule rouge, feuille) : leur forme et leurs organites suivent leur fonction. Et pourtant, chez l'être humain, toutes ont reçu le même ADN.",
  but: "Attrape une cellule et pose-la sur une autre pour comparer leurs tailles. Clique une cellule pour t'en approcher : quel organite y est abondant, et quel gène utilise-t-elle ?",
  aRetenir: "Une cellule spécialisée possède en abondance les organites liés à sa fonction : muscle cardiaque → mitochondries ; cellule sécrétrice → réticulum rugueux et Golgi ; hépatocyte → réticulum lisse ; cellule foliaire → chloroplastes. Chez le globule rouge mature des mammifères, noyau et organites ont disparu.",
  piege: "Une cellule spécialisée n'a pas de gènes en moins : toutes les cellules d'un organisme portent au départ le même ADN, mais elles n'utilisent pas les mêmes gènes.",
  build: function(k, S){
    var g = D.CEL, H = 620, c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TAU = 6.28319, G = {}, TF = 27.6, Y0 = 90, HS = 370, YA = 468, HA = 142;
    var ORD = ["feuille", "foie", "pancr", "coeur", "gr"], CE = {
      coeur: {n: "cœur", w: 100, h: 20, s: "100 µm", c: "#b0306a", gene: 0, t: [["Cœur : ≈ 30 % de mitochondries", D.OTX]], p: ["se contracter sans arrêt demande beaucoup d'énergie", "se contracter demande de l'énergie"], o: "mitochondries", ro: "Cellule du cœur", f: "<b>Cellule musculaire cardiaque.</b> Elle se contracte sans arrêt et consomme énormément d'ATP : les mitochondries, serrées entre les myofibrilles, occupent environ 30 % de son volume.", v: [42, 21, 0, 0], vm: [30, 21, 0, 0]},
      pancr: {n: "pancréas", w: 22, h: 16, s: "22 µm", c: "#6236c4", gene: 1, t: [["Pancréas : réticulum et Golgi", "#6236c4"]], p: ["il fabrique et exporte des enzymes digestives", "il exporte des enzymes digestives"], o: "réticulum rugueux, Golgi", ro: "Cellule du pancréas", f: "<b>Cellule sécrétrice du pancréas.</b> Elle fabrique et exporte des enzymes digestives : réticulum rugueux et appareil de Golgi très développés, grains de sécrétion près du canal.", v: [24, 17, 0.6, 0]},
      foie: {n: "foie", w: 25, h: 21.6, s: "25 µm", c: "#a85a00", gene: 2, t: [["Foie : du réticulum lisse", "#2f78b5"]], p: ["il transforme les toxines en produits inoffensifs", "il neutralise les toxines"], o: "réticulum lisse", ro: "Cellule du foie", f: "<b>Hépatocyte (foie).</b> Il neutralise des toxines, stocke le glucose et fabrique des lipides : réticulum lisse très abondant, nombreuses mitochondries, et souvent deux noyaux.", v: [27, 23, 0, 0]},
      gr: {n: "globule rouge", w: 7.5, h: 7.5, s: "7,5 µm", c: "#c8372d", gene: 3, t: [["Globule rouge : 0 organite", D.RED]], p: ["ni noyau ni mitochondrie : la place est à l'hémoglobine", "ni noyau : place à l'hémoglobine"], o: "aucun", ro: "Globule rouge", f: "<b>Globule rouge mature.</b> Il transporte le dioxygène grâce à l'hémoglobine. Chez les mammifères, il a perdu son noyau et ses organites : l'hémoglobine a été fabriquée avant, dans la cellule encore munie de son noyau.", v: [10, 8.2, 0, 0]},
      feuille: {n: "feuille", w: 55, h: 20, s: "55 µm", c: "#246d38", gene: -1, t: [["Feuille : des chloroplastes", "#246d38"]], p: ["ils captent la lumière pour la photosynthèse", "ils captent la lumière"], o: "chloroplastes", ro: "Cellule de feuille", f: "<b>Cellule de feuille (palissade).</b> Elle fait la photosynthèse : ses chloroplastes sont plaqués contre la paroi, autour d'une grande vacuole. C'est une cellule de plante : son ADN n'est pas celui de l'être humain.", v: [57, 21, 0, 0], vm: [40, 21, -8.6, 0]} };
    var GH = [["myosine", "#b0306a", "cœur"], ["amylase", "#6236c4", "pancréas"], ["albumine", "#a85a00", "foie"], ["hémoglobine", "#c8372d", "globule rouge"]], GV = [["photosynthèse", "#246d38"], ["racine", "#246d38"], ["fleur", "#246d38"], ["graine", "#246d38"]];
    var st = {T: 0, a: "v", f: "v", u: 1, dep: {}, dr: null, pris: 0, lit: 0, gen: 1};
    var sel = k.select("Vue", [["v", "Les cinq cellules, à la même échelle"], ["coeur", "Cellule musculaire du cœur"], ["pancr", "Cellule sécrétrice du pancréas"], ["foie", "Cellule du foie (hépatocyte)"], ["gr", "Globule rouge"], ["feuille", "Cellule de feuille"]], "v", function(v){ stop(); va(v); });
    k.button("Remettre les cellules en place", function(){ stop(); st.dep = {}; va("v"); }, true);
    var demo = D.demo(k, start), ro = k.readouts(["Cellule", "Taille", "Organites abondants", "Gène utilisé (exemple)"]), nt = D.note(k);
    function stop(){ if (demo.on) st.u = Math.max(st.u, 0.001); demo.stop(); st.gen = 1; }
    function va(v){ if (v !== st.f){ st.a = st.f; st.f = v; st.u = 0; } sel.set(v); }
    function start(){ st.dep = {}; drive(0); }
    /* ---- démo ---- */
    var PL = [[0, "v"], [4.3, "coeur"], [7.5, "pancr"], [10.3, "v"], [13.4, "foie"], [16.6, "gr"], [19.9, "feuille"], [23.4, "v"]];
    function drive(t){ var i, n = 0; for (i = 0; i < PL.length; i++) if (t >= PL[i][0]) n = i; var f = PL[n][1]; if (f !== st.f) sel.set(f); st.f = f; st.a = n ? PL[n - 1][1] : "v"; st.u = n ? D.u(t, PL[n][0], PL[n][0] + 0.95) : 1; st.gen = t < 10.6 ? 0 : 1; st.lit = t < 13.4 ? D.u(t, 10.6, 12.2) * 4 : 4; }
    function titre(t){ return D.titre(t, [[0, "Même ADN, formes différentes ?", ["cinq cellules, dessinées à la même échelle", "cinq cellules à la même échelle"]], [1.9, "De 7,5 µm à 100 µm", ["du globule rouge à la cellule du cœur", "du globule rouge au cœur"]],
        [4.7, CE.coeur.t, CE.coeur.p], [7.9, CE.pancr.t, CE.pancr.p], [10.6, [["Même ADN, gènes différents", D.GREEN]], ["chaque cellule n'exprime qu'une partie de ses gènes", "chacune exprime une partie des gènes"]], [13.8, CE.foie.t, CE.foie.p], [17, CE.gr.t, CE.gr.p], [20.3, CE.feuille.t, CE.feuille.p], [23.8, "À chaque fonction sa forme", ["et les organites dont elle a besoin en abondance", "et ses organites abondants"]]]); }
    /* ---- géométries, en µm, centrées sur chaque cellule ---- */
    function poly(P, r){ var o = [], n = P.length, i, j; for (i = 0; i < n; i++){ var A = P[(i + n - 1) % n], B = P[i], C = P[(i + 1) % n], a = Math.hypot(A[0] - B[0], A[1] - B[1]), b = Math.hypot(C[0] - B[0], C[1] - B[1]), ra = Math.min(r, a / 2), rb = Math.min(r, b / 2), p = [B[0] + (A[0] - B[0]) * ra / a, B[1] + (A[1] - B[1]) * ra / a], q = [B[0] + (C[0] - B[0]) * rb / b, B[1] + (C[1] - B[1]) * rb / b]; for (j = 0; j <= 7; j++){ var u = j / 7; o.push([(1 - u) * (1 - u) * p[0] + 2 * u * (1 - u) * B[0] + u * u * q[0], (1 - u) * (1 - u) * p[1] + 2 * u * (1 - u) * B[1] + u * u * q[1]]); } } return o; }
    var M = {}; (function(){ var i, j, r;
      M.co = {c: poly([[-50, -10], [49, -10], [49, -3.5], [50, -3.5], [50, 4], [48.4, 4], [48.4, 10], [-48.6, 10], [-48.6, 3], [-50, 3]], 0.7), m: [], b: []}; for (j = 0; j < 7; j++) M.co.b.push(-8.55 + 2.85 * j); for (j = 0; j < 6; j++) for (i = 0; i < 37; i++){ var x = -47.5 + i * 2.64 + (j % 2 ? 0.5 : -0.2), y = -7.125 + 2.85 * j; if (Math.abs(x) > 5.6 || Math.abs(y) > 3.2) if (x < 48) M.co.m.push([x, y, 2.45, 1.2, 0]); }
      M.fo = {c: poly([[12.5, 0], [6.25, 10.8], [-6.25, 10.8], [-12.5, 0], [-6.25, -10.8], [6.25, -10.8]], 2.4), n: [[-3.7, -1.3, 2.9], [3.5, 1.9, 2.7]], r: [[-7.7, 4.6, 0.5], [-3.1, 7.6, 0.1], [3.0, 7.9, -0.1], [8.0, 4.0, -0.7], [8.4, -2.4, 0.9], [4.5, -7.0, 0.2], [-1.6, -7.7, -0.1], [-7.6, -5.7, -0.8]], l: [[0.3, 4.6, 0.42], [-10.2, 0.3, 0.42], [0.4, -4.6, 0.4], [9.9, 1.0, 0.38]], m: [], g: []};
      M.fo.P = g.rerP(-3.7, -1.3, 3.65, 0.72, 2, 2.35, 3.9); r = g.rng(23); var oc = M.fo.n.map(function(n){ return [n[0], n[1], n[2] + 0.2]; }).concat(M.fo.r.map(function(q){ return [q[0], q[1], 1.75]; }), M.fo.l.map(function(q){ return [q[0], q[1], 0.5]; }), [[-7.6, -0.9, 1.1], [-7, 1.8, 0.8], [-7, -3.2, 0.7], [2.9, -3.2, 1.6]]), z = 0; while (M.fo.m.length < 30 && z++ < 6000){ var a = [(r() * 2 - 1) * 11.3, (r() * 2 - 1) * 9.8]; if (Math.abs(a[1]) * 0.577 + Math.abs(a[0]) > 11.2) continue; if (oc.some(function(q){ return Math.hypot(q[0] - a[0], q[1] - a[1]) < q[2] + 0.8; })) continue; oc.push([a[0], a[1], 0.95]); M.fo.m.push([a[0], a[1], 1.9, 0.78, r() * 3.14]); } for (i = 0; i < 90; i++){ a = [(r() * 2 - 1) * 11, (r() * 2 - 1) * 9.6]; if (Math.abs(a[1]) * 0.577 + Math.abs(a[0]) < 11.4 && !M.fo.n.some(function(n){ return Math.hypot(n[0] - a[0], n[1] - a[1]) < 3.1; })) M.fo.g.push(a); }
      M.pa = {c: poly([[-11, -8], [11, -6.2], [11, 6.2], [-11, 8]], 2), P: g.rerP(-5.7, 0, 3.35, 0.86, 4, -1.2, 1.2, 6.1)}; M.pa.R = g.rang(M.pa.P, 0.27, 0.22);
      M.fe = {v: poly([[-13.8, -5.2], [21.8, -5.2], [21.8, 5.2], [-13.8, 5.2]], 4)}; M.he = []; for (i = 0; i < 150; i++){ var q = Math.sqrt(r()) * 3.45, w = r() * TAU; M.he.push([q * Math.cos(w), q * Math.sin(w)]); } })();
    /* piste des chloroplastes autour de la vacuole : rectangle arrondi */
    function piste(s){ var a = 24.6, b = 7.35, r = 3.6, L = [2 * (a - r), Math.PI * r / 2, 2 * (b - r), Math.PI * r / 2], tot = 2 * (L[0] + L[1] + L[2] + L[3]), i, sg = 1; s = (s % tot + tot) % tot; if (s >= tot / 2){ s -= tot / 2; sg = -1; } var x, y, an; if (s < L[0]){ x = -a + r + s; y = -b; an = 0; } else if (s < L[0] + L[1]){ i = (s - L[0]) / r; x = a - r + r * Math.sin(i); y = -b + r - r * Math.cos(i); an = i; } else if (s < L[0] + L[1] + L[2]){ x = a; y = -b + r + s - L[0] - L[1]; an = Math.PI / 2; } else { i = (s - L[0] - L[1] - L[2]) / r; x = a - r + r * Math.cos(i); y = b - r + r * Math.sin(i); an = Math.PI / 2 + i; } return [sg * x, sg * y, an + (sg < 0 ? Math.PI : 0), tot]; }
    function noy(ctx, x, y, r){ if (g.q * r < 15){ g.boule(ctx, x, y, r, g.p.noy, g.p.noyM, g.lw(0.1, 1.2)); g.boule(ctx, x - r * 0.2, y + r * 0.16, r * 0.26, [g.p.nuc[0], g.p.nuc[1], g.p.nuc[1]]); } else g.noyau(ctx, x, y, r, {T: st.T, np: 20}); }
    function mits(ctx, L, x0, x1){ if (g.q * 2.4 > 17){ L.forEach(function(m){ if (m[0] > x0 && m[0] < x1) g.mito(ctx, m[0], m[1], m[2], m[3], m[4]); }); return; } ctx.beginPath(); L.forEach(function(m){ var a = m[2] / 2 - m[3] / 2, c1 = Math.cos(m[4]), s = Math.sin(m[4]), r = m[3] / 2; ctx.moveTo(m[0] + a * c1 + r * s, m[1] + a * s - r * c1); ctx.arc(m[0] + a * c1, m[1] + a * s, Math.max(0, r), m[4] - Math.PI / 2, m[4] + Math.PI / 2); ctx.arc(m[0] - a * c1, m[1] - a * s, Math.max(0, r), m[4] + Math.PI / 2, m[4] + Math.PI * 1.5); ctx.closePath(); }); ctx.fillStyle = g.p.mitI[1]; ctx.fill(); ctx.strokeStyle = g.p.mitM; ctx.lineWidth = g.lw(0.05, 0.7); ctx.stroke(); }
    function peau(ctx, P, C, m, lw){ ctx.save(); if (!g.dk){ ctx.shadowColor = g.p.omb; ctx.shadowBlur = 9; ctx.shadowOffsetY = 4; } g.pts(ctx, P, 1); ctx.fillStyle = C; ctx.fill(); ctx.restore(); ctx.strokeStyle = m; ctx.lineWidth = lw || g.lw(0.12, 2); ctx.lineJoin = "round"; g.pts(ctx, P, 1); ctx.stroke(); }
    var DE = {
      coeur: function(ctx, vu){ var T = st.T, dk = g.dk, i, s = Math.pow(Math.max(0, Math.sin(T * TAU * 1.1)), 1.6), cx = 1 - 0.085 * s; ctx.save(); ctx.scale(cx, 1 + 0.05 * s); peau(ctx, M.co.c, dk ? D.lin(ctx, 0, -10, 0, 10, [[0, "#6b3346"], [1, "#43202f"]]) : D.lin(ctx, 0, -10, 0, 10, [[0, "#fdeaea"], [1, "#f3c9ca"]]), dk ? "#f08fa6" : "#a63a52"); ctx.save(); g.pts(ctx, M.co.c, 1); ctx.clip();
        M.co.b.forEach(function(y){ ctx.fillStyle = dk ? D.lin(ctx, 0, y - 0.8, 0, y + 0.8, [[0, "#a4566c"], [1, "#6d3347"]]) : D.lin(ctx, 0, y - 0.8, 0, y + 0.8, [[0, "#f9d3d3"], [0.4, "#f2b5b8"], [1, "#dd8d95"]]); ctx.fillRect(-50, y - 0.78, 100, 1.56); }); ctx.beginPath(); M.co.b.forEach(function(y){ for (i = -49; i < 50; i += 2) if (i > vu[0] - 2 && i < vu[1] + 2) ctx.rect(i - 0.55, y - 0.78, 1.1, 1.56); }); ctx.fillStyle = dk ? "rgba(255,150,170,.35)" : "rgba(160,45,70,.42)"; ctx.fill(); if (g.q > 7){ ctx.beginPath(); M.co.b.forEach(function(y){ for (i = -48; i < 50; i += 2) if (i > vu[0] - 2 && i < vu[1] + 2){ ctx.moveTo(i, y - 0.78); ctx.lineTo(i, y + 0.78); } }); ctx.strokeStyle = dk ? "#ffc3cf" : "#7d1f38"; ctx.lineWidth = g.lw(0.07, 0.8); ctx.stroke(); }
        ctx.beginPath(); ctx.ellipse(0, 0, 5.1, 3.7, 0, 0, TAU); ctx.fillStyle = dk ? "#57293a" : "#fbe3e3"; ctx.fill(); mits(ctx, M.co.m, vu[0] - 2, vu[1] + 2); ctx.restore(); noy(ctx, 0, 0, 3); ctx.restore(); },
      foie: function(ctx){ var T = st.T, dk = g.dk, i; peau(ctx, M.fo.c, D.rad(ctx, -3, -4, 1, 15, dk ? [[0, "#5a4630"], [1, "#33261a"]] : [[0, "#fffaf0"], [0.6, "#fbeed6"], [1, "#efd6ab"]]), dk ? "#e2b678" : "#9a6a2c"); ctx.fillStyle = dk ? "rgba(255,226,170,.4)" : "rgba(150,105,45,.38)"; ctx.beginPath(); M.fo.g.forEach(function(q){ ctx.moveTo(q[0] + 0.12, q[1]); ctx.arc(q[0], q[1], 0.12, 0, TAU); }); ctx.fill(); M.fo.r.forEach(function(q){ g.rel(ctx, q[0], q[1], 1.12, q[2]); }); g.tube(ctx, M.fo.P, 0.4, g.p.rer[0], g.p.rer[1]); M.fo.n.forEach(function(n){ noy(ctx, n[0], n[1], n[2]); }); g.golgi(ctx, 2.9, -3.4, 2.5, 0.9); M.fo.l.forEach(function(l){ g.lyso(ctx, l[0], l[1], l[2]); }); mits(ctx, M.fo.m.map(function(m, j){ return [m[0] + 0.08 * Math.sin(T * 0.8 + j), m[1] + 0.08 * Math.cos(T * 0.7 + j * 2), m[2], m[3], m[4]]; }), -99, 99);
        if (g.q > 6) for (i = 0; i < 9; i++){ var u = (T * 0.11 + i / 9) % 1, q = M.fo.r[i % 8], a = -Math.PI * 0.75 + i * 0.7, x0 = 13.6 * Math.cos(a), y0 = 11.6 * Math.sin(a), e1 = D.ease(D.u(u, 0, 0.45)), e2 = D.ease(D.u(u, 0.6, 1)), ok = u > 0.52, x = D.lerp(D.lerp(x0, q[0], e1), q[0] * 1.55, e2), y = D.lerp(D.lerp(y0, q[1], e1), q[1] * 1.55, e2), rr = 0.3 * Math.min(1, u * 10, (1 - u) * 8); if (ok) g.boule(ctx, x, y, rr, ["#d8f5e2", "#3fae74", "#1f7a4c"], "#14593a"); else { ctx.save(); ctx.translate(x, y); ctx.rotate(0.8); ctx.fillStyle = dk ? "#f07ac0" : "#a3246e"; ctx.fillRect(-rr * 0.85, -rr * 0.85, rr * 1.7, rr * 1.7); ctx.strokeStyle = dk ? "#ffd3ec" : "#5e0f3d"; ctx.lineWidth = g.lw(0.03, 0.8); ctx.strokeRect(-rr * 0.85, -rr * 0.85, rr * 1.7, rr * 1.7); ctx.restore(); } } },
      pancr: function(ctx){ var T = st.T, dk = g.dk, i; peau(ctx, M.pa.c, D.rad(ctx, -3, -3, 1, 14, [[0, g.p.cyt[0]], [0.6, g.p.cyt[1]], [1, g.p.cyt[2]]]), g.p.memb); noy(ctx, -5.7, 0, 2.5); g.tube(ctx, M.pa.P, 0.46, g.p.rer[0], g.p.rer[1]); if (g.q > 7) g.ribs(ctx, M.pa.R, 0.07); g.golgi(ctx, 2.7, 0, 4.4, 0); g.mito(ctx, 1.6, -5.2, 2, 0.78, 0.1); g.mito(ctx, 1.4, 5.2, 2, 0.78, -0.12); g.mito(ctx, -9, -5.4, 1.8, 0.74, -0.6); g.mito(ctx, -9, 5.4, 1.8, 0.74, 0.6);
        for (i = 0; i < 11; i++){ var u = (T * 0.07 + i / 11) % 1, y1 = -4.6 + 9.2 * ((i * 0.618) % 1), e = D.ease(D.u(u, 0, 0.35)), e2 = D.ease(D.u(u, 0.75, 0.93)), sx = 6.6 + 2.2 * ((i * 0.38) % 1), x = D.lerp(D.lerp(4.4, sx, e), 10.35, e2), y = D.lerp(0.3 * y1, y1, e), r = 0.62 * Math.min(1, u * 9); if (u < 0.93) g.boule(ctx, x, y, r, dk ? ["#ffdf9a", "#c78a2c", "#7c5212"] : ["#fff4d2", "#f4c25c", "#cf8d1d"], dk ? "#ffe0a0" : "#8a5a0c", g.lw(0.05, 1.1)); else { var z = (u - 0.93) / 0.07; ctx.save(); ctx.globalAlpha *= 1 - z; for (var j = 0; j < 4; j++) g.boule(ctx, 11.3 + z * 1.5, y + (j - 1.5) * (0.3 + 0.35 * z), 0.16, ["#ffe7a8", "#e8a52a", "#b06f0a"]); ctx.restore(); } } },
      gr: function(ctx){ var T = st.T, dk = g.dk, i, th = 0.55 + 0.4 * Math.sin(T * 0.7), c1 = Math.cos(th), s1 = Math.sin(th), R = 3.75, ry = R * Math.sqrt(c1 * c1 + 0.072 * s1 * s1); ctx.save(); if (!dk){ ctx.shadowColor = g.p.omb; ctx.shadowBlur = 9; ctx.shadowOffsetY = 4; } ctx.beginPath(); ctx.ellipse(0, 0, Math.max(0, R), Math.max(0, ry), 0, 0, TAU); ctx.fillStyle = D.lin(ctx, 0, -ry, 0, ry, dk ? [[0, "#ff8f80"], [0.5, "#d9483c"], [1, "#8c1f1a"]] : [[0, "#f0705f"], [0.5, "#d13b31"], [1, "#96201b"]]); ctx.fill(); ctx.restore(); ctx.strokeStyle = dk ? "#ffb3a8" : "#7a1511"; ctx.lineWidth = g.lw(0.05, 1.2); ctx.stroke();
        if (g.q > 12){ ctx.save(); ctx.clip(); ctx.beginPath(); M.he.forEach(function(q){ ctx.moveTo(q[0] + 0.07, q[1] * ry / R); ctx.arc(q[0], q[1] * ry / R, 0.07, 0, TAU); }); ctx.fillStyle = "rgba(90,8,8,.28)"; ctx.fill(); ctx.restore(); }
        ctx.save(); ctx.translate(0, -0.42 * s1); ctx.scale(1, c1); ctx.fillStyle = D.rad(ctx, 0, 0.5, 0.2, 2.4, dk ? [[0, "rgba(120,24,20,.95)"], [0.7, "rgba(170,45,38,.6)"], [1, "rgba(217,72,60,0)"]] : [[0, "rgba(246,170,156,.95)"], [0.65, "rgba(230,110,96,.65)"], [1, "rgba(209,59,49,0)"]]); ctx.beginPath(); ctx.arc(0, 0, 2.4, 0, TAU); ctx.fill(); ctx.restore(); ctx.save(); ctx.strokeStyle = "rgba(255,255,255,.55)"; ctx.lineWidth = 0.16; ctx.lineCap = "round"; ctx.beginPath(); ctx.ellipse(0, 0, Math.max(0, R * 0.88), Math.max(0, ry * 0.86), 0, -2.6, -1.9); ctx.stroke(); ctx.restore();
        if (g.q > 12) for (i = 0; i < 9; i++){ var u = (T * 0.16 + i / 9) % 1, a = i * 2.4, d = D.lerp(5.6, 2.2, D.ease(D.u(u, 0, 0.7))), al = Math.min(1, u * 6, (1 - u) * 6), x = d * Math.cos(a), y = d * Math.sin(a) * D.lerp(0.75, ry / R, u); ctx.save(); ctx.globalAlpha *= al; [-0.1, 0.1].forEach(function(z){ g.boule(ctx, x + z, y, 0.15, dk ? ["#d6ecff", "#6db4f5", "#2c72b8"] : ["#d9ecfd", "#4f9be0", "#1a5fa8"], dk ? "#d6ecff" : "#12457c", g.lw(0.015, 0.6)); }); ctx.restore(); } },
      feuille: function(ctx){ var T = st.T, p = g.p, dk = g.dk, i; ctx.save(); if (!dk){ ctx.shadowColor = p.omb; ctx.shadowBlur = 9; ctx.shadowOffsetY = 4; } D.rr(ctx, -27.5, -10, 55, 20, 4.6); ctx.fillStyle = p.par[1]; ctx.fill(); ctx.restore(); D.rr(ctx, -27.5, -10, 55, 20, 4.6); ctx.strokeStyle = p.parM; ctx.lineWidth = g.lw(0.08, 1.3); ctx.stroke(); if (g.q > 6){ D.rr(ctx, -27.2, -9.7, 54.4, 19.4, 4.3); ctx.strokeStyle = p.par[0]; ctx.lineWidth = 0.16; ctx.stroke(); } D.rr(ctx, -26.8, -9.3, 53.6, 18.6, 4); ctx.fillStyle = dk ? "#2a4a38" : "#eef7de"; ctx.fill(); ctx.strokeStyle = p.memb; ctx.lineWidth = g.lw(0.08, 1); ctx.stroke();
        g.pts(ctx, M.fe.v, 1); ctx.fillStyle = D.lin(ctx, 0, -5, 0, 5, [[0, p.vac[0]], [0.5, p.vac[1]], [1, p.vac[2]]]); ctx.fill(); ctx.strokeStyle = p.vacM; ctx.lineWidth = g.lw(0.1, 1.4); ctx.stroke(); noy(ctx, -18, 0, 3); mits(ctx, [[-22, -2.4, 1.9, 0.76, 1.3], [-22, 2.6, 1.9, 0.76, 1.8], [-14.9, -4.6, 1.7, 0.7, 0.4], [-14.9, 4.6, 1.7, 0.7, -0.4]], -99, 99);
        for (i = 0; i < 18; i++){ var q = piste(i / 18 * 121 + T * 0.9); if (g.q * 5 > 26) g.chloro(ctx, q[0], q[1], 5, 2.3, q[2]); else { ctx.beginPath(); ctx.ellipse(q[0], q[1], 2.5, 1.15, q[2], 0, TAU); ctx.fillStyle = p.chl[1]; ctx.fill(); ctx.strokeStyle = p.chlM; ctx.lineWidth = g.lw(0.05, 1); ctx.stroke(); ctx.save(); ctx.translate(q[0], q[1]); ctx.rotate(q[2]); ctx.fillStyle = p.gra[0]; [-1.3, 0, 1.3].forEach(function(z){ ctx.fillRect(z - 0.28, -0.55, 0.56, 1.1); }); ctx.restore(); } } }
    };
    var LAB = {coeur: [["mitochondries", -8.4, -4.3, "h", 0.24], ["myofibrilles", 9.2, -2.85, "h", 0.76], ["noyau", 0, -1.2, 0]], pancr: [["réticulum rugueux", -1.2, -4.4, "h", 0.26], ["appareil de Golgi", 3.1, -2.2, "h", 0.76], ["grains d'enzymes", 7.6, 3.6, "b", 0.46]], foie: [["réticulum lisse", -1.6, -7.7, "h", 0.24], ["deux noyaux", 3.5, 0.4, "h", 0.8], ["toxine", 0, 0, "t", 0.52]], gr: [["hémoglobine", -2.7, 0.4, "h", 0.24], ["pas de noyau", 0.2, -0.3, "h", 0.77], ["dioxygène", 0, 0, "b", 0.52]], feuille: [["chloroplastes", -9, -7.4, "h", 0.24], ["paroi", 6.5, -9.7, "h", 0.78], ["grande vacuole", 4, 0, 0], ["noyau", -18, -1.2, 0]]};
    /* ---- monde et caméra ---- */
    function monde(W){ if (G.W === W) return; G.W = W; var q = Math.min((W - 46) / 104, (HS - 152) / 67), e = 40 / q, y = -(67 + 3 * e) / 2; G.q0 = q; G.e = e; G.pos = {coeur: [0, y + 10], foie: [-37, y + 20 + e + 13.5], pancr: [-3, y + 20 + e + 13.5], gr: [36, y + 20 + e + 13.5], feuille: [0, y + 47 + 2 * e + 10]}; }
    function pos(q){ var d = st.dep[q] || [0, 0]; return [G.pos[q][0] + d[0], G.pos[q][1] + d[1]]; }
    function cam(q){ if (q === "v") return [0, 0, G.q0]; var p = G.pos[q], v = CE[q].v; if (G.W < 470) v = CE[q].vm || v; return [p[0] + v[2], p[1] + v[3], Math.min((G.W - 44) / v[0], (HS - 92) / v[1])]; }
    function camera(){ var A = cam(st.a), B = cam(st.f), u = D.ease(st.u), q = Math.exp(D.lerp(Math.log(A[2]), Math.log(B[2]), u)), s = Math.abs(A[2] / B[2] - 1) < 0.15 ? u : (1 / A[2] - 1 / q) / (1 / A[2] - 1 / B[2]); return [D.lerp(A[0], B[0], s), D.lerp(A[1], B[1], s), q]; }
    function ech(px){ var L = [0.5, 1, 2, 5, 10, 20, 50], i = 0; while (i < 6 && L[i + 1] * px <= 76) i++; return L[i]; }
    function render(){ var ctx = c.ctx, W = V.begin(), dk = D.dk(ctx), on = demo.on, t = demo.t, i; monde(W); var C = camera(), q = C[2], Yc = Y0 + HS / 2, f = st.f, z = CE[f], bas = f === "v" ? st.u : st.a === "v" ? 1 - st.u : 0, bouge = Object.keys(st.dep).length > 0; G.C = C; function px(x, y){ return [W / 2 + (x - C[0]) * q, Yc + (y - C[1]) * q]; }
      /* ---- bandeau ---- */
      if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2]); } else if (f === "v") D.head(ctx, W, "De 7,5 µm à 100 µm", bouge ? ["même échelle : clique une cellule pour t'en approcher", "clique une cellule pour t'approcher"] : ["même échelle : attrape une cellule, pose-la sur une autre", "attrape une cellule, compare"]); else D.head(ctx, W, z.t, z.p);
      /* ---- les cellules ---- */
      D.card(ctx, 10, Y0, W - 20, HS); ctx.save(); D.rr(ctx, 11, Y0 + 1, W - 22, HS - 2, 12); ctx.clip();
      D.raw(ctx, function(){ g.rot = 0; g.set(ctx, q); ORD.forEach(function(n){ if (st.dr && st.dr.k === n) return; un(n); }); if (st.dr) un(st.dr.k); });
      function un(n){ var o = CE[n], p = pos(n), a = px(p[0], p[1]); if (a[0] + (o.w / 2 + 3) * q < 0 || a[0] - (o.w / 2 + 3) * q > W || a[1] + (o.h / 2 + 3) * q < Y0 || a[1] - (o.h / 2 + 3) * q > Y0 + HS) return; var vis = n === f ? 1 : f === "v" ? (n === st.a ? 1 : D.u(st.u, 0.2, 0.9)) : n === st.a ? 1 - D.u(st.u, 0.3, 0.8) : st.a === "v" ? 1 - D.u(st.u, 0.2, 0.8) : 0; if (st.a === "v" && f === "v") vis = 1; if (vis <= 0.01) return; ctx.save(); ctx.globalAlpha = vis; ctx.translate(a[0], a[1]); ctx.scale(q, q); if (st.dr && st.dr.k === n && !dk){ ctx.shadowColor = "rgba(15,27,45,.35)"; ctx.shadowBlur = 16; } DE[n](ctx, [-(a[0]) / q, (W - a[0]) / q]); ctx.restore(); }
      /* tailles et noms, vue d'ensemble */
      if (bas > 0.72){ ctx.save(); ctx.globalAlpha = D.u(bas, 0.72, 1); ORD.forEach(function(n){ var o = CE[n], p = pos(n), a = px(p[0], p[1] + (n === "foie" || n === "pancr" || n === "gr" ? (G.pos[n][1] - p[1] + p[1] - G.pos[n][1]) + o.h / 2 : o.h / 2)), w = o.w * q / 2, y = a[1] + 8, nm = n === "feuille" ? "feuille (plante)" : o.n, wl = Math.max(D.tw(ctx, nm, 13.5, 800), D.tw(ctx, o.s, 13, 800)) / 2, lx = D.clamp(a[0], 16 + wl, W - 16 - wl); if (st.dr && st.dr.k === n && st.dr.mv) return; if (y > Y0 + HS - 6 || y < Y0) return; D.line(ctx, [[a[0] - w, y], [a[0] + w, y]], o.c, 1.8); D.line(ctx, [[a[0] - w, y - 4], [a[0] - w, y + 4]], o.c, 1.8); D.line(ctx, [[a[0] + w, y - 4], [a[0] + w, y + 4]], o.c, 1.8);
          D.T(ctx, o.s, lx, y + 11, {s: 13, w: 800, c: D.INK, halo: true}); D.T(ctx, nm, lx, y + 26, {s: 13.5, w: 800, c: o.c, halo: true}); }); ctx.restore(); if (!on && !st.pris && st.f === "v"){ var ap = px(pos("gr")[0], pos("gr")[1]); D.appel(ctx, ap[0], ap[1], 3.75 * q + 4, D.ORANGE, st.T); } }
      /* légendes, de près */
      if (f !== "v" && st.u > 0.75){ ctx.save(); ctx.globalAlpha = D.u(st.u, 0.75, 1); LAB[f].forEach(function(l){ var p = pos(f), a = px(p[0] + l[1], p[1] + l[2]), cc = D.INK, b = l[3]; if (!b){ D.T(ctx, l[0], a[0], a[1], {s: 14, w: 800, c: D.INK, halo: true}); return; } if (b === "t"){ var mo = W < 420, xt = W * (mo ? 0.5 : on ? 0.56 : 0.5) - 88, yt = Y0 + HS - (mo ? 48 : 21); D.raw(ctx, function(){ ctx.save(); ctx.translate(xt, yt); ctx.rotate(0.8); ctx.fillStyle = dk ? "#f07ac0" : "#a3246e"; ctx.fillRect(-4.5, -4.5, 9, 9); ctx.restore(); D.disc(ctx, xt + 73, yt, 5.5, "#3fae74"); }); D.T(ctx, "toxine", xt + 10, yt, {s: 13.5, w: 800, a: "left", c: dk ? "#f07ac0" : "#a3246e"}); D.T(ctx, "produit inoffensif", xt + 83, yt, {s: 13.5, w: 800, a: "left", c: D.GREEN}); D.arrow(ctx, xt + 54, yt, xt + 66, yt, D.INK, 1.8, 7); return; } var w = D.tw(ctx, l[0], 14, 800) / 2, x = D.clamp(l[4] * W, 20 + w, W - 20 - w), y = b === "h" ? Y0 + 20 : Y0 + HS - 21; if (f === "gr" && b === "b") a = null; if (a){ var y1 = y + (b === "h" ? 10 : -10); D.line(ctx, [[x, y1], a], dk ? "rgba(16,28,48,.8)" : "rgba(255,255,255,.85)", 3.6); D.line(ctx, [[x, y1], a], D.INK, 1.4); D.disc(ctx, a[0], a[1], 2.8, D.INK); } D.T(ctx, l[0], x, y, {s: 14, w: 800, c: f === "gr" && b === "b" ? D.BLUE : D.INK, halo: true}); }); ctx.restore(); }
      /* échelle, retour */
      if (f !== "v" && st.u > 0.5 || bas > 0.5){ var e = ech(q), xe = 24, ye = Y0 + HS - 16, le = D.fx(e, e < 1 ? 1 : 0) + " µm"; if (bas > 0.5){ ye = Y0 + 30; xe = W - 24 - e * q; } if (bas <= 0.5){ D.raw(ctx, function(){ D.rr(ctx, xe - 8, ye - 21, Math.max(e * q, D.tw(ctx, le, 13, 800)) + 16, 32, 8); ctx.fillStyle = dk ? "rgba(16,28,48,.82)" : "rgba(255,255,255,.86)"; ctx.fill(); }); D.line(ctx, [[xe, ye + 4], [xe + e * q, ye + 4]], D.INK, 3); D.T(ctx, le, xe, ye - 9, {s: 13, w: 800, a: "left"}); } }
      if (!on && f !== "v" && st.u > 0.5){ var tr = "voir les cinq", wr = D.tagW(ctx, tr, 13.5); D.tag(ctx, tr, W - 20, Y0 + HS - 21, {s: 13.5, c: D.BLUE, a: "right"}); G.ret = [W - 20 - wr, Y0 + HS - 34, W - 20, Y0 + HS - 8]; } else G.ret = null;
      ctx.restore();
      /* ---- l'ADN ---- */
      D.card(ctx, 10, YA, W - 20, HA); var pl = f === "feuille", GE = pl ? GV : GH, x0 = 24, x1 = W - 24, sw = (x1 - x0) / 4, ya = YA + 64, perdu = f === "gr" ? D.u(st.u, 0.4, 0.9) : 0;
      D.fit(ctx, pl ? ["une plante a un autre ADN, partagé lui aussi par ses cellules", "une plante : un autre ADN, même principe"] : f === "gr" ? ["plus de noyau : ce globule n'a plus d'ADN, le gène a servi avant", "plus de noyau, donc plus d'ADN"] : (f === "v" && st.gen ? ["le même ADN au départ dans chaque cellule humaine ; gène utilisé dans :", "même ADN partout ; gène utilisé dans :"] : ["le même ADN au départ dans chaque cellule humaine : quatre gènes en exemple", "le même ADN au départ dans chaque cellule humaine"]), 22, YA + 18, W - 44, {s: 13.5, w: 800, a: "left"});
      var lit = [0, 1, 2, 3].map(function(j){ if (!st.gen) return 0; if (pl) return j === 0 ? 1 : 0; if (f === "v") return on ? D.clamp(st.lit - j, 0, 1) : 1; return z.gene === j ? 1 : 0; }); adn(ctx, x0, x1, ya, 19, GE, lit, sw, perdu);
      GE.forEach(function(o, j){ var xm = x0 + sw * (j + 0.5), l = lit[j], sm = W < 420, nm = D.pick(ctx, sm && o[0] === "photosynthèse" ? ["photosynth."] : [o[0]], sm ? 12.4 : 14, 800, sw + 12), et = !st.gen ? "?" : f === "v" ? (l > 0.5 ? o[2] : "?") : l > 0.5 ? (f === "gr" ? "utilisé avant" : "utilisé") : "éteint", s2 = sm ? 12.4 : 13; var hw = Math.max(D.tw(ctx, nm, sm ? 12.4 : 14, 800), D.tw(ctx, et, s2, 700)) / 2; xm = D.clamp(xm, 16 + hw, W - 16 - hw); D.T(ctx, nm, xm, YA + 102, {s: sm ? 12.4 : 14, w: 800, c: l > 0.5 || !st.gen ? o[1] : D.MUT}); D.T(ctx, et, xm, YA + 121, {s: s2, w: l > 0.5 ? 800 : 700, c: l > 0.5 ? o[1] : D.MUT}); });
      V.end();
      var deb = on && t < 1.9, gc = deb || !st.gen; ro.set(0, f === "v" ? "cinq cellules" : z.ro); ro.set(1, deb ? "?" : f === "v" ? "7,5 à 100 µm" : "≈ " + z.s); ro.set(2, f === "v" ? "selon la fonction" : z.o); ro.set(3, gc ? "?" : f === "v" ? "un par type de cellule" : pl ? "photosynthèse" : GH[z.gene][0] + (f === "gr" ? " (avant)" : ""));
      nt((f === "v" ? (gc ? "Les cinq cellules sont dessinées à la même échelle. " : "Chez l'être humain, toutes les cellules viennent d'une même cellule-œuf et ont reçu le même ADN ; chacune n'exprime (n'utilise) qu'une partie de ses gènes. La cellule de feuille vient d'une plante, avec un autre ADN. ") : z.f + " ") + "Tailles moyennes ; ribosomes et membranes épaissis, organites moins nombreux que dans la réalité."); }
    /* double hélice qui tourne ; lit = gènes allumés */
    function adn(ctx, x0, x1, y, A, GE, lit, sw, perdu){ var dk = D.dk(ctx), T = st.T, per = 58, x, j, pas = 2.5; D.raw(ctx, function(){ ctx.save(); lit.forEach(function(l, j){ if (l <= 0) return; var cc = D.nt(ctx, GE[j][1]); ctx.save(); ctx.globalAlpha = l * (1 - 0.6 * perdu); D.rr(ctx, x0 + sw * j + 2, y - A - 7, sw - 4, 2 * A + 14, 9); ctx.fillStyle = D.rgba(cc, dk ? 0.22 : 0.13); ctx.fill(); ctx.strokeStyle = D.rgba(cc, 0.75); ctx.lineWidth = 1.6; ctx.stroke(); ctx.restore(); }); ctx.globalAlpha = 1 - 0.78 * perdu; ctx.lineCap = "round";
        function col(x){ var n = D.clamp(Math.floor((x - x0) / sw), 0, 3), l = lit[n]; return {l: l, c: D.mix(dk ? "#5d7296" : "#a9b6c8", mixable(D.nt(ctx, GE[n][1])), l), d: D.mix(dk ? "#3d4f6e" : "#ccd5e1", mixable(D.shade(D.nt(ctx, GE[n][1]), dk ? -0.3 : 0.45)), l)}; }
        function ph(x){ return (x - x0) / per * TAU - T * 1.1; } function brin(s, av){ for (x = x0 + 4; x < x1 - 4; x += pas){ var a = ph(x), b = ph(x + pas), dz = Math.cos((a + b) / 2) * s; if ((dz > 0) !== av) continue; var o = col(x); ctx.strokeStyle = av ? o.c : o.d; ctx.lineWidth = av ? 4.6 : 3.4; ctx.beginPath(); ctx.moveTo(x, y + s * A * Math.sin(a)); ctx.lineTo(x + pas, y + s * A * Math.sin(b)); ctx.stroke(); } }
        brin(1, false); brin(-1, false); for (x = x0 + 8; x < x1 - 6; x += 7.25){ var s = Math.sin(ph(x)), o = col(x); if (Math.abs(s) < 0.16) continue; ctx.lineWidth = 2.2; ctx.strokeStyle = o.c; ctx.beginPath(); ctx.moveTo(x, y + A * s * 0.9); ctx.lineTo(x, y); ctx.stroke(); ctx.strokeStyle = o.d; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y - A * s * 0.9); ctx.stroke(); } brin(1, true); brin(-1, true); ctx.restore(); }); }
    function mixable(v){ if (v.charAt(0) === "#") return v; var m = /(\d+)[ ,]+(\d+)[ ,]+(\d+)/.exec(v); return "#" + [1, 2, 3].map(function(i){ return ("0" + (+m[i]).toString(16)).slice(-2); }).join(""); }
    /* ---- gestes ---- */
    function sous(p){ var i, C = G.C, x = C[0] + (p.x - G.W / 2) / C[2], y = C[1] + (p.y - Y0 - HS / 2) / C[2], r = null; ORD.forEach(function(n){ var a = pos(n), o = CE[n], m = Math.max(0.5, 22 / C[2] - o.w / 2); if (Math.abs(x - a[0]) < o.w / 2 + m && Math.abs(y - a[1]) < o.h / 2 + m) r = n; }); return r; }
    c.pointer(function(type, z){ var p = V.pt(z), sc = p.y > Y0 && p.y < Y0 + HS, n; if (!G.C) return; if (type === "move"){ c.cv.style.cursor = D.inBox(G.ret, p, 4) ? "pointer" : sc && st.f === "v" && sous(p) ? "grab" : "default"; return; }
      if (type === "down"){ if (D.inBox(G.ret, p, 5)){ stop(); va("v"); k.redraw(); return; } if (sc && (st.f === "v" && st.u > 0.6)){ n = sous(p); if (n){ stop(); st.pris = 1; st.u = 1; st.dr = {k: n, x: p.x, y: p.y, d: (st.dep[n] || [0, 0]).slice(), mv: 0}; c.cv.style.cursor = "grabbing"; } } else if (sc && demo.on){ stop(); } }
      if (type === "drag" && st.dr){ var d = st.dr, dx = p.x - d.x, dy = p.y - d.y; if (Math.hypot(dx, dy) > 5) d.mv = 1; if (d.mv){ var P0 = G.pos[d.k], hx = (G.W / 2 - 24) / G.q0, hy = (HS / 2 - 20) / G.q0; st.dep[d.k] = [D.clamp(P0[0] + d.d[0] + dx / G.q0, -hx, hx) - P0[0], D.clamp(P0[1] + d.d[1] + dy / G.q0, -hy, hy) - P0[1]]; } }
      if (type === "up" && st.dr){ var v = st.dr; st.dr = null; if (!v.mv) va(v.k); } k.redraw(); });
    start(); k.draw(function(){ render(); });
    k.loop(function(){ var dt = tick(); st.T += dt; if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); } else if (st.u < 1) st.u = Math.min(1, st.u + dt / 0.95); render(); }).play();
  }
});
})();
/* </v8 b4-c02-specialisees> */

SFA.sim({
  id:"b4-c02-mito", ch:"c02", tag:"Cellule musculaire · modèle",
  titre:"Mitochondries malades : l'effort impossible",
  resume:"Une fibre musculaire vit : ses mitochondries fournissent l'ATP. Retire-en, abîme-les et pousse l'effort.",
  but:"Règle le nombre de mitochondries, la part défaillante et l'effort (ou glisse le point rouge sur le graphique). Cherche l'effort à partir duquel le muscle passe en fermentation, puis en épuisement.",
  aRetenir:"Le muscle couvre sa demande en ATP surtout par respiration (mitochondries). Quand elles sont moins nombreuses ou défaillantes, la capacité aérobie baisse : à effort plus faible la cellule doit recourir à la fermentation lactique (peu rentable) et s'épuise vite.",
  piege:"Modèle simplifié en unités relatives : 100 = capacité aérobie d'un muscle sain. La fermentation ne fournit qu'un complément limité (ici 15 unités) et fait monter le lactate.",
  build:function(k, S){
    var P = S.draw.palette, c = k.canvas(0, {ratio:1.2});
    var N = k.slider("Nombre de mitochondries (100 % = normal)", 10, 150, 5, 100, "%");
    var dy = k.slider("Part de mitochondries défaillantes", 0, 100, 5, 0, "%");
    var e = k.slider("Effort musculaire", 0, 100, 1, 50, "%");
    var ro = k.readouts(["Demande en ATP", "Apport aérobie", "Apport par fermentation", "Seuil d'effort aérobie"]);
    var nt = k.note("", "");
    k.button("Muscle sain", function(){ N.set(100); dy.set(0); });
    k.button("Myopathie mitochondriale (60 % défaillantes)", function(){ N.set(100); dy.set(60); });
    var ANA = 15, rr = B4.rng(21), slots = [], parts = [], tt = 0, geo = {};
    for (var i = 0; i < 30; i++) slots.push({x:0.04 + (i % 10) * 0.095 + (rr() - .5) * 0.02, y:i < 10 ? 0.12 : i < 20 ? 0.5 : 0.84, a:rr() * 6.28, order:rr()});
    var order = slots.map(function(s, i){ return i; }).sort(function(a, b){ return slots[a].order - slots[b].order; });
    function model(){ var cap = 100 * N.value / 100 * (1 - dy.value / 100), dem = 10 + 0.9 * e.value; return {cap:cap, dem:dem, aer:Math.min(dem, cap), ana:Math.min(Math.max(dem - cap, 0), ANA), def:Math.max(dem - cap - ANA, 0)}; }
    var lp = k.loop(function(dt){
      tt += dt; var m = model(), nm = Math.round(N.value / 100 * 20), healthy = [];
      order.slice(0, nm).forEach(function(ix, j){ if (j >= Math.round(nm * dy.value / 100)) healthy.push(ix); });
      if (healthy.length && rr() < m.aer / 100 * 14 * dt * 3){ var s = slots[healthy[Math.floor(rr() * healthy.length)]]; parts.push({k:"atp", x:s.x, y:s.y, tx:0.1 + rr() * 0.8, ty:0.5, t:0, d:1.2}); }
      if (m.ana > 0 && rr() < m.ana / 15 * 3 * dt) parts.push({k:"lac", x:0.2 + rr() * 0.6, y:0.5, tx:0.2 + rr() * 0.6, ty:0.1, t:0, d:2});
      parts.forEach(function(p){ p.t += dt; }); parts = parts.filter(function(p){ return p.t < p.d; });
      k.redraw();
    });
    lp.play();
    function ease(x){ return x * x * (3 - 2 * x); }
    k.draw(function(){
      var m = model(), cap = m.cap, dem = m.dem, aer = m.aer, ana = m.ana, def = m.def;
      c.clear(); var ctx = c.ctx, W = c.W, H = c.H, fh = H * 0.36, nm = Math.round(N.value / 100 * 20), nbad = Math.round(nm * dy.value / 100);
      /* fibre musculaire */
      var fx = 8, fw = W - 16, fy = 8;
      S.draw.rrect(c, fx, fy, fw, fh, 22); var fg = ctx.createLinearGradient(0, fy, 0, fy + fh); fg.addColorStop(0, "#fde3df"); fg.addColorStop(1, "#f7c9c4"); ctx.fillStyle = fg; ctx.fill(); ctx.strokeStyle = def > 0 ? P.red : "#c97b73"; ctx.lineWidth = def > 0 ? 3.5 : 2.5; ctx.stroke();
      var amp = def > 0 ? 0.15 : 0.08 + e.value / 100 * 0.45, sp = 14, sh = Math.sin(tt * (3 + e.value / 25)) * amp * (def > 0 ? 0.3 : 1);
      ctx.save(); ctx.beginPath(); S.draw.rrect(c, fx, fy, fw, fh, 22); ctx.clip();
      for (var x = fx + 12; x < fx + fw; x += sp + sh * 4){ ctx.fillStyle = "rgba(160,50,60,.22)"; ctx.fillRect(x, fy + 5, 3, fh - 10); ctx.fillStyle = "rgba(160,50,60,.1)"; ctx.fillRect(x + 6 + sh * 3, fy + 12, 1.5, fh - 24); }
      ctx.restore();
      /* mitochondries */
      for (var i = 0; i < nm; i++){ var s = slots[order[i]], bad = i < nbad, x = fx + 14 + s.x * (fw - 40), y = fy + 16 + (s.y) * (fh - 44) * 0.98;
        ctx.save(); ctx.translate(x + 8, y + 5); ctx.rotate(Math.sin(s.a) * 0.4); S.draw.rrect(c, -11, -6, 22, 12, 6); var mg = ctx.createLinearGradient(0, -6, 0, 6); mg.addColorStop(0, bad ? "#d5d9e0" : "#8fd6ad"); mg.addColorStop(1, bad ? "#aeb6c2" : "#4fb584"); ctx.fillStyle = mg; ctx.fill(); ctx.strokeStyle = bad ? "#6b7585" : "#1f7a52"; ctx.lineWidth = 1.4; ctx.stroke();
        ctx.beginPath(); ctx.moveTo(-5, -4); ctx.lineTo(-5, 2); ctx.moveTo(0, 4); ctx.lineTo(0, -2); ctx.moveTo(5, -4); ctx.lineTo(5, 2); ctx.strokeStyle = bad ? "#6b7585" : "#1f7a52"; ctx.lineWidth = 1; ctx.stroke(); ctx.restore();
        if (bad){ S.draw.text(c, "×", x + 8, y + 5, {size:12, color:P.red}); } }
      /* particules */
      parts.forEach(function(p){ var u = ease(p.t / p.d), x = fx + 14 + (p.x + (p.tx - p.x) * u) * (fw - 40), y = fy + 16 + (p.y + (p.ty - p.y) * u) * (fh - 44); var al = p.t > p.d - 0.3 ? (p.d - p.t) / 0.3 : 1; ctx.save(); ctx.globalAlpha = Math.max(0, al);
        if (p.k === "atp"){ S.draw.glow(c, x, y, 8, P.yellow, 0.6); S.draw.dot(c, x, y, 3.4, "#f4c542"); } else { S.draw.dot(c, x, y, 3.6, P.pink); } ctx.restore(); });
      S.draw.label(c, "fibre musculaire · " + nm + " mitochondries" + (nbad ? " dont " + nbad + " défaillantes" : ""), 14, fy + fh + 12, {color:P.ink, size:10.5, align:"left"});
      S.draw.label(c, "● ATP", W - 100, fy + fh + 12, {color:P.amber, size:10}); S.draw.label(c, "● lactate", W - 50, fy + fh + 12, {color:P.pink, size:10});
      if (def > 0) S.draw.label(c, "ÉPUISEMENT", W / 2, fy + fh / 2, {color:P.red, size:14});
      /* barre demande / apports */
      var by = fy + fh + 40, bw = W - 28, sc = bw / 170, bx = 14;
      S.draw.text(c, "Demande en ATP couverte par :", bx, by - 10, {size:10.5, color:"#5f6b7a", align:"left"});
      S.draw.rrect(c, bx, by, bw, 16, 8); ctx.fillStyle = "#eef1f5"; ctx.fill();
      var segs = [[aer, P.green], [ana, P.amber], [def, P.red]], acc = 0; segs.forEach(function(sg){ if (sg[0] > 0.01){ ctx.fillStyle = sg[1]; ctx.fillRect(bx + acc * sc, by + 1, sg[0] * sc, 14); acc += sg[0]; } });
      S.draw.line(c, bx + dem * sc, by - 4, bx + dem * sc, by + 20, P.ink, 2); S.draw.text(c, "demande " + S.fmt(dem, 0), Math.min(W - 40, bx + dem * sc), by + 28, {size:10, color:P.ink});
      /* graphe */
      var ax = S.draw.axes(c, {x0:0, x1:100, y0:0, y1:170, xl:"effort (%)", yl:"ATP (unités rel.)", stepX:20, stepY:50, t:by + 44, b:30, l:44});
      geo = {ax:ax};
      S.draw.line(c, ax.X(0), ax.Y(10), ax.X(100), ax.Y(100), P.red, 3);
      S.draw.line(c, ax.X(0), ax.Y(cap), ax.X(100), ax.Y(cap), P.green, 3);
      S.draw.line(c, ax.X(0), ax.Y(cap + ANA), ax.X(100), ax.Y(cap + ANA), P.amber, 2, [6, 4]);
      S.draw.label(c, "demande", ax.X(80), ax.Y(10 + 0.9 * 80) - 16, {color:P.red, size:10}); S.draw.label(c, "capacité aérobie", ax.X(24), ax.Y(cap) + (cap > 140 ? 16 : -12), {color:P.green, size:10}); S.draw.label(c, "+ fermentation", ax.X(62), ax.Y(cap + ANA) - 10 + (cap + ANA > 150 ? 22 : 0), {color:P.amber, size:10});
      S.draw.dot(c, ax.X(e.value), ax.Y(dem), 8, P.red);
      var thr = (cap - 10) / 0.9, thr2 = (cap + ANA - 10) / 0.9;
      ro.set(0, S.fmt(dem, 0)); ro.set(1, S.fmt(aer, 0)); ro.set(2, S.fmt(ana, 0));
      ro.set(3, thr < 0 ? "dès le repos" : thr >= 100 ? "> 100 % (jamais)" : S.fmt(thr, 0) + " %");
      var msg, kind;
      if (def > 0){ msg = "Épuisement : demande " + S.fmt(dem, 0) + " > aérobie " + S.fmt(cap, 0) + " + fermentation " + ANA + ". Il manque " + S.fmt(def, 0) + " unités d'ATP : arrêt de l'effort."; kind = "bad"; }
      else if (ana > 0){ msg = "Zone de fermentation lactique : le complément (" + S.fmt(ana, 0) + ") vient de la glycolyse seule, peu rentable ; le lactate s'accumule. L'effort est tenable peu de temps."; kind = "warn"; }
      else { msg = "La respiration couvre toute la demande : effort durable, pas d'accumulation de lactate."; kind = "ok"; }
      nt.set((cap < 10 ? "Même au repos (demande 10), l'apport aérobie (" + S.fmt(cap, 0) + ") est insuffisant. " : "") + msg + (thr2 >= 0 && thr2 < 100 ? " Effort maximal tenable (avec fermentation) : " + S.fmt(thr2, 0) + " %." : ""), kind);
    });
    c.pointer(function(type, p){ if (type === "move" || !geo.ax) return; if (type === "down" && (p.y < geo.ax.T - 6 || p.y > geo.ax.B + 6)) return; e.set(Math.max(0, Math.min(100, Math.round(geo.ax.ix(p.x))))); k.redraw(); });
    c.cv.style.touchAction = "pan-y";
  }
});
