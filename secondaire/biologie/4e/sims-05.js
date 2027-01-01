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
/* Biologie 4e · chapitre 5 · Photosynthèse : phases et facteurs */
/* <v8 b4-c05-bilan> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : un sixième de la réaction, en grand ; chaque atome va de sa molécule de départ à sa molécule d'arrivée, l'oxygène de l'eau en bleu, celui du CO₂ en orange, l'¹⁸O en rouge */
var M = D.M, H = 620;
SFA.sim({
  id:"b4-c05-bilan", ch:"c05", tag:"Marquage isotopique · original",
  titre:"Bilan de la photosynthèse et origine de l'oxygène",
  resume:"Marque l'oxygène de l'eau ou du CO₂, lance la réaction et suis chaque atome : le dioxygène vient de l'eau, pas du CO₂.",
  but:"Touche une molécule d'eau ou de CO₂ pour marquer son oxygène (¹⁸O, en rouge), puis lance la photosynthèse ou glisse le point d'avancement : chaque atome rejoint sa place dans le glucose, le dioxygène ou l'eau reformée. On dessine un sixième de la réaction : multiplie tout par 6 pour retrouver l'équation.",
  aRetenir:"6 CO₂ + 12 H₂O → C₆H₁₂O₆ + 6 O₂ + 6 H₂O (soit, en net, 6 CO₂ + 6 H₂O → C₆H₁₂O₆ + 6 O₂), grâce à la lumière captée par la chlorophylle. Les atomes se conservent : 6 C, 24 H, 24 O de chaque côté. L'oxygène marqué de l'eau se retrouve dans O₂ : le dioxygène provient de la photolyse de l'eau. Celui du CO₂ se retrouve dans le glucose et dans l'eau reformée.",
  piege:"On lit souvent que l'O₂ vient du CO₂ : c'est faux. L'écriture détaillée, avec 12 H₂O consommées et 6 H₂O reformées, est la seule qui rende compte des expériences de marquage. Modèle d'atomes simplifié : les étapes intermédiaires (ATP, NADPH, cycle de Calvin) ne sont pas détaillées.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 28.1, T0 = 0, G = {}, drag = false, wake = 5;
    var av = k.slider("Avancement de la réaction", 0, 100, 1, 0, "%", stop), light = k.toggle("Lumière allumée", true, stop), p = 0, mk = [0, 0, 0], run = false, lum = 1;      /* mk : CO₂, eau 1, eau 2 */
    k.button("▶ Lancer la photosynthèse", function(){ stop(); if (p > 0.99) p = 0; run = true; av.set(p * 100); }, true);
    k.button("Marquer l'eau", function(){ stop(); mk = [0, 1, 1]; p = 0; av.set(0); }); k.button("Marquer le CO₂", function(){ stop(); mk = [1, 0, 0]; p = 0; av.set(0); }); k.button("Effacer les marquages", function(){ stop(); mk = [0, 0, 0]; p = 0; av.set(0); });
    var demo = D.demo(k, function(){ light.set(true); drive(0); }), ro = k.readouts(["O₂ marqué", "O du glucose marqué", "O de l'eau reformée marqué", "Atomes C · H · O (avant = après)"]), nt = D.note(k);
    function stop(){ demo.stop(); run = false; p = av.value / 100; wake = 2; }
    /* ---- démo : tout l'état vient du temps ---- */
    /* horloge des scènes : 1,1 s de plus pour lire le marquage de l'eau */
    function hor(t){ return t < 4 ? t : Math.max(4, t - 1.1); }
    function drive(t){ t = hor(t); mk = t < 2.9 ? [0, 0, 0] : t < 12.8 ? [0, 1, 1] : t < 14.2 ? [0, 0, 0] : t < 22.4 ? [1, 0, 0] : [0, 0, 0]; p = t < 12.8 ? D.u(t, 4.9, 11.2) : D.u(t, 15.6, 20.4); if (t > 12.8 && t < 15.6) p = 0; lum = 1; av.set(Math.round(p * 100)); }
    var TI = [[0, "Le O_{2} vient-il du CO_{2} ?", ],
      [3, [["On marque l'"], ["eau", "BL"], [" : ^{18}O"]], "un oxygène un peu plus lourd"],
      [4.9, "La lumière casse l'eau"],
      [8, [["O_{2} marqué : il vient de l'"], ["eau", "BL"]], "tout l'^{18}O est dans le O_{2}"],
      [12.8, [["Et si on marque le "], ["CO_{2}", "OR"], [" ?"]]],
      [18.9, [["Dans le O_{2} : "], ["0 % d'^{18}O", "RO"]], "il est dans le glucose et dans l'eau"],
      [22.4, [["Le O_{2} vient de l'"], ["eau", "BL"], [", pas du "], ["CO_{2}", "OR"]]]];
    /* ---- gestes : toucher une molécule la marque ; le point d'avancement se glisse ---- */
    c.cv.style.touchAction = "pan-y"; c.pointer(function(type, z){ var q = V.pt(z), J = G.J, hj = J && q.x > J[0] - 16 && q.x < J[1] + 16 && Math.abs(q.y - J[2]) < 18, best = -1, bd = 30; wake = 4; (G.at || []).forEach(function(a){ if (a[2] < 0) return; var d = Math.hypot(q.x - a[0], q.y - a[1]); if (d < bd){ bd = d; best = a[2]; } });
      if (type === "move"){ c.cv.style.cursor = hj ? "ew-resize" : best >= 0 ? "pointer" : "default"; return; } if (type === "down"){ if (hj){ stop(); drag = true; } else if (best >= 0){ stop(); mk[best] = mk[best] ? 0 : 1; } }
      if (drag && (type === "down" || type === "drag")){ p = D.clamp((q.x - J[0]) / (J[1] - J[0]), 0, 1); av.set(p * 100); } if (type === "up") drag = false; });
    /* position d'un atome : étapes [[p, x, y], …] */
    function chemin(L, q){ var i; if (q <= L[0][0]) return [L[0][1], L[0][2]]; for (i = 1; i < L.length; i++) if (q < L[i][0]){ var u = D.ease(D.u(q, L[i - 1][0], L[i][0])); return [D.lerp(L[i - 1][1], L[i][1], u), D.lerp(L[i - 1][2], L[i][2], u)]; } i = L.length - 1; return [L[i][1], L[i][2]]; }
    function render(){ var ctx = c.ctx, W = V.begin(), on = demo.on, t = hor(demo.t), h = D.titre(t, TI), mob = W < 420, allume = light.value, q = allume ? p : 0, u = D.clamp(W / 410, 0.82, 1.15), yR = 196, yC = 312, yP = 420, eau2 = mk[1] + mk[2];
      M.page(ctx, W, H); var fO = q >= 0.5, fin = q >= 0.92, po = eau2 * 50, pg = mk[0] * 100;
      if (on) M.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3));
      else if (!allume) M.head(ctx, W, "Dans le noir : rien ne se passe", ["pas de lumière, donc pas de photolyse de l'eau"]);
      else if (!eau2 && !mk[0]) M.head(ctx, W, fin ? [["6 O_{2}", "BL"], [" libérés pour 1 glucose"]] : q > 0 ? "Chaque atome change de place" : "Marque un oxygène", fin ? ["6 C, 24 H et 24 O de chaque côté : rien ne se perd"] : q > 0 ? ["l'eau est cassée d'abord, puis le CO_{2} est utilisé"] : ["touche une molécule d'eau ou de CO_{2}"]);
      else if (!fO || (!fin && !eau2)) M.head(ctx, W, [["Où ira l'"], ["^{18}O", "RO"], [" ?"]], [q > 0 ? "suis les atomes rouges" : "lance la photosynthèse ou glisse le point"]);
      else M.head(ctx, W, eau2 ? [["O_{2} marqué à "], [po + " %", "RO"]] : [["Dans le O_{2} : "], ["0 % d'^{18}O", "RO"]], eau2 ? [po === 50 ? "une molécule d'eau sur deux était marquée" : "tout l'oxygène du O_{2} vient de l'eau"] : ["celui du CO_{2} est dans le glucose et dans l'eau", "il est dans le glucose et dans l'eau"]);
      /* première ligne de l'équation */
      var se = mob ? 29 : 36, x0 = W * (mob ? 0.245 : 0.25), xa = W * (mob ? 0.60 : 0.62), xb = W * (mob ? 0.855 : 0.85), xe = (xa + xb) / 2, oe = ["EN", "OR"], cO = function(m, col){ return m ? "RO" : col; }, pre = function(m){ return m ? "^{18}" : ""; };
      M.eq(ctx, ["6 C", [pre(mk[0]) + "O_{2}", cO(mk[0], "OR")]], x0, 112, {s:se}); M.eq(ctx, ["+"], (x0 + xe) / 2 - (mob ? 2 : 6), 112, {s:se}); M.eq(ctx, ["12 H_{2}", [pre(eau2 === 2) + "O", cO(eau2 === 2, "BL")]], xe, 112, {s:se});
      M.T(ctx, "un sixième de la réaction, atome par atome", W / 2, 146, {s:mob ? 14.5 : 15.5, st:"i", c:"GR", a:"center"});
      /* le chloroplaste, traversé par les atomes */
      var vert = allume ? "VE" : "GR", ex = W * 0.5, ew = W * 0.43, eh = 50; D.raw(ctx, function(){ [[0, 0, 0.90], [6, 5, 0.90]].forEach(function(z, i){ ctx.beginPath(); ctx.ellipse(ex, yC, ew - z[0], eh - z[1], 0, 0, 6.2832); if (!i){ ctx.fillStyle = M.pale(ctx, vert, 0.92).slice(1); ctx.fill(); } ctx.strokeStyle = M.col(ctx, vert); ctx.lineWidth = i ? 1 : 2; ctx.stroke(); });
        for (var i = 0; i < 5; i++) for (var j = 0; j < 4; j++){ var gx = ex + ew * (-0.66 + i * 0.33), gy = yC - 15 + j * 9 + (i % 2 ? 4 : -2); D.rr(ctx, gx - 15 * u, gy, 30 * u, 7, 3.5); ctx.fillStyle = M.pale(ctx, vert, allume ? 0.70 : 0.85).slice(1); ctx.fill(); } });
      ctx.save(); if (mob) ctx.globalAlpha *= Math.max(1 - D.u(q, 0.05, 0.08), D.u(q, 0.15, 0.18)); M.T(ctx, "chloroplaste", mob ? W - 13 : W * 0.935, yC - eh - 4, {s:mob ? 14.5 : 15.5, st:"i", c:vert, a:"right"}); ctx.restore();
      if (allume) for (var i = 0; i < 3; i++){ var P = [], lx = W * 0.045 + i * 17 * u, ly = yC - 69 + i * 1, w; for (w = 0; w <= 24; w++){ var d = w / 24 * 38; P.push([lx + d * 0.52 + 3 * Math.sin(w * 0.9 - T0 * 6) * 0.86, ly + d * 0.86 - 3 * Math.sin(w * 0.9 - T0 * 6) * 0.52]); } M.line(ctx, P, "EN", 1.5); var z1 = [lx + 38 * 0.52, ly + 38 * 0.86]; M.fl(ctx, z1[0], z1[1], z1[0] + 5.2, z1[1] + 8.6, "EN", 1.5, 8); }
      if (allume) M.T(ctx, "lumière", W * 0.045 - 3, yC - 83, {s:mob ? 14.5 : 16, st:"i"});
      /* atomes : [élément, origine (0 CO₂, 1 et 2 eau), étapes] */
      var g1 = W * (mob ? 0.247 : 0.262), gt = W * (mob ? 0.20 : 0.21), g2 = W * (mob ? 0.535 : 0.53), g3 = W * (mob ? 0.84 : 0.83), dO = 50 * u, hx = 25 * u, hy = 23 * u, cx0 = W * 0.37, w1 = W * 0.50, w2 = W * 0.68, A = [];
      A.push(["C", 0, [[0.34, x0, yR], [0.43, cx0, yR], [0.54, cx0, yC], [0.63, cx0, yC], [0.81, g1, yP]]], ["O", 0, [[0.34, x0 - dO, yR], [0.43, cx0 - dO, yR], [0.54, cx0 - dO, yC], [0.63, cx0 - dO, yC], [0.81, g1 - 44 * u, yP]]], ["O", 0, [[0.34, x0 + dO, yR], [0.43, cx0 + dO, yR], [0.54, cx0 + dO, yC], [0.59, cx0 + dO, yC], [0.68, W * 0.56, yC + 48], [0.76, W * 0.68, yC + 74], [0.84, g3, yP - 6]]]);
      [[xa, w1, -1, 1], [xb, w2, 1, 2]].forEach(function(z){ A.push(["O", z[3], [[0, z[0], yR - 6], [0.08, z[1], yR - 6], [0.18, z[1], yC - 8], [0.25, z[1], yC - 8], [0.36, z[1], yC + 60], [0.48, g2 + z[2] * 25 * u, yP]]]); [-1, 1].forEach(function(s){ var j = (z[3] - 1) * 2 + (s + 1) / 2, st = [W * 0.60 + j * W * 0.082, yC + (j % 2 ? 14 : -14)], fi = j === 0 ? [g1 + 38 * u, yP] : j === 1 ? [g1 - 70 * u, yP - 19 * u] : [g3 + (j === 2 ? -hx : hx), yP - 6 + hy]; A.push(["H", -1, [[0, z[0] + s * hx, yR - 6 + hy], [0.08, z[1] + s * hx, yR - 6 + hy], [0.18, z[1] + s * hx, yC - 8 + hy], [0.35, z[1] + s * hx, yC - 8 + hy], [0.44, st[0], st[1]], [0.70, st[0], st[1]]].concat(j === 1 ? [[0.85, g1 - 20 * u, yP - 58 * u]] : j > 1 ? [[0.85, g3 + (j === 2 ? -46 : mob ? 34 : 46) * u, yP - 16]] : [], [[0.92, fi[0], fi[1]]])]); }); });
      var P0 = A.map(function(a){ return chemin(a[2], q); }); G.at = A.map(function(a, i){ return [P0[i][0], P0[i][1], a[0] === "O" ? a[1] : -1]; });
      /* ordre : 0 C, 1 Oa, 2 Ob, 3 O1, 4-5 H, 6 O2, 7-8 H */
      function lien(a, b, al, dbl){ if (al <= 0.01) return; var x1 = P0[a], x2 = P0[b], L = Math.hypot(x2[0] - x1[0], x2[1] - x1[1]) || 1, nx = -(x2[1] - x1[1]) / L * 3.6, ny = (x2[0] - x1[0]) / L * 3.6; ctx.save(); ctx.globalAlpha *= al; if (dbl) [-1, 1].forEach(function(s){ M.line(ctx, [[x1[0] + nx * s, x1[1] + ny * s], [x2[0] + nx * s, x2[1] + ny * s]], "EN", 1.9); }); else M.line(ctx, [x1, x2], "EN", 2.2); ctx.restore(); }
      D.raw(ctx, function(){ ctx.save(); ctx.strokeStyle = M.pale(ctx, "GR", 0.5).slice(1); ctx.lineWidth = 1.1; ctx.setLineDash([3, 4]); A.forEach(function(a, i){ var z = a[2][a[2].length - 1], rr = (a[0] === "H" ? 13 : 20) * u - 1, MO = i === 3 || i === 6 ? [0.27, 0.48] : i === 2 || i > 6 ? [0.66, 0.92] : [0.60, 0.92], al = D.u(q, MO[0], MO[0] + 0.04) * (1 - D.u(q, MO[1] - 0.01, MO[1] + 0.01)); if (al < 0.02 || Math.hypot(z[1] - P0[i][0], z[2] - P0[i][1]) < 6) return; ctx.save(); ctx.globalAlpha *= al; ctx.beginPath(); ctx.arc(z[1], z[2], rr, 0, 6.2832); ctx.stroke(); ctx.restore(); }); ctx.restore(); });
      /* avancement : flèche et point, tout en bas, où aucun atome ne passe */
      var jx0 = W * (mob ? 0.34 : 0.30), jx1 = W * (mob ? 0.86 : 0.84), jy = 560; G.J = [jx0, jx1, jy]; M.fl(ctx, jx0, jy, jx1 + 16, jy, "GR", 1.6, 9); M.line(ctx, [[jx0, jy], [D.lerp(jx0, jx1, q), jy]], "EN", 3); if (on) M.pt(ctx, D.lerp(jx0, jx1, q), jy, "EN", 5); else M.poi(ctx, D.lerp(jx0, jx1, q), jy, "EN", 7.5, drag || !allume ? null : T0); M.T(ctx, "avancement", jx0 - (on ? 12 : 16), jy, {s:mob ? 14.5 : 15.5, st:"i", c:"GR", a:"right"});
      var b1 = 1 - D.u(q, 0.18, 0.25), b2 = 1 - D.u(q, 0.55, 0.64), b3 = D.u(q, 0.45, 0.5), b4 = D.u(q, 0.86, 0.93); lien(0, 1, b2, 1); lien(0, 2, b2, 1); lien(3, 4, b1); lien(3, 5, b1); lien(6, 7, b1); lien(6, 8, b1); lien(3, 6, b3, 1); lien(0, 1, b4); lien(0, 4, b4); lien(1, 5, b4); lien(2, 7, b4); lien(2, 8, b4);
      if (b4 > 0){ ctx.save(); ctx.globalAlpha *= b4; M.line(ctx, [[g1, yP - 21 * u], [g1, yP - 37 * u]], "EN", 2, [4, 3.5]); M.line(ctx, [[g1, yP + 21 * u], [g1, yP + 37 * u]], "EN", 2, [4, 3.5]); ctx.restore(); }
      A.forEach(function(a, i){ var z = P0[i], m = a[0] === "O" && mk[a[1]], r = (a[0] === "H" ? 13 : m ? 21.5 : 20) * u, col = a[0] === "O" ? (m ? "RO" : a[1] ? "BL" : "OR") : "EN"; M.cercle(ctx, z[0], z[1], r, col, a[0] === "H" ? 1.6 : 2.4, m ? "RO" : true); if (m){ var s8 = Math.max(13, 14.5 * u), sO = Math.max(16.5, 19.5 * u), w8 = M.w(ctx, "18", s8, "b"), wO = M.w(ctx, "O", sO, "b"), xt = z[0] - (w8 + wO) / 2; M.T(ctx, "18", xt, z[1] - sO * 0.30, {s:s8, c:"FD", st:"b"}); M.T(ctx, "O", xt + w8, z[1] + 2, {s:sO, c:"FD", st:"b"}); } else M.T(ctx, a[0], z[0], z[1], {s:a[0] === "H" ? Math.max(14, 16 * u) : 23 * u, c:col, a:"center", st:"b"}); if (!on && !eau2 && !mk[0] && q === 0 && a[0] === "O") D.raw(ctx, function(){ ctx.save(); ctx.strokeStyle = M.col(ctx, "RO"); var w = (T0 * 0.8) % 1; ctx.globalAlpha *= 0.5 * (1 - w); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(z[0], z[1], r + 2 + 8 * w, 0, 6.2832); ctx.stroke(); ctx.restore(); }); });
      /* deuxième ligne : elle prend ses couleurs quand les atomes arrivent */
      function terme(L, x, al, nom, pct, vu, mx){ var d; ctx.save(); ctx.globalAlpha *= 0.34 + 0.66 * al; d = M.eq(ctx, al > 0.5 ? L : L.map(function(z){ return Array.isArray(z) ? [z[0].replace("^{18}", ""), "EN"] : z; }), x, 505, {s:se * 0.94, mx:mx}); M.T(ctx, nom, x, 474, {s:mob ? 14.5 : 16, st:"i", c:"GR", a:"center"}); ctx.restore(); BO.push([x - d.w / 2, x + d.w / 2]); if (vu) M.T(ctx, pct + " % d'^{18}O", x, 534, {s:mob ? 14.5 : 16, c:pct ? "RO" : "GR", a:"center"}); }
      var vu = eau2 || mk[0], BO = []; terme(["C_{6}H_{12}", [pre(mk[0]) + "O_{6}", cO(mk[0], "OR")]], gt, b4, mob ? "1/6 de glucose" : "un sixième de glucose", pg, vu && fin, mob ? 106 : 150); terme(["6 ", [pre(eau2 === 2) + "O_{2}", cO(eau2 === 2, "BL")]], g2, b3, "dioxygène", po, vu && fO); terme(["6 H_{2}", [pre(mk[0]) + "O", cO(mk[0], "OR")]], g3, b4, "eau", pg, vu && fin, mob ? 80 : 150);
      [0, 1].forEach(function(i){ M.eq(ctx, ["+"], (BO[i][1] + BO[i + 1][0]) / 2, 505, {s:se * 0.8, c:b4 > 0.5 ? "EN" : "GR"}); });
      M.leg(ctx, W, H - 24, [["O de l'eau", "BL"], ["O du CO_{2}", "OR"], ["^{18}O : oxygène marqué", "RO"]], mob ? 14.5 : 16); V.end();
      ro.set(0, (fO ? po : 0) + " %"); ro.set(1, (fin ? pg : 0) + " %"); ro.set(2, (fin ? pg : 0) + " %"); ro.set(3, "6 · 24 · 24");
      nt(!allume ? "Sans lumière, pas de photolyse de l'eau ni de fabrication de glucose : les réactifs restent tels quels." : !fin ? "Avancement " + D.fx(q * 100, 0) + " % : l'eau est cassée d'abord et le O₂ part ; le CO₂ est ensuite transformé en glucose avec les H venus de l'eau." : "Un sixième de glucose, c'est 1 C, 2 H et 1 O : un morceau, pas une vraie molécule. Bilan complet, six fois le dessin : 6 C, 24 H et 24 O de chaque côté." + (vu ? " L'¹⁸O de l'eau va dans O₂, celui du CO₂ dans le glucose et l'eau reformée." : " Marque une molécule pour suivre son oxygène."), !allume ? "warn" : fin ? "ok" : ""); }
    k.draw(function(){ wake = 3; render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else if (run && light.value){ p = Math.min(1, p + dt / 5.5); av.set(p * 100); if (p >= 1) run = false; } render(); }).play(); drive(0);
  }
});
})();
/* </v8 b4-c05-bilan> */

