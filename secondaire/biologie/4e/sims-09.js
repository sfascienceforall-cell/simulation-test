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
/* Biologie 4e · chapitre 9 · Du gène à la protéine */
(function(){
  var BASES = "UCAG", AAS = "FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG";
  var NAMES = {F:"Phe", L:"Leu", S:"Ser", Y:"Tyr", "*":"Stop", C:"Cys", W:"Trp", P:"Pro", H:"His", Q:"Gln", R:"Arg", I:"Ile", M:"Met", T:"Thr", N:"Asn", K:"Lys", V:"Val", A:"Ala", D:"Asp", E:"Glu", G:"Gly"};
  B4.aa = function(cod){ /* cod : 3 lettres ARN */
    var i = BASES.indexOf(cod[0]) * 16 + BASES.indexOf(cod[1]) * 4 + BASES.indexOf(cod[2]); return AAS[i];
  };
  B4.aaName = function(a){ return NAMES[a] || "?"; };
  B4.GENES = {
    hbb:{n:"β-globine (début du gène)", s:"ATGGTGCACCTGACTCCTGAGGAGAAGTCTGCCGTTTAA"},
    art:{n:"Gène court n° 1", s:"ATGAAATTTGGCTAA"},
    art2:{n:"Gène court n° 2", s:"ATGCCCTGGAGCGACTGA"}
  };
  /* traduit un brin codant (ADN) ; commence au 1er codon, qui doit être ATG ; renvoie {aa:[...], stop:bool, started:bool} */
  B4.translate = function(dna){
    var rna = dna.replace(/T/g, "U"), out = [], stop = false;
    if (rna.slice(0, 3) !== "AUG") return {aa:[], stop:false, started:false};
    for (var i = 0; i + 3 <= rna.length; i += 3){ var a = B4.aa(rna.slice(i, i + 3)); if (a === "*"){ stop = true; break; } out.push(a); }
    return {aa:out, stop:stop, started:true};
  };
  B4.comp = {A:"T", T:"A", G:"C", C:"G"};
})();

/* <v8 b4-c09-transcription> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « manuel » : la bulle de transcription au trait, l'ARN qui s'écrit face au brin matrice et sort de l'enzyme ; les quatre règles d'appariement se complètent en haut, tout le gène se compare à l'ARNm en bas */
var M = D.M, H = 620, TF = 25.5;
SFA.sim({
  id:"b4-c09-transcription", ch:"c09", tag:"Classique · animation",
  titre:"Transcription : de l'ADN à l'ARN messager",
  resume:"Fais avancer l'ARN polymérase : le brin matrice est copié en ARNm, où U remplace T.",
  but:"Glisse l'ARN polymérase le long du gène, ou touche une lettre en bas. Lis les trois brins : codant, matrice et ARNm. Cache le brin matrice et retrouve-le.",
  aRetenir:"L'ARN polymérase lit le brin matrice de l'ADN (3' → 5') et fabrique un ARN messager complémentaire (5' → 3'), avec U à la place de T. L'ARNm a donc la même séquence que le brin codant (non transcrit), U au lieu de T. L'ARNm quitte ensuite le noyau par les pores.",
  piege:"L'ARN contient de l'uracile (U), jamais de thymine (T). La transcription copie un seul des deux brins (le brin matrice), sur la région du gène seulement, pas tout l'ADN.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), T0 = 0, G = {}, bas = null, p = 8, auto = false;
    var gene = k.select("Gène", [["hbb", "β-globine (début du gène)"], ["art", "Gène court n° 1"], ["art2", "Gène court n° 2"]], "hbb", function(){ stop(); pos.el.max = N(); auto = false; aller(Math.min(pos.value, N())); });
    var pos = k.slider("Position de l'ARN polymérase", 0, 39, 1, 8, "bases", function(){ stop(); auto = false; p = pos.value; }), showT = k.toggle("Afficher le brin matrice", true, function(){ stop(); });
    var demo = D.demo(k, function(){ gene.set("hbb"); pos.el.max = 39; showT.set(true); auto = false; }); k.button("Transcrire jusqu'au bout", function(){ stop(); if (p >= N() - 0.01) p = 0; auto = true; });
    var ro = k.readouts(["Bases transcrites", "ARNm déjà formé", "Brin lu par l'enzyme"]), nt = D.note(k);
    function sq(){ return B4.GENES[gene.value].s; } function N(){ return sq().length; } function aller(v){ p = D.clamp(v, 0, N()); pos.set(Math.round(p)); } function stop(){ if (demo.on){ var z = Math.round(etat(demo.t).p); demo.stop(); p = z; pos.set(z); } }
    function ar(b){ return {A:"U", T:"A", G:"C", C:"G"}[b]; }   /* lettre de l'ARN posée face à la lettre b du brin matrice */
    /* démo : p = nombre de lettres transcrites, o = ouverture de la bulle */
    function etat(t){ var K = [[0, 17], [3.3, 20.6], [3.3001, 0], [5.8, 0], [9.9, 4], [10.4, 4.15], [11.8, 4.9], [13.2, 5.9], [13.8, 7], [19.6, 39], [40, 39]], i = 1; while (i < K.length - 1 && K[i][0] < t) i++; return {p:D.lerp(K[i - 1][1], K[i][1], D.u(t, K[i - 1][0], K[i][0])), o:t < 3.3 ? 1 : D.ease(D.u(t, 3.5, 5.4))}; }
    var TI = [[0, ""], [3.3, "L'ADN s'ouvre", "une enzyme, l'ARN polymérase, sépare les deux brins"], [5.8, [["Elle lit un seul "], ["brin", "BL"]], "et pose une lettre d'ARN en face de chaque lettre"], [10, [["Face à "], ["A", "BL"], [", elle pose "], ["U", "RO"]], "il n'y a jamais de T dans l'ARN"], [13.3, "Jusqu'au bout du gène"], [19.8, [["Presque : "], ["U remplace T", "RO"]], ["toutes les autres lettres sont celles du brin codant", "les autres lettres ne changent pas"]]];
    c.pointer(function(type, e){ var q = V.pt(e), sc = q.y > 150 && q.y < 416, L = G.L && G.L.filter(function(l){ return Math.abs(q.x - l[0]) < l[2] / 2 && Math.abs(q.y - l[1] - 10) < 22; })[0]; if (type === "move"){ c.cv.style.cursor = sc ? "ew-resize" : L ? "pointer" : "default"; return; }
      if (type === "down"){ if (sc){ stop(); auto = false; bas = {x:q.x, p:p}; } else if (L){ stop(); auto = false; aller(L[3] + 1); } } else if (type === "drag" && bas){ p = D.clamp(bas.p + (q.x - bas.x) / G.pas, 0, N()); pos.set(Math.round(p)); } else if (type === "up" && bas){ bas = null; aller(Math.round(p)); } });
    c.cv.style.touchAction = "pan-y";
    function sm(u){ return D.ease(u); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, E = on ? etat(t) : {p:p, o:1}, z = E.p, s = sq(), n = s.length, q0 = on && t < 3.3, h = D.titre(t, TI), fin = z >= n - 0.01, i, j, lu = Math.min(n, Math.floor(z + 1e-6));
      M.page(ctx, W, H); var der = lu > 0 ? D.clamp(Math.floor(z - 1e-6), 0, n - 1) : 0, act = z > 0 ? der : 0, ml = B4.comp[s[act]];
      if (q0){ var aq = D.u(t, 0, 0.3); ctx.save(); ctx.globalAlpha *= aq; M.T(ctx, "L'ARN : une copie exacte", 20, 32, {s:mob ? 25 : 29, st:"b"}); M.T(ctx, "du gène ?", 20, mob ? 62 : 65, {s:mob ? 25 : 29, st:"b"}); ctx.restore(); }
      else if (on) M.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3)); else M.head(ctx, W, fin ? [["Même texte, mais "], ["U remplace T", "RO"]] : z < 0.01 ? "L'enzyme est au début du gène" : [["Face à "], [showT.value ? ml : "?", "BL"], [", elle pose "], [ar(ml), ar(ml) === "U" ? "RO" : "OR"]], fin ? ["les " + n + " lettres du brin codant, recopiées en ARNm", n + " lettres recopiées en ARNm"] : lu + (lu > 1 ? " lettres" : " lettre") + " sur " + n + (lu > 1 ? " transcrites" : " transcrite"));
      /* ---- les quatre règles : chacune apparaît à sa première utilisation ---- */
      var RG = ["T", "A", "C", "G"], vus = {}; for (j = 0; j < (q0 ? 0 : lu); j++) vus[B4.comp[s[j]]] = 1; if (!q0 && z > 0) vus[ml] = 1; var es = mob ? 22.5 : 30, ew = (W - 30) / 4; RG.forEach(function(b, i){ var cc = !q0 && z > 0 && !fin && b === ml, x = 15 + ew * (i + 0.5), v = vus[b] || fin; ctx.save(); ctx.globalAlpha *= cc || fin ? 1 : v ? 0.55 : 0.38; M.eq(ctx, [[b, "BL"], ["\u2009→\u2009", "GR"], [v ? ar(b) : "?", v ? (b === "A" ? "RO" : "OR") : "GR"]], x, 112, {s:cc ? es * (mob ? 1.08 : 1.14) : es}); ctx.restore(); if (cc) M.line(ctx, [[x - ew * 0.34, 134], [x + ew * 0.34, 134]], "EN", 1.6); });
      /* ---- la bulle ---- */
      var nb = mob ? 15 : 18.5, pas = G.pas = (W - 20) / nb, place = mob ? 10.6 : 13.2, off = D.clamp(z - place, mob ? -7 : -8.5, 99), yC = 290, yM = 326, hy = 7.5, ls = mob ? 17.5 : 19.5; function X(j){ return 10 + (j - off + 0.5) * pas; }
      function ou(j){ return E.o * sm((j - (z - 10)) / 2.6) * (1 - sm((j - (z + 0.1)) / 2.2)); } function yc(j){ return yC - 64 * ou(j); } function ym(j){ return yM + 34 * ou(j); }
      var a = Math.floor(off) - 2, b = Math.ceil(off + nb) + 2, PC = [], PM = []; for (j = a; j <= b; j += 0.25){ PC.push([X(j), yc(j) - 14]); PM.push([X(j), ym(j) + 14]); }
      /* enzyme */
      var ex = X(z - 3.8), ey = 296, erx = pas * 5.9, ery = 92; function blob(x){ for (var i = 0; i <= 60; i++){ var th = i / 60 * 6.2832, r = 1 + 0.045 * Math.cos(3 * th + 0.6) + 0.02 * Math.cos(5 * th); x[i ? "lineTo" : "moveTo"](ex + erx * r * Math.cos(th), ey + ery * r * Math.sin(th)); } x.closePath(); }
      ctx.save(); ctx.globalAlpha *= q0 ? 1 : on ? D.u(t, 3.3, 3.9) : 1; M.zone(ctx, blob, "VE", 0.10); D.raw(ctx, function(){ ctx.beginPath(); blob(ctx); ctx.strokeStyle = M.col(ctx, "VE"); ctx.lineWidth = 1.6; ctx.stroke(); }); ctx.restore();
      M.T(ctx, "ARN polymérase", D.clamp(ex, 70, W - 70), ey + ery + 17, {s:16, c:"VE", a:"center", st:"i"});
      /* ARN sorti de l'enzyme : trajet du brin après l'hybride */
      var jh = z - hy, xh = X(jh), yh = yM + 34 - 36, TR = [[xh, yh], [xh - pas * 0.5, yh - 3], [xh - pas * 1.0, yh - 22], [xh - pas * 1.35, yh - 58], [xh - pas * 1.7, yh - 98], [xh - pas * 2.3, yh - 124], [xh - pas * 3.2, yh - 133], [xh - pas * 40, yh - 133]], SL = [0], PP = [];
      (function(){ var i, u, q; for (i = 0; i < TR.length - 2; i++) for (u = 0; u < 1; u += 0.1){ var A = TR[Math.max(0, i - 1)], B = TR[i], C = TR[i + 1], Dd = TR[i + 2]; if (i === TR.length - 3) Dd = [C[0] - pas, C[1]]; q = [0, 1].map(function(d){ return 0.5 * (2 * B[d] + (C[d] - A[d]) * u + (2 * A[d] - 5 * B[d] + 4 * C[d] - Dd[d]) * u * u + (-A[d] + 3 * B[d] - 3 * C[d] + Dd[d]) * u * u * u); }); PP.push(q); } PP.push(TR[6], TR[7]); for (i = 1; i < PP.length; i++) SL.push(SL[i - 1] + Math.hypot(PP[i][0] - PP[i - 1][0], PP[i][1] - PP[i - 1][1])); })();
      function sortie(d){ d *= pas * 0.92; var i = 1; while (i < SL.length - 1 && SL[i] < d) i++; var u = (d - SL[i - 1]) / (SL[i] - SL[i - 1]), A = PP[i - 1], B = PP[i], L = Math.hypot(B[0] - A[0], B[1] - A[1]) || 1, dx = (B[0] - A[0]) / L, dy = (B[1] - A[1]) / L; return [D.lerp(A[0], B[0], u), D.lerp(A[1], B[1], u), -dy, dx]; }
      function pr(j){ if (j >= jh) return [X(j), ym(j) - 36, 0, -1]; return sortie(jh - j); }
      var PR = [], fj = z; if (z > 0.02){ for (j = -0.5; j <= z - 0.5 + 0.001; j += 0.125){ var q = pr(j); if (q[0] > -40) PR.push([q[0] + q[2] * 14, q[1] + q[3] * 14]); } }
      function bord(x){ return D.clamp((Math.min(x, W - x) - 10) / 14, 0, 1); }
      /* brins : l'ARN passe derrière le brin codant */
      if (PR.length > 1) M.line(ctx, PR, "OR", 2.6); M.line(ctx, PC, "EN", 2.4); M.line(ctx, PM, "BL", 2.4);
      for (j = a; j <= b; j++){ var x = X(j), yy = yc(j), y2 = ym(j), o = ou(j), dg = j >= 0 && j < n; if (o < 0.3) M.line(ctx, [[x, yy + (dg ? 11 : -10)], [x, y2 - (dg ? 11 : -10)]], dg ? "GR" : "CL", 1.3); if (!dg || x < 12 || x > W - 12) continue; ctx.save(); ctx.globalAlpha *= bord(x); M.T(ctx, s[j], x, yy, {s:ls, st:"b", a:"center"}); M.T(ctx, showT.value ? B4.comp[s[j]] : "?", x, y2, {s:ls, st:"b", c:showT.value ? "BL" : "CL", a:"center"}); ctx.restore(); }
      [["5′", -0.95, 0, "EN"], ["3′", -0.95, 1, "BL"], ["3′", n - 0.05, 0, "EN"], ["5′", n - 0.05, 1, "BL"]].forEach(function(e){ var x = X(e[1]); if (x > 14 && x < W - 14) M.T(ctx, e[0], x, e[2] ? ym(e[1]) : yc(e[1]), {s:14.5, c:e[3], a:"center"}); });
      /* lettres de l'ARN : la dernière arrive d'en bas à droite */
      for (j = 0; j < z - 0.02 && j < n; j++){ var u = D.ease(D.u(z - j, 0, 0.75)), q = pr(j), al = 1, r = ar(B4.comp[s[j]]); if (q[0] < 12) continue; if (j < jh) al = 1 - D.u(q[1], yh - 84, yh - 70) * (1 - D.u(q[1], yh - 26, yh - 8)); var lx = q[0] + (1 - u) * pas * 2.2, ly = q[1] - (1 - u) * 20; ctx.save(); ctx.globalAlpha *= al * D.clamp(u * 3, 0, 1) * bord(q[0]); if (j >= jh && u > 0.95) M.line(ctx, [[q[0], q[1] + 11], [q[0], q[1] + 25]], "GR", 1.3); M.T(ctx, r, lx, ly, {s:ls, st:"b", c:r === "U" && !q0 ? "RO" : "OR", a:"center"}); ctx.restore(); }
      if (jh > 3.4) M.T(ctx, "ARNm", Math.max(20, xh - pas * 6), yh - 159, {s:16, c:"OR", st:"i"}); if (z > 0.5 && jh <= 3.4){ var q5 = pr(-0.5); M.T(ctx, "5′", q5[0] - 13, q5[1] - 2, {s:14.5, c:"OR", a:"center"}); }
      if (!on && !bas){ M.poi(ctx, ex, ey + ery * 0.95, "VE", 7, T0); }
      /* ---- tout le gène, puis l'ARNm dessous ---- */
      var par = n > 18 ? 15 : 9, lg = Math.ceil(n / par), pb = Math.min((W - 44) / (par + (par / 3 - 1) * 0.35), 34), sb = mob ? (par > 9 ? 16.5 : 20) : par > 9 ? 19 : 23, hl = par > 9 ? 51 : 64, yb = par > 9 ? 462 : 474, x0 = (W - pb * (par + (par / 3 - 1) * 0.35)) / 2; G.L = []; M.line(ctx, [[20, 430], [W - 20, 430]], "CL", 1);
      for (j = 0; j < n; j++){ var l = Math.floor(j / par), i2 = j % par, xx = x0 + pb * (i2 + 0.5 + Math.floor(i2 / 3) * 0.35), y = yb + l * hl, dif = s[j] === "T", ok = j < lu || fin; G.L.push([xx, y, pb, j]); if (fin && dif && !q0) (function(xx, y){ M.zone(ctx, function(x){ D.rr(x, xx - pb * 0.46, y - sb * 0.66, pb * 0.92, sb * 2.45, 5); }, "RO", 0.15); })(xx, y); M.T(ctx, s[j], xx, y, {s:sb, c:dif && fin && !q0 ? "RO" : "EN", a:"center", st:"b"}); if (q0) continue; if (ok) M.T(ctx, dif ? "U" : s[j], xx, y + sb * 1.13, {s:sb, c:dif ? "RO" : "OR", a:"center", st:"b"}); else if (j === lu) M.line(ctx, [[xx - 6, y + sb * 1.6], [xx + 6, y + sb * 1.6]], "OR", 2); }
      if (q0) for (i = 0; i < lg; i++) M.T(ctx, "?", W / 2, yb + i * hl + sb * 1.13, {s:sb + 2, c:"OR", a:"center", st:"b"});
      M.leg(ctx, W, 444 + (lg < 3 ? 2 : 0), [], 15); M.leg(ctx, W, 606, [["brin codant", "EN"], ["brin matrice", "BL"], ["ARNm", "OR"]], mob ? 15 : 16);
      V.end(); var m = s.slice(0, lu).replace(/T/g, "U"); ro.set(0, lu + " / " + n); ro.set(1, q0 ? "?" : lu ? (m.length > 16 ? "…" + m.slice(-16) : m) : "—"); ro.set(2, "matrice (3′ → 5′)");
      nt(q0 ? "L'ARN polymérase avance sur le gène et fabrique un brin d'ARN." : lu === 0 ? "L'ARN polymérase est au début du gène : elle ouvre l'ADN et va lire le brin matrice." : fin ? "Fin de la transcription : l'ARNm " + m + " a la même séquence que le brin codant, avec U à la place de T. Il quitte ensuite le noyau." : "Face à chaque lettre du brin matrice : A → U, T → A, G → C, C → G. ARNm formé : " + m + ".", ""); }
    k.draw(render); k.loop(function(){ var dt = Math.min(tick(), 0.4); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; } else if (auto){ p = Math.min(N(), p + dt * 3); pos.set(Math.round(p)); if (p >= N()) auto = false; } render(); }).play();
  }
});
})();
/* </v8 b4-c09-transcription> */

