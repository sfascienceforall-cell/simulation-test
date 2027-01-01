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
/* Biologie 4e · chapitre 7 · ATP et bilan énergétique de la cellule */
/* <v8 b4-c07-cycle> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : dix molécules font la navette entre la mitochondrie (qui recolle le phosphate) et la fibre musculaire (qui le coupe) ; la courbe suit le stock d'ATP */
var M = D.M, H = 620, N = 9, VIT = 14;
SFA.sim({
  id: "b4-c07-cycle", ch: "c07", tag: "Cycle animé · modèle",
  titre: "Le cycle ATP–ADP : une monnaie qui tourne",
  resume: "Dix molécules font la navette entre la mitochondrie et le muscle. Bloque la respiration et regarde le stock d'ATP se vider en moins de deux minutes.",
  but: "Touche la mitochondrie pour bloquer ou relancer la respiration, règle l'énergie dépensée par jour et compare avec la fermentation seule. La courbe suit le stock d'ATP (1 s à l'écran = 14 s réelles).",
  aRetenir: "ATP + H₂O ⇄ ADP + Pi : en se coupant, l'ATP libère l'énergie utilisable par la cellule ; la respiration (ou la fermentation) le régénère. Le stock d'ATP est minuscule (≈ 0,1 mol, ≈ 50 g) mais renouvelé sans cesse : on en recycle l'équivalent de plusieurs dizaines de kg par jour. Une cellule ne peut pas vivre de ce stock plus de quelques minutes.",
  piege: "L'ATP n'est pas une réserve à long terme : les réserves sont le glycogène et les lipides. Modèle simplifié : 40 % de l'énergie alimentaire passe par l'ATP, ≈ 50 kJ libérés par mole d'ATP coupée dans la cellule, 90 % du stock sous forme d'ATP au départ.",
  build: function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 27.4, T0 = 0, G = {}, st = {ts: 0, K: 0, P: 0, h: [[0, 0.9]], g: 0};
    var E = k.slider("Énergie dépensée par jour", 6000, 16000, 500, 10000, "kJ", function(){ stop(); });
    var src = k.seg("Production d'ATP", [["r", "Respiration"], ["f", "Fermentation seule"], ["0", "Bloquée (cyanure)"]], "r", function(){ stop(); });
    k.button("↺ Remplir le stock", function(){ stop(); raz(); });
    var demo = D.demo(k, function(){ E.set(10000); src.set("r"); drive(0); });
    var ro = k.readouts(["ATP régénéré par jour", "Masse d'ATP par jour", "Recyclages du stock/jour", "Stock tenu sans production"]), nt = D.note(k);
    function raz(){ st.ts = 0; st.K = st.P = 0; st.h = [[0, 0.9]]; }
    function stop(){ if (demo.on){ demo.stop(); st.h = histo(demo.t).slice(); } jalon(); }
    /* ---- modèle : consommation C (mol/s), production selon la voie ; une molécule dessinée = un dixième du stock (0,01 mol) ---- */
    function C(){ return E.value * 0.4 / 50 / 86400; }
    function F(){ return (N + st.P - st.K) / 10; }
    function jalon(){ var q = st.h[st.h.length - 1]; if (!q || st.ts - q[0] > 0.01) st.h.push([st.ts, F()]); }
    function avance(h){ var v = C() / 0.01, f = F(), s = src.value === "r" ? (f < 0.9 - 1e-6 ? 2 : 1) : src.value === "f" ? 1 / 15 : 0, w = 1, d; while (h > 1e-9){ f = F(); s = src.value === "r" ? (f < 0.9 - 1e-6 ? 2 : 1) : src.value === "f" ? 1 / 15 : 0; w = f <= 1e-6 ? Math.min(1, s === 2 ? 1 : s) : 1; d = h; if (s < w && f > 1e-6) d = Math.min(h, f * 10 / (v * (w - s))); if (s > w) d = Math.min(h, (0.9 - f) * 10 / (v * (s - w))); d = Math.max(d, 1e-6); st.K += v * w * d; st.P += v * s * d; st.ts += d; h -= d; if (Math.abs(F()) < 1e-6) st.K = st.P + N; if (Math.abs(F() - 0.9) < 1e-6 && s !== 1) st.P = st.K; if (h > 1e-9) jalon(); } }
    /* ---- démo : tout l'état se déduit de t ---- */
    var TB = 15 * 10.8 / VIT, TS = 97.2, TV = TB + TS / VIT, TR = 22.4;
    function drive(t){ var b = TB * VIT, v = 1 / 10.8, ts = t * VIT, r = TR * VIT; st.ts = ts; st.K = v * Math.min(ts, b + TS); st.P = v * Math.min(ts, b); if (ts > r){ st.K = v * (b + TS) + v * (ts - r); st.P = v * b + Math.min(2 * v * (ts - r), v * (ts - r) + N); } var q = t >= TB && t < TR ? "0" : "r"; if (src.value !== q) src.set(q); }
    function histo(t){ var b = TB * VIT, L = [[0, 0.9]], ts = t * VIT; if (ts > b) L.push([b, 0.9]); if (ts > b + TS) L.push([b + TS, 0]); if (ts > TR * VIT) L.push([TR * VIT, 0]); return L; }
    var TI = [[0, 0, 0, ["Combien de secondes d'énergie", "as-tu en stock ?"]],
      [3.1, [["Couper l'"], ["ATP", "BL"], [" libère de l'"], ["énergie", "OR"]], ["le muscle se contracte, il reste ADP + Pi"]],
      [7.3, [["La "], ["respiration", "VE"], [" recolle le phosphate"]], ["la mitochondrie refait l'ATP : stock stable"]],
      [TB, [["On bloque la "], ["respiration", "VE"]]],
      [TV + 0.1, [["Stock d'"], ["ATP", "BL"], [" : "], ["vide en 97 s", "RO"]], ["sans ATP, le muscle ne se contracte pas"]],
      [TR, [["97 s", "RO"], [", mais recyclé "], ["800 fois par jour", "RO"]], ["la respiration reprend : 41 kg d'ATP refaits par jour", "41 kg d'ATP refaits chaque jour"]]];
    c.pointer(function(ty, q){ var p = V.pt(q), m = G.m, s = m && Math.hypot((p.x - m[0]) / m[2], (p.y - m[1]) / m[3]) < 1.15; if (ty === "move"){ c.cv.style.cursor = s ? "pointer" : "default"; return; } if (ty === "down" && s){ stop(); src.set(src.value === "r" ? "0" : "r"); jalon(); } });
    /* ---- dessin ---- */
    function ell(ctx, x, y, a, b, col, w, fond){ D.raw(ctx, function(){ ctx.beginPath(); ctx.ellipse(x, y, a, b, 0, 0, 6.2832); if (fond){ ctx.fillStyle = M.col(ctx, fond); ctx.fill(); } if (w){ ctx.strokeStyle = M.col(ctx, col); ctx.lineWidth = w; ctx.stroke(); } }); }
    /* molécule debout : adénosine A, puis deux ou trois phosphates ; le troisième, orange, porte l'énergie */
    function mol(ctx, x, y, z, atp, al){ if (al <= 0) return; ctx.save(); ctx.globalAlpha *= Math.min(1, al); var r = 4.6 * z, R = 6.6 * z, i, yy, col = atp ? "BL" : "GR"; M.line(ctx, [[x, y + 11 * z], [x, y - 10.5 * z + (atp ? 0 : 9.2 * z)]], col, 1.6); M.cercle(ctx, x, y + 15 * z, R, col, 1.6, M.pale(ctx, col, 0.78)); M.T(ctx, "A", x, y + 15 * z, {s: 10.5 * z, a: "center", c: col, st: "b"});
      for (i = 0; i < 3; i++){ yy = y + 3.4 * z - i * 9.4 * z; if (i === 2 && !atp) M.cercle(ctx, x + 4 * z, yy - 7.5 * z, r, "GR", 1.4, true); else M.cercle(ctx, x, yy, r, i === 2 ? "OR" : col, 1.6, i === 2 ? "OR" : M.pale(ctx, col, 0.78)); } ctx.restore(); }
    /* mitochondrie en coupe : deux membranes, l'interne plissée en crêtes */
    function mito(ctx, x, y, a, b, on){ var col = on ? "VE" : "GR", i, n = 260, H1 = [-0.52, -0.06, 0.40], H2 = [-0.29, 0.17, 0.62], P = []; function e(u, L){ return L.reduce(function(z, q){ return Math.max(z, Math.exp(-Math.pow((u - q) / 0.062, 4))); }, 0); } function B(u){ return 0.84 * Math.sqrt(Math.max(0, 1 - u * u)); }
      ell(ctx, x, y, a, b, col, 2.2, M.pale(ctx, col, on ? 0.86 : 0.92)); for (i = 0; i <= n; i++){ var u = -1 + 2 * i / n; P.push([x + 0.90 * a * u, y + b * (-B(u) + e(u, H1) * B(u) * 1.45)]); } for (i = n; i >= 0; i--){ u = -1 + 2 * i / n; P.push([x + 0.90 * a * u, y + b * (B(u) - e(u, H2) * B(u) * 1.45)]); }
      M.zone(ctx, function(z){ P.forEach(function(p, j){ z[j ? "lineTo" : "moveTo"](p[0], p[1]); }); z.closePath(); }, col, on ? 0.20 : 0.10); M.line(ctx, P, col, 1.8); }
    /* unité contractile du muscle : filaments fins et épais qui coulissent */
    function fibre(ctx, x, y, a, b, q, vif){ var col = vif ? "EN" : "GR", gros = vif ? "=" + D.mix(M.col(ctx, "EN").slice(0, 7), M.col(ctx, "OR"), D.clamp(0.25 + q, 0, 1)) : "GR", w = a * (1 - 0.20 * q), i, r, L = []; ell(ctx, x, y, a, b, col, 2.2, M.pale(ctx, "GR", 0.90));
      for (r = -2; r <= 2; r++){ var yy = y + r * b * 0.30, k2 = Math.sqrt(1 - Math.pow(r * 0.30, 2)) * 0.92; M.line(ctx, [[x - w * 0.80 * k2, yy], [x - w * 0.80 * k2 + a * 0.50, yy]], col, 1.3); M.line(ctx, [[x + w * 0.80 * k2, yy], [x + w * 0.80 * k2 - a * 0.50, yy]], col, 1.3); if (r < 2){ var ym = yy + b * 0.15; M.line(ctx, [[x - a * 0.44, ym], [x + a * 0.44, ym]], gros, 5); for (i = -3; i <= 3; i++) if (i) M.line(ctx, [[x + i * a * 0.125, ym], [x + i * a * 0.125 + (i < 0 ? 1 : -1) * (3 - 6 * q), ym + (i % 2 ? 1 : -1) * b * 0.10]], gros, 1.7); } }
      [-1, 1].forEach(function(s){ L = []; for (i = 0; i <= 8; i++) L.push([x + s * (w * 0.78 + (i % 2 ? 2.6 : -2.6)), y - b * 0.62 + i * b * 0.155]); M.line(ctx, L, col, 2); }); }
    function eclat(ctx, x, y, u){ if (u <= 0 || u >= 1) return; ctx.save(); ctx.globalAlpha *= 1 - u; for (var i = 0; i < 8; i++){ var g = i * 0.785 + 0.3, r0 = 6 + 9 * u, r1 = 11 + 18 * u; M.line(ctx, [[x + Math.cos(g) * r0, y + Math.sin(g) * r0], [x + Math.cos(g) * r1, y + Math.sin(g) * r1]], "OR", 2.2); } ctx.restore(); }
    function render(){ var ctx = c.ctx, W = V.begin(), on = demo.on, t = demo.t, h = D.titre(t, TI), mob = W < 420, f = D.clamp(F(), 0, 0.9), pf = Math.round(f * 100), day = E.value * 0.4 / 50, tenu = 0.09 / C(), marche = src.value, i, z = mob ? 1 : 1.22, tf = tenu * 15 / 14; M.page(ctx, W, H);
      if (on && h[3]) h[3].forEach(function(l, j){ M.T(ctx, l, 20, 30 + j * (mob ? 30 : 34), {s: mob ? 25 : 30, st: "b", mx: W - 40}); });
      else if (on) M.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3));
      else M.head(ctx, W, marche === "r" ? (pf < 90 ? [["Le stock remonte : "], [pf + " %", "BL"]] : [["Stock stable : "], ["90 % d'ATP", "BL"]]) : f > 0 ? [["Il reste "], [pf + " % d'ATP", "BL"]] : [["Stock d'"], ["ATP", "BL"], [" : "], [marche === "f" ? "presque vide" : "vide", "RO"]], marche === "r" ? ["mais chaque molécule est recyclée ≈ " + D.fx(day / 0.1, 0) + " fois par jour", "recyclé ≈ " + D.fx(day / 0.1, 0) + " fois par jour"] : marche === "f" ? ["avec la fermentation seule, un stock plein tient ≈ " + D.fx(tf, 0) + " s", "fermentation seule : il tient ≈ " + D.fx(tf, 0) + " s"] : ["sans production, un stock plein tient ≈ " + D.fx(tenu, 0) + " s", "sans production, il tient ≈ " + D.fx(tenu, 0) + " s"]);
      /* l'équation : sens « coupure », sens « synthèse », ou le calcul du jour */
      var fin = on && t >= TR, s0 = mob ? 25 : 31, ye = 116; if (fin) M.eq(ctx, [{f: [["10 000 kJ × 0,40", "EN"], ["50 kJ/mol", "OR"]]}, " = ", ["80 mol", "BL"], " ≈ ", ["41 kg", "RO"]], W / 2, ye, {s: mob ? 25 : 30, mx: W - 32});
      else { var syn = on && t >= 7.3 && t < TB, L = syn ? ["ADP + Pi + ", ["énergie", "OR"], " → ", ["ATP", "BL"], " + H_{2}O"] : on ? [["ATP", "BL"], " + H_{2}O → ADP + Pi + ", ["énergie", "OR"]] : [["ATP", "BL"], " + H_{2}O ⇄ ADP + Pi + ", ["énergie", "OR"]]; if (!on || t > 2.9) { ctx.save(); if (on) ctx.globalAlpha *= D.u(t, 2.9, 3.2); M.eq(ctx, L, W / 2, ye - 4, {s: s0, mx: W - 32}); ctx.restore(); } }
      /* la navette : ATP au-dessus, de la mitochondrie au muscle ; ADP + Pi au-dessous, en retour */
      var yc = 264, am = Math.min(112, (W - 52) / 4), bm = mob ? 46 : 51, xm = 16 + am, xf = W - 16 - am, xl = xm + (mob ? 2 : -14), xr = xf + (mob ? 6 : 26), yt = 176, yb = 377, al;
      function bord(u){ return Math.pow(Math.abs(2 * u - 1), 5); } function haut(s){ var u = s / N; return [D.lerp(xr, xl, u), yt + 9 * bord(u)]; } function bas(u){ return [D.lerp(xr, xl, u), yb - 5 * bord(u)]; }
      var fr = st.K - Math.floor(st.K), ct = F() <= 1e-4 && marche === "0" ? 0 : fr < 0.62 ? Math.sin(Math.PI * fr / 0.62) : 0, q, s, u;
      mito(ctx, xm, yc, am, bm, marche === "r"); fibre(ctx, xf, yc, am, bm, ct, f > 0 || marche !== "0"); G.m = [xm, yc, am, bm];
      if (marche !== "r"){ M.line(ctx, [[xm - am * 0.5, yc - bm * 0.62], [xm + am * 0.5, yc + bm * 0.62]], "RO", 4.5); M.line(ctx, [[xm + am * 0.5, yc - bm * 0.62], [xm - am * 0.5, yc + bm * 0.62]], "RO", 4.5); } if (!on) M.poi(ctx, xm, yc, marche === "r" ? "VE" : "RO", 9, T0);
      M.fl(ctx, xm + am + 3, yc - 7, xf - am - 3, yc - 7, "BL", 2, 8); M.fl(ctx, xf - am - 3, yc + 7, xm + am + 3, yc + 7, "GR", 2, 8);
      for (i = Math.floor(st.K + 1e-6) + 1; i <= Math.floor(st.P + N + 1e-6); i++){ s = i - st.K; u = marche === "0" ? 1 : D.clamp((st.P + N - i) * 4, 0, 1); q = haut(Math.min(N, D.lerp(N, s, D.ease(u)))); mol(ctx, q[0], q[1] + 16 * (1 - u), z, true, 0.15 + 0.85 * u); }
      var rg = D.lerp(st.P, Math.ceil(st.P - 1 + 1e-6), st.g); for (i = Math.max(0, Math.ceil(st.P - 1 + 1e-6)); i <= Math.floor(st.K + 1e-6); i++){ var b = Math.min(st.K - i, 1 - Math.max(0, i - rg) / N); if (i === 0 && st.K < 1) b = D.lerp(0.35, 1, st.K); al = D.lerp(D.lerp(D.clamp((1 + i - st.P) * 4, 0, 1), D.clamp(1 - (st.P - i) * 2.5, 0, 1), D.clamp((st.K - i - 1) * 2, 0, 1)), 1, st.g); q = bas(D.clamp(b, 0, 1)); mol(ctx, q[0], q[1] - 16 * (1 - al), z, false, al); }
      if (ct > 0){ q = haut(0); eclat(ctx, q[0], q[1] - 15 * z, fr / 0.55); }
      var ly = yc + bm + 11, sl = mob ? 15.5 : 17; M.T(ctx, (marche === "f" ? "fermentation" : "mitochondrie") + (marche === "0" ? " bloquée" : ""), xm, ly, {s: sl, a: "center", c: marche === "0" ? "RO" : "VE", st: "i"}); M.T(ctx, "fibre musculaire", xf, ly, {s: sl, a: "center", c: "EN", st: "i"});
      M.T(ctx, "ATP", 18, yt, {s: mob ? 17 : 20, c: "BL", st: "b"}); M.T(ctx, "ADP", 18, yb - (mob ? 9 : 11), {s: mob ? 17 : 20, c: "GR", st: "b"}); M.T(ctx, "+ Pi", 18, yb + (mob ? 10 : 12), {s: mob ? 17 : 20, c: "GR", st: "b"});
      /* la courbe du stock */
      var w0 = 400, x0 = Math.max(0, st.ts - w0 * 0.97), xt = [], g; for (g = Math.ceil(x0 / 100) * 100; g <= x0 + w0; g += 100) xt.push([g, g > x0 + w0 * 0.8 ? null : D.fx(g, 0)]);
      var A = M.axes(ctx, {L: 52, R: W - 34, T: 446, B: 565, x0: x0, x1: x0 + w0, y0: 0, y1: 122, quad: true, xt: xt, yt: [[0, "0"], [50, "50"], [90, "90"]], ny: "stock d'ATP (%)"}), hs = (on ? histo(t) : st.h).concat([[st.ts, F()]]), PT = []; M.T(ctx, mob ? "*t* (s)" : "temps (s)", A.R + 12, A.B + 15, {s: 16, a: "right"});
      D.raw(ctx, function(){ ctx.save(); ctx.beginPath(); ctx.rect(A.L - 1, A.T - 10, A.R - A.L + 4, A.B - A.T + 14); ctx.clip(); }); hs.forEach(function(p){ PT.push([A.X(p[0]), A.Y(D.clamp(p[1], 0, 0.9) * 100)]); }); if (PT.length > 1){ M.zone(ctx, function(x){ x.moveTo(PT[0][0], A.Y(0)); PT.forEach(function(p){ x.lineTo(p[0], p[1]); }); x.lineTo(PT[PT.length - 1][0], A.Y(0)); x.closePath(); }, "BL", 0.10); M.line(ctx, PT, "BL", 3); } ctx.restore();
      var e = PT[PT.length - 1]; if (on && t > TV && t < 27.4){ var xa = A.X(TB * VIT), xb = A.X(TB * VIT + TS); M.line(ctx, [[xa, A.Y(114)], [xa, A.Y(0)]], "RO", 1.2, [4, 4]); M.line(ctx, [[xb, A.Y(114)], [xb, A.Y(0)]], "RO", 1.2, [4, 4]); M.cote(ctx, xa, A.Y(106), xb, A.Y(106), "97 s", "RO", 18); } M.pt(ctx, e[0], e[1], "BL", 6.5); if (on && t > TB + 0.3 && t < TV - 0.2) M.T(ctx, pf + " %", e[0] + 14, e[1] - 8, {s: 19, c: "BL", st: "b"});
      M.leg(ctx, W, H - 17, [["A : adénosine", "GR"], ["orange : phosphate coupé", "OR"]], mob ? 14.5 : 16); V.end();
      var cache = on && t < TR, c3 = on && t < TV; ro.set(0, cache ? "?" : D.nz(day, 0) + " mol"); ro.set(1, cache ? "?" : "≈ " + D.fx(day * 0.507, 0) + " kg"); ro.set(2, cache ? "?" : "≈ " + D.fx(day / 0.1, 0)); ro.set(3, c3 ? "?" : "≈ " + D.fx(tenu, 0) + " s");
      nt(marche === "r" ? (pf < 90 ? "La respiration reprend : elle refait l'ATP plus vite que le muscle ne le coupe, le stock remonte." : "La respiration refait autant d'ATP que le muscle en coupe : le stock reste à 90 %. Une molécule dessinée = un dixième du stock.") : marche === "f" ? "La fermentation ne donne que 2 ATP par glucose, contre ≈ 30 pour la respiration : le stock s'épuise presque aussi vite que sans rien (≈ " + D.fx(tf, 0) + " s au lieu de " + D.fx(tenu, 0) + " s)." : f > 0 ? "Plus de production : le muscle continue de couper l'ATP, l'ADP s'accumule devant la mitochondrie." : "Stock épuisé" + (c3 ? "." : " : plein (≈ 0,09 mol d'ATP), il tient ≈ " + D.fx(tenu, 0) + " s. La cellule n'a plus d'énergie utilisable."), marche === "r" ? "ok" : "warn"); }
    k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else avance(Math.min(dt, 0.2) * VIT); st.g = D.clamp(st.g + (src.value === "0" ? 3 : -3) * dt, 0, 1); render(); }).play(); drive(0);
  }
});
})();
/* </v8 b4-c07-cycle> */