/* <v8 b4-c05-spectre> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style 1 « labo épuré clair » : l'expérience d'Engelmann en grand ; lumière blanche, prisme, éventail de couleurs sur une algue, bactéries qui vont vers le dioxygène ; la courbe d'absorption est alignée dessous */
var Q = D.Q, H = 600, N = 220, GE = "#0f7a5c", BE = "#1a5fa8", RG = "#c8372d";
SFA.sim({
  id:"b4-c05-spectre", ch:"c05", tag:"Classique · Engelmann",
  titre:"Spectre d'absorption et expérience d'Engelmann",
  resume:"On éclaire une algue avec toutes les couleurs à la fois : les bactéries avides de O₂ se groupent dans le bleu et dans le rouge.",
  but:"Glisse le repère de gauche à droite : lis la part de lumière absorbée et regarde combien de bactéries nagent à cet endroit. Retire ensuite un pigment : la courbe, la couleur de l'algue et les bactéries changent ensemble.",
  aRetenir:"Les chlorophylles absorbent surtout le bleu-violet (≈ 430-450 nm) et le rouge (≈ 640-680 nm) ; les caroténoïdes complètent dans le bleu-vert. Le vert est peu absorbé, il est réfléchi ou transmis : c'est pourquoi les feuilles sont vertes. Là où la lumière est absorbée, la photosynthèse dégage du O₂ : les bactéries d'Engelmann s'y rassemblent.",
  piege:"Une feuille absorbe quand même un peu de vert, et une feuille épaisse en absorbe plus qu'une algue fine. Courbes et nombre de bactéries sont des valeurs d'exemple, d'après l'allure connue des pigments ; l'éventail de couleurs est très agrandi.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 24.4, T0 = 0, G = {}, mem = {}, drag = false, i;
    var ls = k.slider("Longueur d'onde λ", 400, 700, 5, 450, "nm", stop), pa = k.toggle("Chlorophylle a", true, stop), pb = k.toggle("Chlorophylle b", true, stop), pc = k.toggle("Caroténoïdes", true, stop);
    var demo = D.demo(k, function(){ [pa, pb, pc].forEach(function(z){ z.set(true); }); drive(0); }), ro = k.readouts(["Couleur", "Lumière absorbée", "Pigment qui absorbe le plus", "Photosynthèse relative"]), nt = D.note(k), lam = 450, gr = 0, tr = 1, cu = 0;
    function stop(){ demo.stop(); lam = +ls.value; }
    /* ---- modèle : pigments en cloches, part absorbée 1 − exp(−1,6 s) ---- */
    function b(x, m, s, a){ return a * Math.exp(-Math.pow((x - m) / s, 2) / 2); } function pig(x){ return {a:b(x, 430, 12, 0.95) + b(x, 662, 13, 0.8) + b(x, 410, 10, 0.4), b:b(x, 453, 13, 0.75) + b(x, 642, 12, 0.6), c:b(x, 450, 18, 0.55) + b(x, 480, 16, 0.55)}; }
    function un(){ return pa.value || pb.value || pc.value; } function tot(x){ var p = pig(x); return un() ? 1 - Math.exp(-1.6 * ((pa.value ? p.a : 0) + (pb.value ? p.b : 0) + (pc.value ? p.c : 0) + 0.04)) : 0; }
    function hexa(r, g, bb){ return "#" + [r, g, bb].map(function(v){ return ("0" + Math.round(255 * D.clamp(v, 0, 1)).toString(16)).slice(-2); }).join(""); }
    function pur(l){ return l < 440 ? hexa((440 - l) / 60 * 0.75 + 0.1, 0.05, 0.95) : l < 490 ? hexa(0.05, (l - 440) / 50 * 0.85, 1) : l < 510 ? hexa(0, 0.82, (510 - l) / 20) : l < 580 ? hexa((l - 510) / 70, 0.82 + (l - 510) / 70 * 0.05, 0.05) : l < 645 ? hexa(1, (645 - l) / 65 * 0.84, 0.03) : hexa(0.95, 0.03, 0.03); }
    function bord(l){ return l < 420 ? 0.45 + 0.55 * (l - 400) / 20 : l > 680 ? 0.45 + 0.55 * (700 - l) / 20 : 1; }
    /* bactéries : 10 % au hasard, 90 % selon le O₂ dégagé (carré de la part absorbée) ; la place d'une bactérie est lue sur la répartition cumulée */
    var CD = null, ck = "", B = []; function cum(){ var key = [pa.value, pb.value, pc.value].join(); if (key === ck) return CD; ck = key; var s = 0, L = [], z, t2 = 0; for (z = 0; z < 300; z++){ var t = tot(400.5 + z); t2 += t * t; } for (z = 0; z < 300; z++){ var q = tot(400.5 + z); s += t2 > 0 ? 0.10 / 300 + 0.90 * q * q / t2 : 1 / 300; L.push(s); } return (CD = L); }
    function ou(q){ var L = cum(), a = 0, z = 299; while (a < z){ var m = (a + z) >> 1; if (L[m] < q) a = m + 1; else z = m; } var p = a ? L[a - 1] : 0; return 400 + a + D.clamp((q - p) / (L[a] - p), 0, 1); }
    function h1(i, s){ var v = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return v - Math.floor(v); }
    for (i = 0; i < N; i++) B.push({q:(i + 0.5) / N, u:D.clamp(400 + 300 * (i + 0.5) / N + 14 * (h1(i, 9) - 0.5), 401, 699), yu:h1(i, 1) * 2 - 1, e:-Math.log(1 - 0.93 * h1(i, 2)) * 7.5, s:i % 2 ? 1 : -1, p:h1(i, 3) * 6.28, w:1.2 + 1.6 * h1(i, 4)});
    function compte(g){ var n = [0, 0, 0]; B.forEach(function(z){ var l = D.lerp(z.u, ou(z.q), g); if (l < 500) n[0]++; else if (l < 600) n[1]++; else n[2]++; }); return n; }
    /* ---- démo : tout vient du temps ---- */
    function drive(t){ gr = t < TF - 0.01 ? D.ease(D.u(t, 1.4, 7.4)) : 0; tr = D.u(t, 11.1, 13.7); cu = D.u(t, 10.8, 11.1); lam = t < 13.9 ? 400 + 300 * tr : D.lerp(700, 540, D.ease(D.u(t, 13.9, 15.2))); if (t < 11.1) lam = 400; ls.set(Math.round(lam / 5) * 5); }
    var TI = [[0, "Une plante utilise-t-elle toutes les couleurs ?"], [3.3, "Ces bactéries cherchent le dioxygène", "l'algue en rejette là où elle utilise la lumière"],
      [7.6, [["Groupées dans "], ["le bleu", BE], [" et "], ["le rouge", RG]], "presque personne dans le vert"], [11, "Mesurons la lumière absorbée", "couleur par couleur"],
      [15.3, [["Le vert : "], ["6 % absorbé", GE]], "le reste ressort : la plante paraît verte"], [19.8, [["Non : surtout "], ["le bleu", BE], [" et "], ["le rouge", RG]], ["ce sont les couleurs de la photosynthèse"]]];
    c.pointer(function(type, q){ var p = V.pt(q), A = G.A; if (!A) return; var ok = p.x > A.L - 16 && p.x < A.R + 16 && p.y > 226; if (type === "move"){ c.cv.style.cursor = ok ? "ew-resize" : "default"; return; } if (type === "down") drag = ok; if (drag && (type === "down" || type === "drag")){ ls.set(D.clamp(Math.round(A.ix(p.x) / 5) * 5, 400, 700)); stop(); } if (type === "up") drag = false; });
    c.cv.style.touchAction = "pan-y";
    function nom(l){ return l < 450 ? ["violet", "#6236c4"] : l < 495 ? ["bleu", BE] : l < 570 ? ["vert", GE] : l < 590 ? ["jaune", D.OTX] : l < 620 ? ["orange", D.OTX] : ["rouge", RG]; }
    /* bandeau : une question sans sous-titre s'écrit en grand, sur deux lignes s'il le faut */
    function tete(ctx, W, h, al){ if (h[2]) return D.head(ctx, W, h[1], h[2], null, al); var t = h[1], m = t.split(" "), s = W < 420 ? 22 : 25, L = [t], j, bst; D.card(ctx, 10, 10, W - 20, 72); if (D.tw(ctx, t, s, 800) > W - 50){ bst = 1e9; for (j = 1; j < m.length; j++){ var a = m.slice(0, j).join(" "), b = m.slice(j).join(" "), w = Math.max(D.tw(ctx, a, s, 800), D.tw(ctx, b, s, 800)); if (w < bst && b.length > 2){ bst = w; L = [a, b]; } } while (s > 18 && bst * s / (W < 420 ? 22 : 25) > W - 50) s -= 0.5; } ctx.save(); ctx.globalAlpha = al; L.forEach(function(z, i){ D.T(ctx, z, 24, 46.5 + (i - (L.length - 1) / 2) * s * 1.2, {s:s, w:800, a:"left"}); }); ctx.restore(); }
    /* ---- dessin ---- */
    var YF = 298, RF = 21, Y0 = 236, Y1 = 360;      /* axe et demi-épaisseur de l'algue ; lame de verre de Y0 à Y1 */
    function decor(x, W, A, dk, eau){ var cx = (A.L + A.R) / 2, l, n = Math.round((A.R - A.L) / 1.5), i, fond = dk ? "#152339" : "#f2f6fa";
      /* lumière blanche, puis éventail */
      x.fillStyle = D.lin(x, 0, 84, 0, 130, [[0, dk ? "rgba(255,246,205,.55)" : "rgba(255,226,120,.75)"], [1, dk ? "rgba(255,246,205,.8)" : "rgba(255,232,150,.95)"]]); x.fillRect(cx - 13, 86, 26, 46);
      for (i = 0; i < n; i++){ l = 400 + 300 * (i + 0.5) / n; var a = A.L + (A.R - A.L) * i / n, e = (A.R - A.L) / n + 0.7, u = (i + 0.5) / n - 0.5, cc = pur(l), f = bord(l); x.fillStyle = D.lin(x, 0, 160, 0, Y0, [[0, D.mix(fond, cc, (dk ? 0.85 : 0.80) * f)], [1, D.mix(fond, cc, (dk ? 0.55 : 0.52) * f)]]); x.beginPath(); x.moveTo(cx + u * 34, 158); x.lineTo(cx + u * 34 + 0.9, 158); x.lineTo(a + e, Y0 + 2); x.lineTo(a, Y0 + 2); x.closePath(); x.fill(); }
      /* lame : eau, couleurs avant l'algue, couleurs restantes après l'algue */
      x.save(); x.shadowColor = dk ? "rgba(0,0,0,.5)" : "rgba(20,50,90,.22)"; x.shadowBlur = 14; x.shadowOffsetY = 5; D.rr(x, 12, Y0, W - 24, Y1 - Y0, 12); x.fillStyle = eau; x.fill(); x.restore(); x.save(); D.rr(x, 12, Y0, W - 24, Y1 - Y0, 12); x.clip();
      for (i = 0; i < n; i++){ l = 400 + 300 * (i + 0.5) / n; a = A.L + (A.R - A.L) * i / n; e = (A.R - A.L) / n + 0.7; cc = pur(l); f = bord(l) * (dk ? 0.52 : 0.46); x.fillStyle = D.mix(eau, cc, f); x.fillRect(a, Y0, e, YF - Y0); x.fillStyle = D.mix(eau, cc, f * (1 - tot(l))); x.fillRect(a, YF, e, Y1 - YF); }
      x.restore(); D.rr(x, 12, Y0, W - 24, Y1 - Y0, 12); x.strokeStyle = dk ? "#6f8bb3" : "#8fb0cd"; x.lineWidth = 1.6; x.stroke();
      /* algue : file de cellules cylindriques, chloroplastes verts (leur teinte dépend des pigments) */
      var vert = pa.value && pb.value ? "#3c9a45" : pa.value ? "#2f9a72" : pb.value ? "#8ab33a" : pc.value ? "#e0952c" : "#dfe5e0", lc = 62, d0 = -18, j; if (dk) vert = D.mix(vert, "#0d1a2c", 0.22);
      x.save(); D.rr(x, 12, Y0, W - 24, Y1 - Y0, 12); x.clip(); x.save(); x.shadowColor = "rgba(20,40,60,.35)"; x.shadowBlur = 8; x.shadowOffsetY = 4; x.fillStyle = D.mix(eau, vert, 0.4); x.fillRect(0, YF - RF, W, 2 * RF); x.restore();
      for (j = 0; d0 + j * lc < W; j++){ var x0 = d0 + j * lc; D.rr(x, x0 + 1, YF - RF, lc - 2, 2 * RF, 7); x.fillStyle = D.lin(x, 0, YF - RF, 0, YF + RF, [[0, D.mix("#ffffff", vert, 0.45)], [0.35, D.mix("#ffffff", vert, 0.30)], [1, D.mix("#ffffff", vert, 0.72)]]); x.fill(); x.save(); x.clip();
        for (i = 0; i < 70; i++){ var px = x0 + 3 + (lc - 6) * h1(i, j + 11), v = (i + h1(i, j + 31)) / 70 * 2 - 1, py = YF + Math.sin(v * 1.5) * RF * 0.94, ap = Math.cos(v * 1.5); x.fillStyle = D.shade(vert, 0.16 - 0.34 * (v + 1) / 2 + 0.10 * h1(i, j)); x.beginPath(); x.ellipse(px, py, 5.4, Math.max(1.3, 3.7 * ap), 0, 0, 6.2832); x.fill(); }
        x.fillStyle = D.lin(x, 0, YF - RF, 0, YF + RF, [[0, "rgba(255,255,255,.05)"], [0.24, "rgba(255,255,255,.50)"], [0.46, "rgba(255,255,255,0)"], [1, "rgba(10,40,25,.28)"]]); x.fillRect(x0, YF - RF, lc, 2 * RF); x.restore(); D.rr(x, x0 + 1, YF - RF, lc - 2, 2 * RF, 7); x.strokeStyle = D.shade(vert, -0.42); x.lineWidth = 1.5; x.stroke(); }
      x.restore();
      /* prisme : trois coins de verre collés dans une monture */
      var w = 46, t = 122, bb = 160; x.save(); x.shadowColor = "rgba(20,40,70,.35)"; x.shadowBlur = 9; x.shadowOffsetY = 3; D.rr(x, cx - w, t - 7, 2 * w, bb - t + 14, 7); x.fillStyle = D.lin(x, cx - w, 0, cx + w, 0, [[0, "#6c7f99"], [0.22, "#dbe4ef"], [0.5, "#9fb0c6"], [0.8, "#e9eff6"], [1, "#5d6f88"]]); x.fill(); x.restore(); D.rr(x, cx - w + 8, t, 2 * w - 16, bb - t, 3); x.fillStyle = D.lin(x, cx - w, t, cx + w, bb, [[0, "#eefaff"], [0.5, "#bfe0f2"], [1, "#e4f5fd"]]); x.fill();
      x.fillStyle = "rgba(70,135,180,.30)"; x.beginPath(); x.moveTo(cx - w + 8, bb); x.lineTo(cx - 13, t); x.lineTo(cx + 13, bb); x.closePath(); x.fill(); x.beginPath(); x.moveTo(cx + 13, bb); x.lineTo(cx + w - 8, t); x.lineTo(cx + w - 8, bb); x.closePath(); x.fill(); x.strokeStyle = "rgba(50,105,150,.75)"; x.lineWidth = 1.2; x.beginPath(); x.moveTo(cx - w + 8, bb); x.lineTo(cx - 13, t); x.lineTo(cx + 13, bb); x.lineTo(cx + w - 8, t); x.stroke(); x.strokeStyle = "rgba(255,255,255,.9)"; x.lineWidth = 2; x.beginPath(); x.moveTo(cx - w + 13, t + 5); x.lineTo(cx - w + 13, bb - 6); x.stroke(); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), A = {L:mob ? 46 : 56, R:W - (mob ? 28 : 34)}, eau = dk ? "#16283f" : "#eaf4fa", a0 = tot(lam), nm = nom(lam), mx = 0, z, p = pig(lam), i;
      for (z = 400; z <= 700; z += 1) mx = Math.max(mx, tot(z)); var rel = mx > 0 ? a0 / mx : 0, pc100 = D.fx(a0 * 100, 0) + " %"; if (!on){ gr += ((un() ? 1 : 0) - gr) * 0.06; tr = 1; cu = 1; }
      function X(l){ return A.L + (l - 400) / 300 * (A.R - A.L); }
      D.raw(ctx, function(){ Q.calque(mem, ctx, W, H, [pa.value, pb.value, pc.value, W].join(), function(x){ decor(x, W, A, dk, eau); }, null); });
      if (on) tete(ctx, W, h, D.u(t, h[0], h[0] + 0.3)); else if (!un()) D.head(ctx, W, "Sans pigment, rien n'est absorbé", ["plus de photosynthèse : les bactéries se dispersent", "les bactéries se dispersent"]); else D.head(ctx, W, [[nm[0].charAt(0).toUpperCase() + nm[0].slice(1) + " : ", nm[1]], [pc100 + " absorbé", D.INK]], rel < 0.3 ? "peu de bactéries : peu de photosynthèse ici" : rel < 0.7 ? "quelques bactéries : photosynthèse moyenne" : "beaucoup de bactéries : forte photosynthèse");
      /* dioxygène, puis bactéries */
      ctx.save(); D.rr(ctx, 12, Y0, W - 24, Y1 - Y0, 12); ctx.clip(); if (un()) D.raw(ctx, function(){ for (i = 0; i < 46; i++){ var l = ou((i * 0.618) % 1), u = (T0 * 0.34 + h1(i, 7)) % 1, s = i % 2 ? 1 : -1; if (tot(l) < 0.12) continue; ctx.globalAlpha = Math.min(1, u * 6) * (1 - u) * 0.95; ctx.beginPath(); ctx.arc(X(l) + 3 * Math.sin(u * 9 + i), YF + s * (RF + 2 + u * 34), 3.1, 0, 6.2832); ctx.fillStyle = dk ? "#8fd0ff" : "#ffffff"; ctx.fill(); ctx.strokeStyle = dk ? "#cfeaff" : "#1a78c2"; ctx.lineWidth = 1.3; ctx.stroke(); } ctx.globalAlpha = 1; });
      var E = (Y1 - Y0) / 2 - RF - 7; B.forEach(function(q, i){ var l = D.lerp(q.u, ou(q.q), gr), xx = X(l) + 3.4 * Math.sin(T0 * q.w + q.p) + (1 - gr) * 7 * Math.sin(T0 * 0.5 + q.p * 2), dy = D.lerp(3 + Math.abs(q.yu) * (E - 3), 4 + Math.min(E - 5, q.e), gr) + 2.2 * Math.sin(T0 * q.w * 1.3 + q.p * 3), yy = YF + q.s * (RF + dy), an = 0.9 * Math.sin(T0 * 0.8 * q.w + q.p) + q.p; D.raw(ctx, function(){ ctx.save(); ctx.translate(D.clamp(xx, 18, W - 18), yy); ctx.rotate(an); ctx.fillStyle = dk ? "#f3f7ff" : "#22314d"; D.rr(ctx, -3.7, -1.5, 7.4, 3, 1.5); ctx.fill(); ctx.restore(); }); }); ctx.restore();
      /* étiquettes du montage */
      var cx = (A.L + A.R) / 2, fs = mob ? 14 : 15; D.T(ctx, "lumière blanche", cx - 24, 103, {s:fs, w:700, c:D.MUT, a:"right"}); D.T(ctx, "prisme", cx + 56, 141, {s:fs, w:700, c:D.MUT, a:"left"}); D.T(ctx, "algue verte", W - 22, Y0 - 13, {s:fs, w:800, c:GE, a:"right", halo:true}); D.T(ctx, "bactéries", 22, Y0 - 13, {s:fs, w:800, c:D.INK, a:"left", halo:true});
      var vu = on ? D.u(t, 7.6, 8) : 1, n = compte(on ? gr : un() ? 1 : 0); if (vu > 0){ ctx.save(); ctx.globalAlpha = vu; [[450, n[0], BE], [550, n[1], GE], [650, n[2], RG]].forEach(function(q, j){ D.T(ctx, q[1] + (mob && j ? "" : " bactéries"), X(q[0]), Y1 + 17, {s:mob ? 15 : 17, w:800, c:q[2]}); }); ctx.restore(); }
      /* graphe : aligné sur le spectre */
      var y0 = 388; D.card(ctx, 10, y0, W - 20, H - y0 - 10); var P = G.A = D.plot(ctx, {L:A.L, R:A.R, T:y0 + 38, B:H - 56, x0:400, x1:700, y0:0, y1:100, xt:[[400, "400"], [500, "500"], [600, "600"], [700, "700"]], yt:cu > 0.5 ? [[0, "0"], [50, "50"], [100, "100"]] : [[0], [50], [100]]}); D.T(ctx, mob ? "bactéries (barres)" : "nombre de bactéries (barres)", 24, y0 + 18, {s:fs, w:800, c:D.MUT, a:"left"}); if (cu > 0){ ctx.save(); ctx.globalAlpha = cu; D.T(ctx, "lumière absorbée (%)", W - 24, y0 + 18, {s:fs, w:800, c:D.INK, a:"right"}); ctx.restore(); } D.T(ctx, mob ? "λ (nm)" : "longueur d'onde λ (nm)", P.R, P.B + 29, {s:13.5, w:700, c:D.MUT, a:"right"});
      var l1 = 400 + 300 * tr, K = [], ba = []; for (i = 0; i < 15; i++) ba.push(0); B.forEach(function(q){ ba[Math.min(14, Math.floor((D.lerp(q.u, ou(q.q), gr) - 400) / 20))]++; }); var ec = Math.min(100 / 36, 96 / Math.max.apply(null, ba)); D.raw(ctx, function(){ ba.forEach(function(v, i){ var x0 = P.X(400 + 20 * i) + 1.5, w = (P.R - P.L) / 15 - 3, y = P.Y(v * ec), cc = D.mix(dk ? "#16243a" : "#ffffff", pur(410 + 20 * i), dk ? 0.62 : 0.50); ctx.fillStyle = cc; D.rr(ctx, x0, y, w, P.B - y, Math.min(4, (P.B - y) / 2)); ctx.fill(); if (P.B - y > 6) ctx.fillRect(x0, P.B - 5, w, 5); }); });
      if (tr > 0){ if (!on) [["a", pa.value, GE], ["b", pb.value, "#0b7285"], ["c", pc.value, D.OTX]].forEach(function(q){ if (!q[1]) return; var L = []; for (z = 400; z <= 700; z += 2) L.push([P.X(z), P.Y(100 * (1 - Math.exp(-1.6 * pig(z)[q[0]])))]); D.line(ctx, L, q[2], 1.8, [5, 4]); });
        for (z = 400; z <= l1 + 0.01; z += 2) K.push([P.X(z), P.Y(100 * tot(z))]); D.line(ctx, K, D.INK, 3); }
      if (!on){ var ly = P.T + 9, j = 0; [["chlorophylle a", pa.value, GE], ["chlorophylle b", pb.value, "#0b7285"], ["caroténoïdes", pc.value, D.OTX]].forEach(function(q){ if (q[1]) D.T(ctx, q[0], P.X(561), ly + 17 * j++, {s:13.5, w:800, c:q[2]}); }); }
      if (cu > 0){ ctx.save(); ctx.globalAlpha = cu; var xm = P.X(lam), ym = P.Y(100 * a0); D.line(ctx, [[xm, Y0 + 2], [xm, YF - RF - 1]], D.INK, 1.8, [4, 3]); D.line(ctx, [[xm, YF + RF + 1], [xm, Y1 - 1]], D.INK, 1.8, [4, 3]); D.line(ctx, [[xm, P.T - 4], [xm, P.B]], D.INK, 1.8, [4, 3]); if (!on) D.appel(ctx, xm, ym, 9, BE, T0); D.dot(ctx, xm, ym, D.INK, 7.5); ctx.restore(); }
      V.end(); var q = [["chlorophylle a", pa.value ? p.a : 0], ["chlorophylle b", pb.value ? p.b : 0], ["caroténoïdes", pc.value ? p.c : 0]].sort(function(a, b){ return b[1] - a[1]; })[0], cache = on && t < 11;
      ro.set(0, cache ? "?" : nm[0]); ro.set(1, cache ? "?" : pc100); ro.set(2, cache ? "?" : q[1] < 0.05 ? "aucun" : q[0]); ro.set(3, cache ? "?" : D.fx(rel * 100, 0) + " %");
      nt(cache ? "Toutes les couleurs éclairent l'algue en même temps. Les petits bâtonnets sont des bactéries qui nagent vers le dioxygène O₂." : !un() ? "Sans pigment, l'algue n'absorbe presque rien : plus de photosynthèse, plus de O₂, les bactéries se dispersent." : "À λ = " + D.fx(lam, 0) + " nm (" + nm[0] + "), l'algue absorbe " + pc100 + " de la lumière" + (rel < 0.3 ? " : le reste est réfléchi ou la traverse, la photosynthèse y est faible et les bactéries sont rares." : rel < 0.7 ? " : la photosynthèse y est moyenne." : " : la photosynthèse y est forte, le O₂ dégagé attire beaucoup de bactéries."), !cache && rel < 0.3 ? "warn" : cache ? "" : "ok"); }
    k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } render(); }).play(); drive(0);
  }
});
})();
/* </v8 b4-c05-spectre> */

