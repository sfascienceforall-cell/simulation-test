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
/* Chapitre 1 · Neurone, influx nerveux et système nerveux */
/* Légende en pastilles (remplace B5.leg : lisible sur fond de courbe, retour à la ligne sur téléphone) */
B5.leg = function(c, items, x, y){
  var ctx = c.ctx, px = x, py = y, lh = 20;
  ctx.save(); ctx.font = "700 11.5px Mulish, system-ui, sans-serif";
  items.forEach(function(it){
    var wd = 34 + ctx.measureText(it[0]).width;
    if (px + wd > c.W - 6 && px > x){ px = x; py += lh; }
    ctx.fillStyle = "rgba(255,255,255,.92)"; SFA.draw.rrect(c, px - 4, py - 10, wd, 18, 9); ctx.fill();
    ctx.strokeStyle = it[1]; ctx.lineWidth = 3.2; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(px + 3, py - 1); ctx.lineTo(px + 17, py - 1); ctx.stroke();
    ctx.fillStyle = "#2c3a4e"; ctx.textAlign = "left"; ctx.textBaseline = "middle"; ctx.fillText(it[0], px + 23, py - 1); px += wd + 4;
  });
  ctx.restore();
};
(function(){
var REST = -70, THR = -55;
/* forme du potentiel d'action (modèle simplifié), t en ms depuis le franchissement du seuil */
function ap(t){
  if (t < 0) return null;
  if (t < 0.7) return THR + 95 * Math.sin(Math.PI / 2 * t / 0.7);
  if (t < 2.0) return 40 - 120 * (1 - Math.cos(Math.PI * (t - 0.7) / 1.3)) / 2;
  return REST - 10 * Math.exp(-(t - 2.0) / 1.0);
}
function trace(I, t){            /* réponse à un stimulus bref d'intensité I (mV de dépolarisation) à t = 0 */
  if (t < 0) return REST;
  if (I < 15) return REST + I * (t < 0.4 ? t / 0.4 : Math.exp(-(t - 0.4) / 2));
  var tc = 15 * 0.4 / I;
  if (t < tc) return REST + I * t / 0.4;
  return ap(t - tc);
}

/* <v8 b5-c01-seuil> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « labo épuré clair » : un axone ouvert en long dans sa cuve, deux électrodes, l'oscilloscope dessous et le curseur orange du stimulus */
var H = 620, OR = "#d9650f", RO = "#d93a34", BL = "#1a6fc4", VE = "#1c8a5a";
SFA.sim({
  id: "b5-c01-seuil", ch: "c01", tag: "Classique",
  titre: "Seuil et loi du tout-ou-rien",
  resume: "Règle la force du stimulus : sous le seuil, le signal s'éteint ; au-dessus, un potentiel d'action toujours de même hauteur, mais répété plus souvent.",
  but: "Glisse le curseur orange de l'appareil pour changer la force du stimulus, et regarde l'axone et l'écran réagir. Cherche le plus petit stimulus qui déclenche un potentiel d'action, puis compare la hauteur du signal pour 16 mV et 40 mV. En mode « soutenu », compte les signaux.",
  aRetenir: "Sous le seuil (−55 mV ici), la réponse est locale et s'éteint. Au-dessus, le potentiel d'action a toujours la même amplitude (tout-ou-rien). Une stimulation plus forte se traduit par une plus grande fréquence de potentiels d'action, pas par un potentiel plus grand.",
  piege: "« Un stimulus plus fort donne un potentiel plus grand » est faux : l'amplitude est fixe, c'est la fréquence qui code l'intensité. Modèle simplifié, valeurs d'exemple.",
  build: function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 25.4, T0 = 0, G = {}, drag = false, tt = 8, ph = 0, chg = -9;
    var mode = k.seg("Stimulus", [["b", "Bref"], ["s", "Soutenu (60 ms)"]], "b", stop), I = k.slider("Force du stimulus (dépolarisation)", 0, 40, 1, 8, "mV", stop);
    k.button("Stimuler", function(){ demo.stop(); ph = 0; chg = -9; }, true);
    var demo = D.demo(k, function(){ drive(0); }), ro = k.readouts(["Potentiel atteint", "Potentiel d'action ?", "Hauteur du signal", "Fréquence"]), nt = D.note(k);
    function stop(){ demo.stop(); chg = T0; }
    function fq(i){ return i >= 15 ? Math.min(400, 20 + 8 * (i - 15)) : 0; }
    function nb(i){ var f = fq(i); return f ? Math.floor(60 * f / 1000 + 1e-9) + 1 : 0; }
    function bal(u, s){ u = D.clamp(u, 0, 1); return s ? 60 * u : u < 0.5 ? u / 0.5 * 2.4 : 2.4 + (u - 0.5) / 0.5 * 5.6; }      /* balayage : le début est ralenti */
    function pose(m, i){ if (mode.value !== m) mode.set(m); if (+I.value !== i) I.set(i); }
    function drive(t){ var g = D.lerp(8, 16, D.ease(D.u(t, 5.9, 6.7))) + 24 * D.ease(D.u(t, 11.9, 12.7)); pose(t < 17.9 ? "b" : "s", Math.round(g));
      tt = t < 5.9 ? bal((t - 0.3) / 3.8) : t < 11.9 ? bal((t - 6.9) / 3.8) : t < 17.9 ? bal((t - 12.9) / 3.8) : bal((t - 18.0) / 2.6, 1); }
    var TI = [[0, ["Stimulus plus fort :", "signal nerveux plus grand ?"]], [3.1, [["Trop faible : ", 0], ["il s'éteint", RO]], ["8 mV : on reste sous le seuil"]], [5.9, "On monte à 16 mV"], [8.7, [["Il part : ", 0], ["110 mV de haut", RO]], ["seuil franchi : c'est un potentiel d'action", "c'est un potentiel d'action"]],
      [11.9, "On monte à 40 mV"], [14.7, [["Même hauteur : ", 0], ["110 mV", RO]], ["un signal part en entier, ou pas du tout"]], [17.9, [["Non : ", 0], ["plus souvent", RO]], ["14 signaux en 60 ms, au lieu de 2"], 20.6]];
    c.pointer(function(type, q){ var p = V.pt(q), F = G.F, h = F && p.y > F.y - 30 && p.y < F.y + 26; if (type === "move"){ c.cv.style.cursor = h ? "ew-resize" : p.y > 92 ? "pointer" : "default"; return; }
      if (type === "down"){ if (h) drag = true; else if (p.y > 92){ demo.stop(); ph = 0; chg = -9; } } if (drag && (type === "down" || type === "drag")){ demo.stop(); I.set(Math.round(D.clamp((p.x - F.x0) / (F.x1 - F.x0) * 40, 0, 40))); chg = T0; } if (type === "up") drag = false; });
    var rnd = B5.rng(7), ION = [], z; for (z = 0; z < 60; z++) ION.push([rnd(), rnd(), rnd() * 6.28]);
    /* potentiel de la membrane à d pixels de l'électrode, au temps t (ms) ; L = distance jusqu'au bout */
    function local(d, t, i, sou, L){ var tc = 6 / Math.max(i, 1e-6), a, s; if (i < 15) return [REST + (sou ? i * (t > 0 ? 1 - Math.exp(-t / 1.5) : 0) : trace(i, t) - REST) * Math.exp(-d / 46), -1];
      if (sou){ var per = 1000 / fq(i); s = t - d / L * 9; if (s < 0) return [REST, -1]; s = s % per; a = ap(s); return [a, s]; } s = t - tc - d / L * 4.4; if (s < 0) return [d < 30 ? trace(i, Math.min(t, tc)) * (1 - d / 30) + REST * d / 30 : REST, -1]; return [ap(s), s]; }
    function titre(ctx, W, h, t){ var al = D.u(t, h[0], h[0] + 0.25); if (Array.isArray(h[1]) && typeof h[1][0] === "string"){ D.card(ctx, 10, 10, W - 20, 72); ctx.save(); ctx.globalAlpha *= al; h[1].forEach(function(l, j){ D.fit(ctx, l, 24, 32 + j * 29, W - 48, {s: W < 420 ? 23 : 25, w: 800, a: "left"}); }); ctx.restore(); } else if (!h[2] || h[3] && t < h[3]){ D.card(ctx, 10, 10, W - 20, 72); ctx.save(); ctx.globalAlpha *= al; var P = typeof h[1] === "string" ? [[h[1]]] : h[1], s = W < 420 ? 25 : 30; while (s > 16 && D.segW(ctx, P, s) > W - 46) s -= 0.5; D.seg(ctx, P, 24, h[2] ? 37.5 : 47, h[2] ? Math.min(s, W < 420 ? 23 : 27) : s, "left"); ctx.restore(); } else D.head(ctx, W, h[1], h[2], null, al); }
    /* ---- cuve et axone ---- */
    function cuve(ctx, W, t, i, sou){ var n = D.dk(ctx), x0 = 12, x1 = W - 12, y0 = 92, y1 = 292, ya = 212, R = 40, a0 = 34, a1 = W - 50, xs = a0 + (W < 420 ? 60 : 66), xr = xs + (W < 420 ? 60 : 84), L = a1 - xs, j, x, mob = W < 420;
      D.card(ctx, x0, y0, x1 - x0, y1 - y0); D.raw(ctx, function(){ ctx.save(); D.rr(ctx, x0 + 7, y0 + 32, x1 - x0 - 14, y1 - y0 - 39, 9); ctx.clip(); ctx.fillStyle = D.lin(ctx, 0, y0 + 32, 0, y1, n ? [[0, "#17385a"], [1, "#0f2742"]] : [[0, "#e2f1fb"], [1, "#bfdff3"]]); ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
        ctx.fillStyle = n ? "rgba(190,225,255,.25)" : "rgba(255,255,255,.85)"; ctx.fillRect(x0, y0 + 32, x1 - x0, 2.5);
        for (j = 0; j < 60; j++){ x = x0 + 14 + ION[j][0] * (x1 - x0 - 28); var bas = j % 2, yy = bas ? ya + R + 15 + ION[j][1] * 20 : ya - R - 14 - ION[j][1] * 20; if (bas && (x < 104 || x > W - 96)) continue; if (!mob || j < 44) D.disc(ctx, x + Math.sin(T0 * 1.1 + ION[j][2]) * 3, yy + Math.cos(T0 * 1.4 + ION[j][2] * 2) * 2.5, 3.1, n ? "#5fa8ee" : BL); } ctx.restore(); });
      D.raw(ctx, function(){ /* ombre, gouttière du fond, intérieur coloré par le potentiel */
        ctx.save(); ctx.globalAlpha = 0.16; ctx.fillStyle = "#12304f"; ctx.beginPath(); ctx.ellipse((a0 + a1) / 2, ya + R + 13, (a1 - a0) / 2, 8, 0, 0, 6.2832); ctx.fill(); ctx.restore();
        function corps(){ ctx.beginPath(); ctx.moveTo(a0, ya - R); ctx.lineTo(a1, ya - R); ctx.ellipse(a1, ya, 13, R, 0, -Math.PI / 2, Math.PI / 2); ctx.lineTo(a0, ya + R); ctx.ellipse(a0, ya, 13, R, 0, Math.PI / 2, Math.PI * 1.5); ctx.closePath(); }
        ctx.save(); corps(); ctx.clip(); ctx.fillStyle = D.lin(ctx, 0, ya - R, 0, ya + R, n ? [[0, "#3b2f6b"], [0.45, "#6a5aa8"], [1, "#9a8bd6"]] : [[0, "#a594d8"], [0.4, "#d6ccf2"], [1, "#f6f2fe"]]); ctx.fillRect(a0 - 20, ya - R, a1 - a0 + 40, 2 * R);
        for (x = a0 - 14; x < a1 + 14; x += 3){ var v = local(Math.abs(x - xs), t, i, sou, L)[0], al = D.clamp((v - REST) / 110, 0, 1); if (al > 0.01){ ctx.fillStyle = "rgba(226,58,48," + (0.86 * Math.pow(al, 0.8)).toFixed(3) + ")"; ctx.fillRect(x, ya - R, 3.2, 2 * R); } }
        ctx.fillStyle = D.lin(ctx, 0, ya - R, 0, ya + R, [[0, "rgba(30,10,60,.34)"], [0.28, "rgba(30,10,60,.04)"], [0.72, "rgba(255,255,255,.05)"], [1, "rgba(255,255,255,.42)"]]); ctx.fillRect(a0 - 20, ya - R, a1 - a0 + 40, 2 * R); ctx.restore();
        /* bord coupé de la membrane : deux lèvres en volume, et la tranche ronde à droite */
        [ya - R, ya + R].forEach(function(y){ ctx.fillStyle = D.lin(ctx, 0, y - 6, 0, y + 6, n ? [[0, "#c9bcf2"], [1, "#7b69bb"]] : [[0, "#f3eefe"], [0.5, "#c3b4ea"], [1, "#8a76c8"]]); D.rr(ctx, a0 - 2, y - 6, a1 - a0 + 4, 12, 5); ctx.fill(); ctx.strokeStyle = n ? "#4a3b82" : "#7d69bd"; ctx.lineWidth = 1; ctx.stroke(); });
        ctx.strokeStyle = n ? "#a899dd" : "#a593d8"; ctx.lineWidth = 9; ctx.beginPath(); ctx.ellipse(a1, ya, 13, R, 0, -Math.PI / 2, Math.PI / 2); ctx.stroke(); ctx.strokeStyle = n ? "#cfc4f4" : "#e9e2fb"; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.ellipse(a1 + 1.5, ya, 13, R, 0, -Math.PI / 2, Math.PI / 2); ctx.stroke(); ctx.strokeStyle = n ? "#8877c4" : "#9683cd"; ctx.lineWidth = 9; ctx.beginPath(); ctx.ellipse(a0, ya, 13, R, 0, Math.PI / 2, Math.PI * 1.5); ctx.stroke();
        /* canaux sodium : fermés, ou ouverts au passage du signal */
        var nc = mob ? 6 : 9; for (j = 0; j < nc; j++){ x = a0 + 18 + (j + 0.5) * (a1 - a0 - 30) / nc; var q = local(Math.abs(x - xs), t, i, sou, L), s = q[1], o = s >= 0 && s < 0.85 ? Math.sin(Math.PI * Math.min(1, s / 0.85)) : 0; o = Math.min(1, o * 1.8); [-1, 1].forEach(function(sg){ var y = ya + sg * R, g = 1.5 + 5 * o, m; [-1, 1].forEach(function(e){ ctx.fillStyle = D.lin(ctx, x + e * g, 0, x + e * (g + 9), 0, [[0, D.shade("#1f6fb5", 0.35)], [1, "#174f86"]]); D.rr(ctx, e > 0 ? x + g : x - g - 9, y - 10, 9, 20, 4); ctx.fill(); });
            if (o > 0.15) for (m = 0; m < 3; m++){ var f = (s * 1.5 + m / 3 + j * 0.17) % 1; D.disc(ctx, x + Math.sin(m * 2 + j) * 2, y + sg * 22 - sg * f * 44, 3.6, "#ffffff"); D.disc(ctx, x + Math.sin(m * 2 + j) * 2, y + sg * 22 - sg * f * 44, 2.9, n ? "#4b97e6" : BL); } }); }
        /* électrode de stimulation (orange) : pointe contre la membrane */
        var on = t > 0 && (sou ? t < 60 : t < 0.5) && i > 0; if (on) D.disc(ctx, xs, ya - R - 4, 24, D.rad(ctx, xs, ya - R - 4, 2, 24, [[0, "rgba(255,170,60,.95)"], [1, "rgba(255,170,60,0)"]]));
        ctx.strokeStyle = "#8d4a10"; ctx.lineWidth = 4; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(xs, ya - R - 7); ctx.lineTo(xs, y0 + 46); ctx.stroke(); ctx.fillStyle = D.lin(ctx, xs - 7, 0, xs + 7, 0, [[0, "#f09a4a"], [0.4, "#ffc48c"], [1, "#b9540c"]]); D.rr(ctx, xs - 7, y0 + 6, 14, 44, 5); ctx.fill();
        /* micropipette de verre : sa pointe entre dans l'axone */
        var px = xr + 34, py = y0 + 8, qx = xr, qy = ya - R + 15, dx = px - qx, dy = py - qy, l = Math.hypot(dx, dy), ux = -dy / l, uy = dx / l; ctx.beginPath(); ctx.moveTo(qx, qy); ctx.lineTo(px + ux * 9, py + uy * 9); ctx.lineTo(px - ux * 9, py - uy * 9); ctx.closePath(); ctx.fillStyle = n ? "rgba(200,225,250,.45)" : "rgba(255,255,255,.72)"; ctx.fill(); ctx.strokeStyle = n ? "#cfe2f7" : "#54708f"; ctx.lineWidth = 1.5; ctx.lineJoin = "round"; ctx.stroke(); D.line(ctx, [[px, py], [qx + dx * 0.28, qy + dy * 0.28]], n ? "#dfeafa" : "#3c5573", 1.6); });
      D.T(ctx, "stimulus", xs - 12, y0 + 17, {s: 14, w: 800, c: OR, a: "right"}); D.T(ctx, "mesure", xr + 48, y0 + 17, {s: 14, w: 800, c: D.INK, a: "left"}); D.T(ctx, "axone", 24, y1 - 17, {s: 14, w: 800, c: "#6a4fb5", a: "left"}); D.T(ctx, "ions Na⁺", W - 24, y1 - 17, {s: 14, w: 800, c: BL, a: "right"}); }
    /* ---- oscilloscope et stimulateur ---- */
    function appareil(ctx, W, t, i, sou, hi, fant, mont){ var n = D.dk(ctx), x0 = 12, y0 = 302, w = W - 24, h = H - y0 - 12, sx = x0 + 10, sy = y0 + 10, sw = w - 20, sh = 222, mob = W < 420, C = "#ff7468", CO = "#ffab63", GR = "#9fb6cf", A = {L: sx + (sou ? 58 : 46), R: sx + sw - 16, T: sy + 34, B: sy + sh - 36}, j;
      D.raw(ctx, function(){ ctx.save(); ctx.shadowColor = "rgba(15,27,45,.22)"; ctx.shadowBlur = 14; ctx.shadowOffsetY = 4; D.rr(ctx, x0, y0, w, h, 16); ctx.fillStyle = D.lin(ctx, 0, y0, 0, y0 + h, n ? [[0, "#33455f"], [1, "#22324a"]] : [[0, "#fbfcfd"], [1, "#d3dae3"]]); ctx.fill(); ctx.restore(); D.rr(ctx, sx, sy, sw, sh, 10); ctx.fillStyle = D.lin(ctx, 0, sy, 0, sy + sh, [[0, "#14283f"], [1, "#0c1b2d"]]); ctx.fill(); ctx.strokeStyle = n ? "#56708f" : "#8d9bad"; ctx.lineWidth = 1.5; ctx.stroke();
        var T = sou ? 60 : 8; function X(v){ return A.L + v / T * (A.R - A.L); } function piste(y1, y2){ return function(v){ return y2 - (v + 90) / 140 * (y2 - y1); }; }
        for (j = 0; j <= 8; j++){ var vx = sou ? j * 10 : j; if (vx <= T){ D.line(ctx, [[X(vx), A.T - 4], [X(vx), A.B]], "rgba(150,185,220,.15)", 1); D.T(ctx, String(vx), X(vx), A.B + 12, {s: 12.5, w: 700, c: GR}); } }
        D.T(ctx, "potentiel (mV)", sx + 12, sy + 15, {s: 13, w: 700, c: GR, a: "left"}); D.T(ctx, "temps (ms)", A.R + 4, A.B + 27, {s: 13, w: 700, c: GR, a: "right"});
        function bout(x, y){ D.disc(ctx, x, y, 9, "rgba(255,116,104,.28)"); D.disc(ctx, x, y, 4.6, "#ffffff"); }
        if (!sou){ var Y = piste(A.T, A.B), P = [], q, tc = 6 / Math.max(i, 1e-6); [[40, "+40"], [0, "0"], [-70, "−70"]].forEach(function(g){ D.line(ctx, [[A.L, Y(g[0])], [A.R, Y(g[0])]], "rgba(150,185,220,.18)", 1); D.T(ctx, g[1], A.L - 11, Y(g[0]), {s: 13, w: 700, c: GR, a: "right"}); });
          D.line(ctx, [[A.L, Y(THR)], [A.R, Y(THR)]], "#5fd39a", 1.8, [6, 5]); D.T(ctx, "seuil : −55 mV", A.R, Y(THR) - 11, {s: 13.5, w: 800, c: "#5fd39a", a: "right"});
          if (fant){ P = []; for (q = 0; q <= 8.001; q += 0.04) P.push([X(q), Y(trace(16, q))]); D.line(ctx, P, "rgba(255,255,255,.55)", 1.8, [4, 4]); }
          if (t > 0){ P = []; for (q = 0; q <= Math.min(t, 8) + 1e-6; q += 0.02) P.push([X(q), Y(trace(i, q))]); D.line(ctx, P, "rgba(255,116,104,.22)", 9); D.line(ctx, P, C, 3.4); } bout(X(D.clamp(t, 0, 8)), Y(trace(i, D.clamp(t, 0, 8))));
          if (i > 0 && !mont) D.line(ctx, [[A.L, Y(REST)], [A.L, Y(REST + i)]], CO, 5); if (hi && i >= 15){ var xh = X(3.1); D.arrow(ctx, xh, Y(-15), xh, Y(40), "#ffffff", 2, 9); D.arrow(ctx, xh, Y(-15), xh, Y(-70), "#ffffff", 2, 9); D.T(ctx, "110 mV", xh + 12, Y(6), {s: 21, w: 800, c: "#ffffff", a: "left"}); if (fant) D.T(ctx, D.pick(ctx, ["à 16 mV comme à " + i + " mV", "à 16 et à " + i + " mV"], 13.5, 700, A.R - xh - 10), xh + 12, Y(6) + 23, {s: 13.5, w: 700, c: GR, a: "left"}); }
          if (hi && i > 0 && i < 15) D.T(ctx, "+" + i + " mV, puis retour au repos", X(1.5), Y(-22), {s: 14.5, w: 800, c: "#ffffff", a: "left"}); }
        else { var m = (A.T + A.B) / 2, dt2 = D.clamp(t, 0, 60); [[16, A.T - 2, m - 9], [i, m + 9, A.B]].forEach(function(g, e){ var Y2 = piste(g[1], g[2]), f = fq(g[0]), per = f ? 1000 / f : 1e9, P = [], q, v; D.line(ctx, [[A.L, Y2(THR)], [A.R, Y2(THR)]], "rgba(95,211,154,.75)", 1.3, [6, 5]); for (q = 0; q <= dt2 + 1e-6; q += 0.1){ v = f ? ap(q % per) : REST + g[0] * (1 - Math.exp(-q / 1.5)); P.push([X(q), Y2(v)]); } var col = e ? C : "#dfe9f5"; D.line(ctx, P, col, e ? 2.4 : 2); D.disc(ctx, P[P.length - 1][0], P[P.length - 1][1], 4, "#ffffff"); D.T(ctx, g[0] + " mV", A.L - 6, (g[1] + g[2]) / 2 - 2, {s: 13.5, w: 800, c: col, a: "right"}); }); }
      });
      /* curseur orange du stimulateur */
      var fy = y0 + h - 31, fx0 = x0 + 26, fx1 = x0 + w - (mob ? 112 : 122), fx = fx0 + (fx1 - fx0) * i / 40; G.F = {x0: fx0, x1: fx1, y: fy}; D.raw(ctx, function(){ D.rr(ctx, fx0 - 5, fy - 4, fx1 - fx0 + 10, 8, 4); ctx.fillStyle = n ? "#14233a" : "#b9c3cf"; ctx.fill(); D.rr(ctx, fx0 - 5, fy - 4, fx - fx0 + 5, 8, 4); ctx.fillStyle = n ? "#ff9a4d" : "#e87a22"; ctx.fill(); for (j = 0; j <= 8; j++) D.line(ctx, [[fx0 + (fx1 - fx0) * j / 8, fy + 11], [fx0 + (fx1 - fx0) * j / 8, fy + (j % 2 ? 15 : 18)]], n ? "#8fa5c4" : "#6c7a8c", 1.4);
        ctx.save(); ctx.shadowColor = "rgba(0,0,0,.35)"; ctx.shadowBlur = 6; ctx.shadowOffsetY = 2; D.rr(ctx, fx - 11, fy - 16, 22, 32, 6); ctx.fillStyle = D.lin(ctx, fx - 11, 0, fx + 11, 0, [[0, "#f7a45c"], [0.5, "#e87a22"], [1, "#b9540c"]]); ctx.fill(); ctx.restore(); D.line(ctx, [[fx, fy - 9], [fx, fy + 9]], "#ffffff", 2.4); });
      if (!demo.on && !drag) D.appel(ctx, fx, fy, 18, OR, T0); D.T(ctx, i + " mV", x0 + w - 16, fy - 3, {s: 21, w: 800, c: OR, a: "right"}); D.T(ctx, "stimulus", x0 + w - 16, fy + 15, {s: 12.5, w: 700, c: D.MUT, a: "right"}); }
    function render(){ var ctx = c.ctx, W = V.begin(), on = demo.on, t = demo.t, h = D.titre(t, TI), i = +I.value, sou = mode.value === "s", ok = i >= 15, f = fq(i), n = nb(i), mont = on && (t < 6.7 && t >= 5.9 || t >= 11.9 && t < 12.7), hi = on ? (t >= 3.1 && t < 5.9 || t >= 8.7 && t < 11.9 || t >= 14.7 && t < 17.9) : true;
      var A = ok ? [["Seuil franchi : ", 0], ["110 mV", RO]] : i ? [[i + " mV : ", 0], ["le signal s'éteint", RO]] : [["Aucun stimulus : ", 0], ["repos", RO]];
      if (on) titre(ctx, W, h, t); else D.head(ctx, W, sou && ok ? [[i + " mV : ", 0], [D.fx(f, 0) + " signaux/s", RO]] : A, sou && ok ? [n + " signaux en 60 ms, tous de 110 mV"] : ok ? ["un potentiel d'action, de −70 à +40 mV"] : i ? ["il manque " + (15 - i) + " mV pour atteindre le seuil"] : ["la membrane reste à −70 mV"]);
      cuve(ctx, W, tt, i, sou); appareil(ctx, W, tt, i, sou, hi && (on || tt >= 3.4 || drag), on ? t >= 12.7 && t < 17.9 : ok && i !== 16, mont); V.end();
      var vu = !on || hi || t >= 20.6; ro.set(0, !vu ? "?" : ok ? "+40 mV" : D.fx(REST + i, 0) + " mV"); ro.set(1, !vu ? "?" : ok ? "oui" : "non"); ro.set(2, !vu ? "?" : ok ? "110 mV" : i ? i + " mV, locale" : "0 mV"); ro.set(3, !vu ? "?" : sou ? (ok ? D.fx(f, 0) + " par seconde" : "0") : ok ? "1 seul signal" : "aucun signal");
      if (!vu) nt("Regarde la membrane : le stimulus la rapproche du seuil, −55 mV."); else if (!ok) nt(i ? "−70 + " + i + " = " + D.fx(REST + i, 0) + " mV : sous −55 mV, les canaux Na⁺ restent fermés et la réponse s'éteint sur place." : "Aucun stimulus : l'axone reste au repos, à −70 mV.", i ? "warn" : ""); else nt(sou ? "Chaque signal monte à +40 mV. À " + i + " mV : " + D.fx(f, 0) + " potentiels d'action par seconde, contre 28 à 16 mV : seule la fréquence change." : "Seuil franchi : les canaux Na⁺ s'ouvrent, le potentiel passe de −70 à +40 mV, soit 110 mV. Essaie 16 puis 40 mV : même hauteur.", "ok"); }
    k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else if (T0 - chg < 0.4){ tt = mode.value === "s" ? 60 : 8; ph = 0; } else { ph += dt; var du = mode.value === "s" ? 4 : 2.6; if (ph > du + 2.6) ph = 0; tt = bal(ph / du, mode.value === "s"); } render(); }).play(); drive(0);
  }
});
})();
/* </v8 b5-c01-seuil> */

