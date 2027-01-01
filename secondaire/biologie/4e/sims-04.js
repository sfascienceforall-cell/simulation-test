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
/* Biologie 4e · chapitre 4 · Enzymes et catalyse biologique */
/* scène commune « enzymes en solution » (substrat, inhibiteurs) : le nombre de sites occupés suit le modèle de Michaelis */
var B4E = window.B4E = function(seed){
  var rr = B4.rng(seed || 5), E = [], sub = [], inh = [], prod = [], fly = [], made = 0;
  function free(list, n){ while (list.length < n) list.push({x:rr(), y:rr(), a:rr() * 6.28}); if (list.length > n) list.length = n; }
  return {
    made:function(){ return made; },
    update:function(dt, o){
      while (E.length < o.nE){ var i = E.length, cols = 5; E.push({x:0.14 + (i % cols) * 0.18 + (rr() - 0.5) * 0.04, y:0.14 + Math.floor(i / cols) * 0.235 + (rr() - 0.5) * 0.04, st:"f", t:0, allo:false, w:rr() * 6}); }
      if (E.length > o.nE) E.length = o.nE;
      var rows = Math.ceil(E.length / 5); E.forEach(function(e, i){ if (e.jy === undefined){ e.jy = (rr() - 0.5) * 0.05; e.jx = (rr() - 0.5) * 0.04; } var row = Math.floor(i / 5), inRow = Math.min(5, E.length - row * 5); e.x = 0.5 + ((i % 5) - (inRow - 1) / 2) * 0.18 + e.jx; e.y = 0.1 + (row + 0.5) / rows * 0.8 + e.jy; });
      E.forEach(function(e, i){ e.allo = i < (o.nAllo || 0); if (e.allo && e.st === "S" && !o.alloBinds){ e.st = "f"; } });
      free(sub, o.nS); free(inh, o.nI || 0);
      var act = E.filter(function(e){ return !e.allo || o.alloBinds; }), bS = act.filter(function(e){ return e.st === "S"; }).length, bI = E.filter(function(e){ return e.st === "I"; }).length;
      var guard = 0;
      while (bS > o.tS && guard++ < 40){ var e1 = act.filter(function(e){ return e.st === "S"; })[0]; e1.st = "f"; sub.push({x:e1.x - 0.04, y:e1.y, a:0}); bS--; }
      while (bI > (o.tI || 0) && guard++ < 80){ var e2 = E.filter(function(e){ return e.st === "I"; })[0]; e2.st = "f"; inh.push({x:e2.x - 0.04, y:e2.y, a:0}); bI--; }
      while (bS < o.tS && guard++ < 120){ var cand = act.filter(function(e){ return e.st === "f"; }); if (!cand.length) break; var e3 = cand[Math.floor(rr() * cand.length)]; e3.st = "S"; e3.t = -0.35; fly.push({k:"S", x:rr(), y:rr(), e:e3, t:0}); bS++; }
      while (bI < (o.tI || 0) && guard++ < 160){ var cand2 = E.filter(function(e){ return e.st === "f" && !e.allo; }); if (!cand2.length) break; var e4 = cand2[Math.floor(rr() * cand2.length)]; e4.st = "I"; fly.push({k:"I", x:rr(), y:rr(), e:e4, t:0}); bI++; }
      E.forEach(function(e){ e.w += dt; if (e.st === "S"){ e.t += dt; if (e.t >= o.tau){ e.st = "f"; made++; prod.push({x:e.x - 0.05, y:e.y, t:0, vx:-0.05 - rr() * 0.08, vy:(rr() - 0.5) * 0.1}); prod.push({x:e.x - 0.05, y:e.y + 0.02, t:0, vx:-0.04 - rr() * 0.08, vy:(rr() - 0.5) * 0.1}); } } });
      fly.forEach(function(f){ f.t += dt; }); fly = fly.filter(function(f){ return f.t < 0.35; });
      [sub, inh].forEach(function(L){ L.forEach(function(p){ p.a += (rr() - 0.5) * 2 * dt * 6; p.x += Math.cos(p.a) * dt * 0.06; p.y += Math.sin(p.a) * dt * 0.06; if (p.x < 0.02 || p.x > 0.98) p.a = Math.PI - p.a; if (p.y < 0.03 || p.y > 0.97) p.a = -p.a; p.x = Math.max(0.02, Math.min(0.98, p.x)); p.y = Math.max(0.03, Math.min(0.97, p.y)); }); });
      prod.forEach(function(p){ p.t += dt; p.x += p.vx * dt; p.y += p.vy * dt; }); prod = prod.filter(function(p){ return p.t < 1.6; });
    },
    draw:function(c, x0, y0, w, h, o){
      var S = SFA, ctx = c.ctx, P = S.draw.palette, X = function(u){ return x0 + u * w; }, Y = function(v){ return y0 + v * h; }, r = Math.min(w / 22, h / 9, 17);
      S.draw.rrect(c, x0, y0, w, h, 12); ctx.fillStyle = "#f3f8fd"; ctx.fill(); ctx.strokeStyle = "#d5e2f0"; ctx.lineWidth = 1; ctx.stroke();
      function subst(x, y, s, al){ ctx.save(); ctx.globalAlpha = al == null ? 1 : al; S.draw.rrect(c, x - s, y - s, 2 * s, 2 * s, s * 0.35); ctx.fillStyle = "#f4a259"; ctx.fill(); ctx.strokeStyle = "#a45c14"; ctx.lineWidth = 1; ctx.stroke(); ctx.restore(); }
      function inhib(x, y, s){ ctx.beginPath(); ctx.moveTo(x - s, y - s); ctx.lineTo(x + s * 0.9, y); ctx.lineTo(x - s, y + s); ctx.closePath(); ctx.fillStyle = "#e05555"; ctx.fill(); ctx.strokeStyle = "#8f1d1d"; ctx.lineWidth = 1; ctx.stroke(); }
      sub.forEach(function(p){ subst(X(p.x), Y(p.y), r * 0.26); });
      if (!o.hideI) inh.forEach(function(p){ inhib(X(p.x), Y(p.y), r * 0.28); });
      prod.forEach(function(p){ var al = Math.max(0, 1 - p.t / 1.6); ctx.save(); ctx.globalAlpha = al; S.draw.dot(c, X(p.x), Y(p.y), r * 0.2, P.green); ctx.restore(); });
      E.forEach(function(e){
        var x = X(e.x), y = Y(e.y) + Math.sin(e.w * 1.3) * 2, closed = e.allo && !o.hideI;
        ctx.save(); ctx.translate(x, y);
        var g = ctx.createRadialGradient(-r * 0.3, -r * 0.3, 2, 0, 0, r * 1.2); g.addColorStop(0, closed ? "#d6c9ef" : "#b79af0"); g.addColorStop(1, closed ? "#8f84a8" : "#6236c4");
        ctx.beginPath(); for (var q = 0; q <= 40; q++){ var a = q / 40 * 6.2832, rad = r, dd = Math.abs(((a + Math.PI) % 6.2832) - Math.PI); var notch = Math.abs(a - Math.PI) < 0.55 ? (1 - Math.abs(a - Math.PI) / 0.55) * r * (closed ? 0.15 : 0.55) : 0; var xx = Math.cos(a) * rad + notch, yy = Math.sin(a) * rad * (closed ? 1 + 0.08 * Math.sin(a * 3) : 1); q ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); }
        ctx.closePath(); ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = "#3f1f87"; ctx.lineWidth = 1.5; ctx.stroke();
        if (e.allo && !o.hideI){ ctx.beginPath(); ctx.moveTo(r * 0.75, -r * 0.3); ctx.lineTo(r * 1.25, -r * 0.05); ctx.lineTo(r * 0.75, r * 0.2); ctx.closePath(); ctx.fillStyle = "#e05555"; ctx.fill(); ctx.strokeStyle = "#8f1d1d"; ctx.stroke(); }
        ctx.restore();
        var fl = fly.filter(function(f){ return f.e === e; })[0];
        if (e.st === "S" && !fl){ var pr = Math.max(0, e.t) / o.tau; if (pr > 0.5) S.draw.glow(c, x - r * 0.55, y, r * 0.9, P.yellow, 0.6 * pr); subst(x - r * 0.5, y, r * 0.3); if (pr > 0.5){ S.draw.line(c, x - r * 0.5, y - r * 0.32, x - r * 0.5, y + r * 0.32, "#fff", 1.5); } }
        if (e.st === "I" && !fl && !o.hideI) inhib(x - r * 0.5, y, r * 0.32);
        if (fl && !(o.hideI && fl.k === "I")){ var u = B4.ease(fl.t / 0.35), fx = X(fl.x) + (x - r * 0.5 - X(fl.x)) * u, fy = Y(fl.y) + (y - Y(fl.y)) * u; if (fl.k === "S") subst(fx, fy, r * 0.28); else inhib(fx, fy, r * 0.3); }
      });
    }
  };
};
/* <v8 b4-c04-tph> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : une chaîne d'acides aminés repliée autour de son site actif ; chauffée, elle se déplie et ne se replie plus */
var M = D.M, H = 620;
SFA.sim({
  id:"b4-c04-tph", ch:"c04", tag:"Température et pH · enzyme",
  titre:"Température et pH : la courbe en cloche",
  resume:"Chauffe une enzyme : elle accélère, puis sa chaîne se déplie et le site actif disparaît, pour de bon. Quatre enzymes à comparer, selon la température ou le pH.",
  but:"Glisse le thermomètre ou le point de la courbe : l'enzyme accélère, puis se déplie au-delà de son optimum. Refroidis-la : reprend-elle sa forme ? Passe ensuite à la courbe du pH et compare quatre enzymes.",
  aRetenir:"Chaque enzyme a une température et un pH optimaux (amylase salivaire : ≈ 37 °C, pH ≈ 7 ; pepsine : pH ≈ 2). Trop de chaleur déplie la protéine : le site actif perd sa forme, c'est la dénaturation, irréversible. Le froid, lui, ralentit l'enzyme sans la détruire.",
  piege:"Une enzyme dénaturée par la chaleur ne « redevient pas active » en refroidissant, contrairement à un gel qui refond. Courbes de modèle (activité relative, optimum = 100 %), pas des mesures ; 66 perles dessinées, une vraie amylase compte environ 500 acides aminés.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 25, T0 = 0, G = {}, drag = null, an = null;
    var E = {amy:{n:"amylase", s:"amidon", p:"maltose", T:37, pH:7, w:1.7, hex:1}, pep:{n:"pepsine", s:"protéine", p:"peptides", T:37, pH:2, w:1.2}, tryp:{n:"trypsine", s:"protéine", p:"peptides", T:37, pH:8, w:1.5}, therm:{n:"enzyme", s:"substrat", p:"produits", T:70, pH:7, w:2, hex:1}};
    var en = k.select("Enzyme", [["amy", "Amylase salivaire"], ["pep", "Pepsine (estomac)"], ["tryp", "Trypsine (intestin)"], ["therm", "Bactérie thermophile (source chaude)"]], "amy", function(v){ stop(); tp.set(E[v].T); ph.set(E[v].pH); neuf(); });
    var vue = k.seg("Courbe selon", [["T", "la température"], ["p", "le pH"]], "T", stop);
    var tp = k.slider("Température", 0, 90, 1, 37, "°C", stop), ph = k.slider("pH", 0, 14, 0.1, 7, "", stop);
    var demo = D.demo(k, function(){ en.set("amy"); vue.set("T"); ph.set(7); f = 0.3; neuf(); drive(0); });
    k.button("Nouvelle enzyme", function(){ stop(); neuf(); }); k.button("Chauffer 5 min puis refroidir", function(){ var e = E[en.value]; stop(); neuf(); an = {t:0, a:+tp.value, h:Math.min(90, Math.max(+tp.value, e.T + 20)), b:e.T}; });
    var ro = k.readouts(["Activité", "Effet de la température", "Effet du pH", "De retour à l'optimum"]), nt = D.note(k), t1 = 37, p1 = 7, fol = 1, f = 0.3, uv = 0;
    /* modèle : vitesse × 2 tous les 10 °C, puis dépliement ; fol = part encore intacte après 5 min à la plus haute température atteinte */
    function fT(t, e){ return Math.min(1, Math.pow(2, (t - e.T) / 10) / (1 + Math.exp((t - e.T - 3.65) / 2)) / 0.861165); }
    function fP(p, e){ return Math.exp(-Math.pow((p - e.pH) / e.w, 2)); }
    function keep(t){ return Math.exp(-0.05 * Math.pow(2, (t - E[en.value].T - 3) / 3)); } function garde(t){ return Math.min(1, keep(t) / keep(E[en.value].T)); }
    function neuf(){ fol = garde(+tp.value); } function stop(){ if (demo.on){ demo.stop(); tp.set(Math.round(t1)); } an = null; }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    function drive(t){ t1 = va(t, [[0.8, 5], [3.4, 18], [3.6, 18], [6, 37], [9.6, 37], [12.2, 70], [16.2, 70], [18.6, 37]]); p1 = 7; tp.set(Math.round(t1)); fol = garde(t < 12.2 ? t1 : 70); }
    function etat(){ var e = E[en.value], a = fT(t1, e), b = fP(p1, e), g = garde(t1), q = g > 1e-9 ? Math.min(1, fol / g) : 1; return {e:e, a:a, b:b, q:q, act:a * b * q}; }
    var TI = [[0, null], [3.4, [["On chauffe : "], ["elle accélère", "BL"]]], [6.2, [["À 37 °C : "], ["activité maximale", "BL"]], ["l'amidon s'emboîte dans le site actif"]], [9.6, "On chauffe encore"],
      [12.4, [["L'enzyme s'est dépliée : "], ["0 %", "BL"]], ["plus de site actif, l'amidon ne tient plus"]], [16.2, "On refroidit jusqu'à 37 °C"], [18.9, [["Non : "], ["trop chauffée, elle est perdue", "RO"]], ["revenue à 37 °C, elle reste dépliée : 0 %"]]];
    /* chaîne repliée : 66 perles serrées autour d'une fente, calculées une fois ; chaîne dépliée : un long méandre */
    var N = 66, F = [], U = [], SA = [15, 33, 50], PA = [[-28, 10], [0, 17], [28, 10]], rnd = B4.rng(21);
    (function(){ var i, j, it; for (i = 0; i < N; i++){ var a = i / N * 18.85; F.push([(30 + 24 * Math.sin(a * 1.7)) * Math.cos(a) + rnd() * 6, 14 + (26 + 18 * Math.cos(a * 1.3)) * Math.sin(a) + rnd() * 6]); }
      for (it = 0; it < 900; it++){ for (i = 0; i < N; i++){ F[i][0] -= F[i][0] * 0.010; F[i][1] -= (F[i][1] - (Math.abs(F[i][0]) > 38 ? -2 : 16)) * 0.012; }
        for (i = 0; i < N; i++) for (j = i + 1; j < N; j++){ var dx = F[j][0] - F[i][0], dy = F[j][1] - F[i][1], d = Math.hypot(dx, dy) || 0.01, v = 0; if (j === i + 1) v = (d - 11.6) * 0.45; else if (d < 13) v = (d - 13) * 0.4; if (v){ v /= d; F[i][0] += dx * v; F[i][1] += dy * v; F[j][0] -= dx * v; F[j][1] -= dy * v; } }
        SA.forEach(function(q, n){ F[q][0] += (PA[n][0] - F[q][0]) * 0.5; F[q][1] += (PA[n][1] - F[q][1]) * 0.5; });
        for (i = 0; i < N; i++) if (SA.indexOf(i) < 0 && Math.abs(F[i][0]) < 45 && F[i][1] < 23 - 8 * Math.pow(F[i][0] / 27, 2)){ if (Math.abs(F[i][0]) > 30 || F[i][1] < -6) F[i][0] += (F[i][0] < 0 ? -1 : 1) * Math.min(4, 45 - Math.abs(F[i][0])); else F[i][1] += Math.min(4, 23 - F[i][1]); } }
      var s = 0, x = -136, y0 = 0, P = [], fy = function(x){ return (57 + 7 * Math.sin(x * 0.03)) * Math.sin((x + 136) / 71 * 6.2832 + 0.5); }; while (P.length < 4000 && x < 400){ P.push([x, fy(x)]); x += 0.1; } var L = [0]; for (i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); j = 0; for (i = 0; i < N; i++){ while (j < P.length - 1 && L[j] < i * 11.6) j++; U.push(P[j].slice()); } var mx = (U[0][0] + U[N - 1][0]) / 2; U.forEach(function(q){ q[0] -= mx; }); })();
    function chaine(u, ag){ var Q = [], i, it; for (i = 0; i < N; i++){ var b = 1 - Math.abs(2 * i / (N - 1) - 1), w = D.ease(D.clamp(u * 1.7 - 0.7 * b, 0, 1)); Q.push([D.lerp(F[i][0], U[i][0], w) + ag * Math.sin(T0 * 5.1 + i * 1.9), D.lerp(F[i][1], U[i][1] + 2, w) + ag * Math.cos(T0 * 4.3 + i * 2.3)]); }
      if (u > 0.01 && u < 0.99) for (it = 0; it < 14; it++) for (i = 0; i < N - 1; i++){ var dx = Q[i + 1][0] - Q[i][0], dy = Q[i + 1][1] - Q[i][1], d = Math.hypot(dx, dy) || 0.01, v = (d - 11.6) * 0.5 / d; Q[i][0] += dx * v; Q[i][1] += dy * v; Q[i + 1][0] -= dx * v; Q[i + 1][1] -= dy * v; } return Q; }
    c.pointer(function(type, q){ var p = V.pt(q), A = G.A, t = G.t, hit = t && Math.abs(p.x - t.x) < 30 && p.y > t.y1 - 16 && p.y < t.y0 + 26 ? "t" : A && p.x > A.L - 14 && p.x < A.R + 14 && p.y > A.T - 12 && p.y < A.B + 26 ? "g" : null;
      if (type === "move"){ c.cv.style.cursor = hit === "t" ? "ns-resize" : hit ? "ew-resize" : "default"; return; } if (type === "down") drag = hit; if (drag && (type === "down" || type === "drag")){ stop(); if (drag === "t") tp.set(D.clamp(Math.round((t.y0 - p.y) / (t.y0 - t.y1) * 90), 0, 90)); else if (vue.value === "T") tp.set(D.clamp(Math.round(A.ix(p.x)), 0, 90)); else ph.set(D.clamp(Math.round(A.ix(p.x) * 10) / 10, 0, 14)); } if (type === "up") drag = null; });
    function hexa(ctx, x, y, r, col, rond){ D.raw(ctx, function(){ ctx.beginPath(); if (rond) ctx.arc(x, y, r * 0.92, 0, 6.2832); else for (var i = 0; i < 6; i++){ var a = i * 1.0472; ctx[i ? "lineTo" : "moveTo"](x + r * Math.cos(a), y + r * Math.sin(a)); } ctx.closePath(); ctx.fillStyle = M.col(ctx, M.pale(ctx, col, 0.72)); ctx.fill(); ctx.strokeStyle = M.col(ctx, col); ctx.lineWidth = 1.7; ctx.stroke(); }); }
    function render(dt){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), s = etat(), e = s.e, pc = function(v){ return D.fx(v * 100, 0) + " %"; }, mort = s.q < 0.05;
      M.page(ctx, W, H);
      if (on && !h[1]){ ctx.save(); ctx.globalAlpha = D.u(t, 0, 0.3); var sq = mob ? 25 : 29; while (sq > 18 && M.w(ctx, "Plus on chauffe une enzyme,", sq, "b") > W - 40) sq -= 0.5; M.T(ctx, "Plus on chauffe une enzyme,", 20, 31, {s:sq, st:"b"}); M.T(ctx, "plus elle travaille vite ?", 20, 63, {s:sq, st:"b"}); ctx.restore(); }
      else if (on) M.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3));
      else { var m = s.q < 0.5 ? ["trop chauffée : elle reste dépliée, même refroidie"] : t1 > e.T + 4 ? ["trop chaud : la chaîne se déplie, le site actif se défait", "trop chaud : la chaîne se déplie"] : Math.abs(p1 - e.pH) > e.w * 0.8 ? ["ce pH ne lui convient pas : son site actif se déforme", "mauvais pH : le site actif se déforme"] : t1 < e.T - 12 ? ["le froid la ralentit sans l'abîmer"] : s.q < 0.97 ? ["une partie des enzymes est restée dépliée"] : s.act > 0.97 ? ["à son optimum : " + e.T + " °C et pH " + D.nz(e.pH, 1)] : ["tout près de son optimum"]; M.head(ctx, W, [["Activité : "], [pc(s.act), "BL"]], m); }
      /* l'équation : la flèche avance au rythme de l'enzyme */
      var es = e.hex && en.value === "amy" ? (mob ? 25 : 29) : (mob ? 21.5 : 27), ye = 116, wl = M.w(ctx, e.s, es), wr = M.w(ctx, e.p, es), la = mob ? 112 : 140, x0 = (W - wl - wr - la - 28) / 2, xa = x0 + wl + 14, xb = xa + la; M.T(ctx, e.s, x0, ye, {s:es, c:"OR"}); M.T(ctx, e.p, xb + 14, ye, {s:es, c:s.act < 0.005 ? "CL" : "OR"}); M.fl(ctx, xa, ye, xb, ye, s.act < 0.005 ? "CL" : "EN", 2, 11); M.T(ctx, e.n, (xa + xb) / 2 - 3, ye - 16, {s:mob ? 17 : 18, st:"i", a:"center"}); M.T(ctx, pc(s.act), (xa + xb) / 2 - 3, ye + 19, {s:mob ? 18 : 20, c:"BL", a:"center", st:"b"});
      if (s.act < 0.005){ var xm = (xa + xb) / 2 - 3; M.line(ctx, [[xm - 7, ye - 6], [xm + 7, ye + 6]], "RO", 2.6); M.line(ctx, [[xm - 7, ye + 6], [xm + 7, ye - 6]], "RO", 2.6); }
      /* thermomètre */
      var tx = mob ? 38 : 54, ty0 = 376, ty1 = 200, yt = ty0 - (ty0 - ty1) * t1 / 90, i; G.t = {x:tx, y0:ty0, y1:ty1}; D.raw(ctx, function(){ var oc = M.col(ctx, "OR"), ec = M.col(ctx, "EN"); ctx.lineWidth = 1.7; ctx.strokeStyle = ec; ctx.beginPath(); ctx.arc(tx, ty1 - 8, 7, Math.PI, 0); ctx.lineTo(tx + 7, ty0 + 5); ctx.arc(tx, ty0 + 15, 12.2, -0.95, Math.PI + 0.95); ctx.lineTo(tx - 7, ty1 - 8); ctx.stroke(); ctx.fillStyle = oc; ctx.beginPath(); ctx.arc(tx, ty0 + 15, 8.4, 0, 6.2832); ctx.fill(); ctx.fillRect(tx - 3.2, yt, 6.4, ty0 + 12 - yt); });
      for (i = 0; i <= 90; i += 10){ var yy = ty0 - (ty0 - ty1) * i / 90; M.line(ctx, [[tx + 7, yy], [tx + (i % 30 ? 11 : 15), yy]], "EN", 1.1); } var tt = D.fx(t1, 0) + " °C"; M.T(ctx, tt, tx - (mob ? 18 : 24), ty1 - 32, {s:mob ? 19 : 21, c:"OR", st:"b"}); if (!on && !an) M.poi(ctx, tx, yt, "OR", 7, T0);
      /* enzyme */
      var but = Math.max(1 - s.q, D.clamp((t1 - e.T - 3) / 13, 0, 1)), bp = 0.55 * D.clamp((1 - s.b) * 1.1 - 0.1, 0, 1); but = Math.max(but, bp); uv = on ? but : uv + D.clamp(but - uv, -dt * 1.6, dt * 1.6); var k1 = mob ? 1.2 : 1.45, cx = mob ? W / 2 + 21 : W / 2 + 34, cy = 284, Q = chaine(uv, 0.25 + 2.1 * t1 / 90), X = function(p){ return cx + p[0] * k1; }, Y = function(p){ return cy + p[1] * k1; };
      M.line(ctx, Q.map(function(p){ return [X(p), Y(p)]; }), "GR", 2.4);
      D.raw(ctx, function(){ Q.map(function(p, i){ return [p, SA.indexOf(i) >= 0]; }).sort(function(a, b){ return a[1] - b[1]; }).forEach(function(z){ var p = z[0], sa = z[1]; ctx.beginPath(); ctx.arc(X(p), Y(p), (sa ? 6.9 : 5.7) * k1, 0, 6.2832); ctx.fillStyle = sa ? M.col(ctx, "VE") : M.col(ctx, "FD"); ctx.fill(); ctx.strokeStyle = M.col(ctx, sa ? "VE" : "EN"); ctx.lineWidth = 1.35; ctx.stroke(); }); });
      /* substrat : quatre maillons, coupés en deux dans la fente */
      var pris = uv < 0.35 && s.act > 0.02; f += (dt || 0) * (pris ? Math.max(0.07, s.act / 1.5) : 0.45); if (pris){ if (f >= 1) f -= 1; } else if (f > 0.16){ f = f < 0.62 && f > 0.2 ? f : 0.16; if (f > 0.2) f = Math.max(0.16, f - (dt || 0) * 2); }
      var ap = D.ease(D.u(f, 0.06, 0.36)), sx = D.lerp(mob ? 62 : 96, 0, D.ease(D.u(f, 0, 0.24))), sy = D.lerp(-92, -5, ap) + (pris ? 0 : 5 * Math.sin(T0 * 2)), ec = D.ease(D.u(f, 0.56, 0.95)), al = D.u(f, 0, 0.08) * (1 - D.u(f, 0.86, 1)); if (!pris){ al = 1; sx += 8 * Math.sin(T0 * 1.3); }
      ctx.save(); ctx.globalAlpha *= al; [-1, 1].forEach(function(g){ var gx = g * (7.7 + 4 * D.u(f, 0.5, 0.58)) * 2 + g * 40 * D.ease(D.u(f, 0.68, 0.95)) * (pris ? 1 : 0), gy = -66 * ec * (pris ? 1 : 0), a = X([sx + gx - 7.7, 0]), b = X([sx + gx + 7.7, 0]), y = Y([0, sy + gy]); if (pris ? f < 0.5 : 1) M.line(ctx, [[X([sx, 0]), y], [X([sx + gx, 0]), y]], "OR", 2.4); M.line(ctx, [[a, y], [b, y]], "OR", 2.4); hexa(ctx, a, y, 7.3 * k1, "OR", !e.hex); hexa(ctx, b, y, 7.3 * k1, "OR", !e.hex); }); ctx.restore();
      if (pris && f > 0.5 && f < 0.62){ ctx.save(); ctx.globalAlpha *= 1 - D.u(f, 0.5, 0.62); M.line(ctx, [[cx, cy - 24 * k1], [cx, cy + 12 * k1]], "RO", 2.4); ctx.restore(); }
      /* étiquette du site actif */
      var q0 = Q[SA[0]], lx = X([-66, 0]), ly = Y([0, -72]), plie = uv < 0.3; if (plie){ M.line(ctx, [[lx + 4, ly + 11], [X(q0) - 4, Y(q0) - 8]], "VE", 1.2); M.T(ctx, "site actif", lx, ly, {s:17, c:"VE", a:"center"}); } else if (uv > 0.7) M.T(ctx, mob ? "site actif défait" : "site actif défait : ses trois pièces sont loin l'une de l'autre", cx, 403, {s:16.5, c:"VE", a:"center", mx:W - 120});
      if (!on && Math.abs(p1 - 7) + Math.abs(e.pH - 7) > 0.05 || vue.value === "p") M.T(ctx, "pH " + D.nz(p1, 1), W - 22, 176, {s:18, c:"EN", st:"b", a:"right"});
      /* courbe en cloche */
      var tT = vue.value === "T", A = G.A = M.axes(ctx, {L:62, R:W - 34, T:446, B:556, x0:0, x1:tT ? 90 : 14, y0:0, y1:108, quad:true, xt:(tT ? [20, 40, 60, 80] : [2, 4, 6, 8, 10, 12]).map(function(v){ return [v, "" + v]; }), yt:[[50, "50"], [100, "100"]]}); M.T(ctx, "activité (%)", 24, 428, {s:15.5, st:"i", c:"BL"}); M.T(ctx, tT ? "température (°C)" : "pH", W - 22, 428, {s:15.5, st:"i", a:"right", c:tT ? "OR" : "EN"});
      var fx = function(v, q){ return 100 * q * (tT ? fT(v, e) * s.b : fP(v, e) * s.a); }, xv = tT ? t1 : p1, lim = tT ? 90 : 14, xh = on ? Math.max(t < 12.2 ? t1 : 70, 0) : lim;
      if (!on) M.courbe(ctx, function(v){ return fx(v, 1); }, A, 0, lim, s.q < 0.97 ? M.pale(ctx, "BL", 0.55) : "BL", s.q < 0.97 ? 1.8 : 2.8, s.q < 0.97 ? [5, 4] : null, 240); else M.courbe(ctx, function(v){ return fx(v, 1); }, A, 0, xh, "BL", 2.8, null, 240);
      if (s.q < 0.97) M.courbe(ctx, function(v){ return fx(v, tT ? (garde(v) > 1e-9 ? Math.min(1, fol / garde(v)) : 1) : s.q); }, A, on ? t1 : 0, on ? 70 : lim, "RO", 2.8, null, 240);
      var opt = tT ? e.T : e.pH, yo = fx(opt, 1); if (!on || t > 6.2){ M.line(ctx, [[A.X(opt), A.B], [A.X(opt), A.Y(yo)]], "GR", 1.2, [4, 4]); if (s.q > 0.9 || on) M.T(ctx, tT ? opt + " °C" : "pH " + opt, A.X(opt) + (opt > lim * 0.7 ? -12 : 14), Math.max(A.T + 6, A.Y(yo) + 4), {s:16, c:tT ? "OR" : "EN", a:opt > lim * 0.7 ? "right" : "left"}); }
      var py = A.Y(100 * s.act), px = A.X(xv); M.line(ctx, [[px, A.B], [px, py]], tT ? "OR" : "EN", 1.6); if (on || an) M.pt(ctx, px, py, s.q < 0.9 ? "RO" : "BL", 6.5); else M.poi(ctx, px, py, s.q < 0.9 ? "RO" : "BL", 8, T0);
      M.leg(ctx, W, H - 20, [["activité", "BL"], ["température", "OR"], ["site actif", "VE"]], mob ? 15 : 16); V.end();
      ro.set(0, pc(s.act)); ro.set(1, pc(s.a)); ro.set(2, pc(s.b)); ro.set(3, on && t < 18.6 ? "?" : pc(fol));
      nt(s.q < 0.5 ? "Après 5 min trop au chaud, il ne reste que " + pc(fol) + " de l'activité à " + e.T + " °C : la dénaturation est irréversible. « Nouvelle enzyme » pour recommencer." : t1 > e.T + 4 ? "Au-dessus de l'optimum, l'agitation casse les liaisons qui tiennent la chaîne repliée : l'enzyme se dénature." : Math.abs(p1 - e.pH) > e.w * 0.8 ? "Loin du pH optimal, la charge de certains acides aminés change : le site actif se déforme et l'activité chute." : t1 < e.T - 12 ? "Le froid ralentit les molécules : l'activité baisse, mais l'enzyme est intacte et repart si on la réchauffe." : s.q < 0.97 ? "Une partie des enzymes s'est dépliée pendant 5 min de chauffage : il reste " + pc(fol) + " de l'activité à " + e.T + " °C. « Nouvelle enzyme » pour recommencer." : "Le substrat (orange) entre dans le site actif (vert), il est coupé, et l'enzyme ressort intacte. Chaque perle = un acide aminé.", s.q < 0.5 || t1 > e.T + 4 ? "warn" : ""); }
    k.draw(function(){ render(0); });
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; f = 0.3; } drive(demo.t); } else { if (an){ an.t += dt; var a = an; t1 = va(a.t, [[0, a.a], [1.6, a.h], [3, a.h], [5, a.b]]); tp.set(Math.round(t1)); fol = Math.min(fol, garde(a.t > 1.6 ? a.h : t1)); if (a.t > 5) an = null; } else t1 = +tp.value; p1 = +ph.value; fol = Math.min(fol, garde(t1)); } render(dt); }).play(); drive(0);
  }
});
})();
/* </v8 b4-c04-tph> */