/* <v8 b4-c05-facteurs> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : la paillasse de l'élodée ; lampe sur une règle graduée, bécher, entonnoir et tube où montent les bulles de O₂ ; la courbe suit dans la carte du bas */
var Q = D.Q, H = 620, CO2C = "#b4530a";
SFA.sim({
  id:"b4-c05-facteurs", ch:"c05", tag:"Classique · facteur limitant",
  titre:"Lumière, CO₂, température : qui limite la photosynthèse ?",
  resume:"Lampe à 10 cm : 26 bulles de O₂ par minute. Ajoute du CO₂ : 46. Un seul facteur limite à la fois.",
  but:"Glisse la lampe le long de la règle, puis règle le CO₂ dissous et la température. Compte les bulles qui montent dans le tube : le point suit sur la courbe des bulles par minute en fonction de la lumière (sous zéro, la plante consomme de l'O₂). Glisse la maquette pour la tourner.",
  aRetenir:"Le bilan net d'O₂ = photosynthèse − respiration. Au point de compensation, ils s'équilibrent (aucune bulle) ; au-dessus la plante dégage de l'O₂. La lumière reçue baisse vite avec la distance (÷ 4 quand la distance double). À forte lumière, la courbe sature : un autre facteur (CO₂, température) devient limitant. Dans l'obscurité, la plante respire : elle consomme de l'O₂.",
  piege:"Une plante respire aussi le jour ; le jour, la photosynthèse la masque. Modèle simplifié : valeurs en µmol d'O₂ par m² et par seconde, d'allure réaliste mais illustratives ; on compte 3 bulles par minute pour un échange net de 1 µmol·m⁻²·s⁻¹, et on suppose que toutes les bulles sont de l'O₂ de même taille.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 26.4, DM = 38, T0 = 0, G = {}, mem = {}, drag = null, orb = Q.orbite(c);
    var ds = k.slider("Distance lampe – élodée", 10, 60, 1, 15, "cm", stop), cs = k.slider("CO₂ disponible (hydrogénocarbonate ajouté)", 0.01, 0.15, 0.01, 0.04, "% équiv. air", stop), ts = k.slider("Température de l'eau", 0, 45, 1, 25, "°C", stop), al = k.toggle("Lampe allumée", true, stop);
    k.button("Vider le tube", function(){ gaz = 0; }); var demo = D.demo(k, function(){ orb.remet(); gaz = 0; bul = []; drive(0); }), ro = k.readouts(["Lumière reçue", "Photosynthèse − respiration", "Bulles d'O₂ par minute", "Facteur le plus limitant"]), nt = D.note(k);
    var d = 15, co = 0.04, T = 25, on1 = 1, gaz = 0, bul = [], acc = 0, gr = 7;
    function stop(){ demo.stop(); d = +ds.value; co = +cs.value; T = +ts.value; }
    /* modèle : lumière en 1/d² ; photosynthèse = plafond(CO₂, T) × I / (I + 25) ; respiration doublée tous les 10 °C */
    function fT(t){ return Math.exp(-Math.pow((t - 28) / (t < 28 ? 14 : 9), 2)); } function Pm(x, t){ return 30 * x / (x + 0.04) * fT(t); } function R(t){ return 2 * Math.pow(2, (t - 20) / 10); } function net(i, x, t){ return Pm(x, t) * i / (i + 25) - R(t); } function lum(z){ return 100 * Math.pow(10 / z, 2); }
    /* ---- démo : tout l'état vient du temps ---- */
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    function drive(t){ d = va(t, [[1.3, 30], [4.6, 10], [25.2, 10], [26.4, 30]]); co = va(t, [[9, 0.04], [10.9, 0.15], [21.6, 0.15], [22.4, 0.04]]); T = va(t, [[15.3, 25], [17.7, 45], [21.6, 45], [22.4, 25]]); on1 = 1; ds.set(Math.round(d)); cs.set(Math.round(co * 100) / 100); ts.set(Math.round(T)); al.set(on1 > 0.5); }
    var VT = "#0f7a5c", RG = "#c8372d", TI = [[0, "Qui limite la photosynthèse ?"],
      [4.8, [["À 10 cm : "], ["26 bulles par minute", VT]], "mais la courbe s'aplatit"],
      [8.6, "Et si on ajoute du CO₂ ?"],
      [11.2, [["Plus de CO₂ : "], ["46 bulles par minute", VT]], "à forte lumière, c'est lui qui limitait"],
      [15, "On chauffe l'eau à 45 °C"],
      [18, [["Trop chaud : "], ["0 bulle", RG]], "ses enzymes ne marchent plus"],
      [21.6, "Un seul facteur limite à la fois", "lumière, CO₂ ou température"]];
    /* graphe de la carte : graduations à 14 px */
    function graphe(ctx, o){ var q = {}, i, A; for (i in o) q[i] = o[i]; q.xt = o.xt.map(function(z){ return [z[0], null]; }); q.yt = o.yt.map(function(z){ return [z[0], null]; }); A = D.plot(ctx, q); o.xt.forEach(function(z){ D.T(ctx, z[1], A.X(z[0]), A.B + 13, {s:14, w:600, c:D.MUT}); }); o.yt.forEach(function(z){ D.T(ctx, z[1], A.L - 9, A.Y(z[0]), {s:14, w:600, c:D.MUT, a:"right"}); }); return A; }
    /* ---- paillasse : b de −0,46 à 0,64 ; 10 cm = 0,34 ; plante en a = 0,85 ; elle s'arrête à DM cm de la plante et s'allonge si on éloigne la lampe ---- */
    var a0 = 0.85 - 38 * 0.034, a1 = 1.50, b0 = -0.46, b1 = 0.64, AB = 0.85, KD = 0.034, RB = 0.34, HB = 0.80, HL = 0.40;
    c.pointer(function(type, q){ var p = V.pt(q), A = G.A, Y = G.Y; if (!A || !Y) return; var ha = p.x > A.L - 14 && p.x < A.R + 14 && p.y > A.T - 14 && p.y < A.B + 24, hl = G.lp && Math.min(Math.hypot(p.x - G.lp[0], p.y - G.lp[1]), Math.hypot(p.x - G.lt[0], p.y - G.lt[1])) < 30; if (orb.geste(type, p, ha || hl || p.y > 404)) return;
      if (type === "move"){ c.cv.style.cursor = hl || ha ? "ew-resize" : p.y < 404 ? "grab" : "default"; return; } if (type === "down"){ drag = hl ? "l" : ha ? "g" : null; if (drag === "l") G.dx = Y.inv(p.x, p.y, 0)[0] - (AB - d * KD); }
      if (drag && (type === "down" || type === "drag")){ if (demo.on){ var d1 = d; stop(); d = d1; } var z = drag === "l" ? (AB - (Y.inv(p.x, p.y, 0)[0] - G.dx)) / KD : 10 / Math.sqrt(D.clamp(A.ix(p.x), 1, 100) / 100); al.set(true); ds.set(D.clamp(Math.round(z), 10, 60)); stop(); } if (type === "up") drag = null; });
    /* vue : la lampe est à gauche du bécher ; toute la maquette tient dans le cadre, tournée ou non */
    function cadre(W, dk){ var ob = {a:-0.52 + orb.a * (orb.a < 0 ? 0.34 : 1.7), e:orb.e}, Y = Q.vue(1, 0, 0, dk, ob), X0 = 1e9, X1 = -1e9, Y0 = 1e9, Y1 = -1e9, f, h0 = 88, h1 = 402; [[a0, b0, 0], [a1, b0, 0], [a0, b1, 0], [a1, b1, 0], [a0, b0, -0.16], [a1, b0, -0.16], [a0, b1, -0.16], [a1, b1, -0.16], [AB, 0, 1.13], [a0 + 0.1, 0, 0.5], [1.44, -0.30, 0.47]].forEach(function(p){ var q = Y.I(p[0], p[1], p[2]); X0 = Math.min(X0, q[0]); X1 = Math.max(X1, q[0]); Y0 = Math.min(Y0, q[1]); Y1 = Math.max(Y1, q[1]); }); f = Math.min((W - 18) / (X1 - X0), (h1 - h0) / (Y1 - Y0)); return Q.vue(f, W / 2 - f * (X0 + X1) / 2, (h0 + h1) / 2 - f * (Y0 + Y1) / 2, dk, ob); }
    function decor(x, Y, n){ Y.socle(x, a0, a1, b0, b1, {sol:"parquet", ep:0.14}); var i, z, r0 = a0 + 0.06, r1 = AB - 9 * KD; Y.poly(x, [[r0, 0.33, 0.004], [r1, 0.33, 0.004], [r1, 0.46, 0.004], [r0, 0.46, 0.004]], n ? "#8c9db8" : "#ffffff"); Y.poly(x, [[r0, 0.46, 0], [r1, 0.46, 0], [r1, 0.475, 0], [r0, 0.475, 0]], n ? "#25344f" : "#b98a55"); x.strokeStyle = n ? "#0f1c31" : "#2f4a6b"; x.lineCap = "butt"; for (i = 10; i <= 60; i += 2){ z = AB - i * KD; if (z < r0 + 0.01) break; var p = Y.I(z, 0.46, 0.004), q = Y.I(z, 0.46 - (i % 10 ? 0.035 : 0.075), 0.004); x.lineWidth = i % 10 ? 1 : 1.8; x.beginPath(); x.moveTo(p[0], p[1]); x.lineTo(q[0], q[1]); x.stroke(); } }
    function flacon(x, Y, a, b, n){ Y.ombre(x, a, b, 0.13, 0.22); Y.cyl(x, a, b, 0, 0.13, 0.33, n ? "#5f4630" : "#c98a52"); Y.cyl(x, a, b, 0.33, 0.065, 0.05, n ? "#5f4630" : "#b87840"); Y.cyl(x, a, b, 0.38, 0.078, 0.07, n ? "#9fb0c8" : "#f4f8fc"); var p = Y.I(a, b, 0.165), w = 0.118 * Y.rx, h = 0.10 * Y.vz, e = 0.13 * Y.ry; x.fillStyle = n ? "#d3dded" : "#ffffff"; x.beginPath(); x.moveTo(p[0] - w, p[1] - h + e * 0.35); x.quadraticCurveTo(p[0], p[1] - h + e * 1.5, p[0] + w, p[1] - h + e * 0.35); x.lineTo(p[0] + w, p[1] + h + e * 0.35); x.quadraticCurveTo(p[0], p[1] + h + e * 1.5, p[0] - w, p[1] + h + e * 0.35); x.closePath(); x.fill(); D.raw(x, function(){ D.T(x, "CO₂", p[0], p[1] + e * 0.85, {s:Math.max(12.3, Y.S * 0.115), w:800, c:CO2C}); }); }
    function rnd(i, z){ var v = Math.sin(i * 127.1 + z * 311.7) * 43758.5453; return v - Math.floor(v); }
    /* cercle vertical, perpendiculaire à l'axe de la règle */
    function rond(Y, a, r, cz){ var L = [], i; for (i = 0; i < 28; i++){ var g = i / 28 * 6.2832; L.push(Y.I(a, r * Math.cos(g), cz + r * Math.sin(g))); } return L; }
    function trace(x, L, col){ x.beginPath(); L.forEach(function(p, i){ x[i ? "lineTo" : "moveTo"](p[0], p[1]); }); x.closePath(); x.fillStyle = col; x.fill(); }
    function lampe(x, Y, af, br, n){ var i, A = rond(Y, af - 0.20, 0.062, HL), B = rond(Y, af, 0.145, HL), c0 = n ? "#3f5d86" : "#2c5d96"; Y.ombre(x, af - 0.12, 0, 0.14, 0.24); Y.cyl(x, af - 0.12, 0, 0, 0.13, 0.035, n ? "#50678a" : "#5b6f8c"); Y.tige(x, [af - 0.12, 0, 0.03], [af - 0.12, 0, HL - 0.06], 0.035, n ? "#8ba0c0" : "#8497b0"); trace(x, A, D.shade(c0, -0.3));
      for (i = 0; i < 28; i++){ var j = (i + 1) % 28, g = (i + 0.5) / 28 * 6.2832, li = Math.sin(g) * 0.34 + Math.cos(g) * 0.10; x.strokeStyle = D.shade(c0, li > 0 ? li : li * 0.9); x.lineWidth = 0.8; trace(x, [A[i], B[i], B[j], A[j]], D.shade(c0, li > 0 ? li : li * 0.9)); x.stroke(); }
      trace(x, B, D.shade(c0, 0.45)); trace(x, rond(Y, af + 0.002, 0.125, HL), br > 0.05 ? D.mix("#8a9ab0", "#fff3b8", br) : n ? "#55647c" : "#9aa8ba"); if (br > 0.05) trace(x, rond(Y, af + 0.004, 0.07, HL), D.mix("#9aa8ba", "#ffffff", br)); }
    function faisceau(x, Y, af, br, inten){ if (br < 0.02) return; var z = AB - RB * 0.75, L = Math.max(0.02, z - af), e = Math.min(0.26, L * 0.20), p = Y.I(af, 0, HL), q = Y.I(z, 0, HL); x.save(); x.globalAlpha *= br; var g = D.lin(x, p[0], p[1], q[0], q[1], [[0, "rgba(255,222,90,.72)"], [1, "rgba(255,222,90," + D.clamp(0.10 + inten / 130, 0.12, 0.75).toFixed(3) + ")"]]); trace(x, [Y.I(af, 0, HL + 0.125), Y.I(z, 0, HL + 0.125 + e), Y.I(z, 0, Math.max(0.03, HL - 0.125 - e)), Y.I(af, 0, HL - 0.125)], g);
      trace(x, [Y.I(af, -0.06, 0.006), Y.I(z, -0.10 - e, 0.006), Y.I(z, 0.10 + e, 0.006), Y.I(af, 0.06, 0.006)], g); x.fillStyle = D.rad(x, p[0], p[1], 2, Y.S * 0.34, [[0, "rgba(255,236,150,.75)"], [1, "rgba(255,236,150,0)"]]); x.beginPath(); x.arc(p[0], p[1], Y.S * 0.34, 0, 6.2832); x.fill(); x.restore(); }
    function elodee(x, Y, br, n){ var gt = D.clamp((T - 34) / 10, 0, 1), v1 = D.mix(D.mix("#3f9d4c", "#a39a45", gt), "#1c3b2c", (1 - br) * 0.45), v2 = D.mix(v1, "#d8f08a", 0.28), s, i; [[-0.07, 0.05, 0.37, 0.4], [0.08, 0.06, 0.33, 2.1], [0.0, -0.03, 0.42, 3.9]].forEach(function(z){ var f = function(u){ return Y.I(AB + z[0] * (1 - 0.35 * u) + 0.025 * Math.sin(T0 * 0.9 + z[3] + u * 3) * u, z[1] * (1 - 0.5 * u), 0.045 + z[2] * u); }; x.strokeStyle = D.shade(v1, -0.25); x.lineWidth = Y.S * 0.022; x.lineCap = "round"; x.beginPath(); for (i = 0; i <= 12; i++){ var p = f(i / 12); x[i ? "lineTo" : "moveTo"](p[0], p[1]); } x.stroke();
      for (i = 0; i <= 11; i++){ var q = f(0.06 + i / 12), l = Y.S * 0.092 * (1 - 0.35 * i / 11); for (s = -1; s <= 1; s += 2) [0.25, -0.35].forEach(function(t, j){ x.save(); x.translate(q[0], q[1]); x.rotate(s * (t - 0.25) + (s < 0 ? Math.PI : 0)); x.fillStyle = (i + j) % 2 ? v1 : v2; x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(l * 0.5, -l * 0.34, l, -l * 0.08); x.quadraticCurveTo(l * 0.5, l * 0.26, 0, 0); x.fill(); x.restore(); }); } }); }
    function becher(ctx, Y, br, n){ var gl = n ? "rgba(200,222,250,.85)" : "rgba(70,105,145,.85)"; Y.ombre(ctx, AB, 0, RB * 1.05, 0.22); Y.verre(ctx, AB, 0, 0, RB, HB, 0.68, D.mix("#6cc3ea", "#e6a35c", 0), function(x){ var i, p, q;
        /* CO₂ dissous : petits points orange */
        for (i = 0; i < Math.round(co * 260); i++){ var g = rnd(i, 1) * 6.2832 + T0 * 0.12, rr = 0.30 * Math.sqrt(rnd(i, 2)); p = Y.I(AB + rr * Math.cos(g), rr * Math.sin(g), 0.05 + 0.60 * ((rnd(i, 3) + T0 * 0.015) % 1)); D.disc(x, p[0], p[1], Math.max(1.8, Y.S * 0.017), "#e8791e"); }
        if (br > 0.02){ p = Y.I(AB - RB, 0, HL); q = Y.I(AB, 0, 0); x.save(); x.beginPath(); x.ellipse(q[0], q[1], RB * 0.94 * Y.rx, RB * 0.94 * Y.ry, 0, 0, Math.PI); x.ellipse(q[0], Y.I(AB, 0, 0.68)[1], RB * 0.94 * Y.rx, RB * 0.94 * Y.ry, 0, Math.PI, 6.2832); x.closePath(); x.clip(); x.fillStyle = D.rad(x, p[0], p[1], 4, Y.S * 0.95, [[0, "rgba(255,238,130," + (br * D.clamp(0.10 + lum(d) / 115, 0, 0.92)).toFixed(3) + ")"], [1, "rgba(255,238,130,0)"]]); x.fillRect(p[0] - Y.S, p[1] - Y.S, 2.2 * Y.S, 2.2 * Y.S); x.restore(); }
        elodee(x, Y, br, n);
        /* entonnoir retourné */
        var b = Y.I(AB, 0, 0.05), h = Y.I(AB, 0, 0.50), w = 0.235, v = 0.05; x.strokeStyle = gl; x.lineWidth = 1.7; x.fillStyle = n ? "rgba(190,220,255,.10)" : "rgba(255,255,255,.26)"; x.beginPath(); x.moveTo(b[0] - w * Y.rx, b[1]); x.lineTo(h[0] - v * Y.rx, h[1]); x.lineTo(h[0] + v * Y.rx, h[1]); x.lineTo(b[0] + w * Y.rx, b[1]); x.ellipse(b[0], b[1], w * Y.rx, w * Y.ry, 0, 0, Math.PI); x.fill(); x.beginPath(); x.moveTo(b[0] - w * Y.rx, b[1]); x.lineTo(h[0] - v * Y.rx, h[1]); x.moveTo(h[0] + v * Y.rx, h[1]); x.lineTo(b[0] + w * Y.rx, b[1]); x.stroke(); x.beginPath(); x.ellipse(b[0], b[1], w * Y.rx, w * Y.ry, 0, 0, 6.2832); x.stroke();
        /* tube à essai retourné sur l'entonnoir : eau, puis O₂ en haut */
        var tw = 0.075 * Y.rx, t0 = Y.I(AB, 0, 0.44)[1], t1 = Y.I(AB, 0, 1.10)[1], tx = h[0], zg = t1 + (t0 - t1) * 0.72 * gaz; function tube(y0, y1){ x.beginPath(); x.moveTo(tx - tw, y1); x.lineTo(tx - tw, y0 + tw); x.arc(tx, y0 + tw, tw, Math.PI, 0); x.lineTo(tx + tw, y1); x.closePath(); } tube(t1, t0); x.fillStyle = n ? "rgba(90,160,210,.55)" : "rgba(126,200,236,.80)"; x.fill(); x.save(); tube(t1, t0); x.clip(); x.fillStyle = n ? "#dfeaf8" : "#ffffff"; x.fillRect(tx - tw, t1 - 2, 2 * tw, zg - t1 + 4); x.fillStyle = n ? "#8fb7dd" : "#4f97c4"; x.fillRect(tx - tw, zg + 1, 2 * tw, 1.6); x.restore();
        /* bulles */
        bul.forEach(function(z){ var y0 = Y.I(AB, 0, 0.40)[1], y = y0 + (zg + 5 - y0) * z.u, xx = tx + z.x * Y.rx * (z.u < 0.3 ? 0.10 - 0.16 * z.u : 0.05) + Math.sin(z.u * 20 + z.x * 9) * 1.1; x.fillStyle = "rgba(255,255,255,.95)"; x.beginPath(); x.arc(xx, y, z.r * Y.S / 118, 0, 6.2832); x.fill(); x.strokeStyle = "#2f7fb4"; x.lineWidth = 1.3; x.stroke(); });
        tube(t1, t0); x.strokeStyle = gl; x.lineWidth = 1.8; x.stroke(); x.strokeStyle = "rgba(255,255,255,.85)"; x.lineWidth = 2; x.beginPath(); x.moveTo(tx - tw * 0.5, t1 + tw); x.lineTo(tx - tw * 0.5, t0 - 6); x.stroke();
        /* thermomètre */
        var P0 = [AB + 0.19, -0.19, 0.12], P1 = [AB + 0.24, -0.24, 1.02]; Y.tige(x, P0, P1, 0.050, n ? "#a9bad2" : "#f7fafd"); q = D.clamp(T / 50, 0.04, 0.94); var tc = T > 35 ? RG : T < 10 ? "#1a5fa8" : "#c8372d"; Y.tige(x, P0, [D.lerp(P0[0], P1[0], q), D.lerp(P0[1], P1[1], q), D.lerp(P0[2], P1[2], q)], 0.018, tc); p = Y.I(P0[0], P0[1], P0[2]); D.disc(x, p[0], p[1], Y.S * 0.036, tc); }); }
    function render(){ var ctx = c.ctx, W = V.begin(), on = demo.on, t = demo.t, h = D.titre(t, TI), mob = W < 420, dk = D.dk(ctx), br = on1, I = (on ? br : al.value ? 1 : 0) * lum(d), n = net(I, co, T), bpm = Math.max(0, n) * 3, b0s = D.fx(bpm, 0), af = AB - d * KD, r = R(T), pm = Pm(co, T);
      Q.fond(ctx, c.W, c.H); if (br < 0.99 && !dk) D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, 0, 74, 0, 190, [[0, "rgba(16,32,74,0)"], [1, "rgba(16,32,74," + (0.5 * (1 - br)).toFixed(3) + ")"]]); ctx.fillRect(-60, 74, W + 120, H - 74); });
      /* facteur limitant : le plus grand gain quand on améliore un seul facteur */
      var gs = [["la lumière", net(Math.min(100, I * 2 + 5), co, T) - n], ["le CO₂", net(I, Math.min(0.15, co * 2), T) - n], ["la température", net(I, co, 28) - n]].sort(function(a, b){ return b[1] - a[1]; })[0], lim = gs[1] < 0.4 ? "aucun net" : gs[0];
      if (on) Q.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3)); else Q.head(ctx, W, bpm < 0.5 ? [[al.value ? "" : "Dans le noir : "], ["0 bulle par minute", RG]] : [[b0s + (b0s === "1" ? " bulle" : " bulles") + " par minute", VT]], !al.value ? ["la plante respire : elle consomme du O₂"] : Math.abs(n) <= 0.3 ? ["point de compensation : photosynthèse = respiration", "photosynthèse = respiration"] : n < 0 ? ["la respiration l'emporte ; le plus limitant : " + lim, "facteur le plus limitant : " + lim] : [lim === "aucun net" ? "les trois facteurs sont presque au mieux" : "facteur le plus limitant : " + lim]);
      DM = D.lerp(DM, Math.max(38, Math.min(64, d + 8)), on ? 1 : 0.12); a0 = AB - DM * KD; var Y = G.Y = cadre(W, dk);
      Q.scene(ctx, function(){ Q.calque(mem, ctx, W, H, "d" + DM.toFixed(1) + Y.S.toFixed(1), function(x){ decor(x, Y, dk); });
        Y.trie(ctx, [[af - 0.12, 0, function(){ lampe(ctx, Y, af, br, dk); }], [(af + AB) / 2 - 0.1, 0, function(){ faisceau(ctx, Y, af, br, lum(d)); }], [AB, 0, function(){ becher(ctx, Y, br, dk); }], [1.33, -0.30, function(){ flacon(ctx, Y, 1.33, -0.30, dk); }]]);
        if (br < 0.99){ ctx.save(); ctx.globalAlpha *= 0.34 * (1 - br); trace(ctx, [[a0, b0, 0], [a1, b0, 0], [a1, b0, -0.14], [a1, b1, -0.14], [a0, b1, -0.14], [a0, b1, 0]].map(function(p){ return Y.I(p[0], p[1], p[2]); }), "#0c1c48"); ctx.restore(); } });
      /* graduations de la règle et poignée de la lampe */
      [10, 20, 30, 40, 50, 60].forEach(function(z){ if (z > DM - 2.5) return; var p = Y.I(AB - z * KD, 0.56, 0), g = D.clamp((Math.abs(z - d) - 2.5) / 1.5, 0, 1); if (g > 0) D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha *= g; D.T(ctx, String(z), p[0], p[1], {s:14, w:800, c:dk ? "#dce7f6" : "#5b3d1e"}); ctx.restore(); }); });
      var hl = G.lp = Y.I(af, 0.395, 0.005); G.lt = Y.I(af - 0.06, 0, HL); if (!on) D.appel(ctx, hl[0], hl[1], 9, "#1a5fa8", T0); D.dot(ctx, hl[0], hl[1], D.BLUE, 7);
      /* étiquettes */
      var fs = mob ? 14 : 15.5, tt = Y.I(AB, 0, 1.12), bd = Y.I(AB + RB * 0.7, 0.16, 0.10); Q.tag(ctx, tt[0] - 0.075 * Y.rx - (mob ? 78 : 92), tt[1] + (mob ? 6 : 16), [[b0s + (bpm < 1.5 ? " bulle/min" : " bulles/min"), bpm < 0.5 ? RG : VT, mob ? 16 : 18]], tt[0] - 0.075 * Y.rx + 1, tt[1] + (mob ? 12 : 20), W);
      Q.tag(ctx, Math.min(W - (mob ? 174 : 190), Math.max(mob ? 62 : 74, hl[0] - (mob ? 26 : 40))), Math.min(hl[1] + (mob ? 60 : 58), 374), [[D.fx(d, 0) + " cm", "#1a5fa8", fs], [I < 0.05 ? "sans lumière" : "lumière " + D.fx(I, 0) + " %", "#1a5fa8", 14]], hl[0], hl[1] + 9, W); Q.tag(ctx, W - (mob ? 62 : 72), 368, [[D.fx(T, 0) + " °C", T > 35 ? RG : "#10305c", fs], ["CO₂ : " + D.fx(co, 2) + " %", CO2C, fs]], bd[0], bd[1], W); if (!SFA.studio){ if (mob) orb.conseil(ctx, W - 92, 92, T0); else { var ca = D.ease(D.u(d, 22, 26)); [[394, ca], [143, 1 - ca]].forEach(function(z){ if (z[1] < 0.02) return; ctx.save(); ctx.globalAlpha *= z[1]; orb.conseil(ctx, 92, z[0], T0); ctx.restore(); }); } }
      /* carte du bas : échange net d'O₂ en fonction de la lumière */
      var y0 = 408, x0 = 14, w0 = W - 28; Q.carte(ctx, x0, y0, w0, H - y0 - 12); var lo = -3 * Math.max(5, r + 1.5), A = G.A = graphe(ctx, {L:x0 + 46, R:x0 + w0 - 24, T:y0 + 38, B:H - 56, x0:0, x1:100, y0:lo, y1:51, xt:[[0, "0"], [25, "25"], [50, "50"], [75, "75"], [100, "100"]], yt:[[0, "0"], [15, "15"], [30, "30"], [45, "45"]]});
      D.T(ctx, "bulles de O₂ par minute", x0 + 16, y0 + 18, {s:14, w:800, c:VT, a:"left"}); D.T(ctx, "lumière reçue (%)", A.R + 8, A.B + 30, {s:14, w:700, c:D.MUT, a:"right"}); D.raw(ctx, function(){ ctx.fillStyle = dk ? "rgba(240,120,105,.13)" : "rgba(200,55,45,.08)"; ctx.fillRect(A.L, A.Y(0), A.R - A.L, A.B - A.Y(0)); }); D.line(ctx, [[A.L, A.Y(0)], [A.R, A.Y(0)]], D.MUT, 1.4);
      function cb(x1, T1, a, b){ var K = [], i; for (i = a; i <= b + 0.01; i += 1) K.push([A.X(i), A.Y(3 * net(i, x1, T1))]); return K; } var base = Math.abs(co - 0.04) > 1e-3 || Math.abs(T - 25) > 0.1; if (base) D.line(ctx, cb(0.04, 25, 0, 100), dk ? "#7486a3" : "#a3afbf", 2, [5, 4]); var fin = on && t < 4.7 ? Math.max(I, 2) : 100; D.line(ctx, cb(co, T, 0, fin), VT, 3.4);
      if (base){ var yb = 3 * net(100, 0.04, 25); D.T(ctx, "0,04 % et 25 °C", A.R - 12, A.Y(yb) + (3 * net(100, co, T) < yb ? -13 : 15), {s:14, w:700, c:D.MUT, a:"right", halo:true}); }
      var ic = pm > r ? r * 25 / (pm - r) : 999; if (!on && ic < 92){ D.dot(ctx, A.X(ic), A.Y(0), D.OTX, 5); D.T(ctx, "compensation : " + D.fx(ic, 0) + " %", A.X(ic) + (ic < 55 ? 9 : -9), A.Y(0) + 14, {s:14, w:800, c:D.OTX, a:ic < 55 ? "left" : "right", halo:true}); }
      var px = A.X(I), py = A.Y(3 * n); D.line(ctx, [[px, A.Y(0)], [px, py]], D.BLUE, 1.8, [4, 4]); if (!on) D.appel(ctx, px, py, 9, "#1a5fa8", T0); D.dot(ctx, px, py, n < 0.3 ? D.RED : D.BLUE, 7.5); V.end();
      ro.set(0, D.fx(I, 0) + " %" + (I < 0.05 ? " (éteinte)" : "")); ro.set(1, (n >= 0.05 ? "+" : "") + D.fx(n, 1)); ro.set(2, b0s); ro.set(3, lim.replace("la ", "").replace("le ", ""));
      nt((n < -0.3 ? "Bilan négatif : la respiration (" + D.fx(r, 1) + ") l'emporte sur la photosynthèse (" + D.fx(n + r, 1) + "). Aucune bulle, la plante consomme de l'O₂." : n <= 0.3 ? "Point de compensation : photosynthèse = respiration, plus de bulles." : "Photosynthèse " + D.fx(n + r, 1) + " − respiration " + D.fx(r, 1) + " : la plante dégage de l'O₂.") + (I > 0.05 ? " À " + D.fx(d, 0) + " cm, elle reçoit (10 ÷ " + D.fx(d, 0) + ")²" + (on ? " ≈ " : D.sg(I, 0)) + D.fx(I, 0) + " % de la lumière reçue à 10 cm." : ""), n > 0.3 ? "ok" : "warn"); }
    k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; gaz = 0; } drive(demo.t); } else on1 = D.lerp(on1, al.value ? 1 : 0, Math.min(1, dt * 6)); if (!demo.on && Math.abs(on1 - (al.value ? 1 : 0)) < 0.01) on1 = al.value ? 1 : 0;
      /* bulles : une seconde à l'écran vaut six secondes d'expérience */
      var bpm = Math.max(0, net((demo.on ? on1 : al.value ? 1 : 0) * lum(d), co, T)) * 3; acc += bpm / 10 * dt; while (acc >= 1){ acc -= 1; gr = (gr * 16807) % 2147483647; bul.push({u:0, x:gr / 2147483647 * 2 - 1, v:0.42 + 0.14 * ((gr % 97) / 97), r:3.1 + 1.2 * ((gr % 53) / 53)}); } bul.forEach(function(z){ z.u += z.v * dt * 1.6; }); bul = bul.filter(function(z){ if (z.u >= 1) gaz = Math.min(1, gaz + 0.012); return z.u < 1; }); render(); }).play(); drive(0);
  }
});
})();
/* </v8 b4-c05-facteurs> */

