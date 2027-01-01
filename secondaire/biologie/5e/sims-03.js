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
/* Chapitre 3 · Hormones, rétrocontrôle et glycémie */
(function(){
/* Modèle simplifié glycémie-insuline-glucagon (type « modèle minimal ») : unités arbitraires pour l'insuline.
   G en g/L ; apport par un repas ; insuline sécrétée si G > 1,0 g/L ; glucagon relevé si G < 0,85 g/L. */
var P1 = 0.012, P2 = 0.03, P3 = 1.6e-4, IB = 8, GB = 0.9, NN = 0.12, GAM = 0.008, HH = 1.0, VG = 8;
var EGP = (P1 + P3 * IB / P2) * GB;
function run(meals, res, cap, T, tau, inj, st){
  var G = st[0], I = st[1], X = st[2], A = st[3], out = {G: [], I: [], A: [], X: []};
  for (var t = 0; t < T; t++){
    var Ra = 0;
    for (var m = 0; m < meals.length; m++){ var s = t - meals[m][0]; if (s > 0) Ra += (meals[m][1] * 0.9 / VG) * (s / (tau * tau)) * Math.exp(-s / tau); }
    var sec = cap * (NN * IB + GAM * Math.max(0, G - HH) * 1000);
    var dG = EGP - (P1 + X) * G + Ra + 0.0035 * (A - 1);
    var dX = -P2 * X + P3 * (1 - res) * I;
    var dI = -NN * I + sec + (inj ? inj(t) : 0);
    A += -0.1 * (A - (1 + 6 * Math.max(0, 0.85 - G) / 0.3));
    G = Math.min(Math.max(G + dG, 0.15), 6); X += dX; I = Math.max(I + dI, 0);
    out.G.push(G); out.I.push(I); out.A.push(A); out.X.push(X);
  }
  return out;
}
function gluco(o){
  var res = o.res || 0, cap = o.cap === undefined ? 1 : o.cap, tau = o.tau || 35, base = o.base || 0;
  var pre = run([], res, cap, 3000, tau, function(){ return base; }, [GB, IB * cap + (base / NN), P3 * (1 - res) * (IB * cap + base / NN) / P2, 1]);
  var l = pre.G.length - 1;
  return run(o.meals || [], res, cap, o.T || 480, tau, o.inj, [pre.G[l], pre.I[l], pre.X[l], pre.A[l]]);
}
var TAU = {h: 25, m: 35, b: 60};

SFA.sim({
  id: "b5-c03-repas", ch: "c03", tag: "Classique",
  titre: "Un repas : glycémie, insuline et glucagon",
  resume: "Le glucose passe de l'intestin au sang ; le pancréas répond par l'insuline, le foie stocke le glycogène.",
  but: "Choisis la quantité de glucides et le type d'aliment, puis lance le repas : regarde le glucose passer de l'intestin dans le sang, les cellules β du pancréas libérer l'insuline et le foie stocker le glycogène. Glisse sur les courbes pour revenir à un instant. Défi : un repas d'au moins 80 g de glucides dont le pic reste sous 1,4 g/L.",
  aRetenir: "La glycémie (≈ 0,7–1,1 g/L à jeun) est réglée par rétrocontrôle négatif : si elle monte, le pancréas sécrète de l'insuline, qui fait entrer le glucose dans les cellules et stocker le glycogène dans le foie et les muscles ; la glycémie redescend, la sécrétion d'insuline diminue. Si elle baisse trop, le glucagon fait libérer du glucose par le foie.",
  piege: "L'insuline ne fait pas monter la glycémie : elle la fait baisser. Et la sécrétion n'est pas « arrêtée définitivement » : elle s'ajuste en continu. Modèle simplifié, insuline en unités arbitraires ; pour de très gros repas rapides (plus de 100 g), le pic du modèle est exagéré : chez une personne en bonne santé, il dépasse rarement 1,6 à 1,8 g/L.",
  build: function(k, S){
    var c = k.canvas(590), pal = S.draw.palette, D = S.draw;
    var Dg = k.slider("Glucides ingérés", 0, 150, 5, 50, "g", function(){ tm = 0; play = true; });
    var ali = k.seg("Aliment", [["h", "IG élevé (pain blanc, soda)"], ["m", "IG moyen"], ["b", "IG bas (légumineuses)"]], "m", function(){ tm = 0; play = true; });
    var ro = k.readouts(["Pic de glycémie", "Moment du pic", "Retour sous 1,1 g/L", "Pic d'insuline"]);
    var nt = k.note("", "");
    var tm = 0, an = 0, play = true, geo = {}, drag = false, cache = {}, rnd = B5.rng(5), P = [], i;
    for (i = 0; i < 90; i++) P.push({o: rnd(), y: rnd(), u: rnd(), v: rnd()});
    k.button("Lecture / pause", function(){ play = !play; if (play && tm >= 359) tm = 0; }, true);
    k.button("Recommencer le repas", function(){ tm = 0; play = true; });
    var lp = k.loop(function(dt){ an += dt; if (play){ tm += dt * 30; if (tm >= 359){ tm = 359; play = false; } } k.redraw(); }); lp.play();
    c.cv.style.touchAction = "none";
    c.pointer(function(t, p){
      if (t === "down") drag = geo.ax && p.y > geo.gy;
      if (drag && (t === "down" || t === "drag")){ tm = B5.cl(geo.ax.ix(p.x), 0, 359); play = false; }
      if (t === "up") drag = false;
    });
    function model(){
      var key = Dg.value + ali.value; if (cache.key === key) return cache;
      var tau = TAU[ali.value], r = gluco({meals: [[30, Dg.value]], tau: tau, T: 360}), Ra = [], gly = [], gl = 0, upt = [], gut = [], t;
      for (t = 0; t < 360; t++){
        var s = t - 30, ra = s > 0 ? (Dg.value * 0.9 / VG) * (s / (tau * tau)) * Math.exp(-s / tau) : 0;
        Ra.push(ra); gut.push(t < 30 ? 0 : Dg.value * (1 - (1 + s / tau) * Math.exp(-s / tau)));
        var u = Math.max(0, r.X[t] * r.G[t]); upt.push(u); gl += u * VG; gly.push(gl);
      }
      cache = {key: key, r: r, Ra: Ra, gly: gly, upt: upt, gut: gut, RaM: Math.max.apply(null, Ra) || 1, uM: Math.max.apply(null, upt) || 1, IM: Math.max.apply(null, r.I), AM: Math.max.apply(null, r.A), glM: Math.max(gl, 1)};
      return cache;
    }
    k.draw(function(){
      var m = model(), r = m.r, G = r.G, pk = 0, ip = 0, ix = Math.min(359, Math.round(tm));
      for (i = 0; i < G.length; i++) if (G[i] > pk){ pk = G[i]; ip = i; }
      var back = -1; if (pk > 1.1) for (i = ip; i < G.length; i++) if (G[i] <= 1.1){ back = i; break; }
      var g = G[ix], I = r.I[ix], A = r.A[ix], ra = m.Ra[ix] / m.RaM, up = m.upt[ix] / Math.max(m.uM, 1e-9);
      var beta = B5.cl((I - IB) / Math.max(30, m.IM - IB), 0, 1), alpha = B5.cl((A - 1) / 1.5, 0, 1);
      c.clear(); var ctx = c.ctx, W = c.W, H = c.H, sh = 262;
      D.rrect(c, 6, 6, W - 12, sh, 12); var bg = ctx.createLinearGradient(0, 0, 0, sh); bg.addColorStop(0, "#fbf5ee"); bg.addColorStop(1, "#f1f4fa"); ctx.fillStyle = bg; ctx.fill();
      /* vaisseau sanguin */
      var vy = 116, vh = 42, x0 = 16, x1 = W - 16;
      D.rrect(c, x0, vy, x1 - x0, vh, 21); ctx.fillStyle = "#f7cfc8"; ctx.fill(); ctx.strokeStyle = "#d9776b"; ctx.lineWidth = 2.5; ctx.stroke();
      D.text(c, "sang →", x1 - 30, vy + vh - 9, {size: 10.5, color: "#a5463a", weight: 800});
      /* intestin grêle (tube replié) */
      var ix0 = 22, ix1 = Math.max(110, W * 0.36), iyc = 62;
      ctx.save(); ctx.lineCap = "round"; ctx.lineJoin = "round";
      function gutPath(){ ctx.beginPath(); for (var q = 0; q <= 40; q++){ var xx = ix0 + 8 + (ix1 - ix0 - 16) * q / 40, yy = iyc + Math.sin(q / 40 * Math.PI * 4) * 20; if (q) ctx.lineTo(xx, yy); else ctx.moveTo(xx, yy); } }
      gutPath(); ctx.strokeStyle = "#c97a66"; ctx.lineWidth = 22; ctx.stroke(); gutPath(); ctx.strokeStyle = "#f3c3b0"; ctx.lineWidth = 17; ctx.stroke(); ctx.restore();
      var ngut = Math.min(14, Math.round(m.gut[ix] > 0 ? (Dg.value - m.gut[ix]) / 150 * 14 + 0.5 : (tm < 30 ? Dg.value / 150 * 14 : 0)));
      for (i = 0; i < ngut; i++){ var q2 = (P[i].o + an * 0.05) % 1, gx = ix0 + 8 + (ix1 - ix0 - 16) * q2; B5.circ(c, gx, iyc + Math.sin(q2 * Math.PI * 4) * 20, 3.4, "#f4c542", "#a56300", 1); }
      D.text(c, "intestin grêle", (ix0 + ix1) / 2, 22, {size: 11, color: "#9a4a36", weight: 800});
      /* absorption : glucose de l'intestin vers le sang */
      var nab = Math.round(ra * 9);
      for (i = 0; i < nab; i++){ var pa = P[i + 20], f = (pa.o + an * 0.6) % 1, ax0 = ix0 + 20 + pa.u * (ix1 - ix0 - 40); B5.circ(c, ax0, 84 + f * (vy + 10 - 84), 3.4, "#f4c542", "#a56300", 1); }
      if (nab) D.arrow(c, ix1 - 6, 84, ix1 - 6, vy - 2, "#a56300", 1.6);
      /* pancréas et îlot de Langerhans */
      var pr = Math.min(58, W * 0.15), px = W - pr - 26, py = 58;
      ctx.fillStyle = "#f4d2a8"; ctx.strokeStyle = "#c9954a"; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.ellipse(px, py, pr, 28, -0.06, 0, 2 * Math.PI); ctx.fill(); ctx.stroke();
      D.glow(c, px - pr * 0.3, py, 26, pal.violet, 0.15 + 0.6 * beta); D.glow(c, px + pr * 0.42, py, 20, pal.orange, 0.1 + 0.7 * alpha);
      for (i = 0; i < 5; i++) B5.circ(c, px - pr * 0.55 + i * pr * 0.17, py + (i % 2 ? 6 : -6), 6, "#9a7be0", "#5a3fb0", 1.4);
      for (i = 0; i < 2; i++) B5.circ(c, px + pr * 0.32 + i * 13, py + (i ? 6 : -6), 5.5, "#f0a35a", "#b2620f", 1.4);
      D.text(c, "pancréas", px, py - 38, {size: 11, color: "#8a5a2b", weight: 800});
      D.text(c, "β : insuline", px - pr * 0.25, py + 40, {size: 10, color: pal.violet, weight: 800}); D.text(c, "α", px + pr * 0.4, py + 40, {size: 10, color: "#b2620f", weight: 800});
      var nsec = Math.round(beta * 8);
      for (i = 0; i < nsec; i++){ var ps = P[i + 40], fs = (ps.o + an * 0.7) % 1; B5.circ(c, px - pr * 0.5 + ps.u * pr * 0.6, py + 26 + fs * (vy + 6 - py - 26), 3.2, pal.violet, "#fff", 1); }
      var nga = Math.round(alpha * 5);
      for (i = 0; i < nga; i++){ var pg = P[i + 50], fg = (pg.o + an * 0.7) % 1; ctx.fillStyle = pal.orange; var gx2 = px + pr * 0.3 + pg.u * 16, gy2 = py + 26 + fg * (vy + 6 - py - 26); ctx.fillRect(gx2 - 3, gy2 - 3, 6, 6); }
      /* afficheur de glycémie */
      D.display(c, g.toFixed(2).replace(".", ","), (ix1 + px - pr) / 2, 52, {w: 78, h: 44, size: 16, caption: "glycémie g/L", color: g > 1.4 ? "#a31d0e" : g < 0.7 ? "#b2620f" : "#13233a"});
      /* glucose et insuline dans le sang */
      var ng = Math.min(48, Math.round(g * 15)), ni = Math.min(16, Math.round(I / Math.max(m.IM, 20) * 16));
      for (i = 0; i < ng; i++){ var pb = P[i], fb = (pb.o + an * 0.06) % 1; B5.circ(c, x0 + 12 + fb * (x1 - x0 - 24), vy + 8 + pb.y * (vh - 16), 3.4, "#f4c542", "#a56300", 1); }
      for (i = 0; i < ni; i++){ var pi = P[i + 60], fi = (pi.o + an * 0.08) % 1; B5.circ(c, x0 + 12 + fi * (x1 - x0 - 24), vy + 8 + pi.v * (vh - 16), 3, pal.violet, "#fff", 1); }
      /* foie et muscle (cellules cibles) */
      var ly = vy + vh + 18, lh = sh - ly - 6, lx1 = W * 0.5 - 6;
      ctx.fillStyle = "#c46a55"; ctx.strokeStyle = "#8c3b2c"; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(20, ly + 14); ctx.bezierCurveTo(30, ly - 6, lx1 - 14, ly - 8, lx1, ly + 8); ctx.quadraticCurveTo(lx1 - 2, ly + lh * 0.75, (18 + lx1) * 0.55, ly + lh - 2); ctx.quadraticCurveTo(26, ly + lh + 2, 18, ly + lh * 0.55); ctx.closePath(); ctx.fill(); ctx.stroke();
      var ngl = Math.round(m.gly[ix] / m.glM * 16 * Math.min(1, Dg.value / 60 + 0.2));
      for (i = 0; i < ngl; i++){ var pl = P[i + 70], gx3 = 34 + pl.u * (lx1 - 70), gy3 = ly + 14 + pl.v * (lh - 34); for (var a = 0; a < 6; a++) B5.circ(c, gx3 + 4 * Math.cos(a), gy3 + 4 * Math.sin(a), 1.8, "#fbe6a2"); }
      D.text(c, "foie : glycogène", (18 + lx1) / 2, ly + lh - 10, {size: 10.5, color: "#fff", weight: 800});
      var mx0 = W * 0.5 + 8, mx1 = W - 18;
      D.rrect(c, mx0, ly, mx1 - mx0, lh - 4, 12); ctx.fillStyle = "#e7a7a0"; ctx.fill(); ctx.strokeStyle = "#a9504a"; ctx.lineWidth = 2; ctx.stroke();
      for (i = 1; i < 8; i++){ var sx = mx0 + (mx1 - mx0) * i / 8; D.line(c, sx, ly + 4, sx, ly + lh - 8, "rgba(140,50,45,.35)", 1.4); }
      D.text(c, "muscle", (mx0 + mx1) / 2, ly + lh - 14, {size: 10.5, color: "#7a2b25", weight: 800});
      var nup = Math.round(up * 10);
      for (i = 0; i < nup; i++){ var pu = P[i + 5], fu = (pu.o + an * 0.55) % 1, ux = pu.u < 0.5 ? 40 + pu.v * (lx1 - 80) : mx0 + 12 + pu.v * (mx1 - mx0 - 24); B5.circ(c, ux, vy + vh - 4 + fu * 34, 3.2, "#f4c542", "#a56300", 1); }
      if (alpha > 0.15){ for (i = 0; i < Math.round(alpha * 5); i++){ var pr2 = P[i + 80], fr = (pr2.o + an * 0.55) % 1; B5.circ(c, 40 + pr2.u * (lx1 - 80), ly + 4 - fr * 26, 3.2, "#f4c542", "#b2620f", 1.6); } D.label(c, "glucagon : le foie libère du glucose", (18 + lx1) / 2 + 20, ly - 8, {color: "#b2620f", size: 10}); }
      else if (beta > 0.15) D.label(c, "insuline : le glucose entre dans les cellules", W / 2, ly - 9, {color: pal.violet, size: 10});
      /* ---------- courbes ---------- */
      var gy = sh + 14; geo.gy = gy - 4; D.panel(c, 6, gy - 2, W - 12, H - gy - 2, {shadow: false, fill: "#fbfcfe"});
      var h1 = (H - gy) * 0.56;
      var ax = D.axes(c, {x0: 0, x1: 360, y0: 0, y1: 3, xl: "", stepX: 60, stepY: 0.5, t: gy + 22, b: H - (gy + h1), l: 42, r: 16}); geo.ax = ax;
      D.text(c, "glycémie (g/L)", 14, gy + 10, {size: 11, color: pal.grey, align: "left"});
      ctx.fillStyle = "rgba(36,119,90,.12)"; ctx.fillRect(ax.L, ax.Y(1.1), ax.R - ax.L, ax.Y(0.7) - ax.Y(1.1));
      D.line(c, ax.L, ax.Y(1.4), ax.R, ax.Y(1.4), pal.red, 1.2, [5, 4]); D.label(c, "défi : pic < 1,4", ax.R - 4, ax.Y(1.4) - 11, {color: pal.red, align: "right", size: 10});
      B5.poly(c, ax, G.map(function(v, t){ return [t, v]; }), "rgba(98,54,196,.25)", 2);
      B5.poly(c, ax, G.slice(0, ix + 1).map(function(v, t){ return [t, v]; }), pal.violet, 3);
      D.line(c, ax.X(30), ax.T, ax.X(30), ax.B, pal.amber, 1.3, [4, 4]); D.text(c, "repas", ax.X(30) + 4, ax.T + 8, {align: "left", size: 10.5, color: pal.amber});
      D.line(c, ax.X(tm), ax.T, ax.X(tm), ax.B, pal.ink, 1.2, [4, 3]); D.dot(c, ax.X(tm), ax.Y(g), 5, pal.violet);
      var top2 = gy + h1 + 36, yM = Math.max(40, Math.ceil(m.IM / 20) * 20);
      var ax2 = D.axes(c, {x0: 0, x1: 360, y0: 0, y1: yM, xl: "t (min) · glisse pour te déplacer", stepX: 60, stepY: yM / 2, t: top2, b: 32, l: 42, r: 16});
      D.text(c, "insuline (u.a., tirets) · glucagon (×10, orange)", 14, top2 - 8, {size: 10.5, color: pal.grey, align: "left"});
      B5.poly(c, ax2, r.I.slice(0, ix + 1).map(function(v, t){ return [t, v]; }), pal.violet, 2.4, [6, 3]);
      B5.poly(c, ax2, r.A.slice(0, ix + 1).map(function(v, t){ return [t, Math.min(yM, 10 * v)]; }), pal.orange, 2.4);
      D.line(c, ax2.X(tm), ax2.T, ax2.X(tm), ax2.B, pal.ink, 1.2, [4, 3]);
      D.label(c, "t = " + Math.floor(tm / 60) + " h " + (Math.floor(tm % 60) < 10 ? "0" : "") + Math.floor(tm % 60), W - 18, gy + 10, {align: "right", size: 10.5, color: pal.ink});
      ro.set(0, S.fmt(pk, 2) + " g/L"); ro.set(1, Dg.value && ip >= 30 ? S.fmt(ip - 30, 0) + " min après le début" : "—");
      ro.set(2, Dg.value === 0 || pk <= 1.1 ? "pas de dépassement" : back < 0 ? "> 5 h" : S.fmt(back - 30, 0) + " min après le début"); ro.set(3, S.fmt(m.IM, 0) + " u.a. (repos : 8)");
      if (Dg.value === 0) nt.set("Pas de repas : la glycémie reste à 0,9 g/L, l'insuline à sa valeur de base.", "");
      else if (Dg.value >= 80 && pk < 1.4) nt.set("Défi réussi : " + Dg.value + " g de glucides et un pic de " + S.fmt(pk, 2) + " g/L seulement. Un aliment à IG bas libère son glucose lentement : l'insuline a le temps de suivre.", "ok");
      else if (pk >= 1.4) nt.set("Pic à " + S.fmt(pk, 2) + " g/L (≥ 1,4) : plus l'absorption est rapide (IG élevé) et la quantité grande, plus le pic est haut, et plus la sécrétion d'insuline est forte." + (ali.value === "h" && pk > 1.2 ? " Remarque le rebond : la glycémie passe sous 0,85 g/L et le glucagon monte." : ""), "warn");
      else nt.set("Pic modéré (" + S.fmt(pk, 2) + " g/L) : l'insuline absorbe la hausse. Défi : ose au moins 80 g de glucides en gardant le pic sous 1,4 g/L.", "");
    });
  }
});

/* ---------- diabètes ---------- */
/* <v8 b5-c03-diabete> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : l'insuline mesurée, la sensibilité des cellules et leur produit ; la courbe de glycémie se trace sous l'équation */
var M = D.M, H = 620, F2 = function(v){ return D.fx(v, 2); };
SFA.sim({
  id: "b5-c03-diabete", ch: "c03", tag: "Comparaison",
  titre: "Diabète de type 1, de type 2, ou bien portant ?",
  resume: "Deux facteurs décident du sort du sucre : l'insuline produite et l'écoute des cellules. Leur produit, c'est l'action réelle de l'insuline.",
  but: "Choisis un profil, ou attrape la barre verte pour changer la sensibilité des cellules et le curseur pour la sécrétion du pancréas. L'équation du haut se met à jour, la courbe de glycémie après 60 g de glucides se trace dessous, et la ligne rouge marque le seuil de diabète. Glisse sur la courbe pour revenir à un instant.",
  aRetenir: "Type 1 : les cellules β du pancréas sont détruites (maladie auto-immune) : plus d'insuline, la glycémie s'envole. Type 2 : l'insuline est présente, parfois même en excès, mais les cellules cibles y répondent mal (résistance) ; la sécrétion finit par s'épuiser. Ce qui compte, c'est le produit insuline × sensibilité. Critère OMS : glycémie à jeun ≥ 1,26 g/L (à confirmer) = diabète.",
  piege: "Le diabète n'est pas « trop de sucre mangé », et « beaucoup d'insuline » ne veut pas dire « bien réglé » : dans le type 2, l'insuline est haute et la glycémie aussi. Le type 1 n'est pas causé par l'alimentation. Valeurs d'un modèle simplifié (plafonné à 6 g/L), non diagnostiques.",
  build: function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 26.2, T0 = 0, G = {}, drag = "", TT = 300, REP = 30;
    var res, cap, lib = false;
    var pr = k.select("Profil", [["n", "En bonne santé"], ["1", "Diabète de type 1 (non traité)"], ["2", "Diabète de type 2"], ["p", "Prédiabète"], ["x", "Réglage libre"]], "2", function(v){ var m = {n: [0, 100], 1: [0, 0], 2: [70, 40], p: [60, 70]}[v]; lib = !m; if (m){ res.set(m[0]); cap.set(m[1]); } stop(); });
    res = k.slider("Résistance à l'insuline", 0, 90, 5, 70, "%", function(){ libre(); }); cap = k.slider("Capacité de sécrétion d'insuline", 0, 100, 5, 40, "%", function(){ libre(); });
    var ro = k.readouts(["Glycémie à jeun", "Pic après le repas", "2 h après le repas", "Verdict (à jeun)"]), nt = D.note(k), tm = TT, joue = false;
    k.button("Rejouer le repas", function(){ stop(); tm = 0; joue = true; }, true);
    var demo = D.demo(k, function(){ pr.set("2"); drive(0); });
    function stop(){ if (demo.on){ tm = TT; joue = false; } demo.stop(); }
    function libre(){ stop(); if (!lib){ var p = PROF[pr.value]; if (!p || p[0] !== +res.value || p[1] !== +cap.value) pr.set("x"); } }
    
    /* ---- modèle (commun au chapitre) : repas de 60 g de glucides, 5 h de suivi ---- */
    var PROF = {n: [0, 100], 1: [0, 0], 2: [70, 40], p: [60, 70]}, memo = {};
    function calc(rs, cp){ var q = rs + "/" + cp; if (memo[q]) return memo[q]; var r = gluco({meals: [[REP, 60]], res: rs / 100, cap: cp / 100, T: TT}), G0 = r.G, pk = 0, i;
      for (i = 0; i < G0.length; i++) if (G0[i] > pk) pk = G0[i];
      return (memo[q] = {G: G0, I: r.I, jeun: G0[0], pic: pk, h2: G0[150], Im: Math.max.apply(null, r.I)}); }
    var SAIN = calc(0, 100), IREF = SAIN.Im;
    function pc(m){ return Math.round(m.Im / IREF * 100); }
    /* ---- démonstration ---- */
    var PH = [[3.6, "n"], [9.2, "1"], [15, "2"], [21, "2"]];
    function drive(t){ var p = PH[0], i; for (i = 0; i < PH.length; i++) if (t >= PH[i][0]) p = PH[i]; var dep = t < 3.6 ? "n" : p[1];
      if (pr.value !== dep){ pr.set(dep); } var pp = PROF[dep]; if (+res.value !== pp[0]) res.set(pp[0]); if (+cap.value !== pp[1]) cap.set(pp[1]); G.st = t < 3.6 ? 0 : D.u(t, p[0] + 0.3, p[0] + 0.9); G.bil = t >= 21; tm = t < 3.6 ? D.clamp((t - 0.9) * 80, 0, TT) : D.clamp((t - p[0] - 0.9) * 80, 0, TT); }
    var TI = [[0, "Le sucre reste dans le sang : pourquoi ?"],
      [3.6, [["En bonne santé : "], ["1,02 g/L", "BL"]], ["deux heures après le repas, tout est rentré dans l'ordre", "deux heures après, tout est rentré dans l'ordre"]],
      [9.2, "Type 1 : le pancréas ne produit rien", ["les cellules qui fabriquent l'insuline sont détruites"]],
      [12.4, [["Le sucre s'accumule : "], ["4,10 g/L", "RO"]], ["à jeun déjà, sans insuline rien n'entre dans les cellules", "à jeun déjà : sans insuline, rien n'entre"]],
      [15, "Type 2 : de l'insuline, et même trop", ["le pancréas sécrète plus que la normale"]],
      [18, [["Les cellules n'écoutent plus : "], ["1,41 g/L", "RO"]], ["elles ne laissent entrer que le tiers du sucre habituel", "elles laissent entrer trois fois moins de sucre"]],
      [21, "Ce qui compte, c'est le produit des deux", ["beaucoup d'insuline sur des cellules sourdes ne sert à rien", "beaucoup d'insuline sur des cellules sourdes"]]];
    /* ---- gestes ---- */
    c.pointer(function(type, q){ var p = V.pt(q), A = G.A, B = G.B, hb = B && p.y > B.y - 16 && p.y < B.y + 16 && p.x > B.L - 30 && p.x < B.R + 40, ha = A && p.y > A.T - 12 && p.y < A.B + 16 && p.x > A.L - 14 && p.x < A.R + 14;
      if (type === "down"){ drag = hb ? "s" : ha ? "t" : ""; if (drag) stop(); }
      if (type === "up") drag = "";
      if (drag === "s"){ libre(); res.set(D.clamp(100 - Math.round(B.iv(p.x) / 5) * 5, 0, 90)); }
      if (drag === "t"){ joue = false; tm = D.clamp(A.ix(p.x), 0, TT); }
      if (type === "move") c.cv.style.cursor = hb ? "ew-resize" : ha ? "ew-resize" : "default"; });
    /* ---- dessin ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), st = on ? D.clamp(G.st, 0, 1) : 1, rs = +res.value, cp = +cap.value, m = calc(rs, cp), ix = Math.min(TT - 1, Math.round(tm)), g = m.G[ix], sen = 100 - rs, ins = pc(m), act = Math.round(ins * sen / 100), pret = st > 0.98, dia = m.jeun >= 1.26, ym = m.pic > 2.95 ? 6 : 3, i;
      M.page(ctx, W, H);
      if (on) M.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3));
      else M.head(ctx, W, [["Glycémie à jeun : "], [F2(m.jeun) + " g/L", dia ? "RO" : "BL"]], dia ? ["au-dessus de 1,26 g/L : c'est le critère du diabète", "au-dessus de 1,26 g/L : diabète"] : m.jeun >= 1.10 ? ["entre 1,10 et 1,25 g/L : glycémie à jeun anormale", "1,10 à 1,25 g/L : anormale"] : ["en dessous de 1,10 g/L : glycémie normale à jeun", "sous 1,10 g/L : normale"]);
      /* ---- l'équation, toujours à la même place ---- */
      var yq = mob ? 112 : 116, sq = mob ? 30 : 36, EQ = pret ? [[D.fx(ins, 0) + " %", "OR"], [" × "], [D.fx(sen, 0) + " %", "VE"], [" = "], [D.fx(act, 0) + " %", "RO"]] : [["?", "OR"], [" × "], [D.fx(sen, 0) + " %", "VE"], [" = "], ["?", "RO"]];
      M.T(ctx, "insuline × sensibilité des cellules = action réelle", W / 2, yq - (mob ? 26 : 30), {s: mob ? 14.5 : 16, st: "i", c: "GR", a: "center", mx: W - 28});
      M.eq(ctx, EQ, W / 2, yq, {s: sq, mx: W - 34});
      /* ---- courbe de glycémie ---- */
      var A = G.A = M.axes(ctx, {L: mob ? 54 : 62, R: W - 26, T: mob ? 166 : 172, B: mob ? 384 : 396, x0: 0, x1: TT, y0: 0, y1: ym, quad: true, xt: [60, 120, 180, 240].map(function(v){ return [v, D.fx(v / 60, 0) + " h"]; }), yt: (ym > 3 ? [2, 4, 6] : [1, 2, 3]).map(function(v){ return [v, D.fx(v, 0)]; })});
      M.T(ctx, "temps après le repas", A.R, A.B + 34, {s: mob ? 14 : 15.5, st: "i", c: "GR", a: "right"});
      M.T(ctx, "glycémie (g/L)", A.L - (mob ? 32 : 40), A.T - 16, {s: mob ? 14.5 : 16, c: "BL", a: "left"});
      /* seuil du diabète et repas */
      M.line(ctx, [[A.L, A.Y(1.26)], [A.R, A.Y(1.26)]], "RO", 1.6, [6, 5]); M.line(ctx, [[A.L - 4, A.Y(1.26)], [A.L + 4, A.Y(1.26)]], "RO", 1.4); M.T(ctx, "1,26", A.L - 9, A.Y(1.26), {s: mob ? 13.5 : 14.5, c: "RO", a: "right"});
      M.line(ctx, [[A.R - (mob ? 112 : 124), A.T - 20], [A.R - (mob ? 98 : 108), A.T - 20]], "RO", 1.6, [5, 4]); M.T(ctx, "seuil du diabète", A.R, A.T - 20, {s: mob ? 14 : 15.5, c: "RO", a: "right"});
      M.line(ctx, [[A.X(REP), A.T + 4], [A.X(REP), A.B]], "CL", 1.4); M.T(ctx, "repas", A.X(REP), A.B + 16, {s: mob ? 14 : 15.5, c: "GR", a: "center"});
      function trace(mm, x1, col, w, dash){ M.courbe(ctx, function(x){ return mm.G[Math.min(TT - 1, Math.round(x))]; }, A, 0, x1, col, w, dash, 150); }
      if (rs || cp < 100) trace(SAIN, TT, M.pale(ctx, "BL", 0.62), 1.8, [4, 4]);
      trace(m, Math.max(1, tm), "BL", 3);
      /* la courbe sort du cadre : on le dit */
      if (tm > 14 && (!on || pret)){ var yv = A.Y(Math.min(ym, g)), hb = g > ym - 0.5 || (g < 1.26 && g > 1.26 - 0.34 * ym / 3), dr2 = tm > TT * 0.72; M.T(ctx, F2(g) + " g/L", A.X(tm) + (dr2 ? -12 : 12), yv + (hb ? 19 : -17), {s: mob ? 15 : 17, c: "BL", a: dr2 ? "right" : "left"}); }
      M.pt(ctx, A.X(tm), A.Y(Math.min(ym, g)), "BL", 5.5);
      /* ---- les deux barres ---- */
      var bl = mob ? 86 : 96, br = W - (mob ? 54 : 62), y0 = mob ? 466 : 476, dy = mob ? 38 : 40, sc = function(v){ return bl + (br - bl) * D.clamp(v, 0, 150) / 150; };
      G.B = {y: y0 + dy, L: bl, R: br, iv: function(x){ return (x - bl) / (br - bl) * 150; }};
      M.line(ctx, [[sc(100), y0 - 20], [sc(100), y0 + 2 * dy + 18]], "CL", 1.4, [5, 4]); M.T(ctx, "normale", sc(100) + 5, y0 - 28, {s: mob ? 13.5 : 14.5, st: "i", c: "GR", a: "left"});
      [["insuline", pret ? ins : null, "OR", 0], ["sensibilité", sen, "VE", 1], ["action", pret ? act : null, "RO", 2]].forEach(function(e){ var y = y0 + e[3] * dy, v = e[1];
        M.T(ctx, e[0], bl - 9, y, {s: mob ? 14.5 : 16, c: e[2], a: "right", mx: bl - 14});
        M.line(ctx, [[bl, y + (mob ? 12 : 13)], [br, y + (mob ? 12 : 13)]], "CL", 1.2);
        if (v === null){ M.T(ctx, "?", bl + 12, y, {s: mob ? 17 : 19, c: e[2], a: "left"}); return; }
        if (v > 0.5){ M.zone(ctx, function(x){ x.rect(bl, y - (mob ? 10 : 11), sc(v) - bl, mob ? 21 : 23); }, e[2], 0.18); M.line(ctx, [[bl, y], [sc(Math.min(v, 150)), y]], e[2], mob ? 7 : 8); }
        if (v > 150){ M.fl(ctx, br - 2, y, br + 14, y, e[2], 2.2, 9); M.T(ctx, D.fx(v, 0) + " %", br - 6, y - (mob ? 16 : 17), {s: mob ? 15 : 16.5, c: e[2], a: "right"}); }
        else M.T(ctx, D.fx(v, 0) + " %", sc(v) + 16, y, {s: mob ? 15.5 : 17, c: e[2], a: "left"});
        if (e[3] === 1 && !on) M.poi(ctx, sc(D.clamp(v, 0, 150)), y, "VE", mob ? 7.5 : 8.5, T0); });
      M.leg(ctx, W, H - (mob ? 16 : 20), [["insuline produite", "OR"], ["sensibilité des cellules", "VE"], ["action réelle", "RO"]], mob ? 14 : 15.5); V.end();
      /* ---- cases et note ---- */
      var cch = on && !pret;
      ro.set(0, cch ? "?" : F2(m.jeun) + " g/L"); ro.set(1, cch ? "?" : F2(m.pic) + " g/L"); ro.set(2, cch ? "?" : F2(m.h2) + " g/L");
      ro.set(3, cch ? "?" : m.jeun >= 1.26 ? "≥ 1,26 : diabète" : m.jeun >= 1.10 ? "1,10–1,25 : anormale" : "normale");
      var fort = sen <= 50 && ins >= 100;
      if (on && t < 3.6) nt("Soixante grammes de glucides arrivent dans le sang : regarde la glycémie monter, puis redescendre."); else if (cch) nt("Le repas apporte 60 g de glucides : regarde la glycémie monter, puis ce que l'insuline arrive à en faire.");
      else if (cp === 0) nt("Aucune insuline produite : le glucose ne peut pas entrer dans les cellules, la glycémie s'envole (modèle plafonné à 6 g/L). C'est le diabète de type 1 non traité.", "warn");
      else if (m.jeun >= 1.26) nt(fort ? "L'insuline dépasse la normale (" + ins + " %), mais les cellules n'en écoutent que " + sen + " % : l'action réelle tombe à " + act + " %, et la glycémie à jeun reste au-dessus de 1,26 g/L. À la longue, les cellules β s'épuisent." : "Glycémie à jeun ≥ 1,26 g/L : critère de diabète. L'action réelle de l'insuline n'est que de " + act + " % de la normale.", "warn");
      else if (m.jeun >= 1.10) nt("Glycémie à jeun entre 1,10 et 1,25 g/L : prédiabète. L'action réelle de l'insuline est descendue à " + act + " % de la normale ; le pancréas compense encore en sécrétant " + ins + " %.", "warn");
      else if (act < 80) nt("Action réelle à " + act + " % : le pancréas compense la résistance en sécrétant plus (" + ins + " %), et la glycémie à jeun reste normale. Cette compensation a une limite.", "");
      else nt("Insuline et sensibilité sont au rendez-vous : le pic du repas est effacé en deux heures et la glycémie revient à " + F2(m.h2) + " g/L.", "ok"); }
    k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else if (joue){ tm += dt * 80; if (tm >= TT){ tm = TT; joue = false; } } render(); }).play(); drive(0);
  }
});
})();
/* </v8 b5-c03-diabete> */