/* <v8 b4-c09-traduction> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style 1 « labo épuré clair » : un grand ribosome ouvert, l'ARNm et ses lettres, les ARNt qui apportent les acides aminés ; dessous, la liste codon → acide aminé, puis le tableau du code génétique */
var H = 620, CA = "#d9781a", CR = "#6a58c8", CT = "#2f6fb5", CP = "#1f8a5b", TF = 26.5;
SFA.sim({
  id:"b4-c09-traduction", ch:"c09", tag:"Animation · code génétique",
  titre:"Traduction : le ribosome lit l'ARNm codon par codon",
  resume:"Fais avancer l'ARNm dans le ribosome : à chaque groupe de 3 lettres, un ARNt apporte un acide aminé et la protéine s'allonge.",
  but:"Glisse l'ARNm dans le ribosome, ou touche-le pour passer au codon suivant. Choisis un gène, puis touche une case du tableau : tous les codons du même acide aminé s'allument (le code est redondant).",
  aRetenir:"Le ribosome lit l'ARNm par groupes de 3 bases (codons). Chaque codon correspond à un acide aminé (code génétique), amené par un ARNt dont l'anticodon est complémentaire. La traduction commence au codon AUG (Met) et s'arrête à un codon stop (UAA, UAG, UGA). Le code est redondant : plusieurs codons pour un même acide aminé, mais jamais un codon pour deux acides aminés.",
  piege:"Un codon = 3 bases d'ARNm ; un anticodon = 3 bases de l'ARNt, complémentaires du codon. Les codons stop ne codent aucun acide aminé.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tb = k.canvas(340, {studio:true}), VT = D.view(tb, 340), tick = D.clock(), T0 = 0, SP = {}, G = {}, bas = null, q = 3.4, but = 3.4, auto = false, probe = null, GT = {};
    var gene = k.select("Gène", [["hbb", "β-globine (début du gène)"], ["art", "Gène court n° 1"], ["art2", "Gène court n° 2"]], "hbb", function(){ stop(); maxi(); pos.set(0); but = 0.4; q = 0; auto = false; });
    var pos = k.slider("Codon lu", 1, 13, 1, 4, "", function(){ stop(); auto = false; but = pos.value - 1 + 0.4; }), ps = pos.set; pos.set = function(i){ ps(i + 1); };
    var demo = D.demo(k, function(){ gene.set("hbb"); maxi(); probe = null; auto = false; }); k.button("Codon suivant", function(){ stop(); auto = false; suiv(); }); k.button("Lire tout l'ARNm", function(){ stop(); if (but > NC() - 1) q = 0; auto = true; });
    var ro = k.readouts(["Codon lu", "Anticodon de l'ARNt", "Acide aminé", "Protéine en cours"]), nt = D.note(k);
    var NOM = {Phe:"phénylalanine", Leu:"leucine", Ser:"sérine", Tyr:"tyrosine", Cys:"cystéine", Trp:"tryptophane", Pro:"proline", His:"histidine", Gln:"glutamine", Arg:"arginine", Ile:"isoleucine", Met:"méthionine", Thr:"thréonine", Asn:"asparagine", Lys:"lysine", Val:"valine", Ala:"alanine", Asp:"acide aspartique", Glu:"acide glutamique", Gly:"glycine"};
    function rna(){ return B4.GENES[gene.value].s.replace(/T/g, "U"); } function NC(){ return rna().length / 3; } function cod(j){ return rna().slice(3 * j, 3 * j + 3); } function comp(s){ return s.replace(/./g, function(b){ return {A:"U", U:"A", G:"C", C:"G"}[b]; }); } function aa(j){ return B4.aa(cod(j)); }
    function maxi(){ pos.el.max = NC(); } function stop(){ if (demo.on){ var z = qd(demo.t); demo.stop(); q = Math.min(z, NC() - 0.5); but = Math.floor(q) + 0.4; pos.set(Math.floor(q)); } } function suiv(){ var n = NC(), p = Math.round(but - 0.4); p = p >= n - 1 ? 0 : p + 1; if (!p) q = 0; but = p + 0.4; pos.set(p); }
    /* q = numéro du codon + avancement : 0 → 0,3 l'ARNt arrive ; 0,5 → 0,65 la chaîne s'accroche ; 0,65 → 1 l'ARNm avance d'un codon */
    function qd(t){ var K = [[0, 4.25], [3.2, 5.45], [3.2001, 0], [4.5, 0.4], [6.6, 0.48], [6.9, 1], [8.1, 1.36], [10, 1.5], [10.7, 2], [18.6, 12], [19.6, 12.4], [20.6, 12.5], [22.2, 12.999], [30, 12.999]], i = 1; while (i < K.length - 1 && K[i][0] < t) i++; return D.lerp(K[i - 1][1], K[i][1], D.u(t, K[i - 1][0], K[i][0])); }
    var TI = [[0, ""], [3.2, [["AUG", CA], [" : le signal de départ"]], ["un ARNt apporte la méthionine (Met)", "un ARNt apporte la méthionine"]], [6.9, [["3 lettres", CA], [" : "], ["1 acide aminé", CP]], ["GUG fait venir la valine (Val)", "GUG fait venir la valine"]], [10.2, [["Codon", CA], [" après "], ["codon", CA]], "la protéine s'allonge d'un acide aminé à chaque fois"], [18.6, [["UAA", CA], [" : "], ["stop", D.RED]], ["aucun acide aminé ici : la protéine se détache", "la protéine se détache"]], [22.2, [["3 lettres", CA], [" par "], ["acide aminé", CP]], ["39 lettres : 12 acides aminés, et 3 lettres pour le stop", "39 lettres : 12 acides aminés + stop"]]];
    /* ---- dessin ---- */
    function amas(x, B){ B.sort(function(p, q){ return p[2] - q[2]; }).forEach(function(b){ x.fillStyle = D.rad(x, b[0] - b[3] * 0.34, b[1] - b[3] * 0.38, b[3] * 0.05, b[3] * 1.05, [[0, D.shade(b[4], 0.42)], [0.5, b[4]], [1, D.shade(b[4], -0.24)]]); x.beginPath(); x.arc(b[0], b[1], b[3], 0, 6.2832); x.fill(); }); }
    function hexa(s){ var m = /(\d+),(\d+),(\d+)/.exec(s); return "#" + [1, 2, 3].map(function(i){ return ("0" + (+m[i]).toString(16)).slice(-2); }).join(""); }
    function boule(n, cx, cy, rx, ry, r, col, ymin, ymax){ var B = [], i; for (i = 0; i < n; i++){ var z = 1 - 2 * (i + 0.5) / n, a = i * 2.39996, p = Math.sqrt(1 - z * z), px = p * Math.cos(a), py = p * Math.sin(a); if (z > -0.3) B.push([cx + px * rx, D.clamp(cy + py * ry, ymin, ymax), z, r * (0.84 + 0.32 * ((i * 0.618) % 1)), hexa(D.shade(col, -0.20 * (py * 0.7 + px * 0.45) - 0.14 * (1 - z) + 0.10 * ((i * 0.382) % 1)))]); } return B; }
    function sprite(ctx, nom, rx, ry, dk){ var e = ctx.getTransform().a, K = nom + Math.round(rx * e) + dk; if (SP[K]) return SP[K]; if (Object.keys(SP).length > 12) SP = {}; var cv = document.createElement("canvas"), x, r = 0.066 * rx, cr = dk ? "#5d4fae" : "#8d80e0", cp = dk ? "#4b3f92" : "#6a5bc4"; cv.width = Math.ceil(rx * 2.5 * e); cv.height = Math.ceil(ry * 2.9 * e); x = cv.getContext("2d"); x.scale(e, e); x.translate(rx * 1.25, ry * 1.45);
      amas(x, nom === "G" ? boule(560, 0, 0, rx, ry, r, cr, -1e3, ry * 0.9).concat(boule(60, rx * 0.20, -ry * 1.00, rx * 0.19, ry * 0.19, r * 0.9, cr, -1e3, 1e3), boule(60, rx * 0.80, -ry * 0.66, rx * 0.18, ry * 0.24, r * 0.9, cr, -1e3, 1e3), boule(60, -rx * 0.80, -ry * 0.62, rx * 0.17, ry * 0.24, r * 0.9, cr, -1e3, 1e3)) : nom === "S" ? boule(150, 0, 0, rx, ry, r * 4.4, "#cf4a40", -1e3, 1e3) : boule(420, 0, 0, rx, ry, r, cp, -ry * 0.6, 1e3).concat(boule(60, -rx * 0.86, -ry * 0.1, rx * 0.16, ry * 0.7, r * 0.9, cp, -ry * 0.6, 1e3))); return (SP[K] = {cv:cv, w:cv.width / e, h:cv.height / e}); }
    function pose(ctx, nom, x, y, rx, ry, dk){ var s = sprite(ctx, nom, rx, ry, dk); ctx.drawImage(s.cv, x - s.w / 2, y - s.h / 2, s.w, s.h); }
    function plot(x, px, py, w, h, col, haut){ D.rr(x, px - w / 2, py - h / 2, w, h, 5); x.fillStyle = D.lin(x, 0, py - h / 2, 0, py + h / 2, haut ? [[0, D.shade(col, 0.26)], [1, D.shade(col, -0.10)]] : [[0, D.shade(col, 0.12)], [1, D.shade(col, -0.18)]]); x.fill(); }
    function tube(x, f, w, col){ x.save(); x.lineCap = x.lineJoin = "round"; [[w, D.shade(col, -0.30)], [w * 0.74, col], [w * 0.24, D.shade(col, 0.50)]].forEach(function(o, i){ x.save(); if (i === 2) x.translate(-w * 0.14, -w * 0.10); x.strokeStyle = o[1]; x.lineWidth = o[0]; x.beginPath(); f(x); x.stroke(); x.restore(); }); x.restore(); }
    function perle(x, px, py, r, t, al){ x.save(); if (al != null) x.globalAlpha *= al; x.fillStyle = D.rad(x, px - r * 0.35, py - r * 0.4, r * 0.1, r * 1.1, [[0, "#7fd6ab"], [0.45, "#2f9e6e"], [1, "#176043"]]); x.beginPath(); x.arc(px, py, r, 0, 6.2832); x.fill(); if (t && r > 11) D.T(x, t, px, py + 0.5, {s:Math.min(13.5, r * 0.84), w:800, c:"#ffffff"}); x.restore(); }
    /* ARNt : boucle de l'anticodon en bas, coude à droite, extrémité en haut ; (x, y) = haut des lettres de l'anticodon */
    function arnt(x, px, py, lettres, g, al, dk){ var col = dk ? "#3f7fc4" : "#4a8ad0"; x.save(); x.globalAlpha *= al; var ym = py - g.ht * 0.50, rb = 8.5; [-1, 1].forEach(function(d){ tube(x, function(z){ z.moveTo(px, ym + 4); z.lineTo(px + d * 11, ym + 4); z.arc(px + d * 20, ym, rb, d > 0 ? 2.6 : 0.54, d > 0 ? 2.6 + 5.4 : 0.54 - 5.4, d < 0); z.lineTo(px, ym - 3); }, 7, col); });
      tube(x, function(z){ z.moveTo(px - g.bw * 0.95, py + 1); z.quadraticCurveTo(px - 4, py - 2, px, py - 16); z.quadraticCurveTo(px + 4, py - 2, px + g.bw * 0.95, py + 1); }, 9, col); tube(x, function(z){ z.moveTo(px, py - 12); z.lineTo(px, py - g.ht + 4); }, 13, col);
      for (var i = 0; i < 3; i++){ var bx = px + (i - 1) * g.bw; plot(x, bx, py + 14, g.bw - 3, 24, dk ? "#2f67a8" : CT, false); D.T(x, lettres[i], bx, py + 14.5, {s:g.s, w:900, c:"#ffffff"}); } x.restore(); }
    c.pointer(function(type, e){ var p = V.pt(e), ok = p.y > 88 && p.y < 440; if (type === "move"){ c.cv.style.cursor = ok ? "grab" : "default"; return; }
      if (type === "down" && ok){ bas = {x:p.x, m:0}; stop(); auto = false; bas.q = q; } else if (type === "drag" && bas){ bas.m = Math.max(bas.m, Math.abs(p.x - bas.x)); if (bas.m > 5){ q = but = D.clamp(bas.q - (p.x - bas.x) / G.cw, 0.35, NC() - 0.6); pos.set(Math.floor(q)); c.cv.style.cursor = "grabbing"; } } else if (type === "up" && bas){ if (bas.m <= 5) suiv(); else but = Math.floor(q) + 0.4; bas = null; } });
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, z = on ? qd(t) : q, n = NC(), p = Math.min(n - 1, Math.floor(z)), u = z - p, q0 = on && t < 3.2, h = D.titre(t, TI), i, j, st = aa(p) === "*", fini = on && t >= 22.2;
      function nu(a, b){ return dk ? b : a; } var nm = B4.aaName(aa(p)), cd = cod(p), an = comp(cd);
      var HT = on ? h : st ? [0, [[cd, CA], [" : "], ["stop", D.RED]], ["aucun acide aminé : la protéine de " + (n - 1) + " acides aminés se détache", n - 1 + " acides aminés : la protéine se détache"]] : [0, [[cd, CA], [" : " + (p ? "" : "départ, ")], [NOM[nm] + " (" + nm + ")", CP]], p ? ["l'ARNt marqué " + an + " s'emboîte sur " + cd, "l'ARNt " + an + " s'emboîte sur " + cd] : "la lecture commence toujours par AUG"];
      if (q0){ var aq = D.u(t, 0, 0.3); D.card(ctx, 10, 10, W - 20, 72); ctx.save(); ctx.globalAlpha *= aq; D.T(ctx, "Combien de lettres", 24, 33, {s:mob ? 23 : 25, w:800, a:"left"}); D.T(ctx, "pour un acide aminé ?", 24, 61, {s:mob ? 23 : 25, w:800, a:"left"}); ctx.restore(); } else D.head(ctx, W, HT[1], HT[2], null, on ? D.u(t, h[0], h[0] + 0.3) : 1);
      /* ---- scène ---- */
      var y0 = 92, y1 = 440; D.card(ctx, 10, y0, W - 20, y1 - y0); var g = {bw:mob ? 21 : 25, s:mob ? 15.5 : 17, ht:mob ? 76 : 80}, cw = G.cw = g.bw * 3 + (mob ? 5 : 7), cx = W / 2, xP = cx - cw / 2, xA = cx + cw / 2, yB = 356, yL = yB - 20, yT = yL - 46 + 2, yAA = yT - g.ht - 10, rx = Math.min(W / 2 - 22, cw * 2.12), ry = 100, cyG = 232;
      var s = p && !st ? D.ease(D.u(u, 0.65, 1)) : 0, ar = D.ease(D.u(u, 0, 0.3)), li = D.ease(D.u(u, 0.5, 0.65)), base = Math.max(p, 1), lib = st ? D.ease(D.u(u, 0.5, 1)) : 0;
      D.raw(ctx, function(){ ctx.save(); D.rr(ctx, 11, y0 + 1, W - 22, y1 - y0 - 2, 11); ctx.clip();
        /* ombre, petite sous-unité, grande sous-unité ouverte sur sa cavité et son tunnel */
        ctx.fillStyle = D.rad(ctx, cx, 250, 20, rx * 1.35, [[0, nu("rgba(106,88,200,.20)", "rgba(106,88,200,.28)")], [1, "rgba(106,88,200,0)"]]); ctx.fillRect(10, y0, W - 20, y1 - y0);
        pose(ctx, "P", cx, yB + 21 + 7 * lib, rx * 0.88, 17, dk); pose(ctx, "G", cx, cyG - 8 * lib, rx, ry, dk);
        var cb = yB + 3, ct = yAA - 27, cl = xP - cw * 0.66, cr = xA + cw * 0.66, hT = cyG - 8 * lib - ry * Math.sqrt(1 - Math.pow((xP - cx) / rx, 2)) - rx * 0.075; ctx.save(); ctx.shadowColor = nu("rgba(50,35,120,.55)", "rgba(0,0,0,.7)"); ctx.shadowBlur = 9; ctx.beginPath(); ctx.moveTo(cl, cb); ctx.lineTo(cl, ct + 44); ctx.quadraticCurveTo(cl, ct, cl + 40, ct); ctx.quadraticCurveTo(xP - 13, ct, xP - 13, ct - 14); ctx.lineTo(xP - 13, hT + 14); ctx.quadraticCurveTo(xP - 14, hT + 3, xP - 24, hT); ctx.lineTo(xP + 24, hT); ctx.quadraticCurveTo(xP + 14, hT + 3, xP + 13, hT + 14); ctx.lineTo(xP + 13, ct - 14); ctx.quadraticCurveTo(xP + 13, ct, xP + 27, ct); ctx.lineTo(cr - 44, ct); ctx.quadraticCurveTo(cr, ct, cr, ct + 44); ctx.lineTo(cr, cb); ctx.closePath(); ctx.fillStyle = D.lin(ctx, 0, hT, 0, ct + 20, [[0, nu("#fdfdff", D.N.card)], [1, nu("#f3f1fd", "#1b2340")]]); ctx.fill(); ctx.restore();
        /* ARNm : brin et lettres */
        function X(j){ return xA + (j - base - s) * cw; } var or = nu("#e08a2e", "#c9762a"), x0 = X(0) - cw * 0.9, x1 = X(n - 1) + cw * 0.9; tube(ctx, function(x){ x.moveTo(Math.max(-30, x0), yB); x.lineTo(Math.min(W + 30, x1), yB); }, 12, or);
        for (j = 0; j < n; j++){ var xx = X(j); if (xx < -cw || xx > W + cw) continue; var lu = j === p && ar > 0.9 && s < 0.5, co = cod(j); if (lu && !q0){ D.rr(ctx, xx - cw / 2 + 1, yL - 17, cw - 2, 46, 8); ctx.fillStyle = nu("rgba(217,120,26,.16)", "rgba(255,170,90,.18)"); ctx.fill(); ctx.strokeStyle = or; ctx.lineWidth = 2; ctx.stroke(); } for (i = 0; i < 3; i++){ var bx = xx + (i - 1) * g.bw; plot(ctx, bx, yL + 1, g.bw - 3, 24, nu(CA, "#b96a22"), true); D.T(ctx, co[i], bx, yL + 1.5, {s:g.s, w:900, c:"#ffffff"}); } }
        /* liaisons entre bases : 2 pour A-U, 3 pour G-C */
        function liens(x, co, al){ ctx.save(); ctx.globalAlpha *= al; for (var i = 0; i < 3; i++){ var nb = co[i] === "A" || co[i] === "U" ? 2 : 3, m; for (m = 0; m < nb; m++) D.line(ctx, [[x + (i - 1) * g.bw + (m - (nb - 1) / 2) * 5, yL - 15.5], [x + (i - 1) * g.bw + (m - (nb - 1) / 2) * 5, yL - 12]], nu("#5f6b7a", "#cfd8e6"), 1.8); } ctx.restore(); }
        /* chaîne : w = place sur le trajet (0 = au-dessus du codon de droite, 1 = de gauche, puis le tunnel, puis dehors) */
        var pas = mob ? 14.5 : 15.5, nT = Math.round((yAA - 112) / pas); function chemin(w){ if (w <= 1) return [D.lerp(xA, xP, w), yAA]; var d = (w - 1) * pas + (w > 1 ? Math.min(1, w - 1) * 6 : 0), ym = yAA - d, yh = 112; if (ym > yh) return [xP + 2.2 * Math.sin(w * 2.1 + T0), ym]; var o = yh - ym, L = xP - (mob ? 40 : 52); if (o < L) return [xP - o, yh + 5 * Math.sin(o * 0.07) - 4 * Math.sin(Math.min(1, o / 20) * 1.57) + 1.5 * Math.sin(T0 * 1.6 + w)]; var r2 = 15, v = o - L; return v < r2 * 3.14 ? [xP - L - Math.sin(v / r2) * r2, yh - 2 + r2 - Math.cos(v / r2) * r2] : [xP - L + (v - r2 * 3.14), yh - 2 + 2 * r2 + 1.5 * Math.sin(T0 * 1.6 + w)]; }
        var ch = st ? p : li > 0 && p ? p + 1 : p === 0 ? (ar > 0.99 ? 1 : 0) : p, K = []; for (j = 0; j < ch; j++){ var b = ch - 1 - j, w = p === 0 ? 1 : st ? b + 1 + lib * (nT + 3) : li > 0 && p ? b + s : b + 1; K.push([chemin(w), w, B4.aaName(aa(j))]); }
        /* ARNt déjà utilisé qui repart, ARNt de gauche, ARNt de droite */
        if (p >= 2 && ar < 1 && !st || st && ar < 1){ ctx.save(); arnt(ctx, xP - cw - 26 * ar, yT - 36 * ar, comp(cod(p - 2)), g, (1 - ar) * 0.9, dk); ctx.restore(); }
        if (p >= 1){ liens(X(p - 1), cod(p - 1), 1 - s); arnt(ctx, X(p - 1) , yT, comp(cod(p - 1)), g, 1 - 0.1 * s, dk); }
        if (!st){ var ex = p ? xA - s * cw : xP, ax = (1 - ar) * (W - ex + 40), ay = -(1 - ar) * 46; if (ar > 0.99) liens(ex, cd, 1); arnt(ctx, ex + ax, yT + ay, an, g, 1, dk); if (li === 0 && (p || ar <= 0.99)) perle(ctx, ex + ax, yAA + ay, 17, nm); }
        else { var fx = xA + (1 - ar) * (W - xA + 50), fy = yT - 8 - (1 - ar) * 30; pose(ctx, "S", fx, fy - 18, cw * 0.36, 46, dk); D.T(ctx, "stop", fx, fy - 17, {s:17, w:900, c:"#ffffff", halo:"#8d231b", hw:5}); }
        if (K.length > 1) D.line(ctx, K.map(function(o){ return o[0]; }), nu("#176043", "#1c6b4a"), 4); K.forEach(function(o){ var r = o[1] <= 1 ? 17 : D.lerp(17, mob ? 8 : 8.6, D.clamp(o[1] - 1, 0, 1)); perle(ctx, o[0][0], o[0][1], r, o[2]); });
        ctx.restore(); });
      /* légende et geste */
      var E = [["ribosome", CR], ["ARNm", CA], ["ARNt", CT], ["acide aminé", CP]], sz = mob ? 13 : 14.5, ec = mob ? 25 : 32, tw = E.reduce(function(a, e){ return a + D.tw(ctx, e[0], sz, 800) + ec; }, 14 - ec), lx = (W - tw) / 2; E.forEach(function(e){ D.disc(ctx, lx + 5, 423, 4.5, e[1]); D.T(ctx, e[0], lx + 14, 423.5, {s:sz, w:800, c:e[1], a:"left"}); lx += D.tw(ctx, e[0], sz, 800) + ec; });
      if (!on && !bas){ var gx = W - 30; D.appel(ctx, gx - 8, yB, 8, CA, T0); D.raw(ctx, function(){ D.disc(ctx, gx - 8, yB, 8, nu("#ffffff", "#16243a")); }); D.arrow(ctx, gx - 4, yB, gx - 13, yB, CA, 2.2, 6); }
      /* ---- carte du bas : chaque codon lu et son acide aminé ---- */
      var b0 = 450, lig = n > 7 ? 2 : 1, nc = lig > 1 ? 7 : n, ew = (W - 40) / nc, fait = st ? n - 1 : p + (ar > 0.99 ? 1 : 0), R = lig > 1 ? 16 : 19; if (fini) fait = n - 1; D.card(ctx, 10, b0, W - 20, H - b0 - 10);
      if (q0){ D.T(ctx, "codons lus", 24, b0 + 20, {s:14, w:800, c:D.MUT, a:"left"}); D.T(ctx, "?", W / 2, b0 + 84, {s:46, w:900, c:dk ? "#8a97aa" : "#b9c3d1"}); }
      else { D.T(ctx, mob ? "codons lus" : "codon, puis son", 24, b0 + 20, {s:14, w:800, c:CA, a:"left"}); D.T(ctx, mob ? "" : "acide aminé", 24 + D.tw(ctx, "codon, puis son ", 14, 800), b0 + 20, {s:14, w:800, c:CP, a:"left"}); D.T(ctx, fait + (fait > 1 ? " acides aminés" : " acide aminé"), W - 24, b0 + 20, {s:14.5, w:800, c:CP, a:"right"});
        for (j = 0; j < n; j++){ var col = j % nc, li2 = Math.floor(j / nc), xx2 = 20 + ew * (col + 0.5) + (lig > 1 && li2 ? ew / 2 : 0), yc = b0 + (lig > 1 ? 45 + li2 * 59 : 66), act = j === p, vu = j < p || act && (ar > 0.9 || st); if (act && !fini){ D.rr(ctx, xx2 - ew / 2 + 2, yc - 12, ew - 4, R * 2 + 30, 9); ctx.fillStyle = dk ? "rgba(255,170,90,.14)" : "rgba(217,120,26,.13)"; D.raw(ctx, function(){ ctx.fill(); }); } D.T(ctx, cod(j), xx2, yc, {s:lig > 1 ? 14 : 16, w:800, c:vu || act ? CA : D.MUT});
          var yr = yc + R + 12; if (aa(j) === "*"){ D.rr(ctx, xx2 - R - 3, yr - 12, 2 * R + 6, 24, 12); if (vu){ ctx.fillStyle = D.RED; D.raw(ctx, function(){ ctx.fill(); D.T(ctx, "stop", xx2, yr + 0.5, {s:13.5, w:800, c:"#ffffff"}); }); } else { ctx.strokeStyle = D.MUT; ctx.lineWidth = 1.4; ctx.setLineDash([3, 3]); ctx.stroke(); ctx.setLineDash([]); } } else if (vu) D.raw(ctx, function(){ perle(ctx, xx2, yr, R, B4.aaName(aa(j))); }); else { ctx.strokeStyle = D.MUT; ctx.lineWidth = 1.3; ctx.setLineDash([3, 3]); ctx.beginPath(); ctx.arc(xx2, yr, R - 1, 0, 6.2832); ctx.stroke(); ctx.setLineDash([]); } } }
      V.end();
      /* ---- tableau du code génétique ---- */
      var x = tb.ctx, TW = VT.begin(), B = "UCAG", L = 30, T = 46, lw = (TW - L - 20) / 4, lh = 66; D.card(x, 10, 8, TW - 20, 324); D.T(x, "2e lettre", L + 2 * lw, 22, {s:13, w:700, c:D.MUT}); D.T(x, "1re", 23, 36, {s:12.2, w:700, c:D.MUT}); GT = {L:L, T:T, lw:lw, lh:lh}; var syn = 0;
      for (i = 0; i < 4; i++){ D.T(x, B[i], L + (i + 0.5) * lw, 38, {s:15, w:900, c:CA}); D.T(x, B[i], 22, T + (i + 0.5) * lh, {s:15, w:900, c:CA}); for (j = 0; j < 4; j++){ var qx = L + 4 + j * lw, qy = T + 2 + i * lh; D.rr(x, qx, qy, lw - 5, lh - 5, 7); x.strokeStyle = dk ? "#3a475c" : "#d5dce6"; x.lineWidth = 1.2; x.stroke(); for (var m = 0; m < 4; m++){ var co2 = B[i] + B[j] + B[m], a2 = B4.aa(co2), hl = co2 === cd && !q0, pr = probe && a2 === probe; if (pr) syn++; if (hl || pr){ D.raw(x, function(){ D.rr(x, qx + 2, qy + 1.5 + m * 14.6, lw - 9, 14.4, 4); x.fillStyle = hl ? (dk ? "rgba(255,170,90,.34)" : "rgba(217,120,26,.26)") : dk ? "rgba(95,211,154,.28)" : "rgba(31,138,91,.20)"; x.fill(); }); } D.T(x, mob ? B[m] : co2, qx + 7, qy + 9 + m * 14.6, {s:12.4, w:800, c:CA, a:"left"}); D.T(x, a2 === "*" ? "stop" : B4.aaName(a2), qx + lw - 13, qy + 9 + m * 14.6, {s:12.4, w:hl || pr ? 900 : 700, c:a2 === "*" ? D.RED : hl || pr ? CP : D.INK, a:"right"}); } } }
      D.T(x, mob ? "touche une case : ses synonymes" : "touche une case : tous les codons du même acide aminé s'allument", TW / 2, 320, {s:12.6, w:700, c:D.MUT}); VT.end();
      var nb = D.clamp(fait, 0, n - 1); if (q0){ ro.set(0, "?"); ro.set(1, "?"); ro.set(2, "?"); ro.set(3, "?"); } else { ro.set(0, cd); ro.set(1, st ? "aucun" : an); ro.set(2, st ? "aucun (stop)" : nm + " : " + NOM[nm]); ro.set(3, nb + (nb > 1 ? " acides aminés" : " acide aminé")); }
      nt(probe ? (probe === "*" ? "Trois codons stop : UAA, UAG, UGA. Ils ne correspondent à aucun acide aminé." : B4.aaName(probe) + " (" + NOM[B4.aaName(probe)] + ") est codé par " + syn + " codon" + (syn > 1 ? "s" : "") + " (en vert dans le tableau). Le code est redondant, mais chaque codon n'a qu'un seul sens.") : q0 ? "Le ribosome fait glisser l'ARNm et assemble des acides aminés." : st ? "Codon stop " + cd + " : aucun ARNt ne le reconnaît, une protéine (facteur de libération) prend la place et détache la chaîne de " + (n - 1) + " acides aminés." : p === 0 ? "AUG est le codon de départ : il code la méthionine (Met), premier acide aminé." : "Codon " + cd + " lu par l'ARNt d'anticodon " + an + " : acide aminé " + nm + " (" + NOM[nm] + ").", ""); }
    tb.pointer(function(type, e){ var p = VT.pt(e), b2 = Math.floor((p.x - GT.L - 4) / GT.lw), b1 = Math.floor((p.y - GT.T - 2) / GT.lh), ok = b2 >= 0 && b2 < 4 && b1 >= 0 && b1 < 4; if (type === "move") tb.cv.style.cursor = ok ? "pointer" : "default"; if (type !== "down") return; if (!ok){ probe = null; return; } var b3 = D.clamp(Math.floor((p.y - GT.T - 4 - b1 * GT.lh) / 14.6), 0, 3); probe = B4.aa("UCAG"[b1] + "UCAG"[b2] + "UCAG"[b3]); }); tb.cv.style.touchAction = "pan-y"; c.cv.style.touchAction = "pan-y";
    k.draw(render); k.loop(function(){ var dt = Math.min(tick(), 0.4); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; } else if (auto){ q += dt * 0.9; if (q >= NC() - 0.05){ q = NC() - 0.05; auto = false; but = q; } else but = Math.floor(q) + 0.4; pos.set(Math.floor(q)); } else if (!bas){ var d = but - q; q += D.clamp(d, -dt * 1.6, dt * (d > 1.5 ? 3.5 : 1.1)); if (aa(Math.min(NC() - 1, Math.floor(q))) === "*" && q >= but - 0.01 && but < NC() - 0.02) but = NC() - 0.02; } render(); }).play();
  }
});
})();
/* </v8 b4-c09-traduction> */

