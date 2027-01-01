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
/* Biologie 4e · chapitre 10 · Cycle cellulaire et mitose */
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
SFA.sim({
  id:"b4-c10-mitose", ch:"c10", tag:"Animation · défi",
  titre:"Mitose pas à pas : chromosomes, chromatides, ADN",
  resume:"Fais avancer le cycle d'une cellule à 6 chromosomes, glisse sur la frise des phases et relève chromosomes, chromatides et ADN.",
  but:"Anime le cycle ou glisse le curseur rouge sur la frise du bas (ou touche une phase). Relève les compteurs, puis relève les défis.",
  aRetenir:"L'ADN est répliqué pendant la phase S de l'interphase, pas pendant la mitose. Prophase : les chromosomes (à 2 chromatides) se condensent. Métaphase : alignés au centre. Anaphase : les chromatides sœurs se séparent et migrent vers les pôles. Télophase : deux noyaux se reforment, puis la cytocinèse sépare deux cellules filles à 2n chromosomes identiques à la cellule mère.",
  piege:"En anaphase, il y a momentanément 12 chromosomes (chaque chromatide devient un chromosome) dans la cellule, avant la division en deux cellules de 6. Une cellule fille a 2C d'ADN, comme la cellule en G1.",
  build:function(k, S){
    var P = S.draw.palette, c = k.canvas(0, {ratio:.98});
    var ph = k.slider("Avancement du cycle", 0, 6.99, 0.01, 0, "");
    var ro = k.readouts(["Phase", "Chromosomes (dans la cellule)", "Chromatides", "ADN par noyau (2C = quantité en G1)"]);
    var ntD = k.note("", "");
    var nt = k.note("", "");
    var lp = k.loop(function(dt){ var u = ph.value + dt * 0.55; if (u >= 6.99){ ph.set(6.99); lp.pause(); } else ph.set(u); k.redraw(); });
    k.button("▶ Animer le cycle", function(){ if (ph.value >= 6.95) ph.set(0); lp.play(); }, true);
    k.button("❚❚ Pause", function(){ lp.pause(); });
    var GOALS = [
      ["Trouve un moment où la cellule contient 12 chromosomes (et non 6).", function(u){ return u >= 5.05 && u < 6.6; }],
      ["Trouve un moment où il y a 12 chromatides mais seulement 6 chromosomes.", function(u){ return u >= 2 && u < 5; }],
      ["Arrête-toi quand la quantité d'ADN du noyau est en train de doubler.", function(u){ return u >= 1.1 && u < 1.95; }],
      ["Place les chromosomes alignés sur le plan équatorial.", function(u){ return u >= 4.15 && u < 5; }],
      ["Trouve l'instant où une cellule fille a 6 chromosomes et 2C d'ADN.", function(u){ return u >= 6.6; }]
    ], gi = 0;
    k.button("Défi suivant", function(){ gi = (gi + 1) % GOALS.length; });
    var NAMES = ["Interphase : G1", "Interphase : phase S", "Interphase : G2", "Prophase", "Métaphase", "Anaphase", "Télophase et cytocinèse"];
    var SHORT = ["G1", "S", "G2", "P", "M", "A", "T"];
    var TXT = [
      "La cellule croît et fonctionne. Chaque chromosome n'a qu'une chromatide (1 molécule d'ADN) ; la chromatine est étalée dans le noyau.",
      "L'ADN est répliqué (semi-conservatif) : chaque chromosome passe de 1 à 2 chromatides sœurs, jointes au centromère. Le nombre de chromosomes ne change pas.",
      "La réplication est finie, la cellule contrôle son ADN : 6 chromosomes à 2 chromatides = 12 chromatides, 4C.",
      "Les chromosomes se condensent et deviennent visibles ; l'enveloppe nucléaire se désagrège ; le fuseau se forme entre les deux centrosomes.",
      "Les chromosomes, accrochés aux fibres du fuseau par leur centromère, s'alignent dans le plan équatorial.",
      "Les chromatides sœurs se séparent et sont tirées vers les pôles ; chacune est désormais un chromosome : 12 chromosomes, 6 vers chaque pôle.",
      "Deux noyaux se reforment, les chromosomes se décondensent ; la cytocinèse sépare deux cellules filles à 6 chromosomes (2C), identiques à la mère."
    ];
    var LF = [1, 1, 0.82, 0.82, 0.64, 0.64], MAT = "#c0321d", PAT = "#1f4b9e";
    var BASE = [[-.28,-.22],[.22,-.3],[-.34,.12],[.3,.08],[-.05,.3],[.08,-.05]], ANG = [0.4, -0.7, 1.1, 0.2, -0.3, 0.9];
    function ease(x){ x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
    function lerp(a, b, t){ return a + (b - a) * t; }
    /* chromosome à une ou deux chromatides : (x,y) centre, ang, longueur, couleur, condensation, duplication (0→1) */
    function chromo(x, y, ang, L, col, cd, dup, seed){
      var ctx = c.ctx, ca = Math.cos(ang), sa = Math.sin(ang), n = 14, g = lerp(2.2, 3.4, cd), A = (1 - cd) * 4.5 + 0.4;
      ctx.save(); ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.strokeStyle = col;
      var nch = dup > 0.02 ? 2 : 1;
      for (var s = 0; s < nch; s++){
        var sg = nch === 1 ? 0 : (s ? 1 : -1), lenS = (s === 1 && dup < 1) ? dup : 1;
        ctx.lineWidth = lerp(1.7, 5.2, cd); ctx.globalAlpha = s ? 0.82 : 1; ctx.beginPath();
        for (var q = 0; q <= n; q++){
          var t = q / n * 2 - 1; if (Math.abs(t) > lenS + 0.001 && s === 1) break;
          var tt = s === 1 && dup < 1 ? -1 + (q / n) * 2 * lenS : t;
          var off = sg * g * (cd > 0.3 ? Math.abs(tt) * 0.9 + 0.1 : 0.5) + Math.sin(tt * 4.2 + seed) * A;
          var lx = tt * L / 2, px = x + lx * ca - off * sa, py = y + lx * sa + off * ca;
          q ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
        }
        ctx.stroke();
      }
      ctx.restore();
      if (cd > 0.5 && nch === 2){ ctx.save(); ctx.globalAlpha = (cd - 0.5) * 2; S.draw.dot(c, x, y, 3.2, "#13233a"); ctx.restore(); }
    }
    function vchrom(xc, yc, sg, L, col, cd, seed){      /* chromatide unique, centromère en tête vers le pôle sg */
      var ctx = c.ctx; ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = lerp(2, 5, cd); ctx.lineCap = "round"; ctx.lineJoin = "round";
      ctx.beginPath(); ctx.moveTo(xc - sg * L * 0.42, yc - L * 0.5 * (cd > 0.3 ? 1 : 0.7)); ctx.lineTo(xc, yc); ctx.lineTo(xc - sg * L * 0.42, yc + L * 0.5 * (cd > 0.3 ? 1 : 0.7)); ctx.stroke(); ctx.restore();
      S.draw.dot(c, xc, yc, 2.8, "#13233a");
    }
    var tl = {};   /* frise cliquable */
    k.draw(function(){
      c.clear(); var ctx = c.ctx, W = c.W, H = c.H, u = ph.value, p = Math.min(6, Math.floor(u)), f = u - p;
      var hc = H * 0.68, cx = W / 2, cy = hc * 0.5 + 6, R = Math.min(W * 0.33, hc * 0.37);
      /* fond : milieu de culture subtil */
      var bg = ctx.createRadialGradient(cx, cy, R * 0.3, cx, cy, Math.max(W, hc) * 0.7); bg.addColorStop(0, "#fbf7fb"); bg.addColorStop(1, "#f3eef6");
      ctx.fillStyle = bg; ctx.fillRect(0, 0, W, hc + 6);
      /* forme de la cellule */
      var rx = R, ry = R, pinch = 0;
      if (p === 5){ rx = R * (1 + 0.36 * ease(f)); ry = R * (1 - 0.1 * ease(f)); }
      if (p === 6){ rx = R * 1.36; ry = R * 0.9; pinch = ease(f * 1.15); }
      if (p === 4){ rx = R * 1; }
      ctx.save();
      ctx.beginPath();
      for (var q = 0; q <= 140; q++){
        var th = q / 140 * 6.2832, xx = Math.cos(th) * rx, yy = Math.sin(th) * ry * (1 - pinch * 0.93 * Math.exp(-Math.pow(xx / (rx * 0.3), 2)));
        q ? ctx.lineTo(cx + xx, cy + yy) : ctx.moveTo(cx + xx, cy + yy);
      }
      ctx.closePath(); var cg = ctx.createRadialGradient(cx - R * .3, cy - R * .3, R * .1, cx, cy, R * 1.5); cg.addColorStop(0, "#fff4f4"); cg.addColorStop(1, "#f9d9dc");
      ctx.fillStyle = cg; ctx.shadowColor = "rgba(15,27,45,.16)"; ctx.shadowBlur = 14; ctx.shadowOffsetY = 4; ctx.fill(); ctx.shadowColor = "transparent"; ctx.lineWidth = 3; ctx.strokeStyle = "#9f1239"; ctx.stroke(); ctx.restore();
      /* noyau */
      var nuA = p <= 2 ? 1 : p === 3 ? 1 - ease(f * 1.4) : 0;
      if (nuA > 0.02){ ctx.save(); ctx.globalAlpha = nuA; var ng = ctx.createRadialGradient(cx, cy, 2, cx, cy, R * 0.62); ng.addColorStop(0, "#e9f0ff"); ng.addColorStop(1, "#c9d9f7"); ctx.beginPath(); ctx.arc(cx, cy, R * 0.6, 0, 6.2832); ctx.fillStyle = ng; ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = P.acc; ctx.stroke(); ctx.restore(); }
      if (p === 6){ [-1, 1].forEach(function(sg){ var nx = cx + sg * rx * 0.5; ctx.save(); ctx.globalAlpha = ease(f * 1.4); ctx.beginPath(); ctx.arc(nx, cy, R * 0.4, 0, 6.2832); ctx.fillStyle = "#dbe6fb"; ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = P.acc; ctx.stroke(); ctx.restore(); }); }
      /* pôles / centrosomes */
      var polX = p <= 2 ? 0.22 : p === 3 ? lerp(0.22, 0.88, ease(f)) : 0.88, spA = p <= 2 ? (p === 2 ? f * 0.5 : 0) : 1;
      var pole = (p === 5 ? rx * 0.86 : p === 6 ? 0 : R * polX), showSp = p >= 3 && p <= 5;
      if (p <= 3 || showSp){
        [-1, 1].forEach(function(sg){ if (p === 6) return; var px = cx + sg * pole; ctx.save(); ctx.globalAlpha = p === 3 ? 0.4 + 0.6 * ease(f) : 1; S.draw.glow(c, px, cy, 14, P.amber, 0.45); S.draw.dot(c, px, cy, 4.8, P.amber); ctx.restore(); });
      }
      /* chromosomes */
      var plateSp = R * 0.31;
      for (var i = 0; i < 6; i++){
        var col = i % 2 ? PAT : MAT, L1 = LF[i] * R * 0.36, bx = cx + BASE[i][0] * R * 0.95, by = cy + BASE[i][1] * R * 0.95, py = cy + (i - 2.5) * plateSp;
        if (p <= 2){
          var dup = p === 0 ? 0 : p === 1 ? f : 1;
          chromo(bx, by, ANG[i], L1, col, 0, dup, i * 1.7);
        } else if (p === 3){
          var m = ease(f), x = lerp(bx, cx + BASE[i][0] * R * 0.7, m * 0.6), y = lerp(by, lerp(by, py, 0.5), m * 0.6);
          chromo(x, y, lerp(ANG[i], Math.PI / 2, m * 0.5), L1 * lerp(1, 0.82, m), col, m, 1, i * 1.7);
          if (f > 0.35){ S.draw.line(c, cx - pole, cy, x, y, "rgba(95,107,122," + (0.35 * ease((f - 0.35) * 1.5)) + ")", 1); S.draw.line(c, cx + pole, cy, x, y, "rgba(95,107,122," + (0.35 * ease((f - 0.35) * 1.5)) + ")", 1); }
        } else if (p === 4){
          var m2 = ease(f * 1.3), jit = Math.sin(i * 2.3 + u * 6) * (1 - m2) * 4;
          var x4 = lerp(cx + BASE[i][0] * R * 0.7, cx + jit + (i % 2 ? 1 : -1) * R * 0.05, m2), y4 = lerp(lerp(by, py, 0.5), py, m2);
          S.draw.line(c, cx - pole, cy, x4, y4, "rgba(95,107,122,.38)", 1); S.draw.line(c, cx + pole, cy, x4, y4, "rgba(95,107,122,.38)", 1);
          chromo(x4, y4, lerp(lerp(ANG[i], Math.PI / 2, 0.5), Math.PI / 2, m2), L1 * 0.82, col, 1, 1, i * 1.7);
        } else if (p === 5){
          var e5 = ease(f); [-1, 1].forEach(function(sg){
            var xc = cx + sg * lerp(2, rx * 0.66, e5), yy5 = py * 1 + (cy - py) * (e5 * 0.45) * 0 + (py - cy) * (1 - e5 * 0.3) - (py - cy);
            var ypos = cy + (py - cy) * lerp(1, 0.86, e5);
            S.draw.line(c, cx + sg * pole, cy, xc, ypos, "rgba(95,107,122,.4)", 1);
            if (f < 0.04) chromo(xc, ypos, Math.PI / 2, L1 * 0.82, col, 1, 1, i * 1.7); else vchrom(xc, ypos, sg, L1 * 0.82 * lerp(1, 0.9, e5), col, 1, i);
          });
        } else {
          var e6 = ease(f * 1.2); [-1, 1].forEach(function(sg){
            var xn = cx + sg * rx * 0.5, xp = cx + sg * rx * 0.66, ypos2 = cy + (py - cy) * lerp(0.86, 0.5, e6);
            chromo(lerp(xp, xn + BASE[i][0] * R * 0.55, e6), lerp(ypos2, cy + BASE[i][1] * R * 0.6, e6), lerp(Math.PI / 2, ANG[i], e6), L1 * lerp(0.82, 1.2, e6), col, 1 - e6, 0, i * 1.7);
          });
        }
      }
      /* plan équatorial */
      if (p === 4 && f > 0.4){ ctx.save(); ctx.globalAlpha = Math.min(0.7, (f - 0.4)); S.draw.line(c, cx, cy - R * 0.95, cx, cy + R * 0.95, P.amber, 1.5, [4, 4]); ctx.restore(); S.draw.label(c, "plan équatorial", cx, cy - R - 8, {color:P.amber, size:11}); }
      if (p === 1) S.draw.label(c, "réplication de l'ADN", cx, hc - 28, {color:P.red});
      if (p === 5 && f > 0.15) S.draw.label(c, "6 chromosomes vers chaque pôle", cx, hc - 28, {color:P.acc});
      if (p === 6 && f > 0.5) S.draw.label(c, "2 cellules filles : 6 chromosomes, 2C", cx, hc - 28, {color:P.green});
      S.draw.label(c, NAMES[p], 10, 16, {color:P.mat, align:"left", size:13});
      /* légende */
      S.draw.line(c, 12, hc - 10, 28, hc - 10, MAT, 3.5); S.draw.text(c, "maternel", 33, hc - 10, {size:11, color:"#5f6b7a", align:"left"}); S.draw.line(c, W - 78, hc - 10, W - 62, hc - 10, PAT, 3.5); S.draw.text(c, "paternel", W - 57, hc - 10, {size:11, color:"#5f6b7a", align:"left"});
      /* frise du cycle + courbe d'ADN */
      var fx0 = 34, fx1 = W - 14, fy0 = hc + 22, fy1 = H - 26, bw = (fx1 - fx0) / 7;
      tl = {x0:fx0, x1:fx1, y0:fy0 - 14, y1:H};
      var bands = ["#dbe7fb", "#fde9c4", "#cfe9de", "#e6dcfa", "#e6dcfa", "#e6dcfa", "#e6dcfa"];
      for (i = 0; i < 7; i++){
        ctx.fillStyle = bands[i]; ctx.globalAlpha = i === p ? 1 : 0.75; ctx.fillRect(fx0 + i * bw, fy0, bw - 1, fy1 - fy0); ctx.globalAlpha = 1;
        S.draw.text(c, SHORT[i], fx0 + (i + 0.5) * bw, fy1 + 11, {size:11, color:i === p ? P.ink : "#5f6b7a", weight:i === p ? 800 : 700});
      }
      S.draw.text(c, "interphase", fx0 + 1.5 * bw, fy0 - 7, {size:10, color:"#5f6b7a"}); S.draw.text(c, "mitose", fx0 + 5 * bw, fy0 - 7, {size:10, color:"#5f6b7a"});
      function Y(v){ return fy1 - (v / 5.4) * (fy1 - fy0); }
      S.draw.text(c, "4C", fx0 - 9, Y(4), {size:10, color:"#5f6b7a"}); S.draw.text(c, "2C", fx0 - 9, Y(2), {size:10, color:"#5f6b7a"});
      ctx.save(); ctx.strokeStyle = P.green; ctx.lineWidth = 2.6; ctx.lineJoin = "round"; ctx.beginPath();
      var pts = [[0, 2], [1, 2], [2, 4], [6, 4], [6.55, 4], [6.99, 2]];
      pts.forEach(function(q, j){ var xq = fx0 + q[0] * bw, yq = Y(q[1]); j ? ctx.lineTo(xq, yq) : ctx.moveTo(xq, yq); }); ctx.stroke(); ctx.restore();
      S.draw.text(c, "ADN par noyau", fx1 - 2, fy1 - 8, {size:10, color:P.green, align:"right"});
      var ux = fx0 + u * bw; S.draw.line(c, ux, fy0 - 3, ux, fy1 + 2, P.red, 2); S.draw.dot(c, ux, fy0 - 3, 5.5, P.red);
      /* compteurs */
      var chr = p < 5 ? 6 : 12, chm = p === 0 ? 6 : p === 1 ? 6 + Math.round(6 * f) : 12, dna = p === 0 ? "2C" : p === 1 ? S.fmt(2 + 2 * f, 1) + "C" : p < 6 ? "4C" : (f < 0.55 ? "4C" : "2C par cellule fille");
      if (p === 6 && f >= 0.55) chr = "6 + 6";
      ro.set(0, NAMES[p]); ro.set(1, chr); ro.set(2, chm === 12 && p >= 5 ? "12 (1 par chromosome)" : chm); ro.set(3, dna);
      var ok = GOALS[gi][1](u);
      ntD.set("<b>Défi " + (gi + 1) + "/" + GOALS.length + ".</b> " + GOALS[gi][0] + (ok ? " <b>Réussi !</b>" : ""), ok ? "ok" : "warn");
      nt.set("<b>" + NAMES[p] + ".</b> " + TXT[p], p === 5 ? "warn" : "");
    });
    c.pointer(function(type, e){
      if (!tl.x0 || e.y < tl.y0 || type === "move") return;
      if (type === "down" || type === "drag"){ lp.pause(); ph.set(Math.max(0, Math.min(6.99, (e.x - tl.x0) / (tl.x1 - tl.x0) * 7))); k.redraw(); }
    });
    c.cv.style.touchAction = "pan-y";
  }
});

/* <v8 b4-c10-adn> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « manuel » : une cellule au trait fait le tour de son cycle, la quantité d'ADN se trace dessous et la ligne 2C → 4C → 2C + 2C se complète ; second dessin : une lame de 100 cellules où l'on compte les mitoses pour retrouver leur durée */
var M = D.M, H = 620, H2 = 500, TF = 25.5;
SFA.sim({
  id:"b4-c10-adn", ch:"c10", tag:"Cycle animé · comptage",
  titre:"Le cycle et la quantité d'ADN : courbe et comptage des mitoses",
  resume:"Une cellule fait le tour de son cycle : son ADN double en phase S, puis la mitose le partage. Compte ensuite les mitoses sur une lame pour retrouver leur durée.",
  but:"Glisse le point sur la courbe pour suivre la cellule et sa quantité d'ADN. Règle la durée de chaque phase. Sur la lame, touche les cellules en mitose : ton comptage donne la durée de la mitose ; « Corriger » montre celles que tu as manquées.",
  aRetenir:"La quantité d'ADN par cellule passe de 2C à 4C pendant la phase S (réplication : chaque chromosome forme deux chromatides), reste à 4C en G2 et en mitose, puis retombe à 2C quand les chromatides se séparent dans les deux cellules filles. Dans une population non synchronisée, la proportion de cellules dans une phase est proportionnelle à sa durée : indice mitotique = durée de M ÷ durée du cycle.",
  piege:"Ce n'est pas la mitose qui double l'ADN : c'est la phase S. La mitose est la phase la plus courte, d'où peu de cellules en mitose sur une lame. Modèle simplifié : 2n = 4 chromosomes ; on suppose les cellules réparties uniformément dans le cycle.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), c2 = k.canvas(H2, {studio:true}), V2 = D.view(c2, H2), tick = D.clock(), T0 = 0, G = {}, tient = false, joue = true, tt = 3, L = {cel:[], mk:{}, ok:false, sd:1, P:[]};
    function chg(){ stop(); lame(); } var g1 = k.slider("Durée de G1", 4, 16, 1, 10, "h", chg), s = k.slider("Durée de S", 4, 12, 1, 8, "h", chg), g2 = k.slider("Durée de G2", 2, 8, 1, 4, "h", chg), m = k.slider("Durée de M (mitose)", 0.5, 3, 0.5, 2, "h", chg);
    var demo = D.demo(k, function(){ g1.set(10); s.set(8); g2.set(4); m.set(2); lame(); }); k.button("Animer / arrêter", function(){ if (demo.on){ stop(); joue = false; } else joue = !joue; }); k.button("Nouvelle lame", function(){ lame(); }); k.button("Corriger mon comptage", function(){ L.ok = true; });
    var ro = k.readouts(["Durée du cycle", "Phase · ADN par cellule", "Mitoses attendues", "Ton estimation de M"]), nt = D.note(k), nd = D.note(k);
    function d(){ return [g1.value, s.value, g2.value, m.value]; } function T(){ var z = d(); return z[0] + z[1] + z[2] + z[3]; } function stop(){ if (demo.on){ tt = Math.min(temps(demo.t), T() * 0.999); demo.stop(); joue = true; } }
    function phase(t){ var z = d(), a = 0, i; for (i = 0; i < 4; i++){ if (t < a + z[i] - 1e-9) return {i:i, u:D.clamp((t - a) / z[i], 0, 1)}; a += z[i]; } return {i:4, u:(t - a) / a}; }
    function adn(t){ var p = phase(t); return p.i === 1 ? 2 + 2 * p.u : p.i === 2 || p.i === 3 ? 4 : 2; }
    function lame(){ L.sd++; var r = B4.rng(L.sd * 97 + 13), z = T(), i; L.cel = []; L.mk = {}; L.ok = false; for (i = 0; i < 100; i++) L.cel.push({t:r() * z, a:r() * 6.28, x:r() - 0.5, y:r() - 0.5}); } do lame(); while (L.sd < 60 && L.cel.filter(function(e){ return phase(e.t).i === 3; }).length !== 8);
    function temps(t){ var K = [[0, 2], [3.2, 5], [6.2, 10], [10.6, 18], [12.9, 22], [14.6, 22.5], [16.2, 23], [17.8, 23.5], [19.6, 24], [20.2, 25.2], [40, 25.2]], i = 1; while (i < K.length - 1 && K[i][0] < t) i++; return D.lerp(K[i - 1][1], K[i][1], D.u(t, K[i - 1][0], K[i][0])); }
    var TI = [[0, ""], [3.2, "D'abord, la cellule grandit", ["phase G1 : chaque chromosome est un seul long filament", "phase G1 : la quantité d'ADN ne change pas"]], [6.2, [["Phase S", "OR"], [" : l'ADN se copie"]], "chaque filament fabrique son double"], [10.7, [["Il a doublé : "], ["de 2C à 4C", "BL"]], ["chaque chromosome a maintenant deux chromatides", "deux chromatides par chromosome"]], [13, [["Mitose", "VE"], [" : l'ADN se partage"]], "les chromatides se séparent, une dans chaque cellule"], [19.9, [["Avant la mitose, en "], ["phase S", "OR"]], ["la mitose ne double rien : elle partage", "la mitose, elle, partage"]]];
    c.pointer(function(type, e){ var q = V.pt(e), A = G.A, ok = A && q.y > A.T - 14 && q.y < A.B + 24; if (type === "move"){ c.cv.style.cursor = ok ? "ew-resize" : "default"; return; } if (type === "down" && ok){ stop(); tient = true; joue = false; } if (tient && (type === "down" || type === "drag")) tt = D.clamp(A.ix(q.x), 0, T() * G.x1); if (type === "up") tient = false; });
    c2.pointer(function(type, e){ var q = V2.pt(e), b = -1, bd = 1e9; L.P.forEach(function(p, i){ var z = Math.hypot(q.x - p[0], q.y - p[1]); if (z < bd){ bd = z; b = i; } }); var ok = b >= 0 && bd < 20; if (type === "move") c2.cv.style.cursor = ok ? "pointer" : "default"; else if (type === "down" && ok && !L.ok) L.mk[b] = !L.mk[b]; }); c.cv.style.touchAction = c2.cv.style.touchAction = "pan-y";
    /* ---- chromosome au trait : cond 0 = filament déroulé, 1 = condensé ; dup = part recopiée (0 à 1) ; ec = écart entre chromatides ; pli = chromatide tirée vers un pôle */
    function chromo(ctx, x, y, l, an, col, cond, dup, pli, w){ var n = 90, q, i; D.raw(ctx, function(){ ctx.save(); ctx.translate(x, y); ctx.rotate(an); ctx.lineCap = ctx.lineJoin = "round"; var ep = D.lerp(2.8, w || 8.5, cond), ll = D.lerp(l * 1.25, l, cond);
        for (q = 0; q < (dup > 0.01 ? 2 : 1); q++){ var fin = q ? dup : 1, P = []; for (i = 0; i <= n * fin; i++){ var v = i / n * 2 - 1, r = Math.abs(v), e = dup > 0.01 ? (q ? 1 : -1) * D.lerp(3.6, 1.2 + (ep * 0.5) * 0.5 + ep * 0.85 * Math.pow(r, 1.3), cond) : 0, on = (1 - cond) * l * (0.17 * Math.sin(v * 6.3 + l) + 0.045 * Math.sin(v * 14 + 1)); P.push([e + on + (pli || 0) * l * 0.42 * r * r, v * ll / 2]); }
          [[ep + 2.6, M.col(ctx, "FD")], [ep, col]].forEach(function(o){ ctx.strokeStyle = o[1]; ctx.lineWidth = o[0]; ctx.beginPath(); P.forEach(function(p, i){ ctx[i ? "lineTo" : "moveTo"](p[0], p[1]); }); ctx.stroke(); }); }
        if (cond > 0.5){ ctx.globalAlpha *= (cond - 0.5) * 2; ctx.beginPath(); ctx.arc(pli ? 0 : 0, 0, ep * 0.34, 0, 6.2832); ctx.fillStyle = M.col(ctx, "FD"); ctx.fill(); } ctx.restore(); }); }
    function contour(ctx, cx, cy, rx, ry, pc, col, w, fond, al){ function ch(x){ for (var i = 0; i <= 90; i++){ var a = i / 90 * 6.2832, px = Math.cos(a) * rx, py = Math.sin(a) * ry * (1 - pc * 0.97 * Math.exp(-Math.pow(px / (rx * 0.34), 2))); x[i ? "lineTo" : "moveTo"](cx + px, cy + py); } x.closePath(); } if (fond) M.zone(ctx, ch, fond, al); D.raw(ctx, function(){ ctx.beginPath(); ch(ctx); ctx.strokeStyle = M.col(ctx, col); ctx.lineWidth = w; ctx.stroke(); }); }
    function cellule(ctx, cx, cy, R, t, W){ var p = phase(t), u = p.u, CH = [[1, -0.33, -0.04, 0.35, 0], [1, 0.34, 0.02, -0.3, 1], [0.64, 0.02, -0.38, 1.35, 0], [0.64, 0.00, 0.37, -1.25, 1]], b1 = M.col(ctx, "BL"), b2 = D.mix(b1.slice(0, 7), M.col(ctx, "FD"), 0.42), cols = [b1, b2], l0 = R * 0.62;
      function noyau(x, a, r){ ctx.save(); ctx.globalAlpha *= a; contour(ctx, x, cy, r || R * 0.68, r ? r * 0.96 : R * 0.66, 0, "EN", 1.5, "BL", 0.07); ctx.restore(); }
      if (p.i < 3){ var gr = p.i === 0 ? 0.90 + 0.06 * u : p.i === 1 ? 0.96 + 0.03 * u : 1; contour(ctx, cx, cy, R * 1.32 * gr, R * gr, 0, "EN", 2, "GR", 0.06); noyau(cx, 1); CH.forEach(function(h, j){ var dp = p.i === 0 ? 0 : p.i === 2 ? 1 : D.clamp((u - j * 0.06) / (0.82), 0, 1); chromo(ctx, cx + h[1] * R, cy + h[2] * R, l0 * h[0], h[3], cols[h[4]], 0, dp); }); return; }
      if (p.i === 4){ [-1, 1].forEach(function(sg){ var x = cx + sg * R * 0.95; contour(ctx, x, cy, R * 0.86, R * 0.76, 0, "EN", 2, "GR", 0.06); ctx.save(); contour(ctx, x, cy, R * 0.52, R * 0.50, 0, "EN", 1.5, "BL", 0.07); ctx.restore(); CH.forEach(function(h){ chromo(ctx, x + h[1] * R * 0.78, cy + h[2] * R * 0.8, l0 * 0.72 * h[0], h[3], cols[h[4]], 0, 0); }); }); return; }
      var pro = D.ease(u / 0.24), met = D.ease((u - 0.22) / 0.2), ana = D.ease((u - 0.5) / 0.26), tel = D.ease((u - 0.76) / 0.24), rx = R * (1.32 + 0.48 * ana + 0.01 * tel), pol = D.lerp(R * 0.9, rx - R * 0.16, ana); contour(ctx, cx, cy, rx, R * (1 - 0.14 * ana - 0.10 * tel), tel, "EN", 2, "GR", 0.06); if (pro < 1) noyau(cx, 1 - pro);
      if (met > 0 && tel < 1){ ctx.save(); ctx.globalAlpha *= met * (1 - tel); [-1, 1].forEach(function(sg){ CH.forEach(function(h, j){ var y = cy + (j - 1.5) * R * 0.44 * (1 - 0.16 * ana); M.line(ctx, [[cx + sg * pol, cy], [cx + sg * ana * R * 0.92, y]], "GR", 1); }); M.pt(ctx, cx + sg * pol, cy, "GR", 3.5); }); ctx.restore(); }
      if (tel > 0) [-1, 1].forEach(function(sg){ noyau(cx + sg * R * 0.95, tel, R * 0.50); });
      CH.forEach(function(h, j){ var ym = cy + (j - 1.5) * R * 0.44, lc = R * 0.42 * h[0], ll = D.lerp(l0 * h[0], lc * 1.0, pro); if (ana <= 0) chromo(ctx, D.lerp(cx + h[1] * R, cx, met), D.lerp(cy + h[2] * R, ym, met), ll, h[3] * (1 - met), cols[h[4]], pro, 1, 0, R * 0.10);
        else [-1, 1].forEach(function(sg){ var xa = cx + sg * (2 + ana * R * 0.92), ya = cy + (ym - cy) * (1 - 0.16 * ana); chromo(ctx, D.lerp(xa, cx + sg * R * 0.95 + h[1] * R * 0.78, tel), D.lerp(ya, cy + h[2] * R * 0.8, tel), D.lerp(lc, l0 * 0.72 * h[0], tel), h[3] * tel, cols[h[4]], 1 - tel, 0, -sg * ana * (1 - tel), R * 0.10); }); }); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, z = on ? temps(t) : tt, dd = d(), TT = T(), x1 = G.x1 = on ? 1.06 : 1.06, p = phase(z), q = adn(z), q0 = on && t < 3.2, h = D.titre(t, TI), i, fin = on && t >= 19.9, NP = ["G1", "S", "G2", "M"], CP = ["GR", "OR", "GR", "VE"], a = 0;
      M.page(ctx, W, H); if (q0){ var aq = D.u(t, 0, 0.3); ctx.save(); ctx.globalAlpha *= aq; M.T(ctx, "Quand l'ADN d'une cellule", 20, 32, {s:mob ? 25 : 29, st:"b"}); M.T(ctx, "double-t-il ?", 20, mob ? 62 : 65, {s:mob ? 25 : 29, st:"b"}); ctx.restore(); }
      else if (on) M.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3)); else { var qs = D.nz(q, 1) + "C", mi = p.u < 0.24 ? "les chromosomes se condensent" : p.u < 0.5 ? "les chromosomes s'alignent au milieu" : p.u < 0.76 ? "les chromatides se séparent" : "deux noyaux se reforment"; M.head(ctx, W, p.i === 4 ? [["Deux cellules filles : "], ["2C", "BL"], [" chacune"]] : [[p.i === 3 ? "Mitose" : "Phase " + NP[p.i], CP[p.i] === "GR" ? "EN" : CP[p.i]], [p.i === 1 ? " : ADN ≈ " : " : ADN = "], [qs, "BL"]], p.i === 4 ? "autant d'ADN que la cellule de départ" : p.i === 0 ? "la cellule grandit ; une chromatide par chromosome" : p.i === 1 ? ["l'ADN se copie : " + D.fx(p.u * 100, 0) + " % de la réplication est fait", "ADN copié à " + D.fx(p.u * 100, 0) + " %"] : p.i === 2 ? ["ADN doublé : deux chromatides par chromosome", "deux chromatides par chromosome"] : mi); }
      /* ---- 2C → 4C → 2C + 2C : se complète ---- */
      var es = mob ? 26 : 32, ye = 112, w2 = M.w(ctx, "2C", es), wp = M.w(ctx, "2C + 2C", es), lf = mob ? 50 : 66, tw = w2 * 2 + wp + 2 * lf + 40, x = (W - tw) / 2, v1 = !q0 && (p.i >= 2), v2 = !q0 && p.i === 4; function ec(s, x, v, w){ if (v) M.T(ctx, s, x, ye, {s:es, c:"BL"}); else M.T(ctx, "?", x + w / 2, ye, {s:es, c:"CL", a:"center"}); }
      ec("2C", x, true, w2); x += w2 + 10; M.fl(ctx, x, ye + 2, x + lf, ye + 2, "OR", 1.8, 9); M.T(ctx, "S", x + lf / 2 - 3, ye - 13, {s:18, c:"OR", a:"center"}); x += lf + 10; ec("4C", x, v1, w2); x += w2 + 10; M.fl(ctx, x, ye + 2, x + lf, ye + 2, "VE", 1.8, 9); M.T(ctx, "M", x + lf / 2 - 3, ye - 13, {s:18, c:"VE", a:"center"}); x += lf + 10; ec("2C + 2C", x, v2, wp);
      cellule(ctx, W / 2, 224, mob ? 80 : 86, Math.min(z, TT * 1.05), W);
      /* ---- courbe ---- */
      var xt = [], ps = TT > 26 ? 6 : 4; for (i = 0; i * ps <= TT * x1 + 0.01; i++) xt.push([i * ps, i ? String(i * ps) : null]); var A = G.A = {L:mob ? 48 : 54, R:W - 34, T:352, B:528}, X = function(v){ return A.L + v / (TT * x1) * (A.R - A.L); }, yb = A.B, Y = function(v){ return yb - v / 4.9 * (A.B - A.T); };
      dd.forEach(function(e, i){ var xa = X(a), xb = X(a + e), act = p.i === i; if (i === 1 || i === 3) M.zone(ctx, function(x){ x.rect(xa, A.T, xb - xa, yb - A.T); }, CP[i], act ? 0.20 : 0.10); if (i) M.line(ctx, [[xa, A.T], [xa, yb]], "CL", 1); M.T(ctx, NP[i], (xa + xb) / 2, yb - 15, {s:act ? 20 : 17, st:act ? "b" : "", c:CP[i] === "GR" ? (act ? "EN" : "GR") : CP[i], a:"center"}); a += e; }); M.line(ctx, [[X(TT), A.T], [X(TT), yb]], "CL", 1);
      M.axes(ctx, {L:A.L, R:A.R, T:A.T, B:yb, x0:0, x1:TT * x1, y0:0, y1:4.9, xt:xt, yt:[[2, "2C"], [4, "4C"]], s:15}); A.ix = function(px){ return (px - A.L) / (A.R - A.L) * TT * x1; };
      M.T(ctx, mob ? "ADN par cellule" : "quantité d'ADN par cellule", A.L + 10, A.T - 10, {s:16, c:"BL", st:"i"}); M.T(ctx, "temps (h)", A.R + 12, yb + 36, {s:16, a:"right", st:"i", c:"GR"});
      function courbe(tx, c, w, dash){ var P = [[X(0), Y(2)], [X(dd[0]), Y(2)], [X(dd[0] + dd[1]), Y(4)], [X(TT), Y(4)], [X(TT), Y(2)], [X(TT * x1), Y(2)]], K = [P[0]], tb = [0, dd[0], dd[0] + dd[1], TT, TT, TT * x1], i; for (i = 1; i < 6; i++){ if (tb[i] <= tx + 1e-9) K.push(P[i]); else { var u = (tx - tb[i - 1]) / (tb[i] - tb[i - 1]); if (u > 0) K.push([D.lerp(P[i - 1][0], P[i][0], u), D.lerp(P[i - 1][1], P[i][1], u)]); break; } } M.line(ctx, K, c, w, dash); }
      if (!on) courbe(TT * x1, M.pale(ctx, "BL", 0.6), 1.8); courbe(z, "BL", 3.2); if (on || tient || true){ var yz = Y(q); if (on) M.pt(ctx, X(z), yz, "BL", 6); else M.poi(ctx, X(z), yz, "BL", 8, tient ? null : T0); if (!q0 && !fin) M.line(ctx, [[X(z), yz + 9], [X(z), yb - 29]], "BL", 1, [3, 4]); }
      M.leg(ctx, W, 598, mob ? [["S : copie", "OR"], ["M : mitose", "VE"], ["G1, G2 : croissance", "GR"]] : [["S : copie de l'ADN", "OR"], ["M : mitose", "VE"], ["G1, G2 : croissance", "GR"]], mob ? 15 : 16); V.end();
      /* ---- lame de 100 cellules ---- */
      var x2 = c2.ctx, W2 = V2.begin(), nM = 0, mk = 0, jus = 0; M.page(x2, W2, H2); L.cel.forEach(function(e, i){ var is = phase(e.t).i === 3; if (is) nM++; if (L.mk[i]){ mk++; if (is) jus++; } }); M.T(x2, L.ok ? nM + (nM > 1 ? " cellules en mitose sur 100" : " cellule en mitose sur 100") : "Touche les cellules en mitose", 20, 26, {s:mob ? 21 : 23, st:"b"});
      M.eq(x2, [["*t*_{M}", "VE"], " = ", {f:[[[mk ? String(mk) : "*n*", "RO"]], "100"]}, " × ", [D.nz(TT, 1) + " h", "EN"]].concat(mk ? [" = ", [D.nz(mk / 100 * TT, 2) + " h", "VE"]] : []), W2 / 2, 72, {s:mob ? 25 : 29, mx:W2 - 30}); M.line(x2, [[20, 106], [W2 - 20, 106]], "CL", 1);
      var pw = (W2 - 20) / 10, ph = 37.6, r = Math.min(pw, ph) * 0.43; L.P = []; L.cel.forEach(function(e, i){ var px = 10 + (i % 10 + 0.5 + e.x * 0.14) * pw, py = 116 + (Math.floor(i / 10) + 0.5 + e.y * 0.14) * ph, pp = phase(e.t), is = pp.i === 3; L.P.push([px, py]); mini(x2, px, py, r, pp, e); var col = L.mk[i] ? (L.ok ? (is ? "VE" : "RO") : "RO") : L.ok && is ? "OR" : null; if (col) M.cercle(x2, px, py, r * 1.22, col, 2.4); });
      V2.end(); var att = dd[3] / TT * 100;
      ro.set(0, D.nz(TT, 1) + " h"); ro.set(1, q0 ? "?" : p.i === 4 ? "2 cellules · 2C" : NP[p.i] + " · " + D.nz(q, 1) + "C"); ro.set(2, "≈ " + D.nz(att, 1) + " sur 100"); ro.set(3, mk ? D.nz(mk / 100 * TT, 2) + " h (réglé : " + D.nz(dd[3], 1) + " h)" : "—");
      nt(q0 ? "Suis la cellule et sa quantité d'ADN pendant un cycle complet." : p.i === 0 ? "G1 : la cellule grandit ; chaque chromosome n'a qu'une chromatide (2C)." : p.i === 1 ? "Phase S : l'ADN se réplique, chaque chromosome forme deux chromatides : de 2C à 4C." : p.i === 2 ? "G2 : chromosomes à deux chromatides (4C), la cellule se prépare à la mitose." : p.i === 3 ? "Mitose : les chromosomes se condensent, s'alignent, puis les chromatides sœurs se séparent ; l'ADN n'est pas copié, il est partagé." : "Chaque cellule fille repart avec 2C, comme la cellule de départ.");
      nd(!L.ok ? "Lame : plus une phase est longue, plus on y trouve de cellules. La mitose dure " + D.nz(dd[3], 1) + " h sur " + D.nz(TT, 1) + " h : on attend ≈ " + D.fx(att, 0) + " mitoses sur 100 cellules." : "Correction : " + jus + " mitose" + (jus > 1 ? "s" : "") + " trouvée" + (jus > 1 ? "s" : "") + " sur " + nM + (mk > jus ? ", " + (mk - jus) + " cellule" + (mk - jus > 1 ? "s" : "") + " en interphase comptée" + (mk - jus > 1 ? "s" : "") + " en trop (rouge)" : "") + (nM > jus ? " ; les oubliées sont en orange" : "") + ". Avec " + nM + " mitoses : durée ≈ " + D.nz(nM / 100 * TT, 2) + " h (le hasard de l'échantillon fait varier ce nombre).", ""); }
    /* cellule de la lame, petite, au trait */
    function mini(x, px, py, r, pp, e){ var u = pp.u, i; x.save(); x.translate(px, py); x.rotate(e.a * 0.5); if (pp.i < 3){ M.cercle(x, 0, 0, r, "GR", 1.1); var rn = r * (pp.i === 0 ? 0.46 : pp.i === 1 ? 0.52 : 0.58); M.zone(x, function(z){ z.arc(0, 0, rn, 0, 6.2832); }, "BL", 0.28); M.cercle(x, 0, 0, rn, "BL", 1); }
      else { var el = u > 0.5 ? 1.18 : 1; contour(x, 0, 0, r * el, r * 0.94, u > 0.76 ? D.ease((u - 0.76) / 0.24) * 0.8 : 0, "GR", 1.1); if (u < 0.24) for (i = 0; i < 5; i++) M.line(x, [[-r * 0.45 + i * r * 0.2, -r * 0.3 + (i % 2) * r * 0.1], [-r * 0.28 + i * r * 0.16, r * 0.26]], "BL", 2.2); else if (u < 0.5) for (i = 0; i < 4; i++) M.line(x, [[-r * 0.16, (i - 1.5) * r * 0.34], [r * 0.16, (i - 1.5) * r * 0.34]], "BL", 3); else if (u < 0.8) [-1, 1].forEach(function(sg){ var dx = sg * r * (0.2 + 1.3 * (u - 0.5)); for (i = 0; i < 4; i++) M.line(x, [[dx, (i - 1.5) * r * 0.28], [dx - sg * r * 0.18, (i - 1.5) * r * 0.36]], "BL", 2.4); }); else [-1, 1].forEach(function(sg){ M.zone(x, function(z){ z.ellipse(sg * r * 0.66, 0, r * 0.2, r * 0.4, 0, 0, 6.2832); }, "BL", 0.95); }); } x.restore(); }
    k.draw(render); k.loop(function(){ var dt = Math.min(tick(), 0.4); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; } else if (joue && !tient){ var p = phase(tt); tt += dt * (p.i === 3 ? m.value / 5 : T() / 12); if (tt > T() * G.x1) tt = 0; } render(); }).play();
  }
});
})();
/* </v8 b4-c10-adn> */

