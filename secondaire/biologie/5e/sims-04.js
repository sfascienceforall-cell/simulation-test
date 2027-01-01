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
/* Chapitre 4 · Homéostasie et thermorégulation */
(function(){
var CORE_C = 245;       /* kJ/K : 70 kg × 3,5 kJ/(kg·K) */
function dTh(net){ return net * 3600 / (CORE_C * 1000); }     /* K/h pour un bilan net en W */
/* bilan thermique d'un adulte au repos (modèle simplifié) */
function thermo(Ta, iso){
  var K = 14, loss0 = K * (33 - Ta) / (1 + 0.8 * iso), P0 = 80, o = {loss0: loss0, vc: 0, vd: 0, shiv: 0, E: 0, net: 0, loss: loss0, regime: ""};
  if (loss0 <= 0){ o.E = P0 - loss0; o.vd = 1; o.loss = loss0; o.regime = "chaud"; }
  else {
    var lC = loss0 * 0.65, lD = loss0 * 1.6;
    if (lC > P0){ o.vc = 1; o.shiv = Math.min(240, lC - P0); o.loss = lC; o.net = P0 + o.shiv - lC; o.regime = "froid"; }
    else if (lD >= P0){ var f = P0 / loss0; o.loss = P0; if (f < 1) o.vc = (1 - f) / 0.35; else o.vd = (f - 1) / 0.6; o.regime = "neutre"; }
    else { o.vd = 1; o.loss = lD; o.E = P0 - lD; o.regime = "chaud"; }
  }
  if (o.E > 700){ o.net = o.E - 700; o.E = 700; }
  o.prod = P0 + o.shiv; o.sweat = o.E / 0.675;
  return o;
}
SFA.sim({
  id: "b5-c04-temperature", ch: "c04", tag: "Classique",
  titre: "De −10 à 40 °C : les réponses du corps",
  resume: "Température extérieure et vêtements → vasomotricité, frissons, sudation.",
  but: "Fais varier la température de l'air (curseur, ou glisse sur le graphique) et l'épaisseur des vêtements. Observe le corps : vaisseaux de la peau, frissons, sueur. Repère les zones où le corps règle sa température par la peau seule, puis par les frissons, puis par la sueur, et la limite où la régulation est dépassée (température du corps qui dérive).",
  aRetenir: "La température du corps (≈ 37 °C) dépend du bilan chaleur produite − chaleur perdue. Quand il fait froid : vasoconstriction (moins de chaleur perdue par la peau), puis frissons (plus de chaleur produite). Quand il fait chaud : vasodilatation, puis sudation (l'évaporation refroidit). Le centre de régulation est l'hypothalamus.",
  piege: "La température du corps ne suit pas celle de l'extérieur tant que la régulation fonctionne. Et le froid « ne donne pas » la grippe : les infections sont dues à des virus. Valeurs d'un adulte au repos, modèle simplifié (chaleur produite au repos : 80 W).",
  build: function(k, S){
    var c = k.canvas(500), pal = S.draw.palette, D = S.draw;
    var Ta = k.slider("Température de l'air", -10, 40, 1, 10, "°C");
    var iso = k.slider("Vêtements (0 = nu, 1 = habits légers, 2 = tenue chaude)", 0, 2, 0.25, 1, "");
    var ro = k.readouts(["Production de chaleur", "Chaleur perdue", "Sudation", "Température du corps après 1 h"]);
    var nt = k.note("", "");
    var tm = 0, geo = {}, drag = false;
    var lp = k.loop(function(dt){ tm += dt; k.redraw(); }); lp.play();
    c.cv.style.touchAction = "none";
    c.pointer(function(t, p){ if (t === "down") drag = p.y > geo.gy; if (drag && (t === "down" || t === "drag") && geo.ax){ Ta.set(Math.max(-10, Math.min(40, Math.round(geo.ax.ix(p.x))))); k.redraw(); } if (t === "up") drag = false; });
    k.draw(function(){
      var r = thermo(Ta.value, iso.value), T, a = [], b = [], cc = [];
      for (T = -10; T <= 40; T += 1){ var q = thermo(T, iso.value); a.push([T, q.vc * 100]); b.push([T, q.shiv / 240 * 100]); cc.push([T, Math.max(q.E / 700 * 100, 0)]); }
      c.clear(); var ctx = c.ctx, W = c.W, H = c.H, sh = 262, ta = Ta.value;
      var warm = B5.cl((ta + 10) / 50, 0, 1);
      D.rrect(c, 8, 8, W - 16, sh, 12); var bg = ctx.createLinearGradient(0, 0, 0, sh); bg.addColorStop(0, "rgb(" + Math.round(190 + 62 * warm) + "," + Math.round(212 + 8 * warm) + "," + Math.round(245 - 70 * warm) + ")"); bg.addColorStop(1, "#f8f6f0"); ctx.fillStyle = bg; ctx.fill();
      ctx.save(); D.rrect(c, 8, 8, W - 16, sh, 12); ctx.clip();
      if (ta < 5){ for (var f = 0; f < 14; f++){ B5.circ(c, 20 + (f * 53) % (W - 40), 14 + ((f * 41 + tm * 28) % (sh - 20)), 2.4, "#fff", "#b8c6d6", 1); } }
      if (ta > 28){ D.glow(c, W - 50, 44, 60, pal.yellow, .85); B5.circ(c, W - 50, 44, 18, pal.yellow); }
      ctx.restore();
      D.text(c, "air " + S.fmt(ta, 0) + " °C", 20, 24, {align: "left", size: 13, color: pal.ink, weight: 900});
      /* ----- silhouette ----- */
      var fx = Math.min(130, W * 0.28), fy = 62, sc = Math.min(1, (sh - 80) / 190) * 1.0, shiv = B5.cl(r.shiv / 240, 0, 1), vd = r.vd, vc = r.vc;
      var skin = vd > vc ? "rgb(" + Math.round(244 + 8 * vd) + "," + Math.round(190 - 60 * vd) + "," + Math.round(170 - 50 * vd) + ")" : "rgb(" + Math.round(244 - 20 * vc) + "," + Math.round(200 + 10 * vc) + "," + Math.round(186 + 40 * vc) + ")";
      var jx = Math.sin(tm * 38) * shiv * 2.2, jy = Math.cos(tm * 33) * shiv * 1.6;
      ctx.save(); ctx.translate(fx + jx, fy + jy); ctx.scale(sc, sc);
      ctx.fillStyle = skin; ctx.strokeStyle = "#b9856a"; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(0, 0, 21, 0, 7); ctx.fill(); ctx.stroke();                         /* tête */
      D.rrect(c, -9, 18, 18, 14, 5); ctx.fill(); ctx.stroke();                                  /* cou */
      D.rrect(c, -30, 30, 60, 86, 18); ctx.fill(); ctx.stroke();                                /* tronc */
      D.rrect(c, -46, 36, 17, 78, 8); ctx.fill(); ctx.stroke(); D.rrect(c, 29, 36, 17, 78, 8); ctx.fill(); ctx.stroke();   /* bras */
      D.rrect(c, -27, 112, 25, 86, 10); ctx.fill(); ctx.stroke(); D.rrect(c, 2, 112, 25, 86, 10); ctx.fill(); ctx.stroke(); /* jambes */
      /* vaisseaux de la peau */
      var vw = 1 + 4 * Math.abs(vd - vc), vcol = vd > vc ? "rgba(192,50,29," + (0.3 + .6 * vd) + ")" : "rgba(60,90,170," + (0.2 + .6 * vc) + ")";
      ctx.strokeStyle = vcol; ctx.lineWidth = vd > vc ? 1 + 3.5 * vd : 2.2 - 1.2 * vc;
      for (var v = -18; v <= 18; v += 12){ ctx.beginPath(); ctx.moveTo(v, 38); ctx.bezierCurveTo(v + 6, 62, v - 6, 84, v + 2, 108); ctx.stroke(); }
      /* vêtements */
      if (iso.value > 0){ var al = Math.min(.9, .25 + iso.value * .32); ctx.fillStyle = "rgba(60,110,170," + al + ")"; D.rrect(c, -31, 36, 62, 56 + iso.value * 14, 12); ctx.fill(); if (iso.value > 1){ ctx.fillStyle = "rgba(40,80,140," + al + ")"; D.rrect(c, -29, 112, 27, 60, 8); ctx.fill(); D.rrect(c, 2, 112, 27, 60, 8); ctx.fill(); D.rrect(c, -49, 36, 20, 60, 8); ctx.fill(); D.rrect(c, 29, 36, 20, 60, 8); ctx.fill(); } }
      /* visage */
      ctx.fillStyle = "#3a2a22"; ctx.beginPath(); ctx.arc(-7, -3, 2.2, 0, 7); ctx.arc(7, -3, 2.2, 0, 7); ctx.fill();
      ctx.strokeStyle = "#3a2a22"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(0, ta > 30 ? 10 : 6, 6, ta > 30 ? 1.2 * Math.PI : 0.15 * Math.PI, ta > 30 ? 1.8 * Math.PI : 0.85 * Math.PI); ctx.stroke();
      ctx.restore();
      /* sueur */
      var nsw = Math.round(r.sweat / 12); for (var s = 0; s < Math.min(14, nsw); s++){ var sx = fx + (s % 2 ? 1 : -1) * (14 + (s * 13) % 34) * sc, sy = fy + 20 + (((tm * 55 + s * 29) % 90)) * sc; ctx.fillStyle = "rgba(47,127,209,.8)"; ctx.beginPath(); ctx.arc(sx, sy, 3.2, 0, 7); ctx.fill(); ctx.beginPath(); ctx.moveTo(sx - 2.6, sy - 1); ctx.lineTo(sx, sy - 7); ctx.lineTo(sx + 2.6, sy - 1); ctx.fill(); }
      if (shiv > 0.05) D.label(c, "frissons", fx - 62 * sc - 28, fy + 70 * sc, {color: pal.red, size: 11});
      if (r.sweat > 5) D.label(c, "sueur", fx + 62 * sc + 28, fy + 30 * sc, {color: pal.blue, size: 11});
      D.label(c, vd > vc + .05 ? "vasodilatation" : vc > .05 ? "vasoconstriction" : "vaisseaux normaux", fx, 8 + sh - 14, {color: vd > vc ? pal.red : pal.acc, size: 11});
      /* bilan chaleur : balance */
      var bx = fx + 90 * sc + 40, bw = W - bx - 24, pr = r.prod, lo = Math.max(0, r.loss) + r.E, dT = dTh(r.net);
      D.panel(c, bx - 10, 20, bw + 20, 230, {shadow: false, fill: "rgba(255,255,255,.88)"});
      D.text(c, "Bilan de chaleur", bx + bw / 2, 38, {size: 12, color: pal.ink, weight: 900});
      function bar(y, lab, val, col){ D.text(c, lab + " : " + S.fmt(val, 0) + " W", bx, y, {align: "left", size: 11.5, color: col, weight: 800}); D.rrect(c, bx, y + 10, bw, 16, 8); ctx.fillStyle = "#e3e7ed"; ctx.fill(); var wv = Math.max(6, bw * B5.cl(val / 400, 0, 1)); D.rrect(c, bx, y + 10, wv, 16, 8); ctx.fillStyle = col; ctx.fill(); }
      bar(62, "Production", pr, pal.red); bar(114, "Pertes (peau + évaporation)", lo, pal.teal);
      D.display(c, S.fmt(37 + dT, 1) + " °C", bx + bw / 2, 198, {w: Math.min(130, bw), h: 56, size: 22, caption: "température du corps (1 h)", color: Math.abs(dT) > .05 ? "#a31d0e" : "#13233a"});
      D.text(c, "échelle 0–400 W", bx + bw, 154, {align: "right", size: 10, color: pal.grey});
      /* ---------- courbes ---------- */
      var gy = sh + 22; geo.gy = gy - 6;
      D.panel(c, 8, gy - 4, W - 16, H - gy - 4, {shadow: false, fill: "#fbfcfe"});
      var ax = D.axes(c, {x0: -10, x1: 40, y0: 0, y1: 100, xl: "T air (°C)  ·  glisse le repère", stepX: 10, stepY: 50, t: gy + 10, b: 36, l: 40, r: 18});
      geo.ax = ax; D.text(c, "% du maximum", 14, gy + 4, {size: 11, color: pal.grey, align: "left"});
      B5.poly(c, ax, a, pal.teal, 2.6); B5.poly(c, ax, b, pal.red, 2.6); B5.poly(c, ax, cc, pal.amber, 2.6);
      D.legend(c, [[pal.teal, "vasoconstriction"], [pal.red, "frissons"], [pal.amber, "sudation"]], ax.R - 4, ax.T + 2, {align: "right"});
      D.line(c, ax.X(ta), ax.T, ax.X(ta), ax.B, pal.ink, 1.5, [5, 4]);
      ro.set(0, S.fmt(pr, 0) + " W"); ro.set(1, S.fmt(Math.max(0, r.loss), 0) + " W"); ro.set(2, S.fmt(r.sweat, 0) + " g/h"); ro.set(3, S.fmt(37 + dT, 1) + " °C");
      if (dT < -0.05) nt.set("Régulation dépassée : malgré 4 fois la production de repos (frissons maximaux), le corps perd plus qu'il ne produit : hypothermie (≈ " + S.fmt(dT, 1) + " °C par heure).", "warn");
      else if (dT > 0.05) nt.set("Évaporation maximale dépassée dans ce modèle : la température du corps monte de " + S.fmt(dT, 1) + " °C par heure.", "warn");
      else if (r.regime === "froid") nt.set("Froid : vasoconstriction maximale puis frissons (" + S.fmt(r.shiv, 0) + " W supplémentaires) : la température se maintient à 37 °C.", "warn");
      else if (r.regime === "chaud") nt.set("Chaud : vasodilatation maximale puis sudation (" + S.fmt(r.sweat, 0) + " g/h d'eau évaporée) : 37 °C maintenus.", "warn");
      else nt.set("Zone de régulation par la seule circulation de la peau : vasoconstriction " + S.fmt(r.vc * 100, 0) + " %, vasodilatation " + S.fmt(r.vd * 100, 0) + " %.", "ok");
    });
  }
});

/* ---------- coup de chaleur ---------- */
function ps(T){ return 0.6112 * Math.exp(17.62 * T / (243.12 + T)); }    /* kPa */
SFA.sim({
  id: "b5-c04-chaleur", ch: "c04", tag: "Sécurité",
  titre: "Coup de chaleur : humidité, effort, température",
  resume: "Air chaud et humide + effort → la sueur s'évapore-t-elle assez, ou ruisselle-t-elle sans refroidir ?",
  but: "Règle la température, l'humidité et l'effort, puis regarde le coureur : la sueur qui s'évapore le refroidit, celle qui ruisselle ne sert à rien. Glisse le point sur le graphique du bas pour changer l'humidité. Défi : pour la température et l'effort choisis, trouve l'humidité la plus haute (à 5 % près) qui évite toute accumulation de chaleur.",
  aRetenir: "Pour rester à 37 °C quand il fait chaud, le corps doit évaporer de la sueur. Mais l'évaporation est limitée par l'humidité de l'air : à 100 % d'humidité, la sueur ne s'évapore plus et ruisselle sans refroidir. L'effort produit de la chaleur (plusieurs centaines de watts). Au-delà de 40 °C : coup de chaleur, urgence vitale.",
  piege: "Boire ne suffit pas : si l'air est saturé d'eau, la sueur ne refroidit plus. Et le thermomètre de l'air seul ne dit rien : c'est la combinaison température, humidité et effort qui compte. Valeurs d'un modèle simplifié, non utilisables pour juger un risque réel.",
  build: function(k, S){
    var c = k.canvas(610), pal = S.draw.palette, D = S.draw;
    var Ta = k.slider("Température de l'air", 20, 45, 1, 33, "°C");
    var RH = k.slider("Humidité relative", 10, 100, 5, 70, "%");
    var P = k.slider("Production de chaleur (effort)", 80, 800, 20, 400, "W");
    var ro = k.readouts(["Évaporation nécessaire", "Évaporation possible", "Chaleur stockée", "Temps avant 40 °C"]);
    var nt = k.note("", "");
    var tm = 0, an = 0, play = true, geo = {}, drag = 0, rnd = B5.rng(13), Q = [], i;
    for (i = 0; i < 80; i++) Q.push({o: rnd(), u: rnd(), v: rnd()});
    k.button("Lecture / pause (2 h d'effort)", function(){ play = !play; if (play && tm >= 120) tm = 0; }, true);
    var lp = k.loop(function(dt){ an += dt; if (play){ tm += dt * 8; if (tm >= 120){ tm = 120; play = false; } } k.redraw(); }); lp.play();
    c.cv.style.touchAction = "none";
    c.pointer(function(t, p){
      if (t === "down") drag = geo.ax2 && p.y > geo.y2 ? 2 : geo.ax1 && p.y > geo.y1 ? 1 : 0;
      if (drag === 2 && (t === "down" || t === "drag")) RH.set(B5.cl(Math.round(geo.ax2.ix(p.x) / 5) * 5, 10, 100));
      if (drag === 1 && (t === "down" || t === "drag")){ tm = B5.cl(geo.ax1.ix(p.x), 0, 120); play = false; }
      if (t === "up") drag = 0;
    });
    function emax(T, rh){ return Math.max(0, 74 * 1.8 * (ps(35) - rh / 100 * ps(T))); }
    k.draw(function(){
      var dry = 14 * (35 - Ta.value), Ereq = P.value - dry, Em = Math.min(emax(Ta.value, RH.value), 1000);
      var E = Math.max(0, Math.min(Ereq, Em)), stor = Ereq > 0 ? Math.max(0, Ereq - Em) : 0, rate = dTh(stor);
      var Tc = Math.min(42, 37 + rate * tm / 60), heat = B5.cl((Tc - 37) / 4, 0, 1);
      var rhLim = (ps(35) - Math.max(0, Ereq) / 133.2) / ps(Ta.value) * 100;
      c.clear(); var ctx = c.ctx, W = c.W, H = c.H, sh = 262;
      /* air : couleur selon la température, vapeur d'eau selon l'humidité */
      var hot = B5.cl((Ta.value - 20) / 25, 0, 1);
      D.rrect(c, 6, 6, W - 12, sh, 12); var bg = ctx.createLinearGradient(0, 0, 0, sh);
      bg.addColorStop(0, "rgb(" + Math.round(236 + 18 * hot) + "," + Math.round(240 - 40 * hot) + "," + Math.round(246 - 110 * hot) + ")"); bg.addColorStop(1, "#f6efe4"); ctx.fillStyle = bg; ctx.fill();
      ctx.save(); D.rrect(c, 6, 6, W - 12, sh, 12); ctx.clip();
      var nv = Math.round(RH.value / 100 * 70);
      for (i = 0; i < nv; i++){ var q = Q[i], vx = 10 + ((q.o * (W - 20) + an * 6 * (q.v + 0.3)) % (W - 20)), vy = 14 + q.u * (sh - 40); B5.circ(c, vx, vy, 2.2, "rgba(47,127,209,.35)"); }
      if (Ta.value >= 30){ D.glow(c, W - 34, 30, 50, pal.yellow, 0.4 + 0.4 * hot); B5.circ(c, W - 34, 30, 14, pal.yellow); }
      /* sol */
      ctx.fillStyle = "#d9c7a4"; ctx.fillRect(6, sh - 26, W - 12, 32);
      for (i = 0; i < 12; i++){ var gx = ((i * 47 - an * 60 * (P.value / 400)) % (W + 40) + W + 40) % (W + 40) - 20; D.line(c, gx, sh - 14, gx + 14, sh - 14, "#bba57c", 2); }
      ctx.restore();
      D.text(c, "air " + Ta.value + " °C · humidité " + RH.value + " %", 16, 22, {align: "left", size: 12, color: pal.ink, weight: 900});
      D.text(c, "• vapeur d'eau", 16, 40, {align: "left", size: 10, color: pal.blue, weight: 700});
      /* coureur */
      var fx = Math.max(84, W * 0.24), gyd = sh - 26, sp = 4 + P.value / 80, ph = an * sp;
      var skin = "rgb(" + Math.round(236 + 12 * heat) + "," + Math.round(186 - 70 * heat) + "," + Math.round(150 - 60 * heat) + ")", sk2 = "#a86a4a";
      var hip = [fx, gyd - 84], sho = [fx + 8, gyd - 150], head = [fx + 14, gyd - 172];
      function limb(a, l1, l2, a1, a2, w, col){ var kx = a[0] + Math.sin(a1) * l1, ky = a[1] + Math.cos(a1) * l1, fx2 = kx + Math.sin(a1 + a2) * l2, fy2 = ky + Math.cos(a1 + a2) * l2; ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(kx, ky); ctx.lineTo(fx2, fy2); ctx.stroke(); }
      var s1 = Math.sin(ph);
      limb(hip, 42, 42, 0.6 * s1, -0.9 * Math.max(0, s1) - 0.2, 13, "#7d5a48"); limb(sho, 30, 28, -0.8 * s1, -1.3, 9, "#b07a5c");
      ctx.strokeStyle = "#2f7fd1"; ctx.lineWidth = 26; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(hip[0], hip[1]); ctx.lineTo(sho[0], sho[1]); ctx.stroke();
      limb(hip, 42, 42, -0.6 * s1, -0.9 * Math.max(0, -s1) - 0.2, 13, skin); limb(sho, 30, 28, 0.8 * s1, -1.3, 9, skin);
      ctx.strokeStyle = "#1f5fa8"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(hip[0] - 12, hip[1] + 6); ctx.lineTo(hip[0] + 12, hip[1] + 6); ctx.stroke();
      B5.circ(c, head[0], head[1], 15, skin, sk2, 2);
      B5.circ(c, head[0] + 6, head[1] - 3, 1.8, "#3a2a22");
      /* chaleur produite par les muscles */
      D.glow(c, fx + 4, gyd - 110, 40 + 50 * P.value / 800, pal.red, 0.08 + 0.3 * P.value / 800);
      /* sueur : gouttes qui s'évaporent (vapeur) ou qui ruissellent */
      var nsw = Math.min(16, Math.round(Math.max(0, Ereq) / 45)), fev = Ereq > 0 ? E / Ereq : 0;
      for (i = 0; i < nsw; i++){
        var q2 = Q[i + 10], bx0 = fx - 12 + q2.u * 30, by0 = gyd - 160 + q2.v * 80, f = (q2.o + an * 0.5) % 1;
        if (i < Math.round(nsw * fev)){ ctx.globalAlpha = 1 - f; ctx.strokeStyle = "#7fb3e6"; ctx.lineWidth = 1.8; ctx.beginPath(); var wy = by0 - f * 50; ctx.moveTo(bx0, wy); ctx.quadraticCurveTo(bx0 + 5, wy - 5, bx0, wy - 10); ctx.quadraticCurveTo(bx0 - 5, wy - 15, bx0, wy - 20); ctx.stroke(); ctx.globalAlpha = 1; }
        else { var dy = by0 + f * (gyd - by0); ctx.fillStyle = "rgba(47,127,209,.85)"; ctx.beginPath(); ctx.moveTo(bx0, dy - 6); ctx.quadraticCurveTo(bx0 + 4, dy, bx0, dy + 2); ctx.quadraticCurveTo(bx0 - 4, dy, bx0, dy - 6); ctx.fill(); }
      }
      /* bilan : nécessaire / possible + température centrale */
      var bx = Math.max(fx + 70, W * 0.52), bw = W - bx - 18;
      D.panel(c, bx - 8, 52, bw + 16, 200, {shadow: false, fill: "rgba(255,255,255,.9)"});
      D.text(c, "Évaporation de sueur", bx + bw / 2, 67, {size: 11.5, color: pal.ink, weight: 900});
      function bar(y, lab, val, col){ D.text(c, lab + " " + S.fmt(Math.max(0, val), 0) + " W", bx, y, {align: "left", size: 10.5, color: col, weight: 800}); D.rrect(c, bx, y + 8, bw, 12, 6); ctx.fillStyle = "#e3e7ed"; ctx.fill(); var wv = bw * B5.cl(val / 1000, 0, 1); if (wv > 1){ D.rrect(c, bx, y + 8, Math.max(6, wv), 12, 6); ctx.fillStyle = col; ctx.fill(); } }
      bar(84, "nécessaire", Ereq, pal.red); bar(114, "possible (air)", Em, pal.teal);
      if (stor > 0){ var x1 = bx + bw * B5.cl(Em / 1000, 0, 1), x2 = bx + bw * B5.cl(Ereq / 1000, 0, 1); ctx.fillStyle = "rgba(192,50,29,.25)"; ctx.fillRect(x1, 92, Math.max(2, x2 - x1), 12); }
      D.text(c, "échelle 0–1000 W", bx + bw, 141, {align: "right", size: 9.5, color: pal.grey});
      ctx.strokeStyle = "#7fb3e6"; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(bx + 4, 162); ctx.quadraticCurveTo(bx + 9, 157, bx + 4, 152); ctx.quadraticCurveTo(bx - 1, 147, bx + 4, 142 + 0); ctx.stroke();
      D.text(c, "s'évapore : refroidit", bx + 14, 155, {align: "left", size: 10, color: "#2f6fb0", weight: 800});
      ctx.fillStyle = "rgba(47,127,209,.85)"; ctx.beginPath(); ctx.moveTo(bx + 4, 168); ctx.quadraticCurveTo(bx + 9, 176, bx + 4, 179); ctx.quadraticCurveTo(bx - 1, 176, bx + 4, 168); ctx.fill();
      D.text(c, "ruisselle : inutile", bx + 14, 174, {align: "left", size: 10, color: pal.red, weight: 800});
      D.display(c, S.fmt(Tc, 1) + " °C", bx + bw / 2, 216, {w: Math.min(124, bw), h: 46, size: 18, caption: "T centrale à " + Math.round(tm) + " min", color: Tc >= 40 ? "#a31d0e" : "#13233a", screen: Tc >= 40 ? "#fbe0db" : "#e8f3ec"});
      /* ---------- courbe 1 : température centrale ---------- */
      var y1 = sh + 12; geo.y1 = y1; D.panel(c, 6, y1, W - 12, 150, {shadow: false, fill: "#fbfcfe"});
      var ax = D.axes(c, {x0: 0, x1: 120, y0: 36, y1: 42, xl: "t (min)", stepX: 20, stepY: 1, t: y1 + 22, b: H - (y1 + 122), l: 40, r: 16}); geo.ax1 = ax;
      D.text(c, "T centrale (°C)", 14, y1 + 11, {size: 11, color: pal.grey, align: "left"});
      ctx.fillStyle = "rgba(180,35,24,.10)"; ctx.fillRect(ax.L, ax.Y(42), ax.R - ax.L, ax.Y(40) - ax.Y(42));
      D.text(c, "coup de chaleur (≥ 40 °C)", ax.R - 6, ax.Y(41.2), {align: "right", size: 10.5, color: pal.red});
      var pts = []; for (var t = 0; t <= 120; t += 2) pts.push([t, Math.min(42, 37 + rate * t / 60)]);
      B5.poly(c, ax, pts, "rgba(98,54,196,.25)", 2); B5.poly(c, ax, pts.filter(function(p){ return p[0] <= tm; }).concat([[tm, Tc]]), pal.violet, 3);
      D.dot(c, ax.X(tm), ax.Y(Tc), 5, pal.violet);
      /* ---------- courbe 2 : évaporation possible selon l'humidité (point à glisser) ---------- */
      var y2 = y1 + 162; geo.y2 = y2; D.panel(c, 6, y2, W - 12, H - y2 - 4, {shadow: false, fill: "#fbfcfe"});
      var ax2 = D.axes(c, {x0: 10, x1: 100, y0: 0, y1: 1000, xl: "humidité (%) · glisse le point", stepX: 10, stepY: 250, t: y2 + 22, b: 34, l: 40, r: 16}); geo.ax2 = ax2;
      D.text(c, "évaporation (W)", 14, y2 + 11, {size: 11, color: pal.grey, align: "left"});
      var pe = []; for (var h = 10; h <= 100; h += 2) pe.push([h, Math.min(1000, emax(Ta.value, h))]);
      var ev = B5.cl(Ereq, 0, 1000);
      D.area(c, ax2, function(x){ return Math.min(1000, emax(Ta.value, x)); }, 10, 100, pal.teal, 0.1);
      B5.poly(c, ax2, pe, pal.teal, 2.6);
      D.line(c, ax2.L, ax2.Y(ev), ax2.R, ax2.Y(ev), pal.red, 2, [6, 4]);
      D.label(c, "nécessaire", ax2.R - 4, ax2.Y(ev) - 12, {align: "right", color: pal.red, size: 10});
      D.dot(c, ax2.X(RH.value), ax2.Y(Math.min(1000, emax(Ta.value, RH.value))), 7, stor > 0 ? pal.red : pal.green);
      var tmin = rate > 0.001 ? 3 / rate * 60 : Infinity;
      ro.set(0, S.fmt(Math.max(0, Ereq), 0) + " W"); ro.set(1, S.fmt(Em, 0) + " W"); ro.set(2, S.fmt(stor, 0) + " W"); ro.set(3, isFinite(tmin) ? S.fmt(tmin, 0) + " min" : "jamais (régulation efficace)");
      var defi = Ereq > 0 && stor === 0 && rhLim <= 100 && RH.value + 5 > rhLim;
      if (Ereq <= 0) nt.set("L'air est assez frais pour que la peau perde la chaleur sans sudation : aucun risque de surchauffe. Pour le défi, augmente l'effort ou la température.", "ok");
      else if (defi) nt.set("Défi réussi : à " + Ta.value + " °C et " + P.value + " W, la limite est vers " + S.fmt(rhLim, 0) + " % d'humidité. Au-delà, l'air ne peut plus absorber assez de vapeur et la chaleur s'accumule.", "ok");
      else if (stor > 0) nt.set("L'air ne peut absorber que " + S.fmt(Em, 0) + " W de sueur pour " + S.fmt(Ereq, 0) + " W nécessaires : " + S.fmt(stor, 0) + " W s'accumulent, soit + " + S.fmt(rate, 1) + " °C par heure. Arrêter l'effort et se mettre à l'ombre !", "warn");
      else nt.set("Sudation de " + S.fmt(Ereq / 0.675, 0) + " g/h (≈ " + S.fmt(Ereq / 0.675 / 1000, 2) + " L/h) : suffisante, mais il faut boire pour compenser." + (rhLim > 100 ? " Même à 100 % d'humidité, l'air absorberait assez : augmente l'effort pour le défi." : " Défi : monte l'humidité jusqu'à la limite."), "ok");
    });
  }
});

/* ---------- lézard et mammifère ---------- */
/* <v8 b5-c04-ectotherme> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « labo épuré » : une image de caméra thermique ; le lézard a la couleur de l'air, la souris brille ; dessous, les courbes */
var H = 620, OR = "#d9480f", VE = "#0f7a5c", BL = "#1a5fa8";
SFA.sim({
  id: "b5-c04-ectotherme", ch: "c04", tag: "Comparaison",
  titre: "Lézard (ectotherme) contre mammifère (endotherme)",
  resume: "Une souris et un lézard devant une caméra thermique : qui suit la température de l'air, et combien coûte une température constante ?",
  but: "Glisse l'anneau blanc de l'échelle de couleurs (ou un point du graphique) pour changer la température de l'air. La caméra colore chaque corps selon sa température : repère qui suit l'air et qui reste à 37 °C. Passe ensuite à l'énergie dépensée, puis mets le lézard au soleil pour voir comment il se réchauffe par son comportement.",
  aRetenir: "Un endotherme produit sa chaleur : température constante, mais forte dépense d'énergie (surtout au froid). Un ectotherme dépend de la température extérieure : très économe, mais son activité dépend du milieu. Il règle sa température par son comportement (soleil, ombre).",
  piege: "Ectotherme ne veut pas dire « sang froid » : un lézard au soleil peut avoir un corps à 35 °C. Et endotherme ne veut pas dire « plus évolué » : chaque stratégie a des coûts et des avantages. Modèle simplifié, valeurs d'exemple : la dépense de la souris au repos, sans froid ni chaud, vaut 100.",
  build: function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 28, T0 = 0, pas = 0, G = {}, drag = "", z = {};
    var Ta = k.slider("Température de l'air", 0, 45, 1, 20, "°C", stop), sun = k.toggle("Le lézard prend un bain de soleil (+ 10 °C, 36 °C au plus)", false, stop), vue = k.seg("Courbes", [["t", "Température du corps"], ["e", "Énergie dépensée"]], "t", stop);
    var demo = D.demo(k, function(){ Ta.set(20); drive(0); }), ro = k.readouts(["Corps du lézard", "Activité du lézard", "Énergie de la souris", "Énergie du lézard"]), nt = D.note(k);
    function stop(){ if (demo.on){ demo.stop(); sun0(); } z = {libre: 1, T: +Ta.value}; }
    function sun0(){ Ta.set(Math.round(+Ta.value)); }
    /* ---- modèle ---- */
    function tbL(T, s){ return s && T < 36 ? Math.min(T + 10, 36) : T; }
    function mrM(T){ return T < 28 ? 100 * (1 + 0.07 * (28 - T)) : (T > 35 ? 100 + 10 * (T - 35) : 100); }
    function mrL(Tb){ return 15 * Math.pow(2, (Tb - 37) / 10); }
    function perf(Tb){ return Tb < 8 || Tb > 42 ? 0 : Math.exp(-Math.pow((Tb - 35) / 8, 2)); }
    function rap(v){ return v >= 9.95 ? D.fx(v, 0) : D.nz(v, 1); }
    /* ---- démo ---- */
    function drive(t){ sun.set(false); vue.set(t >= 11.2 && t < 15.4 ? "e" : "t"); z = {T: D.lerp(5, 30, D.ease(D.u(t, 15.7, 18.5))), con: D.ease(D.u(t, 3.4, 4.3)), q1: t < 3.4, q2: t < 11.2, lt: D.u(t, 11.3, 13), bal: t >= 15.6}; Ta.set(Math.round(z.T)); }
    var TI = [[0, "Caméra thermique : où est le lézard ?"],
      [3.4, [["Il est à "], ["5 °C", VE], [", comme l'air"]], ["sa chaleur vient du dehors : il est ectotherme", "chaleur venue du dehors : ectotherme"]],
      [7.3, [["La souris reste à "], ["37 °C", OR]], ["elle fabrique sa chaleur : elle est endotherme", "elle fabrique sa chaleur : endotherme"]],
      [11.2, [["Elle dépense "], ["160 fois plus", OR]], ["d'énergie que le lézard, pour rester chaude", "d'énergie, pour rester chaude"]],
      [15.4, "On réchauffe l'air"],
      [18.7, [["À 30 °C, "], ["le lézard court", VE]], ["son corps a suivi l'air : il est actif à 68 %", "son corps a suivi l'air"]],
      [23, [["Le lézard suit l'air", VE], [", pas la souris"]], ["il en prend la couleur : la caméra le perd", "il en a la couleur : on le perd"]]];
    /* ---- couleurs de la caméra, de 0 à 45 °C ---- */
    var PL = [[0, "#0a1140"], [8, "#2c1a74"], [15, "#5e1f8c"], [22, "#a02a7c"], [28, "#d8484a"], [33, "#f27c2b"], [38, "#ffc340"], [45, "#fff6cf"]];
    function pal(T){ T = D.clamp(T, 0, 45); for (var i = 1; i < PL.length; i++) if (T <= PL[i][0]) return D.mix(PL[i - 1][1], PL[i][1], (T - PL[i - 1][0]) / (PL[i][0] - PL[i - 1][0])); return PL[7][1]; }
    /* ---- gestes ---- */
    c.pointer(function(type, q){ var p = V.pt(q), e = G.e, A = G.A; if (!e) return; var he = Math.abs(p.x - e.x) < 30 && p.y > e.T - 16 && p.y < e.B + 16, hg = A && p.x > A.L - 12 && p.x < A.R + 14 && p.y > A.T - 12 && p.y < A.B + 20, hl = D.inBox(G.lz, p, 4);
      if (type === "move"){ c.cv.style.cursor = he ? "ns-resize" : hg ? "ew-resize" : hl ? "pointer" : "default"; return; } if (type === "up"){ drag = ""; return; }
      if (type === "down"){ drag = he ? "e" : hg ? "g" : ""; if (!drag && hl){ sun.set(!sun.value); stop(); k.redraw(); return; } } if (!drag) return;
      Ta.set(D.clamp(Math.round(drag === "e" ? e.iv(p.y) : A.ix(p.x)), 0, 45)); stop(); k.redraw(); });
    /* ---- animaux, vus de profil, tournés vers la droite ; l'origine est au sol ---- */
    function corps(x, pts, n){ var i, a = []; pts.forEach(function(q, j){ var p = pts[Math.max(0, j - 1)], r = pts[Math.min(pts.length - 1, j + 1)], L = Math.hypot(r[0] - p[0], r[1] - p[1]) || 1, nx = -(r[1] - p[1]) / L, ny = (r[0] - p[0]) / L; a[j] = [q[0] + nx * q[2] * n, q[1] + ny * q[2] * n]; a[2 * pts.length - 1 - j] = [q[0] - nx * q[2] * n, q[1] - ny * q[2] * n]; });
      x.beginPath(); var m = a.length; x.moveTo((a[m - 1][0] + a[0][0]) / 2, (a[m - 1][1] + a[0][1]) / 2); for (i = 0; i < m; i++){ var b = a[(i + 1) % m]; x.quadraticCurveTo(a[i][0], a[i][1], (a[i][0] + b[0]) / 2, (a[i][1] + b[1]) / 2); } x.closePath(); }
    function souris(x, X, Y, s, T, ext, fr){ var bord = pal(D.lerp(37, T, 0.30)), fin = pal(D.lerp(37, T, 0.62)), mi = pal(D.lerp(37, T, 0.12)), co = pal(37.5), tr = D.rgba("#1a0b2e", 0.30), i, r = 1 + 0.008 * Math.sin(T0 * 5);
      x.save(); x.translate(X + (fr ? Math.sin(T0 * 46) * 1.1 : 0), Y); x.scale(s, s); x.lineCap = "round"; x.lineJoin = "round";
      /* queue, mince et presque froide */
      var P = []; for (i = 0; i <= 24; i++){ var u = i / 24; P.push([-54 - 104 * u, -15 + 9 * u - 15 * Math.sin(u * 4.1) * u + 3 * Math.sin(T0 * 1.4 + u * 4) * u, 4.2 * (1 - u) + 0.9]); } corps(x, P, 1); x.fillStyle = D.lin(x, -54, 0, -158, 0, [[0, bord], [0.25, fin], [1, pal(D.lerp(37, T, 0.85))]]); x.fill();
      /* pattes du fond, oreille du fond */
      x.fillStyle = fin; x.beginPath(); x.ellipse(-22, -3, 15, 4, 0, 0, 6.2832); x.fill(); x.beginPath(); x.ellipse(62, -3, 9, 3.4, 0, 0, 6.2832); x.fill(); x.beginPath(); x.ellipse(74, -62, 9, 13, 0.25, 0, 6.2832); x.fill();
      /* corps d'un seul tenant */
      x.save(); x.scale(1, r); x.beginPath(); x.moveTo(108, -27); x.bezierCurveTo(104, -34, 92, -46, 76, -52); x.bezierCurveTo(60, -58, 52, -56, 40, -60); x.bezierCurveTo(14, -76, -22, -78, -44, -60); x.bezierCurveTo(-66, -42, -68, -14, -48, -5); x.bezierCurveTo(-30, 0, 20, -2, 48, -6); x.bezierCurveTo(62, -8, 78, -14, 90, -17); x.bezierCurveTo(100, -19, 108, -21, 108, -27); x.closePath();
      x.fillStyle = D.rad(x, 6, -38, 8, 92, [[0, co], [0.45, mi], [0.78, bord], [1, D.mix(bord, fin, 0.5)]]); x.fill(); x.clip(); x.fillStyle = D.rad(x, 78, -36, 2, 30, [[0, D.rgba(co, 1)], [1, D.rgba(co, 0)]]); x.fillRect(40, -70, 80, 70); x.fillStyle = D.rad(x, -30, -30, 4, 34, [[0, D.rgba(co, 0.95)], [1, D.rgba(co, 0)]]); x.fillRect(-80, -80, 90, 80);
      /* ombre du ventre, cuisse, poils */
      x.fillStyle = D.lin(x, 0, -26, 0, 0, [[0, "rgba(40,8,50,0)"], [1, "rgba(40,8,50,.34)"]]); x.fillRect(-80, -26, 200, 30); x.strokeStyle = tr; x.lineWidth = 1.6; x.beginPath(); x.moveTo(-16, -8); x.bezierCurveTo(-8, -30, -24, -46, -44, -42); x.stroke(); x.strokeStyle = "rgba(255,255,255,.20)"; x.lineWidth = 1; for (i = 0; i < 26; i++){ var a = -56 + (i * 37) % 104, b = -64 + (i * 23) % 50; x.beginPath(); x.moveTo(a, b); x.lineTo(a - 7, b + 2.4); x.stroke(); } x.restore();
      /* pattes de devant, oreille, œil, museau, moustaches */
      x.fillStyle = D.lin(x, 0, -14, 0, 0, [[0, bord], [1, fin]]); x.beginPath(); x.moveTo(40, -14); x.quadraticCurveTo(44, -2, 40, -1); x.lineTo(60, -1); x.quadraticCurveTo(62, -5, 54, -6); x.quadraticCurveTo(54, -12, 56, -14); x.closePath(); x.fill(); x.beginPath(); x.moveTo(-44, -12); x.quadraticCurveTo(-50, -1, -40, 0); x.lineTo(-10, 0); x.quadraticCurveTo(-6, -4, -14, -6); x.quadraticCurveTo(-26, -7, -24, -14); x.closePath(); x.fill();
      x.beginPath(); x.ellipse(60, -60, 13.5, 16.5, -0.22, 0, 6.2832); x.fillStyle = D.rad(x, 61, -54, 2, 19, [[0, pal(D.lerp(37, T, 0.2))], [1, fin]]); x.fill(); x.strokeStyle = tr; x.lineWidth = 1.4; x.stroke(); x.beginPath(); x.ellipse(61, -57, 7.5, 10.5, -0.22, 0, 6.2832); x.stroke();
      D.disc(x, 87, -36, 3.4, "#240d33"); D.disc(x, 88.2, -37.2, 1.1, "#ffffff"); D.disc(x, 108, -26.5, 2.6, fin); x.strokeStyle = "rgba(255,255,255,.55)"; x.lineWidth = 0.9; [[-14, -7], [-20, 1], [-15, 9]].forEach(function(w){ x.beginPath(); x.moveTo(100, -24); x.quadraticCurveTo(100 + w[0] * 0.5, -24 + w[1] * 0.4 - 3, 100 + w[0], -22 + w[1]); x.stroke(); });
      x.restore(); }
    function lezard(x, X, Y, s, Tb, T, con, vif){ var w = pas * 6.2832, fd = pal(Tb), cl = D.shade(fd, 0.09), fo = D.shade(fd, -0.13), am = Math.min(1, vif * 1.6), i;
      function patte(hx, hy, ph, sg, col){ var a = Math.sin(w + ph), lv = Math.max(0, Math.cos(w + ph)) * 8 * am, fx = hx + sg * 9 + a * 15 * am, fy = -1.5 - lv, kx = (hx + fx) / 2 - sg * 9, ky = (hy + fy) / 2 - 3; x.strokeStyle = col; x.lineWidth = 8.4; x.beginPath(); x.moveTo(hx, hy); x.quadraticCurveTo(kx, hy + 2, kx, ky); x.stroke(); x.lineWidth = 5.6; x.beginPath(); x.moveTo(kx, ky); x.lineTo(fx, fy); x.stroke(); x.lineWidth = 2; for (i = -1; i < 3; i++){ x.beginPath(); x.moveTo(fx, fy); x.lineTo(fx + 10 - Math.abs(i) * 1.5, fy + (i - 0.6) * 2 - lv * 0.1); x.stroke(); } }
      var P = [[120, -25, 2.2], [113, -26, 7], [101, -28, 11], [88, -29, 12.2], [76, -28, 9], [60, -27, 12], [36, -26, 15.5], [8, -25, 16], [-18, -23.5, 13], [-38, -21.5, 9.6], [-64, -17.5, 7.2], [-94, -12.5, 5.2], [-124, -8.5, 3.6], [-150, -6.2, 2.3], [-172, -5, 1]].map(function(q){ var u = Math.max(0, (-18 - q[0]) / 154); return [q[0], q[1] + Math.sin(w - u * 5) * 5 * u * (0.25 + am), q[2]]; });
      x.save(); x.translate(X, Y); x.scale(s, s); x.lineCap = "round"; x.lineJoin = "round"; patte(64, -22, Math.PI, 1, fo); patte(-20, -20, 0, -1, fo); corps(x, P, 1); x.fillStyle = D.lin(x, 0, -42, 0, -8, [[0, cl], [0.55, fd], [1, fo]]); x.fill();
      x.save(); x.clip(); x.fillStyle = fo; for (i = 0; i < 30; i++) D.disc(x, 70 - i * 6.6, P[6][1] - 9 + (i % 3) * 3.4 + Math.max(0, i - 11) * 0.62, 1.9, D.rgba(D.shade(fd, -0.3), 0.55)); x.strokeStyle = D.rgba(D.shade(fd, -0.4), 0.7); x.lineWidth = 1.3; x.beginPath(); x.moveTo(121, -22.5); x.quadraticCurveTo(104, -18, 92, -20.5); x.stroke(); x.restore(); D.disc(x, 84, -27, 2.3, D.shade(fd, -0.3)); D.disc(x, 103, -32, 2.9, "#120a24"); D.disc(x, 104, -33, 0.9, "#ffffff"); patte(54, -20, 0, 1, fd); patte(-28, -19, Math.PI, -1, fd);
      if (con > 0.01){ corps(x, P.map(function(q){ return [q[0], q[1], q[2] + 2.5]; }), 1); x.globalAlpha *= con; x.strokeStyle = "#ffffff"; x.lineWidth = 1.9 / s; x.setLineDash([7 / s, 5 / s]); x.lineDashOffset = -T0 * 12; x.stroke(); }
      x.restore(); }
    /* étiquette de la caméra : croix de mesure sur le corps, lecture dans une pastille sombre */
    function lecture(x, px, py, tx, ty, nom, v, col, al){ x.save(); x.globalAlpha *= al; var t = nom + " " + v, w = D.tw(x, t, 15, 800) + 20, h = 27; x.strokeStyle = "#ffffff"; x.lineWidth = 1.6; x.beginPath(); x.moveTo(tx + w, ty); x.lineTo(px - 11, py); x.moveTo(px - 11, py); x.lineTo(px - 4, py); x.moveTo(px + 4, py); x.lineTo(px + 11, py); x.moveTo(px, py - 11); x.lineTo(px, py - 4); x.moveTo(px, py + 4); x.lineTo(px, py + 11); x.stroke(); D.rr(x, tx, ty - h / 2, w, h, 7); x.fillStyle = "rgba(8,12,30,.86)"; x.fill(); x.strokeStyle = col; x.lineWidth = 1.6; x.stroke(); D.T(x, t, tx + 10, ty + 0.5, {s: 15, w: 800, a: "left", c: "#ffffff"}); x.restore(); }
    /* question de départ : une ligne en grand, ou deux sur téléphone */
    function question(x, W, L, al){ D.card(x, 10, 10, W - 20, 72); x.save(); x.globalAlpha *= al; var s1 = 27, u = L.join(" "); if (D.tw(x, u, 24, 800) <= W - 48){ while (D.tw(x, u, s1, 800) > W - 48) s1 -= 0.5; D.T(x, u, 24, 46.5, {s: s1, w: 800, a: "left"}); } else { D.T(x, L[0], 24, 32, {s: 22, w: 800, a: "left"}); D.T(x, L[1], 24, 60, {s: 22, w: 800, a: "left"}); } x.restore(); }
    /* ---- dessin ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), T = z.libre ? +Ta.value : z.T, s0 = sun.value, tb = tbL(T, s0), pf = perf(tb), em = mrM(T), el = mrL(tb), en = vue.value === "e", i;
      if (on && t < 3.4) question(ctx, W, ["Caméra thermique :", "où est le lézard ?"], D.u(t, 0, 0.3)); else if (on) D.head(ctx, W, h[1], h[2] || "", null, D.u(t, h[0], h[0] + 0.3)); else D.head(ctx, W, en ? [["Souris "], [rap(em / el) + " fois", OR], [" plus dépensière"]] : [["Lézard "], [D.fx(tb, 0) + " °C", VE], [", souris "], ["37 °C", OR]], en ? "énergie dépensée quand l'air est à " + D.fx(T, 0) + " °C" : s0 && T < 36 ? "air à " + D.fx(T, 0) + " °C, lézard au soleil" : "air à " + D.fx(T, 0) + " °C : " + (pf < 0.2 ? tb > 42 ? "le lézard est en danger" : "le lézard est engourdi" : "le lézard est actif"));
      /* écran de la caméra */
      var y0 = 92, y1 = 378, x0 = 10, x1 = W - 10, xe = x1 - 46, gs = y0 + 146, gl = y1 - 18, aw = xe - 14 - (x0 + 8), ss = Math.min(1.34, aw / 272), sl = Math.min(1.45, aw / 298), xs = x0 + 10 + aw / 2 + 24 * ss, xl = x0 + 10 + aw / 2 + 24 * sl;
      D.raw(ctx, function(){ ctx.save(); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.25)"; ctx.shadowBlur = 14; ctx.shadowOffsetY = 4; } D.rr(ctx, x0, y0, x1 - x0, y1 - y0, 14); ctx.fillStyle = "#0b1020"; ctx.fill(); ctx.restore(); ctx.save(); D.rr(ctx, x0 + 4, y0 + 4, x1 - x0 - 8, y1 - y0 - 8, 11); ctx.clip();
        var f = pal(T), so = D.shade(f, -0.16), sc = D.shade(f, 0.07); ctx.fillStyle = f; ctx.fillRect(x0, y0, W, y1 - y0); ctx.fillStyle = D.rad(ctx, W * 0.42, (y0 + y1) / 2, 60, W * 0.75, [[0, "rgba(255,255,255,.05)"], [1, "rgba(0,0,0,.16)"]]); ctx.fillRect(x0, y0, W, y1 - y0);
        /* soleil sur la pierre du lézard */
        if (s0 && T < 36){ ctx.fillStyle = D.lin(ctx, xe, gs + 10, xl, gl, [[0, "rgba(255,226,140,.55)"], [1, "rgba(255,226,140,.10)"]]); ctx.beginPath(); ctx.moveTo(xe - 30, gs + 10); ctx.lineTo(xe + 4, gs + 10); ctx.lineTo(xl + 120 * sl, gl); ctx.lineTo(xl - 90 * sl, gl); ctx.fill(); }
        /* deux pierres plates */
        [[gs, 0], [gl, 1]].forEach(function(q){ var g = q[0], ch = q[1] && s0 && T < 36, e0 = x0 + 4, e1 = xe - 6; ctx.beginPath(); ctx.moveTo(e0, g - 2); ctx.lineTo(e1 - 8, g - 2); ctx.quadraticCurveTo(e1, g, e1 - 3, g + 9); ctx.lineTo(e1 - 14, g + 15); ctx.lineTo(e0, g + 15); ctx.closePath(); ctx.fillStyle = D.lin(ctx, 0, g - 2, 0, g + 15, [[0, ch ? pal(Math.min(45, T + 14)) : sc], [0.35, so], [1, D.shade(f, -0.34)]]); ctx.fill(); ctx.save(); ctx.clip(); ctx.strokeStyle = "rgba(0,0,0,.22)"; ctx.lineWidth = 1.5; for (i = 0; i < 12; i++){ var a = e0 + ((i * 53 - (q[1] ? pas * 62 * sl : 0)) % 636 + 636) % 636 - 20; ctx.beginPath(); ctx.moveTo(a, g + 3 + (i * 7) % 9); ctx.lineTo(a + 14 + (i * 5) % 12, g + 2.4 + (i * 7) % 9); ctx.stroke(); } ctx.restore(); });
        souris(ctx, xs, gs, ss, T, 0, T < 14); lezard(ctx, xl, gl, sl, tb, T, on ? z.con || 0 : 0.55, pf); G.lz = [xl - 172 * sl, gl - 50 * sl, xl + 122 * sl, gl + 6];
        /* lectures */
        var ql = on && z.q1; lecture(ctx, xs - 4 * ss, gs - 40 * ss, x0 + 14, gs - 62 * ss - (mob ? 14 : 4), "souris", "37 °C", "#ff9a5c", 1); lecture(ctx, xl + 8 * sl, gl - 25 * sl, x0 + 14, gl - 62 * sl - (mob ? 8 : 0), "lézard", ql ? "?" : D.fx(tb, 0) + " °C", "#5fe0ac", on && ql ? 0 : on ? z.con : 1); if (ql) lecture2(ctx, x0 + 14, gl - 62 * sl - (mob ? 8 : 0));
        D.T(ctx, "air " + D.fx(T, 0) + " °C", x0 + 16, y0 + 22, {s: 16, w: 800, a: "left", c: "#ffffff", halo: "rgba(8,12,30,.55)", hw: 3});
        ctx.restore();
        /* échelle de couleurs, à la fois thermomètre et poignée */
        var eT = y0 + 36, eB = y1 - 20, yv = function(v){ return eB - v / 45 * (eB - eT); }, st = PL.map(function(q){ return [q[0] / 45, q[1]]; }); G.e = {x: xe + 8, T: eT, B: eB, iv: function(y){ return (eB - y) / (eB - eT) * 45; }}; ctx.fillStyle = "#0b1020"; ctx.fillRect(xe - 6, y0 + 4, x1 - xe + 2, y1 - y0 - 8); D.rr(ctx, xe, eT - 4, 15, eB - eT + 8, 7); ctx.fillStyle = D.lin(ctx, 0, eB, 0, eT, st); ctx.fill(); [0, 15, 30, 45].forEach(function(v){ D.T(ctx, "" + v, xe + 21, yv(v), {s: 13, w: 700, a: "left", c: "#d5deee"}); }); D.T(ctx, "°C", xe + 21, eT - 18, {s: 12.5, w: 700, a: "left", c: "#9fb0c6"});
        /* repères des deux corps */
        function rep(v, col){ ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(xe - 1, yv(v)); ctx.lineTo(xe - 11, yv(v) - 6); ctx.lineTo(xe - 11, yv(v) + 6); ctx.fill(); } rep(37, "#ff9a5c"); if (!ql) rep(tb, "#5fe0ac"); if (!on) D.appel(ctx, xe + 7.5, yv(T), 10, "#ffffff", T0); ctx.beginPath(); ctx.arc(xe + 7.5, yv(T), 9.5, 0, 6.2832); ctx.fillStyle = f; ctx.fill(); ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 3.2; ctx.stroke(); });
      /* ---- courbes ---- */
      var yc = 390; D.card(ctx, 10, yc, W - 20, H - yc - 12); var P = {L: 56, R: W - 30, T: yc + 40, B: H - 62, x0: 0, x1: 45, y0: 0, y1: en ? 300 : 45, xt: [0, 15, 30, 45].map(function(v){ return [v, null]; }), yt: (en ? [0, 100, 200, 300] : [0, 15, 30, 45]).map(function(v){ return [v, null]; })}, A = G.A = D.plot(ctx, P);
      P.xt.forEach(function(q){ D.T(ctx, "" + q[0], A.X(q[0]), A.B + 13, {s: 13.5, w: 600, c: D.MUT}); }); P.yt.forEach(function(q){ D.T(ctx, "" + q[0], A.L - 9, A.Y(q[0]), {s: 13.5, w: 600, c: D.MUT, a: "right"}); });
      D.T(ctx, en ? "énergie dépensée" : "température du corps (°C)", 24, yc + 19, {s: 14, w: 800, c: D.INK, a: "left"}); D.T(ctx, "température de l'air (°C)", A.R + 6, A.B + 33, {s: 14, w: 700, c: BL, a: "right"});
      function trace(fn, a, b, col){ if (b - a < 0.05) return; var L = [], v; for (v = a; v < b; v += 0.5) L.push([A.X(v), A.Y(fn(v))]); L.push([A.X(b), A.Y(fn(b))]); D.line(ctx, L, col, 3.2); }
      var fS = en ? mrM : function(){ return 37; }, fL = en ? function(v){ return mrL(tbL(v, s0)); } : function(v){ return tbL(v, s0); }, a0 = on && !en ? 5 : 0, b0 = on ? en ? 45 * z.lt : T : 45; if (on && en) b0 = Math.max(b0, 0); trace(fS, a0, b0, OR); trace(fL, a0, b0, VE);
      D.line(ctx, [[A.X(T), A.T], [A.X(T), A.B]], BL, 1.6, [5, 4]); var ys = A.Y(fS(T)), yl = A.Y(fL(T)), xa = A.X(T);
      if (!on || en && z.lt > 0.95 || !en && T > 29.9){ if (en){ D.T(ctx, "souris", A.X(20) + 6, A.Y(mrM(20)) - 13, {s: 14, w: 800, c: OR, a: "left", halo: true}); D.T(ctx, "lézard", A.X(30), A.Y(mrL(30)) - 14, {s: 14, w: 800, c: VE, halo: true}); } else { D.T(ctx, "souris", A.X(9), A.Y(37) - 12, {s: 14, w: 800, c: OR, halo: true}); var vl = Math.abs(T - 20) < 8 ? 30 : 17; if (s0) vl = Math.abs(T - 31) < 9 ? 10 : 29; D.T(ctx, "lézard", A.X(vl) + 10, A.Y(tbL(vl, s0)) + 15, {s: 14, w: 800, c: VE, a: "left", halo: true}); } }
      else if (!en){ D.T(ctx, "souris", xa + 12, ys, {s: 14, w: 800, c: OR, a: "left", halo: true}); if (!z.q1 && T < 6) D.T(ctx, "lézard", xa + 12, yl - 4, {s: 14, w: 800, c: VE, a: "left", halo: true}); }
      if (en && (!on || z.lt > 0.5) && ys < yl - 50){ var xb = xa + (T > 36 ? -12 : 13); D.arrow(ctx, xb, yl - 7, xb, ys + 8, D.INK, 2, 8); D.T(ctx, "× " + rap(em / el), xb + (T > 36 ? -8 : 8), T > 36 ? A.Y(64) : yl - 34, {s: 15, w: 800, c: D.INK, a: T > 36 ? "right" : "left", halo: true}); }
      D.dot(ctx, xa, ys, OR, 6.5); if (!(on && z.q1)) D.dot(ctx, xa, yl, VE, 6.5); V.end();
      /* cases et note */
      ro.set(0, on && z.q1 ? "?" : D.fx(tb, 0) + " °C"); ro.set(1, on && z.q1 ? "?" : D.fx(pf * 100, 0) + " %"); ro.set(2, on && z.q2 ? "?" : D.fx(em, 0)); ro.set(3, on && z.q2 ? "?" : D.fx(el, 1));
      if (on) nt("Chaque couleur donne une température. Les deux animaux sont devant la même caméra, dans le même air. Énergie : 100 = souris au repos, ni chaud ni froid (valeurs d'exemple).");
      else if (tb > 42) nt("Au-dessus de 42 °C, le lézard est en danger (température critique) : il doit chercher l'ombre.", "warn");
      else if (pf < 0.2) nt("Trop froid pour être actif (" + D.fx(pf * 100, 0) + " % de ses performances) : le lézard est engourdi. La souris reste active mais dépense " + rap(em / el) + " fois plus d'énergie." + (s0 ? "" : " Touche le lézard pour le mettre au soleil."), "warn");
      else nt("Le lézard est actif à " + D.fx(pf * 100, 0) + " % de ses performances, et la souris dépense " + rap(em / el) + " fois plus d'énergie que lui.", "ok"); }
    function lecture2(x, tx, ty){ var t = "lézard ?", w = D.tw(x, t, 15, 800) + 20; D.rr(x, tx, ty - 13.5, w, 27, 7); x.fillStyle = "rgba(8,12,30,.86)"; x.fill(); x.strokeStyle = "#5fe0ac"; x.lineWidth = 1.6; x.stroke(); D.T(x, t, tx + 10, ty + 0.5, {s: 15, w: 800, a: "left", c: "#ffffff"}); }
    drive(0); k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } pas += dt * 1.7 * perf(tbL(z.libre ? +Ta.value : z.T || 5, sun.value)); render(); }).play();
  }
});
})();
/* </v8 b5-c04-ectotherme> */