/* ---------- vitesse de conduction ---------- */
function vUnmy(d){ return 1.1 * Math.sqrt(d); }      /* m/s, d en µm (ordre de grandeur) */
function vMy(d){ return 6 * d; }                      /* m/s, d = diamètre total de la fibre en µm */
/* <v8 b5-c01-myeline> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : deux fibres nerveuses côte à côte, du corps cellulaire au muscle ; l'une est nue, l'autre porte ses manchons de myéline */
var Q = D.Q, H = 620;
SFA.sim({
  id: "b5-c01-myeline", ch: "c01", tag: "Course · maquette",
  titre: "Course d'influx : fibre myélinisée ou non",
  resume: "Deux fibres de même diamètre, l'une nue, l'autre gainée de myéline : le message saute de nœud en nœud et arrive 17 fois plus vite.",
  but: "Regarde les deux messages partir ensemble. Glisse le point du graphique pour avancer ou remonter le temps, et la maquette pour la tourner. Change ensuite le diamètre et la longueur : laquelle des deux fibres en profite le plus ?",
  aRetenir: "La myéline isole l'axone : le potentiel d'action « saute » de nœud de Ranvier en nœud de Ranvier (conduction saltatoire). Pour un même diamètre, c'est bien plus rapide : v ≈ 6 m/s par µm de diamètre (fibre myélinisée) contre v ≈ 1,1·√d (fibre nue). Une fibre plus grosse conduit plus vite.",
  piege: "L'influx n'est pas un courant électrique dans un fil (qui irait à plus de 10⁸ m/s) : c'est une onde de potentiel d'action qui se régénère le long de la membrane. Maquette : 6 manchons dessinés ; une vraie fibre en porte environ un par millimètre. Vitesses : ordres de grandeur d'un modèle simplifié.",
  build: function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 25, T0 = 0, G = {}, mem = {}, mem2 = {}, drag = false, orb = Q.orbite(c), cm = 0, ph = 0, jeu = true, N = 6, Y0 = 448;
    var VI = "#7a5cc8", VT = "#5f43ae", JA = "#f0bf4c", JT = "#a86200", RO = "#e0382f";
    var d = k.slider("Diamètre de la fibre", 1, 20, 0.5, 10, "µm", stop), L = k.slider("Longueur du trajet", 0.1, 1.5, 0.1, 1, "m", stop);
    k.button("Lancer la course (au ralenti)", function(){ stop(); }, true); k.button("Remettre à zéro", function(){ demo.stop(); jeu = false; cm = 0; });
    var demo = D.demo(k, function(){ d.set(10); L.set(1); orb.remet(); drive(0); }), ro = k.readouts(["Vitesse, fibre nue", "Vitesse, fibre myélinisée", "Trajet, fibre nue", "Trajet, fibre myélinisée"]), nt = D.note(k);
    function stop(){ demo.stop(); ph = 0; jeu = true; }
    function ta(){ return L.value / vUnmy(d.value) * 1000; } function tb(){ return L.value / vMy(d.value) * 1000; }   /* ms */
    function ms(v){ return v >= 1000 ? D.fx(v / 1000, 2) + " s" : v < 10 ? D.nz(v, 1) + " ms" : D.fx(v, 0) + " ms"; }
    /* l'horloge du film : ralentie pendant les sauts, puis accélérée */
    function drive(t){ var a = ta(), b = tb(); cm = t < 6.6 ? b * D.u(t, 0.5, 6.6) : t < 9.6 ? b : t < 17 ? D.lerp(b, a, D.u(t, 9.6, 13.4)) : a * D.u(t, 17.1, 23.2); }
    var TI = [[0, null], [3.2, [["Il saute ", 0], ["de nœud en nœud", RO]], ["entre deux manchons de myéline : un nœud de Ranvier", "les nœuds sont entre deux manchons"]], [6.6, [["Avec la gaine : ", 0], ["17 ms", JT]], ["le muscle reçoit le message, 1 mètre plus loin", "1 mètre parcouru, à 60 m/s"]], [9.6, "La fibre nue avance encore"],
      [13.4, [["Sans la gaine : ", 0], ["287 ms", VT]], ["le signal se recrée partout : 3,5 m/s"]], [17, [["La gainée : ", 0], ["17 fois plus vite", JT]], ["elle saute, l'autre avance pas à pas"]]];
    function titre2(ctx, W, M, al){ var n = D.dk(ctx), s = W < 420 ? 24 : 29; D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha *= al; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillStyle = n ? "#ffffff" : "#10305c"; ctx.font = "900 " + s + "px Mulish, system-ui, sans-serif"; M.forEach(function(z, i){ ctx.fillText(z, W / 2, 29 + i * 33); }); ctx.restore(); }); }
    c.pointer(function(type, q){ var p = V.pt(q), A = G.A, h = A && p.y > Y0 && p.x > A.L - 16 && p.x < A.R + 16; if (orb.geste(type, p, p.y > Y0)) return; if (type === "move"){ c.cv.style.cursor = h ? "ew-resize" : p.y < Y0 ? "grab" : "default"; return; }
      if (type === "down" && h) drag = true; if (drag && (type === "down" || type === "drag")){ demo.stop(); jeu = false; cm = D.clamp(A.ix(p.x), 0, ta()); } if (type === "up") drag = false; });
    /* géométrie : fibres le long de a, à b = BN (nue) et b = BM (myélinisée) */
    var A0 = -1.28, A1 = 1.44, B0 = -0.66, B1 = 0.74, XA = -0.86, XB = 0.92, BN = -0.33, BM = 0.25, ZC = 0.24, AM = 1.06, SG = (XB - XA) / N;
    function rA(){ return 0.040 + 0.0034 * d.value; } function rM(){ return rA() * 1.52 + 0.045; }
    /* corps de révolution d'axe a : P = [[a, rayon], …], du fond vers l'avant ; face = dessin du bout */
    function revol(x, Y, P, b, z, col){ var o = Y.I(0, 0, 0), ea = Y.I(1, 0, 0), eb = Y.I(0, 1, 0), ec = Y.I(0, 0, 1), ax = ea[0] - o[0], ay = ea[1] - o[1], l = Math.hypot(ax, ay), nx = -ay / l, ny = ax / l, fb = (eb[0] - o[0]) * nx + (eb[1] - o[1]) * ny, fc = (ec[0] - o[0]) * nx + (ec[1] - o[1]) * ny, th = Math.atan2(fc, fb), ox = Math.cos(th) * (eb[0] - o[0]) + Math.sin(th) * (ec[0] - o[0]), oy = Math.cos(th) * (eb[1] - o[1]) + Math.sin(th) * (ec[1] - o[1]), h = Math.hypot(fb, fc), i;
      function gr(p, r){ return D.lin(x, p[0] - nx * h * r, p[1] - ny * h * r, p[0] + nx * h * r, p[1] + ny * h * r, [[0, D.shade(col, 0.16)], [0.24, D.shade(col, 0.52)], [0.55, col], [1, D.shade(col, -0.38)]]); }
      function rond(a, r, f){ Y.plan(x, [a, b, z], [0, r, 0], [0, 0, r], function(w){ w.beginPath(); w.arc(0, 0, 1, 0, 6.2832); w.restore(); w.save(); }); x.fillStyle = f; }
      for (i = 0; i < P.length - 1; i++){ var p = Y.I(P[i][0], b, z), q = Y.I(P[i + 1][0], b, z), r0 = P[i][1], r1 = P[i + 1][1]; cercle(x, Y, P[i][0], b, z, r0, gr(p, Math.max(r0, r1))); x.fillStyle = gr(p, Math.max(r0, r1)); x.beginPath(); x.moveTo(p[0] + ox * r0, p[1] + oy * r0); x.lineTo(q[0] + ox * r1, q[1] + oy * r1); x.lineTo(q[0] - ox * r1, q[1] - oy * r1); x.lineTo(p[0] - ox * r0, p[1] - oy * r0); x.closePath(); x.fill(); }
      q = P[P.length - 1]; cercle(x, Y, q[0], b, z, q[1], gr(Y.I(q[0], b, z), q[1])); }
    function cercle(x, Y, a, b, z, r, f, st, w){ var p = Y.I(a, b, z), u = Y.I(a, b + r, z), v = Y.I(a, b, z + r), i; x.beginPath(); for (i = 0; i <= 28; i++){ var t = i / 28 * 6.2832, e = Math.cos(t), s = Math.sin(t); x[i ? "lineTo" : "moveTo"](p[0] + (u[0] - p[0]) * e + (v[0] - p[0]) * s, p[1] + (u[1] - p[1]) * e + (v[1] - p[1]) * s); } if (f){ x.fillStyle = f; x.fill(); } if (st){ x.strokeStyle = st; x.lineWidth = w; x.stroke(); } }
    function soma(x, Y, b, n){ var col = n ? "#6f56b8" : "#8466cc", a = XA - 0.17, R = 0.205, g = b < 0 ? 1 : -1; Y.ombre(x, a, b, 0.19, 0.24);
      [[-0.17, -0.06, 0.10], [-0.14, 0.12 * g, 0.04], [0.00, -0.22 * g, 0.10], [-0.06, 0.02, 0.24], [0.08, -0.16 * g, 0.20]].forEach(function(q){ var m = [a + q[0], b + q[1], ZC + q[2]], e1 = [a + q[0] * 1.75, b + q[1] * 1.6 + 0.05, ZC + q[2] * 1.5], e2 = [a + q[0] * 1.6 + 0.05, b + q[1] * 1.75 - 0.04, ZC + q[2] * 1.7 + 0.02]; Y.tige(x, [a + q[0] * 0.3, b + q[1] * 0.3, ZC + q[2] * 0.3], m, 0.088, col); Y.tige(x, m, e1, 0.042, col); Y.tige(x, m, e2, 0.036, col); });
      var p = Y.I(a, b, ZC + 0.01), r = R * Y.S; D.disc(x, p[0], p[1], r, D.rad(x, p[0] - r * 0.35, p[1] - r * 0.45, r * 0.05, r * 1.5, [[0, D.shade(col, 0.50)], [0.45, D.shade(col, 0.06)], [1, D.shade(col, -0.45)]])); x.save(); x.globalAlpha *= 0.92; D.disc(x, p[0] + r * 0.06, p[1] + r * 0.08, r * 0.46, D.rad(x, p[0] - r * 0.1, p[1] - r * 0.1, 0, r * 0.6, [[0, n ? "#a68fe6" : "#c9b8f2"], [1, n ? "#5a44a4" : "#7155c0"]])); D.disc(x, p[0] + r * 0.14, p[1] + r * 0.14, r * 0.15, n ? "#3a2a78" : "#4d3596"); x.restore(); }
    /* muscle : faisceau de trois fibres striées, couché dans l'axe du nerf ; u = contraction */
    function muscle(x, Y, b, u, n){ var C = n ? "#b04a42" : "#d4574e", l = 0.34 * (1 - 0.24 * u), R = 0.108 * (1 + 0.20 * u); Y.ombre(x, AM + l * 0.5, b, 0.22, 0.24); if (u > 0.02) eclat(x, Y.I(AM + l / 2, b, 0.2), Y.S * 0.52, u);
      [[b - R * 0.95, R + 0.01], [b, R * 2.62], [b + R * 0.95, R + 0.01]].forEach(function(q){ var P = [[AM, R * 0.72], [AM + 0.03, R]], i; P.push([AM + l, R]); revol(x, Y, P, q[0], q[1], C); var N2 = 7; for (i = 1; i < N2; i++){ var a = AM + 0.02 + (l - 0.02) * i / N2; demi(x, Y, a, q[0], q[1], R, "rgba(110,16,16,.42)", 1.5); } cercle(x, Y, AM + l, q[0], q[1], R, n ? "#c9685f" : "#eb9a90", n ? "#7c2b26" : "#a83a33", 1.2); for (i = 0; i < 7; i++){ var t = i * 1.047, k0 = i < 6 ? 0.56 : 0; cercle(x, Y, AM + l, q[0] + Math.cos(t) * R * k0, q[1] + Math.sin(t) * R * k0, R * 0.20, n ? "#8f332d" : "#c2483f"); } }); }
    /* moitié visible d'un cercle vertical : strie transversale */
    function demi(x, Y, a, b, z, r, col, w){ var p = Y.I(a, b, z), ea = Y.I(a + 1, b, z), i, L0 = [], best = null; for (i = 0; i <= 40; i++){ var t = i / 40 * 6.2832, q = Y.I(a, b + r * Math.cos(t), z + r * Math.sin(t)); L0.push([q, (q[0] - p[0]) * (ea[0] - p[0]) + (q[1] - p[1]) * (ea[1] - p[1])]); } var run = []; L0.concat(L0).forEach(function(q){ if (q[1] > 0) run.push(q[0]); else { if (!best || run.length > best.length) best = run; run = []; } }); if (best && best.length > 1) D.line(x, best, col, w); }
    function bout(x, Y, b, n){ var col = n ? "#6f56b8" : VI; [[-0.09, 0.16], [0, 0.34], [0.09, 0.14]].forEach(function(q){ Y.tige(x, [XB - 0.02, b, ZC], [AM - 0.01, b + q[0], q[1]], 0.040, col); }); }
    function regle(x, Y, n){ var b0 = 0.50, b1 = 0.70, l = +L.value, i, m; Y.boite(x, XA - 0.04, b0, 0, XB - XA + 0.08, b1 - b0, 0.02, n ? "#8d7a4a" : "#ffe6a6"); for (i = 0; i <= 10; i++){ var a = XA + (XB - XA) * i / 10, p = Y.I(a, b0, 0.021), q = Y.I(a, b0 + (i % 5 ? 0.045 : 0.07), 0.021); D.line(x, [p, q], n ? "#fff3d0" : "#5b4310", i % 5 ? 1 : 1.8); } m = Y.I(1, 0, 0); var o = Y.I(0, 0, 0);
      [[0, "0"], [0.5, D.nz(l / 2, 2)], [1, D.nz(l, 1) + " m"]].forEach(function(z){ Y.plan(x, [XA + (XB - XA) * z[0] + (z[0] === 1 ? -0.07 : z[0] ? 0 : 0.04), b0 + 0.128, 0.021], [0.01, 0, 0], [0, 0.01, 0], function(w){ w.font = "800 11px Mulish, system-ui, sans-serif"; w.textAlign = "center"; w.textBaseline = "middle"; w.fillStyle = n ? "#fff3d0" : "#5b4310"; w.fillText(z[1], 0, 0); }); }); }
    function eclat(ctx, p, r, al){ D.disc(ctx, p[0], p[1], r, D.rad(ctx, p[0], p[1], 1, r, [[0, "rgba(255,70,45," + 0.75 * al + ")"], [0.45, "rgba(255,80,50," + 0.34 * al + ")"], [1, "rgba(255,80,50,0)"]])); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), n = D.dk(ctx), a = ta(), b = tb(), rap = vMy(d.value) / vUnmy(d.value), fa = D.clamp(cm / a, 0, 1), fb = D.clamp(cm / b, 0, 1), i, vb = !on || t >= 6.6, va = !on || t >= 13.4, plein = on && t >= 17;
      Q.fond(ctx, c.W, c.H); if (on && !h[1]) titre2(ctx, W, ["Fibre nue ou gainée :", "laquelle est plus rapide ?"], D.u(t, 0, 0.3)); else if (on) Q.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3)); else Q.head(ctx, W, [["Avec la gaine : ", 0], [D.fx(rap, 0) + " fois plus vite", JT]], [ms(b) + " au lieu de " + ms(a) + " pour " + D.nz(L.value, 1) + " m"]);
      Y0 = mob ? 410 : 448; var SS = Math.min((W - 10) / 3.66, 138), Y = Q.cadre(SS, W / 2 - SS * 0.035, mob ? 230 : 264, n, orb, [[A0, B0, 0.62], [A1, B0, 0.4], [A0, B1, 0.3], [A1, B1, -0.2], [A0, B1, -0.2], [A1, B0, -0.2]], W, 84, Y0 - 6), I3 = Y.I, cle = d.value + "/" + L.value;
      var ca = fa >= 1 ? D.u(cm - a + (on || !jeu ? 0 : 0), -1, 0) : 0, cb = fb >= 1 ? 1 : 0;
      Q.scene(ctx, function(){ var r1 = rA(), r2 = rM();
        Q.calque(mem, ctx, W, H, "f" + cle, function(x){ Y.socle(x, A0, A1, B0, B1, {sol: n ? "#3a3048" : "#f7e7e1", ep: 0.14}); regle(x, Y, n); [[BN, r1], [BM, r2]].forEach(function(z){ x.save(); x.filter = "blur(3px)"; Y.poly(x, [[XA, z[0] - z[1] * 0.4, 0.002], [XB + 0.05, z[0] - z[1] * 0.4, 0.002], [XB + 0.05, z[0] + z[1] * 1.5, 0.002], [XA, z[0] + z[1] * 1.5, 0.002]], "#3a1c30", n ? 0.5 : 0.20); x.restore(); }); soma(x, Y, BN, n); revol(x, Y, [[XA - 0.06, r1 * 1.9], [XA + 0.03, r1 * 1.15], [XA + 0.08, r1], [XB, r1]], BN, ZC, n ? "#7d65c6" : "#9a80dd"); bout(x, Y, BN, n); });
        /* message dans la fibre nue : il avance sans saut */
        if (cm > 0 && fa < 1){ var pa = XA + (XB - XA) * fa, lo = Math.max(XA, pa - 0.16); revol(ctx, Y, [[lo, r1 * 1.02], [pa, r1 * 1.06]], BN, ZC, "#ef5a4c"); eclat(ctx, I3(pa - 0.04, BN, ZC), Y.S * 0.24, 1); } muscle(ctx, Y, BN, ca, n);
        Q.calque(mem2, ctx, W, H, "g" + cle, function(x){ soma(x, Y, BM, n); var j, e = SG * 0.14; revol(x, Y, [[XA - 0.06, r1 * 1.9], [XA + 0.03, r1]], BM, ZC, n ? "#7d65c6" : "#9a80dd"); for (j = 0; j < N; j++){ var s0 = XA + SG * j + e, s1 = XA + SG * (j + 1) - e; revol(x, Y, [[s0 - 2 * e - 0.01, r1], [s0 + 0.01, r1]], BM, ZC, n ? "#7d65c6" : "#9a80dd"); revol(x, Y, [[s0, r2 * 0.74], [s0 + 0.018, r2 * 0.93], [s0 + 0.04, r2], [s1 - 0.03, r2], [s1 - 0.01, r2 * 0.95], [s1, r2 * 0.86]], BM, ZC, n ? "#c49a3c" : JA); cercle(x, Y, s1, BM, ZC, r2 * 0.86, n ? "#d9b765" : "#fbe3a4"); [0.76, 0.66, 0.56].forEach(function(q){ cercle(x, Y, s1, BM, ZC, Math.max(r1, r2 * q), null, n ? "#8a6a22" : "#c48f22", 1.1); }); cercle(x, Y, s1, BM, ZC, r1, n ? "#5b45a0" : "#7f66c9"); } revol(x, Y, [[XB - e, r1], [XB, r1]], BM, ZC, n ? "#7d65c6" : "#9a80dd"); bout(x, Y, BM, n); });
        /* message dans la fibre gainée : il se recrée à un nœud, puis saute au suivant */
        if (cm > 0 && fb < 1){ var z = fb * N, j = Math.floor(z), u = z - j, x0 = XA + SG * j, e = SG * 0.14, al = 1 - D.u(u, 0.45, 0.95), w = D.ease(D.u(u, 0.25, 1)), K = [], m; function noeud(q, al2){ if (al2 <= 0.02) return; ctx.save(); ctx.globalAlpha *= al2; revol(ctx, Y, [[Math.max(XA, q - e), r1 * 1.05], [q + e * 0.9, r1 * 1.05]], BM, ZC, "#ef5a4c"); ctx.restore(); eclat(ctx, I3(q, BM, ZC), Y.S * 0.26, al2); } noeud(x0, al); noeud(x0 + SG, D.u(u, 0.85, 1));
          for (m = 0; m <= 20; m++) K.push(I3(x0 + SG * m / 20, BM, ZC + r2 * 0.6 + 0.30 * 4 * (m / 20) * (1 - m / 20))); D.line(ctx, K, "rgba(224,56,47,.55)", 2, [5, 4]); var pw = I3(x0 + SG * w, BM, ZC + r2 * 0.6 + 0.30 * 4 * w * (1 - w)); D.disc(ctx, pw[0], pw[1], Y.S * 0.072, "#ffffff"); D.disc(ctx, pw[0], pw[1], Y.S * 0.054, RO); } muscle(ctx, Y, BM, cb, n); });
      /* étiquettes : nom et chronomètre de chaque fibre */
      var s = mob ? 14 : 15.5, pn = I3(0.34, BN, ZC + 0.08), pm = I3(-0.42, BM, ZC - 0.14), tn = cm >= a - 1e-6 ? ms(a) : D.fx(Math.min(cm, a), 0) + " ms…", tm = cm >= b - 1e-6 ? ms(b) : (b < 10 ? D.fx(cm, 1) : D.fx(cm, 0)) + " ms…", yn = Math.max(112, pn[1] - Y.S * (mob ? 0.60 : 0.56)), ym = Math.min(Y0 - (mob ? 46 : 42), pm[1] + Y.S * 0.88);
      Q.tag(ctx, W - 66, yn, [["fibre nue", VT, s], [tn, null, s]], pn[0], pn[1], W); Q.tag(ctx, mob ? 62 : 78, ym, [["avec myéline", JT, s], [tm, null, s]], pm[0], pm[1], W); if (!SFA.studio && !on) orb.conseil(ctx, W - 92, Y0 - 18, T0);
      /* carte : distance parcourue en fonction du temps */
      Q.carte(ctx, 12, Y0, W - 24, H - Y0 - 12); var tx = D.nice(a / 5), X1 = [], q; for (q = 0; q <= a * 1.06; q += tx) X1.push([q, q ? D.nz(q, tx < 1 ? 1 : 0) : null]); var l = +L.value, A = G.A = D.plot(ctx, {L: 58, R: W - 34, T: Y0 + 36, B: H - 50, x0: 0, x1: a * 1.08, y0: 0, y1: l * 1.08, xt: X1, yt: [[0, "0"], [l / 2, D.nz(l / 2, 2)], [l, D.nz(l, 1)]]});
      D.T(ctx, "distance (m)", 26, Y0 + 16, {s: 13, w: 700, c: D.MUT, a: "left"}); D.T(ctx, "temps (ms)", A.R + 6, A.B + 25, {s: 13, w: 700, c: D.MUT, a: "right"}); var ea = plein || !on && !jeu ? a : Math.min(cm, a), eb = plein || !on && !jeu ? b : Math.min(cm, b);
      if (ea > 0){ D.line(ctx, [[A.X(0), A.Y(0)], [A.X(ea), A.Y(l * ea / a)]], VT, 3.6); D.line(ctx, [[A.X(0), A.Y(0)], [A.X(eb), A.Y(l * eb / b)]], n ? "#f0bf4c" : "#d98e12", 3.6); }
      if (eb >= b) D.T(ctx, "avec myéline : " + ms(b), A.X(b) + 9, A.Y(l) + 1, {s: 14.5, w: 800, c: JT, a: "left"}); if (ea >= a) D.T(ctx, "nue : " + ms(a), A.X(a) - 12, A.Y(l * 0.24), {s: 14.5, w: 800, c: VT, a: "right", halo: X_halo(ctx)});
      var px = A.X(Math.min(cm, a)), py = A.Y(l * Math.min(cm, a) / a); if (py < A.B - 9) D.line(ctx, [[px, py], [px, A.B]], D.MUT, 1.4, [4, 4]); if (!on && !drag && px > A.L + 18) D.appel(ctx, px, py, 8, RO, T0); D.dot(ctx, px, py, RO, 6.5); if (cm > 0 && fb < 1) D.disc(ctx, px, A.Y(l * fb), 5, RO);
      V.end();
      ro.set(0, va ? D.nz(vUnmy(d.value), 1) + " m/s" : "?"); ro.set(1, vb ? D.nz(vMy(d.value), 0) + " m/s" : "?"); ro.set(2, va ? ms(a) : "?"); ro.set(3, vb ? ms(b) : "?");
      nt(!vb ? "Deux fibres de 10 µm, longues de 1 m, stimulées au même instant. Le film est très ralenti." : !va ? "Fibre myélinisée : t = d / v = 1 m / 60 m/s ≈ 17 ms. La fibre nue n'est pas encore arrivée." : "Fibre myélinisée : " + D.nz(vMy(d.value), 0) + " m/s. Fibre nue : " + D.nz(vUnmy(d.value), 1) + " m/s. À diamètre égal, la myéline multiplie la vitesse par " + D.fx(rap, 0) + ". Le film ralentit pendant les sauts ; le chronomètre donne les vrais temps.", va ? "ok" : ""); }
    function X_halo(ctx){ return D.dk(ctx) ? "#16243a" : "#ffffff"; }
    k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else if (jeu){ ph += dt; var a = ta(), b = tb(); cm = ph < 3.2 ? b * D.u(ph, 0.2, 3.2) : D.lerp(b, a, D.u(ph, 3.4, 6.8)); if (ph > 10) ph = 0; } render(); }).play(); drive(0);
  }
});
})();
/* </v8 b5-c01-myeline> */