/* ---------- thermostat ---------- */
/* <v8 b5-c03-thermostat> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : un salon ouvert et son jardin ; le thermostat mesure, compare, commande le radiateur ; la maquette se tourne */
var Q = D.Q, H = 620, VE = "#0f7a5c", OR = "#d9480f", BL = "#1a5fa8", GR = "#66758a", VI = "#6236c4";
SFA.sim({
  id: "b5-c03-thermostat", ch: "c03", tag: "Original",
  titre: "Le thermostat : un rétrocontrôle négatif pas à pas",
  resume: "Le froid arrive : le thermostat mesure l'écart à la consigne et commande le radiateur. La pièce tient-elle sa température ?",
  but: "À t = 30 min, la température extérieure change. Suis la boucle : capteur, comparaison à la consigne, radiateur. Glisse la ligne verte du graphique pour changer la consigne, règle le gain et compare à la pièce sans régulation (pointillés). Glisse la maquette pour la tourner. Cherche le gain pour lequel l'écart reste sous 0,5 °C.",
  aRetenir: "Un système de régulation comprend un capteur, un centre qui compare à la consigne, un effecteur. Le rétrocontrôle négatif corrige l'écart dans le sens opposé à la perturbation. Plus la réponse est sensible, plus la valeur reste proche de la consigne. La glycémie, la température du corps, la calcémie sont réglées ainsi.",
  piege: "Un rétrocontrôle négatif ne ramène pas toujours exactement à la consigne (écart résiduel, surtout si le gain est faible) et ne « stabilise » pas si l'effecteur est saturé (chauffage au maximum). Modèle d'analogie : ni la pièce ni un humain ne sont aussi simples.",
  build: function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 26, T0 = 0, G = {}, mem = {}, drag = false, orb = Q.orbite(c), N = 120;
    var Ts = k.slider("Consigne du thermostat", 20, 26, 0.5, 22, "°C", stop), Te = k.slider("Température extérieure après t = 30 min", -10, 30, 1, 0, "°C", stop), g = k.slider("Gain (sensibilité du thermostat)", 0, 2, 0.05, 0.5, "", stop);
    var z = {tm: 0, sans: false}, jeu = false;
    k.button("Rejouer la simulation", function(){ stop(); jeu = true; z.tm = 0; }, true);
    var demo = D.demo(k, function(){ Ts.set(22); Te.set(0); jeu = false; orb.remet(); drive(0); }), ro = k.readouts(["T finale (avec thermostat)", "Écart à la consigne", "T finale (sans régulation)", "Chauffage final"]), nt = D.note(k);
    function stop(){ demo.stop(); jeu = false; z = {tm: N, sans: false}; }
    /* ---- modèle : dT/dt = −a(T − Text) + b·u, avec u = gain × écart, borné entre 0 et 1 ---- */
    var A0 = 0.05, B0 = 1.5, DT = 0.1, memo = {};
    function calc(ts, te, gn){ var q = [ts, te, gn].join(); if (memo.q === q) return memo; var T1 = ts, T2 = ts, u0 = Math.max(0, A0 * (ts - 20) / B0), a = [], b = [], us = [], t, u; for (t = 0; t <= N + 1e-9; t += DT){ var x = t < 30 ? 20 : te; u = D.clamp(gn * (ts - T1), 0, 1); T1 += (-A0 * (T1 - x) + B0 * u) * DT; T2 += (-A0 * (T2 - x) + B0 * u0) * DT; a.push(T1); b.push(T2); us.push(u); } return (memo = {q: q, a: a, b: b, u: us, u0: u0, T1: T1, T2: T2, uf: us[us.length - 1]}); }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], L[i][2] ? D.u(t, L[i - 1][0], L[i][0]) : D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    function drive(t){ z = {sans: t >= 13.8 && t < 21.2, tm: t < 13.8 ? va(t, [[0, 20], [3, 29.4, 1], [8.8, 36, 1], [11.2, 120]]) : t < 21.2 ? va(t, [[14, 26], [17, 120, 1]]) : 120}; g.set(0.5); }
    var TI = [[0, "Il va geler : et la pièce ?"],
      [3, [["Dehors : "], ["de 20 à 0 °C", BL]], "la pièce perd de la chaleur"],
      [5.8, [["L'écart commande le radiateur", OR]]],
      [9.2, [["La pièce tient à "], ["20,6 °C", VE]], "écart de 1,4 °C, radiateur à 69 %"],
      [13.8, "Et sans thermostat ?"],
      [17.1, [["Sans régulation : "], ["2,2 °C", "#c8372d"]], "la pièce a suivi le dehors"],
      [21.3, "La réponse s'oppose à l'écart", "c'est un rétrocontrôle négatif"]];
    /* graphe de la carte : graduations à 14 px */
    function graphe(ctx, o){ var q = {}, i, A; for (i in o) q[i] = o[i]; q.xt = o.xt.map(function(z){ return [z[0], null]; }); q.yt = o.yt.map(function(z){ return [z[0], null]; }); A = D.plot(ctx, q); o.xt.forEach(function(z){ D.T(ctx, z[1], A.X(z[0]), A.B + 13, {s: 14, w: 600, c: D.MUT}); }); o.yt.forEach(function(z){ D.T(ctx, z[1], A.L - 8, A.Y(z[0]), {s: 14, w: 600, c: D.MUT, a: "right"}); }); return A; }
    /* ---- gestes : la consigne se glisse sur le graphique, le reste fait tourner la maquette ---- */
    c.pointer(function(type, q){ var p = V.pt(q), A = G.A, hc = A && Math.abs(p.y - A.Y(+Ts.value)) < 20 && p.x > A.L - 10 && p.x < A.R + 32, carte = p.y > G.yc;
      if (drag){ if (type === "up") drag = false; else if (A) Ts.set(D.clamp(Math.round(A.iy(p.y) * 2) / 2, 20, 26)); return; }
      if (type === "down" && hc){ stop(); drag = true; return; } if (orb.geste(type, p, carte)) return; if (type === "move") c.cv.style.cursor = hc ? "ns-resize" : carte ? "default" : "grab"; });
    /* ---- objets ---- */
    var a0 = -1.3, a1 = 0.5, a2 = 1.4, b0 = -0.7, b1 = 0.7, hm = 0.82;
    function vers(x, m, l, h, fn){ x.scale(1 / l, 1 / h); fn(x, l, h); }
    function canape(x, Y, n){ var k0 = n ? "#33538a" : "#5b86c4"; Y.poly(x, [[-1.0, -0.32, 0.008], [-0.27, -0.32, 0.008], [-0.25, -0.66, 0.008], [-0.18, -0.60, 0.008], [-0.20, -0.25, 0.008], [-0.95, -0.25, 0.008]], n ? "#000814" : "#3b2a17", 0.16); Y.boite(x, -1.0, -0.67, 0.03, 0.70, 0.11, 0.27, k0); Y.boite(x, -1.0, -0.56, 0.03, 0.08, 0.24, 0.19, k0); Y.boite(x, -0.92, -0.56, 0.03, 0.27, 0.23, 0.12, D.mix(k0, "#ffffff", n ? 0.06 : 0.22)); Y.boite(x, -0.65, -0.56, 0.03, 0.27, 0.23, 0.12, D.mix(k0, "#ffffff", n ? 0.06 : 0.22)); Y.boite(x, -0.38, -0.56, 0.03, 0.08, 0.24, 0.19, k0); }
    function radiateur(x, Y, u){ var k0 = u < 0.5 ? D.mix(Y.n ? "#9fb2cc" : "#eef2f7", "#ffa04d", u * 2) : D.mix("#ffa04d", "#ee4a22", u * 2 - 1), i, a = a0 + 0.02, b = 0.02, L = 0.60; if (u > 0.03) Y.disque(x, a + 0.2, b + L / 2, 0.004, 0.34 + 0.12 * u, "#ff7a2f", 0.10 + 0.16 * u);
      Y.tige(x, [a + 0.03, b + L + 0.03, 0], [a + 0.03, b + L + 0.03, 0.12], 0.022, "#8a97a8"); Y.tige(x, [a + 0.03, b + L + 0.03, 0.12], [a + 0.03, b + L - 0.02, 0.12], 0.022, "#8a97a8");
      for (i = 0; i < 8; i++) Y.boite(x, a, b + i * L / 8, 0.05, 0.085, L / 8 - 0.018, 0.30, [D.shade(k0, 0.35), D.shade(k0, -0.20), k0]); }
    function neige(x, Y, n, al){ for (var i = 0; i < 26; i++){ var u = (T0 * 0.20 + i * 0.7549) % 1, a = 0.66 + 0.68 * ((i * 0.5698) % 1) + 0.03 * Math.sin(T0 * 1.6 + i), b = -0.64 + 1.26 * ((i * 0.3247) % 1), p = Y.I(a, b, (1 - u) * 0.66), r = 1.5 + (i % 3) * 0.55; D.disc(x, p[0], p[1], r + 0.8, "rgba(70,110,160," + 0.28 * al + ")"); D.disc(x, p[0], p[1], r, "rgba(255,255,255," + al + ")"); } }
    function arbre(x, Y, a, b, h, nv){ Y.arbre(x, a, b, h, T0); if (nv > 0.02){ var p = Y.I(a, b, h * 0.62), R = h * 0.34 * Y.S; x.save(); x.globalAlpha = nv; x.fillStyle = Y.n ? "#c9d8ee" : "#ffffff"; x.beginPath(); x.ellipse(p[0] - R * 0.05, p[1] - R * 0.52, R * 0.80, R * 0.42, -0.08, Math.PI, 6.2832); x.quadraticCurveTo(p[0] + R * 0.3, p[1] - R * 0.25, p[0] - R * 0.05, p[1] - R * 0.46); x.quadraticCurveTo(p[0] - R * 0.5, p[1] - R * 0.2, p[0] - R * 0.85, p[1] - R * 0.48); x.fill(); x.restore(); } }
    /* ---- dessin ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), ts = +Ts.value, te = +Te.value, gn = +g.value, K = calc(ts, te, gn), ii = Math.min(K.a.length - 1, Math.round(Math.min(z.tm, N) / DT)), T = z.sans ? K.b[ii] : K.a[ii], u = z.sans ? K.u0 : K.u[ii], ext = z.tm < 30 ? 20 : te, ec = ts - T, ex = D.nz(+T.toFixed(1), 1);
      ctx.save(); ctx.translate(-V.ox, 0); Q.fond(ctx, c.W / V.sc, H + 2); ctx.restore(); var ea = Math.abs(ec), bon = ea <= 0.5;
      if (on) Q.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3)); else Q.head(ctx, W, [["Dans la pièce : "], [ex + " °C", bon ? VE : ea < 2 ? "#a85a00" : "#c8372d"]], bon ? ["écart de " + D.nz(ea, 1) + " °C seulement avec la consigne de " + D.nz(ts, 1) + " °C", "écart de " + D.nz(ea, 1) + " °C seulement"] : ["écart de " + D.nz(ea, 1) + " °C avec la consigne de " + D.nz(ts, 1) + " °C", "écart de " + D.nz(ea, 1) + " °C avec la consigne"]);
      /* la maquette remplit toujours le cadre, quelle que soit la vue */
      var yc = G.yc = 428, o = Q.vue(1, 0, 0, dk, orb), P = [[a0, b0, hm + 0.04], [a1, b0, hm + 0.04], [a0, b1, hm + 0.04], [a0, b1, -0.2], [a2, b1, -0.24], [a2, b0, -0.2], [0.98, -0.36, 0.62]].map(function(q){ return o.I(q[0], q[1], q[2]); }), xs = P.map(function(q){ return q[0]; }), ys = P.map(function(q){ return q[1]; }), xa = Math.min.apply(0, xs), xb = Math.max.apply(0, xs), ya = Math.min.apply(0, ys), yb = Math.max.apply(0, ys), h0 = mob ? 112 : 92, h1 = yc - 12, s = Math.min((W - 22) / (xb - xa), (h1 - h0) / (yb - ya)), Y = Q.vue(s, W / 2 - (xa + xb) / 2 * s, (h0 + h1) / 2 - (ya + yb) / 2 * s, dk, orb), nv = Math.round(D.clamp((3 - ext) / 3, 0, 1) * (on && t < 13.8 ? D.u(t, 3.2, 5.6) : 1) * 10) / 10;
      Q.scene(ctx, function(){
        Q.calque(mem, ctx, W, H, "m" + nv, function(x){ var i; Y.socle(x, a0, a2, b0, b1, {sol: "herbe", ep: 0.15}); if (nv > 0) Y.poly(x, [[a1, b0 - 0.012, 0.002], [a2 + 0.012, b0 - 0.012, 0.002], [a2 + 0.012, b1 + 0.012, 0.002], [a1, b1 + 0.012, 0.002]], dk ? "#8fa6c6" : "#f7fbff", nv);
          /* parquet du salon, dalle de la porte, murs */
          var n = 9; for (i = 0; i < n; i++) Y.poly(x, [[a0, b0 + (b1 - b0) * i / n, 0.004], [a1, b0 + (b1 - b0) * i / n, 0.004], [a1, b0 + (b1 - b0) * (i + 1) / n, 0.004], [a0, b0 + (b1 - b0) * (i + 1) / n, 0.004]], dk ? ["#6b5a41", "#63523a", "#705f46"][i % 3] : ["#e9cda6", "#e4c498", "#ecd2ae"][i % 3]);
          Y.poly(x, [[-0.95, -0.16, 0.006], [0.05, -0.16, 0.006], [0.05, 0.46, 0.006], [-0.95, 0.46, 0.006]], dk ? "#3f5c86" : "#cfe0f2"); Y.poly(x, [[-0.90, -0.11, 0.007], [0.0, -0.11, 0.007], [0.0, 0.41, 0.007], [-0.90, 0.41, 0.007]], dk ? "#4a6a98" : "#e4eefa");
          Y.murs(x, a0, a1, b0, b1, hm); Y.fenetre(x, a0, -0.56, 0.34, 0.42, 0.34); });
        /* air de la pièce : bleu quand il fait froid, orangé quand il fait chaud */
        var fr = D.clamp((18 - T) / 14, 0, 1), cd = D.clamp((T - 22.5) / 6, 0, 1), ta = fr > 0 ? ["#3f8fe0", 0.34 * fr] : ["#ff8a3c", 0.22 * cd]; if (ta[1] > 0.01) [[[a0, b0, 0.008], [a1, b0, 0.008], [a1, b1, 0.008], [a0, b1, 0.008]], [[a0, b0, 0], [a1, b0, 0], [a1, b0, hm], [a0, b0, hm]], [[a0, b0, 0], [a0, b1, 0], [a0, b1, hm], [a0, b0, hm]]].forEach(function(f){ Y.poly(ctx, f, ta[0], ta[1]); });
        /* câble du thermostat au radiateur, et les ordres qui y circulent */
        var e = 0.012, L = [[-0.66, b0 + e, 0.62], [-0.66, b0 + e, 0.755], [a0 + e, b0 + e, 0.755], [a0 + e, 0.32, 0.755], [a0 + e, 0.32, 0.34]], i, j, tot = [0]; D.line(ctx, L.map(function(q){ return Y.I(q[0], q[1], q[2]); }), z.sans ? (dk ? "#5f7390" : "#aebccd") : VI, 2.4); for (i = 1; i < L.length; i++) tot.push(tot[i - 1] + Math.hypot(L[i][0] - L[i - 1][0], L[i][1] - L[i - 1][1], L[i][2] - L[i - 1][2]));
        if (!z.sans && u > 0.02){ var nb = Math.round(2 + 9 * u); for (i = 0; i < nb; i++){ var w = ((i / nb + T0 * 0.22) % 1) * tot[4]; j = 1; while (j < 4 && tot[j] < w) j++; var f = (w - tot[j - 1]) / (tot[j] - tot[j - 1]), q = Y.I(D.lerp(L[j - 1][0], L[j][0], f), D.lerp(L[j - 1][1], L[j][1], f), D.lerp(L[j - 1][2], L[j][2], f)); D.disc(ctx, q[0], q[1], mob ? 3.2 : 4, "#ffffff"); D.disc(ctx, q[0], q[1], mob ? 2.2 : 2.9, dk ? "#b69cff" : VI); } }
        /* thermostat : mesure en grand, consigne dessous */
        Y.boite(ctx, -0.88, b0, 0.335, 0.46, 0.035, 0.29, dk ? "#9fb2cc" : ["#ffffff", "#f4f8fc", "#c4d3e4"]); Y.plan(ctx, [-0.86, b0 + 0.036, 0.605], [0.42, 0, 0], [0, 0, -0.25], function(x){ x.scale(1 / 95, 1 / 57); D.rr(x, 0, 0, 95, 57, 5); x.fillStyle = z.sans ? "#5b6b80" : "#123a5e"; x.fill(); x.textAlign = "center"; x.textBaseline = "middle"; x.font = "900 " + (z.sans ? 32 : 33) + "px Mulish, system-ui, sans-serif"; x.fillStyle = z.sans ? "#9fb0c6" : "#ffffff"; x.fillText(z.sans ? "arrêt" : ex + "°", 47.5, 27); x.fillStyle = z.sans ? "#7f8fa6" : "#5fe0ac"; x.fillRect(12, 48, 71, 3.5); });
        /* grand thermomètre mural de 0 à 30 °C */
        var ax = 0.14, z0 = 0.17, zh = 0.56, zt = function(v){ return z0 + zh * D.clamp(v, -2, 32) / 30; }, b = b0 + 0.006; Y.poly(ctx, [[ax - 0.13, b, 0.06], [ax + 0.17, b, 0.06], [ax + 0.17, b, 0.77], [ax - 0.13, b, 0.77]], dk ? "#22385a" : "#ffffff"); Y.poly(ctx, [[ax - 0.032, b, z0 - 0.03], [ax + 0.032, b, z0 - 0.03], [ax + 0.032, b, z0 + zh + 0.02], [ax - 0.032, b, z0 + zh + 0.02]], dk ? "#3c5680" : "#dbe5f0");
        for (i = 0; i <= 6; i++) Y.poly(ctx, [[ax + 0.05, b, zt(i * 5) - 0.004], [ax + (i % 2 ? 0.085 : 0.115), b, zt(i * 5) - 0.004], [ax + (i % 2 ? 0.085 : 0.115), b, zt(i * 5) + 0.004], [ax + 0.05, b, zt(i * 5) + 0.004]], dk ? "#a9bcd6" : "#5b6b80"); Y.poly(ctx, [[ax - 0.02, b, z0 - 0.05], [ax + 0.02, b, z0 - 0.05], [ax + 0.02, b, zt(T)], [ax - 0.02, b, zt(T)]], "#e0432a"); Y.plan(ctx, [ax, b, 0.115], [1, 0, 0], [0, 0, 1], function(x){ x.fillStyle = "#e0432a"; x.beginPath(); x.arc(0, 0, 0.045, 0, 6.2832); x.fill(); }); Y.poly(ctx, [[ax - 0.032, b, zt(ts)], [ax - 0.10, b, zt(ts) + 0.035], [ax - 0.10, b, zt(ts) - 0.035]], dk ? "#3ecf9a" : "#12936d"); Y.poly(ctx, [[ax - 0.032, b, zt(ts) - 0.005], [ax + 0.032, b, zt(ts) - 0.005], [ax + 0.032, b, zt(ts) + 0.005], [ax - 0.032, b, zt(ts) + 0.005]], dk ? "#3ecf9a" : "#12936d");
        Y.trie(ctx, [[-0.62, -0.45, function(){ canape(ctx, Y, dk); }], [a0 + 0.05, 0.32, function(){ radiateur(ctx, Y, u); }], [0.36, -0.14, function(){ Y.ombre(ctx, 0.36, -0.14, 0.08, 0.14); Y.plante(ctx, 0.36, -0.14, 0.72); }], [a1 + 0.03, 0, function(){ Y.boite(ctx, a1, b0, 0, 0.055, b1 - b0, 0.06, dk ? ["#4d6a93", "#3a5580", "#2c4468"] : ["#ffffff", "#e3edf7", "#cfdfef"]); }]]);
        /* chaleur : elle monte du radiateur, et elle sort vers le jardin */
        if (u > 0.03) for (i = 0; i < 3 + Math.round(6 * u); i++){ var w1 = (T0 * 0.42 + i * 0.37) % 1, q0 = Y.I(a0 + 0.07, 0.05 + 0.54 * ((i * 0.618) % 1), 0.37 + 0.30 * w1); ctx.save(); ctx.globalAlpha = Math.sin(Math.PI * w1) * (0.45 + 0.5 * u); ctx.strokeStyle = "#ff6a2a"; ctx.lineWidth = mob ? 2 : 2.5; ctx.lineCap = "round"; ctx.beginPath(); for (j = 0; j <= 8; j++){ ctx[j ? "lineTo" : "moveTo"](q0[0] + Math.sin(j * 0.9 + T0 * 3 + i) * s * 0.022, q0[1] - j * s * 0.017); } ctx.stroke(); ctx.restore(); }
        var fl = T - ext, af = Math.abs(fl); if (af > 2.5){ var wf = (T0 * 0.5) % 1, l = 0.34 + 0.16 * Math.min(1, af / 20), m0 = 0.28 + 0.06 * Math.sin(6.2832 * wf), sg = fl > 0 ? 1 : -1; Y.fleche(ctx, [sg > 0 ? m0 : m0 + l, 0.50, 0.13], [sg > 0 ? m0 + l : m0, 0.50, 0.13], 2.5 + 4.5 * Math.min(1, af / 25), "#ff6a2a"); }
        Y.trie(ctx, [[0.98, -0.36, function(){ arbre(ctx, Y, 0.98, -0.36, 0.56, nv); }], [0.72, -0.20, function(){ arbre(ctx, Y, 0.72, -0.20, 0.28, nv); }], [1.16, 0.44, function(){ Y.ombre(ctx, 1.16, 0.44, 0.06, 0.18); Y.tige(ctx, [1.16, 0.44, 0], [1.16, 0.44, 0.20], 0.03, dk ? "#8fa5c4" : "#7a5a3c"); Y.boite(ctx, 1.07, 0.41, 0.19, 0.18, 0.05, 0.25, dk ? "#3a5580" : ["#ffffff", "#f4f8fc", "#c4d3e4"]); Y.poly(ctx, [[1.14, 0.461, 0.215], [1.18, 0.461, 0.215], [1.18, 0.461, 0.215 + 0.2 * D.clamp((ext + 12) / 44, 0, 1)], [1.14, 0.461, 0.215 + 0.2 * D.clamp((ext + 12) / 44, 0, 1)]], ext < 10 ? "#2f7fd1" : "#e0432a"); }]]);
        if (nv > 0) neige(ctx, Y, 26, nv); });
      /* étiquettes : mesure, chauffage, dehors */
      var p1 = Y.I(-0.44, b0 + 0.03, 0.52), p2 = Y.I(a0 + 0.1, 0.42, 0.33), p3 = Y.I(1.25, 0.46, 0.30), fs = mob ? 13.5 : 15;
      Q.tag(ctx, W - 10, mob ? 102 : 112, z.sans ? [["pièce : " + ex + " °C", "#c8372d", fs], ["thermostat arrêté", GR, fs - 1]] : [["mesure : " + ex + " °C", OR, fs], ["consigne : " + D.nz(ts, 1) + " °C", VE, fs]], p1[0] + (mob ? 4 : 8), p1[1], W);
      Q.tag(ctx, 10, mob ? 102 : 112, [["radiateur", 0, fs - 1], [D.fx(u * 100, 0) + " %", OR, fs + 2]], p2[0], p2[1], W);
      Q.tag(ctx, W - 10, yc - (mob ? 46 : 48), [["dehors", 0, fs - 1], [D.fx(ext, 0) + " °C", ext < 13 ? BL : OR, fs + 2]], p3[0] + 3, p3[1], W);
      if (!SFA.studio) orb.conseil(ctx, 92, yc - 20, T0);
      /* carte : la température au cours du temps */
      Q.carte(ctx, 14, yc, W - 28, H - yc - 14); var mi = Math.min(te, ts, K.T1, K.T2), ma = Math.max(ts, te, K.T1, K.T2), y0 = Math.min(0, Math.floor(mi / 5) * 5), y1 = Math.max(25, Math.ceil((ma + 1) / 5) * 5), yt = [-10, 0, 10, 20, 30].filter(function(v){ return v >= y0 && v <= y1; }), A = G.A = graphe(ctx, {L: 54, R: W - 48, T: yc + 30, B: H - 53, x0: 0, x1: N, y0: y0, y1: y1, xt: [0, 30, 60, 90, 120].map(function(v){ return [v, "" + v]; }), yt: yt.map(function(v){ return [v, D.fx(v, 0)]; })});
      D.T(ctx, mob ? "T (°C)" : "température (°C)", 26, yc + 17, {s: 14, w: 700, c: D.MUT, a: "left"}); D.T(ctx, "temps (min)", A.R + 12, A.B + 29, {s: 14, w: 700, c: D.MUT, a: "right"}); D.T(ctx, "consigne " + D.nz(ts, 1) + " °C", A.R, yc + 17, {s: 14, w: 800, c: VE, a: "right"});
      D.line(ctx, [[A.L, A.Y(ts)], [A.R + 12, A.Y(ts)]], VE, 2, [7, 4]); D.line(ctx, [[A.X(30), A.T], [A.X(30), A.B]], BL, 1.6, [4, 4]); 
      function courbe(Z, n, col, w, dash){ var P = [], i; for (i = 0; i <= n; i += 4) P.push([A.X(i * DT), A.Y(Z[i])]); P.push([A.X(n * DT), A.Y(Z[n])]); D.line(ctx, P, col, w, dash); }
      var ya1 = A.Y(K.a[1100]) + (te > ts && K.T1 > ts + 1 ? -13 : 14), ys = A.Y(K.b[660]) + (te > ts ? 14 : -14); if (ya1 > A.B - 9) ya1 = A.Y(K.a[1100]) - 13; if (Math.abs(ya1 - ys) < 17) ys = Math.min(A.B - 10, A.Y(K.b[900]) + 15); if (Math.abs(ya1 - ys) < 17) ys = ya1 - 19; var xl = A.X(mob ? 55 : 64), gy = A.Y(K.T1) - A.Y(ts), cote = gy > 2.5 && gy < 17 && (on ? t > 9.6 && t < 13.8 || t >= 21.3 : ii > 1150), yE = A.Y(K.T1) + 32; if (cote && Math.abs(ys - yE) < 17) ys = Math.min(A.B - 10, yE + 18); var vs = on ? t >= 13.8 : true; if (!(mob && vs) && ya1 < A.B - 32) D.T(ctx, "perturbation", A.X(30) + 6, A.B - 11, {s: 14, w: 800, c: BL, a: "left", halo: true}); if (vs) courbe(K.b, z.sans ? ii : K.b.length - 1, GR, 2.4, [6, 4]); if (vs && (!z.sans || ii > 700)) D.T(ctx, "sans régulation", A.X(64), ys, {s: 14, w: 800, c: GR, a: "left", halo: true});
      courbe(K.a, z.sans ? K.a.length - 1 : ii, OR, 3); if (z.sans || ii > 700) D.T(ctx, "avec thermostat", xl, ya1, {s: 14, w: 800, c: OR, a: "left", halo: true});
      /* cote de l'écart à la consigne */
      if (cote){ var xc = A.X(114), yA = A.Y(ts), yB = A.Y(K.T1), ca = on && t < 13.8 ? D.u(t, 9.6, 10.1) : 1, cn = dk ? "#eef3fb" : "#10305c"; ctx.save(); ctx.globalAlpha *= ca; D.arrow(ctx, xc, yA - 15, xc, yA - 1, cn, 1.8, 7); D.arrow(ctx, xc, yB + 22, xc, yB + 1.5, cn, 1.8, 7); D.T(ctx, "écart " + D.nz(ts - K.T1, 1) + " °C", A.R + 10, yE, {s: 14, w: 800, c: cn, a: "right", halo: true}); ctx.restore(); }
      D.dot(ctx, A.X(Math.min(z.tm, N)), A.Y(T), z.sans ? GR : OR, 5.5); if (!on) D.appel(ctx, A.R + 18, A.Y(ts), 8, VE, T0); D.dot(ctx, A.R + 18, A.Y(ts), VE, 7); V.end();
      /* cases : valeurs après 120 min */
      var q1 = on && t < 9.2, q2 = on && t < 17.1; ro.set(0, q1 ? "?" : D.nz(K.T1, 1) + " °C"); ro.set(1, q1 ? "?" : D.nz(+(K.T1 - ts).toFixed(1), 1) + " °C"); ro.set(2, q2 ? "?" : D.nz(K.T2, 1) + " °C"); ro.set(3, q1 ? "?" : D.fx(K.uf * 100, 0) + " % de la puissance");
      var d1 = K.T1 - ts, e1 = Math.abs(d1);
      if (on) nt(q1 ? "Le capteur mesure, le thermostat compare à la consigne, le radiateur répond : c'est la boucle de régulation." : "Ordre envoyé au radiateur = gain × écart. Il reste un petit écart : sans lui, le radiateur ne recevrait plus d'ordre.");
      else if (gn === 0) nt("Gain nul : le thermostat ne commande rien, c'est comme s'il n'y avait pas de régulation (la pièce suit l'extérieur).", "warn");
      else if (K.uf <= 0.001 && d1 > 0.5) nt("Chauffage à l'arrêt (0 %) : la pièce est plus chaude que la consigne et ce thermostat ne sait que chauffer, il ne peut pas refroidir. La température dérive vers celle de l'extérieur.", "warn");
      else if (K.uf >= 0.999 && e1 > 0.5) nt("Chauffage saturé à 100 % : la perturbation est trop forte, la consigne ne peut plus être tenue.", "warn");
      else if (e1 <= 0.5) nt("Écart de " + D.nz(e1, 1) + " °C seulement : la régulation compense bien, alors que sans régulation on dérive de " + D.nz(Math.abs(K.T2 - ts), 1) + " °C.", "ok");
      else nt("Écart de " + D.nz(e1, 1) + " °C : correction partielle. Augmente le gain pour réduire l'écart.", "warn"); }
    k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else if (jeu){ z.tm += dt * 14; if (z.tm >= N){ z.tm = N; jeu = false; } } render(); }).play(); drive(0);
  }
});
})();
/* </v8 b5-c03-thermostat> */