/* <v8 b4-c09-mutation> */
(function(){
var D = SFA.LX8;
/* refonte vague 8 (31/12/2026) : une base change dans l'ADN, on suit la conséquence de haut en bas : ARNm, protéine, globules rouges dans le vaisseau */
var CB = {A: "#2e8b57", T: "#c4473b", G: "#2b5fae", C: "#c07f12", U: "#7d55b8"}, CP = {A: "T", T: "A", G: "C", C: "G"}, NOR = "#4a7bb0";
SFA.sim({
  id: "b4-c09-mutation", ch: "c09", tag: "Mutations",
  titre: "Une base change : que devient la protéine ?",
  resume: "Change une base du gène de la β-globine et suis la conséquence : ARNm, acide aminé, globules rouges. Silencieuse, faux-sens, non-sens ou décalage ?",
  but: "Clique sur une base de l'ADN pour la remplacer (clique encore pour essayer la suivante) et suis la conséquence de haut en bas : ARNm, protéine, globules rouges. Fais glisser le gène à la souris ou au doigt pour voir les autres codons. Essaie aussi une insertion et une délétion.",
  aRetenir: "Substitution silencieuse : même acide aminé (code redondant). Faux-sens : un autre acide aminé. Non-sens : apparition d'un codon stop, protéine tronquée. Insertion ou délétion d'une base : décalage du cadre de lecture, tous les codons suivants changent. Toutes les mutations ne sont pas nocives ; la drépanocytose vient d'un seul acide aminé changé (Glu → Val).",
  piege: "Une mutation de l'ADN n'a pas toujours d'effet sur la protéine (silencieuse), et n'est pas toujours nocive. Une mutation qui supprime le codon d'initiation ATG empêche le démarrage de la traduction.",
  build: function(k, S){
    var H = 620, c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 29, G = {}, OR = B4.GENES.hbb.s;
    var st = {T: 0, k: 9, nul: 1, u: [0, 0, 0, 0], vw: 4, vt: 4, fl: 0, dr: null};
    var ty = k.seg("Mutation", [["s", "Substitution"], ["i", "Insertion"], ["d", "Délétion"]], "s", libre);
    var pos = k.slider("Position de la base", 1, 39, 1, 20, "", libre);
    var nb = k.seg("Nouvelle base", [["A", "A"], ["T", "T"], ["G", "G"], ["C", "C"]], "T", libre), cnb = k.ctrl.lastElementChild;
    k.button("Drépanocytose", function(){ pre("s", 20, "T"); }, true);
    k.button("Silencieuse", function(){ pre("s", 18, "C"); });
    k.button("Non-sens", function(){ pre("s", 19, "T"); });
    k.button("Décalage", function(){ pre("d", 20, "T"); });
    var demo = D.demo(k, start), ro = k.readouts(["Type de mutation", "Acides aminés changés ou perdus", "Taille de la protéine", "Globules rouges"]), nt = D.note(k);
    function regle(t, p, b){ ty.set(t); if (pos.value !== p) pos.set(p); nb.set(b); }
    function pre(t, p, b){ regle(t, p, b); libre(); }
    function libre(){ demo.stop(); st.nul = 0; st.k = 0; st.u = [0, 0, 0, 0]; var q = Math.floor((pos.value - 1) / 3); if (q < st.vt + 0.5 || q > st.vt + 3.5) st.vt = D.clamp(q - 2, 0, 8); }
    function stop(){ if (demo.on){ demo.stop(); if (st.nul) st.u = [0, 0, 0, 0]; else st.k = st.u[3] > 0 ? 2.3 + st.u[3] : st.u[2] > 0 ? 1.5 + st.u[2] * 0.5 : st.u[1] > 0 ? 0.7 + st.u[1] * 0.4 : st.u[0] * 0.5; } }
    function start(){ st.vw = st.vt = 4; drive(0); }
    /* ---- démo : tout se déduit du temps t ---- */
    function drive(t){ var s = t < 12.5 ? ["s", 20, "T", 1.7, 3.7, 5.7, 7.7] : t < 17.5 ? ["s", 18, "C", 12.6, 13.4, 14.2, 15] : t < 23 ? ["s", 19, "T", 17.6, 18.5, 19.3, 20.2] : ["d", 20, "T", 23.1, 24.1, 25, 26]; if (ty.value !== s[0] || pos.value !== s[1] || nb.value !== s[2]) regle(s[0], s[1], s[2]); st.nul = t < 1.7; st.u = [D.u(t, s[3], s[3] + 0.6), D.u(t, s[4], s[4] + 0.5), D.u(t, s[5], s[5] + 0.6), D.u(t, s[6], s[6] + 1.2)]; }
    function titre(t){ return D.titre(t, [[0, "Et si une seule lettre change ?", ["un gène du sang : celui de la β-globine"]],
      [1.7, [["A → T", D.OTX], [" dans le codon 6", D.INK]], ["une base de l'ADN est remplacée par une autre", "une base de l'ADN est remplacée"]],
      [3.7, "L'ARNm copie l'erreur", ["le codon GAG devient GUG"]],
      [5.7, [["Glu → Val", D.RED], [" : 1 acide aminé", D.INK]], ["mutation faux-sens : 1 acide aminé en remplace un autre", "faux-sens : 1 acide aminé remplacé"]],
      [8.4, [["Drépanocytose", D.RED]], ["les globules rouges se déforment en faucille", "globules rouges en faucille"]],
      [12.5, [["T → C", D.OTX], [" dans le codon 5", D.INK]], ["une autre mutation, juste à côté"]],
      [14.4, [["Pro → Pro : silencieuse", D.GREEN]], ["CCU et CCC codent le même acide aminé", "CCU et CCC codent tous deux Pro"]],
      [17.5, [["G → T", D.OTX], [" dans le codon 6", D.INK]], ["et si le nouveau codon est un stop ?"]],
      [19.5, [["Non-sens", D.RED], [" : 6 au lieu de 12", D.INK]], ["UAG est un codon stop : la protéine est coupée", "UAG est un stop : protéine coupée"]],
      [23, [["Une base en moins", D.OTX]], ["le A du codon 6 disparaît : délétion"]],
      [25.2, [["Tout se décale", D.RED], [" : 6 changés", D.INK]], ["les 6 derniers acides aminés sont différents", "6 acides aminés sur 12 sont différents"]]]); }
    /* ---- modèle : lecture du gène, à partir du premier ATG ---- */
    function lire(dna){ var o = dna.indexOf("ATG"), r = o === 0 || o === 1 ? B4.translate(dna.slice(o)) : {aa: [], stop: false, started: false}; r.off = o === 1 ? 1 : 0; return r; }
    function mute(){ var p = pos.value - 1, b = nb.value, t = ty.value; return t === "s" ? OR.slice(0, p) + b + OR.slice(p + 1) : t === "i" ? OR.slice(0, p + 1) + b + OR.slice(p + 1) : OR.slice(0, p) + OR.slice(p + 1); }
    var AN = lire(OR);
    function bilan(m){ var B = lire(m), p = pos.value - 1, t = ty.value, r = {B: B, n: 0}, i; for (i = 0; i < 12; i++) if (B.aa[i] !== AN.aa[i]) r.n++;
      var q0 = Math.floor((t === "i" ? p + 1 : p) / 3), a = AN.aa[q0], z = B.aa[q0]; r.a = a ? B4.aaName(a) : "stop"; r.z = z ? B4.aaName(z) : "stop"; r.q0 = q0;
      if (t === "s" && nb.value === OR[p]) r.t = "nul"; else if (!B.started) r.t = "init"; else if (r.n === 0 && B.stop) r.t = "sil"; else if (r.n === 0) r.t = "stp"; else if (t !== "s") r.t = "dec"; else if (B.aa.length < 12) r.t = "non"; else r.t = "faux";
      r.c = r.t === "nul" || r.t === "sil" ? "n" : r.t === "faux" ? (q0 === 6 && z === "V" ? "f" : "v") : r.t === "stp" ? "v" : "a"; return r; }
    /* ---- gestes ---- */
    c.pointer(function(type, q){ var p = V.pt(q), i, h = -1, film = p.y > G.y0 && p.y < G.y1, carte = G.mi && D.inBox(G.mi, p, 6); if (G.bases && p.y > G.yb[0] && p.y < G.yb[1]) G.bases.forEach(function(b){ if (p.x >= b[0] && p.x < b[1]) h = b[2]; });
      if (type === "move"){ c.cv.style.cursor = h >= 0 ? "pointer" : film || carte ? "grab" : "default"; return; }
      if (type === "down"){ stop(); st.dr = carte ? {m: 1} : film ? {x: p.x, v: st.vw, h: h, mv: 0} : null; }
      if (st.dr && (type === "drag" || type === "down")){ if (st.dr.m) st.vw = st.vt = D.clamp((p.x - G.mi[0]) / G.mp - 2.5, 0, 8); else { st.dr.mv = Math.max(st.dr.mv, Math.abs(p.x - st.dr.x)); if (st.dr.mv > 6) st.vw = st.vt = D.clamp(st.dr.v - (p.x - st.dr.x) / G.cw, 0, 8); } }
      if (type === "up" && st.dr){ var d = st.dr; st.dr = null; if (!d.m && d.mv <= 6 && d.h >= 0){ var o = OR[d.h], L = "ATGC".split("").filter(function(z){ return z !== o; }), me = pos.value === d.h + 1 && !st.nul, j = L.indexOf(nb.value); if (pos.value !== d.h + 1) pos.set(d.h + 1); if (ty.value === "s") nb.set(me ? L[(j + 1) % 3] : j >= 0 ? nb.value : L[0]); libre(); } else st.vt = Math.round(st.vw); }
      k.redraw(); });
    /* ---- dessins ---- */
    function dalle(ctx, ch, x, y, w, h, o){ o = o || {}; var dk = D.dk(ctx), co = dk ? D.shade(CB[ch], 0.12) : CB[ch], z = o.z || 1, cx = x + w / 2, cy = y + h / 2; D.raw(ctx, function(){ ctx.save(); if (o.al != null) ctx.globalAlpha *= o.al; ctx.translate(cx, cy); ctx.scale(z, z); if (o.sel && !dk){ ctx.shadowColor = "rgba(15,27,45,.4)"; ctx.shadowBlur = 8; ctx.shadowOffsetY = 2; } D.rr(ctx, -w / 2 + 0.7, -h / 2, w - 1.4, h, 4); ctx.fillStyle = D.lin(ctx, 0, -h / 2, 0, h / 2, [[0, D.shade(co, 0.16)], [1, D.shade(co, -0.12)]]); ctx.fill(); ctx.shadowColor = "rgba(0,0,0,0)"; if (x > 14 && x + w < G.W - 14) D.T(ctx, ch, 0, 0.8, {s: Math.min(o.s || 18, w * 0.8), w: 800, c: "#ffffff"}); ctx.restore(); });
      if (o.sel){ ctx.save(); if (o.al != null) ctx.globalAlpha *= o.al; ctx.strokeStyle = D.INK; ctx.lineWidth = 2.6; D.rr(ctx, cx - w * z / 2 - 0.6, cy - h * z / 2 - 1.2, w * z + 1.2, h * z + 2.4, 5); ctx.stroke(); ctx.restore(); } }
    function perle(ctx, x, y, r, co, tx, o){ o = o || {}; var dk = D.dk(ctx), sx = o.sx == null ? 1 : Math.max(0.04, o.sx), cc = dk ? D.shade(co, 0.14) : co; D.raw(ctx, function(){ ctx.save(); if (o.al != null) ctx.globalAlpha *= o.al; ctx.translate(x, y); ctx.scale(sx, 1); if (!dk && r > 14){ ctx.shadowColor = "rgba(15,27,45,.28)"; ctx.shadowBlur = 7; ctx.shadowOffsetY = 3; } D.disc(ctx, 0, 0, r, D.rad(ctx, -r * 0.35, -r * 0.4, r * 0.05, r * 1.25, [[0, D.shade(cc, 0.42)], [0.45, D.shade(cc, 0.04)], [1, D.shade(cc, -0.3)]])); ctx.shadowColor = "rgba(0,0,0,0)"; if (tx && x - r > 12 && x + r < G.W - 12) D.T(ctx, tx, 0, 0.8, {s: tx.length > 3 ? r * 0.62 : r * 0.72, w: 800, c: "#ffffff"}); ctx.restore(); }); }
    function vide(ctx, x, y, r){ ctx.save(); ctx.setLineDash([3.5, 3.5]); ctx.strokeStyle = D.MUT; ctx.globalAlpha *= 0.55; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(x, y, r - 1, 0, 6.2832); ctx.stroke(); ctx.restore(); }
    /* globule rouge : disque biconcave (f = 0) qui devient une faucille (f = 1) ; p = pâleur */
    function globule(ctx, x, y, r, a, f, p, al, ti){ D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha *= al; ctx.translate(x, y); ctx.rotate(a); ctx.beginPath(); for (var i = 0; i <= 36; i++){ var th = i / 36 * 6.2832, s = Math.sin(th), co = Math.cos(th), X = r * D.lerp(1, 1.34, f) * co, Y = s < 0 ? r * D.lerp(ti, 0.98, f) * s : r * D.lerp(ti, -0.2, f) * s; ctx.lineTo(X, Y + r * 0.4 * f); } ctx.closePath();
        ctx.shadowColor = "rgba(90,10,20,.28)"; ctx.shadowBlur = 5; ctx.shadowOffsetY = 2; var c1 = D.mix("#d53a43", "#e79a98", p), c2 = D.mix("#a81c28", "#cf7a78", p), c0 = D.mix("#ec7f7c", "#f7d4d1", p); ctx.fillStyle = f < 0.5 ? D.rad(ctx, 0, 0, r * 0.08, r * 1.02, [[0, D.mix(c0, c1, f * 2)], [0.34, D.mix(c0, c1, 0.2 + f * 1.6)], [0.62, c1], [0.86, c1], [1, c2]]) : D.lin(ctx, 0, -r * 0.7, 0, r * 0.35, [[0, c1], [1, c2]]); ctx.fill(); ctx.shadowColor = "rgba(0,0,0,0)"; ctx.lineWidth = 1.1; ctx.strokeStyle = D.shade(c2, -0.12); ctx.stroke(); ctx.restore(); }); }
    function vaisseau(ctx, W, y, h, r){ var dk = D.dk(ctx), uC = D.ease(st.u[3]), f = !st.nul && r.c === "f" ? uC : 0, an = !st.nul && r.c === "a" ? uC : 0, x0 = 11, x1 = W - 11, w = x1 - x0; ctx.save(); D.rr(ctx, x0, y, w, h + 10, 11); ctx.clip(); D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, 0, y, 0, y + h, dk ? [[0, "#5b2733"], [0.12, "#3a1c29"], [0.88, "#3a1c29"], [1, "#5b2733"]] : [[0, "#e9a9a4"], [0.1, "#fbe6e1"], [0.5, "#fff4ef"], [0.9, "#fbe6e1"], [1, "#e9a9a4"]]); ctx.fillRect(x0, y, w, h);
          [[y, 1], [y + h, -1]].forEach(function(z){ ctx.fillStyle = dk ? "#8a3d4a" : "#d98a86"; ctx.fillRect(x0, z[1] > 0 ? z[0] : z[0] - 6, w, 6); for (var x = x0 - 20; x < x1; x += 46){ ctx.beginPath(); ctx.ellipse(x + (z[1] > 0 ? 0 : 22), z[0] - z[1] * -3, 9, 2, 0, 0, 6.2832); ctx.fillStyle = dk ? "#5b2733" : "#b9605f"; ctx.fill(); } }); });
        var nl = 3, R = Math.min(18, h / 7.4), pas = R * 2.75, per = Math.ceil((w + 2 * pas) / pas) * pas, n = Math.round(per / pas); for (var l = 0; l < nl; l++) for (var i = 0; i < n; i++){ var s = l * 37 + i * 13, a1 = (s * 0.618) % 1, a2 = (s * 0.414 + 0.3) % 1, v = l === 1 ? 1 : 0.8, X = x0 - pas + (((i + a1 * 0.22 + l * 0.33) * pas + st.fl * v) % per + per) % per, fi = (s * 7) % 10 < 7 ? f : 0, garde = (i + l) % 2 === 0, al = garde ? 1 : 1 - an, rr = R * (0.9 + 0.14 * a2) * (1 - 0.2 * an), Y = y + 6 + (h - 12) * (l + 0.5) / nl + 4 * Math.sin(st.T * 1.6 + s) + (a2 - 0.5) * 6; if (al > 0.02) globule(ctx, X, Y, rr, (a1 - 0.5) * D.lerp(2.4, 1.5, fi) + (fi && s % 3 === 0 ? 2.9 * fi : 0) + 0.12 * Math.sin(st.T + s), fi, 0.75 * an, al, 0.78 + 0.2 * a1); } ctx.restore(); }
    /* ---- image ---- */
    function render(){
      var ctx = c.ctx, W = G.W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, m = mute(), r = bilan(m), B = r.B, tt = ty.value, p = pos.value - 1, o = OR[p], b = nb.value, nul = st.nul || r.t === "nul", u = nul ? [0, 0, 0, 0] : st.u, big, sm, i, q, fin = u[2] >= 0.6; cnb.style.display = tt === "d" ? "none" : "";
      var cod = r.q0 === 0 ? "le codon de départ" : r.q0 === 12 ? "le codon stop" : "le codon " + r.q0, rn = function(z){ return z.replace(/T/g, "U"); }, mc = m.slice(3 * r.q0 + B.off, 3 * r.q0 + 3 + B.off), oc = OR.slice(3 * r.q0, 3 * r.q0 + 3);
      if (on){ var h = titre(t); big = h[1]; sm = h[2]; }
      else if (st.nul){ big = "Clique sur une base"; sm = ["et suis la conséquence jusqu'aux globules rouges", "et suis la conséquence"]; }
      else if (r.t === "nul"){ big = "Même base : pas de mutation"; sm = [o + " est remplacé par " + b + " : choisis une autre base", "choisis une autre base"]; }
      else if (u[1] < 0.5){ big = [[tt === "s" ? o + " → " + b : tt === "i" ? "+ " + b : "− " + o, D.OTX], [r.q0 > 12 ? " après le codon stop" : " dans " + cod, D.INK]]; sm = [tt === "s" ? "substitution : une base est remplacée par une autre" : tt === "i" ? "insertion : une base s'ajoute après la base " + (p + 1) : "délétion : une base disparaît", tt === "s" ? "substitution : une base est remplacée" : "insertion : une base s'ajoute"]; }
      else if (u[2] < 0.6){ big = "L'ARNm copie l'erreur"; sm = mc.length === 3 ? ["le codon " + rn(oc) + " devient " + rn(mc)] : ["la fin du message a changé"]; if (rn(mc) === rn(oc)) sm = [B.off ? "le message est toujours lu à partir de AUG" : "les codons suivants sont décalés"]; }
      else if (r.t === "init"){ big = [["Démarrage perdu", D.RED]]; sm = ["plus de codon AUG : aucune protéine n'est fabriquée", "plus de codon AUG : pas de protéine"]; }
      else if (r.t === "sil"){ big = [[tt === "s" ? r.a + " → " + r.z + " : silencieuse" : "Protéine inchangée", D.GREEN]]; sm = tt === "s" ? [rn(oc) + " et " + rn(mc) + (r.a === "stop" ? " sont deux codons stop" : " codent le même acide aminé"), rn(oc) + " et " + rn(mc) + (r.a === "stop" ? " : deux codons stop" : " codent tous deux " + r.a)] : ["la base ajoutée ne change pas la partie lue", "la partie lue est la même"]; }
      else if (r.t === "stp"){ big = [["Codon stop perdu", D.RED]]; sm = ["la lecture continue : protéine trop longue"]; }
      else if (r.t === "non"){ big = [["Non-sens", D.RED], [" : " + B.aa.length + " au lieu de 12", D.INK]]; sm = [rn(mc) + " est un codon stop : la protéine est coupée", rn(mc) + " est un stop : protéine coupée"]; }
      else if (r.t === "dec"){ big = [["Décalage", D.RED], [" : " + r.n + " sur 12 " + (B.aa.length < 12 ? "touchés" : r.n > 1 ? "changés" : "changé"), D.INK]]; sm = r.n < 2 ? ["seul le dernier acide aminé a changé", "seul le dernier a changé"] : B.stop ? ["les codons suivants changent, puis un stop apparaît", "tout change, puis un stop apparaît"] : ["tous les codons suivants sont lus autrement", "les codons suivants sont lus autrement"]; }
      else if (r.c === "f" && u[3] > 0.5){ big = [["Drépanocytose", D.RED]]; sm = ["Glu → Val : les globules se déforment en faucille", "Glu → Val : globules en faucille"]; }
      else { big = [[r.a + " → " + r.z, D.RED], [" : faux-sens", D.INK]]; sm = r.c === "f" ? ["1 acide aminé changé : quel effet dans le sang ?", "quel effet dans le sang ?"] : ["1 acide aminé changé : l'effet dépend de sa place", "l'effet dépend de sa place"]; }
      D.head(ctx, W, big, sm);
      /* ---- le gène, l'ARNm et la protéine : un film de 5 codons qu'on fait glisser ---- */
      var y1 = 90, h1 = 344, cw = (W - 40) / 5, bw = (cw - 6) / 3, x0 = 20, vw = st.vw, yA = y1 + 50, ht = 29, yR = y1 + 145, hr = 25, yP = y1 + 226, rp = Math.min(27, cw * 0.41); G.cw = cw; G.y0 = y1 + 30; G.y1 = yP + rp + 14;
      function bx(j){ var z = Math.floor(j / 3); return x0 + (z - vw) * cw + 3 + (j - 3 * z) * bw; } function cx(z){ return x0 + (z - vw + 0.5) * cw; }
      D.card(ctx, 10, y1, W - 20, h1); D.fit(ctx, ["ADN : début du gène de la β-globine", "ADN : gène de la β-globine"], 22, y1 + 17, W - 44, {s: 13.5, w: 800, a: "left"});
      ctx.save(); D.rr(ctx, 14, y1 + 26, W - 28, h1 - 34, 8); ctx.clip();
      /* faisceau : la colonne touchée, de l'ADN à la protéine */
      if (!nul){ var qa = r.q0, qb = r.t === "dec" || r.t === "non" || r.t === "init" ? 13 : r.q0, yf = u[2] > 0 ? yP + rp + 24 : u[1] > 0 ? yR + hr + 8 : yA + 2 * ht + 8, xe = D.lerp(cx(qa) + cw / 2, cx(qb) + cw / 2, D.ease(u[1])); ctx.save(); D.raw(ctx, function(){ D.rr(ctx, cx(qa) - cw / 2, y1 + 28, xe - cx(qa) + cw / 2, yf - y1 - 28, 8); ctx.globalAlpha *= D.ease(u[0]); ctx.fillStyle = dk ? "rgba(244,197,66,.13)" : "rgba(246,196,60,.2)"; ctx.fill(); }); ctx.restore(); }
      for (q = 0; q < 13; q++) if (cx(q) > 40 && cx(q) < W - 40) D.T(ctx, q === 0 ? "départ" : q === 12 ? "stop" : "" + q, cx(q), y1 + 37, {s: 13, w: 800, c: !nul && q === r.q0 ? D.OTX : D.MUT});
      /* ADN double brin */
      D.raw(ctx, function(){ [yA - 3, yA + 2 * ht + 4].forEach(function(y){ D.line(ctx, [[bx(0) - (vw > 0.2 ? 60 : 0), y], [bx(38) + bw + (vw < 7.8 ? 60 : 0), y]], dk ? "#5f7597" : "#9aabc1", 4); }); }); G.bases = []; G.yb = [yA - 6, yA + 2 * ht + 8];
      function paire(ch, x, o){ if (x < -bw || x > W + bw) return; var dy = (o && o.dy) || 0; dalle(ctx, ch, x, yA + dy, bw, ht, o); dalle(ctx, CP[ch], x, yA + ht + 1 + dy, bw, ht, o); }
      var e0 = D.ease(u[0]), z0 = 1 + 0.22 * Math.sin(3.1416 * u[0]), late = []; for (i = 0; i < 39; i++){ var x = bx(i); if (nul){ G.bases.push([x, x + bw, i]); paire(OR[i], x, {s: 18}); continue; }
        var ni = tt === "i" && i > p ? i + 1 : tt === "d" && i > p ? i - 1 : i, xx = D.lerp(x, bx(ni - B.off), e0); G.bases.push([xx, xx + bw, i]); if (i === p && tt !== "i"){ (function(xx){ late.push(function(){ if (e0 < 1) paire(o, xx, {al: 1 - e0, dy: -14 * e0, s: 18}); if (tt === "s") paire(b, xx, {al: e0, z: z0, sel: e0 > 0.3, s: 18}); }); })(xx); if (tt === "d") G.bases.pop(); } else paire(OR[i], xx, {s: 18}); }
      if (!nul && tt === "i"){ var xi = bx(p + 1 - B.off); late.push(function(){ paire(b, xi, {al: e0, z: z0, dy: -16 * (1 - e0), sel: e0 > 0.3, s: 18}); }); } late.forEach(function(f){ f(); });
      if (!nul && tt === "d" && e0 > 0.5){ var xd = bx(p); D.line(ctx, [[xd, yA - 3], [xd, yA + 2 * ht + 9]], D.INK, 2.6); }
      /* flèches */
      var fx = cx(r.q0), gl = fx < W * 0.36, y2 = yA + 2 * ht + 10; if (nul){ fx = cx(6); gl = 0; }
      [["ARNm", "transcription", y2, yR - 6, u[1]], ["protéine", "traduction", yR + hr + 9, yP - rp - 5, u[2]]].forEach(function(z){ var ym = (z[2] + z[3]) / 2 + 1; D.T(ctx, z[0], gl ? W - 24 : 22, ym, {s: 13.5, w: 800, a: gl ? "right" : "left"}); if (fx > 0 && fx < W){ D.arrow(ctx, fx, z[2], fx, z[3], nul || z[4] <= 0 ? D.MUT : D.OTX, 2.6, 9); var lw = D.tw(ctx, z[1], 13, 700), sd = fx + 10 + lw > W - 22 ? -1 : 1; if (sd < 0 ? fx - 10 - lw > 22 + D.tw(ctx, z[0], 13.5, 800) + 8 : !gl || fx + 10 + lw < W - 24 - D.tw(ctx, z[0], 13.5, 800) - 8) D.T(ctx, z[1], fx + 10 * sd, ym, {s: 13, w: 700, c: D.MUT, a: sd < 0 ? "right" : "left"}); } });
      /* ARNm simple brin */
      D.raw(ctx, function(){ D.line(ctx, [[bx(0) - (vw > 0.2 ? 60 : 0), yR + hr + 4], [bx(38) + bw + (vw < 7.8 ? 60 : 0), yR + hr + 4]], dk ? "#9d7fd6" : "#a48bd0", 4); });
      function arn(s, al, off, lu, sel){ for (var j = 0; j < s.length; j++){ var jj = j - off, x = bx(jj); if (x < -bw || x > W + bw) continue; var zq = Math.floor(jj / 3); dalle(ctx, s[j] === "T" ? "U" : s[j], x, yR, bw, hr, {al: al * (lu >= 0 && zq > lu ? 0.3 : 1), s: 16, sel: sel && al > 0.5 && sel(jj)}); } }
      var a1 = D.ease(u[1]), lu = !B.started ? -2 : B.stop ? B.aa.length : 99; if (a1 < 1) arn(OR, 1 - a1, 0, -1); if (a1 > 0) arn(m, a1, B.off, u[2] > 0.5 ? (lu === -2 ? 0 - 1e-9 : lu) : -1, function(j){ return tt === "s" ? j === p : tt === "i" ? j === p + 1 - B.off : false; });
      /* protéine : une perle par acide aminé */
      var f2 = u[2], apres = f2 >= 0.5; function etat(z, ap){ var R0 = ap ? B : AN; if (!R0.started) return null; if (z < R0.aa.length) return {t: B4.aaName(R0.aa[z]), d: ap && R0.aa[z] !== AN.aa[z]}; if (R0.stop && z === R0.aa.length) return {t: "stop", s: 1, d: ap && z !== 12}; return null; }
      for (q = 0; q < 12; q++){ var ea = etat(q, apres), eb = etat(q + 1, apres); if (ea && eb && !ea.s && !eb.s) D.raw(ctx, function(){ D.line(ctx, [[cx(q), yP], [cx(q + 1), yP]], dk ? "#6b84a8" : "#9db0c8", 6); }); }
      for (q = 0; q < 13; q++){ if (q < vw - 1 || q > vw + 5) continue; var E = etat(q, apres), E0 = etat(q, false), ch = JSON.stringify(etat(q, true)) !== JSON.stringify(E0), sx = ch ? Math.abs(Math.cos(3.1416 * f2)) : 1, X = cx(q); if (!E){ vide(ctx, X, yP, rp); } else if (E.s){ D.raw(ctx, function(){ ctx.save(); ctx.translate(X, yP); ctx.scale(Math.max(0.04, sx), 1); ctx.beginPath(); for (var z = 0; z < 8; z++) ctx.lineTo(rp * 0.98 * Math.cos(0.3927 + z * 0.7854), rp * 0.98 * Math.sin(0.3927 + z * 0.7854)); ctx.closePath(); ctx.fillStyle = E.d ? (dk ? "#e2685d" : "#b92f26") : dk ? "#62738f" : "#6d7b8e"; ctx.fill(); if (X - rp > 12 && X + rp < W - 12) D.T(ctx, "stop", 0, 0.6, {s: rp * 0.62, w: 800, c: "#ffffff"}); ctx.restore(); }); } else perle(ctx, X, yP, rp, E.d ? D.RED : NOR, E.t, {sx: sx});
        if (apres && ch && E0 && f2 > 0.9 && X > 34 && X < W - 34){ var wt = D.tw(ctx, E0.t, 13.5, 700); D.T(ctx, E0.t, X, yP + rp + 14, {s: 13.5, w: 700, c: D.MUT}); D.line(ctx, [[X - wt / 2 - 2, yP + rp + 14], [X + wt / 2 + 2, yP + rp + 14]], D.MUT, 1.6); } }
      ctx.restore();
      /* protéine entière en petit : on y déplace la fenêtre */
      var ym = y1 + h1 - 22, mp = (W - 60) / 13, rm = Math.min(10.5, mp * 0.38); G.mi = [30, ym - 17, W - 30, ym + 17]; G.mp = mp; D.raw(ctx, function(){ D.rr(ctx, 30 + vw * mp, ym - 15, 5 * mp, 30, 9); ctx.fillStyle = dk ? "rgba(120,165,235,.16)" : "rgba(26,95,168,.09)"; ctx.fill(); ctx.strokeStyle = dk ? "rgba(140,180,240,.7)" : "rgba(26,95,168,.55)"; ctx.lineWidth = 1.6; ctx.stroke(); });
      for (q = 0; q < 13; q++){ var F = etat(q, apres), xm = 30 + (q + 0.5) * mp; if (q < 12 && F && etat(q + 1, apres) && !F.s && !etat(q + 1, apres).s) D.raw(ctx, function(){ D.line(ctx, [[xm, ym], [xm + mp, ym]], dk ? "#6b84a8" : "#9db0c8", 3); }); }
      for (q = 0; q < 13; q++){ F = etat(q, apres); xm = 30 + (q + 0.5) * mp; if (!F) vide(ctx, xm, ym, rm); else if (F.s) D.raw(ctx, function(){ D.rr(ctx, xm - rm * 0.8, ym - rm * 0.8, rm * 1.6, rm * 1.6, 3); ctx.fillStyle = F.d ? (dk ? "#e2685d" : "#b92f26") : dk ? "#62738f" : "#6d7b8e"; ctx.fill(); }); else perle(ctx, xm, ym, rm, F.d ? D.RED : NOR, ""); }
      var pe = !apres || nul ? ["protéine entière : 12 acides aminés"] : r.t === "init" ? ["protéine entière : absente"] : B.stop ? ["protéine entière : " + B.aa.length + " acides aminés"] : ["protéine entière : pas de stop, la lecture continue", "protéine : pas de stop, elle continue", "pas de codon stop"]; D.fit(ctx, pe, 22, ym - 29, W - 44, {s: 13.5, w: 800, a: "left"});
      /* ---- dans le sang ---- */
      var y3 = 442, h3 = 168, cc = nul ? "n" : r.c, eff = u[3] > 0.5, etq = cc === "n" ? ["globules rouges normaux", D.GREEN] : cc === "f" ? ["globules en faucille", D.RED] : cc === "a" ? [mob ? "moins nombreux et pâles" : "globules moins nombreux, petits et pâles", D.RED] : ["effet variable, à étudier", D.OTX]; var su = nul || (cc === "n" ? fin : eff); if (!su) etq = ["effet ?", D.MUT];
      D.card(ctx, 10, y3, W - 20, h3); var we = D.T(ctx, etq[0], W - 24, y3 + 17, {s: 13.5, w: 800, c: etq[1], a: "right"}); D.fit(ctx, ["dans le sang"], 22, y3 + 17, W - 56 - we, {s: 13.5, w: 800, a: "left"}); vaisseau(ctx, W, y3 + 32, h3 - 33, r);
      if (!on && st.nul) D.appel(ctx, bx(19) + bw / 2, yA + ht, 14, D.ORANGE, st.T);
      V.end();
      /* ---- cases et note ---- */
      var NMS = {nul: "aucune", init: "démarrage perdu", sil: tt === "s" ? "silencieuse" : "sans effet", stp: "stop perdu", dec: "décalage", non: "non-sens", faux: "faux-sens"}, att = !st.nul && r.t !== "nul" && !fin;
      ro.set(0, st.nul ? "aucune" : att ? "?" : NMS[r.t]); ro.set(1, nul ? "0" : att ? "?" : String(r.n)); ro.set(2, nul ? "12 acides aminés" : att ? "?" : r.t === "init" ? "aucune protéine" : B.stop ? B.aa.length + " acides aminés" : "pas de stop"); ro.set(3, !su ? "?" : cc === "n" ? "normaux" : cc === "f" ? "en faucille" : cc === "a" ? "peu nombreux, pâles" : "effet variable");
      var mod = " Modèle : début réel du gène, avec un codon stop ajouté après 12 codons (la β-globine compte 146 acides aminés). Le premier, Met, n'est pas compté dans les numéros.", tx = "", kd = "";
      if (nul) tx = "Lis le gène par groupes de trois bases : un codon donne un acide aminé."; else if (!su) tx = "Suis la colonne jaune : l'ADN est copié en ARNm (U remplace T), puis chaque codon est traduit en un acide aminé.";
      else { kd = r.c === "n" ? "ok" : "warn"; tx = {sil: tt === "s" ? "Le code génétique est redondant : plusieurs codons donnent le même acide aminé. La protéine est identique." : "Le ribosome lit le même message, du codon AUG au codon stop : la protéine est identique.", stp: "Sans codon stop, le ribosome continue sa lecture : la protéine est trop longue. L'effet dépend de ce qui suit.", init: "Sans codon AUG, la traduction ne démarre pas : la β-globine manque, l'hémoglobine aussi. C'est une anémie grave, la β-thalassémie.", dec: "Tous les codons sont lus autrement à partir de la mutation : la β-globine est inutilisable. L'hémoglobine manque : c'est une anémie, la β-thalassémie.", non: "La protéine coupée est inutilisable : l'hémoglobine manque. C'est une anémie, la β-thalassémie.", faux: r.c === "f" ? "Avec Val à la place de Glu, les molécules d'hémoglobine s'assemblent en fibres quand le dioxygène manque : le globule se déforme et circule mal." : "L'effet d'un faux-sens dépend de l'acide aminé et de sa place dans la protéine : parfois aucun, parfois une maladie. Le modèle ne le prédit pas."}[r.t]; if (r.c === "f" || r.c === "a") tx += " Le dessin suppose que les deux exemplaires du gène sont mutés."; }
      nt(tx + mod, kd);
    }
    start(); k.draw(render);
    k.loop(function(){ var dt = tick(); st.T += dt; var r = bilan(mute());
      if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); }
      else { if (!st.nul){ st.k = Math.min(9, st.k + dt); st.u = [D.u(st.k, 0, 0.5), D.u(st.k, 0.7, 1.1), D.u(st.k, 1.5, 2), D.u(st.k, 2.3, 3.3)]; } if (!st.dr) st.vw += (st.vt - st.vw) * Math.min(1, dt * 7); }
      st.fl += dt * 46 * (!st.nul && r.c === "f" ? 1 - 0.68 * D.ease(st.u[3]) : 1); render(); }).play();
  }
});
})();
/* </v8 b4-c09-mutation> */