/* <v8 b4-c10-cancer> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : un morceau de tissu en coupe (cellules, membrane basale, tissu de soutien, vaisseau) qu'on tourne au doigt ; quelques cellules altérées s'y multiplient et forment une masse, la courbe les compte */
/* hasard rejouable (même graine, même tissu) */
function alea(s){ var a = s >>> 0; return function(){ a = (a + 0x6D2B79F5) >>> 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
var Q = D.Q, H = 620, BS = "#2f6fb5", RT = "#c8372d", TF = 27;
SFA.sim({
  id:"b4-c10-cancer", ch:"c10", tag:"Tissu vivant · modèle",
  titre:"Perdre le contrôle du cycle : naissance d'une tumeur",
  resume:"Un tissu en équilibre accueille quelques cellules altérées : regarde-les former une masse (ou disparaître) selon les divisions et la mort cellulaire.",
  but:"Glisse pour tourner le tissu. Choisis un scénario, ou règle la durée du cycle, la part de cellules qui se divisent et la mort cellulaire. Touche une cellule saine pour la remplacer par une cellule altérée : le hasard joue, recommence.",
  aRetenir:"Dans un tissu normal, divisions et mort cellulaire (apoptose) s'équilibrent. Un oncogène activé pousse davantage de cellules à se diviser ; un gène suppresseur de tumeur muté (comme p53) supprime les freins : les cellules anormales ne s'arrêtent plus ni ne meurent. Quand les divisions dépassent la mort, la population croît exponentiellement, d'abord sans symptôme.",
  piege:"Une cellule cancéreuse ne se divise pas forcément plus vite : souvent c'est la proportion de cellules qui continuent à se diviser, ou qui échappent à la mort, qui change. Modèle simplifié : croissance exponentielle sans limite ni évolution. Une tumeur demande des années pour devenir détectable.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), orb = Q.orbite(c), mem = {}, T0 = 0, SP = {}, G = {}, bas = null, tourne = true;
    var NC = 12, NR = 9, PA = 0.25, HM = 6, sol = [], nb = [], gh = [], hi = [], tm = 0, rnd = alea(1), nais = 0, morts = 0, graine = 5, sg = -1;
    function stop(){ if (demo.on){ var s0 = sg === 1; demo.stop(); if (s0) semer(3); sg = -1; } }
    var T = k.slider("Durée du cycle", 12, 96, 6, 48, "h", stop), g = k.slider("Cellules qui se divisent", 0, 100, 1, 10, "%", stop), d = k.slider("Mort cellulaire (apoptose)", 0, 30, 0.5, 3.5, "% par jour", stop);
    var demo = D.demo(k, function(){ orb.remet(); sg = -1; });
    /* premier essai d'un scénario : un tirage proche de la moyenne de 249 tissus ; ensuite, le hasard */
    function sc(a, b, e, s1){ var vu = 0; return function(){ stop(); T.set(a); g.set(b); d.set(e); graine += 7; remise(vu++ ? graine : s1, 3); G.re = 0; tourne = true; }; }
    k.button("Tissu normal", sc(48, 10, 3.5, 196)); k.button("Oncogène activé", sc(48, 30, 3.5, 130)); k.button("Suppresseur de tumeur muté", sc(48, 10, 1, 101)); k.button("Les deux altérations", sc(48, 30, 1, 187)); k.button("Pause / reprendre", function(){ stop(); tourne = !tourne; });
    var ro = k.readouts(["Croissance nette des cellules altérées", "Doublement tous les", "Temps pour 10⁹ cellules", "Cellules altérées dans le tissu"]), nt = D.note(k);
    (function(){ for (var q = 0; q < NC * NR; q++){ var r = Math.floor(q / NC), cc = q % NC, a = []; [[-1, 0], [1, 0], [r % 2 ? 0 : -1, -1], [r % 2 ? 1 : 0, -1], [r % 2 ? 0 : -1, 1], [r % 2 ? 1 : 0, 1]].forEach(function(o){ var x = cc + o[0], y = r + o[1]; if (x >= 0 && x < NC && y >= 0 && y < NR) a.push(y * NC + x); }); nb[q] = a; } })();
    /* sol[i] = pile de cellules de la colonne i : {t: 0 saine | 1 altérée, b: jour de naissance} ; les cellules altérées seules peuvent s'empiler */
    function remise(s, n){ rnd = alea(s); sol = []; gh = []; hi = []; tm = 0; nais = morts = 0; for (var i = 0; i < NC * NR; i++) sol.push(rnd() < 0.96 ? [{t:0, b:-9}] : []); semer(n); hi.push([0].concat(compte())); }
    /* hauteur permise : moins au fond, pour que la masse reste sous le titre */
    function haut(i){ return Math.min(HM, 2 + Math.floor(12 * (i % NC + 0.87 * Math.floor(i / NC)) / (NC + 0.87 * NR))); }
    function semer(n){ var m = 4 * NC + 6; [m, m + 1, m - 1].slice(0, n).forEach(function(i){ sol[i] = [{t:1, b:tm - 9}]; }); }
    function compte(){ var a = 0, n = 0; sol.forEach(function(p){ p.forEach(function(q){ if (q.t) a++; else n++; }); }); return [a, n]; }
    function taux(){ return {b:g.value / 100 * Math.LN2 * 24 / T.value, d:d.value / 100}; }
    function pas(dt){ var R = taux(), dn = 0.0347, L = [], i, k2; for (i = 0; i < sol.length; i++) for (k2 = 0; k2 < sol[i].length; k2++) L.push([i, sol[i][k2]]);
      L.forEach(function(e){ var i = e[0], q = e[1], P = sol[i], z = P.indexOf(q); if (z < 0) return; if (rnd() < (q.t ? R.d : dn) * dt){ gh.push({i:i, z:z, t:q.t, a:1}); P.splice(z, 1); if (!q.t) morts++; return; }
        if (q.t && rnd() < R.b * dt){ var lib = nb[i].filter(function(j){ return !sol[j].length; }), sai = nb[i].filter(function(j){ return sol[j].length && !sol[j][0].t; }), ht = nb[i].concat([i]).filter(function(j){ return sol[j].length && sol[j][0].t && sol[j].length < haut(j) && sol[j].length <= P.length; }), j; if (lib.length) sol[lib[Math.floor(rnd() * lib.length)]].push({t:1, b:tm}); else if (sai.length && (rnd() < 0.5 || !ht.length)){ j = sai[Math.floor(rnd() * sai.length)]; gh.push({i:j, z:0, t:0, a:1}); sol[j] = [{t:1, b:tm}]; } else if (ht.length){ ht.sort(function(a, b){ return sol[a].length - sol[b].length; }); sol[ht[Math.floor(rnd() * Math.min(2, ht.length))]].push({t:1, b:tm}); } } });
      /* une place vide est comblée par la division d'une voisine saine : l'équilibre du tissu normal */
      for (i = 0; i < sol.length; i++) if (!sol[i].length && nb[i].some(function(j){ return sol[j].length && !sol[j][0].t; }) && rnd() < 0.75 * dt){ sol[i].push({t:0, b:tm}); nais++; }
      tm += dt; if (tm - hi[hi.length - 1][0] >= 0.99) hi.push([tm].concat(compte())); }
    function avance(j){ var n = 0; while (tm + 0.25 <= j + 1e-9 && n++ < 400) pas(0.25); }
    /* démo : trois tissus successifs ; le tirage 187 a été choisi parmi 399 parce qu'il suit de près la croissance calculée (moyenne des 399 tissus : 7,5 ; 19 ; 47 ; 118 cellules aux jours 10, 20, 30, 40) */
    function drive(t){ var s = t < 3.3 ? 0 : t < 8.2 ? 1 : 2; if (s !== sg){ sg = s; T.set(48); g.set(s === 1 ? 10 : 30); d.set(s === 1 ? 3.5 : 1); remise(s === 1 ? 23 : 187, s === 1 ? 0 : 3); } avance(s === 0 ? 30 + t : s === 1 ? (t - 3.3) * 1.7 : 40 * D.u(t, 11.2, 17.8)); }
    var TI = [[0, ""], [3.3, [["Tissu sain : "], ["l'équilibre", BS]], ["autant de cellules naissent que meurent, chaque jour", "autant de naissances que de morts"]], [8.2, [["Trois cellules "], ["perdent leurs freins", RT]], ["elles se divisent sans s'arrêter et ne meurent presque plus", "elles se divisent sans s'arrêter"]], [11.2, "On laisse passer 40 jours", "trois cellules altérées au départ"], [17.8, "", ["elles doublent en 7 jours environ", "elles doublent en ≈ 7 jours"]], [20.9, [["Non : elles ne "], ["s'arrêtent plus", RT]], ["leur cycle dure 48 h, comme celui des cellules saines", "même cycle que les saines : 48 h"]]];
    c.pointer(function(type, e){ var p = V.pt(e), h = p.y < 420 && p.y > 84; if (type === "down") bas = {x:p.x, y:p.y, m:0, h:h}; else if (type === "drag" && bas) bas.m = Math.max(bas.m, Math.hypot(p.x - bas.x, p.y - bas.y)); if (type === "up" && bas && bas.m < 5 && bas.h && G.P){ var b = -1, bd = 1e9; G.P.forEach(function(q, i){ var z = Math.hypot(p.x - q[0], p.y - q[1]); if (z < bd && sol[i].length && !sol[i][0].t){ bd = z; b = i; } }); if (b >= 0 && bd < G.r * 1.3){ stop(); sol[b] = [{t:1, b:tm}]; tourne = true; } }
      if (orb.geste(type, p, p.y > 440)) return; if (type === "move") c.cv.style.cursor = h ? "grab" : "default"; });
    /* ---- dessin ---- */
    function sprite(ctx, t, R, dk){ var e = ctx.getTransform().a, px = Math.max(4, Math.round(R * e)), K = t + "/" + px + dk; if (SP[K]) return SP[K]; if (Object.keys(SP).length > 12) SP = {}; var cv = document.createElement("canvas"), s = Math.ceil(px * 2.6), x = cv.getContext("2d"), cb = t ? (dk ? "#c9483c" : "#e2574a") : dk ? "#5f8fce" : "#86b0e6", no = t ? "#7c1a14" : dk ? "#234a82" : "#2c5a9c", i, a, r; cv.width = cv.height = s; x.translate(s / 2, s / 2); x.scale(px, px);
      function forme(f){ x.beginPath(); for (i = 0; i <= 48; i++){ a = i / 48 * 6.2832; r = f * (1 + (t ? 0.07 * Math.sin(5 * a + 1) + 0.03 * Math.sin(9 * a) : 0.045 * Math.cos(6 * a))); x[i ? "lineTo" : "moveTo"](r * Math.cos(a), r * 0.90 * Math.sin(a)); } x.closePath(); }
      forme(1); x.fillStyle = D.rad(x, -0.3, -0.42, 0.05, 1.35, [[0, D.shade(cb, 0.55)], [0.5, cb], [1, D.shade(cb, -0.38)]]); x.fill(); x.strokeStyle = D.shade(cb, -0.42); x.lineWidth = 0.05; x.stroke(); var rn = t ? 0.52 : 0.38; x.fillStyle = D.rad(x, -0.12, -0.16, 0.02, rn * 1.25, [[0, D.shade(no, 0.35)], [1, no]]); x.beginPath(); x.ellipse(0.02, 0.0, rn, rn * 0.86, t ? 0.5 : 0, 0, 6.2832); x.fill(); x.fillStyle = "rgba(255,255,255,.55)"; x.beginPath(); x.ellipse(-0.42, -0.50, 0.24, 0.11, -0.6, 0, 6.2832); x.fill(); return (SP[K] = {cv:cv, k:s / e / R}); }
    function pose(ctx, t, x, y, R, f, al, dk){ var q = sprite(ctx, t, R, dk), w = q.k * R * f; ctx.save(); if (al != null) ctx.globalAlpha *= al; ctx.drawImage(q.cv, x - w / 2, y - w / 2, w, w); ctx.restore(); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, h = D.titre(t, TI), q0 = on && t < 3.3, n = compte(), R = taux(), rn = R.b - R.d, i, j; function nu(a, b){ return dk ? b : a; }
      Q.fond(ctx, c.W, c.H); var dbl = Math.LN2 / rn, tt = rn > 0.0005 ? 9 * Math.LN10 / rn : Infinity, bp = D.fx(R.b * 100, 1), dp = D.fx(R.d * 100, 1);
      if (q0){ var aq = D.u(t, 0, 0.3); Q.head(ctx, W, "Cancer : des cellules", null, aq); ctx.save(); ctx.translate(0, mob ? 30 : 34); Q.head(ctx, W, "qui se divisent plus vite ?", null, aq); ctx.restore(); } else if (on) Q.head(ctx, W, h[1] || [["De 3 à "], [n[0] + " cellules", RT], [" en 40 jours"]], h[2], D.u(t, h[0], h[0] + 0.3));
      else Q.head(ctx, W, !n[0] ? [["Les cellules altérées ont disparu", BS]] : rn > 0.0005 ? [["Elles doublent en "], ["≈ " + D.fx(dbl, 0) + " jour" + (dbl >= 1.5 ? "s" : ""), RT]] : rn >= -0.0005 ? [["Équilibre : "], ["pas de tumeur", BS]] : [["Trop de morts : "], ["elles s'éteignent", BS]], ["cellules altérées : " + bp + " % de divisions, " + dp + " % de morts par jour", "divisions " + bp + " %, morts " + dp + " % par jour"]);
      var A1 = PA * (NC + 0.5) / 2 + 0.05, B1 = PA * 0.87 * NR / 2 + 0.07, Z = 0.50, ov = {a:orb.a - 0.10, e:orb.e}, SS = Math.min((W - 12) / ((2 * A1 + 2 * B1) * 0.87), 96), Y = Q.cadre(SS, W / 2 - (A1 - B1) * 0.12 * SS, mob ? 262 : 268, dk, ov, [[-A1, -B1, -0.15], [A1, -B1, -0.15], [A1, B1, -0.2], [-A1, B1, -0.2], [0, 0, 1.9], [-A1, -B1, Z + 0.3]], W, 92, 416), I = Y.I;
      Q.scene(ctx, function(){
        Q.calque(mem, ctx, W, H, "t", function(z){ Y.socle(z, -A1, A1, -B1, B1, {sol:"beton", ep:0.12}); function face(o, u, l){ Y.plan(z, o, u, [0, 0, 1], function(x){ var i, j; x.fillStyle = nu("#f3cdbd", "#7d5a50"); x.fillRect(0, 0, l, Z - 0.05); x.fillStyle = nu("#f7dccf", "#8a675b"); x.fillRect(0, 0, l, 0.06); x.strokeStyle = nu("rgba(190,110,90,.45)", "rgba(40,16,12,.45)"); x.lineWidth = 0.009; for (i = 0; i < 5; i++){ x.beginPath(); for (j = 0; j <= 50; j++) x[j ? "lineTo" : "moveTo"](l * j / 50, 0.07 + i * 0.085 + 0.016 * Math.sin(j * 0.55 * l + i * 1.7)); x.stroke(); } x.fillStyle = nu("#b5584b", "#5d2b26"); x.fillRect(0, Z - 0.055, l, 0.055); }); }
          face([-A1, B1, 0], [1, 0, 0], 2 * A1); face([A1, -B1, 0], [0, 1, 0], 2 * B1); Y.poly(z, [[A1, -B1, 0], [A1, B1, 0], [A1, B1, Z], [A1, -B1, Z]], "rgba(70,20,30,.20)"); Y.poly(z, [[-A1, -B1, Z], [A1, -B1, Z], [A1, B1, Z], [-A1, B1, Z]], nu("#eab2a4", "#6b443d"));
          /* vaisseau sanguin dans la coupe */
          Y.plan(z, [-A1, B1, 0], [1, 0, 0], [0, 0, 1], function(x){ [[0.17, nu("#a8332b", "#7a241e")], [0.13, nu("#e0594d", "#b8443a")]].forEach(function(o){ x.strokeStyle = o[1]; x.lineWidth = o[0]; x.beginPath(); x.moveTo(0, 0.20); x.bezierCurveTo(A1 * 0.6, 0.28, A1 * 1.2, 0.14, 2 * A1, 0.22); x.stroke(); }); }); Y.plan(z, [A1, -B1, 0], [0, 1, 0], [0, 0, 1], function(x){ x.fillStyle = nu("#a8332b", "#7a241e"); x.beginPath(); x.arc(0.62 * B1, 0.22, 0.095, 0, 6.2832); x.fill(); x.fillStyle = nu("#d9483d", "#a83a31"); x.beginPath(); x.arc(0.62 * B1, 0.22, 0.07, 0, 6.2832); x.fill(); }); });
        for (i = 0; i < 9; i++){ var u = (i / 9 + T0 * 0.05) % 1, v = 1 - u, cz = v * v * v * 0.20 + 3 * v * v * u * 0.28 + 3 * v * u * u * 0.14 + u * u * u * 0.22, ca = 3 * v * v * u * 0.6 * A1 + 3 * v * u * u * 1.2 * A1 + u * u * u * 2 * A1, pv = I(-A1 + ca, B1, cz); ctx.globalAlpha = Math.min(1, u * 12, v * 12); ctx.fillStyle = "#8c1d16"; ctx.beginPath(); ctx.ellipse(pv[0], pv[1], SS * 0.045, SS * 0.030, 0.3, 0, 6.2832); ctx.fill(); ctx.globalAlpha = 1; }
        /* cellules */
        var rc = G.r = PA * 0.60 * Y.rx, E = [], pos = []; G.P = []; function lieu(i){ var r = Math.floor(i / NC), cc = i % NC; return [-A1 + 0.05 + PA * (cc + 0.5 + (r % 2 ? 0.5 : 0)), -B1 + 0.07 + PA * 0.87 * (r + 0.5)]; }
        for (i = 0; i < sol.length; i++){ var l = lieu(i), p0 = I(l[0], l[1], Z + 0.10); pos.push(l); G.P.push(p0); (function(i, l){ E.push([l[0], l[1], function(){ var dk2 = dk; if (!sol[i].length) Y.disque(ctx, l[0], l[1], Z + 0.002, PA * 0.34, nu("#b06a5b", "#3c201b"), 0.35); else Y.disque(ctx, l[0] + 0.03, l[1] + 0.03, Z + 0.002, PA * 0.50, "#5a1d16", 0.20); gh.forEach(function(q){ if (q.i === i && !q.t){ var p = I(l[0], l[1], Z + 0.10); pose(ctx, 0, p[0], p[1], rc, 0.35 + 0.6 * q.a, q.a * 0.75, dk2); } });
            sol[i].forEach(function(q, z){ var y = D.clamp((tm - q.b) / 1.4, 0, 1), f = (q.t ? 1.06 : 1) * (0.45 + 0.55 * D.ease(y)), jit = z ? 0.06 * Math.sin(i * 3.1 + z * 2.3) : 0, p = I(l[0] + jit, l[1] + (z ? 0.05 * Math.cos(i * 1.7 + z) : 0), Z + 0.10 + z * 0.165); pose(ctx, q.t, p[0], p[1] + Math.sin(T0 * 1.4 + i * 1.3) * 0.5, rc, f, Math.min(1, 0.5 + y), dk2); }); }]); })(i, l); }
        Y.trie(ctx, E); if (on && t >= 8.2 && t < 11.8){ var m = lieu(4 * NC + 6), pm = I(m[0], m[1], Z + 0.1); ctx.globalAlpha = 1 - D.u(t, 11.2, 11.8); D.appel(ctx, pm[0], pm[1], rc * 2.9, RT, T0); ctx.strokeStyle = RT; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.ellipse(pm[0], pm[1], rc * 3.1, rc * 2.3, 0, 0, 6.2832); ctx.stroke(); ctx.globalAlpha = 1; } });
      var jr = "jour " + D.fx(Math.floor(tm + 1e-6), 0); if (!q0) Q.tag(ctx, W - 52, 100, [[jr, "#10305c", 14.5]], null, null, W);
      var ly = 426, sz = mob ? 14 : 14.5, EE = [["cellule saine", BS], ["cellule altérée", RT]].concat(mob ? [] : [["vaisseau sanguin", "#8c1d16"]]), tw = EE.reduce(function(a, e){ return a + D.tw(ctx, e[0], sz, 800) + 36; }, -20), xx = (W - tw) / 2; EE.forEach(function(e){ var cc = dk ? D.nt(ctx, e[1]) : e[1]; Q.scene(ctx, function(){ D.disc(ctx, xx + 5, ly, 5, cc); D.T(ctx, e[0], xx + 15, ly + 0.5, {s:sz, w:800, c:dk ? D.shade(cc, 0.25) : e[1], a:"left"}); }); xx += D.tw(ctx, e[0], sz, 800) + 36; });
      if (!SFA.studio && !on) orb.conseil(ctx, 92, 99, T0);
      /* ---- carte : effectifs au cours du temps ---- */
      var y0 = 444; Q.carte(ctx, 14, y0, W - 28, H - y0 - 12); var xm = Math.max(50, Math.ceil(tm / 50 - 1e-9) * 50), mx = 120; hi.forEach(function(z){ mx = Math.max(mx, z[1], z[2]); }); if (on) mx = Math.max(mx, 150); var ps = D.nice(mx / 3.0), ny = Math.ceil(mx / ps), xt = [], yt = [], px = xm <= 50 ? 10 : D.nice(xm / 5); for (i = 0; i <= xm / px + 1e-9; i++) xt.push([i * px, i ? D.fx(i * px, 0) : null]); for (i = 0; i <= ny; i++) yt.push([i * ps, D.fx(i * ps, 0)]);
      var A = D.plot(ctx, {L:mob ? 56 : 62, R:W - 34, T:y0 + 42, B:H - 46, x0:0, x1:xm, y0:0, y1:ny * ps, xt:xt, yt:yt}), yl = y0 + 20; D.T(ctx, "temps (jours)", A.R, A.B + 24, {s:13, w:700, c:D.MUT, a:"right"}); D.T(ctx, mob ? "cellules" : "nombre de cellules", 30, yl, {s:14, w:800, c:D.MUT, a:"left"});
      if (q0) D.T(ctx, "?", (A.L + A.R) / 2, (A.T + A.B) / 2, {s:38, w:900, c:dk ? "#8a97aa" : "#b9c3d1"}); else { var wa = D.T(ctx, "altérées : " + n[0], A.R + 6, yl, {s:14.5, w:800, c:RT, a:"right"}); D.T(ctx, "saines : " + n[1], A.R - 8 - wa, yl, {s:14.5, w:800, c:BS, a:"right"}); [[2, BS, n[1]], [1, RT, n[0]]].forEach(function(s){ var K = hi.map(function(z){ return [A.X(z[0]), A.Y(z[s[0]])]; }); K.push([A.X(tm), A.Y(s[2])]); D.line(ctx, K, s[1], 3); D.disc(ctx, A.X(tm), A.Y(s[2]), 4.5, s[1]); }); }
      V.end(); ro.set(0, q0 ? "?" : (Math.abs(rn) < 0.0005 ? "≈ 0" : (rn > 0 ? "+" : "−") + D.fx(Math.abs(rn) * 100, 1)) + " % / jour"); ro.set(1, q0 ? "?" : rn > 0.0005 ? "≈ " + D.fx(dbl, dbl < 10 ? 1 : 0) + " jour" + (dbl >= 1.5 ? "s" : "") : "jamais"); ro.set(2, q0 ? "?" : isFinite(tt) ? D.fx(tt / 365, 1) + " an" + (tt / 365 >= 1.95 ? "s" : "") + " (" + D.fx(tt, 0) + " j)" : "jamais"); ro.set(3, q0 ? "?" : String(n[0]));
      nt(q0 ? "Un tissu, et une masse de cellules altérées qui grossit." : on && sg === 1 ? "Tissu sain : environ 3,5 % des cellules meurent chaque jour, et chaque place vide est comblée par la division d'une voisine. Le nombre de cellules ne change pas." : rn > 0.0005 ? "Divisions (" + bp + " % par jour) > morts (" + dp + " % par jour) : la population altérée double tous les " + D.fx(dbl, dbl < 10 ? 1 : 0) + " jours environ et prend la place des cellules saines. Sans limite, une seule cellule en donnerait 10⁹ en ≈ " + D.fx(tt, 0) + " jours." + (on ? " Le hasard joue : ce tissu-ci a été choisi proche de la moyenne." : "") : rn >= -0.0005 ? "Divisions ≈ morts : les cellules altérées ne gagnent pas de terrain (le hasard peut les faire disparaître ou dériver)." : "Les morts dépassent les divisions : les cellules altérées s'éteignent.", !on && rn > 0.0005 ? "warn" : ""); }
    remise(5, 3); k.draw(render); drive(0);
    k.loop(function(){ var dt = Math.min(tick(), 0.4); T0 += dt; orb.pas(dt); gh.forEach(function(q){ q.a -= dt * 2.4; }); gh = gh.filter(function(q){ return q.a > 0; }); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else if (tourne){ var n = compte(); G.re = (G.re || 0) + dt * 4; if (n[0] >= 460) tourne = false; else { avance(tm + G.re); G.re = G.re % 0.25; } } render(); }).play();
  }
});
})();
/* </v8 b4-c10-cancer> */