/* <v8 b4-c04-substrat> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « labo épuré » : une cuve de saccharase en gros plan ; chaque enzyme coupe un sucre à la fois, et la courbe plafonne quand toutes sont prises */
var H = 620, VI = "#6236c4", BL = "#1a5fa8", OR = "#e08a1e", OT = "#a85a00";
SFA.sim({
  id:"b4-c04-substrat", ch:"c04", tag:"Classique · saturation",
  titre:"Plus de substrat : la vitesse sature",
  resume:"Une enzyme coupe un sucre à la fois. Mets-en dix fois plus : la vitesse n'est même pas doublée, parce que toutes les enzymes sont déjà occupées.",
  but:"Glisse le point sur la courbe (ou touche la cuve pour ajouter du sucre) : les enzymes se remplissent une à une, puis la vitesse plafonne. Ajoute ensuite de l'enzyme et regarde le plafond monter.",
  aRetenir:"Quand on ajoute du substrat, la vitesse augmente, puis plafonne : tous les sites actifs sont occupés, l'enzyme est saturée. Ce plafond (la vitesse maximale V<sub>max</sub>) est proportionnel à la quantité d'enzyme ; l'enzyme ressort intacte de chaque réaction. Pour aller plus loin : v = V<sub>max</sub>·[S] ÷ (K<sub>m</sub> + [S]), et K<sub>m</sub> est la concentration qui donne la moitié du plafond.",
  piege:"Doubler le substrat ne double pas la vitesse (sauf s'il y en a très peu). Pour relever le plafond, il faut plus d'enzyme, pas plus de substrat. Valeurs d'exemple ; peu de molécules dessinées et réaction très ralentie, pour qu'on puisse suivre chaque enzyme.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 27, T0 = 0, G = {}, drag = false, sn = 0, P = 0, POS = [], SP = {};
    var s = k.slider("Saccharose (le substrat)", 0, 100, 1, 10, "mmol/L", stop), e = k.slider("Quantité d'enzyme", 1, 10, 1, 4, "unités", stop), km = k.slider("Km : donne la moitié du plafond", 1, 50, 1, 10, "mmol/L", stop);
    var demo = D.demo(k, function(){ km.set(10); drive(0); POS = []; });
    k.button("10 fois plus de sucre", function(){ stop(); s.set(Math.min(100, Math.max(1, +s.value) * 10)); }); k.button("2 fois plus d'enzyme", function(){ stop(); e.set(Math.min(10, 2 * e.value)); });
    var ro = k.readouts(["Vitesse", "Plafond (vitesse maximale)", "Enzymes occupées", "Moitié du plafond à"]), nt = D.note(k), v = {S:10, e:4};
    function stop(){ if (demo.on){ demo.stop(); s.set(Math.round(v.S)); e.set(Math.round(v.e)); } }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    function drive(t){ v = {S:va(t, [[7.5, 10], [10, 100]]), e:t < 15.9 ? 4 : 8}; s.set(Math.round(v.S)); e.set(v.e); }
    function mod(){ var K = +km.value, o = v.S / (K + v.S), M = 10 * v.e; return {K:K, o:o, M:M, v:M * o, n:Math.round(2 * v.e)}; }
    var TI = [[0, null], [3.3, [["4 enzymes sur 8 ", VI], ["travaillent"]], ["vitesse : 20 µmol/min"]], [7.3, [["On met 10 fois plus de sucre"]], [""]], [10.2, [["Même pas "], ["2 fois plus vite", BL]], ["36 µmol/min au lieu de 20 : presque toutes sont prises", "36 µmol/min au lieu de 20"]],
      [15.6, [["On double les enzymes"]], [""]], [18, [["Cette fois, "], ["2 fois plus vite", BL]], ["73 µmol/min : le plafond a doublé aussi"]], [22, [["Non : "], ["elles sont déjà occupées", VI]], ["enzymes saturées : il en faut plus, pas plus de sucre", "saturées : il faut plus d'enzymes"]]];
    c.pointer(function(type, q){ var p = V.pt(q), A = G.A; if (!A) return; var h = p.x > A.L - 16 && p.x < A.R + 16 && p.y > A.T - 14 && p.y < A.B + 26, cu = D.inBox(G.cu, p);
      if (type === "move"){ c.cv.style.cursor = h ? "ew-resize" : cu ? "pointer" : "default"; return; } if (type === "down"){ drag = h; if (cu){ stop(); s.set(Math.min(100, +s.value + 10)); G.pl = 1; } } if (drag && (type === "down" || type === "drag")){ stop(); s.set(D.clamp(Math.round(A.ix(p.x)), 0, 100)); } if (type === "up") drag = false; });
    c.cv.style.touchAction = "pan-y";
    /* ---- une enzyme en volume, avec sa fente à deux alvéoles ; image gardée en mémoire ---- */
    var A1 = [-0.33, -0.46], A2 = [0.35, -0.46], RA = 0.355;
    function corps(x, R, d){ x.beginPath(); for (var i = 0; i <= 72; i++){ var a = i / 72 * 6.2832, r = R * (1 + 0.05 * Math.sin(2 * a + 0.9) + 0.045 * Math.sin(3 * a + 0.4) + 0.02 * Math.sin(5 * a)) + (d || 0); x[i ? "lineTo" : "moveTo"](r * Math.cos(a), r * 0.95 * Math.sin(a)); } x.closePath(); }
    function enz(R, occ){ var r = Math.round(R * 2) / 2, kk = r + "/" + occ, w, x, z = 2.4, cv; if (SP[kk]) return SP[kk]; if (++sn > 400){ SP = {}; sn = 0; } cv = document.createElement("canvas"); w = Math.ceil(r * 2.9); cv.width = cv.height = w * z; x = cv.getContext("2d"); x.scale(z, z); x.translate(w / 2, w / 2);
      var a = occ ? ["#9a7bea", "#6a43cf", "#43249a"] : ["#d6cdf2", "#b3a5e0", "#8c7cc4"]; corps(x, r); x.fillStyle = D.rad(x, -r * 0.35, -r * 0.1, r * 0.05, r * 1.35, [[0, a[0]], [0.55, a[1]], [1, a[2]]]); x.fill(); x.globalCompositeOperation = "source-atop";
      x.save(); x.filter = "blur(" + r * 0.07 + "px)"; x.strokeStyle = "rgba(30,10,80,.34)"; x.lineWidth = r * 0.16; corps(x, r, r * 0.02); x.stroke(); x.fillStyle = "rgba(255,255,255,.34)"; x.beginPath(); x.ellipse(-r * 0.42, r * 0.12, r * 0.30, r * 0.16, -0.5, 0, 6.2832); x.fill(); x.restore();
      [A1, A2].forEach(function(q){ x.beginPath(); x.arc(q[0] * r, q[1] * r, RA * r * 1.2, 0, 6.2832); x.fillStyle = occ ? "rgba(36,14,92,.42)" : "rgba(60,40,120,.30)"; x.fill(); }); x.globalCompositeOperation = "destination-out"; x.fillStyle = "#000"; [A1, A2].forEach(function(q){ x.beginPath(); x.arc(q[0] * r, q[1] * r, RA * r, 0, 6.2832); x.fill(); }); x.fillRect(-0.14 * r, -1.4 * r, 0.30 * r, 1.02 * r); x.beginPath(); x.moveTo(-1.5 * r, -1.5 * r); x.lineTo(1.5 * r, -1.5 * r); x.lineTo(1.5 * r, -0.50 * r); x.quadraticCurveTo(1.0 * r, -0.64 * r, 0.62 * r, -0.66 * r); x.lineTo(-0.60 * r, -0.66 * r); x.quadraticCurveTo(-1.0 * r, -0.64 * r, -1.5 * r, -0.50 * r); x.fill();
      return (SP[kk] = {cv:cv, w:w}); }
    /* sucre : glucose (six côtés) et fructose (cinq côtés) */
    function sucre(x, px, py, r, n, rot, al){ x.save(); x.globalAlpha *= al == null ? 1 : al; x.translate(px, py); x.rotate(rot); x.beginPath(); for (var i = 0; i < n; i++){ var a = (i + (n === 5 ? 0.25 : 0)) / n * 6.2832; x[i ? "lineTo" : "moveTo"](r * Math.cos(a), r * Math.sin(a)); } x.closePath(); x.lineJoin = "round"; x.fillStyle = D.rad(x, -r * 0.35, -r * 0.4, 0, r * 1.5, n === 6 ? [[0, "#ffd79a"], [0.5, "#eb9a34"], [1, "#b86a10"]] : [[0, "#ffc3a0"], [0.5, "#e2703a"], [1, "#a8431a"]]); x.fill(); x.strokeStyle = n === 6 ? "#a65e0c" : "#98390f"; x.lineWidth = Math.max(1, r * 0.13); x.stroke(); x.restore(); }
    function paire(x, px, py, r, rot, al){ var d = r * 0.98, cs = Math.cos(rot), sn = Math.sin(rot); x.save(); x.globalAlpha *= al; x.strokeStyle = "#8a4b12"; x.lineWidth = Math.max(1.4, r * 0.3); x.beginPath(); x.moveTo(px - d * cs * 0.5, py - d * sn * 0.5); x.lineTo(px + d * cs * 0.5, py + d * sn * 0.5); x.stroke(); sucre(x, px - d * cs, py - d * sn, r, 6, rot); sucre(x, px + d * cs, py + d * sn, r, 5, rot + 3.1416); x.restore(); }
    function vdc(i){ var r = 0, f = 0.5; i++; while (i > 0){ r += f * (i & 1); i >>= 1; f /= 2; } return r; }
    var rnd = B4.rng(11), SU = [], OF = [], AN = [], i; for (i = 0; i < 52; i++) SU.push([rnd(), rnd(), rnd() * 6.28, 0.6 + rnd() * 0.8]); for (i = 0; i < 20; i++){ OF.push(vdc(i)); AN.push((rnd() - 0.5) * 0.7); }
    /* sucres libres : points répartis au plus loin les uns des autres */
    (function(){ var L = [], j, b, bd, q, d; while (L.length < 52){ b = null; bd = -1; for (j = 0; j < 14; j++){ q = [rnd(), rnd()]; d = 9; L.forEach(function(p){ d = Math.min(d, Math.hypot((p[0] - q[0]) * 1.5, p[1] - q[1])); }); if (d > bd){ bd = d; b = q; } } L.push(b); } L.forEach(function(p, i){ SU[i][0] = p[0]; SU[i][1] = p[1]; }); })();
    function render(dt){ var ctx = c.ctx, W = V.begin(), mob = W < 420, n = D.dk(ctx), on = demo.on, t = demo.t, h = D.titre(t, TI), m = mod(), j, ve = D.fx(m.v, 1).replace(/,0$/, "");
      /* question sur deux lignes, puis bandeau */
      if (on && !h[1]){ D.card(ctx, 10, 10, W - 20, 72); ctx.save(); ctx.globalAlpha = D.u(t, 0, 0.3); D.T(ctx, "10 fois plus de sucre :", 24, 32, {s:mob ? 22 : 25, w:800, a:"left"}); D.T(ctx, "coupé 10 fois plus vite ?", 24, 61, {s:mob ? 22 : 25, w:800, a:"left"}); ctx.restore(); }
      else if (on){ if (h[2][0]) D.head(ctx, W, h[1], h[2], null, D.u(t, h[0], h[0] + 0.3)); else { D.card(ctx, 10, 10, W - 20, 72); D.seg(ctx, h[1], 24, 47, mob ? 21 : 26, "left"); } }
      else D.head(ctx, W, [["Vitesse : "], [ve + " µmol/min", BL]], m.o === 0 ? ["sans sucre, aucune réaction"] : m.o < 0.3 ? ["peu de sucre : la plupart des enzymes attendent"] : m.o < 0.8 ? [D.fx(m.o * 100, 0) + " % des enzymes sont occupées à chaque instant", D.fx(m.o * 100, 0) + " % des enzymes sont occupées"] : ["presque saturées : " + D.fx(m.o * 100, 0) + " % des enzymes sont déjà occupées", D.fx(m.o * 100, 0) + " % des enzymes sont occupées"]);
      /* cuve de verre */
      var x0 = 14, x1 = W - 14, y0 = 94, y1 = 392, N = 2 * Math.round(v.e), o = m.o, sp = o > 0 ? 1 / (1.9 / o) : 0; G.cu = [x0, y0, x1, y1]; P += (dt || 0) * sp;
      D.raw(ctx, function(){ ctx.save(); if (!n){ ctx.shadowColor = "rgba(15,27,45,.18)"; ctx.shadowBlur = 16; ctx.shadowOffsetY = 5; } D.rr(ctx, x0, y0, x1 - x0, y1 - y0, 20); ctx.fillStyle = n ? "#22334d" : "#eef4fa"; ctx.fill(); ctx.restore(); D.rr(ctx, x0 + 7, y0 + 7, x1 - x0 - 14, y1 - y0 - 14, 14); ctx.fillStyle = n ? D.lin(ctx, 0, y0, 0, y1, [[0, "#152843"], [1, "#0e1c31"]]) : D.lin(ctx, 0, y0, 0, y1, [[0, "#f4fafe"], [1, "#d3e6f5"]]); ctx.fill();
        ctx.save(); ctx.clip(); ctx.fillStyle = n ? "#22334d" : "#fbfdff"; ctx.fillRect(x0, y0, x1 - x0, 36); ctx.fillStyle = n ? "rgba(140,190,240,.35)" : "rgba(70,130,185,.30)"; ctx.fillRect(x0, y0 + 36, x1 - x0, 2); ctx.restore(); D.rr(ctx, x0 + 0.6, y0 + 0.6, x1 - x0 - 1.2, y1 - y0 - 1.2, 20); ctx.strokeStyle = n ? "#5b7599" : "#9db4cc"; ctx.lineWidth = 1.4; ctx.stroke(); D.rr(ctx, x0 + 7, y0 + 7, x1 - x0 - 14, y1 - y0 - 14, 14); ctx.strokeStyle = n ? "#3d5473" : "#c3d3e3"; ctx.stroke(); });
      /* disposition : la grille qui donne les plus grandes enzymes */
      var bx = x0 + 14, by = y0 + 44, bw = x1 - x0 - 28, bh = y1 - y0 - 54, best = 0, co = 4; for (j = 1; j <= N; j++){ var r0 = Math.ceil(N / j), q = Math.min(bw / j, bh / r0 * 0.92); if (q > best){ best = q; co = j; } } var li = Math.ceil(N / co), R = Math.min(best * 0.415, 62), rs = R * 0.315;
      var ray = 1 - Math.exp(-(dt || 0) * 7); for (j = 0; j < N; j++){ var l = Math.floor(j / co), nl = l === li - 1 ? N - co * (li - 1) : co, X = bx + bw * ((j % co) + 0.5 + (co - nl) / 2) / co, Y = by + bh * (l + 0.56) / li; if (!POS[j]) POS[j] = {x:X, y:Y, R:dt && POS.length && j >= 1 && T0 > 0.5 ? 2 : R, al:T0 > 0.5 && POS.length ? 0 : 1}; var z = POS[j]; z.x += (X - z.x) * ray; z.y += (Y - z.y) * ray; z.R += (R - z.R) * ray; z.al = Math.min(1, z.al + (dt || 0) * 3); } POS.length = N;
      D.raw(ctx, function(){ ctx.save(); D.rr(ctx, x0 + 7, y0 + 38, x1 - x0 - 14, y1 - y0 - 45, 12); ctx.clip();
        /* sucres libres : leur nombre suit la concentration */
        var ns = v.S * 0.3; for (j = 0; j < SU.length; j++){ var a = D.clamp(ns - j, 0, 1); if (a <= 0) break; var u = SU[j], sx = bx + 8 + (bw - 16) * u[0], sy = by + 8 + (bh - 14) * u[1]; POS.forEach(function(z){ var dx = sx - z.x, dy = sy - z.y, d = Math.hypot(dx, dy) || 1, m = z.R * 1.28; if (d < m){ sx += dx / d * (m - d); sy += dy / d * (m - d); } }); sx = D.clamp(sx + 6 * Math.sin(T0 * 0.5 * u[3] + u[2]), bx, bx + bw); sy = D.clamp(sy + 5 * Math.cos(T0 * 0.43 * u[3] + u[2]), by + 4, by + bh); paire(ctx, sx, sy, Math.max(5, rs * 0.72), u[2] + T0 * 0.3 * u[3], a); }
        /* enzymes : occupées pendant la part o de leur cycle */
        POS.forEach(function(z, j){ var u = (P + OF[j]) % 1, busy = o > 0 && u < o, b = busy ? u / o : 0, an = AN[j] + 0.08 * Math.sin(T0 * 0.9 + j * 2), r = z.R, im = enz(r, busy ? 1 : 0); ctx.save(); ctx.globalAlpha *= z.al; ctx.translate(z.x, z.y); ctx.rotate(an); ctx.save(); ctx.shadowColor = n ? "rgba(0,0,0,.5)" : "rgba(40,20,100,.28)"; ctx.shadowBlur = 8; ctx.shadowOffsetY = 4; ctx.drawImage(im.cv, -im.w / 2, -im.w / 2, im.w, im.w); ctx.restore();
          if (busy){ var ar = D.ease(D.u(b, 0, 0.16)), cu = D.ease(D.u(b, 0.55, 0.64)), de = D.ease(D.u(b, 0.78, 1)), al = Math.min(1, b * 12) * (1 - D.u(b, 0.94, 1)), dx = r * 0.9 * (1 - ar), dy = -r * 1.1 * (1 - ar) - r * 1.15 * de, rr = r * 0.325;
            if (cu < 0.5){ ctx.save(); ctx.globalAlpha *= al; ctx.strokeStyle = "#8a4b12"; ctx.lineWidth = rr * 0.34; ctx.beginPath(); ctx.moveTo((A1[0] + 0.1) * r + dx, A1[1] * r + dy); ctx.lineTo((A2[0] - 0.1) * r + dx, A2[1] * r + dy); ctx.stroke(); ctx.restore(); }
            sucre(ctx, A1[0] * r + dx - r * (0.05 * cu + 0.45 * de), A1[1] * r + dy, rr, 6, -0.9 * de, al); sucre(ctx, A2[0] * r + dx + r * (0.05 * cu + 0.45 * de), A2[1] * r + dy, rr, 5, 3.1416 + 0.9 * de, al);
            if (cu > 0 && b < 0.76){ ctx.strokeStyle = "rgba(255,255,255," + 0.95 * (1 - D.u(b, 0.64, 0.76)) + ")"; ctx.lineWidth = Math.max(2, r * 0.07); ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(0.01 * r, -r * 0.92); ctx.lineTo(0.01 * r, -r * 0.1); ctx.stroke(); } } ctx.restore(); }); ctx.restore(); });
      /* étiquettes dans la cuve */
      var oc = N * o, ocs = Math.abs(oc - Math.round(oc)) < 0.05 ? D.fx(oc, 0) : "≈ " + D.fx(oc, 0); D.T(ctx, (mob ? "prises : " : "occupées : ") + ocs + " sur " + N, x0 + 20, y0 + 23, {s:mob ? 13.5 : 15, w:800, a:"left", c:VI}); D.T(ctx, "sucre : " + D.fx(v.S, 0) + " mmol/L", x1 - 20, y0 + 23, {s:mob ? 13.5 : 15, w:800, a:"right", c:OT});
      /* courbe */
      D.card(ctx, 10, 402, W - 20, H - 412); var A = G.A = D.plot(ctx, {L:54, R:W - 32, T:444, B:H - 44, x0:0, x1:100, y0:0, y1:105, xt:[0, 20, 40, 60, 80, 100].map(function(q){ return [q, "" + q]; }), yt:[0, 50, 100].map(function(q){ return [q, "" + q]; })}); D.T(ctx, "vitesse (µmol/min)", 24, 421, {s:14, w:800, c:BL, a:"left"}); D.T(ctx, "saccharose (mmol/L)", W - 26, H - 20, {s:13.5, w:700, c:D.MUT, a:"right"});
      function cb(M, x1, col, w, da){ var L = [], x; for (x = 0; x < x1; x += 0.5) L.push([A.X(x), A.Y(M * x / (m.K + x))]); L.push([A.X(x1), A.Y(M * x1 / (m.K + x1))]); if (L.length > 1) D.line(ctx, L, col, w, da); }
      var vu = on && t < 15.6 ? Math.max(10, v.S) : 100, pl = on ? D.u(t, 10.6, 11.4) : 1, ym = A.Y(m.M); if (on && t > 15.8) D.raw(ctx, function(){ cb(40, 100, n ? "#3c5579" : "#b8cbe2", 2.4); });
      if (pl > 0){ ctx.save(); ctx.globalAlpha = pl; D.line(ctx, [[A.L, ym], [A.R, ym]], VI, 1.8, [6, 5]); D.T(ctx, "plafond : " + D.fx(m.M, 0), A.L + 10, ym - 11, {s:14, w:800, c:VI, a:"left", halo:true}); ctx.restore(); } cb(m.M, vu, BL, 3.4);
      if (!on && m.K <= 100){ D.line(ctx, [[A.X(m.K), A.B], [A.X(m.K), A.Y(m.M / 2)]], D.MUT, 1.2, [3, 4]); if (A.X(m.K) - A.L > 28 && A.B - A.Y(m.M / 2) > 24) D.T(ctx, "Km", A.X(m.K) - 5, A.B - 9, {s:13, w:800, c:D.MUT, a:"right"}); }
      var px = A.X(v.S), py = A.Y(m.v); D.line(ctx, [[px, A.B], [px, py]], OT, 1.6, [3, 4]); if (!on) D.appel(ctx, px, py, 9, BL, T0); D.dot(ctx, px, py, BL, 8); var dr = px > A.R - 60; if (!on || t > 3.3) D.T(ctx, D.fx(m.v, 0), px + (dr ? -8 : 15), Math.min(A.B - 13, py + (dr ? 20 : 15)), {s:16, w:800, c:BL, a:dr ? "right" : "left", halo:true}); V.end();
      var q1 = on && t < 3.3; ro.set(0, q1 ? "?" : ve + " µmol/min"); ro.set(1, on && t < 10.6 ? "?" : D.fx(m.M, 0) + " µmol/min"); ro.set(2, q1 ? "?" : ocs + " sur " + N + " (" + D.fx(o * 100, 0) + " %)"); ro.set(3, on && t < 10.6 ? "?" : D.fx(m.K, 0) + " mmol/L (Km)");
      nt((o === 0 ? "Aucun sucre : toutes les enzymes sont libres." : o < 0.3 ? "Peu de sucre : les enzymes passent leur temps à attendre. Ici, ajouter du sucre accélère presque en proportion." : o < 0.8 ? "Une enzyme pâle attend un sucre ; une enzyme foncée en coupe un. Plus il y a de sucre, moins elles attendent." : "Presque toutes sont occupées : ajouter du sucre ne change presque plus rien. Seule plus d'enzyme relève le plafond.") + " Saccharose → glucose (six côtés) + fructose (cinq côtés) ; l'enzyme ressort intacte.", o >= 0.8 ? "ok" : ""); }
    k.draw(function(){ if (!demo.on) v = {S:+s.value, e:+e.value}; render(0); });
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; POS = []; } drive(demo.t); } else { v.S += D.clamp(s.value - v.S, -dt * 90, dt * 90); v.e = +e.value; } render(dt); }).play(); drive(0);
  }
});
})();
/* </v8 b4-c04-substrat> */