/* ---------- période réfractaire ---------- */
function thr2(dt){ return dt < 2 ? Infinity : 15 + 60 * Math.exp(-(dt - 2) / 2); }   /* seuil du 2e stimulus (mV) */
/* <v8 b5-c01-refractaire> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : deux stimuli sur la même courbe ; le seuil redescend après le premier signal, le second doit l'atteindre ; les canaux Na⁺ dessous */
var M = D.M, H = 620;
SFA.sim({
  id: "b5-c01-refractaire", ch: "c01", tag: "Courbe",
  titre: "Deux stimuli : période réfractaire",
  resume: "Deux stimuli à la suite : pendant 2 ms, aucun second signal n'est possible ; juste après, il faut stimuler plus fort.",
  but: "Glisse le point orange : vers la droite, tu fais attendre le deuxième stimulus ; vers le haut, tu le rends plus fort. Un second potentiel d'action part seulement si la flèche orange atteint la courbe verte du seuil. Regarde dessous l'état des canaux Na⁺.",
  aRetenir: "Juste après un potentiel d'action, les canaux Na⁺ sont inactivés : période réfractaire absolue (≈ 2 ms ici), aucun stimulus ne déclenche de PA. Ensuite vient la période réfractaire relative : il faut un stimulus plus fort que d'habitude. Cela impose une fréquence maximale (≈ 1/2 ms = 500 Hz) et force l'influx à avancer dans un seul sens.",
  piege: "La période réfractaire n'est pas de la fatigue du neurone : c'est l'état des canaux ioniques juste après le PA. Modèle simplifié, valeurs d'exemple.",
  build: function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 25, T0 = 0, G = {}, drag = 0, tt = 10, ph = 0, chg = -9, X1 = 10.4, X0 = -1.35, TC = 0.15, NC = 6;
    var dt = k.slider("Écart Δt entre les deux stimuli", 0.5, 8, 0.1, 3, "ms", stop), I2 = k.slider("Intensité du 2e stimulus", 10, 60, 1, 30, "mV", stop);
    k.button("▶ Rejouer la courbe", function(){ demo.stop(); ph = 0; chg = -9; }, true);
    var demo = D.demo(k, function(){ drive(0); }), ro = k.readouts(["Seuil du 2e stimulus", "Second signal ?", "Canaux Na⁺ prêts au 2e stimulus", "Fréquence maximale"]), nt = D.note(k);
    function stop(){ demo.stop(); chg = T0; }
    function pret(s){ return s < 2 ? 0 : 1 - Math.exp(-(s - 2) / 2); }
    /* potentiel au temps t : premier signal à 0 (40 mV), second stimulus à d, de i mV */
    function base(t){ return t < 0 ? REST : t < TC ? REST + 40 * t / 0.4 : ap(t - TC); }
    function pot(t, d, i, th){ var b = base(t); if (t < d) return b; var s = t - d, b0 = base(d), tip = REST + i, vs = REST + th; if (d < 2) return b + 0.35 * Math.min(i, 14) * (s < 0.4 ? s / 0.4 : Math.exp(-(s - 0.4) / 2));
      if (i < th) return s < 0.4 ? D.lerp(b0, tip, s / 0.4) : REST + i * Math.exp(-(s - 0.4) / 2); var sc = 0.4 * (vs - b0) / (tip - b0); if (s < sc) return D.lerp(b0, tip, s / 0.4); s -= sc; return s < 0.7 ? vs + (40 - vs) * Math.sin(Math.PI / 2 * s / 0.7) : ap(s); }
    function seg(u, d){ u = D.clamp(u, 0, 1); return u < 0.45 ? D.lerp(-0.3, d, u / 0.45) : u < 0.55 ? d : D.lerp(d, X1, (u - 0.55) / 0.45); }      /* la trace s'arrête un instant au second stimulus */
    function drive(t){ var d = D.lerp(1, 3, D.ease(D.u(t, 6.4, 7.2))), i = D.lerp(30, 60, D.ease(D.u(t, 12.4, 13.2))); dt.set(Math.round(d * 10) / 10); I2.set(Math.round(i)); tt = t < 6.4 ? seg((t - 0.3) / 3.6, 1) : t < 12.4 ? seg((t - 7.4) / 2.8, 3) : seg((t - 13.4) / 2.8, 3); }
    var TI = [[0, null], [3.1, [["1 ms après : ", 0], ["rien", "RO"]], ["les canaux Na⁺ sont encore bloqués"]], [6.4, "On attend 3 ms"], [9.9, [["Encore ", 0], ["trop faible", "RO"]], ["il faut 51 mV, ce stimulus en fait 30", "il faut 51 mV, il en fait 30"]], [12.4, "On stimule plus fort : 60 mV"],
      [15.5, [["Un second signal ", 0], ["part", "RO"]], ["une partie des canaux Na⁺ est de nouveau prête", "des canaux Na⁺ sont de nouveau prêts"]], [18.5, [["Oui, après ", 0], ["2 ms de pause", "RO"]], ["donc 500 messages par seconde au plus"]]];
    c.pointer(function(type, q){ var p = V.pt(q), A = G.A, h = G.h && Math.hypot(p.x - G.h[0], p.y - G.h[1]) < 26, z = A && p.x > A.L - 10 && p.x < A.R + 12 && p.y > A.T - 14 && p.y < A.B + 22; if (type === "move"){ c.cv.style.cursor = h ? "move" : z ? "ew-resize" : "default"; return; }
      if (type === "down") drag = h || z && Math.abs(p.x - G.h[0]) < 16 ? 1 : z ? 2 : 0; if (drag && (type === "down" || type === "drag")){ demo.stop(); if (drag === 1){ dt.set(D.clamp(Math.round(A.ix(p.x) * 10) / 10, 0.5, 8)); I2.set(D.clamp(Math.round(A.iy(p.y) - REST), 10, 60)); chg = T0; } else { tt = D.clamp(A.ix(p.x), 0, X1); ph = -3; } } if (type === "up") drag = 0; });
    /* ---- membrane au trait ---- */
    var rnd = B5.rng(5), ION = [], z; for (z = 0; z < 26; z++) ION.push([rnd(), rnd(), rnd() * 6.28]);
    function lipides(ctx, x0, x1, y, trous){ var B = [x0 - 23].concat(trous, [x1 + 23]), i, j; for (i = 0; i < B.length - 1; i++){ var a = B[i] + 23, f = B[i + 1] - 23 - a, n = Math.floor((f + 2) / 10.4); for (j = 0; j < n; j++){ var x = a + f / 2 + (j - (n - 1) / 2) * 10.4; [-1, 1].forEach(function(s){ M.line(ctx, [[x - 2, y + s * 11], [x - 2.4, y + s * 2.5]], "CL", 1.3); M.line(ctx, [[x + 2, y + s * 11], [x + 2.4, y + s * 2.5]], "CL", 1.3); M.cercle(ctx, x, y + s * 15, 4, "GR", 1.2, true); }); } } }
    function canal(ctx, x, y, o, bl){ var g = 2 + 6 * o, col = bl ? "RO" : "VE"; D.raw(ctx, function(){ [-1, 1].forEach(function(s){ ctx.beginPath(); ctx.moveTo(x + s * g, y - 19); ctx.bezierCurveTo(x + s * (g + 2), y - 27, x + s * (g + 13), y - 27, x + s * (g + 13), y - 14); ctx.bezierCurveTo(x + s * (g + 11), y - 4, x + s * (g + 11), y + 4, x + s * (g + 13), y + 14); ctx.bezierCurveTo(x + s * (g + 13), y + 27, x + s * (g + 2), y + 27, x + s * g, y + 19); ctx.closePath(); ctx.fillStyle = M.col(ctx, M.pale(ctx, col, 0.80)); ctx.fill(); ctx.strokeStyle = M.col(ctx, col); ctx.lineWidth = 1.7; ctx.stroke(); }); });
      if (bl){ M.line(ctx, [[x + 14, y + 20], [x + 15, y + 31], [x + 5, y + 31]], "RO", 1.6); M.pt(ctx, x, y + 25, "RO", 6); } else if (o < 0.12) M.line(ctx, [[x - 2, y + 14], [x + 2, y + 14]], col, 3); }
    function titre2(ctx, W, L, al){ var s = W < 420 ? 25 : 29; ctx.save(); ctx.globalAlpha *= al; L.forEach(function(z, i){ M.T(ctx, z, 20, 31 + i * 32, {s: s, st: "b"}); }); ctx.restore(); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), d = +dt.value, i2 = +I2.value, th = thr2(d), ab = d < 2, ok = !ab && i2 >= th, i, x, fin = on && t >= 18.5, vu = !on || t >= 3.1 && t < 6.4 || t >= 9.9 && t < 12.4 || t >= 15.5; M.page(ctx, c.W, H);
      if (on && !h[1]) titre2(ctx, W, ["Deux stimuli de suite :", "deux messages nerveux ?"], D.u(t, 0, 0.3)); else if (on) M.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3)); else M.head(ctx, W, ab ? [["Trop tôt : ", 0], ["aucun signal", "RO"]] : ok ? [["Un second signal ", 0], ["part", "RO"]] : [["Trop faible : ", 0], ["rien ne part", "RO"]], ab ? ["pendant 2 ms, les canaux Na⁺ sont bloqués"] : ok ? ["la flèche orange atteint le seuil"] : ["la flèche orange n'atteint pas le seuil"]);
      /* formule : comparaison, puis fréquence maximale */
      var s = mob ? 30 : 35, ye = 122; if (fin) M.eq(ctx, ["*f*_{max} = ", {f: ["1", ["0,002 s", "RO"]]}, " = 500 Hz"], W / 2, ye, {s: s, mx: W - 36}); else if (ab) M.eq(ctx, ["Δ*t* = " + D.nz(d, 1) + " ms", vu ? [" < 2 ms", "RO"] : ""], W / 2, ye, {s: s, mx: W - 36}); else M.eq(ctx, vu ? [[i2 + " mV", "OR"], ok ? " ≥ " : " < ", [D.fx(th, 0) + " mV", "VE"]] : [[i2 + " mV", "OR"], "  ?  ", [D.fx(th, 0) + " mV", "VE"]], W / 2, ye, {s: s, mx: W - 36});
      /* ---- courbe ---- */
      var A = G.A = {L: 58, R: W - 30, T: 172, B: 384}; A.X = function(v){ return A.L + (v - X0) / (X1 - X0) * (A.R - A.L); }; A.Y = function(v){ return A.B - (v + 90) / 140 * (A.B - A.T); }; A.ix = function(p){ return X0 + (p - A.L) / (A.R - A.L) * (X1 - X0); }; A.iy = function(p){ return -90 + (A.B - p) / (A.B - A.T) * 140; };
      M.zone(ctx, function(x){ x.rect(A.X(0), A.T, A.X(2) - A.X(0), A.B - A.T); }, "RO", 0.13); M.fl(ctx, A.L, A.B, A.R + 14, A.B, "EN", 1.3, 9); M.fl(ctx, A.L, A.B, A.L, A.T - 14, "EN", 1.3, 9); M.T(ctx, "*V* (mV)", A.L + 9, A.T - 11, {s: 16}); M.T(ctx, "*t* (ms)", A.R + 14, A.B + 34, {s: 16, a: "right"});
      for (i = 0; i <= 10; i += 2){ x = A.X(i); M.line(ctx, [[x, A.B - 3.5], [x, A.B + 3.5]], "EN", 1.2); M.T(ctx, String(i), x, A.B + 16, {s: 15, c: "GR", a: "center"}); } [[40, "+40"], [0, "0"], [-70, "−70"]].forEach(function(q){ M.line(ctx, [[A.L - 3.5, A.Y(q[0])], [A.L + 3.5, A.Y(q[0])]], "EN", 1.2); M.T(ctx, q[1], A.L - 9, A.Y(q[0]), {s: 15, c: "GR", a: "right"}); });
      M.line(ctx, [[A.L, A.Y(REST)], [A.R, A.Y(REST)]], "CL", 1.2, [3, 4]);
      /* seuil du second stimulus : redescend après 2 ms */
      var P = [], lim = ok ? d : X1, v; for (v = 2; v <= X1; v += 0.05) P.push([v, A.Y(REST + thr2(v))]); M.line(ctx, P.filter(function(q){ return q[0] <= lim + 0.05; }).map(function(q){ return [A.X(q[0]), q[1]]; }), "VE", 2.4, [7, 5]); if (ok) M.line(ctx, P.filter(function(q){ return q[0] >= lim; }).map(function(q){ return [A.X(q[0]), q[1]]; }), M.pale(ctx, "VE", 0.6), 1.6, [4, 5]); M.T(ctx, "seuil", A.X(ok && d > 5.5 ? 2.9 : 8.6), A.Y(ok && d > 5.5 ? 6 : REST + thr2(8.6)) - 13, {s: 16, c: "VE", a: "center", st: "i"});
      M.T(ctx, "2 ms", A.X(1), A.B - 13, {s: fin ? 18 : 15, c: "RO", a: "center"});
      /* stimuli */
      M.fl(ctx, A.X(0), A.Y(REST), A.X(0), A.Y(-30), "OR", 3.2, 11); M.T(ctx, "1^{er}", A.X(0) - 6, A.Y(-44), {s: 16, c: "OR", a: "right"});
      /* potentiel */
      var Z = []; for (v = X0; v <= Math.min(tt, X1) + 1e-6; v += 0.03) Z.push([A.X(v), A.Y(pot(v, d, i2, th))]); if (Z.length > 1) M.line(ctx, Z, "BL", 3); var hx = A.X(d), hy = A.Y(REST + i2); G.h = [hx, hy]; M.line(ctx, [[hx, A.Y(REST)], [hx, hy + 9]], "OR", 3.2); M.poi(ctx, hx, hy, "OR", 7.5, on || drag ? null : T0); var cot = !ab && d <= 4; M.T(ctx, "2^{e}", hx + (cot ? -7 : 0), cot ? A.Y(-48) : hy - 20, {s: 16, c: "OR", a: cot ? "right" : "center"}); if (tt < X1 - 0.02 && Z.length) M.pt(ctx, Z[Z.length - 1][0], Z[Z.length - 1][1], "BL", 5);
      if (ok && vu && !fin) M.T(ctx, "2^{e} signal", A.X(d + 1.1), A.T - 4, {s: 17, c: "BL", a: "center", st: "i"});
      /* ---- canaux Na⁺ : état suivi jusqu'au second stimulus, puis arrêté à cet instant ---- */
      NC = mob ? 5 : 6; var ym = 482, x0 = 20, x1 = W - 20, gap = (x1 - x0) / NC, apres = tt >= d, ts = Math.min(tt, d), fr = pret(ts - TC), ouv1 = ts >= TC && ts < TC + 0.7 && ts < d, nr = ts < TC ? NC : Math.round(fr * NC), TR = [], ordre = [2, 4, 0, 5, 1, 3].filter(function(q){ return q < NC; }); for (i = 0; i < NC; i++) TR.push(x0 + gap * (i + 0.5)); lipides(ctx, x0, x1, ym, TR);
      for (i = 0; i < ION.length - (mob ? 9 : 0); i++) M.cercle(ctx, x0 + 6 + (i + 0.15 + 0.7 * ION[i][0]) / (mob ? 17 : 26) * (x1 - x0 - 44) + 3 * Math.sin(T0 * 1.2 + ION[i][2]), ym - 37 - ION[i][1] * 15 + 2 * Math.cos(T0 * 1.5 + ION[i][2]), 3, "BL", 1.6, true); M.T(ctx, "Na⁺", x1, ym - 44, {s: 16, c: "BL", a: "right"});
      TR.forEach(function(q, j){ var pr = ordre.indexOf(j) < nr, o = ouv1 ? 1 : pr && apres && ok ? 1 : 0; canal(ctx, q, ym, o, !o && !pr); if (o) for (var m = 0; m < 3; m++){ var f = (T0 * 0.8 + m / 3 + j * 0.21) % 1; M.pt(ctx, q, ym - 30 + f * 66, "BL", 3.2); } });
      M.T(ctx, apres && !vu ? "et au 2^{e} stimulus ?" : apres ? (ab ? "au 2^{e} stimulus : canaux Na⁺ bloqués" : ok ? "au 2^{e} stimulus : les canaux prêts s'ouvrent" : "au 2^{e} stimulus : " + nr + " canaux sur " + NC + " prêts") : ts < TC ? "canaux Na⁺ fermés, prêts à s'ouvrir" : ouv1 ? "1^{er} signal : les canaux Na⁺ s'ouvrent" : fr <= 0 ? "puis ils se bloquent" : "ils redeviennent prêts, un à un", W / 2, 540, {s: 17, a: "center", st: "i", mx: W - 32});
      M.leg(ctx, W, 585, [["*V* : potentiel", "BL"], ["stimulus", "OR"], ["seuil", "VE"], ["aucun signal possible", "RO"]], mob ? 15 : 16); V.end();
      ro.set(0, !vu ? "?" : ab ? "aucun ne suffit" : D.fx(th, 0) + " mV"); ro.set(1, !vu ? "?" : ok ? "oui" : "non"); ro.set(2, !vu ? "?" : D.fx(100 * pret(d - TC), 0) + " %"); ro.set(3, on && t < 18.5 ? "?" : "≈ 500 Hz");
      if (!vu) nt("Le premier stimulus déclenche un signal. Le second arrive " + D.nz(d, 1) + " ms plus tard."); else if (ab) nt("Période réfractaire absolue (moins de 2 ms) : les canaux Na⁺ sont inactivés. Quelle que soit l'intensité, pas de second potentiel d'action.", "warn"); else if (ok) nt("Période réfractaire relative : le seuil vaut " + D.fx(th, 0) + " mV à cet instant, ton stimulus de " + i2 + " mV l'atteint, un second potentiel d'action part.", "ok"); else nt("Période réfractaire relative : le seuil est encore relevé à " + D.fx(th, 0) + " mV (15 mV au repos). Ton stimulus de " + i2 + " mV est trop faible : attends, ou stimule plus fort.", "warn"); }
    k.draw(render); k.loop(function(){ var e = tick(); T0 += e; if (demo.on){ demo.t += e; if (demo.t > TF) demo.t = 0; drive(demo.t); } else if (drag === 2) 0; else if (T0 - chg < 0.5){ tt = X1; ph = 0; } else { ph += e; if (ph > 6.5) ph = 0; if (ph >= 0) tt = seg(ph / 3.2, +dt.value); } render(); }).play(); drive(0);
  }
});
})();
/* </v8 b5-c01-refractaire> */