/* <v8 b4-c07-mb> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « labo épuré » : un corps transparent sur une balance ; chaque organe envoie sa part d'énergie vers la même colonne ; l'activité s'ajoute au-dessus */
var H = 620, TAU = 6.28319, AC = "#e08a1e";
SFA.sim({
  id: "b4-c07-mb", ch: "c07", tag: "Calcul · besoins",
  titre: "Métabolisme de base et besoins énergétiques",
  resume: "Un corps au repos complet dépense déjà de l'énergie : suis-la, organe par organe, jusqu'à la colonne du jour. L'activité s'ajoute au-dessus.",
  but: "Glisse l'aiguille de la balance pour changer la masse, le curseur de la toise pour la taille, le haut de la colonne pour l'activité. Touche un organe pour voir sa part.",
  aRetenir: "Le métabolisme de base (MB) est l'énergie dépensée au repos complet, à jeun, pour maintenir les fonctions vitales : foie, cerveau, muscles, cœur et reins en consomment l'essentiel. Il dépend de la masse, de la taille, de l'âge et du sexe. Besoins totaux = MB × niveau d'activité physique. 1 kcal = 4,184 kJ.",
  piege: "Le MB n'est pas la dépense totale : l'activité physique l'augmente de 20 % à 90 %. Formule de Mifflin–St Jeor : valeur moyenne approximative, pas une mesure individuelle ; parts des organes : ordres de grandeur pour un adulte.",
  build: function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 27.4, T0 = 0, G = {}, prise = null, st = {sel: -1, ec: 2500, a: 1, b: 1};
    var ACT = [["1.2", "Sédentaire (×1,2)"], ["1.375", "Peu active (×1,375)"], ["1.55", "Modérée (×1,55)"], ["1.725", "Active (×1,725)"], ["1.9", "Très active (×1,9)"]], ANOM = ["journée assise", "journée peu active", "journée modérément active", "journée active", "journée très active"];
    var sx = k.seg("Sexe", [["m", "Garçon / homme"], ["f", "Fille / femme"]], "m", function(){ stop(); }), m = k.slider("Masse", 30, 120, 1, 60, "kg", function(){ stop(); st.sel = -1; }), h = k.slider("Taille", 130, 200, 1, 170, "cm", function(){ stop(); }), a = k.slider("Âge", 12, 80, 1, 16, "ans", function(){ stop(); }), act = k.select("Activité", ACT, "1.375", function(){ stop(); st.sel = -1; });
    var demo = D.demo(k, function(){ sx.set("m"); m.set(60); h.set(170); a.set(16); act.set("1.375"); st.sel = -1; drive(0); }), ro = k.readouts(["Métabolisme de base", "Besoins totaux", "ATP régénéré par jour", "Part du MB"]), nt = D.note(k);
    /* de bas en haut dans la colonne : nom, part du MB, couleur, couleur du texte */
    var ORG = [["autres", 0.20, "#8b9bb0", "#56657a"], ["muscles", 0.22, "#c4493c", "#a8342a"], ["reins", 0.08, "#8659b3", "#6f439c"], ["foie", 0.21, "#a8683a", "#87491f"], ["cœur", 0.09, "#e0526a", "#bd2f49"], ["cerveau", 0.20, "#dd86a6", "#b0476f"]];
    function mb(){ return 10 * m.value + 6.25 * h.value - 5 * a.value + (sx.value === "m" ? 5 : -161); }
    function niv(){ var i; for (i = 0; i < 5; i++) if (ACT[i][0] === act.value) return i; return 1; }
    function stop(){ if (demo.on){ demo.stop(); } st.a = st.b = 1; }
    /* ---- démo : a = remplissage des organes (0 à 1), b = activité ---- */
    function drive(t){ st.a = D.u(t, 3.1, 6.8); st.b = D.ease(D.u(t, 15.8, 17.8)); }
    var TI = [[0, 0, 0, ["Si tu restes immobile,", "dépenses-tu de l'énergie ?"]],
      [3.1, "Tes organes travaillent sans arrêt", ["cœur, cerveau, foie… même quand tu dors"]],
      [7, [["Au repos : "], ["1 588 kcal par jour", D.BLUE]], ["c'est le métabolisme de base, ≈ 6 642 kJ", "le métabolisme de base, ≈ 6 642 kJ"]],
      [11.4, [["Foie, muscles, cerveau : "], ["63 %", D.BLUE]], ["de la dépense au repos ; le cerveau seul : 318 kcal par jour", "de la dépense au repos"]],
      [15.6, "Maintenant, tu bouges"],
      [18, [["Avec l'activité : "], ["2 183 kcal", D.OTX]], ["1 588 × 1,375 pour une journée peu active", "1 588 × 1,375 : journée peu active"]],
      [22.4, [["Immobile : déjà "], ["73 % du total", D.BLUE]], ["tes organes dépensent 1 588 kcal sur 2 183", "1 588 kcal sur 2 183, pour tes organes"]]];
    /* ---- corps : demi-contour (x, y) en fraction de la taille, puis miroir ---- */
    var CT = [[0.026, 0.118, 0], [0.032, 0.145, 0], [0.070, 0.163, 0.6], [0.108, 0.186, 0.8], [0.101, 0.235, 1], [0.098, 0.290, 1], [0.083, 0.385, 1], [0.096, 0.470, 1], [0.101, 0.545, 1], [0.086, 0.640, 0.8], [0.063, 0.725, 0.5], [0.066, 0.790, 0.6], [0.045, 0.890, 0.3], [0.036, 0.945, 0.2], [0.058, 0.985, 0.1], [0.034, 0.996, 0.1], [0.015, 0.950, 0], [0.013, 0.870, 0], [0.011, 0.790, 0], [0.014, 0.720, 0], [0.008, 0.600, 0], [0.000, 0.520, 0]];
    function lisse(ctx, P){ var n = P.length, i; ctx.moveTo(P[0][0], P[0][1]); for (i = 0; i < n - 1; i++){ var p0 = P[Math.max(0, i - 1)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(n - 1, i + 2)]; ctx.bezierCurveTo(p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6, p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6, p2[0], p2[1]); } }
    function ell(ctx, x, y, rx, ry, r, f){ ctx.beginPath(); ctx.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), r || 0, 0, TAU); ctx.fillStyle = f; ctx.fill(); }
    /* volume d'un organe : dégradé, ombre et reflet */
    function vol(ctx, x, y, r, col){ return D.rad(ctx, x - r * 0.35, y - r * 0.4, r * 0.1, r * 1.25, [[0, D.shade(col, 0.48)], [0.5, col], [1, D.shade(col, -0.34)]]); }
    function corps(ctx, cx, top, HH, wf, dk, mv, ray){ function X(x, w){ return cx + x * HH * D.lerp(1, wf, w || 0); } function Y(y){ return top + y * HH; } var i, fe = sx.value === "f", fz = function(y){ return !fe ? 1 : y > 0.15 && y < 0.3 ? 0.92 : y > 0.36 && y < 0.4 ? 0.95 : y > 0.44 && y < 0.6 ? 1.07 : 1; }, P = CT.map(function(q){ return [X(q[0] * fz(q[1]), q[2]), Y(q[1])]; }), Q2 = CT.map(function(q){ return [X(-q[0] * fz(q[1]), q[2]), Y(q[1])]; }).reverse(), g = D.lin(ctx, cx - 0.13 * HH, 0, cx + 0.13 * HH, 0, dk ? [[0, "#31507a"], [0.3, "#4a6f9f"], [0.7, "#3d6090"], [1, "#253f63"]] : [[0, "#c4d5ea"], [0.3, "#edf4fc"], [0.68, "#dbe7f5"], [1, "#a9bfdb"]]), bd = dk ? "#8fb4e4" : "#7f9cc2";
      /* bras derrière */
      [-1, 1].forEach(function(s){ var an = s * mv * 0.16, sh = [X(s * (fe ? 0.092 : 0.100), 0.8), Y(0.192)]; ctx.save(); ctx.translate(sh[0], sh[1]); ctx.rotate(-s * 0.10 + an); ctx.scale(HH * Math.sqrt(wf), HH); ctx.beginPath(); ctx.moveTo(-0.026, 0.004); ctx.bezierCurveTo(-0.030, 0.08, -0.024, 0.14, -0.020, 0.165); ctx.bezierCurveTo(-0.024, 0.20, -0.016, 0.27, -0.012, 0.300); ctx.bezierCurveTo(-0.020, 0.33, -0.012, 0.372, 0.001, 0.374); ctx.bezierCurveTo(0.016, 0.372, 0.019, 0.33, 0.012, 0.300); ctx.bezierCurveTo(0.018, 0.26, 0.026, 0.20, 0.021, 0.165); ctx.bezierCurveTo(0.027, 0.12, 0.034, 0.05, 0.020, 0.000); ctx.bezierCurveTo(0.008, -0.022, -0.020, -0.018, -0.026, 0.004); ctx.restore(); ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = bd; ctx.lineWidth = 1.4; ctx.stroke();
        ctx.save(); ctx.translate(sh[0], sh[1]); ctx.rotate(-s * 0.10 + an); ray(1, function(al){ ctx.globalAlpha *= al * 0.85; ell(ctx, 0, 0.085 * HH, 0.014 * HH * wf, 0.062 * HH, 0, vol(ctx, 0, 0.085 * HH, 0.05 * HH, ORG[1][2])); }); ctx.restore(); });
      ctx.beginPath(); lisse(ctx, P.concat(Q2.slice(1))); ctx.closePath(); ctx.save(); if (!dk){ ctx.shadowColor = "rgba(40,70,110,.22)"; ctx.shadowBlur = 12; ctx.shadowOffsetY = 4; } ctx.fillStyle = g; ctx.fill(); ctx.restore(); ctx.strokeStyle = bd; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.beginPath(); ctx.ellipse(cx, Y(0.066), 0.045 * HH, 0.064 * HH, 0, 0, TAU); ctx.fillStyle = g; ctx.fill(); ctx.stroke(); [-1, 1].forEach(function(s){ ctx.beginPath(); ctx.ellipse(cx + s * 0.046 * HH, Y(0.072), 0.007 * HH, 0.014 * HH, 0, 0, TAU); ctx.fillStyle = g; ctx.fill(); ctx.stroke(); });
      return {X: X, Y: Y}; }
    function organes(ctx, B, HH, wf, bat, ray){ var X = B.X, Y = B.Y, u = HH, i, x, y;
      /* autres : poumons et intestin, en gris */
      ray(0, function(al){ ctx.globalAlpha *= al * 0.62; var col = ORG[0][2]; [-1, 1].forEach(function(s){ ctx.beginPath(); x = X(s * 0.040, 1); y = Y(0.245); ctx.moveTo(X(s * 0.010, 1), Y(0.190)); ctx.bezierCurveTo(X(s * 0.040, 1), Y(0.172), X(s * 0.076, 1), Y(0.215), X(s * 0.076, 1), Y(0.300)); ctx.bezierCurveTo(X(s * 0.056, 1), Y(0.322), X(s * 0.026, 1), Y(0.312), X(s * 0.012, 1), Y(0.296)); ctx.closePath(); ctx.fillStyle = vol(ctx, x, y, 0.07 * u, col); ctx.fill(); }); ctx.strokeStyle = D.shade(col, -0.05); ctx.lineWidth = 0.020 * u; ctx.lineCap = ctx.lineJoin = "round"; ctx.beginPath(); for (i = 0; i <= 40; i++){ var v = i / 40, yy = Y(0.418 + 0.065 * v), xx = X(0.046 * Math.sin(v * 15.7), 1); ctx[i ? "lineTo" : "moveTo"](xx, yy); } ctx.stroke(); });
      /* muscles : cuisses, mollets */
      ray(1, function(al){ ctx.globalAlpha *= al * 0.9; [-1, 1].forEach(function(s){ [[0.053, 0.600, 0.025, 0.082, 0.9, -0.07], [0.040, 0.795, 0.017, 0.052, 0.6, 0.03]].forEach(function(q){ x = X(s * q[0], q[4]); y = Y(q[1]); var r = q[2] * u * D.lerp(1, wf, 0.9); ell(ctx, x, y, r, q[3] * u, s * q[5], vol(ctx, x, y, q[3] * u, ORG[1][2])); ctx.save(); ctx.globalAlpha *= 0.35; ctx.strokeStyle = "#ffe5df"; ctx.lineWidth = 1.1; [-0.45, 0, 0.45].forEach(function(z){ ctx.beginPath(); ctx.moveTo(x + z * r * 0.5, y - q[3] * u * 0.82); ctx.quadraticCurveTo(x + z * r * 2, y, x + z * r * 0.5, y + q[3] * u * 0.82); ctx.stroke(); }); ctx.restore(); }); }); });
      /* reins */
      ray(2, function(al){ ctx.globalAlpha *= al; [-1, 1].forEach(function(s){ x = X(s * 0.036, 1); y = Y(0.392); ctx.beginPath(); ctx.moveTo(x - s * 0.010 * u, y - 0.026 * u); ctx.bezierCurveTo(x + s * 0.026 * u, y - 0.034 * u, x + s * 0.026 * u, y + 0.034 * u, x - s * 0.010 * u, y + 0.026 * u); ctx.bezierCurveTo(x - s * 0.018 * u, y + 0.014 * u, x + s * 0.004 * u, y + 0.006 * u, x + s * 0.002 * u, y); ctx.bezierCurveTo(x + s * 0.004 * u, y - 0.006 * u, x - s * 0.018 * u, y - 0.014 * u, x - s * 0.010 * u, y - 0.026 * u); ctx.fillStyle = vol(ctx, x, y, 0.03 * u, ORG[2][2]); ctx.fill(); }); });
      /* foie */
      ray(3, function(al){ ctx.globalAlpha *= al; x = X(-0.030, 1); y = Y(0.335); ctx.beginPath(); ctx.moveTo(X(-0.078, 1), Y(0.322)); ctx.bezierCurveTo(X(-0.066, 1), Y(0.296), X(0.010, 1), Y(0.300), X(0.046, 1), Y(0.318)); ctx.bezierCurveTo(X(0.030, 1), Y(0.342), X(-0.012, 1), Y(0.350), X(-0.034, 1), Y(0.372)); ctx.bezierCurveTo(X(-0.060, 1), Y(0.384), X(-0.082, 1), Y(0.360), X(-0.078, 1), Y(0.322)); ctx.closePath(); ctx.save(); ctx.shadowColor = "rgba(40,20,5,.35)"; ctx.shadowBlur = 5; ctx.shadowOffsetY = 2; ctx.fillStyle = vol(ctx, x, y, 0.06 * u, ORG[3][2]); ctx.fill(); ctx.restore(); });
      /* cœur */
      ray(4, function(al){ ctx.globalAlpha *= al; x = X(0.016, 1); y = Y(0.262); var r = 0.027 * u * bat; ctx.save(); ctx.translate(x, y); ctx.rotate(-0.35); ctx.beginPath(); ctx.moveTo(0, r * 1.25); ctx.bezierCurveTo(-r * 1.5, r * 0.2, -r * 1.05, -r * 1.15, 0, -r * 0.55); ctx.bezierCurveTo(r * 1.05, -r * 1.15, r * 1.5, r * 0.2, 0, r * 1.25); ctx.closePath(); ctx.shadowColor = "rgba(90,10,25,.35)"; ctx.shadowBlur = 5; ctx.shadowOffsetY = 2; ctx.fillStyle = vol(ctx, 0, 0, r * 1.2, ORG[4][2]); ctx.fill(); ctx.shadowColor = "transparent"; ctx.strokeStyle = D.shade(ORG[4][2], -0.3); ctx.lineWidth = r * 0.26; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(-r * 0.1, -r * 0.75); ctx.quadraticCurveTo(0, -r * 1.5, r * 0.6, -r * 1.25); ctx.stroke(); ctx.restore(); });
      /* cerveau */
      ray(5, function(al){ ctx.globalAlpha *= al; x = X(0, 0); y = Y(0.049); [[-0.020, 0.004, 0.018], [0.020, 0.004, 0.018], [-0.010, -0.010, 0.018], [0.011, -0.010, 0.018], [-0.026, 0.014, 0.012], [0.026, 0.014, 0.012], [0, 0.006, 0.020]].forEach(function(q){ ell(ctx, x + q[0] * u, y + q[1] * u, q[2] * u, q[2] * u * 0.92, 0, vol(ctx, x + q[0] * u * 0.7, y + q[1] * u, q[2] * u * 1.1, ORG[5][2])); }); ctx.strokeStyle = D.shade(ORG[5][2], -0.32); ctx.lineWidth = 1.2; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x, y - 0.024 * u); ctx.lineTo(x, y + 0.016 * u); [-1, 1].forEach(function(s){ ctx.moveTo(x + s * 0.008 * u, y - 0.010 * u); ctx.quadraticCurveTo(x + s * 0.018 * u, y - 0.016 * u, x + s * 0.027 * u, y - 0.004 * u); ctx.moveTo(x + s * 0.009 * u, y + 0.006 * u); ctx.quadraticCurveTo(x + s * 0.020 * u, y, x + s * 0.030 * u, y + 0.011 * u); }); ctx.stroke(); }); }
    var PO = [[0.030, 0.445], [0.062, 0.600], [0.050, 0.392], [0.020, 0.322], [0.032, 0.262], [0.030, 0.052]];   /* départ des filets, à droite de chaque organe */
    /* ---- gestes ---- */
    c.pointer(function(ty, q){ var p = V.pt(q), g = G, hit = null, i; if (!g.col) return; if (Math.hypot(p.x - g.tx, p.y - g.ty) < 22) hit = "h"; else if (g.bal && p.x > g.bal[0] - 10 && p.x < g.bal[1] + 10 && Math.abs(p.y - g.bal[2]) < 18) hit = "m"; else if (Math.abs(p.y - g.col[2]) < 15 && p.x > g.col[0] - 10 && p.x < g.col[1] + 60) hit = "a";
      if (ty === "move"){ c.cv.style.cursor = hit === "m" ? "ew-resize" : hit ? "ns-resize" : "default"; return; } if (ty === "down"){ prise = hit; if (!hit){ var s = -1, d = 30; (g.org || []).forEach(function(o, j){ var e = Math.hypot(p.x - o[0], p.y - o[1]); if (e < d){ d = e; s = j; } }); (g.seg || []).forEach(function(o, j){ if (p.x > g.col[0] - 4 && p.x < g.W - 10 && p.y < o[0] && p.y > o[1]) s = j; }); if (s >= 0){ stop(); st.sel = st.sel === s ? -1 : s; } } else stop(); }
      if (prise && (ty === "down" || ty === "drag")){ if (prise === "h") h.set(Math.round(D.clamp((g.sol - p.y) / g.ech, 130, 200))); if (prise === "m") m.set(Math.round(D.clamp(30 + (p.x - g.bal[0]) / (g.bal[1] - g.bal[0]) * 90, 30, 120))); if (prise === "a"){ var f = (g.base - p.y) / (g.base - g.ymb), b2 = 0, e2 = 9; for (i = 0; i < 5; i++) if (Math.abs(+ACT[i][0] - f) < e2){ e2 = Math.abs(+ACT[i][0] - f); b2 = i; } act.set(ACT[b2][0]); } } if (ty === "up") prise = null; });
    function render(dt){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, tt = D.titre(t, TI), dk = D.dk(ctx), MB = mb(), fa = +act.value, tot = MB * fa, n = niv(), i, y, pq = D.sg(MB, 0); G.W = W;
      if (on && tt[3]){ D.card(ctx, 10, 10, W - 20, 72); tt[3].forEach(function(l, j){ D.fit(ctx, l, 24, 33 + j * 28, W - 44, {s: mob ? 22 : 25, w: 800, a: "left"}); }); }
      else if (on) D.head(ctx, W, tt[1], tt[2] || "", null, D.u(t, tt[0], tt[0] + 0.3)); else if (st.sel >= 0) D.head(ctx, W, [[ORG[st.sel][0].charAt(0).toUpperCase() + ORG[st.sel][0].slice(1) + " : "], [D.fx(MB * ORG[st.sel][1], 0) + " kcal par jour", ORG[st.sel][3]]], ["≈ " + D.nz(ORG[st.sel][1] * 100, 0) + " % du métabolisme de base"]); else D.head(ctx, W, [["Besoins : "], [D.fx(tot, 0) + " kcal par jour", D.OTX]], [D.fx(MB, 0) + " kcal au repos × " + D.nz(fa, 3) + " (" + ANOM[n] + ")", D.fx(MB, 0) + " kcal au repos × " + D.nz(fa, 3)]);
      D.card(ctx, 10, 90, W - 20, H - 100);
      var sol = G.sol = 548, ech = G.ech = (sol - 126) / 200, HH = h.value * ech, top = sol - HH, bmi = m.value / Math.pow(h.value / 100, 2), wf = D.clamp(Math.sqrt(bmi / 21), 0.72, 1.55), cx = mob ? 104 : W * 0.30, mv = st.b * (0.35 + 0.2 * n) * Math.sin(T0 * (2 + n * 0.9)) * (on ? (t > 15.6 ? D.u(t, 15.6, 16.2) : 0) : 1), bat = 1 + 0.10 * Math.pow(Math.max(0, Math.sin(T0 * (3.4 + 0.9 * n * st.b) * 1.9)), 3);
      var base = G.base = sol, mx = tot > 3400 || MB > 3400 ? 5000 : tot > 2450 ? 3500 : 2500; if (on) mx = 2500; st.ec += (mx - st.ec) * Math.min(1, (dt || 0.05) * 6); if (Math.abs(mx - st.ec) < 2) st.ec = mx; var pk = (base - 128) / st.ec, cw = mob ? 44 : 62, x0 = mob ? W - 148 : W * 0.60, x1 = x0 + cw, acc = 0, seg = [];
      D.raw(ctx, function(){
        /* fond du montage, toise */
        D.rr(ctx, 20, 100, W - 40, sol - 100, 10); ctx.fillStyle = D.lin(ctx, 0, 100, 0, sol, dk ? [[0, "#182a46"], [1, "#1f3453"]] : [[0, "#f7fafd"], [1, "#e9f0f8"]]); ctx.fill(); var xt = 32, cm; ctx.strokeStyle = dk ? "#7f97ba" : "#8a9bb1"; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(xt, sol); ctx.lineTo(xt, sol - 200 * ech); for (cm = 0; cm <= 200; cm += 10){ ctx.moveTo(xt, sol - cm * ech); ctx.lineTo(xt + (cm % 50 ? 5 : 10), sol - cm * ech); } ctx.stroke(); G.tx = xt; G.ty = sol - HH;
        /* colonne vide */
        D.rr(ctx, x0, base - st.ec * pk, cw, st.ec * pk, 8); ctx.fillStyle = dk ? "rgba(140,170,215,.10)" : "rgba(120,145,180,.13)"; ctx.fill(); });
      [50, 100, 150, 200].forEach(function(v){ var z = v / h.value, bras = z > 0.40 && z < 0.88 && cx - HH * 0.175 * Math.sqrt(wf) * Math.max(1, Math.sqrt(wf)) < 70; if (Math.abs(v - h.value) * ech > 14 && !bras) D.T(ctx, String(v), 45, sol - v * ech, {s: 12.2, w: 600, c: D.MUT, a: "left"}); });
      var focus = on ? (t > 11.4 && t < 15.6 ? [0, 1, 0, 1, 0, 1] : null) : st.sel >= 0 ? ORG.map(function(o, j){ return j === st.sel ? 1 : 0; }) : null;
      function ray(j, fn){ ctx.save(); fn(focus && !focus[j] ? 0.28 : 1); ctx.restore(); }
      D.raw(ctx, function(){ /* balance */ var bw = mob ? 66 : 86; D.rr(ctx, cx - bw, sol - 2, bw * 2, 14, 7); ctx.fillStyle = D.lin(ctx, 0, sol - 2, 0, sol + 12, dk ? [[0, "#6d86ac"], [1, "#3b5074"]] : [[0, "#ffffff"], [1, "#b7c6d9"]]); ctx.fill(); ctx.strokeStyle = dk ? "#8fb4e4" : "#93a7c0"; ctx.lineWidth = 1.2; ctx.stroke(); ell(ctx, cx, sol, 0.10 * HH, 4, 0, dk ? "rgba(0,8,20,.5)" : "rgba(30,50,80,.18)");
        /* halo de chaleur */
        for (i = 0; i < 3; i++){ var u = (T0 * 0.28 + i / 3) % 1; ctx.save(); ctx.globalAlpha = 0.20 * (1 - u) * (0.7 + 0.5 * st.b * n / 2); ctx.strokeStyle = "#e9893a"; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(cx, top + HH * 0.48, HH * (0.17 * wf + 0.10 * u), HH * (0.50 + 0.035 * u), 0, Math.PI, TAU); ctx.stroke(); ctx.restore(); } });
      var B, bob = Math.abs(mv) * 3; D.raw(ctx, function(){ B = corps(ctx, cx, top - bob, HH, wf, dk, mv, ray); organes(ctx, B, HH, wf, bat, ray); });
      /* segments de la colonne et filets d'énergie */
      G.org = []; ORG.forEach(function(o, j){ var f = D.clamp(st.a * 6 - j, 0, 1), y0 = base - acc * MB * pk, v = o[1] * f; acc += v; seg.push([y0, base - acc * MB * pk, f]); }); G.seg = seg; var ymb = base - MB * pk; G.ymb = ymb;
      D.raw(ctx, function(){ ctx.save(); D.rr(ctx, x0, base - st.ec * pk, cw, st.ec * pk, 8); ctx.clip(); seg.forEach(function(s, j){ if (s[0] - s[1] < 0.5) return; var col = ORG[j][2]; ctx.globalAlpha = focus && !focus[j] ? 0.35 : 1; ctx.fillStyle = D.lin(ctx, x0, 0, x1, 0, [[0, D.shade(col, 0.04)], [0.3, D.shade(col, 0.34)], [0.7, col], [1, D.shade(col, -0.20)]]); ctx.fillRect(x0, s[1], cw, s[0] - s[1]); ctx.fillStyle = dk ? "#16243a" : "#ffffff"; ctx.globalAlpha = 1; ctx.fillRect(x0, s[1] - 1, cw, 2); });
        if (st.b > 0.01 && st.a >= 1){ var ya = ymb - MB * (fa - 1) * pk * st.b; ctx.fillStyle = D.lin(ctx, x0, 0, x1, 0, [[0, AC], [0.3, D.shade(AC, 0.4)], [0.7, AC], [1, D.shade(AC, -0.2)]]); ctx.fillRect(x0, ya, cw, ymb - ya - 1); } ctx.restore(); });
      ORG.forEach(function(o, j){ var s = seg[j], ox = B.X(PO[j][0], j === 5 ? 0 : 1), oy = B.Y(PO[j][1]), ym = (base - ORG.slice(0, j).reduce(function(z, q){ return z + q[1]; }, 0) * MB * pk) - o[1] * MB * pk / 2, al = s[2] * (focus && !focus[j] ? 0.25 : 1); G.org.push([B.X(j === 3 ? -0.03 : j === 1 ? 0.053 : j === 5 ? 0 : PO[j][0] - 0.01, 1), oy]); if (al <= 0) return; var P = [[ox, oy], [ox + (x0 - ox) * 0.42, oy], [x0 - (x0 - ox) * 0.42, ym], [x0 - 3, ym]]; function bz(u){ var q = 1 - u; return [0, 1].map(function(d){ return q * q * q * P[0][d] + 3 * q * q * u * P[1][d] + 3 * q * u * u * P[2][d] + u * u * u * P[3][d]; }); }
        ctx.save(); ctx.globalAlpha *= al; D.raw(ctx, function(){ ctx.beginPath(); ctx.moveTo(P[0][0], P[0][1]); ctx.bezierCurveTo(P[1][0], P[1][1], P[2][0], P[2][1], P[3][0], P[3][1]); ctx.lineWidth = 3.6; ctx.strokeStyle = dk ? "rgba(22,36,58,.9)" : "rgba(255,255,255,.9)"; ctx.stroke(); ctx.lineWidth = 1.8; ctx.strokeStyle = o[2]; ctx.stroke(); D.disc(ctx, ox, oy, 3.4, "#ffffff"); D.disc(ctx, ox, oy, 2.4, o[2]); var nb = Math.round(1 + o[1] * 14); for (var z = 0; z < nb; z++){ var u = (T0 * 0.42 + z / nb + j * 0.13) % 1, q = bz(u); ctx.globalAlpha = al * Math.min(1, 6 * u, 6 * (1 - u)); D.disc(ctx, q[0], q[1], 3.2, o[2]); D.disc(ctx, q[0] - 0.8, q[1] - 0.9, 1.1, "rgba(255,255,255,.8)"); } }); ctx.restore();
        if (s[2] > 0.6){ ctx.save(); ctx.globalAlpha *= D.u(s[2], 0.6, 1) * (focus && !focus[j] ? 0.45 : 1); D.T(ctx, o[0], x1 + 9, ym, {s: 14, w: 800, c: o[3], a: "left"}); ctx.restore(); } });
      /* repère du MB et total */
      if (st.a >= 1 && (!on || t >= 7)) D.raw(ctx, function(){ ORG.forEach(function(o, j){ if (seg[j][0] - seg[j][1] > 13) D.T(ctx, D.fx(MB * o[1], 0), x0 + cw / 2, (seg[j][0] + seg[j][1]) / 2 + 0.5, {s: mob ? 13 : 14, w: 800, c: focus && !focus[j] ? "rgba(255,255,255,.6)" : "#ffffff"}); }); });
      if (st.a >= 1 && st.b > 0.5){ D.line(ctx, [[x0 - 5, ymb], [x1 + 6, ymb]], D.BLUE, 2.4); D.T(ctx, on && t >= 22.4 ? (mob ? "73 %" : "repos : 73 %") : (mob ? "" : "repos : ") + D.fx(MB, 0), x1 + 9, ymb, {s: 14, w: 800, c: D.BLUE, a: "left", halo: true}); }
      var yt = ymb - MB * (fa - 1) * pk * st.b; if (st.b > 0.3 && st.a >= 1){ D.T(ctx, "activité", x1 + 9, (ymb + yt) / 2, {s: 14, w: 800, c: D.OTX, a: "left"}); } if (!on || t >= 18){ D.T(ctx, D.fx(tot, 0) + " kcal", x0 + cw / 2, yt - 15, {s: mob ? 15 : 17, w: 800, c: D.OTX}); } else if (t >= 7 && t < 15.6) D.T(ctx, "1 588 kcal", x0 + cw / 2, ymb - 15, {s: mob ? 15 : 17, w: 800, c: D.BLUE});
      G.col = [x0, x1, yt]; if (!on){ D.appel(ctx, x1, yt, 8, AC, T0); D.dot(ctx, x1, yt, D.OTX, 7); }
      /* poignées : toise et balance */
      D.raw(ctx, function(){ D.line(ctx, [[32, sol - HH], [cx - 0.05 * HH, sol - HH]], dk ? "#8fb4e4" : "#8a9bb1", 1.4, [5, 4]); }); if (!on) D.appel(ctx, 32, sol - HH, 7, D.BLUE, T0); D.dot(ctx, 32, sol - HH, D.BLUE, 6); D.T(ctx, D.nz(h.value, 0) + " cm", 43, sol - HH - 12, {s: 13.5, w: 800, c: D.BLUE, a: "left"});
      var b0 = cx - (mob ? 62 : 84), b1 = cx + (mob ? 14 : 30), yb = sol + 32; G.bal = [b0, b1, yb]; D.raw(ctx, function(){ D.line(ctx, [[b0, yb], [b1, yb]], dk ? "#2f4160" : "#dbe3ec", 6); }); var xm = D.lerp(b0, b1, (m.value - 30) / 90); D.line(ctx, [[b0, yb], [xm, yb]], D.BLUE, 6); if (!on) D.appel(ctx, xm, yb, 7, D.BLUE, T0); D.dot(ctx, xm, yb, D.BLUE, 6.5); D.T(ctx, D.nz(m.value, 0) + " kg", b1 + 16, yb, {s: 15, w: 800, c: D.BLUE, a: "left"}); D.T(ctx, (sx.value === "m" ? "garçon" : "fille").replace(/.*/, function(z){ return a.value >= 18 ? (sx.value === "m" ? "homme" : "femme") : z; }) + ", " + D.nz(a.value, 0) + " ans", W - 24, yb, {s: 14, w: 700, c: D.MUT, a: "right"});
      V.end();
      var c1 = on && t < 7, c2 = on && t < 18, c3 = on && t < 22.4, kjt = tot * 4.184; ro.set(0, c1 ? "?" : D.fx(MB, 0) + " kcal (≈ " + D.fx(MB * 4.184, 0) + " kJ)"); ro.set(1, c2 ? "?" : D.fx(tot, 0) + " kcal (≈ " + D.fx(kjt, 0) + " kJ)"); ro.set(2, c2 ? "?" : "≈ " + D.fx(kjt * 0.4 / 50, 0) + " mol"); ro.set(3, c3 ? "?" : "≈ " + D.fx(100 / fa, 0) + " %");
      nt(c1 ? "Repos complet, à jeun, au chaud : chaque organe dépense quand même de l'énergie. La colonne les additionne." : "MB = 10 × " + D.nz(m.value, 0) + " + 6,25 × " + D.nz(h.value, 0) + " − 5 × " + D.nz(a.value, 0) + (sx.value === "m" ? " + 5" : " − 161") + " = " + D.nz(MB, 2) + " kcal par jour (formule de Mifflin–St Jeor)." + (c2 ? "" : " Avec l'activité : × " + D.nz(fa, 3) + D.sg(tot, 0) + D.fx(tot, 0) + " kcal par jour."), ""); }
    drive(0); k.draw(function(){ render(0); }); k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } render(dt); }).play();
  }
});
})();
/* </v8 b4-c07-mb> */