/* ---------- fièvre ---------- */
SFA.sim({
  id: "b5-c04-fievre", ch: "c04", tag: "Original",
  titre: "La fièvre : l'hypothalamus remonte la consigne",
  resume: "Pyrogènes, consigne de l'hypothalamus, frissons puis sueurs ; antipyrétique à placer sur la journée.",
  but: "Une infection libère des pyrogènes de la 2e à la 14e heure. Lance la journée : les pyrogènes voyagent jusqu'à l'hypothalamus, qui relève la consigne (aiguille verte) ; le corps frissonne jusqu'à l'atteindre, puis transpire quand la consigne redescend. Glisse le comprimé sur le graphique pour choisir l'heure de l'antipyrétique. Défi : gagne au moins 4 h passées au-dessus de 39 °C par rapport à l'absence de traitement.",
  aRetenir: "Dans la fièvre, la consigne de l'hypothalamus est relevée : le corps se comporte comme s'il avait froid (frissons, vasoconstriction) jusqu'à atteindre la nouvelle consigne. Quand la consigne revient à 37 °C, il se comporte comme s'il avait chaud (sueurs, vasodilatation). La thermorégulation fonctionne toujours : c'est la consigne qui change.",
  piege: "La fièvre n'est pas un dérèglement de la thermorégulation (contrairement au coup de chaleur) et n'est pas « la maladie » : c'est une réponse. Un antipyrétique abaisse la consigne, il ne soigne pas l'infection. Modèle simplifié (effet de l'antipyrétique : 4 h).",
  build: function(k, S){
    var c = k.canvas(560), pal = S.draw.palette, D = S.draw;
    var lev = k.slider("Quantité de pyrogènes", 0, 100, 5, 80, "%");
    var anti = k.toggle("Antipyrétique (effet 4 h)", true);
    var ta = k.slider("Heure de prise de l'antipyrétique", 0, 20, 0.5, 8, "h");
    var ro = k.readouts(["Consigne à cet instant", "T du corps", "Phase", "Maximum · temps > 39 °C"]);
    var nt = k.note("", "");
    var tm = 0, an = 0, play = true, geo = {}, drag = 0, rnd = B5.rng(4), Q = [], i;
    for (i = 0; i < 30; i++) Q.push({o: rnd(), u: rnd()});
    k.button("Lecture / pause de la journée", function(){ play = !play; if (play && tm >= 24) tm = 0; }, true);
    var lp = k.loop(function(dt){ an += dt; if (play){ tm += dt * 1.2; if (tm >= 24){ tm = 24; play = false; } } k.redraw(); }); lp.play();
    c.cv.style.touchAction = "none";
    c.pointer(function(t, p){
      if (t === "down"){ drag = 0; if (geo.ax && p.y > geo.gy){ drag = anti.value && Math.abs(p.x - geo.ax.X(ta.value + 0.5)) < 22 && p.y > geo.ax.B - 30 ? 2 : 1; } }
      if (drag === 2 && (t === "down" || t === "drag")) ta.set(B5.cl(Math.round((geo.ax.ix(p.x) - 0.5) * 2) / 2, 0, 20));
      if (drag === 1 && (t === "down" || t === "drag")){ tm = B5.cl(geo.ax.ix(p.x), 0, 24); play = false; }
      if (t === "up") drag = 0;
    });
    function pyro(t){ return t >= 2 && t < 14 ? lev.value / 100 : 0; }
    function run(useAnti){
      var T = 37, dt = 1 / 60, pts = [], sp = [], mx = 37, above = 0;
      for (var t = 0; t <= 24 + 1e-9; t += dt){
        var s = 37 + 3.5 * pyro(t); if (useAnti && t >= ta.value && t < ta.value + 4) s = 37;
        T += Math.max(-1, Math.min(1.5, 0.9 * (s - T))) * dt; if (T > mx) mx = T; if (T > 39) above += dt;
        pts.push([t, T]); sp.push([t, s]);
      }
      return {pts: pts, sp: sp, mx: mx, above: above};
    }
    k.draw(function(){
      var r = run(anti.value), r0 = run(false), idx = Math.min(r.pts.length - 1, Math.round(tm * 60)), Tn = r.pts[idx][1], Sn = r.sp[idx][1];
      var d = Sn - Tn, cold = d > 0.3, warm = d < -0.3, py = pyro(tm), onA = anti.value && tm >= ta.value && tm < ta.value + 4;
      c.clear(); var ctx = c.ctx, W = c.W, H = c.H, sh = 250;
      D.rrect(c, 6, 6, W - 12, sh, 12); var bg = ctx.createLinearGradient(0, 0, 0, sh); bg.addColorStop(0, "#f4f1fb"); bg.addColorStop(1, "#f6f3ee"); ctx.fillStyle = bg; ctx.fill();
      /* personne */
      var fx = Math.max(64, W * 0.19), fy = 64, sc = 0.78, shv = cold ? Math.min(1, d / 1.5) : 0;
      var heat = B5.cl((Tn - 37) / 3, 0, 1);
      var skin = warm ? "rgb(246," + Math.round(160 - 40 * heat) + "," + Math.round(140 - 30 * heat) + ")" : cold ? "rgb(222,206,214)" : "rgb(244," + Math.round(196 - 30 * heat) + "," + Math.round(172 - 30 * heat) + ")";
      var jx = Math.sin(an * 40) * shv * 2.4, jy = Math.cos(an * 35) * shv * 1.6;
      ctx.save(); ctx.translate(fx + jx, fy + jy); ctx.scale(sc, sc);
      ctx.fillStyle = skin; ctx.strokeStyle = "#b9856a"; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(0, 0, 21, 0, 2 * Math.PI); ctx.fill(); ctx.stroke();
      D.rrect(c, -30, 30, 60, 86, 18); ctx.fill(); ctx.stroke();
      D.rrect(c, -46, 36, 17, 78, 8); ctx.fill(); ctx.stroke(); D.rrect(c, 29, 36, 17, 78, 8); ctx.fill(); ctx.stroke();
      D.rrect(c, -27, 112, 25, 86, 10); ctx.fill(); ctx.stroke(); D.rrect(c, 2, 112, 25, 86, 10); ctx.fill(); ctx.stroke();
      if (cold){ ctx.fillStyle = "rgba(98,54,196,.55)"; D.rrect(c, -50, 32, 100, 96, 16); ctx.fill(); }
      ctx.fillStyle = "#3a2a22"; ctx.beginPath(); ctx.arc(-7, -3, 2.2, 0, 7); ctx.arc(7, -3, 2.2, 0, 7); ctx.fill();
      ctx.strokeStyle = "#3a2a22"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(0, 11, 5, 1.15 * Math.PI, 1.85 * Math.PI); ctx.stroke();
      ctx.restore();
      if (cold){ D.label(c, "frissons, vasoconstriction", fx, fy + 176, {color: pal.violet, size: 10}); D.text(c, "« j'ai froid »", fx, fy - 34, {size: 10.5, color: pal.violet, weight: 800}); }
      if (warm){ for (i = 0; i < 9; i++){ var sx = fx + (i % 2 ? 1 : -1) * (10 + (i * 11) % 24), sy = fy + 20 + ((an * 40 + i * 23) % 80); ctx.fillStyle = "rgba(47,127,209,.85)"; ctx.beginPath(); ctx.moveTo(sx, sy - 5); ctx.quadraticCurveTo(sx + 3.5, sy, sx, sy + 2); ctx.quadraticCurveTo(sx - 3.5, sy, sx, sy - 5); ctx.fill(); }
        D.label(c, "sueurs, vasodilatation", fx, fy + 176, {color: pal.blue, size: 10}); D.text(c, "« j'ai chaud »", fx, fy - 34, {size: 10.5, color: pal.blue, weight: 800}); }
      if (!cold && !warm) D.label(c, Tn > 37.5 ? "plateau : T = consigne" : "37 °C", fx, fy + 176, {color: pal.green, size: 10});
      /* cerveau et hypothalamus */
      var rc = fx + 52, bxC = (rc + W - 10) / 2, byC = 56, rw = Math.min(84, (W - rc) / 2 - 12);
      ctx.fillStyle = "#f6c9d3"; ctx.strokeStyle = "#c27a8a"; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.ellipse(bxC, byC, rw, 40, 0, 0, 2 * Math.PI); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "rgba(194,122,138,.7)"; ctx.lineWidth = 1.6;
      for (i = 0; i < 5; i++){ ctx.beginPath(); var gx0 = bxC - rw * 0.75 + i * rw * 0.36; ctx.moveTo(gx0, byC - 30); ctx.bezierCurveTo(gx0 + 12, byC - 12, gx0 - 10, byC + 2, gx0 + 6, byC + 16); ctx.stroke(); }
      var hx = bxC + 6, hy = byC + 30;
      D.glow(c, hx, hy, 22, py > 0 && !onA ? pal.red : pal.green, 0.55); B5.circ(c, hx, hy, 8, "#e0577a", "#9b2c4a", 2);
      D.text(c, "hypothalamus", hx, hy + 18, {size: 10, color: "#9b2c4a", weight: 800});
      /* jauge consigne / température */
      var gr = Math.min(50, (W - rc) * 0.24), gx = W - 22 - gr, gyc = 198;
      ctx.lineWidth = 9; ctx.lineCap = "butt";
      for (var tt = 36; tt < 41; tt += 0.25){ var a0 = Math.PI + (tt - 36) / 5 * Math.PI, a1 = Math.PI + (tt + 0.25 - 36) / 5 * Math.PI; ctx.strokeStyle = tt >= 40 ? "#e8a49a" : tt >= 38 ? "#f4d29c" : "#cfe6da"; ctx.beginPath(); ctx.arc(gx, gyc, gr, a0, a1 + 0.01); ctx.stroke(); }
      [36, 37, 38, 39, 40, 41].forEach(function(v){ var a = Math.PI + (v - 36) / 5 * Math.PI; D.text(c, v, gx + Math.cos(a) * (gr + 13), gyc + Math.sin(a) * (gr + 11), {size: 9.5, color: pal.grey}); });
      function needle(v, col, w){ var a = Math.PI + (B5.cl(v, 36, 41) - 36) / 5 * Math.PI; D.line(c, gx, gyc, gx + Math.cos(a) * (gr - 4), gyc + Math.sin(a) * (gr - 4), col, w); }
      needle(Sn, pal.green, 4); needle(Tn, pal.violet, 3); B5.circ(c, gx, gyc, 4, pal.ink);
      D.text(c, "thermostat de l'hypothalamus", gx, gyc - gr - 26, {size: 10, color: pal.ink, weight: 800});
      D.text(c, "consigne " + S.fmt(Sn, 1), gx - 4, gyc + 16, {size: 10, color: pal.green, weight: 800, align: "right"});
      D.text(c, "corps " + S.fmt(Tn, 1), gx + 4, gyc + 16, {size: 10, color: pal.violet, weight: 800, align: "left"});
      /* infection : bactéries, macrophage, pyrogènes vers l'hypothalamus */
      var ix = rc + 4, iy = 222;
      if (tm >= 1.5 && tm < 14.5){ for (i = 0; i < 4; i++){ ctx.save(); ctx.translate(ix - 22 + i * 9, iy + (i % 2 ? 5 : -4)); ctx.rotate(0.5 * i); D.rrect(c, -7, -3, 14, 6, 3); ctx.fillStyle = "#7fbf6a"; ctx.fill(); ctx.strokeStyle = "#3f7f2e"; ctx.lineWidth = 1; ctx.stroke(); ctx.restore(); } }
      ctx.fillStyle = "#c9b6ef"; ctx.strokeStyle = "#6236c4"; ctx.lineWidth = 2; ctx.beginPath(); for (i = 0; i <= 16; i++){ var aa = i / 16 * 2 * Math.PI, rr = 14 + 2.5 * Math.sin(aa * 3 + an * 2); if (i) ctx.lineTo(ix + 14 + Math.cos(aa) * rr, iy + Math.sin(aa) * rr); else ctx.moveTo(ix + 14 + Math.cos(aa) * rr, iy + Math.sin(aa) * rr); } ctx.fill(); ctx.stroke();
      B5.circ(c, ix + 14, iy, 5, "#6236c4");
      D.text(c, "macrophage", ix + 14, iy - 22, {size: 9.5, color: pal.violet, weight: 800});
      var sx0 = ix + 28, sy0 = iy - 4, ex = hx - 10, ey = hy + 6, cxp = sx0 - 12, cyp = hy + 20;
      ctx.strokeStyle = "rgba(192,50,29,.18)"; ctx.lineWidth = 8; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(sx0, sy0); ctx.quadraticCurveTo(cxp, cyp, ex, ey); ctx.stroke();
      var npy = Math.round(py * 10);
      for (i = 0; i < npy; i++){ var f = (Q[i].o + an * 0.35) % 1, u = 1 - f, qx = u * u * sx0 + 2 * u * f * cxp + f * f * ex, qy = u * u * sy0 + 2 * u * f * cyp + f * f * ey; if (onA && f > 0.8) continue; B5.circ(c, qx, qy, 3.2, pal.orange, "#fff", 1); }
      if (npy) D.label(c, "pyrogènes", sx0 + 30, (sy0 + ey) / 2 + 26, {color: "#b2620f", size: 10});
      if (onA){ var mx0 = ex - 18, my0 = ey + 8; D.line(c, mx0 - 7, my0 - 7, mx0 + 7, my0 + 7, pal.red, 3); D.line(c, mx0 - 7, my0 + 7, mx0 + 7, my0 - 7, pal.red, 3);
        ctx.save(); ctx.translate(mx0 - 26, my0 + 10); ctx.rotate(-0.5); D.rrect(c, -11, -5, 22, 10, 5); ctx.fillStyle = "#fff"; ctx.fill(); ctx.strokeStyle = pal.red; ctx.lineWidth = 1.5; ctx.stroke(); ctx.fillStyle = "#f2a7a0"; ctx.fillRect(0, -4, 10, 8); ctx.restore(); }
      D.label(c, (tm < 10 ? "0" : "") + Math.floor(tm) + " h " + (Math.floor(tm % 1 * 60) < 10 ? "0" : "") + Math.floor(tm % 1 * 60), 16, 20, {align: "left", size: 10.5, color: pal.ink});
      /* ---------- courbe ---------- */
      var gy = sh + 14; geo.gy = gy - 4; D.panel(c, 6, gy - 2, W - 12, H - gy - 2, {shadow: false, fill: "#fbfcfe"});
      var ax = D.axes(c, {x0: 0, x1: 24, y0: 36, y1: 41, xl: "heure · glisse (temps ou comprimé)", stepX: 4, stepY: 1, t: gy + 24, b: 58, l: 40, r: 16}); geo.ax = ax;
      D.text(c, "température (°C)", 14, gy + 12, {size: 11, color: pal.grey, align: "left"});
      ctx.fillStyle = "rgba(180,35,24,.08)"; ctx.fillRect(ax.L, ax.Y(41), ax.R - ax.L, ax.Y(39) - ax.Y(41));
      D.text(c, "> 39 °C", ax.L + 6, ax.Y(40.6), {align: "left", size: 10, color: pal.red});
      ctx.fillStyle = "rgba(242,135,30,.10)"; ctx.fillRect(ax.X(2), ax.T, ax.X(14) - ax.X(2), ax.B - ax.T);
      D.text(c, "pyrogènes", ax.X(8), ax.T + 9, {size: 10, color: "#b2620f"});
      if (anti.value){ ctx.fillStyle = "rgba(36,119,90,.12)"; ctx.fillRect(ax.X(ta.value), ax.T, ax.X(Math.min(24, ta.value + 4)) - ax.X(ta.value), ax.B - ax.T); }
      B5.poly(c, ax, r0.pts.filter(function(p, j){ return j % 4 === 0; }), "rgba(138,149,163,.8)", 1.6, [3, 4]);
      B5.poly(c, ax, r.sp.filter(function(p, j){ return j % 2 === 0; }), pal.green, 2, [6, 4]);
      B5.poly(c, ax, r.pts.filter(function(p, j){ return j % 2 === 0 && p[0] <= tm; }), pal.violet, 3);
      D.line(c, ax.X(tm), ax.T, ax.X(tm), ax.B, pal.ink, 1.2, [4, 3]); D.dot(c, ax.X(tm), ax.Y(Tn), 5, pal.violet);
      D.legend(c, [[pal.violet, "corps"], [pal.green, "consigne", true], [pal.grey, "sans traitement", true]], ax.R - 2, ax.T + 14, {align: "right"});
      if (anti.value){ var pX = ax.X(ta.value + 0.5), pY = H - 22; ctx.save(); ctx.translate(pX, pY); D.rrect(c, -16, -8, 32, 16, 8); ctx.fillStyle = "#fff"; ctx.fill(); ctx.strokeStyle = pal.green; ctx.lineWidth = 2; ctx.stroke(); ctx.fillStyle = "#9fd6bd"; ctx.fillRect(0, -6, 14, 12); ctx.restore(); D.text(c, "↔", pX + 26, pY, {size: 12, color: pal.green}); }
      var ph = cold ? "froid ressenti : frissons" : warm ? "chaud ressenti : sueurs" : (Tn > 37.4 ? "plateau de fièvre" : "normale");
      ro.set(0, S.fmt(Sn, 1) + " °C"); ro.set(1, S.fmt(Tn, 1) + " °C"); ro.set(2, ph); ro.set(3, S.fmt(r.mx, 1) + " °C · " + S.fmt(r.above, 1) + " h");
      var gain = r0.above - r.above;
      if (lev.value === 0) nt.set("Sans pyrogène : la consigne reste à 37 °C et la température aussi.", "");
      else if (r0.above < 0.05) nt.set("Fièvre modérée (maximum " + S.fmt(r.mx, 1) + " °C) : jamais au-dessus de 39 °C. Pour le défi, augmente la quantité de pyrogènes.", "");
      else if (anti.value && gain >= 4) nt.set("Défi réussi : l'antipyrétique pris à " + S.fmt(ta.value, 1) + " h épargne " + S.fmt(gain, 1) + " h au-dessus de 39 °C. Mais quand son effet cesse, les pyrogènes sont toujours là : la consigne remonte et la fièvre revient.", "ok");
      else if (r.mx >= 40) nt.set("Fièvre très élevée (≥ 40 °C) : consulter. Pendant la montée on grelotte alors que le corps est déjà chaud : c'est l'écart consigne − température qui commande les frissons.", "warn");
      else nt.set("Temps au-dessus de 39 °C : " + S.fmt(r.above, 1) + " h (sans traitement : " + S.fmt(r0.above, 1) + " h). Défi : glisse le comprimé pour gagner au moins 4 h.", anti.value && gain > 0 ? "" : "warn");
    });
  }
});
})();