/* ---------- pompe à insuline ---------- */
SFA.sim({
  id: "b5-c03-pompe", ch: "c03", tag: "Défi",
  titre: "Pompe à insuline : tiens la glycémie 24 h",
  resume: "Débit de base, ratio insuline/glucides, avance du bolus → temps passé dans la cible.",
  but: "Une personne avec un diabète de type 1 porte une pompe (insuline sous la peau) et un capteur de glucose. Règle le débit de base, la dose de bolus (1 unité pour X g de glucides) et l'avance du bolus, puis regarde la journée défiler. Défi 1 : au moins 90 % du temps entre 0,7 et 1,8 g/L sans hypoglycémie. Défi 2 (expert) : 100 % du temps entre 0,7 et 1,4 g/L.",
  aRetenir: "Dans le diabète de type 1, on remplace la sécrétion de base par un débit basal continu et la réponse aux repas par un bolus calculé sur les glucides. Trop d'insuline provoque une hypoglycémie (danger : malaise), trop peu une hyperglycémie. Prendre le bolus un peu avant le repas suit mieux la montée du glucose.",
  piege: "Plus d'insuline n'est pas toujours mieux : une dose trop forte fait chuter la glycémie sous 0,7 g/L. Simulation pédagogique et non outil médical : ne sert pas à régler un vrai traitement.",
  build: function(k, S){
    var c = k.canvas(560), pal = S.draw.palette, D = S.draw;
    var basal = k.slider("Débit de base", 0, 2, 0.1, 0.6, "U/h");
    var icr = k.slider("1 unité d'insuline pour…", 4, 30, 1, 25, "g de glucides");
    var adv = k.slider("Bolus pris avant le repas", 0, 30, 5, 0, "min");
    var m1 = k.slider("Petit-déjeuner (8 h)", 20, 100, 5, 60, "g");
    var m2 = k.slider("Déjeuner (12 h 30)", 20, 100, 5, 70, "g");
    var m3 = k.slider("Dîner (19 h)", 20, 100, 5, 80, "g");
    var ro = k.readouts(["Temps dans la cible 0,7–1,8", "Glycémie min / max", "Hypo (< 0,7)", "Hyper (> 1,8)"]);
    var nt = k.note("", "");
    var tm = 360, an = 0, play = true, geo = {}, drag = false, cache = {}, rnd = B5.rng(9), P = [], i;
    for (i = 0; i < 40; i++) P.push({o: rnd(), y: rnd()});
    k.button("Lecture / pause de la journée", function(){ play = !play; }, true);
    var lp = k.loop(function(dt){ an += dt; if (play){ tm = (tm + dt * 90) % 1440; } k.redraw(); }); lp.play();
    c.cv.style.touchAction = "none";
    c.pointer(function(t, p){
      if (t === "down") drag = geo.ax && p.y > geo.gy;
      if (drag && (t === "down" || t === "drag")){ tm = B5.cl(geo.ax.ix(p.x) * 60, 0, 1439); play = false; }
      if (t === "up") drag = false;
    });
    function model(){
      var key = [basal.value, icr.value, adv.value, m1.value, m2.value, m3.value].join(); if (cache.key === key) return cache;
      var meals = [[480, m1.value], [750, m2.value], [1140, m3.value]];
      var bol = function(t){ var r = 0; meals.forEach(function(m){ var s = t - (m[0] - adv.value); if (s > 0) r += (m[1] / icr.value) * 40 * (s / 1600) * Math.exp(-s / 40); }); return r; };
      var inj = function(t){ return basal.value * 0.96 + bol(t); };
      var r = gluco({meals: meals, res: 0, cap: 0, base: basal.value * 0.96, T: 1440, inj: inj}), B = [];
      for (var t = 0; t < 1440; t++) B.push(bol(t));
      var G = r.G, inr = 0, tight = 0, hypo = 0, hyper = 0, mn = 9, mx = 0;
      G.forEach(function(g){ if (g >= 0.7 && g <= 1.8) inr++; if (g >= 0.7 && g <= 1.4) tight++; if (g < 0.7) hypo++; if (g > 1.8) hyper++; mn = Math.min(mn, g); mx = Math.max(mx, g); });
      cache = {key: key, meals: meals, G: G, B: B, BM: Math.max.apply(null, B) || 1, inr: inr, tight: tight, hypo: hypo, hyper: hyper, mn: mn, mx: mx};
      return cache;
    }
    k.draw(function(){
      var m = model(), ix = Math.min(1439, Math.floor(tm)), g = m.G[ix], bo = m.B[ix], rate = basal.value + bo * 60 / 40 / 0.96;
      var trend = m.G[Math.min(1439, ix + 10)] - m.G[Math.max(0, ix - 10)];
      c.clear(); var ctx = c.ctx, W = c.W, H = c.H, sh = 250;
      D.rrect(c, 6, 6, W - 12, sh, 12); var bg = ctx.createLinearGradient(0, 0, 0, sh);
      var night = tm < 420 || tm > 1320; bg.addColorStop(0, night ? "#e4e8f5" : "#f7f3ea"); bg.addColorStop(1, "#f2f5fa"); ctx.fillStyle = bg; ctx.fill();
      /* personne (buste) */
      var bx = Math.max(78, W * 0.22), skin = "#f1c9a5", skinD = "#c99068";
      B5.circ(c, bx, 46, 24, skin, skinD, 2);
      D.rrect(c, bx - 48, 74, 96, 150, 30); ctx.fillStyle = "#9fc1e6"; ctx.fill(); ctx.strokeStyle = "#5d86b5"; ctx.lineWidth = 2; ctx.stroke();
      D.rrect(c, bx - 70, 80, 22, 110, 11); ctx.fillStyle = "#9fc1e6"; ctx.fill(); ctx.stroke();
      D.rrect(c, bx + 48, 80, 22, 110, 11); ctx.fillStyle = "#9fc1e6"; ctx.fill(); ctx.stroke();
      /* capteur de glucose sur le bras */
      B5.circ(c, bx - 59, 104, 8, "#fff", "#5f6b7a", 2); B5.circ(c, bx - 59, 104, 3, pal.teal);
      for (i = 1; i <= 3; i++){ var wr = ((an * 1.2 + i / 3) % 1) * 18; ctx.globalAlpha = 1 - wr / 18; ctx.strokeStyle = pal.teal; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(bx - 59, 104, 8 + wr, -0.9, 0.9); ctx.stroke(); ctx.globalAlpha = 1; }
      D.text(c, "capteur", bx - 59, 126, {size: 9.5, color: "#2c3a4e", weight: 800});
      /* pompe à la ceinture + cathéter */
      var pX = bx + 10, pY = 196;
      ctx.strokeStyle = "#7d8ea3"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(pX + 30, pY - 6); ctx.bezierCurveTo(pX + 46, pY - 50, bx + 10, 150, bx - 10, 158); ctx.stroke();
      B5.circ(c, bx - 12, 158, 5, "#fff", "#5f6b7a", 1.6);
      var nd = Math.max(1, Math.round(B5.cl(rate / 6, 0, 1) * 8));
      for (i = 0; i < nd; i++){ var f = (P[i].o + an * (0.3 + rate * 0.12)) % 1, tt = f, u = 1 - tt;
        var qx = u * u * u * (pX + 30) + 3 * u * u * tt * (pX + 46) + 3 * u * tt * tt * (bx + 10) + tt * tt * tt * (bx - 10), qy = u * u * u * (pY - 6) + 3 * u * u * tt * (pY - 50) + 3 * u * tt * tt * 150 + tt * tt * tt * 158;
        B5.circ(c, qx, qy, 2.6, pal.violet); }
      D.rrect(c, pX, pY - 8, 56, 40, 8); ctx.fillStyle = "#3a4656"; ctx.fill();
      D.rrect(c, pX + 5, pY - 3, 46, 20, 4); ctx.fillStyle = bo > 0.05 ? "#ece4ff" : "#e8f3ec"; ctx.fill();
      D.text(c, S.fmt(rate, 1) + " U/h", pX + 28, pY + 7, {size: 10, color: "#13233a", weight: 800, mono: true});
      D.text(c, bo > 0.05 ? "bolus" : "basal", pX + 28, pY + 25, {size: 9, color: "#fff", weight: 800});
      D.text(c, "pompe", pX + 28, pY + 44, {size: 10, color: "#2c3a4e", weight: 800});
      /* horloge 24 h */
      var cr = Math.min(52, (W - bx - 90) / 2 - 8), cx = W - cr - 22, cy = 66;
      B5.circ(c, cx, cy, cr, "#fff", "#8a95a3", 2);
      for (i = 0; i < 24; i++){ var aa = i / 24 * 2 * Math.PI - Math.PI / 2; D.line(c, cx + Math.cos(aa) * (cr - (i % 6 ? 4 : 8)), cy + Math.sin(aa) * (cr - (i % 6 ? 4 : 8)), cx + Math.cos(aa) * cr, cy + Math.sin(aa) * cr, "#8a95a3", i % 6 ? 1 : 2); }
      [[0, "0 h"], [6, "6"], [12, "12"], [18, "18"]].forEach(function(q){ var aa = q[0] / 24 * 2 * Math.PI - Math.PI / 2; D.text(c, q[1], cx + Math.cos(aa) * (cr - 16), cy + Math.sin(aa) * (cr - 16), {size: 9.5, color: pal.grey}); });
      m.meals.forEach(function(q, j){ var aa = q[0] / 1440 * 2 * Math.PI - Math.PI / 2, mx0 = cx + Math.cos(aa) * (cr + 9), my0 = cy + Math.sin(aa) * (cr + 9), on = tm >= q[0] && tm < q[0] + 40; B5.circ(c, mx0, my0, on ? 8 : 6, on ? pal.amber : "#fbe3c4", "#b2620f", 1.5); });
      var ah = tm / 1440 * 2 * Math.PI - Math.PI / 2; D.line(c, cx, cy, cx + Math.cos(ah) * (cr - 10), cy + Math.sin(ah) * (cr - 10), pal.ink, 3); B5.circ(c, cx, cy, 3.5, pal.ink);
      var hh = Math.floor(tm / 60), mm = Math.floor(tm % 60);
      D.text(c, hh + " h " + (mm < 10 ? "0" : "") + mm, cx, cy + cr + 22, {size: 12, color: pal.ink, weight: 800});
      /* lecteur de glycémie */
      var zc = g < 0.7 ? "#b2620f" : g > 1.8 ? "#a31d0e" : "#13233a";
      D.display(c, g.toFixed(2).replace(".", ",") + (trend > 0.05 ? " ↑" : trend < -0.05 ? " ↓" : " →"), cx, 186, {w: Math.min(128, 2 * cr + 20), h: 46, size: 16, caption: "glycémie (g/L)", color: zc, screen: g < 0.7 ? "#fde7cf" : g > 1.8 ? "#fbe0db" : "#e8f3ec"});
      var cur = null; m.meals.forEach(function(q, j){ if (tm >= q[0] - adv.value - 5 && tm < q[0] + 60) cur = ["petit-déjeuner", "déjeuner", "dîner"][j] + " : " + q[1] + " g"; });
      if (cur) D.label(c, cur, cx, 226, {color: pal.amber, size: 10.5});
      else if (g < 0.7) D.label(c, "hypoglycémie !", cx, 226, {color: "#b2620f", size: 10.5});
      /* ---------- courbe 24 h ---------- */
      var gy = sh + 14; geo.gy = gy - 4; D.panel(c, 6, gy - 2, W - 12, H - gy - 2, {shadow: false, fill: "#fbfcfe"});
      var ax = D.axes(c, {x0: 0, x1: 24, y0: 0, y1: 3.5, xl: "heure · glisse pour te déplacer", stepX: 4, stepY: 0.5, t: gy + 24, b: 58, l: 42, r: 16}); geo.ax = ax;
      D.text(c, "glycémie (g/L)", 14, gy + 12, {size: 11, color: pal.grey, align: "left"});
      ctx.fillStyle = "rgba(36,119,90,.10)"; ctx.fillRect(ax.L, ax.Y(1.8), ax.R - ax.L, ax.Y(0.7) - ax.Y(1.8));
      ctx.fillStyle = "rgba(36,119,90,.10)"; ctx.fillRect(ax.L, ax.Y(1.4), ax.R - ax.L, ax.Y(0.7) - ax.Y(1.4));
      ctx.fillStyle = "rgba(194,106,12,.12)"; ctx.fillRect(ax.L, ax.Y(0.7), ax.R - ax.L, ax.B - ax.Y(0.7));
      D.text(c, "cible 0,7–1,8", ax.R - 6, ax.Y(1.62), {align: "right", size: 10.5, color: pal.green});
      D.text(c, "hypo", ax.R - 6, ax.Y(0.35), {align: "right", size: 10.5, color: "#b2620f"});
      m.meals.forEach(function(q, j){ D.line(c, ax.X(q[0] / 60), ax.T, ax.X(q[0] / 60), ax.B, pal.amber, 1.2, [4, 4]); });
      B5.poly(c, ax, m.G.map(function(v, t){ return [t / 60, v]; }), pal.violet, 2.8);
      /* insuline délivrée sous l'axe */
      var by0 = H - 14, bh = 12;
      for (var t2 = 0; t2 < 1440; t2 += 10){ var v = basal.value / 2 + m.B[t2] / m.BM; ctx.fillStyle = m.B[t2] > 0.05 ? pal.violet : "rgba(98,54,196,.35)"; var hb = Math.min(bh, 2 + v * bh); ctx.fillRect(ax.X(t2 / 60), by0 - hb, Math.max(1, ax.X(10 / 60) - ax.X(0) - 0.6), hb); }
      D.text(c, "insuline", ax.L - 4, by0 - 6, {align: "right", size: 9.5, color: pal.violet});
      D.line(c, ax.X(tm / 60), ax.T, ax.X(tm / 60), by0, pal.ink, 1.2, [4, 3]); D.dot(c, ax.X(tm / 60), ax.Y(Math.min(3.5, g)), 5, pal.violet);
      var pc = 100 * m.inr / 1440, pt = 100 * m.tight / 1440;
      ro.set(0, S.fmt(pc, 0) + " % (0,7–1,4 : " + S.fmt(pt, 0) + " %)"); ro.set(1, S.fmt(m.mn, 2) + " / " + S.fmt(m.mx, 2) + " g/L"); ro.set(2, S.fmt(m.hypo / 60, 1) + " h"); ro.set(3, S.fmt(m.hyper / 60, 1) + " h");
      if (m.hypo > 0) nt.set("Hypoglycémie : " + S.fmt(m.hypo / 60, 1) + " h sous 0,7 g/L (minimum " + S.fmt(m.mn, 2) + "). Dose trop forte : réduis le bolus (plus de grammes par unité) ou le débit de base.", "warn");
      else if (pt >= 99.95) nt.set("Défi expert réussi : toute la journée entre 0,7 et 1,4 g/L, sans hypoglycémie. Le bolus pris en avance compense le délai d'action de l'insuline injectée sous la peau.", "ok");
      else if (pc >= 90) nt.set("Défi 1 réussi : " + S.fmt(pc, 0) + " % du temps dans la cible, sans hypoglycémie. Défi expert : 100 % entre 0,7 et 1,4 g/L (pense à l'avance du bolus).", "ok");
      else nt.set("Seulement " + S.fmt(pc, 0) + " % dans la cible : encore " + S.fmt(m.hyper / 60, 1) + " h au-dessus de 1,8 g/L. Augmente le bolus (moins de grammes par unité), le débit de base, ou prends le bolus plus tôt.", "warn");
    });
  }
});
})();