/* <v8 b4-c07-bilan> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : une grande balance sur la table ; à gauche ce que tu manges, à droite ce que tu dépenses ; dessous, la masse en 90 jours */
var Q = D.Q, H = 620, OTX = "#b85c00", BLX = "#1f57b0";
SFA.sim({
  id: "b4-c07-bilan", ch: "c07", tag: "Bilan · balance",
  titre: "Bilan énergétique du jour",
  resume: "Une grande balance sur la table : à gauche les aliments de ta journée, à droite l'énergie que tu dépenses. La courbe montre ce que devient la masse en 90 jours.",
  but: "Touche un aliment posé devant la balance : il saute sur le plateau. Touche-le sur le plateau pour l'enlever. Glisse le point bleu pour changer la dépense du jour, et la maquette pour la tourner (double-clic : le fléau revient de face).",
  aRetenir: "Énergie des nutriments : glucides ≈ 17 kJ/g, protéines ≈ 17 kJ/g, lipides ≈ 37 kJ/g (≈ 4, 4 et 9 kcal/g). Bilan = apports − dépenses ; un bilan positif durable est stocké (surtout en lipides : 1 kg de graisse corporelle ≈ 32 000 kJ), un bilan négatif puise dans les réserves.",
  piege: "Projection simplifiée : le corps s'adapte et la dépense change avec la masse. Compositions des portions arrondies, d'après des tables nutritionnelles courantes. Les repères de répartition (≈ 50-55 % glucides, 30-35 % lipides, 10-15 % protéines) sont indicatifs.",
  build: function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 27.2, T0 = 0, G = {}, mem = {}, orb = Q.orbite(c), prise = false;
    /* portion : [nom, glucides, lipides, protéines] en g */
    var F = [["tartine", 19, 1, 3], ["céréales", 30, 2, 3], ["lait, 25 cL", 12, 4, 8], ["pâtes", 75, 2, 13], ["frites", 70, 30, 7], ["steak", 0, 15, 39], ["fromage", 0, 9, 7], ["yaourt", 6, 4, 5], ["légumes", 8, 0, 3], ["pomme", 18, 0, 0], ["soda, 33 cL", 35, 0, 0], ["chocolat", 28, 15, 3]], MATIN = [1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 0, 0];
    function kj(i){ return F[i][1] * 17 + F[i][2] * 37 + F[i][3] * 17; }
    var st = {n: MATIN.slice(), E: 1840, vol: [], sel: 4, j: 90};
    var d = k.slider("Dépense journalière", 6000, 16000, 100, 10000, "kJ", function(){ stop(); });
    k.button("Journée type", function(){ stop(); st.n = [4, 1, 2, 1, 0, 1, 1, 1, 2, 2, 0, 1]; st.vol = []; }, true); k.button("Petit-déjeuner seul", function(){ stop(); st.n = MATIN.slice(); st.vol = []; }); k.button("Vider le plateau", function(){ stop(); st.n = st.n.map(function(){ return 0; }); st.vol = []; });
    var demo = D.demo(k, function(){ d.set(10000); orb.remet(); drive(0); }), ro = k.readouts(["Apports", "Bilan", "Glucides / lipides / protéines", "Variation de masse en 90 jours"]), nt = D.note(k);
    function stop(){ if (demo.on){ demo.stop(); st.vol = []; st.j = 90; } }
    function total(n){ var g = 0, l = 0, p = 0; n.forEach(function(q, i){ g += q * F[i][1]; l += q * F[i][2]; p += q * F[i][3]; }); return {g: g, l: l, p: p, tot: g * 17 + l * 37 + p * 17}; }
    /* ---- démo : les aliments arrivent un par un, tout se déduit de t ---- */
    var EV = [[0.5, 2], [0.95, 0], [1.4, 3], [1.85, 5], [2.3, 8], [2.75, 7], [3.2, 0], [3.65, 10], [4.1, 6], [4.55, 9], [5, 8], [5.45, 0], [5.9, 11], [6.35, 10], [12.4, 4]], DV = 0.6;
    function drive(t){ var n = MATIN.slice(), E = 1840, L = []; EV.forEach(function(e){ if (t >= e[0] + DV) n[e[1]]++; else if (t >= e[0]) L.push([e[1], (t - e[0]) / DV, n[e[1]]]); E += kj(e[1]) * D.ease(D.u(t, e[0] + DV, e[0] + DV + 0.5)); }); st.n = n; st.E = E; st.vol = L; st.j = t < 12 ? 90 * D.ease(D.u(t, 8, 10.6)) : 90 * D.u(t, 18.6, 21.5); if (+d.value !== 10000) d.set(10000); }
    var TI = [[0, 0, 0, ["Où va l'énergie", "que tu ne dépenses pas ?"]],
      [3.2, [["On remplit le plateau du jour"]]],
      [7.6, [["Autant mangé que dépensé", "#0f7a5c"]], ["≈ 10 000 kJ des deux côtés : la masse reste stable", "≈ 10 000 kJ de chaque côté : masse stable"]],
      [12, [["On ajoute une portion de frites"]]],
      [14.4, [["2 507 kJ en trop", OTX], [" par jour"]], ["12 507 kJ mangés, 10 000 kJ dépensés"]],
      [18.5, [["Et si ça dure 90 jours ?"]]],
      [21.6, [["L'excès est "], ["stocké en graisse", "#c8372d"]], ["≈ +7,1 kg en 90 jours si rien ne change", "≈ +7,1 kg en 90 jours"]]];
    /* ---- géométrie ---- */
    /* u = vers la droite de l'écran, v = vers toi : le fléau au repos est horizontal sur l'écran */
    function UV(u, v){ return [(u + v) * 0.70711, (v - u) * 0.70711]; }
    var A1 = 1.03, LB = 0.86, CB = 1.08, RP = 0.42, LC = 0.72;
    var SL = [[-0.725, 0.56], [-0.435, 0.56], [-0.145, 0.56], [0.145, 0.56], [0.725, 0.56], [0.435, 0.56], [-0.435, 0.85], [-0.145, 0.85], [0.145, 0.85], [0.435, 0.85], [-0.145, 1.13], [0.145, 1.13]];
    var SP = [[-0.21, 0.13], [0.28, -0.04], [-0.17, -0.24], [-0.27, -0.06], [-0.08, -0.05], [0.20, 0.13], [-0.09, 0.28], [0.00, 0.12], [0.01, -0.25], [0.10, -0.05], [0.18, -0.24], [0.11, 0.28]];
    function tilt(){ return D.clamp((st.E - d.value) / 12000, -0.2, 0.2) + 0.007 * Math.sin(T0 * 1.5); }
    function bout(s, th){ var q = UV(s * LB * Math.cos(th), 0); return [q[0], q[1], CB + s * LB * Math.sin(th)]; }   /* s = -1 : plateau des apports */
    function haut(s, th){ return bout(s, th)[2] - LC; }
    /* ---- aliments en volume ; z = taille ---- */
    function aliment(ctx, Y, i, a, b, h, z){ var n = Y.n, p, j, s = Y.S * z; function C(x){ return n ? D.shade(x, -0.18) : x; }
      if (i === 0){ Y.boite(ctx, a - 0.085 * z, b - 0.065 * z, h, 0.17 * z, 0.13 * z, 0.032 * z, [C("#f6dfae"), C("#c98f48"), C("#ad7432")]); Y.poly(ctx, [[a - 0.06 * z, b - 0.042 * z, h + 0.034 * z], [a + 0.06 * z, b - 0.042 * z, h + 0.034 * z], [a + 0.06 * z, b + 0.042 * z, h + 0.034 * z], [a - 0.06 * z, b + 0.042 * z, h + 0.034 * z]], C("#e2793a")); }
      else if (i === 1 || i === 3){ Y.cyl(ctx, a, b, h, 0.052 * z, 0.02 * z, C("#b9c8dd")); Y.cyl(ctx, a, b, h + 0.02 * z, 0.088 * z, 0.055 * z, C(i === 1 ? "#8fb4dd" : "#e4eaf2"), {haut: C("#ffffff")}); Y.disque(ctx, a, b, h + 0.077 * z, 0.074 * z, C(i === 1 ? "#fff6e0" : "#f2cf63")); for (j = 0; j < 9; j++){ var g = j * 2.4, r = 0.02 * Math.sqrt(j) * z; p = Y.I(a + r * Math.cos(g), b + r * Math.sin(g), h + 0.08 * z); if (i === 1) D.disc(ctx, p[0], p[1], 0.017 * s, C(j % 2 ? "#d99a2e" : "#eab54a")); else { ctx.strokeStyle = C(j % 2 ? "#d9a22c" : "#fbe394"); ctx.lineWidth = Math.max(1.2, 0.014 * s); ctx.beginPath(); ctx.arc(p[0], p[1], 0.022 * s, g, g + 3.6); ctx.stroke(); } } }
      else if (i === 2){ Y.cyl(ctx, a, b, h, 0.046 * z, 0.115 * z, C("#f1f4fa"), {haut: C("#ffffff")}); p = Y.I(a, b, h + 0.115 * z); var q = Y.I(a, b, h + 0.15 * z); ctx.strokeStyle = n ? "rgba(190,215,245,.8)" : "rgba(70,110,150,.75)"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.ellipse(q[0], q[1], 0.05 * z * Y.rx, 0.05 * z * Y.ry, 0, 0, 6.2832); ctx.moveTo(q[0] - 0.05 * z * Y.rx, q[1]); ctx.lineTo(p[0] - 0.046 * z * Y.rx, p[1]); ctx.moveTo(q[0] + 0.05 * z * Y.rx, q[1]); ctx.lineTo(p[0] + 0.046 * z * Y.rx, p[1]); ctx.stroke(); }
      else if (i === 4){ for (j = 0; j < 9; j++){ var u = a - 0.036 * z + (j % 3) * 0.036 * z, v = b - 0.022 * z + Math.floor(j / 3) * 0.022 * z; Y.tige(ctx, [u, v, h + 0.06 * z], [u + 0.012 * z * (j % 3 - 1), v, h + (0.145 + 0.02 * ((j * 7) % 4) / 2) * z], 0.02 * z, C(j % 2 ? "#f0c24a" : "#f7d672")); } Y.boite(ctx, a - 0.056 * z, b - 0.036 * z, h, 0.112 * z, 0.072 * z, 0.085 * z, [C("#a82a20"), C("#d8443a"), C("#b4302a")]); }
      else if (i === 5){ Y.cyl(ctx, a, b, h, 0.088 * z, 0.034 * z, C("#7b3f25"), {haut: C("#9c5836")}); Y.disque(ctx, a - 0.03 * z, b + 0.02 * z, h + 0.036 * z, 0.022 * z, C("#f0dcc6")); for (j = -1; j < 2; j++){ p = Y.I(a + 0.03 * z + j * 0.025 * z, b - 0.045 * z, h + 0.036 * z); q = Y.I(a + 0.03 * z + j * 0.025 * z, b + 0.04 * z, h + 0.036 * z); D.line(ctx, [p, q], C("#6b3319"), 1.5); } }
      else if (i === 6){ var A = [a - 0.085 * z, b + 0.055 * z], B = [a + 0.085 * z, b + 0.055 * z], E = [a + 0.04 * z, b - 0.07 * z], t = 0.07 * z; Y.poly(ctx, [[B[0], B[1], h], [E[0], E[1], h], [E[0], E[1], h + t], [B[0], B[1], h + t]], C("#d99f22")); Y.poly(ctx, [[A[0], A[1], h], [B[0], B[1], h], [B[0], B[1], h + t], [A[0], A[1], h + t]], C("#f2c246")); Y.poly(ctx, [[A[0], A[1], h + t], [B[0], B[1], h + t], [E[0], E[1], h + t]], C("#ffe08a")); [[-0.02, 0.03, 0.012], [0.04, 0.045, 0.015], [-0.05, 0.02, 0.009]].forEach(function(m){ p = Y.I(a + m[0] * z, b + 0.055 * z, h + m[1] * z); D.disc(ctx, p[0], p[1], m[2] * s, C("#cf9a1c")); }); }
      else if (i === 7){ Y.cyl(ctx, a, b, h, 0.046 * z, 0.032 * z, C("#4f8fd0")); Y.cyl(ctx, a, b, h + 0.032 * z, 0.048 * z, 0.042 * z, C("#f4f7fb"), {haut: C("#cfd8e4")}); }
      else if (i === 8){ Y.cyl(ctx, a, b, h, 0.026 * z, 0.05 * z, C("#b8d78a")); [[-0.035, -0.02, 0.075, "#3f8f46"], [0.035, -0.02, 0.075, "#4aa052"], [0, 0.03, 0.07, "#55ad5c"], [0, -0.005, 0.11, "#67bd6c"]].forEach(function(m){ Y.bille(ctx, a + m[0] * z, b + m[1] * z, h + m[2] * z, 0.042 * z, C(m[3])); }); }
      else if (i === 9){ Y.bille(ctx, a, b, h + 0.06 * z, 0.062 * z, C("#d43c33")); Y.tige(ctx, [a, b, h + 0.11 * z], [a + 0.01 * z, b, h + 0.15 * z], 0.012 * z, "#6b4423"); p = Y.I(a + 0.02 * z, b, h + 0.145 * z); ctx.fillStyle = C("#57a24f"); ctx.beginPath(); ctx.ellipse(p[0] + 0.03 * s, p[1] + 1, 0.034 * s, 0.015 * s, -0.5, 0, 6.2832); ctx.fill(); }
      else if (i === 10){ Y.cyl(ctx, a, b, h, 0.042 * z, 0.135 * z, C("#c9302a"), {haut: C("#c6ced9")}); p = Y.I(a, b, h + 0.05 * z); q = Y.I(a, b, h + 0.08 * z); ctx.fillStyle = "rgba(255,255,255,.92)"; var rx = 0.042 * z * Y.rx, ry = 0.042 * z * Y.ry; ctx.beginPath(); ctx.ellipse(p[0], p[1], rx, ry, 0, 0, Math.PI); ctx.lineTo(q[0] - rx, q[1]); ctx.ellipse(q[0], q[1], rx, ry, 0, Math.PI, 0, true); ctx.closePath(); ctx.fill(); }
      else { Y.boite(ctx, a - 0.08 * z, b - 0.055 * z, h, 0.16 * z, 0.11 * z, 0.026 * z, C("#6a3b22")); for (j = 1; j < 4; j++) D.line(ctx, [Y.I(a + (-0.08 + 0.04 * j) * z, b - 0.055 * z, h + 0.027 * z), Y.I(a + (-0.08 + 0.04 * j) * z, b + 0.055 * z, h + 0.027 * z)], C("#4c2612"), 1.3); D.line(ctx, [Y.I(a - 0.08 * z, b, h + 0.027 * z), Y.I(a + 0.08 * z, b, h + 0.027 * z)], C("#4c2612"), 1.3); } }
    var PILE = {0: 0.036, 5: 0.04, 11: 0.03, 6: 0.075};
    function plateau(ctx, Y, s, th, n){ var o = bout(s, th), z = haut(s, th), i, L = [], fil = n ? "#9fb2cf" : "#7f8fa5"; function pos(u, v){ var q = UV(u, v); return [o[0] + q[0], o[1] + q[1]]; } function corde(u, v){ var q = pos(u, v); Y.tige(ctx, [q[0], q[1], z], [o[0], o[1], o[2]], 0.011, fil); }
      Y.disque(ctx, o[0], o[1], 0.004, 0.40, n ? "#000814" : "#3b2a17", 0.18); corde(0, -RP * 0.97); Y.cyl(ctx, o[0], o[1], z - 0.05, RP * 0.86, 0.03, n ? "#546a8c" : "#a9b9cd"); Y.cyl(ctx, o[0], o[1], z - 0.025, RP, 0.025, n ? "#6a80a3" : "#c3cfde", {haut: n ? "#7d93b5" : "#f1f5fa"}); Y.disque(ctx, o[0], o[1], z + 0.002, RP * 0.91, n ? "#64799a" : "#dbe4ee");
      if (s < 0) st.n.forEach(function(q, i){ for (var j = 0; j < Math.min(q, PILE[i] ? 5 : 3); j++) (function(j){ var q2 = pos(SP[i][0] - (PILE[i] ? 0 : j * 0.045), SP[i][1] - (PILE[i] ? 0 : j * 0.05)), h = z + 0.004 + (PILE[i] || 0) * j; L.push([q2[0] + (PILE[i] ? j * 0.001 : 0), q2[1], function(){ aliment(ctx, Y, i, q2[0], q2[1], h, 1); }]); })(j); });
      else { var m = d.value / 2000; for (i = 0; i < Math.ceil(m - 1e-6); i++) (function(i){ var f = Math.pow(Math.min(1, m - i), 0.34), nb = Math.ceil(m - 1e-6), r1 = Math.min(4, nb - 4), q = i < 4 ? pos(-0.24 + i * 0.16, nb > 4 ? 0.11 : 0) : pos((i - 4 - (r1 - 1) / 2) * 0.17, -0.13), r = 0.070 * f, hh = 0.15 * f, co = n ? "#3f6db0" : "#3f78c4"; L.push([q[0], q[1], function(){ Y.cyl(ctx, q[0], q[1], z, r, hh, co); Y.cyl(ctx, q[0], q[1], z + hh, r * 0.34, 0.03, co); Y.cyl(ctx, q[0], q[1], z + hh + 0.03, r * 0.55, 0.022, co); }]); })(i); }
      Y.trie(ctx, L); corde(-RP * 0.95, 0.06); corde(RP * 0.95, 0.06); }
    function colonne(ctx, Y, th, n){ var la = n ? "#a5813a" : "#d6a545", cl = n ? "#c9a255" : "#edc468", g = bout(-1, th), e = bout(1, th), w = UV(-0.15 * Math.sin(th) * 2.4, 0.03); Y.ombre(ctx, 0, 0, 0.22, 0.25); Y.cyl(ctx, 0, 0, 0, 0.20, 0.05, n ? "#4a3a2a" : "#7a5637"); Y.cyl(ctx, 0, 0, 0.05, 0.13, 0.04, la); Y.cyl(ctx, 0, 0, 0.09, 0.042, CB - 0.11, la); Y.tige(ctx, [g[0], g[1], g[2]], [e[0], e[1], e[2]], 0.058, la); [g, e].forEach(function(q){ Y.bille(ctx, q[0], q[1], q[2], 0.042, cl); }); Y.bille(ctx, 0, 0, CB, 0.068, cl); Y.tige(ctx, [0, 0, CB - 0.05], [w[0], w[1], CB - 0.30], 0.018, n ? "#ff8a80" : "#c8372d"); }
    function decor(x, Y){ function P(u, v, z){ var q = UV(u, v); return [q[0], q[1], z]; } Y.socle(x, -A1, A1, -A1, A1, {sol: "parquet", ep: 0.14}); var e = A1 * 1.41421 - 0.09, v0 = 0.40, n = Y.n; Y.poly(x, [P(v0 - e, v0, 0.004), P(e - v0, v0, 0.004), P(0, e, 0.004)], n ? "#2c4062" : "#ffffff"); Y.poly(x, [P(v0 - e + 0.10, v0 + 0.04, 0.006), P(e - v0 - 0.10, v0 + 0.04, 0.006), P(0, e - 0.06, 0.006)], n ? "#3a5179" : "#e7eef6"); }
    /* ---- gestes ---- */
    function vise(p){ var r = null, m = 21; (G.sol || []).forEach(function(q, i){ var e = Math.hypot(p.x - q[0], p.y - q[1]); if (e < m){ m = e; r = ["+", i]; } }); m = Math.min(m, 15); (G.pla || []).forEach(function(q, i){ var e = Math.hypot(p.x - q[0], p.y - q[1]); if (st.n[i] && e < m){ m = e; r = ["-", i]; } }); return r; }
    c.pointer(function(type, q){ var p = V.pt(q), R = G.R, h = R && p.x > R[0] - 12 && p.x < R[1] + 12 && Math.abs(p.y - R[2]) < 15, v = p.y < 428 ? vise(p) : null; if (orb.geste(type, p, h || v || p.y > 428)) return; if (type === "move"){ c.cv.style.cursor = h ? "ew-resize" : v ? "pointer" : p.y < 428 ? "grab" : "default"; if (!demo.on && v) st.sel = v[1]; return; }
      if (type === "down"){ if (h) prise = true; else if (v){ stop(); st.sel = v[1]; if (v[0] === "+"){ if (st.n[v[1]] + st.vol.filter(function(z){ return z[0] === v[1]; }).length < 9) st.vol.push([v[1], 0]); } else st.n[v[1]]--; } } if (prise && (type === "down" || type === "drag")){ stop(); d.set(Math.round(D.clamp((p.x - R[0]) / (R[1] - R[0]) * 16000, 6000, 16000) / 100) * 100); } if (type === "up") prise = false; });
    function question(ctx, W, L){ var s = W < 420 ? 25 : 30, n = D.dk(ctx); D.raw(ctx, function(){ L.forEach(function(l, j){ D.T(ctx, l, W / 2, 30 + j * (s + 6), {s: s, w: 900, c: n ? "#ffffff" : "#10305c"}); }); }); }
    function si(v, n){ return (v > 0 ? "+" : v < 0 ? "−" : "") + D.fx(Math.abs(v), n); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), T = total(st.n), dep = +d.value, bil = T.tot - dep, eq = Math.abs(bil) <= 300, dm = bil * 90 / 32000, i, q, th; 
      Q.fond(ctx, c.W, c.H); if (on && h[3]) question(ctx, W, h[3]); else if (on) Q.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3)); else Q.head(ctx, W, eq ? [["Bilan équilibré", "#0f7a5c"]] : bil > 0 ? [[D.fx(bil, 0) + " kJ en trop", OTX], [" par jour"]] : [["Il manque ", 0], [D.fx(-bil, 0) + " kJ", BLX], [" par jour"]], eq ? ["apports et dépense à 300 kJ près : la masse varie à peine", "à 300 kJ près : la masse varie à peine"] : bil > 0 ? ["l'excès est stocké : ≈ " + si(dm, 1) + " kg en 90 jours", "stocké : ≈ " + si(dm, 1) + " kg en 90 jours"] : ["le corps puise dans ses réserves : ≈ " + si(dm, 1) + " kg en 90 jours", "réserves : ≈ " + si(dm, 1) + " kg en 90 jours"]);
      var SS = Math.min(W / 3.62, 113), CY = 146 + 1.25 * SS; CY += Math.max(0, 420 - CY - 1.2 * SS) * 0.5; var Y = Q.cadre(SS, W / 2, CY, dk, orb, [[-A1, -A1, 0], [-0.61, 0.61, 1.55], [0.61, -0.61, 1.55], [A1, A1, -0.2], [-A1, A1, -0.2], [A1, -A1, -0.2]], W, 92, 430), SA = SL.map(function(z){ return UV(z[0], z[1]); }), PA = SP.map(function(z){ return UV(z[0], z[1]); }); th = tilt();
      G.sol = SA.map(function(z){ return Y.I(z[0], z[1], 0.10); }); var o = bout(-1, th), z0 = haut(-1, th), e = bout(1, th); G.pla = PA.map(function(z){ return Y.I(o[0] + z[0], o[1] + z[1], z0 + 0.05); });
      Q.scene(ctx, function(){ Q.calque(mem, ctx, W, H, "d", function(x){ decor(x, Y); }); var L = [[o[0], o[1], function(){ plateau(ctx, Y, -1, th, dk); }], [0, 0, function(){ colonne(ctx, Y, th, dk); }], [e[0], e[1], function(){ plateau(ctx, Y, 1, th, dk); }]];
        Y.trie(ctx, L); Y.trie(ctx, SA.map(function(z, i){ return [z[0], z[1], function(){ if (!on && st.sel === i) Y.disque(ctx, z[0], z[1], 0.008, 0.145, dk ? "#ffb060" : "#f6b26b", 0.6); Y.disque(ctx, z[0] + 0.015, z[1] + 0.015, 0.009, 0.10, "#1b2c47", 0.16); aliment(ctx, Y, i, z[0], z[1], 0.01, 1.36); }]; }));
        st.vol.forEach(function(v){ var i = v[0], u = D.ease(v[1]), nb = st.n[i], a = D.lerp(SA[i][0], o[0] + PA[i][0], u), b = D.lerp(SA[i][1], o[1] + PA[i][1], u), c2 = D.lerp(0.02, z0 + (PILE[i] ? PILE[i] * Math.min(nb, 4) : 0), u) + 0.45 * Math.sin(Math.PI * u); aliment(ctx, Y, i, a, b, c2, D.lerp(1.36, 1, u)); }); });
      /* étiquettes des plateaux */
      var s0 = mob ? 13 : 14, s1 = mob ? 15 : 16.5; q = Y.I(o[0], o[1], o[2]); Q.tag(ctx, q[0], q[1] - 36, [["apports", OTX, s0], [D.fx(Math.round(st.E), 0) + " kJ", null, s1]], q[0], q[1] - 3, W); q = Y.I(e[0], e[1], e[2]); Q.tag(ctx, q[0], q[1] - 36, [["dépense", BLX, s0], [D.fx(dep, 0) + " kJ", null, s1]], q[0], q[1] - 3, W);
      if (!on){ Q.tag(ctx, W - 90, 410, [["+ " + F[st.sel][0] + " : " + D.fx(kj(st.sel), 0) + " kJ", OTX, 13.5]], null, null, W); if (!SFA.studio) orb.conseil(ctx, 96, 416, T0); }
      /* ---- carte : apports et dépense sur la même échelle, puis la masse ---- */
      var x0 = 12, y0 = 434, w0 = W - 24, bx = x0 + 14, R = G.R = [bx + 68, x0 + w0 - (mob ? 92 : 98), y0 + 45], X = function(v){ return D.lerp(R[0], R[1], D.clamp(v, 0, 16000) / 16000); }, j; Q.carte(ctx, x0, y0, w0, H - y0 - 10);
      [[y0 + 21, "apports", st.E, D.OTX, dk ? "#f0a24a" : "#e58a2b"], [y0 + 45, "dépense", dep, D.BLUE, dk ? "#5b93ea" : "#3f78c4"]].forEach(function(b){ D.T(ctx, b[1], bx, b[0], {s: 14, w: 800, c: b[3], a: "left"}); D.raw(ctx, function(){ D.rr(ctx, R[0], b[0] - 6, R[1] - R[0], 12, 6); ctx.fillStyle = dk ? "#2a3a55" : "#e9eef4"; ctx.fill(); ctx.save(); D.rr(ctx, R[0], b[0] - 6, R[1] - R[0], 12, 6); ctx.clip(); ctx.fillStyle = b[4]; ctx.fillRect(R[0], b[0] - 6, X(b[2]) - R[0], 12); ctx.restore(); }); D.T(ctx, D.fx(Math.round(b[2]), 0) + " kJ", x0 + w0 - 14, b[0], {s: 14, w: 800, c: b[3], a: "right"}); });
      if (!on) D.appel(ctx, X(dep), R[2], 8, "#1f57b0", T0); D.dot(ctx, X(dep), R[2], D.BLUE, 7);
      var ab = Math.abs(dm), pa = ab <= 4 ? 2 : ab <= 8 ? 4 : ab <= 20 ? 10 : ab <= 40 ? 20 : 40, M = on ? 8 : Math.max(4, Math.ceil(ab / pa - 1e-9) * pa), lo = on ? -1.6 : dm < -0.5 ? -M : -M * 0.2, hi = on ? 8 : dm < -0.5 ? M * 0.2 : M, yt = [[0, "0"]]; if (on) pa = 4; for (j = pa; j <= M + 1e-9; j += pa){ if (hi > M * 0.5) yt.push([j, "+" + D.nz(j, 0)]); else yt.push([-j, "−" + D.nz(j, 0)]); }
      var A = D.plot(ctx, {L: bx + 30, R: x0 + w0 - (mob ? 74 : 78), T: y0 + 84, B: H - 32, x0: 0, x1: 90, y0: lo, y1: hi, xt: [[0, "0"], [30, "30"], [60, "60"], [90, "90 jours"]], yt: yt}), cm = eq ? D.GREEN : bil > 0 ? D.RED : D.BLUE, nj = on ? st.j : 90; D.T(ctx, "variation de masse (kg)", bx, A.T - 15, {s: 14, w: 800, c: D.INK, a: "left"}); D.line(ctx, [[A.L, A.Y(0)], [A.R, A.Y(0)]], D.MUT, 1.2);
      if (on && t >= 12) D.line(ctx, [[A.X(0), A.Y(0)], [A.X(90), A.Y(88 * 90 / 32000)]], D.GREEN, 2, [5, 4]); var vis = !on || t >= 8 && t < 12 || t >= 18.5; if (vis){ D.line(ctx, [[A.X(0), A.Y(0)], [A.X(nj), A.Y(bil * nj / 32000)]], cm, 3.2); D.dot(ctx, A.X(nj), A.Y(bil * nj / 32000), cm, 5.5); if (nj >= 89.9) D.T(ctx, eq ? "stable" : si(dm, 1) + " kg", A.X(90) + 11, D.clamp(A.Y(dm), A.T + 2, A.B - 3), {s: 14, w: 800, c: cm, a: "left"}); }
      V.end();
      var att = on && t < 7.6, pg = T.tot ? Math.round(T.g * 17 / T.tot * 100) : 0, pl = T.tot ? Math.round(T.l * 37 / T.tot * 100) : 0, cache = on && (t < 10.6 || t >= 12 && t < 21.5); ro.set(0, D.fx(T.tot, 0) + " kJ (≈ " + D.fx(T.tot / 4.184, 0) + " kcal)"); ro.set(1, att ? "?" : si(bil, 0) + " kJ"); ro.set(2, T.tot ? pg + " / " + pl + " / " + D.fx(T.p * 17 / T.tot * 100, 0) + " %" : "—"); ro.set(3, cache ? "?" : "≈ " + si(dm, 1) + " kg");
      nt("Apports : " + D.fx(T.g, 0) + " g de glucides × 17 + " + D.fx(T.l, 0) + " g de lipides × 37 + " + D.fx(T.p, 0) + " g de protéines × 17 = " + D.fx(T.tot, 0) + " kJ. " + (att ? "Un poids bleu = 2 000 kJ dépensés (organes, chaleur, mouvements)." : eq ? "Autant que la dépense, à 300 kJ près : la masse varie à peine." : bil > 0 ? "L'excès est stocké, surtout en graisse (32 000 kJ par kg)." : "Le corps puise dans ses réserves de glycogène et de graisse.") + " Projection simplifiée.", att ? "" : eq ? "ok" : "warn"); }
    k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else { st.vol.forEach(function(v){ v[1] += dt / DV; if (v[1] >= 1) st.n[v[0]] = Math.min(9, st.n[v[0]] + 1); }); st.vol = st.vol.filter(function(v){ return v[1] < 1; }); var g = total(st.n).tot; st.E += (g - st.E) * Math.min(1, dt * 7); if (Math.abs(g - st.E) < 1) st.E = g; } render(); }).play(); drive(0);
  }
});
})();
/* </v8 b4-c07-bilan> */