/* <v8 b4-c04-inhib> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « schéma 2D » : une enzyme en grand, son substrat, et l'ibuprofène qui prend la place ; à droite, le nerf que le messager de la douleur vient exciter */
var H = 620, VE = "#0f8a62", VT = "#0f7a5c", OR = "#e0781a", OT = "#a85a00", RO = "#c8372d", GR = "#7b8798";
SFA.sim({
  id:"b4-c04-inhib", ch:"c04", tag:"Inhibition · médicament",
  titre:"L'inhibiteur compétitif : un faux substrat",
  resume:"L'ibuprofène ressemble au substrat d'une enzyme qui fabrique un messager de la douleur : il prend sa place, et moins de messagers partent vers le nerf. Ajoute du substrat et regarde qui gagne.",
  but:"Glisse les deux réglettes sous le dessin : plus d'ibuprofène, puis plus de substrat. Qui occupe le site actif ? Change ensuite de type d'inhibiteur : celui qui se fixe ailleurs ne se laisse pas chasser.",
  aRetenir:"Un inhibiteur compétitif ressemble au substrat : il occupe le site actif sans être transformé, et la réaction ralentit. Un excès de substrat le chasse : la vitesse maximale est retrouvée. Un inhibiteur non compétitif se fixe ailleurs et déforme l'enzyme : ajouter du substrat n'y change rien. Pour aller plus loin : avec un compétitif, K<sub>m</sub>′ = K<sub>m</sub>(1 + [I]/K<sub>i</sub>) et V<sub>max</sub> ne change pas ; avec un non compétitif, c'est V<sub>max</sub> qui baisse.",
  piege:"Ne confonds pas inhibition et dénaturation : ici l'enzyme garde sa forme et se remet au travail dès que l'inhibiteur part. Valeurs d'exemple (K<sub>m</sub> = 10 µmol/L), molécules simplifiées. Ce modèle explique un mécanisme, il ne dit rien des doses.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 26, T0 = 0, G = {}, drag = null, KM = 10, NE = 15;
    var ty = k.seg("L'inhibiteur se fixe", [["c", "dans le site actif (compétitif)"], ["n", "ailleurs (non compétitif)"]], "c", stop);
    var s = k.slider("Substrat", 0, 100, 1, 20, "µmol/L", stop), I = k.slider("Inhibiteur", 0, 50, 1, 20, "µmol/L", stop), ki = k.slider("Ki (petit Ki = inhibiteur puissant)", 2, 50, 1, 10, "µmol/L", stop);
    var demo = D.demo(k, function(){ ty.set("c"); ki.set(10); drive(0); cur = null; M = []; });
    k.button("Beaucoup de substrat", function(){ stop(); s.set(100); }); k.button("Sans inhibiteur", function(){ stop(); I.set(0); });
    var ro = k.readouts(["Messagers sans inhibiteur", "Messagers avec", "Freinage", "Enzymes bloquées"]), nt = D.note(k), v = {S:20, I:0}, ph = 0, M = [], PU = [], prev = null, big = {k:"F", u:0}, cur = null, pt = 0, LB = {};
    function stop(){ if (demo.on){ demo.stop(); s.set(Math.round(v.S)); I.set(Math.round(v.I)); } }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    function drive(t){ v = {S:va(t, [[14.8, 20], [16.4, 100], [20.6, 100], [21.3, 20]]), I:va(t, [[7.3, 0], [8.8, 20]])}; s.set(Math.round(v.S)); I.set(Math.round(v.I)); [8.5, 16.5, 21].forEach(function(z){ if (pt < z && t >= z) cur = null; }); pt = t; }
    /* part du temps au travail (w), bloquée (b), libre (f) */
    function mod(){ var x = v.S / KM, y = v.I / ki.value, w0 = x / (1 + x), w, b; if (ty.value === "c"){ w = x / (1 + x + y); b = y / (1 + x + y); } else { b = y / (1 + y); w = w0 * (1 - b); } return {w0:w0, w:w, b:b, f:1 - w - b, h:w0 > 0 ? 1 - w / w0 : b}; }
    function compte(m){ var L = [m.w, m.b, m.f].map(function(q){ return q * NE; }), R = L.map(function(q){ return Math.floor(q + 1e-6); }), r = NE - R[0] - R[1] - R[2], o = [0, 1, 2].sort(function(a, b){ return (L[b] - R[b]) - (L[a] - R[a]); }), i; for (i = 0; i < r; i++) R[o[i]]++; return R; }
    /* ordre des étapes de la grande enzyme : mêmes parts que le modèle, bloquée par longues périodes */
    function ordre(R){ var a = R.slice(), g = a[0]; while (a[1]){ g = (function p(x, y){ return y ? p(y, x % y) : x; })(a[0] || a[1], (function p(x, y){ return y ? p(y, x % y) : x; })(a[1], a[2] || a[1])); break; } if (!a[1]) g = (function p(x, y){ return y ? p(y, x % y) : x; })(a[0] || a[2], a[2] || a[0]); g = Math.max(1, g); var gr = Math.min(g, 3), L = [], i, j; for (i = 0; i < gr; i++){ var n = [0, 1, 2].map(function(z){ return Math.floor(a[z] * (i + 1) / gr) - Math.floor(a[z] * i / gr); }); for (j = 0; j < n[1]; j++) L.push("B"); for (j = 0; j < n[0]; j++) L.push("W"); for (j = 0; j < n[2]; j++) L.push("F"); } return L; }
    var TI = [[0, null], [3.4, [["La douleur a "], ["un messager", RO]], ["cette enzyme le fabrique, le nerf le reçoit"]], [7.2, [["L'ibuprofène arrive", OT]], null], [9.6, [["40 %", OT], [" de messagers en moins"]], ["il bouche 6 enzymes sur 15, sans être transformé", "il bouche 6 enzymes sur 15"]],
      [14.7, [["On ajoute du vrai substrat", VT]], null], [16.8, [["Le vrai "], ["chasse le faux", VT]], ["2 enzymes sur 15 encore bouchées, au lieu de 6", "2 bouchées sur 15, au lieu de 6"]], [20.6, [["L'ibuprofène "], ["prend la place", OT]], ["moins de messagers vers le nerf : moins de douleur", "moins de messagers, moins de douleur"]]];
    c.pointer(function(type, q){ var p = V.pt(q), g = G.g, z = null; if (!g) return; ["S", "I"].forEach(function(n, i){ if (p.x > g[0] - 18 && p.x < g[1] + 18 && Math.abs(p.y - g[2 + i]) < 14) z = n; });
      if (type === "move"){ c.cv.style.cursor = z ? "ew-resize" : "default"; return; } if (type === "down") drag = z; if (drag && (type === "down" || type === "drag")){ stop(); var u = D.clamp((p.x - g[0]) / (g[1] - g[0]), 0, 1); if (drag === "S") s.set(Math.round(u * 100)); else I.set(Math.round(u * 50)); } if (type === "up") drag = null; });
    c.cv.style.touchAction = "pan-y";
    /* ---- dessins (unités : R = 1 pour l'enzyme) ---- */
    function trait(x, P, col, w){ x.strokeStyle = col; x.lineWidth = w; x.lineCap = x.lineJoin = "round"; x.beginPath(); P.forEach(function(p, i){ x[i ? "lineTo" : "moveTo"](p[0], p[1]); }); x.stroke(); }
    function bout(x, r, col){ D.disc(x, 0, 0, r, D.shade(col, -0.34)); D.disc(x, 0, 0, r * 0.72, D.shade(col, 0.12)); }
    /* même bout rond (la partie acide) chez le vrai et le faux : c'est lui qui se loge au fond du site actif */
    var CH = [[0, 0], [-0.13, -0.20], [-0.02, -0.38], [-0.17, -0.56], [-0.08, -0.76], [0.10, -0.80], [0.19, -0.62], [0.10, -0.44], [0.21, -0.27]];
    function vrai(x, px, py, R, rot, al, pr){ x.save(); x.globalAlpha *= al; x.translate(px, py); x.rotate(rot); var P = CH.map(function(p){ return [p[0] * R, p[1] * R]; }), col = pr ? D.mix(VE, RO, pr) : VE; trait(x, P, D.shade(col, -0.34), R * 0.145); trait(x, P, D.shade(col, 0.06), R * 0.095);
      if (pr > 0){ x.globalAlpha *= pr; x.beginPath(); for (var i = 0; i < 5; i++){ var a = i / 5 * 6.2832 - 1.57; x[i ? "lineTo" : "moveTo"](0.04 * R + 0.185 * R * Math.cos(a), -0.5 * R + 0.185 * R * Math.sin(a)); } x.closePath(); x.fillStyle = "#f08a7e"; x.fill(); x.strokeStyle = D.shade(RO, -0.25); x.lineWidth = R * 0.035; x.stroke(); x.globalAlpha /= pr; } bout(x, R * 0.115, col); x.restore(); }
    function faux(x, px, py, R, rot, al){ x.save(); x.globalAlpha *= al; x.translate(px, py); x.rotate(rot); var cn = D.shade(OR, -0.34), i, a; trait(x, [[0, 0], [0, -0.22 * R]], cn, R * 0.145); trait(x, [[0, -0.6 * R], [0, -0.80 * R], [-0.15 * R, -0.92 * R]], cn, R * 0.145); trait(x, [[0, -0.80 * R], [0.15 * R, -0.92 * R]], cn, R * 0.145); trait(x, [[0, 0], [0, -0.22 * R]], OR, R * 0.095); trait(x, [[0, -0.6 * R], [0, -0.80 * R], [-0.15 * R, -0.92 * R]], OR, R * 0.095); trait(x, [[0, -0.80 * R], [0.15 * R, -0.92 * R]], OR, R * 0.095);
      x.beginPath(); for (i = 0; i < 6; i++){ a = i / 6 * 6.2832 + 0.5236; x[i ? "lineTo" : "moveTo"](0.235 * R * Math.cos(a), -0.42 * R + 0.235 * R * Math.sin(a)); } x.closePath(); x.fillStyle = D.shade(OR, 0.34); x.fill(); x.strokeStyle = cn; x.lineWidth = R * 0.05; x.lineJoin = "round"; x.stroke(); x.beginPath(); x.arc(0, -0.42 * R, 0.12 * R, 0, 6.2832); x.lineWidth = R * 0.03; x.stroke(); bout(x, R * 0.115, OR); x.restore(); }
    function autre(x, px, py, R, al){ x.save(); x.globalAlpha *= al; x.translate(px, py); x.beginPath(); x.moveTo(0.30 * R, 0); x.lineTo(0, 0.22 * R); x.lineTo(-0.30 * R, 0); x.lineTo(0, -0.22 * R); x.closePath(); x.lineJoin = "round"; x.fillStyle = D.shade(OR, 0.1); x.fill(); x.strokeStyle = D.shade(OR, -0.34); x.lineWidth = R * 0.05; x.stroke(); x.restore(); }
    /* corps de l'enzyme : contour arrondi, fente en haut (site actif), petite encoche à gauche (autre site) ; fe = fente refermée */
    function corps(x, R, fe, al2){ var w = 0.33 * (1 - 0.62 * fe), b = 0.30; x.beginPath(); x.moveTo(w * R, -0.90 * R); x.bezierCurveTo(0.62 * R, -1.0 * R, 1.12 * R, -0.62 * R, 1.10 * R, -0.05 * R); x.bezierCurveTo(1.08 * R, 0.55 * R, 0.62 * R, 0.88 * R, 0.05 * R, 0.86 * R); x.bezierCurveTo(-0.55 * R, 0.85 * R, -1.02 * R, 0.55 * R, -1.08 * R, 0.24 * R + 0.04 * R);
      if (al2){ x.lineTo(-0.80 * R, 0.06 * R); x.lineTo(-1.09 * R, -0.16 * R); } else x.lineTo(-1.09 * R, -0.16 * R); x.bezierCurveTo(-1.08 * R, -0.66 * R, -0.62 * R, -1.0 * R, -w * R, -0.90 * R); x.bezierCurveTo(-(w + 0.03) * R, -0.5 * R, -(w + 0.02) * R, -0.2 * R, -0.15 * R, 0.02 * R + 0 * b); x.arc(0, 0.02 * R, 0.15 * R, Math.PI, 0, true); x.bezierCurveTo((w + 0.02) * R, -0.2 * R, (w + 0.03) * R, -0.5 * R, w * R, -0.90 * R); x.closePath(); }
    function avance(dt, L0){ var d = 0.95, j0, j1; if (cur && ["B", "W"].some(function(z){ return (cur.indexOf(z) < 0) !== (L0.indexOf(z) < 0); })) cur = null; if (!cur){ cur = L0; ph = 0; prev = null; } j0 = Math.floor(ph); ph += dt / d; j1 = Math.floor(ph); if (j1 !== j0){ if (ph >= cur.length){ ph -= cur.length; j1 = Math.floor(ph); } if (cur.join("") !== L0.join("") && !(cur[j0] === "B" && cur[j1] === "B")){ cur = L0; ph -= j1; } } var L = cur; var j = Math.floor(ph) % L.length, u = ph - Math.floor(ph), kk = L[j], a = j, b = j, N = L.length; if (kk === "B"){ while (L[(a - 1 + N) % N] === "B" && j - a < N) a--; while (L[(b + 1) % N] === "B" && b - j < N) b++; var all = b - a + 1 >= N; u = all ? 0.5 : (ph - Math.floor(ph) + (j - a)) / (b - a + 1); big = {k:"B", u:u, n:b - a + 1}; } else big = {k:kk, u:u, n:1};
      if (kk === "W" && u > 0.62 && prev !== j){ prev = j; M.push({u:0}); } if (kk !== "W") prev = null; M.forEach(function(q){ q.u += dt / 1.25; if (q.u >= 1) PU.push({u:0}); }); M = M.filter(function(q){ return q.u < 1; }); PU.forEach(function(q){ q.u += dt / 0.95; }); PU = PU.filter(function(q){ return q.u < 1; }); }
    var FS, FI;
    function render(dt){ var ctx = c.ctx, W = V.begin(), mob = W < 420, n = D.dk(ctx), on = demo.on, t = demo.t, h = D.titre(t, TI), m = mod(), R0 = compte(m), L = ordre(R0), comp = ty.value === "c", pc = function(q){ return D.fx(q * 100, 0) + " %"; }, i, nom = comp ? "ibuprofène" : "inhibiteur";
      if (on && !h[1]){ D.card(ctx, 10, 10, W - 20, 72); ctx.save(); ctx.globalAlpha = D.u(t, 0, 0.3); D.T(ctx, "Comment l'ibuprofène", 24, 32, {s:mob ? 22 : 25, w:800, a:"left"}); D.T(ctx, "calme-t-il la douleur ?", 24, 61, {s:mob ? 22 : 25, w:800, a:"left"}); ctx.restore(); }
      else if (on){ if (h[2]) D.head(ctx, W, h[1], h[2], null, D.u(t, h[0], h[0] + 0.3)); else { D.card(ctx, 10, 10, W - 20, 72); D.seg(ctx, h[1], 24, 47, mob ? 21 : 26, "left"); } }
      else D.head(ctx, W, v.S < 0.5 ? [["Aucun messager"]] : v.I < 0.5 ? [["Aucun frein"]] : [[pc(m.h), OT], [" de messagers en moins"]], v.S < 0.5 ? ["sans substrat, l'enzyme n'a rien à transformer"] : v.I < 0.5 ? ["seul le substrat entre dans le site actif"] : comp ? (v.S > 60 && m.h < 0.35 ? ["beaucoup de substrat : il chasse le faux"] : ["le faux substrat occupe une partie des sites actifs", "le faux occupe des sites actifs"]) : ["il se fixe ailleurs : ajouter du substrat n'y change rien", "ajouter du substrat n'y change rien"]);
      /* scène : solution, enzyme, nerf */
      var y0 = 92, y1 = 388, ex = mob ? W * 0.395 : W * 0.40, R = mob ? 92 : 108, ey = y1 - 33 - 0.87 * R, xn = W - (mob ? 36 : 66), ny = 216, x; D.card(ctx, 10, y0, W - 20, y1 - y0); avance(dt || 0, on && t > 14.7 && t < 16.5 ? cur || L : on && t >= 16.5 && t <= 20.3 ? "WWWWWWWWWWWWBBF".split("") : on && t > 20.3 && t < 21.4 ? ["B", "B", "W", "W", "F"] : on && t > 7.2 && t < 8.9 ? (cur && t < 8.5 ? cur : ["B", "B", "W", "W", "F"]) : L);
      D.raw(ctx, function(){ x = ctx;
        /* nerf : il monte vers le cerveau */
        var nc = n ? "#a08a52" : "#f2dca0", nb = n ? "#5f5230" : "#b9974a", BR = [[xn, ny - 46, xn - 2, ny - 16, xn - 27, ny - 2, 8], [xn, ny - 46, xn + 1, ny - 2, xn - 17, ny + 40, 6.5], [xn, ny - 46, xn + 3, ny - 4, xn + 14, ny + 44, 6.5]]; x.save(); D.rr(x, 11, y0 + 1, W - 22, y1 - y0 - 2, 12); x.clip(); x.lineCap = "round"; [[nb, 4], [nc, 0]].forEach(function(z){ x.strokeStyle = z[0]; x.lineWidth = 16 + z[1]; x.beginPath(); x.moveTo(xn, y0 - 20); x.lineTo(xn, ny - 44); x.stroke(); BR.forEach(function(q){ x.lineWidth = q[6] + z[1]; x.beginPath(); x.moveTo(q[0], q[1]); x.quadraticCurveTo(q[2], q[3], q[4], q[5]); x.stroke(); }); });
        PU.forEach(function(q){ var u = q.u, w = D.u(u, 0, 0.25), B0 = BR[0], a = (1 - w) * (1 - w), b = 2 * w * (1 - w), d = w * w, px = u < 0.25 ? a * B0[4] + b * B0[2] + d * B0[0] : xn, py = u < 0.25 ? a * B0[5] + b * B0[3] + d * B0[1] : D.lerp(ny - 46, y0 - 20, (u - 0.25) / 0.75), rr = u < 0.25 ? 9 : 14; x.fillStyle = D.rad(x, px, py, 0, rr, [[0, "rgba(224,52,40,1)"], [0.55, "rgba(224,52,40,.85)"], [1, "rgba(224,52,40,0)"]]); x.beginPath(); x.arc(px, py, rr, 0, 6.2832); x.fill(); });
        /* récepteur au bout du rameau */
        x.beginPath(); x.arc(xn - 37, ny - 1, 8.5, -1.25, 1.25, false); x.strokeStyle = n ? "#c9b06a" : "#8f6f22"; x.lineWidth = 5.5; x.stroke(); x.restore();
        /* molécules libres autour de l'enzyme */
        var kk = Math.round(W) + "", LP = LB[kk]; if (!LP){ LP = LB[kk] = []; var rg = B4.rng(5), g = 0, dm = 0.5 * R; while (LP.length < 11 && g++ < 4000){ if (g % 500 === 0) dm *= 0.85; var px = 42 + rg() * (xn - 112), py = y0 + 24 + rg() * (y1 - y0 - 74), q = Math.hypot((px - ex) / 1.1, (py - ey) / 0.95); if (q < R * 1.17 || px > xn - 96 && py < y0 + 46 || px > xn - 92 && Math.abs(py - ny + 14) < 52 || Math.abs(px - ex) < 0.42 * R && py < ey) continue; if (LP.every(function(z){ return Math.hypot(z[0] - px, z[1] - py) > dm; })) LP.push([px, py]); } FS = LP.filter(function(z, i){ return i % 3 !== 1; }); FI = LP.filter(function(z, i){ return i % 3 === 1; }); LP.S = FS; LP.I = FI; } FS = LP.S; FI = LP.I; var nS = v.S / 100 * (FS.length - 1) + (v.S > 0 ? 1 : 0), nI = v.I / 50 * (FI.length - 1) + (v.I > 0 ? Math.min(1, v.I / 4) : 0); function lib(P, N, f){ P.forEach(function(p, i){ var a = D.clamp(N - i, 0, 1); if (a <= 0) return; f(p[0] + 4 * Math.sin(T0 * 0.7 + i * 2.1), p[1] + 4 * Math.cos(T0 * 0.6 + i * 1.7), T0 * 0.15 * (i % 2 ? 1 : -1) + i * 1.3, a); }); }
        lib(FS, nS, function(a, b, r, al){ vrai(x, a, b, R * 0.34, r, al, 0); }); lib(FI, nI, function(a, b, r, al){ if (comp) faux(x, a, b, R * 0.34, r, al); else autre(x, a, b, R * 0.5, al); });
        /* enzyme */
        var B = big.k === "B", bl = B ? D.ease(Math.min(1, big.u * big.n * 3, (1 - big.u) * big.n * 3)) : 0, fe = comp ? 0 : bl, cA = D.mix(n ? "#3f6fb5" : "#4f86cf", n ? "#5d6879" : "#9aa5b4", bl), cB = D.mix(n ? "#2b4f87" : "#2c5f9e", n ? "#414b5b" : "#6b7788", bl), tr = 1.2 * Math.sin(T0 * 1.3); x.save(); x.translate(ex, ey + tr); x.save(); x.shadowColor = n ? "rgba(0,0,0,.5)" : "rgba(20,45,80,.25)"; x.shadowBlur = 16; x.shadowOffsetY = 6; corps(x, R, fe, !comp); x.fillStyle = D.lin(x, -R * 0.5, -R, R * 0.4, R, [[0, D.shade(cA, 0.16)], [1, cA]]); x.fill(); x.restore(); corps(x, R, fe, !comp); x.strokeStyle = cB; x.lineWidth = 3; x.lineJoin = "round"; x.stroke();
        D.T(x, "enzyme", 0.02 * R, 0.52 * R, {s:mob ? 17 : 18.5, w:800, c:"#ffffff"}); x.restore();
        /* ce qui occupe le site actif */
        var fy = ey + tr + 0.02 * R, u = big.u, e, ar; if (big.k === "W"){ ar = D.ease(D.u(u, 0, 0.26)); e = D.ease(D.u(u, 0.42, 0.56)); if (u < 0.63) vrai(x, ex + (1 - ar) * -0.5 * R, fy - (1 - ar) * 1.15 * R, R, (1 - ar) * -0.7, Math.min(1, u * 9), e); if (e > 0 && e < 1){ x.beginPath(); x.arc(ex + 0.04 * R, fy - 0.5 * R, R * (0.2 + 0.26 * e), 0, 6.2832); x.strokeStyle = "rgba(255,255,255," + (1 - e) + ")"; x.lineWidth = 3; x.stroke(); } }
        if (B){ var z = Math.min(1, u * big.n * 2.6), y = Math.min(1, (1 - u) * big.n * 2.6), q = D.ease(Math.min(z, y)), sg = z < y ? 1 : -1; if (comp) faux(x, ex + (1 - q) * 0.5 * R * sg, fy - (1 - q) * 1.15 * R, R, (1 - q) * 0.7 * sg, Math.min(1, Math.min(z, y) * 3)); else autre(x, ex - 1.10 * R - (1 - q) * 0.55 * R, fy + 0.04 * R + (1 - q) * 0.3 * R, R, Math.min(1, Math.min(z, y) * 3)); }
        /* messagers en route vers le nerf */
        M.forEach(function(q){ var u = D.ease(q.u), x0 = ex, yy = fy, x1 = xn - 40, y2 = ny + 9, mx = (x0 + x1) / 2 + 10, my = Math.min(yy, y2) - R * 1.1, a = (1 - u) * (1 - u), b = 2 * u * (1 - u), d = u * u; vrai(x, a * x0 + b * mx + d * x1, a * yy + b * my + d * y2, R * D.lerp(1, 0.34, Math.min(1, u * 1.6)), u * 1.5, 1 - D.u(q.u, 0.94, 1), 1); }); });
      D.T(ctx, "nerf", xn, ny + 66, {s:14, w:800, c:n ? "#c9b06a" : "#80631c", a:"center"}); D.arrow(ctx, xn - 22, y0 + 50, xn - 22, y0 + 18, D.MUT, 2, 8); D.T(ctx, "cerveau", xn - 31, y0 + 19, {s:13.5, w:700, c:D.MUT, a:"right"});
      /* noms : sous l'enzyme, avec leur couleur */
      var yl = y1 - 17; D.seg(ctx, [["substrat", VT], ["   messager", RO]].concat(!on || t > 7.3 ? [["   " + nom, OT]] : []), 26, yl, mob ? 13.5 : 14.5, "left", 800);
      /* carte : réglettes, quinze enzymes, messagers fabriqués */
      var yc = 398, gx = 118, gd = W - 110; D.card(ctx, 10, yc, W - 20, H - yc - 10); G.g = [gx, gd, yc + 21, yc + 47]; [["substrat", v.S, 100, VE, VT], [nom, v.I, 50, OR, OT]].forEach(function(z, i){ var y = yc + 21 + 26 * i, xx = gx + (gd - gx) * z[1] / z[2]; D.T(ctx, z[0], 24, y, {s:14, w:800, c:z[4], a:"left"}); D.raw(ctx, function(){ D.line(ctx, [[gx, y], [gd, y]], n ? "#34425a" : "#dfe5ee", 7); }); if (xx > gx + 1) D.line(ctx, [[gx, y], [xx, y]], z[3], 7); if (!on && i === 1) D.appel(ctx, xx, y, 8, z[3], T0); D.dot(ctx, xx, y, z[4], 7.5); D.T(ctx, D.fx(z[1], 0) + " µmol/L", W - 24, y, {s:14, w:800, c:z[4], a:"right"}); });
      var ys = yc + 84, wc = (W - 48) / NE, rc = Math.min(wc * 0.42, 12.5); for (i = 0; i < NE; i++){ var st = i < R0[0] ? VE : i < R0[0] + R0[1] ? OR : "#c3cbd6", xx = 24 + wc * (i + 0.5); (function(st, xx){ D.raw(ctx, function(){ var cc = n ? (st === "#c3cbd6" ? "#56647a" : D.shade(st, 0.12)) : st; ctx.fillStyle = cc; ctx.beginPath(); ctx.moveTo(xx + rc * 0.34, ys - rc * 0.86); ctx.arc(xx, ys, rc, -1.2, Math.PI + 1.2, false); ctx.lineTo(xx - rc * 0.32, ys - rc * 0.1); ctx.lineTo(xx + rc * 0.32, ys - rc * 0.1); ctx.closePath(); ctx.fill(); }); })(st, xx); }
      D.seg(ctx, [[R0[0] + " au travail", VT], ["   " + R0[1] + " bloquée" + (R0[1] > 1 ? "s" : ""), OT], ["   " + R0[2] + " libre" + (R0[2] > 1 ? "s" : ""), GR]], 24, yc + 112, 14, "left", 800); if (!mob) D.T(ctx, "15 enzymes", W - 24, yc + 112, {s:14, w:700, c:D.MUT, a:"right"});
      var vx = mob ? 74 : 128, vd = W - 72; D.T(ctx, mob ? "messagers (% du maximum)" : "messagers fabriqués (% du maximum)", 24, yc + 142, {s:14, w:800, c:RO, a:"left"}); [["sans", m.w0, "#9aa6b6", D.MUT], ["avec", m.w, RO, RO]].forEach(function(z, i){ var y = yc + 166 + 27 * i, vu = !on || t > 9.4 || i === 0; D.T(ctx, mob ? z[0] : z[0] + " inhibiteur", 24, y, {s:mob ? 14 : 13, w:800, c:z[3], a:"left"}); D.raw(ctx, function(){ D.rr(ctx, vx, y - 8, vd - vx, 16, 4); ctx.fillStyle = n ? "#223249" : "#eef1f5"; ctx.fill(); var ww = vu ? (vd - vx) * z[1] : 0; if (ww > 1){ D.rr(ctx, vx, y - 8, ww, 16, 4); ctx.fillStyle = i ? (n ? "#e2604f" : RO) : (n ? "#71809a" : "#9aa6b6"); ctx.fill(); } }); D.T(ctx, vu ? pc(z[1]) : "?", W - 24, y, {s:15, w:800, c:z[3], a:"right"}); });
      if (v.I > 0 && m.w0 - m.w > 0.06 && (!on || t > 9.4)){ var xA = vx + (vd - vx) * m.w0 - 2, xB = vx + (vd - vx) * m.w + 5; D.arrow(ctx, xA, yc + 193, xB, yc + 193, OT, 2.4, 9); } V.end();
      var q0 = on && t < 9.4; ro.set(0, pc(m.w0) + " du maximum"); ro.set(1, q0 ? "?" : pc(m.w) + " du maximum"); ro.set(2, q0 ? "?" : v.S < 0.5 ? "pas de messager" : pc(m.h)); ro.set(3, q0 ? "?" : R0[1] + " sur " + NE);
      nt(v.I < 0.5 ? "Le substrat (l'acide arachidonique) entre dans le site actif et devient une prostaglandine, un messager qui sensibilise le nerf." : comp ? "L'ibuprofène a le même bout acide que le substrat : il se loge au même endroit, mais n'est pas transformé. Puis il repart, et l'enzyme reprend son travail. Plus il y a de substrat, moins il trouve de place." : "Cet inhibiteur se fixe sur un autre site et déforme l'enzyme : le substrat ne peut plus la faire travailler. Le freinage reste de " + pc(m.h) + ", même avec beaucoup de substrat.", comp || v.I < 0.5 ? "" : "warn"); }
    k.draw(function(){ if (!demo.on) v = {S:+s.value, I:+I.value}; render(0); });
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; cur = null; M = []; } drive(demo.t); } else v = {S:+s.value, I:+I.value}; render(dt); }).play(); drive(0);
  }
});
})();
/* </v8 b4-c04-inhib> */