SFA.sim({
  id:"b4-c10-chimio", ch:"c10", tag:"Médecine · défi",
  titre:"Chimiothérapie : cibler les cellules qui se divisent",
  resume:"Un médicament antimitotique frappe les cellules en division : tumeur, mais aussi moelle osseuse, intestin, cheveux. Trouve le bon réglage.",
  but:"Le patient reçoit ses cures par perfusion (le calendrier défile en accéléré). Dans chaque loupe, les cellules qui se divisent (chromosomes visibles) sont touchées par le médicament (points violets) ; celles qui ne se divisent pas, comme les neurones, sont peu touchées. Les cheveux tombent quand les follicules pileux sont atteints, puis repoussent. Règle la dose, l'intervalle et le nombre de cures ; glisse sur le calendrier pour lire l'état des tissus à un jour donné. Défi : tumeur sous 5 % de sa taille de départ sans que la moelle osseuse descende sous 40 %.",
  aRetenir:"Un médicament antimitotique atteint surtout les cellules qui se divisent : cellules cancéreuses, mais aussi cellules saines à renouvellement rapide (moelle osseuse, muqueuse intestinale, follicules pileux), d'où fatigue et infections (moins de globules blancs), nausées, perte de cheveux. Les cellules qui ne se divisent pas (neurones) sont peu touchées. On espace les cures pour laisser les tissus sains se régénérer entre deux cures.",
  piege:"Modèle illustratif en échelles relatives : les valeurs numériques ne sont pas celles d'un traitement réel. Aucune conclusion médicale à en tirer. Les effets indésirables sont temporaires : moelle, intestin et cheveux se renouvellent après le traitement.",
  build:function(k, S){
    var D = window.B6S, F = window.B3F, mob = window.innerWidth < 760;
    var c = k.canvas(0, {ratio: mob ? Math.min(1.7, 612 / Math.max(300, window.innerWidth - 56)) : 1.22});
    var day = 0, auto = true, hold = 0, T = 0, scrub = false, gx = null, res = null;
    function restart(){ res = null; day = 0; auto = true; hold = 0; }
    var dose = k.slider("Dose du médicament", 10, 100, 5, 70, "%", restart);
    var dt = k.slider("Intervalle entre deux cures", 7, 28, 7, 21, "jours", restart);
    var n = k.slider("Nombre de cures", 1, 8, 1, 4, "", restart);
    k.button("▶ Rejouer", function(){ restart(); });
    var ro = k.readouts(["Tumeur à la fin", "Moelle osseuse (minimum)", "Intestin (minimum)", "Follicules pileux (minimum)"]);
    var ntD = k.note("", ""); var nt = k.note("", "");
    var TIS = [
      {n:"Tumeur", s:"tumeur", g:0.8, col:"#b8352a", tumor:true},
      {n:"Moelle osseuse", s:"moelle osseuse", g:0.5, h:0.15, col:"#7b4bc4"},
      {n:"Intestin", s:"intestin", g:0.4, h:0.12, col:"#c98a12"},
      {n:"Follicules pileux", s:"cheveux", g:0.5, h:0.06, col:"#2b8a83"},
      {n:"Neurones", s:"neurones", g:0, h:0.1, col:"#5f6b7a"}
    ];
    function TMf(){ return Math.max(140, Math.ceil(((n.value - 1) * dt.value + 70) / 10) * 10); }
    /* modèle (pas de 0,25 jour) : à chaque cure a ← a·(1 − g·E), E = dose/(dose + 10) ; tumeur : ×e^(0,03 t) ; tissus sains : da/dt = h·(1 − a) */
    function sim(ti, TM){
      var E = dose.value / (dose.value + 10), a = 1, pts = [], tm = 1, next = 0, cnt = 0, h = 0.25;
      for (var t = 0; t <= TM + 1e-9; t += h){
        if (cnt < n.value && t >= next - 1e-9){ a *= 1 - ti.g * E; cnt++; next += dt.value; }
        if (ti.tumor) a *= Math.exp(0.03 * h); else a += ti.h * (1 - a) * h;
        pts.push(a); tm = Math.min(tm, a);
      }
      return {pts:pts, min:tm, end:a};
    }
    function at(r, t){ return r.pts[Math.max(0, Math.min(r.pts.length - 1, Math.round(t / 0.25)))]; }
    function hash(i){ var x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
    function sinceCure(t){ var best = 1e9; for (var q = 0; q < n.value; q++){ var d0 = q * dt.value; if (t >= d0) best = Math.min(best, t - d0); } return best; }
    c.cv.style.touchAction = "pan-y";
    c.pointer(function(t, p){
      if (!gx) return; var inG = p.x > gx.L - 8 && p.x < gx.R + 8 && p.y > gx.T - 10 && p.y < gx.B + 16;
      if (t === "move"){ c.cv.style.cursor = inG ? "ew-resize" : "default"; return; }
      if (t === "down" && inG){ scrub = true; auto = false; }
      if ((t === "down" || t === "drag") && scrub){ day = Math.max(0, Math.min(gx.TM, (p.x - gx.L) / (gx.R - gx.L) * gx.TM)); k.redraw(); }
      if (t === "up") scrub = false;
    });
    function room(ctx, W, H, fy){
      var g = ctx.createLinearGradient(0, 0, 0, fy); g.addColorStop(0, "#eef3f4"); g.addColorStop(1, "#dbe5e7"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, fy);
      ctx.fillStyle = "rgba(120,170,170,.18)"; ctx.fillRect(0, fy * 0.62, W, 5);
      var gf = ctx.createLinearGradient(0, fy, 0, H); gf.addColorStop(0, "#c3cdd0"); gf.addColorStop(1, "#dfe5e7"); ctx.fillStyle = gf; ctx.fillRect(0, fy, W, H - fy);
      ctx.fillStyle = "rgba(255,255,255,.7)"; ctx.fillRect(0, fy - 5, W, 5);
    }
    function chair(ctx, hip, h, fy){
      var col = "#5e7f8f";
      D.shadow(ctx, hip[0] + 0.1 * h, fy + 2, 0.42 * h, 0.04 * h, 0.35);
      F.seg(ctx, [hip[0] - 0.05 * h, hip[1] + 0.06 * h], [hip[0] - 0.28 * h, hip[1] - 0.42 * h], 0.11 * h, 0.1 * h, col, false);
      F.seg(ctx, [hip[0] - 0.1 * h, hip[1] + 0.07 * h], [hip[0] + 0.3 * h, hip[1] + 0.05 * h], 0.1 * h, 0.09 * h, col, false);
      F.seg(ctx, [hip[0] + 0.32 * h, hip[1] + 0.08 * h], [hip[0] + 0.5 * h, hip[1] + 0.2 * h], 0.07 * h, 0.06 * h, col, false);
      ctx.fillStyle = "#3d4a52"; ctx.fillRect(hip[0] - 0.02 * h, hip[1] + 0.1 * h, 0.04 * h, fy - hip[1] - 0.1 * h); ctx.fillRect(hip[0] - 0.12 * h, fy - 0.02 * h, 0.3 * h, 0.02 * h);
    }
    function pole(ctx, x, top, fy, h, active, bag){
      D.shadow(ctx, x, fy + 2, 0.12 * h, 0.02 * h, 0.3);
      F.seg(ctx, [x, fy], [x, top], 0.022 * h, 0.022 * h, "#aab3bc", false);
      F.seg(ctx, [x - 0.1 * h, fy], [x + 0.1 * h, fy], 0.02 * h, 0.02 * h, "#7f8992", false);
      F.seg(ctx, [x, top + 0.01 * h], [x + 0.07 * h, top + 0.01 * h], 0.012 * h, 0.012 * h, "#aab3bc", false);
      var bx = x + 0.07 * h, by = top + 0.03 * h, bw = 0.09 * h, bh = 0.15 * h;
      var lv = by + bh * (1 - 0.85 * bag);
      ctx.save(); D.rr(ctx, bx - bw / 2, by, bw, bh, 6); ctx.clip(); ctx.fillStyle = "rgba(150,110,210,.75)"; ctx.fillRect(bx - bw / 2, lv, bw, by + bh - lv); ctx.restore();
      var gb = ctx.createLinearGradient(bx - bw / 2, 0, bx + bw / 2, 0); gb.addColorStop(0, "rgba(255,255,255,.65)"); gb.addColorStop(0.3, "rgba(255,255,255,.12)"); gb.addColorStop(1, "rgba(255,255,255,.4)");
      D.rr(ctx, bx - bw / 2, by, bw, bh, 6); ctx.fillStyle = gb; ctx.fill(); ctx.strokeStyle = "rgba(110,120,135,.8)"; ctx.lineWidth = 1.2; ctx.stroke();
      ctx.fillStyle = "rgba(220,230,240,.9)"; D.rr(ctx, bx - 0.012 * h, by + bh, 0.024 * h, 0.05 * h, 3); ctx.fill(); ctx.strokeStyle = "rgba(110,120,135,.7)"; ctx.stroke();
      if (active){ var u = (T * 2.2) % 1; D.ball(ctx, bx, by + bh + 0.01 * h + u * 0.035 * h, 2.2, "#8a5ad0"); }
      return [bx, by + bh + 0.05 * h];
    }
    function loupe(ctx, x, y, r, ti, lev, drug, idx){
      D.shadow(ctx, x + 3, y + r + 5, r * 0.8, r * 0.12, 0.25);
      ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.clip();
      var bgc = ["#f3d6d2", "#f4dede", "#f6e4cc", "#f1e2d4", "#e9edf3"][idx], g = ctx.createRadialGradient(x, y, r * 0.2, x, y, r); g.addColorStop(0, D.sh(bgc, 0.4)); g.addColorStop(1, D.sh(bgc, -0.12)); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
      var cr = r * (idx === 0 ? 0.16 : 0.15), nMax = idx === 4 ? 3 : idx === 0 ? 22 : 18, shown = Math.round(nMax * Math.min(1.25, lev)), j;
      if (idx === 4){
        for (j = 0; j < 3; j++){ var nx = x + (j - 1) * r * 0.55, ny = y + (j % 2 ? 0.25 : -0.2) * r; ctx.strokeStyle = "#8a96a8"; ctx.lineWidth = 1.6;
          for (var d = 0; d < 6; d++){ var an = d * 1.05 + j; ctx.beginPath(); ctx.moveTo(nx, ny); ctx.quadraticCurveTo(nx + Math.cos(an) * r * 0.25, ny + Math.sin(an) * r * 0.3, nx + Math.cos(an + 0.3) * r * 0.5, ny + Math.sin(an + 0.3) * r * 0.5); ctx.stroke(); }
          D.ball(ctx, nx, ny, r * 0.12, "#9aa8bc"); }
      } else if (idx === 3){
        /* follicule pileux : bulbe et tige du cheveu */
        var hw = r * 0.16 * Math.max(0.15, lev); ctx.fillStyle = "#6b4a2e"; ctx.fillRect(x - hw / 2, y - r, hw, r * 1.1);
        for (j = 0; j < shown; j++){ var a2 = (j / nMax) * 6.2832, rr2 = r * (0.22 + 0.12 * (j % 3)); var px = x + Math.cos(a2) * rr2, py = y + r * 0.35 + Math.sin(a2) * rr2 * 0.6; cellDraw(ctx, px, py, cr * 0.8, ti, j, drug); }
      } else {
        for (j = 0; j < shown; j++){ var hx = hash(j + idx * 50), hy = hash(j + idx * 50 + 21), cols = idx === 2 ? 1 : 0;
          var px2, py2; if (idx === 2){ var u = j / nMax; px2 = x - r * 0.75 + u * r * 1.5; py2 = y + Math.sin(u * 6.2832 * 1.5) * r * 0.4; } else { var ang = hx * 6.2832, rad = Math.sqrt(hy) * r * 0.82; px2 = x + Math.cos(ang) * rad; py2 = y + Math.sin(ang) * rad; }
          cellDraw(ctx, px2, py2, cr, ti, j + idx * 50, drug); }
      }
      /* médicament */
      if (drug > 0){ var nd = Math.round(6 * drug); for (j = 0; j < nd; j++){ var u2 = (T * 0.5 + hash(j + 7)) % 1; D.ball(ctx, x - r + hash(j + 3) * 2 * r, y - r + u2 * 2 * r, 2.2, "#8a6cc0", 0.75); } }
      ctx.restore();
      ctx.strokeStyle = "#5d6670"; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.stroke();
    }
    function cellDraw(ctx, x, y, r, ti, j, drug){
      var cyc = hash(j + 911) < ti.g, mit = cyc && ((T * 0.35 + hash(j + 31)) % 1) < 0.35, hit = cyc && drug > 0.15 && hash(j + 501) < 0.7;
      var base = ti.tumor ? "#c97a86" : "#e7b6a8";
      if (hit){ ctx.save(); ctx.globalAlpha = 0.5; D.ball(ctx, x, y, r * 0.8, "#9a9aa4"); ctx.restore(); return; }
      D.ball(ctx, x, y, r, base);
      if (mit){ ctx.strokeStyle = "#5a2a6a"; ctx.lineWidth = Math.max(1, r * 0.18); for (var q = -1; q <= 1; q += 2){ ctx.beginPath(); ctx.moveTo(x + q * r * 0.35, y - r * 0.4); ctx.lineTo(x + q * r * 0.35, y + r * 0.4); ctx.stroke(); } }
      else { ctx.fillStyle = ti.tumor ? "#5a2440" : "#6a3a4a"; ctx.beginPath(); ctx.arc(x, y, r * (ti.tumor ? 0.5 : 0.38), 0, 6.2832); ctx.fill(); }
    }
    var hairs = [];
    function verdict(){ var e = res[0].end, mn = res[0].min, mo = res[1].min, nc = n.value;
      if (e < 0.05 && mo >= 0.4) return ["Objectif atteint : tumeur sous 5 %, moelle préservée", "#1d6a4f"];
      if (e < 0.05) return ["Tumeur très réduite, mais la moelle est trop atteinte", "#a3281a"];
      if (e > mn * 1.5) return [nc + (nc > 1 ? " cures ne suffisent pas" : " cure ne suffit pas") + " : la tumeur repousse", "#a3281a"];
      return [nc + (nc > 1 ? " cures" : " cure") + " : la tumeur régresse mais reste au-dessus de 5 %", "#9a5208"]; }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, TM = TMf(), i;
      if (!res) res = TIS.map(function(ti){ return sim(ti, TM); });
      day = Math.min(day, TM);
      var lev = TIS.map(function(ti, j){ return at(res[j], day); }), sc = sinceCure(day), drug = sc < 3 ? Math.max(0, 1 - sc / 3) : 0;
      c.clear();
      var gH = mob ? 222 : 248, gy = H - gH - 8, banH = mob ? 64 : 62;
      var lpH = mob ? 104 : 0, sceneB = gy - 10 - lpH, sceneW = mob ? W : W * 0.6;
      room(ctx, W, H, sceneB);
      /* ---------- gros plan du patient : fauteuil, perfusion derrière ---------- */
      var ph = mob ? Math.min(310, (sceneB - banH - 10) * 1.42) : Math.min(430, (sceneB - banH - 10) * 1.3), hip = [mob ? W * 0.44 : sceneW * 0.52, banH + 10 + 0.44 * ph];
      ctx.save(); ctx.beginPath(); ctx.rect(0, banH, sceneW, sceneB - banH); ctx.clip();
      var J = F.pose({x: hip[0], y: hip[1], h: ph, torso: -0.5, head: 0.25, legN: [1.25, 0.95], legF: [1.2, 0.9], armN: [0.55, 1.0], armF: [0.4, 1.05], footN: 0, footF: 0});
      var poleX = Math.max(30, hip[0] - 0.42 * ph), drip = pole(ctx, poleX, banH + 14, sceneB + 40, ph, drug > 0.2, drug > 0 ? 0.4 + 0.6 * (1 - drug) : 0.1);
      chair(ctx, hip, ph, sceneB + 200);
      var hairK = Math.max(0, Math.min(1, (lev[3] - 0.55) / 0.35)), prev = at(res[3], Math.max(0, day - 1.5)), losing = lev[3] < prev - 0.002;
      F.draw(ctx, J, {shirt: "#8fb3c2", pants: "#4f6470", hair: "#5a3a26", hairK: hairK, skin: "#e6b896", shoe: "#5b6470"});
      /* mèches tombées sur les épaules et mèches qui tombent */
      var lost = Math.round((1 - hairK) * 14), sh0 = J.sho;
      for (i = 0; i < lost; i++){ var hx = sh0[0] - 0.05 * ph + hash(i + 40) * 0.13 * ph, hy = sh0[1] + 0.02 * ph + hash(i + 80) * 0.06 * ph, ha = hash(i + 120) * 3;
        ctx.strokeStyle = "rgba(90,58,38,.85)"; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(hx, hy); ctx.quadraticCurveTo(hx + Math.cos(ha) * 6, hy + Math.sin(ha) * 4 - 3, hx + Math.cos(ha + 0.6) * 11, hy + Math.sin(ha + 0.6) * 6); ctx.stroke(); }
      if (losing && hairK < 1 && hairK > 0 && Math.random() < 0.25) hairs.push({x: J.head[0] + (Math.random() - 0.5) * J.L.hr * 1.4, y: J.head[1] - J.L.hr * 0.5, t: 0});
      hairs.forEach(function(hh){ var yy = hh.y + hh.t * 0.18 * ph, xx = hh.x + Math.sin(hh.t * 5) * 4; ctx.strokeStyle = "rgba(90,58,38," + (0.9 * (1 - hh.t)) + ")"; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(xx, yy); ctx.quadraticCurveTo(xx + 5, yy + 3, xx + 9, yy - 1); ctx.stroke(); });
      var b1 = [drip[0], drip[1] + 0.1 * ph], b2 = [J.wN[0] - 0.05 * ph, J.wN[1] - 0.22 * ph], p3 = [J.wN[0] - 0.01 * ph, J.wN[1]];
      ctx.strokeStyle = "rgba(160,170,185,.9)"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(drip[0], drip[1]); ctx.bezierCurveTo(b1[0], b1[1], b2[0], b2[1], p3[0], p3[1]); ctx.stroke();
      if (drug > 0.2){ for (i = 0; i < 3; i++){ var u = (T * 0.7 + i / 3) % 1, m = 1 - u; D.ball(ctx, m * m * m * drip[0] + 3 * m * m * u * b1[0] + 3 * m * u * u * b2[0] + u * u * u * p3[0], m * m * m * drip[1] + 3 * m * m * u * b1[1] + 3 * m * u * u * b2[1] + u * u * u * p3[1], 2.4, "#8a6cc0"); } }
      ctx.fillStyle = "#f4f6f8"; ctx.fillRect(J.wN[0] - 0.03 * ph, J.wN[1] - 0.012 * ph, 0.05 * ph, 0.024 * ph);
      ctx.restore();
      if (!mob){ ctx.fillStyle = "rgba(255,255,255,.35)"; ctx.fillRect(sceneW, banH, 1, sceneB - banH); }
      /* ---------- cinq loupes ---------- */
      var Lp = [], r0;
      if (mob){ var cwl = (W - 12) / 5; r0 = Math.min(27, cwl / 2 - 6); for (i = 0; i < 5; i++) Lp.push([6 + cwl * (i + 0.5), sceneB + 10 + 18 + r0]); }
      else { var gx0 = sceneW + 6, gw2 = W - gx0 - 6, top0 = banH + 8, rowH = (sceneB - top0) / 3; r0 = Math.min(gw2 / 4 - 8, rowH / 2 - 22);
        [[0.25, 0], [0.75, 0], [0.25, 1], [0.75, 1], [0.5, 2]].forEach(function(q){ Lp.push([gx0 + gw2 * q[0], top0 + rowH * (q[1] + 0.5) + 4]); }); }
      TIS.forEach(function(ti, j){ var L = Lp[j], v = lev[j];
        loupe(ctx, L[0], L[1], r0, ti, v, ti.g > 0 ? drug : 0, j);
        var nm = j === 1 ? "moelle" : ti.s, ty = L[1] - r0 - 11, tw = D.tw(ctx, nm, 12, 800);
        if (!mob){ ctx.fillStyle = ti.col; ctx.beginPath(); ctx.arc(L[0] - tw / 2 - 7, ty, 3.5, 0, 6.2832); ctx.fill(); }
        D.T(ctx, nm, L[0] + (mob ? 0 : 3), ty, {s: 12, w: 800, c: "#2b3644", halo: "rgba(255,255,255,.8)"});
        D.T(ctx, S.fmt(v * 100, 0) + " %", L[0], L[1] + r0 + 11, {s: 13, w: 800, c: j === 1 && v < 0.4 ? "#a3281a" : "#13233a", halo: "rgba(255,255,255,.85)"}); });
      /* ---------- bandeau du haut : jour et verdict ---------- */
      D.card(ctx, 8, 8, W - 16, banH - 6, {r: 12, fill: "rgba(255,255,255,.95)", stroke: false});
      D.T(ctx, "jour " + S.fmt(day, 0) + " · " + (drug > 0.2 ? "cure en cours" : "entre deux cures") + " · tumeur : " + S.fmt(lev[0] * 100, 0) + " %", 20, 22, {s: 12, w: 800, c: "#5f6b7a", a: "left"});
      var vd = verdict(), vs = mob ? 16 : 19; while (vs > 13 && D.tw(ctx, vd[0], vs, 800) > W - 40) vs -= 0.5;
      D.T(ctx, vd[0], 20, mob ? 45 : 44, {s: vs, w: 800, c: vd[1], a: "left"});
      /* ---------- calendrier et courbes (échelle linéaire) ---------- */
      var L0 = 46, Rr = W - 16, Tt = gy + (mob ? 44 : 44), Bb = gy + gH - 22; gx = {L: L0, R: Rr, T: Tt, B: Bb, TM: TM};
      D.card(ctx, 8, gy, W - 16, gH, {r: 10, fill: "rgba(255,255,255,.96)", stroke: false});
      var tmax = 1; res[0].pts.forEach(function(v){ tmax = Math.max(tmax, v); }); var ymax = Math.min(1.5, Math.ceil(tmax * 1.05 * 4) / 4);
      function X(t){ return L0 + t / TM * (Rr - L0); } function Y(v){ return Bb - Math.min(v, ymax * 1.08) / ymax * (Bb - Tt); }
      var SH = [0, 1, 3];
      var lx = 18, ly = gy + 14; SH.forEach(function(j){ var ti = TIS[j], w = D.tw(ctx, ti.n, 12, 800) + 24; ctx.fillStyle = ti.col; ctx.fillRect(lx, ly - 1.5, 14, j === 0 ? 4 : 2.5); D.T(ctx, ti.n, lx + 18, ly, {s: 12, w: 800, c: "#2b3644", a: "left"}); lx += w + 8; });
      if (!mob) D.T(ctx, "glisse pour choisir le jour", Rr, gy + 14, {s: 12, w: 700, c: "#5f6b7a", a: "right"});
      ctx.strokeStyle = "#e6eaef"; ctx.lineWidth = 1; for (var gv = 0.25; gv <= ymax + 1e-9; gv += 0.25){ ctx.beginPath(); ctx.moveTo(L0, Y(gv)); ctx.lineTo(Rr, Y(gv)); ctx.stroke(); }
      [0, 0.5, 1, 1.5].forEach(function(v){ if (v <= ymax + 1e-9) D.T(ctx, S.fmt(v * 100, 0) + " %", L0 - 4, Y(v), {s: 12, w: 700, c: "#5f6b7a", a: "right"}); });
      ctx.fillStyle = "rgba(123,75,196,.06)"; ctx.fillRect(L0, Y(0.4), Rr - L0, Bb - Y(0.4));
      ctx.save(); ctx.setLineDash([5, 4]); ctx.lineWidth = 1.3; ctx.strokeStyle = "rgba(123,75,196,.7)"; ctx.beginPath(); ctx.moveTo(L0, Y(0.4)); ctx.lineTo(Rr, Y(0.4)); ctx.stroke(); ctx.strokeStyle = "rgba(184,53,42,.75)"; ctx.beginPath(); ctx.moveTo(L0, Y(0.05)); ctx.lineTo(Rr, Y(0.05)); ctx.stroke(); ctx.restore();
      var stp = TM > 200 ? 40 : 20; for (var q = 0; q * stp <= TM; q++){ if (X(q * stp) > Rr - 40) continue; D.T(ctx, String(q * stp), X(q * stp), Bb + 11, {s: 12, w: 700, c: "#5f6b7a"}); }
      D.T(ctx, "jours", Rr, Bb + 11, {s: 12, w: 700, c: "#5f6b7a", a: "right"});
      for (q = 0; q < n.value; q++){ var xt = X(q * dt.value); ctx.fillStyle = "#7b4bc4"; ctx.beginPath(); ctx.moveTo(xt, Tt - 3); ctx.lineTo(xt - 5, Tt - 11); ctx.lineTo(xt + 5, Tt - 11); ctx.closePath(); ctx.fill(); }
      ctx.save(); ctx.beginPath(); ctx.rect(L0, Tt - 2, Rr - L0, Bb - Tt + 4); ctx.clip();
      [3, 1, 0].forEach(function(j){ var r = res[j], ti = TIS[j]; ctx.globalAlpha = j === 0 ? 1 : 0.85; ctx.strokeStyle = ti.col; ctx.lineWidth = j === 0 ? 3.6 : 2; ctx.lineJoin = "round"; ctx.beginPath(); for (var s2 = 0; s2 < r.pts.length; s2 += 4){ var xx = X(s2 * 0.25), yy = Y(r.pts[s2]); if (s2) ctx.lineTo(xx, yy); else ctx.moveTo(xx, yy); } ctx.stroke(); });
      ctx.globalAlpha = 1; ctx.restore();
      var cx = X(day); ctx.strokeStyle = "rgba(19,35,58,.55)"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(cx, Tt - 2); ctx.lineTo(cx, Bb); ctx.stroke();
      SH.forEach(function(j){ if (lev[j] <= ymax) D.ball(ctx, cx, Y(lev[j]), j === 0 ? 5.5 : 4, TIS[j].col); });
      /* étiquettes au-dessus des lignes et au bout des courbes (sur fond blanc, par-dessus le curseur) */
      F.lab(ctx, "seuil moelle 40 %", L0 + 4, Y(0.4) - 12, {a: "left", dot: "#7b4bc4"}); F.lab(ctx, "objectif tumeur 5 %", L0 + 4, Y(0.05) - 12, {a: "left", dot: "#b8352a"});
      var ends = SH.map(function(j){ return {j: j, y: Math.max(Tt + (tmax > ymax ? 36 : 2), Y(res[j].end) - 12)}; }).sort(function(a, b){ return a.y - b.y; });
      for (i = 1; i < ends.length; i++) if (ends[i].y - ends[i - 1].y < 22) ends[i].y = ends[i - 1].y + 22;
      if (tmax > ymax){ var ix = -1; for (var k4 = 0; k4 < res[0].pts.length; k4++) if (res[0].pts[k4] > ymax){ ix = k4; break; } if (ix >= 0){ var xa = X(ix * 0.25); ctx.fillStyle = TIS[0].col; ctx.beginPath(); ctx.moveTo(xa, Tt - 8); ctx.lineTo(xa - 6, Tt + 2); ctx.lineTo(xa + 6, Tt + 2); ctx.closePath(); ctx.fill(); F.lab(ctx, "> 150 %", Math.min(Rr - 60, xa + 10), Tt + 14, {a: "left", dot: TIS[0].col}); } }
      ends.forEach(function(e){ F.lab(ctx, (e.j === 1 ? "moelle" : TIS[e.j].s) + " " + S.fmt(res[e.j].end * 100, 0) + " %", Rr - 2, Math.max(Tt + 2, e.y), {a: "right", dot: TIS[e.j].col}); });
      ro.set(0, S.fmt(res[0].end * 100, 0) + " % du départ"); ro.set(1, S.fmt(res[1].min * 100, 0) + " %"); ro.set(2, S.fmt(res[2].min * 100, 0) + " %"); ro.set(3, S.fmt(res[3].min * 100, 0) + " %");
      var win = res[0].end < 0.05 && res[1].min >= 0.4;
      ntD.set("<b>Défi.</b> Tumeur à moins de 5 % de sa taille de départ, moelle jamais sous 40 %. " + (win ? "<b>Objectif atteint.</b>" : res[0].end < 0.05 ? "Tumeur très réduite, mais la moelle est trop atteinte : espace les cures ou baisse la dose." : "Tumeur encore à " + S.fmt(res[0].end * 100, 0) + " % à la fin."), win ? "ok" : "warn");
      var msg = "La tumeur (dans ce modèle, 80 % de ses cellules sont en division) subit l'effet le plus fort ; les neurones, qui ne se divisent pas, sont peu touchés. ";
      if (res[1].min < 0.45) msg += "Moelle osseuse très atteinte (minimum " + S.fmt(res[1].min * 100, 0) + " %) : moins de globules blancs, risque d'infection. ";
      if (res[3].min < 0.5) msg += "Follicules pileux à " + S.fmt(res[3].min * 100, 0) + " % au plus bas : perte de cheveux, qui repoussent ensuite. ";
      if (res[0].end < 0.05) msg += "Tumeur très réduite."; else if (res[0].end > 1) msg += "La tumeur est repartie au-delà de sa taille de départ : traitement insuffisant."; else msg += "La tumeur régresse mais subsiste.";
      nt.set(msg, res[1].min < 0.45 ? "warn" : "");
    }
    k.draw(render);
    var Lp2 = k.loop(function(dts){ T += dts; hairs.forEach(function(hh){ hh.t += dts * 0.9; }); hairs = hairs.filter(function(hh){ return hh.t < 1; });
      if (auto){ var TM = TMf(); if (day >= TM){ hold += dts; if (hold > 2.5){ day = 0; hold = 0; } } else { var sc = sinceCure(day), rate = sc < 2.5 ? 2.5 : TM / 14; day = Math.min(TM, day + dts * rate); } }
      render(); });
    Lp2.play();
  }
});