/* <v8 b4-c07-plante> */
(function(){
var D = SFA.LX8;
/* refonte vague 8 (31/12/2026) : une plante en coupe, de la racine à la feuille, suivie 24 h ; la loupe montre ce que font le chloroplaste et la mitochondrie ; les courbes se tracent avec le soleil */
SFA.sim({
  id: "b4-c07-plante", ch: "c07", tag: "Jour et nuit · plante en coupe",
  titre: "Une plante sur 24 heures : photosynthèse et respiration",
  resume: "Le soleil passe, l'eau monte des racines, la feuille échange ses gaz : l'O₂ produit le jour couvre-t-il l'O₂ consommé en 24 h ?",
  but: "Glisse le soleil (ou la lune) pour changer l'heure et regarde dans la loupe les échanges de la feuille. Règle la durée du jour, la lumière et la température : le bilan sur 24 h devient positif ou négatif.",
  aRetenir: "Une plante fait la photosynthèse (anabolisme : fabrication de glucose) seulement à la lumière, mais elle respire (catabolisme : libération d'énergie) jour et nuit. Elle ne grandit que si, sur 24 h, la photosynthèse dépasse la respiration. Des nuits fraîches réduisent la respiration et améliorent le bilan.",
  piege: "« Une plante ne respire pas le jour » est faux : la respiration continue, masquée par la photosynthèse. Modèle simplifié et valeurs d'exemple : O₂ en µmol par m² de feuille et par seconde, respiration doublée tous les 10 °C, température sans effet sur la photosynthèse, 6 O₂ pour 1 glucose.",
  build: function(k, S){
    var H = 620, c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 29.5, TAU = 6.28319, G = {}, SOL = 350;
    var st = {T: 0, h: 0, run: true, drag: null, touch: false, sv: 0, cum: null, cle: ""};
    var dl = k.slider("Durée du jour", 6, 18, 1, 12, "h", function(){ stop(); }), im = k.slider("Éclairement maximal", 20, 100, 5, 80, "% du plein soleil", function(){ stop(); }), tp = k.slider("Température", 5, 35, 1, 20, "°C", function(){ stop(); });
    var bp = k.button("❚❚ Pause", function(){ stop(); pause(!st.run ? false : true); }), demo = D.demo(k, function(){ pause(false); tp.set(20); drive(0); });
    var ro = k.readouts(["O₂ produit (jour)", "O₂ consommé (24 h)", "Bilan net", "Glucose net"]), nt = D.note(k);
    function pause(p){ st.run = !p; bp.textContent = p ? "▶ Reprendre" : "❚❚ Pause"; }
    function stop(){ if (demo.on){ demo.stop(); dl.set(Math.round(dl.value)); im.set(Math.round(im.value / 5) * 5); if (st.h >= 23.99) st.h = 0; } st.touch = true; }
    /* ---- modèle (inchangé) ---- */
    function lev(){ return 12 - dl.value / 2; }
    function lum(h){ var r = lev(); return h <= r || h >= r + dl.value ? 0 : im.value * Math.sin(Math.PI * (h - r) / dl.value); }
    function Ph(h){ var I = lum(h); return 15 * I / (I + 25); }
    function Rs(){ return 2 * Math.pow(2, (tp.value - 20) / 10); }
    function cumul(){ var q = dl.value + "/" + im.value; if (q !== st.cle){ st.cle = q; var L = [0], n = 960, i, a = 24 / n; for (i = 1; i <= n; i++) L.push(L[i - 1] + (Ph((i - 1) * a) + 4 * Ph((i - 0.5) * a) + Ph(i * a)) / 6 * a * 3.6); st.cum = L; } return st.cum; }   /* mmol/m² : µmol/s × 3 600 s/h ÷ 1 000 */
    function prod(h){ var L = cumul(), x = D.clamp(h, 0, 24) / 24 * (L.length - 1), i = Math.min(L.length - 2, Math.floor(x)); return D.lerp(L[i], L[i + 1], x - i); }
    /* ---- démo : tout l'état se déduit de t ---- */
    var KH = [[0, 0.4], [1.6, 2], [5, 6.2], [8.3, 12], [10.8, 12], [13.2, 13.4], [16.4, 24], [20.4, 24]], K2 = [[20.9, 0], [25, 24], [30, 24]];
    function cle(t, K){ if (t <= K[0][0]) return K[0][1]; for (var i = 1; i < K.length; i++) if (t < K[i][0]) return D.lerp(K[i - 1][1], K[i][1], (t - K[i - 1][0]) / (K[i][0] - K[i - 1][0])); return K[K.length - 1][1]; }
    function drive(t){ var b = t >= 20.7; st.h = t < 20.7 ? cle(t, KH) : cle(t, K2); dl.set(b ? 8 : 12); im.set(b ? 20 : 80); }
    function attente(){ return demo.on && (demo.t < 16.4 || demo.t >= 20.4 && demo.t < 25); }
    function bil(){ var p = Math.round(prod(24)), r = Math.round(Rs() * 24 * 3.6); return {p: p, r: r, n: p - r, g: (p - r) / 6 * 0.18}; }
    function si(v, d){ return (v > 0 ? "+ " : v < 0 ? "− " : "") + D.nz(Math.abs(v), d || 0); }
    function heure(h){ var m = Math.round(h * 60 / 5) * 5; return Math.floor(m / 60) + " h " + ("0" + m % 60).slice(-2); }
    function bilanT(b){ return [[["Bilan : " + si(b.n) + " mmol d'O₂", b.n > 0 ? D.GREEN : b.n < 0 ? D.RED : D.OTX]], b.n > 0 ? ["en 24 h, par m² de feuille : elle peut grandir", "en 24 h, par m² : elle peut grandir"] : b.n < 0 ? ["en 24 h, par m² de feuille : elle vit sur ses réserves", "en 24 h, par m² : elle vit sur ses réserves"] : ["en 24 h, par m² de feuille : ni gain ni perte", "en 24 h, par m² : ni gain ni perte"]]; }
    function titre(){ var t = demo.t, b = bil(); return D.titre(t, [[0, "Que fait une plante la nuit ?", ["on la suit pendant 24 heures, de la racine à la feuille", "on la suit pendant 24 heures"]], [1.6, [["La nuit, elle respire", D.RED]], ["elle consomme 2 µmol d'O₂ par m² et par seconde", "elle consomme 2 µmol d'O₂/m²/s"]], [5.2, [["Le jour, elle rejette de l'O₂", D.GREEN]], ["la photosynthèse dépasse la respiration"]], [8.4, [["À midi : 9,4 µmol d'O₂ rejetés", D.GREEN]], ["11,4 produits − 2 consommés, par m² et par seconde", "11,4 produits − 2 consommés (/m²/s)"]], [10.9, [["Elle respire aussi le jour", D.RED]], ["une part de l'O₂ va du chloroplaste à la mitochondrie", "la mitochondrie prend une part de l'O₂"]], [14.75, "Nuit : plus de photosynthèse", ["la respiration, elle, continue jusqu'au matin", "la respiration, elle, continue"]], [16.4].concat(bilanT(b)), [20.4, "Et 8 h de faible lumière ?", ["jour plus court, 20 % du plein soleil : que devient le bilan ?", "jour court, 20 % du plein soleil"]], [25].concat(bilanT(b))]); }
    /* ---- gestes ---- */
    c.pointer(function(ty, q){ var p = V.pt(q), a = G.astre, g = G.a, sa = a && Math.hypot(p.x - a[0], p.y - a[1]) < 30, sg = g && p.x > g.L - 8 && p.x < g.R + 8 && p.y > g.T - 8 && p.y < g.B + 18;
      if (ty === "move"){ c.cv.style.cursor = sa ? "grab" : sg ? "ew-resize" : "default"; return; }
      if (ty === "down" && (sa || sg)){ stop(); pause(true); st.drag = sa ? "a" : "g"; st.dx = p.x; if (st.drag === "g") st.h = D.clamp(g.ix(p.x), 0, 23.99); }
      if (ty === "drag" && st.drag){ if (st.drag === "g") st.h = D.clamp(g.ix(p.x), 0, 23.99); else { var jour = lum(st.h) > 0; st.h = (st.h + (p.x - st.dx) / (G.W - 76) * (jour ? dl.value : 24 - dl.value) + 24) % 24; st.dx = p.x; } }
      if (ty === "up") st.drag = null; if (st.drag || ty === "up") k.redraw(); });
    var RN = (function(){ var s = 11, L = [], i; function r(){ s = (s * 48271) % 2147483647; return s / 2147483647; } for (i = 0; i < 160; i++) L.push([r(), r(), r()]); return L; })();
    /* ---- molécules ---- */
    function o2(ctx, x, y, a, z){ ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.scale(z || 1, z || 1); [-2.7, 2.7].forEach(function(d){ D.disc(ctx, d, 0, 3.9, "#9d1f18"); D.disc(ctx, d, 0, 3.3, "#e2483b"); D.disc(ctx, d - 1, -1.1, 1.1, "rgba(255,255,255,.6)"); }); ctx.restore(); }
    function co2(ctx, x, y, a, z){ ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.scale(z || 1, z || 1); [-4.6, 4.6].forEach(function(d){ D.disc(ctx, d, 0, 3, "#9d1f18"); D.disc(ctx, d, 0, 2.4, "#e2483b"); }); D.disc(ctx, 0, 0, 3.7, "#111c2c"); D.disc(ctx, 0, 0, 3.1, "#56657c"); D.disc(ctx, -0.9, -1, 1, "rgba(255,255,255,.55)"); ctx.restore(); }
    function sur(P, u){ var L = [0], i, d; for (i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); d = u * L[L.length - 1]; for (i = 1; i < P.length - 1; i++) if (L[i] >= d) break; var f = (d - L[i - 1]) / ((L[i] - L[i - 1]) || 1); return [D.lerp(P[i - 1][0], P[i][0], f), D.lerp(P[i - 1][1], P[i][1], f)]; }
    /* flux le long de P : douze places, dont le nombre occupé suit le débit (0,7 place par µmol) */
    function flux(ctx, P, q, fn, ds, z){ for (var i = 0; i < 12; i++){ var al = D.clamp(q * 0.7 - (i * 5) % 12, 0, 1); if (al <= 0.02) continue; var u = (st.T * 0.24 + i / 12 + ds) % 1, p = sur(P, u); ctx.save(); ctx.globalAlpha *= al * Math.min(1, 8 * u, 8 * (1 - u)); fn(ctx, p[0], p[1], i * 1.3 + st.T * 0.9, z); ctx.restore(); } }
    /* ---- plante ---- */
    function feuille(ctx, x, y, a, L, jour, eauV, i){ ctx.save(); ctx.translate(x, y); ctx.rotate(a); var w = L * 0.26, j; ctx.strokeStyle = "#4c8a3a"; ctx.lineWidth = 3.4; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(L * 0.16, 0); ctx.stroke(); ctx.translate(L * 0.12, 0); L *= 0.88;
      ctx.save(); ctx.shadowColor = "rgba(15,35,20,.28)"; ctx.shadowBlur = 6; ctx.shadowOffsetY = 3; ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(L * 0.18, -w * 1.35, L * 0.68, -w * 1.1, L, 0); ctx.bezierCurveTo(L * 0.68, w * 1.1, L * 0.18, w * 1.35, 0, 0); ctx.closePath(); ctx.fillStyle = D.lin(ctx, 0, -w, 0, w, [[0, D.mix("#3d6f4a", "#8fd06a", jour)], [0.5, D.mix("#2c5a3b", "#55a848", jour)], [1, D.mix("#1f4630", "#2f7f3b", jour)]]); ctx.fill(); ctx.restore();
      ctx.lineWidth = 1; ctx.strokeStyle = D.rgba("#d6f0bd", 0.55); ctx.beginPath(); for (j = 1; j < 6; j++){ var v = j / 6.4, h = w * Math.sin(Math.PI * Math.pow(v, 0.8)) * 0.78; ctx.moveTo(L * v * 0.86, 0); ctx.quadraticCurveTo(L * (v * 0.86 + 0.06), -h * 0.6, L * (v * 0.86 + 0.15), -h); ctx.moveTo(L * v * 0.86, 0); ctx.quadraticCurveTo(L * (v * 0.86 + 0.06), h * 0.6, L * (v * 0.86 + 0.15), h); } ctx.stroke(); ctx.lineWidth = 2.6; ctx.strokeStyle = "#e3f4cf"; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(L * 0.95, 0); ctx.stroke();
      for (j = 0; j < 3; j++){ var u = (G.sv * 0.5 + j / 3 + i * 0.17) % 1; ctx.globalAlpha = Math.min(1, 5 * (1 - u)); D.disc(ctx, L * 0.9 * u, 0, 2, "#1a6fd0"); } ctx.restore(); }
    function racines(px){ var M = [[px, SOL - 2], [px + 2, SOL + 24], [px - 2, SOL + 48], [px + 1, SOL + 80]]; return [[M, 7]].concat([[1, 12, 30, 58], [-1, 14, 38, 60], [1, 34, 58, 48], [-1, 40, 66, 42], [1, 54, 80, 26], [-1, 58, 82, 22]].map(function(q){ return [[[px, SOL + q[1]], [px + q[0] * q[3] * 0.45, SOL + D.lerp(q[1], q[2], 0.35)], [px + q[0] * q[3] * 0.8, SOL + D.lerp(q[1], q[2], 0.75)], [px + q[0] * q[3], SOL + q[2]]], 3.6]; })); }
    function trait(ctx, P, w, col){ ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.beginPath(); ctx.moveTo(P[0][0], P[0][1]); for (var i = 1; i < P.length - 1; i++) ctx.quadraticCurveTo(P[i][0], P[i][1], (P[i][0] + P[i + 1][0]) / 2, (P[i][1] + P[i + 1][1]) / 2); ctx.lineTo(P[P.length - 1][0], P[P.length - 1][1]); ctx.stroke(); }
    function plante(ctx, px, Lf, jour){ var ht = SOL - 164, R = racines(px), i;
      R.forEach(function(q){ trait(ctx, q[0], q[1] + 2.4, "#8a6a42"); }); R.forEach(function(q){ trait(ctx, q[0], q[1], "#ead8b4"); });
      R.slice(1).forEach(function(q, j){ for (i = 0; i < 2; i++){ var u = (G.sv * 0.4 + i / 2 + j * 0.23) % 1, p = sur(q[0], 1 - u); D.disc(ctx, p[0], p[1], 2.1, "#1a6fd0"); } });
      var F = [[0.24, 1, -0.32, 0.86], [0.36, -1, -0.38, 0.94], [0.52, 1, -0.46, 1], [0.66, -1, -0.52, 0.94], [0.82, 1, -0.7, 0.8], [0.9, -1, -0.86, 0.7]];
      ctx.save(); ctx.shadowColor = "rgba(15,35,20,.25)"; ctx.shadowBlur = 6; ctx.shadowOffsetX = 2; D.rr(ctx, px - 8, SOL - ht, 16, ht + 3, 7); ctx.fillStyle = D.lin(ctx, px - 8, 0, px + 8, 0, [[0, "#5f9d48"], [0.25, "#cfe9b4"], [0.75, "#cfe9b4"], [1, "#4f8a3c"]]); ctx.fill(); ctx.restore();
      [-2.6, 2.6].forEach(function(d){ D.line(ctx, [[px + d, SOL + 6], [px + d, SOL - ht + 8]], "#eaf4fc", 3.4); D.line(ctx, [[px + d, SOL + 6], [px + d, SOL - ht + 8]], D.rgba("#1a6fd0", 0.28), 3.4); for (i = 0; i < 11; i++){ var u = (G.sv * 0.16 + i / 11 + (d > 0 ? 0.045 : 0)) % 1; D.disc(ctx, px + d, SOL + 6 - u * (ht - 4), 2, "#1a6fd0"); } });
      F.forEach(function(q, j){ var s = 0.035 * Math.sin(st.T * 1.1 + j * 1.4), a = q[1] > 0 ? q[2] + s : Math.PI - q[2] - s; feuille(ctx, px + q[1] * 6, SOL - ht * q[0], a, Lf * q[3], jour, 0, j); }); feuille(ctx, px, SOL - ht + 6, -1.45 + 0.03 * Math.sin(st.T), Lf * 0.42, jour, 0, 6);
      return [px + 6 + Math.cos(-0.46) * Lf * 0.72, SOL - ht * 0.52 + Math.sin(-0.46) * Lf * 0.72]; }
    /* ---- loupe : une cellule de la feuille, au-dessus d'un stomate ---- */
    function loupe(ctx, x, y, r, P, R, jour, ouv, dk){ var u = r / 100, net = P - R, it = Math.min(P, R), i; ctx.save(); ctx.shadowColor = "rgba(10,25,45,.35)"; ctx.shadowBlur = 16; ctx.shadowOffsetY = 5; D.disc(ctx, x, y, r + 5, "#ffffff"); ctx.restore(); ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.clip(); ctx.translate(x, y); ctx.scale(u, u);
      ctx.fillStyle = D.mix("#aebfd6", "#eef7fd", jour); ctx.fillRect(-100, -100, 200, 200); ctx.fillStyle = D.mix("#93a6c2", "#dcecf7", jour); ctx.fillRect(-100, 58, 200, 60);
      /* cellules voisines */
      [[-150, -66, 62, 98], [88, -66, 70, 98], [-98, -150, 92, 76], [2, -150, 100, 76]].forEach(function(q){ D.rr(ctx, q[0], q[1], q[2], q[3], 16); ctx.fillStyle = D.mix("#7f9c86", "#cfe8b8", jour); ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = D.mix("#5d7a5c", "#8fae5e", jour); ctx.stroke(); });
      D.rr(ctx, -80, -66, 160, 96, 22); ctx.fillStyle = D.lin(ctx, 0, -66, 0, 30, [[0, D.mix("#a9c4a6", "#f1fae2", jour)], [1, D.mix("#89a98c", "#cfe9b0", jour)]]); ctx.fill(); ctx.lineWidth = 4.4; ctx.strokeStyle = D.mix("#66824f", "#93a94f", jour); ctx.stroke();
      /* épiderme inférieur et stomate */
      [[-122, 50, 92], [30, 50, 92]].forEach(function(q){ D.rr(ctx, q[0], q[1], q[2], 19, 7); ctx.fillStyle = D.mix("#c2cba6", "#eef3cf", jour); ctx.fill(); ctx.lineWidth = 2.4; ctx.strokeStyle = "#93a35a"; ctx.stroke(); }); [-1, 1].forEach(function(s){ ctx.beginPath(); ctx.ellipse(s * (ouv + 11), 59.5, 11, 13, 0, 0, TAU); ctx.fillStyle = "#6fb457"; ctx.fill(); ctx.lineWidth = 2.4; ctx.strokeStyle = "#2f6b33"; ctx.stroke(); });
      /* chloroplaste : allumé par la lumière */
      ctx.save(); ctx.translate(-32, -20); if (P > 0){ ctx.shadowColor = "rgba(240,200,40," + 0.95 * D.u(P, 0, 8) + ")"; ctx.shadowBlur = 22 * u; } ctx.beginPath(); ctx.ellipse(0, 0, 33, 19, 0, 0, TAU); ctx.fillStyle = D.rad(ctx, -8, -8, 2, 36, [[0, D.mix("#6f9a72", "#c6efa8", jour)], [0.55, D.mix("#3f6f4a", "#5fb356", jour)], [1, D.mix("#234a31", "#2c7d3a", jour)]]); ctx.fill(); ctx.restore(); ctx.save(); ctx.translate(-32, -20); ctx.lineWidth = 2; ctx.strokeStyle = "#1d5a2b"; ctx.beginPath(); ctx.ellipse(0, 0, 33, 19, 0, 0, TAU); ctx.stroke(); for (i = -1; i <= 1; i++) for (var j = -1; j <= 1; j++){ D.rr(ctx, i * 17 - 6, j * 5.6 - 1.9 + (i ? 0 : 1), 12, 3.8, 1.6); ctx.fillStyle = "#1f6b30"; ctx.fill(); } ctx.restore();
      /* mitochondrie : active jour et nuit */
      ctx.save(); ctx.translate(46, -6); ctx.rotate(-0.12); ctx.shadowColor = "rgba(224,106,30," + (0.55 + 0.35 * Math.sin(st.T * 4)) + ")"; ctx.shadowBlur = 13 * u; D.rr(ctx, -22, -12, 44, 24, 12); ctx.fillStyle = D.lin(ctx, 0, -12, 0, 12, [[0, "#ffd9ad"], [0.5, "#f0a35c"], [1, "#c86a24"]]); ctx.fill(); ctx.shadowBlur = 0; ctx.lineWidth = 2; ctx.strokeStyle = "#93430c"; ctx.stroke(); ctx.beginPath(); for (i = 0; i < 5; i++){ var sg = i % 2 ? 1 : -1; ctx.moveTo(-15 + i * 7.5, sg * 9.5); ctx.lineTo(-14 + i * 7.5, -sg * 4); } ctx.lineCap = "round"; ctx.strokeStyle = "#8f3f0a"; ctx.stroke(); ctx.restore();
      /* échanges : O₂ et CO₂ entre l'extérieur, le chloroplaste et la mitochondrie */
      var z = Math.min(1.25, 1 / u), CH = [-30, -14], MI = [44, -4]; flux(ctx, [[-10, -16], [12, -13], [34, -9]], it, o2, 0, z); flux(ctx, [[36, 3], [14, 9], [-12, -2]], it, co2, 0.04, z); var vo = ouv * 0.5;
      if (net > 0){ flux(ctx, [CH, [-26, 14], [-vo - 3, 40], [-vo, 60], [-20, 100]], net, o2, 0.02, z); flux(ctx, [[26, 100], [vo, 62], [vo + 3, 42], [-22, 24], [-42, -8]], net, co2, 0.06, z); } else { flux(ctx, [[-22, 100], [-vo, 62], [-2, 42], [26, 22], MI], -net, o2, 0.02, z); flux(ctx, [MI, [56, 20], [12, 44], [vo, 62], [22, 100]], -net, co2, 0.06, z); }
      ctx.restore(); ctx.beginPath(); ctx.arc(x, y, r + 1.5, 0, TAU); ctx.lineWidth = 3.4; ctx.strokeStyle = dk ? "#8fb2e0" : "#37598a"; ctx.stroke(); }
    function render(){ var ctx = c.ctx, W = V.begin(), dk = D.dk(ctx), on = demo.on, att = attente(), h = st.h, hh = Math.min(h, 23.999), I = lum(hh), P = Ph(hh), R = Rs(), net = P - R, b = bil(), r0 = lev(), el = I > 0 ? I / im.value : 0, jour = D.ease(D.u(el, 0, 0.4)) * D.lerp(0.72, 1, im.value / 100), mob = W < 420, x0 = 18, x1 = W - 18, y0 = 98, y1 = 436, i; G.W = W; G.sv = st.sv || 0;
      var h0 = on ? titre() : null; if (on) D.head(ctx, W, h0[1], h0[2]); else { var bt = bilanT(b); D.head(ctx, W, bt[0], ["à " + heure(h % 24) + " : photosynthèse " + D.nz(P, 1) + ", respiration " + D.nz(R, 1) + " µmol/m²/s", heure(h % 24) + " : photosynthèse " + D.nz(P, 1) + ", respiration " + D.nz(R, 1)]); }
      D.card(ctx, 10, 90, W - 20, 354); var r = Math.min(104, W * 0.225), lx = x1 - 12 - r, ly = y0 + 28 + r + (mob ? 34 : 8), Lf = Math.min(94, W * 0.196), px = Math.max(x0 + 14 + Lf, W * 0.245), cib, ax, ay, u;
      D.raw(ctx, function(){ ctx.save(); D.rr(ctx, x0, y0, x1 - x0, y1 - y0, 10); ctx.clip(); var cr = I > 0 ? 1 - D.u(el, 0, 0.45) : 0; ctx.fillStyle = D.lin(ctx, 0, y0, 0, SOL, [[0, D.mix("#14233f", dk ? "#2f6ba3" : "#a9d5f5", jour)], [0.75, D.mix(D.mix("#2c4166", dk ? "#5b92c0" : "#e4f3fd", jour), "#f3b27a", cr * 0.75)], [1, D.mix(D.mix("#334a72", dk ? "#6ea2c9" : "#eef7fc", jour), "#f7c58f", cr * 0.8)]]); ctx.fillRect(x0, y0, x1 - x0, SOL - y0);
        if (jour < 0.5) for (i = 0; i < 34; i++){ ctx.globalAlpha = (1 - 2 * jour) * (0.35 + 0.45 * RN[i][2]) * (0.8 + 0.2 * Math.sin(st.T * 2 + i)); D.disc(ctx, x0 + RN[i][0] * (x1 - x0), y0 + 6 + RN[i][1] * 150, 0.7 + RN[i][2], "#ffffff"); } ctx.globalAlpha = 1;
        /* soleil ou lune */
        if (I > 0) u = (hh - r0) / dl.value; else { u = ((hh - r0 - dl.value) % 24 + 24) % 24 / (24 - dl.value); } ax = D.lerp(x0 + 20, x1 - 20, u); ay = SOL - 38 - 178 * Math.sin(Math.PI * u); if (I > 0){ D.disc(ctx, ax, ay, 62, D.rad(ctx, ax, ay, 12, 62, [[0, "rgba(255,214,90," + 0.75 * (0.35 + 0.65 * im.value / 100) + ")"], [1, "rgba(255,214,90,0)"]])); D.disc(ctx, ax, ay, 18, D.rad(ctx, ax - 5, ay - 6, 2, 19, [[0, "#fff6cf"], [0.6, "#ffd34d"], [1, "#f3a81f"]])); var nu = D.u(im.value, 65, 25); if (nu > 0){ ctx.globalAlpha = 0.9 * nu; [[-16, 8, 15], [2, 3, 19], [20, 9, 14]].forEach(function(q){ D.disc(ctx, ax + q[0], ay + q[1], q[2], "#dfe7ef"); }); D.rr(ctx, ax - 31, ay + 6, 65, 17, 8); ctx.fillStyle = "#dfe7ef"; ctx.fill(); ctx.globalAlpha = 1; } }
        else { D.disc(ctx, ax, ay, 15, "#e9eef7"); D.disc(ctx, ax + 6.5, ay - 4.5, 12.5, D.mix("#1d2f50", "#2c4166", 0.5)); }
        /* sol en coupe */
        ctx.fillStyle = D.lin(ctx, 0, SOL, 0, y1, [[0, "#8c6844"], [0.35, "#7a5838"], [1, "#54391f"]]); ctx.fillRect(x0, SOL, x1 - x0, y1 - SOL); for (i = 0; i < 74; i++){ var q = RN[i + 60]; ctx.beginPath(); ctx.ellipse(x0 + q[0] * (x1 - x0), SOL + 12 + q[1] * (y1 - SOL - 16), 1.6 + 3.6 * q[2], 1.2 + 2.2 * q[2], q[0] * 3, 0, TAU); ctx.fillStyle = i % 3 ? "rgba(45,28,12,.38)" : "rgba(214,184,140,.4)"; ctx.fill(); } ctx.fillStyle = D.mix("#3a5c38", "#79b356", jour); ctx.fillRect(x0, SOL - 3, x1 - x0, 6); if (jour < 1){ ctx.fillStyle = "rgba(10,20,40," + 0.28 * (1 - jour) + ")"; ctx.fillRect(x0, SOL, x1 - x0, y1 - SOL); }
        for (i = 0; i < 16; i++) D.disc(ctx, px + (RN[i][0] - 0.5) * 150, SOL + 24 + RN[i][1] * 56, 2, "rgba(120,180,240,.85)");
        cib = plante(ctx, px, Lf, jour); ctx.restore();
        ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.arc(cib[0], cib[1], 8, 0, TAU); ctx.moveTo(cib[0] + 4, cib[1] - 7); ctx.lineTo(lx - r * 0.72, ly - r * 0.7); ctx.moveTo(cib[0] + 4, cib[1] + 7); ctx.lineTo(lx - r * 0.78, ly + r * 0.63); ctx.stroke();
        loupe(ctx, lx, ly, r, P, R, jour, D.lerp(3.4, 11, jour), dk);
        ctx.strokeStyle = dk ? "rgba(150,180,230,.35)" : "rgba(15,27,45,.14)"; ctx.lineWidth = 1; D.rr(ctx, x0 + 0.5, y0 + 0.5, x1 - x0 - 1, y1 - y0 - 1, 10); ctx.stroke(); }); G.astre = [ax, ay];
      if (!on && Math.hypot(ax - lx, ay - ly) > r + 24) D.appel(ctx, ax, ay, 21, "#f4b41f", st.T);
      /* étiquettes de la scène */
      D.tag(ctx, heure(Math.min(h, 24)) + (I > 0 ? " · jour" : " · nuit"), x0 + 8, y0 + 18, {s: 15, a: "left", c: I > 0 ? D.OTX : D.BLUE}); D.tag(ctx, D.nz(tp.value, 0) + " °C", x1 - 8, y0 + 18, {s: 13.5, a: "right", c: D.MUT});
      D.raw(ctx, function(){ var o = {s: 12.4, w: 800, c: "#1d5a2b", halo: "rgba(240,250,228,.92)", hw: 4}; D.T(ctx, "chloroplaste", lx - r * 0.26, ly - r * 0.52, o); o.c = "#8f3f0a"; D.T(ctx, "mitochondrie", lx + r * (mob ? 0.48 : 0.42), ly - r * 0.28, o); });
      var tn = net > 0.05, eq = Math.abs(net) <= 0.05, yl = ly + r + 26, a1 = eq ? "O₂ : échange nul" : tn ? "O₂ sort" : "O₂ entre", a2 = eq ? "" : tn ? "CO₂ entre" : "CO₂ sort", w1 = D.tw(ctx, a1, 13.5, 800), w2 = eq ? 0 : D.tw(ctx, a2, 13.5, 800), wt = w1 + w2 + (eq ? 40 : 76), xp = Math.min(lx - wt / 2, x1 - 6 - wt);
      D.raw(ctx, function(){ D.rr(ctx, xp, yl - 14, wt, 28, 14); ctx.fillStyle = dk ? D.N.tag : "rgba(255,255,255,.95)"; ctx.fill(); o2(ctx, xp + 18, yl, 0, 1.1); if (!eq) co2(ctx, xp + 18 + 14 + w1 + 18, yl, 0, 1.1); }); D.T(ctx, a1, xp + 29, yl + 0.5, {s: 13.5, w: 800, a: "left", c: tn ? D.GREEN : eq ? D.INK : D.RED}); if (!eq) D.T(ctx, a2, xp + 18 + 14 + w1 + 31, yl + 0.5, {s: 13.5, w: 800, a: "left", c: D.MUT});
      D.line(ctx, [[px + 40, SOL + 62], [px + 60, SOL + 66]], "#cfe4fb", 1.6); D.tag(ctx, "eau", px + 78, SOL + 67, {s: 12.6, c: D.BLUE});
      /* ---- courbes, tracées jusqu'à l'heure affichée ---- */
      D.card(ctx, 10, 452, W - 20, 158); D.fit(ctx, ["O₂ échangé par la feuille (µmol par m² et par seconde)", "O₂ échangé (µmol par m² et par s)"], 22, 468, W - 44, {s: 13.5, w: 800, a: "left"});
      var g = D.plot(ctx, {L: 46, R: W - 28, T: 484, B: 588, x0: 0, x1: 24, y0: -6.4, y1: 13, xt: [[0, "0 h"], [6, "6 h"], [12, "12 h"], [18, "18 h"], [24, "24 h"]], yt: [[10, "10"], [5, "5"], [0, "0"], [-5, "−5"]]}); G.a = g;
      D.raw(ctx, function(){ ctx.fillStyle = dk ? "rgba(5,10,22,.45)" : "rgba(30,50,90,.09)"; ctx.fillRect(g.L, g.T, g.X(r0) - g.L, g.B - g.T); ctx.fillRect(g.X(r0 + dl.value), g.T, g.R - g.X(r0 + dl.value), g.B - g.T); });
      function aire(f, a, z, col, al, plein){ if (z - a < 0.02) return; var n = Math.max(2, Math.ceil((z - a) * 8)), j, u, L = []; for (j = 0; j <= n; j++){ u = D.lerp(a, z, j / n); L.push([g.X(u), g.Y(f(u))]); } if (plein){ ctx.save(); ctx.globalAlpha = al; ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(L[0][0], g.Y(0)); L.forEach(function(q){ ctx.lineTo(q[0], q[1]); }); ctx.lineTo(L[n][0], g.Y(0)); ctx.closePath(); ctx.fill(); ctx.restore(); } D.line(ctx, L, col, 2.4); }
      var hv = on || st.run || st.drag ? Math.min(h, 24) : h, fin = on ? hv : 24; if (!on){ ctx.save(); ctx.globalAlpha = 0.35; aire(Ph, r0, r0 + dl.value, D.GREEN, 0.12, 1); aire(function(){ return -R; }, 0, 24, D.RED, 0.12, 1); ctx.restore(); }
      aire(Ph, r0, Math.min(hv, r0 + dl.value), D.GREEN, 0.28, 1); aire(function(){ return -R; }, 0, hv, D.RED, 0.28, 1); D.line(ctx, [[g.L, g.Y(0)], [g.R, g.Y(0)]], D.MUT, 1.2);
      var xc = g.X(hv); D.line(ctx, [[xc, g.T], [xc, g.B]], D.OTX, 1.8); if (P > 0) D.dot(ctx, xc, g.Y(P), D.GREEN, 4.6); D.dot(ctx, xc, g.Y(-R), D.RED, 4.6);
      /* quantités cumulées, en toutes lettres à côté de chaque aire */
      var pc = Math.round(on ? prod(hv) : b.p), rc = Math.round(on ? R * hv * 3.6 : b.r), tp1 = "photosynthèse : " + D.fx(pc, 0) + " mmol/m²", tr1 = "respiration : " + D.fx(rc, 0) + " mmol/m²", hr = g.B - g.Y(-R), yr = hr > 15 ? g.Y(-R) + 9.5 : g.Y(-R / 2), a0, a1b, wx, tx, o13 = {s: 13.2, w: 800, c: D.GREEN, halo: true};
      a0 = g.X(r0) + 9; a1b = Math.min(on ? xc - 8 : 1e4, g.X(r0 + dl.value) - 9); tx = [tp1, D.fx(pc, 0) + " mmol/m²"].filter(function(z){ return D.tw(ctx, z, 13.2, 800) <= a1b - a0; })[0]; if (tx && pc > 0 && (!on || hv >= 11.9)){ wx = D.tw(ctx, tx, 13.2, 800) / 2; D.T(ctx, tx, Math.min(g.X(12), a1b - wx), g.Y(1.55), o13); } else if (!on) D.T(ctx, D.fx(pc, 0) + " mmol/m²", g.X(12), g.Y(Ph(12)) - 11, o13);
      o13 = {s: 13.2, w: 800, c: D.RED, halo: true}; if (!on) D.T(ctx, tr1, g.X(12), yr, o13); else { var dr = hv < 11; a0 = dr ? xc + 10 : g.L + 8; a1b = dr ? g.R : xc - 10; tx = [tr1, D.fx(rc, 0) + " mmol/m²"].filter(function(z){ return D.tw(ctx, z, 13.2, 800) <= a1b - a0; })[0]; if (tx){ wx = D.tw(ctx, tx, 13.2, 800) / 2; D.T(ctx, tx, dr ? a0 + wx : Math.min(g.X(12), a1b - wx), yr, o13); } }
      V.end();
      /* ---- cases et note ---- */
      ro.set(0, att ? "?" : "≈ " + D.fx(b.p, 0) + " mmol/m²"); ro.set(1, att ? "?" : "≈ " + D.fx(b.r, 0) + " mmol/m²"); ro.set(2, att ? "?" : "≈ " + si(b.n) + " mmol/m²"); ro.set(3, att ? "?" : "≈ " + si(b.g, 1) + " g/m²");
      nt(att ? (I > 0 ? "Jour : le chloroplaste rejette de l'O₂, la mitochondrie en reprend une part, le reste sort par le stomate." : "Nuit : le chloroplaste est à l'arrêt, seule la mitochondrie travaille. L'O₂ entre dans la feuille, le CO₂ en sort, par un stomate presque fermé.") + " L'eau, elle, monte des racines par la tige. Valeurs d'exemple." : "Bilan : " + D.fx(b.p, 0) + " − " + D.fx(b.r, 0) + " = " + si(b.n) + " mmol d'O₂ par m² de feuille en 24 h, soit " + si(b.n / 6, 1) + " mmol de glucose (6 O₂ pour 1 glucose) : " + (b.n > 0 ? "la plante fabrique plus de matière qu'elle n'en consomme." : b.n < 0 ? "elle consomme plus de matière qu'elle n'en fabrique." : "elle en fabrique autant qu'elle en consomme.") + (b.n <= 0 && !on ? " Pour l'aider : plus de lumière, un jour plus long ou une température plus basse." : "") + " Valeurs d'exemple.", att ? "" : b.n > 0 ? "ok" : "warn");
    }
    drive(0); k.draw(render);
    k.loop(function(){ var dt = tick(); st.T += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else { if (st.run && !st.drag) st.h = (st.h + dt * 1.6) % 24; } var j = lum(Math.min(st.h, 23.999)) / 100; st.sv += dt * (0.12 + 0.88 * D.u(j, 0, 0.4)); render(); }).play();
  }
});
})();
/* </v8 b4-c07-plante> */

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