/* <v8 b4-c09-polysome> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : un ARN messager tendu au-dessus du cytoplasme, lu par des ribosomes en file ; les protéines terminées s'alignent devant, la courbe les compte */
var Q = D.Q, H = 620, CA = "#d9781a", CR = "#6a58c8", CP = "#1f8a5b", TF = 25;
SFA.sim({
  id:"b4-c09-polysome", ch:"c09", tag:"Polysome · maquette",
  titre:"Polysome : plusieurs ribosomes sur un même ARNm",
  resume:"Des ribosomes se suivent sur le même ARNm : compte les protéines fabriquées avant que l'ARNm soit détruit.",
  but:"Glisse pour tourner la maquette. Touche l'ARNm pour y poser un ribosome de plus, règle la longueur de la protéine, la vitesse et la durée de vie de l'ARNm. Glisse le point sur la courbe pour voyager dans le temps.",
  aRetenir:"Plusieurs ribosomes lisent le même ARNm en même temps (polysome). Une protéine de L acides aminés demande un temps L ÷ v. Avec N ribosomes, il sort une protéine toutes les (L ÷ v) ÷ N secondes : débit = N·v ÷ L. Plus l'ARNm vit longtemps, plus il donne de protéines.",
  piege:"Les ribosomes ne peuvent pas se chevaucher : environ un ribosome par 10 codons au maximum (ils sont agrandis sur la maquette). Un polysome ne fabrique pas chaque protéine plus vite : il en fabrique plusieurs à la fois. Vitesses d'ordre de grandeur : ≈ 20 acides aminés par seconde chez les bactéries, ≈ 5 chez les eucaryotes.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), orb = Q.orbite(c), mem = {}, T0 = 0, run = 0, pause = 0, tient = false, bas = null, G = {}, SP = {};
    var L = k.slider("Longueur de la protéine", 50, 500, 10, 200, "acides aminés", stop), v = k.slider("Vitesse du ribosome", 2, 20, 1, 5, "aa/s", stop), N = k.slider("Ribosomes sur l'ARNm", 1, 50, 1, 5, "", stop), T = k.slider("Durée de vie de l'ARNm", 30, 1800, 30, 300, "s", stop);
    var demo = D.demo(k, function(){ orb.remet(); L.set(200); v.set(5); N.set(5); T.set(300); }), ro = k.readouts(["Temps pour 1 protéine", "Débit", "Protéines produites", "Ribosomes maximum"]), nt = D.note(k);
    function stop(){ if (demo.on){ demo.stop(); run = 0; pause = 0; } }
    function pl(n, s){ return D.fx(n, 0) + "\u00a0" + s + (n > 1 ? "s" : ""); }
    function duree(s){ var m = Math.floor(s / 60 + 1e-9), r = Math.round(s - 60 * m); return s < 60 ? D.nz(s, 1) + "\u00a0s" : m + "\u00a0min" + (r ? "\u00a0" + r + "\u00a0s" : ""); }
    function ap(s){ var q = s < 60 ? s * 10 : s; return Math.abs(q - Math.round(q)) > 1e-6 ? "≈ " : ""; }
    /* modèle : un ribosome se pose toutes les t1/n secondes, le premier à t = 0 */
    function M(){ var l = L.value, mx = Math.floor(l / 10), n = Math.min(N.value, mx), t1 = l / v.value; return {l:l, v:v.value, mx:mx, n:n, t1:t1, d:t1 / n, vie:T.value, tot:nb(T.value, t1, n), un:nb(T.value, t1, 1)}; }
    function nb(t, t1, n){ return t < t1 - 1e-9 ? 0 : 1 + Math.floor((t - t1) * n / t1 + 1e-9); }
    /* démo : temps de la cellule en fonction du temps de la vidéo */
    var TI = [[0, "Une copie de gène : combien de protéines ?"], [3.3, "Les ribosomes se posent un à un"], [7.3, "", "200 acides aminés, 5 par seconde"], [10, [["Puis une "], ["toutes les 8 s", CP]], ["5 ribosomes lisent l'ARNm en même temps", "5 ribosomes lisent ensemble"]], [13, "On accélère jusqu'à 5 minutes"], [19.2, [["Une seule copie : "], ["33 protéines", CP]], ["puis l'ARNm est détruit ; avec un seul ribosome : 7", "avec un seul ribosome : 7"]]];
    TI[2][1] = [["La première sort "], ["après 40 s", CP]];
    function tps(t){ return t < 3.3 ? 200 + 10 * t : t < 13 ? 10 * (t - 3.3) : t < 19 ? 97 + 203 * (function(u){ return 0.24 * u + 0.76 * u * u * (3 - 2 * u); })((t - 13) / 6) + 0 : 300 + 10 * (t - 19); }
    /* ---- dessin : amas de billes gardés en mémoire ---- */
    function amas(x, B){ B.sort(function(p, q){ return p[2] - q[2]; }).forEach(function(b){ x.fillStyle = D.rad(x, b[0] - b[3] * 0.34, b[1] - b[3] * 0.38, b[3] * 0.05, b[3] * 1.05, [[0, D.shade(b[4], 0.42)], [0.5, b[4]], [1, D.shade(b[4], -0.26)]]); x.beginPath(); x.arc(b[0], b[1], b[3], 0, 6.2832); x.fill(); }); }
    function boule(n, cx, cy, rx, ry, r, col, ymin, ymax){ var B = [], i; for (i = 0; i < n; i++){ var z = 1 - 2 * (i + 0.5) / n, a = i * 2.39996, q = Math.sqrt(1 - z * z), px = q * Math.cos(a), py = q * Math.sin(a), y = D.clamp(cy + py * ry, ymin, ymax); if (z > -0.35) B.push([cx + px * rx, y, z, r * (0.86 + 0.28 * ((i * 0.618) % 1)), D.shade(col, -0.20 * (py * 0.7 + px * 0.45) - 0.14 * (1 - z) + 0.10 * ((i * 0.382) % 1))].map(function(w, j){ return j === 4 ? hexa(w) : w; })); } return B; }
    function hexa(s){ var m = /(\d+),(\d+),(\d+)/.exec(s); return "#" + [1, 2, 3].map(function(i){ return ("0" + (+m[i]).toString(16)).slice(-2); }).join(""); }
    function sprite(ctx, nom, R, dk){ var e = ctx.getTransform().a, px = Math.max(3, Math.round(R * e)), K = nom + px + dk; if (SP[K]) return SP[K]; if (Object.keys(SP).length > 40) SP = {}; var q = document.createElement("canvas"), s = Math.ceil(px * 4); q.width = q.height = s; var x = q.getContext("2d"), cr = dk ? "#6f5fcb" : "#7f70dc", cp = dk ? "#5547a6" : "#5c4cb4", ve = dk ? "#2a8c60" : "#2f9e6e"; x.translate(s / 2, s / 2); x.scale(px, px);
      if (nom === "G") amas(x, boule(96, 0, -0.62, 0.86, 0.60, 0.19, cr, -2, -0.10).concat(boule(22, 0.02, -1.24, 0.22, 0.20, 0.15, cr, -2, 2), boule(18, 0.74, -1.02, 0.20, 0.18, 0.14, cr, -2, 2), boule(18, -0.78, -0.98, 0.17, 0.17, 0.14, cr, -2, 2)));
      else if (nom === "P") amas(x, boule(70, 0, 0.36, 0.78, 0.26, 0.16, cp, 0.12, 2).concat(boule(16, -0.66, 0.24, 0.18, 0.14, 0.13, cp, 0.1, 2)));
      else amas(x, boule(26, 0, 0, 0.62, 0.58, 0.44, ve, -2, 2)); return (SP[K] = {cv:q, k:s / e}); }
    function pose(ctx, nom, x, y, R, al, dk){ var q = sprite(ctx, nom, R, dk); ctx.save(); if (al != null) ctx.globalAlpha *= al; ctx.drawImage(q.cv, x - q.k / 2, y - q.k / 2, q.k, q.k); ctx.restore(); }
    c.pointer(function(type, q){ var p = V.pt(q), f = G.A && p.y > G.y0, r = G.ar && p.x > G.ar[0][0] - 10 && p.x < G.ar[1][0] + 10 && Math.abs(p.y - (G.ar[0][1] + (p.x - G.ar[0][0]) * (G.ar[1][1] - G.ar[0][1]) / (G.ar[1][0] - G.ar[0][0]))) < 34;
      if (type === "down") bas = {x:p.x, y:p.y, m:0, r:r}; else if (type === "drag" && bas) bas.m = Math.max(bas.m, Math.hypot(p.x - bas.x, p.y - bas.y)); if (type === "up" && bas && bas.m < 5 && bas.r){ var tt = demo.on ? Math.min(T.value, demo.t < 3.3 ? 0 : tps(demo.t)) : run; stop(); run = tt; pause = 0; if (N.value < M().mx) N.set(N.value + 1); }
      if (type === "down" && f){ tient = true; stop(); } if (tient && (type === "down" || type === "drag")){ run = D.clamp(G.A.ix(p.x), 0, 1) * T.value; pause = 0; c.cv.style.cursor = "ew-resize"; return; } if (type === "up" && tient){ tient = false; return; }
      if (orb.geste(type, p, f)) return; if (type === "move") c.cv.style.cursor = f ? "ew-resize" : r ? "pointer" : "grab"; });
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, m = M(), h = D.titre(t, TI), x = on ? tps(t) : run, q0 = on && t < 3.3, fin = x >= m.vie, xv = Math.min(x, m.vie), i, j, rate = on ? (tps(t + 0.02) - tps(t)) / 0.02 : m.t1 / 3.2;
      function nu(a, b){ return dk ? b : a; }
      Q.fond(ctx, c.W, c.H); if (q0){ var aq = D.u(t, 0, 0.3); Q.head(ctx, W, "Une copie d'un gène :", null, aq); ctx.save(); ctx.translate(0, mob ? 30 : 34); Q.head(ctx, W, "combien de protéines ?", null, aq); ctx.restore(); } else if (on) Q.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3)); else if (!m.tot) Q.head(ctx, W, [["Aucune protéine", D.RED]], ["il faut " + duree(m.t1) + " de lecture, l'ARNm ne vit que " + duree(m.vie), duree(m.t1) + " de lecture, " + duree(m.vie) + " de vie"]); else Q.head(ctx, W, [[pl(m.n, "ribosome") + " : "], [pl(m.tot, "protéine"), CP]], m.n > 1 ? ["en " + duree(m.vie) + " de vie de l'ARNm ; avec un seul ribosome : " + D.fx(m.un, 0), "en " + duree(m.vie) + " ; avec un seul : " + D.fx(m.un, 0)] : "en " + duree(m.vie) + " de vie de l'ARNm");
      /* ---- maquette ---- */
      var A1 = mob ? 1.20 : 1.74, KH = mob ? 1.3 : 1.05, B0 = -0.42, B1 = 0.92, C0 = 0.60, ov = {a:Math.max(-0.95, orb.a - 0.46), e:orb.e - 0.04}, SS = (W - 14) / (2 * A1 * 1.16 + (B1 - B0) * 0.40), Y = Q.cadre(SS, W / 2 - 0.05 * SS, mob ? 306 : 302, dk, ov, [[-A1, B0, -0.15], [A1, B0, -0.15], [A1, B1, -0.2], [-A1, B1, -0.2], [A1, 0, 1.9], [-A1, 0, 1.2]], W, 92, 420), I = Y.I, AR = A1 - 0.10;
      var ec = 2 * AR / m.n, R = Math.min(mob ? 0.27 : 0.30, ec * (m.n < 9 ? 0.53 : 0.47)), kk = D.clamp(R / 0.27, 0.34, 1), RP = R * Y.rx;
      function ca(a){ return C0 + 0.035 * Math.sin(a * 3.1 + 0.5); } function cb(a){ return 0.05 * Math.sin(a * 2.3); }
      var mult = Math.max(1, Math.ceil(m.tot / 64)), col = m.tot <= 33 ? 11 : 16, rg = m.tot <= 33 ? 3 : 4, gR = m.tot <= 33 ? (mob ? 0.095 : 0.115) : 0.075, fait = nb(xv, m.t1, m.n); if (q0) fait = Math.min(fait, 33);
      function place(s){ var z = Math.floor(s / rg), y = s % rg; return [AR - 0.06 - z * (2 * AR - 0.12) / (col - 1), 0.40 + y * (rg === 3 ? 0.20 : 0.145), gR * 0.9]; }
      Q.scene(ctx, function(){
        Q.calque(mem, ctx, W, H, "s" + A1, function(z){ Y.socle(z, -A1, A1, B0, B1, {sol:nu("#dfe8f6", "#5b76a0"), ep:0.13}); for (var i = 0; i < 70; i++){ var q = I(-A1 + 0.05 + (2 * A1 - 0.1) * ((i * 0.618) % 1), B0 + 0.05 + (B1 - B0 - 0.1) * ((i * 0.414) % 1), 0); z.fillStyle = nu("rgba(90,120,170,.20)", "rgba(190,210,245,.14)"); z.beginPath(); z.ellipse(q[0], q[1], 2 + (i % 3), (2 + (i % 3)) * 0.58, 0, 0, 6.2832); z.fill(); } });
        /* ribosomes présents : f = avancement de la lecture */
        var Rb = [], j0 = Math.max(0, Math.ceil((xv - m.t1) / m.d - 1e-9)), j1 = Math.floor(xv / m.d + 1e-9); for (j = j0; j <= j1; j++){ var f = (xv - j * m.d) / m.t1; if (f >= 0 && f < 1) Rb.push({f:f, a:-AR + 2 * AR * f, j:j}); }
        var casse = fin ? D.u(x - m.vie, 0, rate * 1.6) : 0, al = 1, ec2 = D.ease(casse), ac = 1 - D.ease(casse * 1.4);
        /* ombres */
        ctx.save(); ctx.globalAlpha = 0.20 * (1 - casse); ctx.strokeStyle = nu("#3a4f7d", "#000814"); ctx.lineWidth = 7; ctx.lineCap = "round"; ctx.beginPath(); for (i = 0; i <= 40; i++){ var a = -A1 + 2 * A1 * i / 40, p = I(a + 0.05, cb(a) + 0.12, 0); ctx[i ? "lineTo" : "moveTo"](p[0], p[1]); } ctx.stroke(); ctx.restore(); Rb.forEach(function(r){ Y.disque(ctx, r.a + 0.06, cb(r.a) + 0.12, 0, R * 0.85, nu("#3a4f7d", "#000814"), 0.16 * (1 - casse * 0.5)); });
        /* petites sous-unités, ARNm, puis grandes sous-unités et chaînes */
        function pos(r){ var e = D.ease(r.f / 0.05), p = I(r.a, cb(r.a), ca(r.a)); return {x:p[0], y:p[1] - ec2 * (6 + 5 * Math.sin(T0 * 1.3 + r.j * 1.9)), e:e, al:Math.min(1, r.f / 0.03) * al}; }
        Rb.forEach(function(r){ var p = pos(r); pose(ctx, "P", p.x, p.y + RP * 0.8 * (1 - p.e) + RP * 0.42 * ec2, RP, p.al, dk); });
        var or = nu(CA, "#c9762a"), nd = 2 * A1 / 0.075; for (i = 0; i < nd; i++){ a = -A1 + (i + 0.5) * 0.075; var z3 = Math.floor(i / 3), ch = casse * (0.35 + 0.5 * ((z3 * 0.618) % 1)), dv = casse * 0.25 * (((z3 * 0.382) % 1) - 0.5); ctx.save(); ctx.globalAlpha *= 1 - 0.75 * ec2; if (casse && z3 % 2) ctx.globalAlpha *= ac; var c1 = Math.max(0.05, ca(a) - ch * 0.8), c2 = Math.max(0.05, ca(a + 0.075) - ch * 0.8); Y.tige(ctx, [a, cb(a) + dv, c1], [a, cb(a) + dv, c1 - 0.085], 0.030, D.shade(or, i % 3 ? 0.18 : -0.12)); Y.tige(ctx, [a - 0.0375, cb(a - 0.0375) + dv, c1], [a + (casse && i % 3 === 2 ? 0.02 : 0.0375), cb(a + 0.0375) + dv, casse ? c1 : c2], 0.062, or); ctx.restore(); }
        Y.trie(ctx, Rb.map(function(r){ return [r.a, cb(r.a), function(){ var p = pos(r), n = Math.round(r.f * 20), K = [], q; pose(ctx, "G", p.x, p.y - RP * 0.9 * (1 - p.e) - RP * 0.30 * ec2, RP, p.al, dk);
          /* chaîne d'acides aminés qui sort par le haut du ribosome ; la tête (k = n) est la première fabriquée */
          ctx.save(); ctx.globalAlpha *= p.al * ac; if (ac > 0) for (q = 0; q <= n; q++){ var g = q / 20, am = (0.03 + 0.09 * Math.min(1, q / 7)) * (0.5 + 0.5 * kk), w = q * 0.95 + r.j * 1.7 + T0 * 0.5, u = I(r.a + am * Math.sin(w), cb(r.a) + am * Math.cos(w), ca(r.a) + R * 1.62 + g * 0.92 * KH * (0.55 + 0.45 * kk)); K.push(u); }
          D.line(ctx, K, nu("#1d6b48", "#14503a"), Math.max(1, 2.4 * kk)); var rb = Math.max(1.5, 0.044 * Y.rx * kk); K.forEach(function(u, q){ D.disc(ctx, u[0], u[1], rb, q % 2 ? "#1f7f55" : "#2f9e6e"); D.disc(ctx, u[0] - rb * 0.3, u[1] - rb * 0.34, rb * 0.36, "rgba(255,255,255,.55)"); }); ctx.restore(); }]; }));
        /* protéines terminées : elles se replient et se rangent devant */
        var gr = gR * Y.rx, nf = Math.floor(fait / mult), L2 = []; for (i = 0; i < Math.min(nf, rg * col); i++){ var tn = m.t1 + ((i + 1) * mult - 1) * m.d, u = D.clamp((xv + (fin ? x - m.vie : 0) - tn) / (rate * 0.75), 0, 1), z = place(i), e = D.ease(u); L2.push([z[0], z[1], (function(u, e, z){ return function(){ var a = D.lerp(AR, z[0], e), b = D.lerp(0, z[1], e), h = D.lerp(C0 + 0.95, z[2], u * u) + 0.25 * Math.sin(u * Math.PI), p = I(a, b, h); if (u > 0.9) Y.disque(ctx, z[0] + 0.03, z[1] + 0.03, 0, gR, nu("#3a4f7d", "#000814"), 0.26 * (u - 0.9) * 10); pose(ctx, "B", p[0], p[1], gr * 0.95, Math.min(1, u * 5 + 0.2), dk); }; })(u, e, z)]); } Y.trie(ctx, L2);
        var b0 = I(-A1, 0, ca(-A1)), b1 = I(A1, 0, ca(A1)); G.ar = [b0, b1]; G.y0 = 436; if (!on && m.n < m.mx && !fin){ var s0 = I(-AR, cb(-AR), ca(-AR)); D.appel(ctx, s0[0], s0[1], 9, CA, T0); }
      });
      /* légende et conseil */
      var ly = 424, sz = mob ? 14 : 14.5, E = [["ARNm", CA], ["ribosome", CR], [mult > 1 ? "1 boule = " + mult + " protéines" : "protéine", CP]], tw, xx; while ((tw = E.reduce(function(a, e){ return a + D.tw(ctx, e[0], sz, 800) + 34; }, -18)) > W - 34 && sz > 12.4) sz -= 0.2; xx = (W - tw) / 2; E.forEach(function(e){ var cc = dk ? D.nt(ctx, e[1]) : e[1]; Q.scene(ctx, function(){ D.disc(ctx, xx + 5, ly, 5, cc); D.T(ctx, e[0], xx + 15, ly + 0.5, {s:sz, w:800, c:dk ? D.shade(cc, 0.25) : D.shade(e[1], -0.12), a:"left"}); }); xx += D.tw(ctx, e[0], sz, 800) + 34; });
      if (!SFA.studio && !on) orb.conseil(ctx, 92, 98, T0);
      /* ---- carte : protéines terminées au cours du temps ---- */
      var y0 = 442; Q.carte(ctx, 14, y0, W - 28, H - y0 - 12); var mn = m.vie >= 120, top = D.nice(Math.max(4, m.tot) / 3.999), ny = Math.ceil(Math.max(4, m.tot) / top), xt = [], yt = [], ps = mn ? [60, 120, 300, 600].filter(function(z){ return m.vie / z <= 6.01; })[0] : m.vie <= 60 ? 10 : 30; if (ny > 5){ top *= 2; ny = Math.ceil(m.tot / top); }
      for (i = 0; i * ps <= m.vie + 0.01; i++) xt.push([i * ps / m.vie, i ? String(mn ? i * ps / 60 : i * ps) : null]); for (i = 0; i <= ny; i++) yt.push([i * top, D.fx(i * top, 0)]);
      var A = G.A = D.plot(ctx, {L:mob ? 56 : 62, R:W - 34, T:y0 + 44, B:H - 46, x0:0, x1:1, y0:0, y1:ny * top, xt:xt, yt:yt}), yl = y0 + 20, cc = on && t < 3.3;
      D.T(ctx, mn ? "temps (min)" : "temps (s)", A.R, A.B + 24, {s:13, w:700, c:D.MUT, a:"right"}); 
      function marche(n, tx){ var n0 = nb(tx, m.t1, n), K = [[A.L, A.B]], i; if (n0 > 160){ K.push([A.X(m.t1 / m.vie), A.B]); K.push([A.X(tx / m.vie), A.Y(n0)]); return K; } for (i = 1; i <= n0; i++){ var z = A.X((m.t1 + (i - 1) * m.t1 / n) / m.vie); K.push([z, A.Y(i - 1)], [z, A.Y(i)]); } K.push([A.X(tx / m.vie), A.Y(n0)]); return K; }
      if (cc){ D.T(ctx, "protéines terminées", 30, yl, {s:14, w:800, c:D.MUT, a:"left"}); D.T(ctx, "?", (A.L + A.R) / 2, (A.T + A.B) / 2, {s:38, w:900, c:dk ? "#8a97aa" : "#b9c3d1"}); }
      else { D.T(ctx, mob ? "protéines" : "protéines terminées", 30, yl, {s:14, w:800, c:D.MUT, a:"left"}); var w1 = m.n > 1 ? D.T(ctx, pl(m.n, "ribosome") + " : " + D.fx(nb(xv, m.t1, m.n), 0), A.R + 6, yl, {s:14.5, w:800, c:CP, a:"right"}) + 14 : 0; if (m.n === 1 || !mob || true) D.T(ctx, "1 seul : " + nb(xv, m.t1, 1), A.R + 6 - w1, yl, {s:14.5, w:800, c:m.n > 1 ? D.MUT : CP, a:"right"});
        if (!on) D.line(ctx, marche(m.n, m.vie), dk ? "rgba(95,211,154,.28)" : "rgba(31,138,91,.24)", 2); if (m.n > 1) D.line(ctx, marche(1, xv), D.MUT, 2.2); D.line(ctx, marche(m.n, xv), CP, 3.2); var px = A.X(xv / m.vie), py = A.Y(nb(xv, m.t1, m.n)); if (!on) D.appel(ctx, px, py, 7, CP, T0); D.dot(ctx, px, py, CP, 6.5); }
      V.end();
      ro.set(0, ap(m.t1) + duree(m.t1)); ro.set(1, (Math.abs(600 / m.d - Math.round(600 / m.d)) > 1e-6 ? "≈ " : "") + D.nz(60 / m.d, 1) + " / min"); ro.set(2, on && t < 19.2 ? "?" : D.fx(m.tot, 0) + " en " + duree(m.vie)); ro.set(3, String(m.mx));
      nt(on && t < 19.2 ? "Chaque ribosome lit l'ARNm d'un bout à l'autre et fabrique une protéine entière (200 acides aminés, 5 par seconde)." : (N.value > m.mx ? "Un ribosome occupe ≈ 10 codons : seuls " + m.mx + " tiennent sur cet ARNm. " : "") + "Un ribosome met " + ap(m.t1) + duree(m.t1) + " (" + m.l + " ÷ " + m.v + "). " + (!m.tot ? "L'ARNm est détruit avant la fin de la première protéine." : (m.n > 1 ? "Avec " + m.n + " ribosomes, une protéine sort toutes les " + ap(m.d) + duree(m.d) + "." : "Seul, il en termine une toutes les " + ap(m.d) + duree(m.d) + ".") + " En " + duree(m.vie) + " : " + pl(m.tot, "protéine") + "."), !m.tot ? "warn" : ""); }
    k.draw(render); k.loop(function(){ var dt = Math.min(tick(), 0.4); T0 += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; } else if (!tient){ var m = M(); run += dt * m.t1 / 3.2; if (run > m.vie + m.t1 / 3.2 * 4) run = 0; } render(); }).play();
  }
});
})();
/* </v8 b4-c09-polysome> */