SFA.sim({
  id:"b4-c04-lactase", ch:"c04", tag:"Santé · original",
  titre:"Lactase et intolérance au lactose",
  resume:"Un verre de lait traverse l'intestin grêle : la lactase de la bordure en brosse coupe le lactose, le reste file au côlon où des bactéries le fermentent. Combien de lait peut-on boire ?",
  but:"Touche le verre pour choisir le volume de lait, la boîte pour ajouter des comprimés de lactase, puis « Boire ». Suis les molécules coupées et absorbées, et la courbe du lactose restant (glisse sur la courbe pour revoir un instant). Défi : trouve le volume maximal toléré.",
  aRetenir:"La lactase est une enzyme de la bordure en brosse de l'intestin grêle : elle coupe le lactose en glucose et galactose, absorbés vers le sang. Quand elle est peu active, le lactose non digéré arrive au côlon, où des bactéries le fermentent (gaz, ballonnements). L'enzyme n'est pas consommée : chaque molécule de lactase coupe des milliers de molécules de lactose, à une vitesse limitée.",
  piege:"Modèle illustratif : vitesse de la lactase et seuil de symptômes choisis pour la démonstration ; une icône = 0,5 g de lactose. Les symptômes varient beaucoup d'une personne à l'autre. Une intolérance au lactose n'est pas une allergie au lait.",
  build:function(k, S){
    var P = S.draw.palette, c = k.canvas(0, {ratio:1.12}); B4.adapt(c, 1.32, 0.86, 480);
    var vol = k.slider("Lait bu", 50, 500, 50, 250, "mL", function(){ restart(false); });
    var act = k.slider("Activité de la lactase de l'intestin", 0, 100, 5, 10, "% de la normale", function(){ restart(false); });
    var dose = k.slider("Comprimés de lactase avalés avec le lait", 0, 5, 1, 0, "", function(){ restart(false); });
    var seuil = k.slider("Seuil de symptômes de la personne", 2, 15, 1, 6, "g non digérés");
    var ro = k.readouts(["Lactose bu", "Digéré (instant choisi)", "Reste au côlon à 2 h", "Symptômes"]);
    var nt = k.note("", ""), nd = k.note("", "");
    var st = {t:0, run:false, icons:[], cut:0, parts:[], gas:[], defi:null, score:0, tot:0, geo:{}, drag:null}, rr = B4.rng(12);
    function A(){ return act.value + dose.value * 30; }
    function course(m0, a){ var vmax = 0.6 * a / 100, m = m0, pts = [[0, m]], dt = 0.5; for (var t = dt; t <= 120 + 1e-9; t += dt){ m -= vmax * m / (8 + m) * dt; if (m < 0) m = 0; pts.push([t, m]); } return pts; }
    var cur = null;
    function curve(){ var key = vol.value + "|" + A(); if (!cur || cur.key !== key){ cur = {key:key, pts:course(vol.value * 0.048, A())}; } return cur.pts; }
    function mAt(t){ var p = curve(), i = Math.max(0, Math.min(p.length - 1, Math.round(t / 0.5))); return p[i][1]; }
    function restart(play){
      var m0 = vol.value * 0.048, n = Math.round(m0 / 0.5); st.icons = []; st.parts = []; st.gas = []; st.cut = 0;
      for (var i = 0; i < n; i++){ var x0 = rr() * 0.22; st.icons.push({x:x0, x0:x0, y:0.15 + rr() * 0.7, a:rr() * 6.28, sp:0.85 + rr() * 0.3, alive:true}); }
      st.t = 0; st.run = !!play;
    }
    restart(true);
    k.button("▶ Boire le verre", function(){ restart(true); lp.play(); }, true);
    k.button("❚❚ Pause", function(){ st.run = !st.run; });
    var DEF = function(){
      var a, s, ans, tries = 0;
      do { a = 5 * (1 + Math.floor(Math.random() * 8)); s = 3 + Math.floor(Math.random() * 8); ans = 0;
        for (var v = 50; v <= 500; v += 50){ var p = course(v * 0.048, a); if (p[p.length - 1][1] <= s) ans = v; }
        tries++; } while ((ans < 100 || ans > 450) && tries < 60);
      act.set(a); seuil.set(s); dose.set(0); restart(false);
      return {a:a, s:s, ans:ans, done:false, checked:false};
    };
    k.button("Défi : volume maximal", function(){ st.defi = DEF(); st.tot++; }, false);
    k.button("Vérifier ma réponse", function(){ if (!st.defi || st.defi.done) return; st.defi.checked = true; st.defi.last = vol.value; if (vol.value === st.defi.ans && dose.value === 0 && act.value === st.defi.a){ st.defi.done = true; st.score++; } });
    var lp = k.loop(function(dt){
      if (st.run){ st.t = Math.min(120, st.t + dt * 10); if (st.t >= 120) st.run = false; }
      var m0 = vol.value * 0.048, target = Math.round((m0 - mAt(st.t)) / 0.5), alive = st.icons.filter(function(o){ return o.alive; });
      /* déplacement dans l'intestin : de l'entrée (gauche) au côlon (droite) en 120 min */
      st.icons.forEach(function(o){ if (!o.alive) return; var goal = Math.min(1, st.t / 120) * 0.78 * o.sp + o.x0; o.x += (goal - o.x) * Math.min(1, dt * 3); o.a += dt * 0.8; });
      while (st.cut < target && alive.length){
        alive.sort(function(a, b){ return Math.abs(a.x - 0.5) - Math.abs(b.x - 0.5); });
        var o = alive.shift(); o.alive = false; st.cut++;
        st.parts.push({x:o.x, y:o.y, t:0});
      }
      st.parts.forEach(function(p){ p.t += dt; }); st.parts = st.parts.filter(function(p){ return p.t < 2.2; });
      var rest = mAt(120);
      if (st.t >= 100 && rest > 0.3 && rr() < dt * rest * 0.8) st.gas.push({x:rr(), y:1, v:0.25 + rr() * 0.3});
      st.gas.forEach(function(g){ g.y -= g.v * dt; }); st.gas = st.gas.filter(function(g){ return g.y > 0; });
      k.redraw();
    });
    lp.play();
    function lactose(x, y, r, a){ var dx = Math.cos(a) * r * 0.95, dy = Math.sin(a) * r * 0.95; S.draw.line(c, x - dx, y - dy, x + dx, y + dy, "#8a6d1a", 1.4); B4.hex(c, x - dx, y - dy, r, "#fbe7a1", "#8a6d1a", 1); B4.hex(c, x + dx, y + dy, r, "#f6b26b", "#8a4b12", 1); }
    function enzyme(x, y, r, col, open){ var ctx = c.ctx; ctx.save(); ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, r, -Math.PI / 2 + open, 1.5 * Math.PI - open); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); ctx.strokeStyle = "#3f1f87"; ctx.lineWidth = 1; ctx.stroke(); ctx.restore(); }
    c.pointer(function(type, p){
      var g = st.geo;
      if (type === "down"){
        st.drag = null;
        if (g.gl && p.x >= g.gl.x - 6 && p.x <= g.gl.x + g.gl.w + 6 && p.y >= g.gl.y - 10 && p.y <= g.gl.y + g.gl.h + 6) st.drag = "glass";
        else if (g.box && Math.hypot(p.x - g.box.x, p.y - g.box.y) < g.box.r){ dose.set((dose.value + 1) % 6); restart(false); k.redraw(); return; }
        else if (g.ax && p.y >= g.ax.T - 8 && p.y <= g.ax.B + 10) st.drag = "time";
      }
      if ((type === "down" || type === "drag") && st.drag === "glass"){ var f = (g.gl.y + g.gl.h - p.y) / g.gl.h; vol.set(Math.max(50, Math.min(500, Math.round(f * 500 / 50) * 50))); restart(false); }
      if ((type === "down" || type === "drag") && st.drag === "time"){ st.run = false; var tt = Math.max(0, Math.min(120, g.ax.ix(p.x))); if (tt < st.t - 0.5) { var keep = tt; restart(false); st.t = keep; } else st.t = tt; }
      if (type === "up") st.drag = null;
      k.redraw();
    });
    c.cv.style.touchAction = "pan-y";
    k.draw(function(){
      c.clear(); var ctx = c.ctx, W = c.W, H = c.H, wide = W >= 480, sh = H * 0.55, m0 = vol.value * 0.048, a = A(), pts = curve(), end = pts[pts.length - 1][1], mt = mAt(st.t);
      /* verre de lait */
      var gw = Math.max(40, W * 0.12), gh = sh * 0.5, gx = 10, gy = sh * 0.3;
      st.geo.gl = {x:gx, y:gy, w:gw, h:gh};
      var lev = vol.value / 500, drunk = st.t > 0 ? Math.min(1, st.t / 8) : 0, lh = gh * lev * (1 - drunk);
      ctx.save(); ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(gx + gw, gy); ctx.lineTo(gx + gw * 0.88, gy + gh); ctx.lineTo(gx + gw * 0.12, gy + gh); ctx.closePath(); ctx.fillStyle = "rgba(230,240,250,.55)"; ctx.fill(); ctx.clip();
      ctx.fillStyle = "#fdfdf8"; ctx.fillRect(gx, gy + gh - lh, gw, lh); ctx.fillStyle = "rgba(220,225,232,.6)"; ctx.fillRect(gx, gy + gh - lh, gw, 2); ctx.restore();
      ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(gx + gw * 0.12, gy + gh); ctx.lineTo(gx + gw * 0.88, gy + gh); ctx.lineTo(gx + gw, gy); ctx.strokeStyle = st.drag === "glass" ? P.red : "#8a95a3"; ctx.lineWidth = 2; ctx.stroke();
      for (var q = 1; q < 5; q++){ var yy = gy + gh - gh * q / 5; S.draw.line(c, gx + gw * 0.82, yy, gx + gw * 0.92, yy, "#8a95a3", 1); }
      S.draw.label(c, S.fmt(vol.value, 0) + " mL", gx + gw / 2, gy - 12, {color:P.ink, size:10.5});
      S.draw.text(c, "lait", gx + gw / 2, gy + gh + 11, {size:10, color:"#5f6b7a"});
      /* boîte de comprimés */
      var bxx = gx + gw / 2, byy = gy + gh + 34; st.geo.box = {x:bxx, y:byy, r:20};
      S.draw.rrect(c, bxx - 18, byy - 11, 36, 22, 6); ctx.fillStyle = "#e6f6f8"; ctx.fill(); ctx.strokeStyle = P.teal; ctx.lineWidth = 1.5; ctx.stroke();
      for (q = 0; q < 5; q++){ B4.ell(c, bxx - 13 + (q % 3) * 13, byy - 4 + Math.floor(q / 3) * 8, 4.5, 3, q < dose.value ? P.teal : "#fff", P.teal, 1); }
      S.draw.text(c, wide ? "comprimés (touche)" : "comprimés", wide ? bxx : 4, byy + 20, {size:8.5, color:P.teal, align:wide ? "center" : "left"});
      /* intestin grêle */
      var ix0 = gx + gw + 14, cw = Math.max(54, W * 0.17), ix1 = W - cw - 10, ly0 = sh * 0.14, ly1 = sh * 0.6, vy1 = sh * 0.86;
      S.draw.arrow(c, gx + gw + 2, gy + 8, ix0 + 4, gy + 8, "#8a95a3", 1.5);
      S.draw.rrect(c, ix0, ly0 - 8, ix1 - ix0, vy1 - ly0 + 16, 12); ctx.fillStyle = "#fff4ef"; ctx.fill();
      ctx.fillStyle = "#fdeee4"; ctx.fillRect(ix0, ly0, ix1 - ix0, ly1 - ly0);
      /* villosités */
      var nv = Math.max(5, Math.round((ix1 - ix0) / 34)), vw = (ix1 - ix0) / nv, enzPos = [];
      for (var i = 0; i < nv; i++){
        var vx = ix0 + i * vw + vw / 2, top = ly1 - (ly1 - ly0) * 0.38;
        ctx.beginPath(); ctx.moveTo(vx - vw * 0.42, vy1); ctx.lineTo(vx - vw * 0.42, top + vw * 0.38); ctx.arc(vx, top + vw * 0.38, vw * 0.42, Math.PI, 0); ctx.lineTo(vx + vw * 0.42, vy1); ctx.closePath();
        ctx.fillStyle = "#f6c6b8"; ctx.fill(); ctx.strokeStyle = "#c97b63"; ctx.lineWidth = 1.4; ctx.stroke();
        ctx.save(); ctx.strokeStyle = "#c0321d"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(vx - vw * 0.15, vy1); ctx.lineTo(vx - vw * 0.15, top + vw * 0.5); ctx.quadraticCurveTo(vx, top + vw * 0.2, vx + vw * 0.15, top + vw * 0.5); ctx.lineTo(vx + vw * 0.15, vy1); ctx.stroke(); ctx.restore();
        for (q = -3; q <= 3; q++){ var an = -Math.PI / 2 + q * 0.38; S.draw.line(c, vx + Math.cos(an) * vw * 0.42, top + vw * 0.38 + Math.sin(an) * vw * 0.42, vx + Math.cos(an) * vw * 0.52, top + vw * 0.38 + Math.sin(an) * vw * 0.52, "#c97b63", 1); }
        enzPos.push([vx, top - vw * 0.08]);
      }
      var nE = Math.round(enzPos.length * 2 * Math.min(1, act.value / 100)) + (act.value > 0 ? 1 : 0);
      for (i = 0; i < Math.min(nE, enzPos.length * 2); i++){ var ep = enzPos[i % enzPos.length], off = i >= enzPos.length ? -vw * 0.3 : vw * 0.22; enzyme(ep[0] + off, ep[1] + 4 + Math.abs(off) * 0.4, 4.5, "#8e6fdc", 0.5 + 0.2 * Math.sin(st.t + i)); }
      for (i = 0; i < dose.value * 2; i++){ enzyme(ix0 + 20 + ((i * 53 + st.t * 6) % (ix1 - ix0 - 40)), ly0 + 10 + (i * 17) % (ly1 - ly0 - 50), 4.5, "#3fb7c8", 0.55); }
      ctx.fillStyle = "rgba(192,50,29,.85)"; ctx.fillRect(ix0, vy1, ix1 - ix0, 4);
      S.draw.text(c, "sang → glucose + galactose absorbés", (ix0 + ix1) / 2, vy1 + 12, {size:wide ? 10 : 8.5, color:P.red});
      S.draw.label(c, "intestin grêle", ix0 + 6, ly0 - 1, {color:"#a35a44", size:wide ? 10 : 9, align:"left"});
      /* lactose qui circule */
      var X = function(u){ return ix0 + 10 + u * (ix1 - ix0 - 20); }, Y = function(v){ return ly0 + 8 + v * (ly1 - ly0 - (ly1 - ly0) * 0.4 - 10); };
      st.icons.forEach(function(o){ if (!o.alive) return; var x = st.t >= 119.5 ? null : X(Math.min(1, o.x)); if (x === null) return; lactose(x, Y(o.y), 4.4, o.a); });
      st.parts.forEach(function(p){ var u = Math.min(1, p.t / 2), x = X(p.x), y0 = Y(p.y), y1 = vy1 - 4, yy = y0 + (y1 - y0) * B4.ease(u), al = u > 0.85 ? (1 - u) / 0.15 : 1;
        ctx.save(); ctx.globalAlpha = al; if (u < 0.15) S.draw.glow(c, x, y0, 14, P.violet, 0.5); B4.hex(c, x - 5 - u * 4, yy, 4.2, "#fbe7a1", "#8a6d1a", 1); B4.hex(c, x + 5 + u * 4, yy, 4.2, "#f6b26b", "#8a4b12", 1); ctx.restore(); });
      /* côlon */
      var cx0 = ix1 + 4, cx1 = W - 8;
      S.draw.rrect(c, cx0, ly0 - 8, cx1 - cx0, vy1 - ly0 + 16, 14); ctx.fillStyle = "#efe6f6"; ctx.fill(); ctx.strokeStyle = "#8b6bb0"; ctx.lineWidth = 2; ctx.stroke();
      S.draw.label(c, "côlon", (cx0 + cx1) / 2, ly0 + 4, {color:"#6b4a96", size:wide ? 10 : 9});
      var rb = B4.rng(4); for (i = 0; i < 9; i++){ var bx = cx0 + 8 + rb() * (cx1 - cx0 - 16), by = ly0 + 20 + rb() * (vy1 - ly0 - 30), ba = rb() * 3; ctx.save(); ctx.translate(bx, by); ctx.rotate(ba + Math.sin(st.t * 0.5 + i) * 0.2); S.draw.rrect(c, -5, -2, 10, 4, 2); ctx.fillStyle = "#a98bcf"; ctx.fill(); ctx.restore(); }
      var arrived = st.t >= 119.5 ? Math.round(end / 0.5) : 0;
      for (i = 0; i < Math.min(arrived, 30); i++) lactose(cx0 + 10 + (i % 4) * ((cx1 - cx0 - 20) / 3), vy1 - 8 - Math.floor(i / 4) * 11, 3.6, i);
      st.gas.forEach(function(g){ var x = cx0 + 6 + g.x * (cx1 - cx0 - 12), y = ly0 + 10 + g.y * (vy1 - ly0 - 20); B4.ell(c, x, y, 3.4, 3.4, "rgba(255,255,255,.85)", "#8b6bb0", 1); });
      if (st.t >= 119.5 && end > seuil.value) S.draw.label(c, "gaz !", (cx0 + cx1) / 2, ly0 + 22, {color:P.red, size:10});
      /* horloge */
      S.draw.label(c, "t = " + S.fmt(st.t, 0) + " min", W - 10, 10, {color:P.ink, size:10.5, align:"right"});
      S.draw.label(c, "▬ lactose = galactose + glucose", ix0, 10, {color:"#8a4b12", size:wide ? 10 : 8.5, align:"left"});
      /* courbe */
      var ymax = Math.max(8, Math.ceil((Math.max(m0, seuil.value) * 1.25 + 1) / 4) * 4);
      var ax = S.draw.axes(c, {x0:0, x1:120, y0:0, y1:ymax, xl:"t (min)", yl:"lactose restant dans l'intestin (g)", stepX:20, t:sh + 30, l:40, b:30});
      st.geo.ax = ax;
      S.draw.area(c, ax, function(t){ return mAt(t); }, 0, 120, P.amber, 0.1);
      ctx.save(); ctx.beginPath(); ctx.rect(ax.L, ax.T, ax.R - ax.L, ax.B - ax.T); ctx.clip(); ctx.strokeStyle = P.amber; ctx.lineWidth = 2.8; ctx.beginPath(); pts.forEach(function(p, j){ var x = ax.X(p[0]), y = ax.Y(p[1]); j ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }); ctx.stroke(); ctx.restore();
      S.draw.line(c, ax.L, ax.Y(seuil.value), ax.R, ax.Y(seuil.value), P.red, 1.5, [5, 4]); S.draw.label(c, "seuil de symptômes " + seuil.value + " g", ax.R - 4, ax.Y(seuil.value) - 10, {color:P.red, size:9.5, align:"right"});
      S.draw.line(c, ax.X(st.t), ax.T, ax.X(st.t), ax.B, P.ink, 1.3, [3, 3]); S.draw.dot(c, ax.X(st.t), ax.Y(mt), 7, P.amber);
      S.draw.dot(c, ax.X(120), ax.Y(end), 5, end > seuil.value ? P.red : P.green);
      var bad = end > seuil.value;
      ro.set(0, S.fmt(m0, 1) + " g"); ro.set(1, S.fmt(m0 - mt, 1) + " g à " + S.fmt(st.t, 0) + " min"); ro.set(2, S.fmt(end, 1) + " g"); ro.set(3, bad ? "probables" : "peu probables");
      nt.set("Lactase active : " + S.fmt(act.value, 0) + " %" + (dose.value ? " + " + dose.value + " comprimé" + (dose.value > 1 ? "s" : "") + " (≈ +" + dose.value * 30 + " %)" : "") + ". " + (a === 0 ? "Aucune lactase : tout le lactose file au côlon. " : "") + "En 2 h, " + S.fmt(m0 - end, 1) + " g coupés en glucose + galactose (absorbés), " + S.fmt(end, 1) + " g arrivent au côlon" + (bad ? " : au-dessus du seuil, les bactéries le fermentent (gaz, ballonnements). Moins de lait ou des comprimés de lactase aideraient." : " : sous le seuil de cette personne."), bad ? "warn" : "ok");
      if (st.defi){ var d = st.defi;
        nd.set("<b>Défi.</b> Lactase à " + d.a + " %, seuil " + d.s + " g, sans comprimé : quel est le plus grand volume (par pas de 50 mL) bu sans symptômes ? Règle le verre puis « Vérifier ». " + (d.done ? "<b>Réussi : " + d.ans + " mL.</b>" : d.checked ? (d.last < d.ans ? "Trop prudent : on peut boire plus que " + d.last + " mL." : d.last > d.ans ? d.last + " mL : trop, le seuil est dépassé." : "Garde lactase " + d.a + " % et 0 comprimé.") : "") + " Score : " + st.score + " / " + st.tot + ".", d.done ? "ok" : "warn");
      } else nd.set("Défi : clique « Défi : volume maximal » pour trouver combien de lait une personne peut boire.", "");
    });
  }
});