/*B3D-ADD:b4-3d-atp*/
/* <v8 b4-3d-atp> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : un morceau de mitochondrie en coupe ; trois pompes entassent des H⁺, la turbine (ATP synthase) les laisse repasser et fabrique l'ATP ; on coupe l'O₂, tout s'arrête */
var Q = D.Q, H = 620, CP = "#2b9482", CH = "#2a66c8", CT = "#e58a2b", CO = "#cf3b31", CHT = "#1f57b0", COT = "#b85c00";
SFA.sim({
  id: "b4-3d-atp", ch: "c07", tag: "3D · la turbine à ATP",
  titre: "La mitochondrie fabrique l'ATP\u00a0: des pompes et une turbine",
  resume: "Dans la membrane de la mitochondrie, des pompes entassent des H⁺ ; ils repassent par une turbine, l'ATP synthase, qui fabrique l'ATP. Coupe l'oxygène : tout s'arrête.",
  but: "Glisse la maquette pour la tourner. Glisse le bouton « O₂ disponible » sous la maquette : regarde la réserve de H⁺, la turbine et l'ATP fabriqué. Essaie ensuite le cyanure (qui bloque la dernière pompe) et la membrane percée.",
  aRetenir: "La respiration cellulaire se termine dans la membrane interne de la mitochondrie. L'énergie du glucose actionne des pompes qui entassent des H⁺ d'un côté de la membrane ; les H⁺ reviennent par l'ATP synthase, qui tourne et fabrique l'ATP (ADP + Pi → ATP). Le dioxygène récupère les électrons à la sortie des pompes et devient de l'eau : sans lui, tout s'arrête. Bilan : environ 30 ATP par glucose, contre 2 par la fermentation.",
  piege: "Le dioxygène ne se transforme pas en ATP : il récupère les électrons en bout de chaîne et donne de l'eau. À savoir en Seconde : la respiration a lieu dans la mitochondrie, consomme du glucose et du O₂, et fournit l'ATP ; les pompes et la turbine montrent comment. Modèle simplifié, au ralenti : en vrai, la turbine fait environ 100 tours par seconde.",
  build: function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 29.4, T0 = 0, G = {}, mem = {}, orb = Q.orbite(c), prise = false, NO = null;
    var flow = k.slider("Dioxygène disponible", 0, 100, 5, 80, "%", function(){ stop(); }), cn = k.toggle("Cyanure : bloque la dernière pompe", false, function(){ stop(); }), dec = k.toggle("Membrane percée : les H⁺ fuient (découpleur)", false, function(){ stop(); });
    var demo = D.demo(k, function(){ cn.set(false); dec.set(false); flow.set(80); orb.remet(); drive(0); });
    var ro = k.readouts(["Réserve de H⁺", "Turbine (ATP synthase)", "ATP fabriqués par seconde", "O₂ consommé"]), nt = D.note(k), st = {p: 0.614, th: 0, pu: 0, tu: 0, fu: 0, el: 0, T: 0, ats: [], h: []};
    /* ---- modèle : réserve p de H⁺ (0 à 1), vitesse de la turbine om ; temps au ralenti ---- */
    function om(p){ return 1.65 * Math.max(0, p - 0.1); }   /* tours par seconde à l'écran */
    function pas(s, e, fuite, dt){ var n = Math.max(1, Math.ceil(dt / 0.02)), h = dt / n, i, a; for (i = 0; i < n; i++){ var o = om(s.p); a = Math.floor(s.th * 3); s.p = D.clamp(s.p + 1.5 * (1.2 * e * (1 - s.p) - fuite * s.p - 0.4 * o) * h, 0, 1); s.th += o * h; s.pu += 0.55 * e * (1 - s.p) * 2.6 * h; s.tu += o * 1.1 * h; s.fu += fuite * s.p * h; s.el += e * h; s.T += h; if (Math.floor(s.th * 3) > a) s.ats.push(s.T); } return s; }
    /* démo calculée une fois, puis tout se lit au temps t */
    var TC = 15.8, TRE = 24.2, TAB = (function(){ var s = {p: 0.614, th: 0, pu: 0, tu: 0, fu: 0, el: 0, T: 0, ats: []}, L = [], i; for (i = -2.5; i < 0; i += 0.05) pas(s, 0.8, 0.05, 0.05); s.T = 0; s.ats = s.ats.map(function(z){ return z - 2.5; }); for (i = 0; i <= 600; i++){ L.push([s.p, s.th, s.pu, s.tu, s.el]); pas(s, i * 0.05 >= TC && i * 0.05 < TRE ? 0 : 0.8, 0.05, 0.05); } L.ats = s.ats; return L; })();
    function lit(t, j){ var x = D.clamp(t / 0.05, 0, 599.9), i = Math.floor(x); return D.lerp(TAB[i][j], TAB[i + 1][j], x - i); }
    function drive(t){ st.p = lit(t, 0); st.th = lit(t, 1); st.pu = lit(t, 2); st.tu = lit(t, 3); st.el = lit(t, 4); st.T = t; st.ats = TAB.ats.filter(function(z){ return z <= t && z > t - 3; }); var v = t >= TC && t < TRE ? 0 : 80; if (+flow.value !== v) flow.set(v); }
    function stop(){ if (demo.on){ demo.stop(); var t = demo.t, i; st.h = []; for (i = 0; i <= t + 1e-6; i += 0.1) st.h.push([i, 3 * om(lit(i, 0))]); } }
    function e0(){ return cn.value ? 0 : flow.value / 100; }
    var TI = [[0, 0, 0, ["À quoi sert l'oxygène", "que tu respires ?"]],
      [3.1, [["Des "], ["pompes", "#0f7a5c"], [" entassent des "], ["H⁺", CHT]], ["dans tes mitochondries, grâce à l'énergie du glucose", "grâce à l'énergie du glucose"]],
      [7.8, [["Ils repassent par une "], ["turbine", COT]], ["c'est l'ATP synthase : les H⁺ la font tourner", "l'ATP synthase : les H⁺ la font tourner"]],
      [12, [["1 tour = "], ["3 ATP", COT]], ["l'ATP : l'énergie que tes cellules dépensent", "l'énergie que tes cellules dépensent"]],
      [TC, [["On coupe l'"], ["oxygène", "#c8372d"]]],
      [20.4, [["Sans O₂ : ", "#c8372d"], ["plus aucun ATP"]], ["pompes à l'arrêt, réserve vide, turbine immobile", "pompes et turbine à l'arrêt"]],
      [TRE, [["L'oxygène sert à faire ton "], ["ATP", COT]], ["il fait marcher les pompes : ≈ 30 ATP par glucose", "pompes en marche : ≈ 30 ATP par glucose"]]];
    c.pointer(function(type, q){ var p = V.pt(q), R = G.R, h = R && p.x > R[0] - 14 && p.x < R[1] + 14 && Math.abs(p.y - R[2]) < 16; if (orb.geste(type, p, h || p.y > 428)) return; if (type === "move"){ c.cv.style.cursor = h ? "ew-resize" : p.y < 428 ? "grab" : "default"; return; } if (type === "down" && h) prise = true; if (prise && (type === "down" || type === "drag")){ stop(); flow.set(Math.round(D.clamp((p.x - R[0]) / (R[1] - R[0]), 0, 1) * 20) * 5); } if (type === "up") prise = false; });
    /* ---- géométrie de la maquette ---- */
    var A0 = -1.35, A1 = 1.35, B0 = -0.35, BM = 0.28, B1 = 0.60, C0 = 0.72, C1 = 0.94, HT = 1.30, PX = [-1.02, -0.48, 0.06], BX = 0.30, AX = 0.82;
    var RN = (function(){ var s = 7, L = [], i; function r(){ s = (s * 48271) % 2147483647; return s / 2147483647; } for (i = 0; i < 60; i++) L.push([r(), r(), r(), r()]); return L; })();
    function decor(x, Y, n){ var i, j; Y.socle(x, A0, A1, B0, B1, {sol: "#f0dcc2", ep: 0.14});
      Y.poly(x, [[A0, B0, 0], [A1, B0, 0], [A1, B0, HT], [A0, B0, HT]], n ? "#3b3f5c" : "#f6e6d0"); Y.poly(x, [[A0, B0, 0], [A0, BM, 0], [A0, BM, HT], [A0, B0, HT]], n ? "#32364f" : "#ecd5b8"); Y.poly(x, [[A0, B0, C1], [A1, B0, C1], [A1, B0, HT], [A0, B0, HT]], n ? "#26466f" : "#dbe9f8"); Y.poly(x, [[A0, B0, C1], [A0, BM, C1], [A0, BM, HT], [A0, B0, HT]], n ? "#203c60" : "#c6daf0");
      Y.poly(x, [[A0, B0, 0.005], [A1, B0, 0.005], [A1, BM, 0.005], [A0, BM, 0.005]], "#6b4a22", 0.22);
      Y.boite(x, A0, B0, C0, A1 - A0, BM - B0, C1 - C0, n ? ["#8f7a4e", "#6b5a39", "#58492d"] : ["#f2dfae", "#e7cd93", "#d2b47a"]);
      for (j = 0; j < 6; j++) for (i = 0; i < 27; i++) Y.disque(x, A0 + 0.05 + i * 0.1, B0 + 0.055 + j * 0.105, C1 + 0.002, 0.036, n ? "#b39a66" : "#fbeec9", 0.9);
      function rang(f, m){ var z; for (z = 0; z < m; z++){ var p = f(z), a = Y.I(p[0], p[1], C0 + 0.05), b = Y.I(p[0], p[1], C0 + 0.10), d = Y.I(p[0], p[1], C1 - 0.10), g = Y.I(p[0], p[1], C1 - 0.05), w = 0.016 * Y.S; [-1, 1].forEach(function(s){ D.line(x, [[a[0] + s * w, a[1]], [b[0] + s * w, b[1]]], n ? "#a88d55" : "#b98f43", 1.3); D.line(x, [[g[0] + s * w, g[1]], [d[0] + s * w, d[1]]], n ? "#a88d55" : "#b98f43", 1.3); }); Y.bille(x, p[0], p[1], C0 + 0.02, 0.036, n ? "#c0a468" : "#f0cf7d"); Y.bille(x, p[0], p[1], C1 - 0.02, 0.036, n ? "#c0a468" : "#f0cf7d"); } }
      rang(function(z){ return [A1 + 0.005, B0 + 0.05 + z * 0.088, 0]; }, 7); rang(function(z){ return [A0 + 0.05 + z * 0.0885, BM + 0.005, 0]; }, 30);
      D.line(x, [Y.I(A0, BM, HT), Y.I(A0, B0, HT), Y.I(A1, B0, HT)], n ? "#7fa3d2" : "#ffffff", 3); }
    function ion(ctx, Y, a, b, z, al){ if (al <= 0.02) return; ctx.save(); ctx.globalAlpha *= Math.min(1, al); Y.bille(ctx, a, b, z, 0.058, CH); var p = Y.I(a, b, z), r = 0.058 * Y.S * 0.62; D.line(ctx, [[p[0] - r, p[1]], [p[0] + r, p[1]]], "#ffffff", 1.9); D.line(ctx, [[p[0], p[1] - r], [p[0], p[1] + r]], "#ffffff", 1.9); ctx.restore(); }
    function pompe(ctx, Y, a, vif, n){ var r = 0.155, c0 = 0.60, h = 0.47, col = vif ? CP : "#8b97a6", p, q; if (n) col = D.shade(col, -0.15); Y.cyl(ctx, a, BX, c0, r, h, col, {haut: D.shade(col, 0.22)}); Y.disque(ctx, a, BX, c0 + h + 0.002, r * 0.48, D.shade(col, -0.5), 1); p = Y.I(a, BX, c0); q = Y.I(a, BX, c0 + h); ctx.save(); ctx.globalAlpha *= 0.34; ctx.lineCap = "round"; D.line(ctx, [[p[0], p[1] + r * Y.ry - 5], [q[0], q[1] + r * Y.ry + 7]], "#ffffff", 0.13 * Y.S); ctx.restore(); }
    function chemin(L, u){ var n = L.length - 1, s = D.clamp(u, 0, 0.9999) * n, i = Math.floor(s), f = s - i; return [0, 1, 2].map(function(j){ return D.lerp(L[i][j], L[i + 1][j], f); }); }
    function turbine(ctx, Y, th, n){ var r = 0.205, z0 = 0.68, z1 = 1.00, g, i, tr = th * 6.28319, L = []; function P(g, z, k2){ return [AX + r * (k2 || 1) * Math.cos(g), BX + r * (k2 || 1) * Math.sin(g), z]; }
      Y.ombre(ctx, AX, BX + 0.04, 0.26, 0.22); for (i = 0; i < 6; i++){ g = i * 1.0472 + 0.3; L.push([AX + 0.135 * Math.cos(g), BX + 0.135 * Math.sin(g), i]); } L.sort(function(a, b){ return Y.prof(a[0], a[1]) - Y.prof(b[0], b[1]); });
      Y.tige(ctx, [AX + 0.29, BX - 0.10, 0.98], [AX + 0.27, BX - 0.04, 0.34], 0.055, n ? "#8fa5c4" : "#8c9bb0"); L.forEach(function(q){ Y.bille(ctx, q[0], q[1], 0.30, 0.135, q[2] % 2 ? CT : "#f2b055"); });
      Y.tige(ctx, [AX, BX, 0.43], [AX + 0.045 * Math.cos(tr), BX + 0.045 * Math.sin(tr), 0.72], 0.085, n ? "#6f84a5" : "#56657c"); Y.cyl(ctx, AX, BX, z0, r, z1 - z0, CT, {haut: "#f4bd74"});
      for (i = 0; i < 9; i++){ g = tr + i * 0.69813; var m = Y.prof(Math.cos(g + 0.17), Math.sin(g + 0.17)); if (m <= 0.05 * Y.S) continue; Y.poly(ctx, [P(g, z0), P(g + 0.17, z0), P(g + 0.34, z0), P(g + 0.34, z1), P(g + 0.17, z1), P(g, z1)], i ? "#a8570f" : "#ffffff", i ? 0.55 : 0.95); }
      for (i = 0; i < 9; i++){ g = tr + i * 0.69813; Y.poly(ctx, [P(g, z1 + 0.003), P(g + 0.17, z1 + 0.003), P(g + 0.34, z1 + 0.003), P(g + 0.17, z1 + 0.003, 0.42)], i ? "#a8570f" : "#ffffff", i ? 0.5 : 0.95); } }
    function atp(ctx, Y, a, b, z, al){ if (al <= 0.02) return; var p = Y.I(a, b, z), s = Y.S / 104, i; ctx.save(); ctx.globalAlpha *= Math.min(1, al); function b1(x, y, r, col){ D.disc(ctx, x, y, r + 1.1, "rgba(255,255,255,.9)"); D.disc(ctx, x, y, r, D.shade(col, -0.18)); D.disc(ctx, x - r * 0.18, y - r * 0.2, r * 0.82, col); D.disc(ctx, x - r * 0.35, y - r * 0.4, r * 0.28, "rgba(255,255,255,.8)"); } for (i = 2; i >= 0; i--) b1(p[0] + (i * 7.4 + 1) * s, p[1], 4.5 * s, i === 2 ? "#e0450f" : "#f09a35"); b1(p[0] - 8.5 * s, p[1], 6.4 * s, "#5a6a84"); ctx.restore(); }
    function o2(ctx, Y, a, b, z, al){ if (al <= 0.02) return; var p = Y.I(a, b, z), r = 0.056 * Y.S; ctx.save(); ctx.globalAlpha *= Math.min(1, al); [-0.75, 0.75].forEach(function(d){ var x = p[0] + d * r, y = p[1]; D.disc(ctx, x, y, r + 1, "rgba(255,255,255,.85)"); D.disc(ctx, x, y, r, D.shade(CO, -0.2)); D.disc(ctx, x - r * 0.16, y - r * 0.2, r * 0.82, CO); D.disc(ctx, x - r * 0.35, y - r * 0.4, r * 0.26, "rgba(255,255,255,.85)"); }); ctx.restore(); }
    function question(ctx, W, L){ var s = W < 420 ? 25 : 30, n = D.dk(ctx); D.raw(ctx, function(){ L.forEach(function(l, j){ D.T(ctx, l, W / 2, 30 + j * (s + 6), {s: s, w: 900, c: n ? "#ffffff" : "#10305c"}); }); }); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), e = e0(), p = st.p, w = om(p), r3 = 3 * w, i, j, u, act = D.clamp(e * (1 - p) * 9, 0, 1), vt = D.clamp(w * 6, 0, 1); NO = dk;
      Q.fond(ctx, c.W, c.H); if (on && h[3]) question(ctx, W, h[3]); else if (on) Q.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3)); else Q.head(ctx, W, r3 < 0.05 ? [["Plus aucun ATP", "#c8372d"]] : [[D.nz(r3, 1) + " ATP", COT], [" par seconde"]], cn.value ? ["le cyanure bloque la dernière pompe : tout s'arrête", "dernière pompe bloquée : tout s'arrête"] : e <= 0 ? ["sans O₂, les pompes s'arrêtent et la réserve se vide", "sans O₂, les pompes s'arrêtent"] : dec.value ? ["les H⁺ fuient par la membrane sans passer par la turbine", "les H⁺ fuient sans passer par la turbine"] : ["la turbine fait " + D.nz(w, 2) + " tour par seconde (au ralenti)", D.nz(w, 2) + " tour par seconde, au ralenti"]);
      var SS = Math.min(W / 3.42, 106), Y = Q.cadre(SS, W / 2 + 0.11 * SS, 82 + 2.17 * SS, dk, orb, [[A0, B0, HT], [A1, B0, HT], [A0, BM, HT], [A1, B1, -0.2], [A0, B1, -0.2], [A1, B0, -0.2]], W, 80, 430);
      Q.scene(ctx, function(){ Q.calque(mem, ctx, W, H, "d", function(x){ decor(x, Y, dk); });
        var L = [], nb = p * 46, T = T0; 
        /* réserve de H⁺ au-dessus de la membrane */
        for (i = 0; i < 46; i++) (function(i){ var q = RN[i], a = D.lerp(-1.24, 1.24, (i * 0.618034 + 0.13) % 1) + 0.05 * Math.sin(T * 1.3 + i), b = D.lerp(B0 + 0.09, 0.12, q[1]) + 0.03 * Math.sin(T * 1.1 + i * 2), z = D.lerp(1.03, 1.27, q[2]) + 0.03 * Math.sin(T * 1.7 + i * 3); L.push([a, b, function(){ ion(ctx, Y, a, b, z, D.clamp(nb - i, 0, 1)); }]); })(i);
        if (dec.value && !on) for (i = 0; i < 7; i++) (function(i){ var v = (st.fu * 0.9 + i / 7) % 1, a = -1.25 + i * 0.4; L.push([a, BM + 0.02, function(){ ion(ctx, Y, a, BM + 0.05, D.lerp(1.05, 0.25, v), Math.sin(Math.PI * v) * 1.4 * D.clamp(p * 6, 0, 1)); }]); })(i);
        PX.forEach(function(a, m){ var vif = e > 0; L.push([a, BX, function(){ pompe(ctx, Y, a, vif, dk); }]); for (var j2 = 0; j2 < 2; j2++) (function(v){ L.push([a + 0.01, BX + 0.16, function(){ var q = chemin([[a - 0.12, BX + 0.20, 0.22], [a, BX + 0.17, 0.55], [a, BX + 0.155, 0.85], [a, BX + 0.02, 1.16], [a + 0.06, BX - 0.12, 1.20]], v); ion(ctx, Y, q[0], q[1], q[2], act * Math.min(1, v * 6, (1 - v) * 6)); }]); })((st.pu + j2 / 2 + m * 0.3) % 1); });
        /* électrons : ils passent d'une pompe à l'autre */
        for (i = 0; i < 7; i++) (function(v){ var q = chemin([[-1.30, BX + 0.03, 0.80], [PX[0], BX + 0.16, 0.76], [-0.75, BX + 0.06, 0.90], [PX[1], BX + 0.16, 0.76], [-0.21, BX + 0.06, 0.90], [PX[2], BX + 0.16, 0.74]], v); L.push([q[0], q[1] + 0.05, function(){ ctx.save(); ctx.globalAlpha *= (cn.value ? 0.9 : D.clamp(e * 4, 0, 1)) * Math.min(1, v * 9, (1 - v) * 9); Y.bille(ctx, q[0], q[1], q[2], 0.030, "#ffd23f"); ctx.restore(); }]); })(cn.value ? 0.10 + i * 0.12 : (st.el * 0.28 + i / 7) % 1);
        /* dioxygène : il arrive au pied de la dernière pompe */
        for (i = 0; i < 4; i++) (function(v){ var q = chemin([[-0.62 + 0.14 * (i % 2), B1 - 0.10, 0.12], [-0.25, B1 - 0.12, 0.24], [PX[2] - 0.04, BX + 0.18, 0.50]], v); L.push([q[0], B1 - 0.02, function(){ o2(ctx, Y, q[0], q[1], q[2], D.clamp(flow.value / 25, 0, 1) * Math.min(1, v * 6, (1 - v) * 5)); }]); })((st.el * 0.30 + i / 4) % 1);
        L.push([AX, BX, function(){ turbine(ctx, Y, st.th, dk); }]);
        for (i = 0; i < 4; i++) (function(v){ L.push([AX + 0.02, BX + 0.20, function(){ var q = chemin([[AX - 0.34, 0.02, 1.20], [AX - 0.10, BX - 0.02, 1.10], [AX - 0.05, BX + 0.21, 0.96], [AX + 0.10, BX + 0.20, 0.72], [AX + 0.22, BX + 0.24, 0.50], [AX + 0.34, BX + 0.24, 0.24]], v); ion(ctx, Y, q[0], q[1], q[2], vt * Math.min(1, v * 6, (1 - v) * 6)); }]); })((st.tu + i / 4) % 1);
        st.ats.forEach(function(z){ var ag = st.T - z, v = D.ease(D.u(ag, 0, 2.2)), n = Math.round(z * 7.3), d = ((n % 5) + 5) % 5; if (ag > 2.8) return; L.push([AX + 0.05, B1 + 0.1, function(){ atp(ctx, Y, D.lerp(AX - 0.06, [0.30, 1.16, 0.02, 0.62, -0.26][d], v), D.lerp(BX + 0.17, B1 - 0.08 + 0.02 * (d % 2), v), D.lerp(0.22, [0.16, 0.10, 0.22, 0.05, 0.10][d], v), Math.min(ag * 5, (2.8 - ag) * 2)); }]); });
        Y.trie(ctx, L);
        if (cn.value){ var x = Y.I(PX[2], BX + 0.16, 0.84), g = 0.15 * Y.S; D.line(ctx, [[x[0] - g, x[1] - g], [x[0] + g, x[1] + g]], "#d3261b", 5); D.line(ctx, [[x[0] + g, x[1] - g], [x[0] - g, x[1] + g]], "#d3261b", 5); } });
      /* étiquettes */
      var s0 = mob ? 13.5 : 14.5, a1 = on ? Math.max(D.u(t, 3.1, 3.5) * (1 - D.u(t, 7.4, 7.8)), D.u(t, 20.4, 20.8) * (1 - D.u(t, 23.8, 24.2))) : 1, a2 = on ? D.u(t, 7.8, 8.2) * (1 - D.u(t, 23.8, 24.2)) + D.u(t, 24.2, 24.6) * (1 - D.u(t, 29, 29.4)) : 1, q; function al(a, f){ if (a > 0.01){ ctx.save(); ctx.globalAlpha *= a; f(); ctx.restore(); } }
      al(a1, function(){ q = Y.I(PX[0], BX, 1.07); Q.tag(ctx, q[0] - 6, q[1] - (mob ? 52 : 56), [[e > 0 ? "3 pompes" : "3 pompes à l'arrêt", e > 0 ? "#0f7a5c" : "#c8372d", s0]], q[0], q[1] - 4, W); });
      al(a2, function(){ q = Y.I(AX, BX, 0.30); Q.tag(ctx, q[0] + (mob ? 78 : 104), q[1] + (mob ? 46 : 40), [["turbine", COT, s0], ["ATP synthase", null, mob ? 12.5 : 13]], q[0] + 0.24 * Y.S, q[1] + 6, W); });
      if (!on || t > TC && t < 20.4) al(on ? D.u(t, TC, TC + 0.3) * (1 - D.u(t, 20, 20.4)) : 1, function(){ q = Y.I(-0.55, B1 - 0.10, 0.12); Q.tag(ctx, q[0] - (mob ? 34 : 50), q[1] + (mob ? 42 : 40), [[e > 0 ? "O₂" : cn.value && flow.value > 0 ? "O₂ inutilisé" : "O₂ coupé", "#c8372d", s0]], q[0], q[1] + 4, W); });
      if (on) al(Math.max(D.u(t, 12, 12.4) * (1 - D.u(t, TC - 0.4, TC)), D.u(t, 25.4, 25.8) * (1 - D.u(t, 29, 29.4))), function(){ q = Y.I(0.02, B1 - 0.09, 0.10); Q.tag(ctx, q[0] - (mob ? 44 : 60), q[1] + (mob ? 44 : 40), [["ATP", COT, mob ? 15 : 16.5]], q[0], q[1] + 7, W); });
      if (!on && !SFA.studio) orb.conseil(ctx, W - 92, 416, T0);
      /* ---- carte du bas : le robinet d'O₂, la réserve de H⁺, l'ATP fabriqué ---- */
      var x0 = 12, y0 = 434, w0 = W - 24, bx = x0 + 14, lb = mob ? 118 : 148, R = G.R = [bx + lb, x0 + w0 - 60, y0 + 21], yb = y0 + 46, fl = flow.value / 100, hist; Q.carte(ctx, x0, y0, w0, H - y0 - 10);
      D.T(ctx, "O₂ disponible", bx, R[2], {s: 14, w: 800, c: D.RED, a: "left"}); D.raw(ctx, function(){ D.line(ctx, [[R[0], R[2]], [R[1], R[2]]], dk ? "#2f4160" : "#dfe5ec", 7); }); if (fl > 0) D.line(ctx, [[R[0], R[2]], [D.lerp(R[0], R[1], fl), R[2]]], "#d9574d", 7); if (!on) D.appel(ctx, D.lerp(R[0], R[1], fl), R[2], 9, "#c8372d", T0); D.dot(ctx, D.lerp(R[0], R[1], fl), R[2], "#c8372d", 8); D.T(ctx, D.nz(flow.value, 0) + " %", x0 + w0 - 14, R[2], {s: 14, w: 800, c: D.RED, a: "right"});
      D.T(ctx, "réserve de H⁺", bx, yb, {s: 14, w: 800, c: D.BLUE, a: "left"}); D.raw(ctx, function(){ D.rr(ctx, R[0] - 3, yb - 6, R[1] - R[0] + 6, 12, 6); ctx.fillStyle = dk ? "#2a3a55" : "#e9eef4"; ctx.fill(); if (p > 0.01){ ctx.save(); D.rr(ctx, R[0] - 3, yb - 6, R[1] - R[0] + 6, 12, 6); ctx.clip(); ctx.fillStyle = dk ? "#4f8be8" : "#2a66c8"; ctx.fillRect(R[0] - 3, yb - 6, (R[1] - R[0] + 6) * p, 12); ctx.restore(); } }); D.T(ctx, D.nz(p * 100, 0) + " %", x0 + w0 - 14, yb, {s: 14, w: 800, c: D.BLUE, a: "right"});
      var X0 = on ? 0 : Math.max(0, st.T - 28), xt = [], g2; for (g2 = Math.ceil(X0 / 5) * 5; g2 <= X0 + 30; g2 += 5) xt.push([g2, D.nz(g2, 0)]); xt = xt.filter(function(z){ return z[0] < X0 + (mob ? 27 : 24.5); });
      var A = D.plot(ctx, {L: bx + 22, R: x0 + w0 - 18, T: yb + 36, B: H - 32, x0: X0, x1: X0 + 30, y0: 0, y1: 3, xt: xt, yt: [[0, "0"], [1, "1"], [2, "2"], [3, "3"]]}); D.T(ctx, "ATP fabriqués par seconde", bx + 22, A.T - 13, {s: 14, w: 800, c: D.OTX, a: "left"}); D.T(ctx, mob ? "t (s)" : "temps (s)", A.R, A.B + 11, {s: 13, w: 700, c: D.MUT, a: "right"});
      if (on){ hist = []; for (i = 0; i <= t + 1e-6; i += 0.1) hist.push([i, 3 * om(lit(i, 0))]); } else hist = st.h; hist = hist.filter(function(z){ return z[0] >= X0; }); var PT = hist.concat([[st.T, r3]]).map(function(z){ return [A.X(z[0]), A.Y(z[1])]; }); if (PT.length > 1){ D.raw(ctx, function(){ ctx.beginPath(); ctx.moveTo(PT[0][0], A.B); PT.forEach(function(z){ ctx.lineTo(z[0], z[1]); }); ctx.lineTo(PT[PT.length - 1][0], A.B); ctx.closePath(); ctx.fillStyle = "rgba(229,138,43,.20)"; ctx.fill(); }); D.line(ctx, PT, dk ? "#f0a24a" : "#d9650f", 3); } D.dot(ctx, A.X(st.T), A.Y(r3), dk ? "#f0a24a" : "#d9650f", 4.6);
      V.end();
      ro.set(0, D.nz(p * 100, 0) + " %"); ro.set(1, w < 0.02 ? "à l'arrêt" : "≈ " + D.nz(w, 2) + " tour/s (ralenti)"); ro.set(2, "≈ " + D.nz(r3, 1)); ro.set(3, e > 0 ? "≈ " + D.nz(flow.value * (1 - 0.6 * p), 0) + " % du maximum" : "0 %");
      nt(cn.value ? "Le cyanure bloque la dernière pompe : les électrons ne peuvent plus rejoindre le dioxygène, les pompes s'arrêtent, la réserve de H⁺ se vide et la turbine s'immobilise." : e <= 0 ? "Sans dioxygène, aucune pompe ne marche : la réserve de H⁺ se vide par la turbine, qui finit par s'arrêter." : dec.value ? "Membrane percée : les H⁺ rentrent sans passer par la turbine. On consomme plus de dioxygène pour moins d'ATP : l'énergie part en chaleur." : "Les billes jaunes sont les électrons venus du glucose : ils actionnent les pompes, puis rejoignent le dioxygène, qui devient de l'eau. Un tour de turbine (bande blanche) fabrique 3 ATP.", cn.value || e <= 0 ? "bad" : dec.value ? "warn" : ""); }
    k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else { dt = Math.min(dt, 0.2); pas(st, e0(), dec.value ? 3 : 0.05, dt); st.ats = st.ats.filter(function(z){ return z > st.T - 3; }); var l = st.h[st.h.length - 1]; if (!l || st.T - l[0] >= 0.1) st.h.push([st.T, 3 * om(st.p)]); if (st.h.length > 400) st.h.shift(); } render(); }).play(); drive(0);
  }
});
})();
/* </v8 b4-3d-atp> */
/*B3D-ADD-END:b4-3d-atp*/