SFA.sim({
  id:"b4-c05-phases", ch:"c05", tag:"Chloroplaste animé · modèle",
  titre:"Phase lumineuse et cycle de Calvin : qui travaille quand ?",
  resume:"Dans un chloroplaste vivant, la lumière charge une réserve d'ATP et de NADPH que le cycle de Calvin consomme. Coupe la lumière ou le CO₂.",
  but:"Pendant que la simulation tourne, règle la lumière et le CO₂ : suis les jetons d'énergie, la réserve, l'O₂ dégagé et le sucre fabriqué.",
  aRetenir:"Phase lumineuse (thylacoïdes) : lumière → photolyse de l'eau, libération d'O₂, production d'ATP et de NADPH. Cycle de Calvin (stroma) : le CO₂ est fixé puis transformé en sucre en utilisant cet ATP et ce NADPH. Les deux phases s'enchaînent : sans lumière, le cycle s'arrête quand les réserves sont épuisées ; sans CO₂, les réserves se remplissent et la phase lumineuse se bloque.",
  piege:"La « phase sombre » n'a pas lieu dans le noir : elle ne demande pas la lumière directement, mais dépend de ce qu'elle produit. Modèle qualitatif en unités arbitraires.",
  build:function(k, S){
    var P = S.draw.palette, c = k.canvas(0, {ratio:1.16});
    var L = k.slider("Lumière", 0, 100, 5, 100, "%");
    var CO = k.slider("CO₂ disponible", 0, 100, 5, 100, "%");
    var ro = k.readouts(["Réserve ATP + NADPH", "Débit d'O₂", "Débit de fixation du CO₂", "Sucre fabriqué"]);
    var nt = k.note("", "");
    var st = {t:0, P:60, sug:0, h:[], parts:[], acc:0, sa:0}, W0 = 150, rr = B4.rng(5);
    function rates(){ var Lg = L.value / 100, C = CO.value / 100, prod = 8 * Lg * (1 - st.P / 100), cons = 4 * C * st.P / (st.P + 15); return {prod:prod, cons:cons}; }
    function add(k2, a, b, life, extra){ var o = {k:k2, a:a, b:b, t:0, life:life}; if (extra) for (var q in extra) o[q] = extra[q]; st.parts.push(o); }
    var lp = k.loop(function(dt){
      var r = rates();
      for (var s = 0; s < 5; s++){ r = rates(); var h = dt / 5; st.P = Math.max(0, Math.min(100, st.P + (r.prod - r.cons) * h)); st.sug += r.cons * h / 10; }
      st.t += dt; st.acc += dt; if (st.acc >= 0.5){ st.acc = 0; var r2 = rates(); st.h.push([st.t, st.P, r2.prod * 0.6 * 10, r2.cons * 10]); if (st.h.length > 2 * W0) st.h.shift(); }
      /* génération de particules (positions relatives à la scène) */
      function chance(rate){ return rr() < rate * dt; }
      if (chance(L.value / 100 * 4)) add("ph", [0.06 + rr() * 0.05, 0.08], [0.1 + rr() * 0.24, 0.5], 0.9);
      if (chance(r.prod * 0.9)){ add("o2", [0.1 + rr() * 0.24, 0.45], [0.02 + rr() * 0.3, -0.12], 1.6); add("tok", [0.3, 0.55 + rr() * 0.1], [0.47, 0.8 - rr() * 0.3], 1.0); }
      if (chance(r.cons * 1.6)){ add("tok2", [0.47, 0.7 - rr() * 0.3], [0.7, 0.58], 0.9); add("adp", [0.7, 0.58], [0.25, 0.9], 1.6); }
      if (chance(CO.value / 100 * (r.cons / 4) * 5)) add("co2", [0.92, -0.05], [0.76, 0.5], 1.1);
      if (st.sa >= 1){ st.sa -= 1; add("sug", [0.8, 0.66], [0.96, 1.05], 1.4); }
      st.sa += r.cons * dt * 0.35;
      st.parts.forEach(function(p){ p.t += dt; }); st.parts = st.parts.filter(function(p){ return p.t < p.life; });
      k.redraw();
    });
    lp.play();
    k.button("Éteindre la lumière", function(){ L.set(0); }, true);
    k.button("Rallumer", function(){ L.set(100); });
    k.button("Retirer le CO₂", function(){ CO.set(0); });
    k.button("Remettre le CO₂", function(){ CO.set(100); });
    k.button("↺ Recommencer", function(){ st.t = 0; st.P = 60; st.sug = 0; st.h = []; st.parts = []; });
    function ease(x){ return x * x * (3 - 2 * x); }
    k.draw(function(){
      c.clear(); var ctx = c.ctx, W = c.W, H = c.H, r = rates(), hs = H * 0.52;
      function X(u){ return u * W; } function Y(v){ return v * hs; }
      /* chloroplaste */
      S.draw.rrect(c, 6, Y(0.16), W - 12, hs * 0.82, 30); var eg = ctx.createLinearGradient(0, 0, W, hs); eg.addColorStop(0, "#e2f5e6"); eg.addColorStop(1, "#cfeed9"); ctx.fillStyle = eg; ctx.fill(); ctx.strokeStyle = "#2f8a5e"; ctx.lineWidth = 3; ctx.stroke();
      S.draw.rrect(c, 12, Y(0.16) + 6, W - 24, hs * 0.82 - 12, 24); ctx.strokeStyle = "rgba(47,138,94,.35)"; ctx.lineWidth = 1.2; ctx.stroke();
      /* soleil */
      var sl = L.value / 100; S.draw.glow(c, 26, 20, 34, P.yellow, 0.25 + 0.6 * sl); ctx.beginPath(); ctx.arc(26, 20, 11, 0, 6.2832); ctx.fillStyle = sl > 0 ? "#f4c542" : "#c9ced6"; ctx.fill();
      /* grana */
      for (var s = 0; s < 3; s++){ for (var j = 0; j < 4; j++){ S.draw.rrect(c, X(0.1 + s * 0.11) - 15, Y(0.5) + j * 9, 30, 6.5, 3); ctx.fillStyle = "#3f9d62"; ctx.fill(); ctx.strokeStyle = "#1f6b43"; ctx.lineWidth = 1; ctx.stroke(); } }
      S.draw.label(c, "Thylacoïdes", X(0.22), Y(0.4), {color:"#1f6b43", size:10});
      /* réserve */
      var tx = X(0.455), tw = 20, ty0 = Y(0.34), th = Y(0.5);
      S.draw.rrect(c, tx, ty0, tw, th, 7); ctx.fillStyle = "#fff"; ctx.fill(); ctx.strokeStyle = P.violet; ctx.lineWidth = 2; ctx.stroke();
      ctx.save(); S.draw.rrect(c, tx, ty0, tw, th, 7); ctx.clip(); var lvl = th * st.P / 100; var tg = ctx.createLinearGradient(0, ty0 + th - lvl, 0, ty0 + th); tg.addColorStop(0, "#ffd45e"); tg.addColorStop(1, "#c8a2ec"); ctx.fillStyle = tg; ctx.fillRect(tx, ty0 + th - lvl, tw, lvl); ctx.restore();
      S.draw.label(c, "réserve", tx + tw / 2, ty0 - 9, {color:P.violet, size:10}); S.draw.text(c, "ATP + NADPH", tx + tw / 2, ty0 + th + 11, {size:9, color:P.violet});
      /* Calvin */
      var ccx = X(0.74), ccy = Y(0.62), cr = Math.min(W * 0.1, hs * 0.2); ctx.save(); ctx.lineWidth = 6; ctx.strokeStyle = "rgba(36,119,90,.25)"; ctx.beginPath(); ctx.arc(ccx, ccy, cr, 0, 6.2832); ctx.stroke(); ctx.setLineDash([10, 8]); ctx.lineDashOffset = -st.t * r.cons * 14; ctx.strokeStyle = P.green; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(ccx, ccy, cr, 0, 6.2832); ctx.stroke(); ctx.restore();
      S.draw.text(c, "cycle de", ccx, ccy - 6, {size:10, color:P.green}); S.draw.text(c, "Calvin", ccx, ccy + 6, {size:10, color:P.green}); S.draw.label(c, "Stroma", ccx, Y(0.34), {color:P.green, size:10});
      /* particules */
      st.parts.forEach(function(p){
        var u = ease(Math.min(1, p.t / p.life)), x = X(p.a[0] + (p.b[0] - p.a[0]) * u), y = Y(p.a[1] + (p.b[1] - p.a[1]) * u), al = p.t > p.life - 0.25 ? (p.life - p.t) / 0.25 : 1; ctx.save(); ctx.globalAlpha = Math.max(0, al);
        if (p.k === "ph"){ ctx.strokeStyle = "#f4c542"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x - 3, y - 4); ctx.lineTo(x + 3, y + 4); ctx.stroke(); }
        else if (p.k === "o2"){ ctx.beginPath(); ctx.arc(x, y, 4.5, 0, 6.2832); ctx.fillStyle = "#5aa0e8"; ctx.fill(); S.draw.text(c, "O₂", x + 9, y - 3, {size:8, color:P.blue}); }
        else if (p.k === "tok" || p.k === "tok2"){ S.draw.glow(c, x, y, 9, P.yellow, 0.5); ctx.beginPath(); ctx.arc(x, y, 3.6, 0, 6.2832); ctx.fillStyle = p.k === "tok" ? "#f4c542" : "#d9a521"; ctx.fill(); }
        else if (p.k === "adp"){ ctx.beginPath(); ctx.arc(x, y, 2.8, 0, 6.2832); ctx.fillStyle = "#b9a0cf"; ctx.fill(); }
        else if (p.k === "co2"){ ctx.beginPath(); ctx.arc(x, y, 4.5, 0, 6.2832); ctx.fillStyle = "#9aa4b2"; ctx.fill(); S.draw.text(c, "CO₂", x - 11, y - 2, {size:8, color:"#5f6b7a"}); }
        else if (p.k === "sug"){ ctx.beginPath(); for (var q = 0; q < 6; q++){ var a = q * Math.PI / 3; q ? ctx.lineTo(x + 6 * Math.cos(a), y + 6 * Math.sin(a)) : ctx.moveTo(x + 6 * Math.cos(a), y + 6 * Math.sin(a)); } ctx.closePath(); ctx.fillStyle = "#f7dc7a"; ctx.fill(); ctx.strokeStyle = "#7a5b12"; ctx.lineWidth = 1; ctx.stroke(); }
        ctx.restore();
      });
      S.draw.text(c, "sucre →", W - 12, hs - 2, {size:10, color:"#8a6d1a", align:"right"});
      /* graphe */
      var ax = S.draw.axes(c, {x0:0, x1:W0, y0:0, y1:100, xl:"t (s, fenêtre glissante)", stepX:30, stepY:25, t:hs + 24, l:40});
      var t0 = Math.max(0, st.t - W0);
      var cols = [P.violet, P.green, P.acc], names = ["réserve ATP+NADPH", "débit d'O₂", "fixation du CO₂"];
      for (s = 0; s < 3; s++){
        ctx.save(); ctx.beginPath(); ctx.rect(ax.L, ax.T, ax.R - ax.L, ax.B - ax.T); ctx.clip(); ctx.strokeStyle = cols[s]; ctx.lineWidth = 2.4; ctx.beginPath(); var first = true;
        st.h.forEach(function(p){ var x = ax.X(p[0] - t0), y = ax.Y(p[1 + s]); if (first){ ctx.moveTo(x, y); first = false; } else ctx.lineTo(x, y); }); ctx.stroke(); ctx.restore();
        S.draw.text(c, names[s], ax.L + 6, ax.T + 10 + s * 14, {size:11, color:cols[s], align:"left"});
      }
      ro.set(0, S.fmt(st.P, 0)); ro.set(1, S.fmt(r.prod * 6, 1)); ro.set(2, S.fmt(r.cons * 10, 1)); ro.set(3, S.fmt(st.sug, 1) + " u.a.");
      var msg;
      if (L.value === 0 && st.P > 5) msg = "Plus de lumière : plus d'O₂ ni de nouvel ATP/NADPH, mais le cycle de Calvin continue en puisant dans la réserve (" + S.fmt(st.P, 0) + ").";
      else if (L.value === 0) msg = "Réserve épuisée : le cycle de Calvin s'arrête. Il dépend des produits de la phase lumineuse.";
      else if (CO.value === 0) msg = "Sans CO₂, le cycle ne consomme plus ATP/NADPH : la réserve se remplit, la phase lumineuse se bloque (débit d'O₂ qui tombe).";
      else msg = "Régime établi : la phase lumineuse alimente le cycle de Calvin, qui fabrique du sucre.";
      nt.set(msg, L.value === 0 || CO.value === 0 ? "warn" : "ok");
    });
  }
});