/* ---------- anesthésique local / sclérose en plaques ---------- */
SFA.sim({
  id: "b5-c01-blocage", ch: "c01", tag: "Santé",
  titre: "Quand l'influx est bloqué : anesthésique et sclérose en plaques",
  resume: "Canaux Na⁺ bloqués ou myéline abîmée → influx affaibli, ralenti ou arrêté.",
  but: "Choisis la cause. Augmente l'atteinte et observe l'amplitude du potentiel d'action dans la zone touchée, le temps de trajet vers l'encéphale et le moment où le signal n'arrive plus (douleur supprimée ou perte de fonction).",
  aRetenir: "Un anesthésique local bloque les canaux Na⁺ : sans entrée de Na⁺, pas de dépolarisation, donc pas de PA, donc pas de message de douleur. Dans la sclérose en plaques, la myéline est détruite par plaques : l'influx ralentit puis se bloque.",
  piege: "L'anesthésique ne « supprime pas la douleur » : il empêche le message de partir. Le récepteur de douleur est stimulé, mais aucun PA n'arrive à l'encéphale. Modèle très simplifié, valeurs indicatives.",
  build: function(k, S){
    var c = k.canvas(280), pal = S.draw.palette;
    var cause = k.seg("Cause", [["an", "Anesthésique local"], ["ms", "Sclérose en plaques"]], "an");
    var a = k.slider("Atteinte (dose d'anesthésique ou fibre démyélinisée)", 0, 100, 5, 0, "%");
    var ro = k.readouts(["Atteinte", "Amplitude du PA", "Temps de trajet", "Message arrivé ?"]);
    var nt = k.note("", "");
    k.draw(function(){
      c.clear();
      var ctx = c.ctx, an = cause.value === "an", v = a.value;
      var x0 = 30, x1 = c.W - 30, W = x1 - x0;
      var b, amp, time, ok, lab;
      var vm = vMy(10), Ltot = 1;                 /* fibre de 10 µm, trajet de 1 m */
      if (an){
        var C = v / 100 * 12; b = C / (C + 1.5); amp = 110 * (1 - b); ok = amp >= 15;
        time = ok ? Ltot / vm * (1 + 0.1 * b / (1 - b + 0.05)) : Infinity; lab = S.fmt(100 * b, 0) + " % des canaux Na⁺ bloqués";
      } else {
        var x = v / 100; b = x; amp = 110; ok = x < 0.8;
        time = ok ? Ltot / vm * (1 + x * (1 / 0.35 - 1)) : Infinity; lab = S.fmt(100 * x, 0) + " % de la fibre démyélinisée";
      }
      S.draw.text(c, "Nocicepteur (peau)  →  fibre sensitive  →  moelle / encéphale", c.W / 2, 22, {size: 13});
      var y = 100;
      ctx.fillStyle = "#c9b8ea"; ctx.fillRect(x0, y - 4, W, 8);
      var n = 12;
      for (var i = 0; i < n; i++){
        var xa = x0 + W * i / n + 3, w = W / n - 8, seg = (i + 0.5) / n, hit = an ? (v > 0 && seg > 0.4 && seg < 0.6) : (seg < b);
        ctx.fillStyle = hit ? (an ? "#e8b4ac" : "#d9dde3") : "#f4c542"; ctx.fillRect(xa, y - 9, w, 18);
        ctx.strokeStyle = hit ? pal.red : "#B45309"; ctx.strokeRect(xa, y - 9, w, 18);
      }
      if (an){ if (v > 0) S.draw.text(c, "zone injectée", x0 + W * 0.5, y + 34, {size: 12, color: pal.red}); }
      else { S.draw.text(c, "manchons de myéline détruits (gris)", x0 + W * 0.3, y + 34, {size: 12, color: pal.grey}); }
      B5.circ(c, x0 - 4, y, 7, pal.red); S.draw.text(c, "stimulus", x0 + 4, y - 26, {align: "left", size: 12, color: pal.red});
      B5.circ(c, x1 + 2, y, 7, ok ? pal.green : pal.grey); S.draw.text(c, ok ? "reçu" : "rien", x1 - 2, y - 26, {align: "right", size: 12, color: ok ? pal.green : pal.grey});
      /* jauge d'amplitude */
      S.draw.text(c, "Amplitude du potentiel d'action dans la zone touchée", x0, 170, {align: "left", size: 12});
      B5.bar(c, x0, 182, W, 16, amp / 110, ok ? pal.violet : pal.red);
      var tx = x0 + W * 15 / 110; S.draw.line(c, tx, 176, tx, 204, pal.red, 1.5, [4, 3]); S.draw.text(c, "minimum pour se propager (15 mV)", tx + 4, 216, {align: "left", size: 12, color: pal.red});
      S.draw.text(c, "temps : " + (isFinite(time) ? S.fmt(time * 1000, 0) + " ms" : "∞"), x0, 250, {align: "left", size: 13, color: pal.ink});
      ro.set(0, lab); ro.set(1, S.fmt(amp, 0) + " mV"); ro.set(2, isFinite(time) ? S.fmt(time * 1000, 0) + " ms" : "pas d'arrivée"); ro.set(3, ok ? "oui" : "non");
      nt.set(ok ? (v === 0 ? "Fibre saine : 17 ms pour 1 m (fibre myélinisée de 10 µm)." : "Le signal passe encore, " + (an ? "avec une marge de sécurité réduite." : "mais il est ralenti.")) : (an ? "Trop de canaux bloqués : l'amplitude (" + S.fmt(amp, 0) + " mV) est sous le minimum, le PA ne se propage plus : pas de douleur ressentie." : "Au moins 80 % de la fibre est démyélinisée : bloc de conduction, perte de la fonction commandée par cette fibre."), ok ? "ok" : "warn");
    });
  }
});
})();
