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
/* Chapitre 7 · Reproduction asexuée, sexuée et méiose */
(function(){
var RED = "#b42318", BLU = "#1e3f8f", GRN = "#2e6b55";

/* dessine un chromosome vertical : n chromatides, deux segments de couleur (haut, bas) par chromatide */
function chrom(c, x, y, h, chr, sc){
  var ctx = c.ctx, w = 6 * sc, gap = 1.5 * sc, n = chr.length;
  chr.forEach(function(ch, i){
    var x0 = x - ((n * w + (n - 1) * gap) / 2) + i * (w + gap), cut = ch.cut === undefined ? 1 : ch.cut;
    ctx.fillStyle = ch.top; ctx.fillRect(x0, y - h / 2, w, h * cut);
    if (cut < 1){ ctx.fillStyle = ch.bot; ctx.fillRect(x0, y - h / 2 + h * cut, w, h * (1 - cut)); }
    ctx.strokeStyle = "rgba(15,27,45,.55)"; ctx.lineWidth = 1; ctx.strokeRect(x0, y - h / 2, w, h);
  });
  ctx.fillStyle = "#f4c542"; ctx.beginPath(); ctx.arc(x, y, 3.2 * sc, 0, 2 * Math.PI); ctx.fill();
}

var STAGES = [
  ["Cellule diploïde avant réplication", 1, 4, 1, 2, "2n = 4 chromosomes à 1 chromatide, 2C d'ADN."],
  ["Après réplication de l'ADN (phase S)", 1, 4, 2, 4, "Chaque chromosome a deux chromatides identiques : l'ADN double (4C), mais il y a toujours 4 chromosomes."],
  ["Prophase I : appariement des homologues", 1, 4, 2, 4, "Les homologues s'apparient (bivalents). Des échanges (crossing-over) ont lieu entre chromatides non sœurs."],
  ["Métaphase I", 1, 4, 2, 4, "Les bivalents s'alignent sur le plan équatorial. L'orientation de chaque paire est aléatoire (brassage interchromosomique)."],
  ["Anaphase I : séparation des homologues", 1, 4, 2, 4, "Ce sont les chromosomes homologues qui se séparent (pas les chromatides) : réduction du nombre de chromosomes."],
  ["Fin de la méiose I : 2 cellules haploïdes", 2, 2, 2, 2, "Chaque cellule a n = 2 chromosomes à 2 chromatides (2C) : la cellule est haploïde, mais l'ADN n'est pas encore à 1C."],
  ["Anaphase II : séparation des chromatides", 2, 4, 1, 2, "Les chromatides se séparent (comme dans une mitose) : 4 chromosomes à 1 chromatide dans chaque cellule, 2C."],
  ["Fin de la méiose II : 4 cellules haploïdes", 4, 2, 1, 1, "4 gamètes (ou cellules haploïdes) avec n = 2 chromosomes à 1 chromatide, 1C d'ADN chacun."]
];
/* <v8 b5-c07-meiose> */
(function(){
var D = SFA.LX8;
/* aides locales : hasard reproductible, adoucis, images clés */
D = Object.create(D); D.rng = function(s){ return function(){ s = (s * 48271) % 2147483647; return s / 2147483647; }; };
D.e = function(t, a, b){ return D.ease(D.u(t, a, b)); };
D.cles = function(t, K){ if (t <= K[0][0]) return K[0][1]; for (var i = 1; i < K.length; i++) if (t < K[i][0]) return D.lerp(K[i - 1][1], K[i][1], (t - K[i - 1][0]) / (K[i][0] - K[i - 1][0])); return K[K.length - 1][1]; };
/* cellules qui se divisent, chromosomes en volume, fuseau, spermatozoïde. Couleurs : MA et PA = les deux homologues, TR = chromosome apporté par l'autre gamète */
var G = (function(){
  var g = {}, TAU = 6.28319;
  g.MA = "#c4502f"; g.PA = "#2a66b8"; g.TR = "#2f8f63"; g.GR = "#8b97a8";
  g.ST = { cel: {f: ["#fbfdff", "#dde8f5", "#a9bfda"], e: "#7793b8", df: ["#456794", "#2a4467", "#152740"], de: "#8db0df"},
    off: {f: ["#fafbfc", "#e9edf2", "#ccd4de"], e: "#a5b0bf", df: ["#2c3b52", "#22304a", "#18243a"], de: "#53657f"} };
  /* contour de deux cercles A et B = [x, y, r] reliés par un sillon de rayon rho ; renvoie 0 (un cercle), 1 (reliés), 2 (séparés) */
  g.duo = function(ctx, A, B, rho){ var dx = B[0] - A[0], dy = B[1] - A[1], L = Math.hypot(dx, dy), ph = Math.atan2(dy, dx), big = A[2] >= B[2] ? A : B; ctx.beginPath();
    if (L <= Math.abs(A[2] - B[2]) + 0.05){ ctx.arc(big[0], big[1], big[2], 0, TAU); return 0; }
    var a = A[2] + rho, b = B[2] + rho, xh = (a * a - b * b + L * L) / (2 * L), h2 = a * a - xh * xh, h = h2 > 0 ? Math.sqrt(h2) : 0;
    if (h <= rho + 0.05 && xh > L){ ctx.arc(big[0], big[1], big[2], 0, TAU); return 0; }
    if (h <= rho + 0.05){ ctx.arc(A[0], A[1], A[2], 0, TAU); ctx.closePath(); ctx.moveTo(B[0] + B[2], B[1]); ctx.arc(B[0], B[1], B[2], 0, TAU); ctx.closePath(); return 2; }
    function P(x, y){ var c = Math.cos(ph), s = Math.sin(ph); return [A[0] + x * c - y * s, A[1] + x * s + y * c]; } var F1 = P(xh, -h), F2 = P(xh, h), t1 = Math.atan2(h, xh), t2 = Math.atan2(h, xh - L);
    ctx.arc(A[0], A[1], A[2], ph + t1, ph + TAU - t1); ctx.arc(F1[0], F1[1], rho, ph + Math.atan2(h, -xh), ph + Math.atan2(h, L - xh), true); ctx.arc(B[0], B[1], B[2], ph - t2, ph + t2); ctx.arc(F2[0], F2[1], rho, ph + Math.atan2(-h, L - xh), ph + Math.atan2(-h, -xh), true); ctx.closePath(); return 1; };
  var GN = []; (function(){ var r = D.rng(41), i; for (i = 0; i < 26; i++) GN.push([Math.sqrt(r()) * 0.9, r() * TAU, r(), r()]); })();
  /* cellule en volume, seule (A) ou en train de se diviser (A, B, rho) ; o = {al, T (temps, pour les granules), gr (nombre de granules), lw, plat} */
  g.cell = function(ctx, st, A, B, rho, o){ o = o || {}; var dk = D.dk(ctx), s = g.ST[st], f = dk ? s.df : s.f, R = B ? [A, B] : [A], L = B ? Math.hypot(B[0] - A[0], B[1] - A[1]) : 0; if (B && L <= Math.abs(A[2] - B[2]) + 0.05){ R = [A[2] >= B[2] ? A : B]; B = null; A = R[0]; }
    function tr(){ if (B) g.duo(ctx, A, B, rho); else { ctx.beginPath(); ctx.arc(A[0], A[1], A[2], 0, TAU); } }
    D.raw(ctx, function(){ ctx.save(); if (o.al != null) ctx.globalAlpha *= o.al; ctx.save(); if (!dk && !o.plat){ ctx.shadowColor = "rgba(40,60,95,.26)"; ctx.shadowBlur = 5 + A[2] * 0.14; ctx.shadowOffsetY = 2 + A[2] * 0.05; } tr(); ctx.fillStyle = f[1]; ctx.fill(); ctx.restore();
      ctx.save(); tr(); ctx.clip(); R.forEach(function(q, i){ ctx.save(); if (B){ var O = R[1 - i], a = q[2] + rho, b = O[2] + rho, x = D.clamp((a * a - b * b + L * L) / (2 * L), -a, a), ph = Math.atan2(O[1] - q[1], O[0] - q[0]); ctx.translate(q[0], q[1]); ctx.rotate(ph); ctx.beginPath(); ctx.rect(-4 * a, -4 * a, 4 * a + x + 0.4, 8 * a); ctx.clip(); ctx.rotate(-ph); ctx.translate(-q[0], -q[1]); }
          var r = q[2]; ctx.fillStyle = D.rad(ctx, q[0] - r * 0.3, q[1] - r * 0.36, r * 0.04, r * 0.95, [[0, D.rgba(f[0], 1)], [1, D.rgba(f[0], 0)]]); ctx.fillRect(q[0] - 1.6 * r, q[1] - 1.6 * r, 3.2 * r, 3.2 * r); ctx.fillStyle = D.rad(ctx, q[0], q[1], r * 0.62, r * 1.01, [[0, D.rgba(f[2], 0)], [0.6, D.rgba(f[2], 0.28)], [1, D.rgba(f[2], 0.95)]]); ctx.fillRect(q[0] - 1.6 * r, q[1] - 1.6 * r, 3.2 * r, 3.2 * r);
          var n = o.gr == null ? Math.round(D.clamp(r / 5, 0, 22)) : o.gr, T = o.T || 0; ctx.fillStyle = dk ? D.rgba(s.de, 0.3) : D.rgba(f[2], 0.55); for (var j = 0; j < n; j++){ var z = GN[j], an = z[1] + 0.25 * Math.sin(T * (0.3 + 0.4 * z[2]) + j), ra = (z[0] + 0.03 * Math.sin(T * 0.9 + j * 2)) * r; ctx.beginPath(); ctx.arc(q[0] + ra * Math.cos(an), q[1] + ra * Math.sin(an), Math.max(0.7, r * (0.012 + 0.014 * z[3])), 0, TAU); ctx.fill(); }
          ctx.restore(); }); ctx.restore();
      tr(); ctx.strokeStyle = dk ? s.de : s.e; ctx.lineWidth = o.lw || Math.max(1.4, Math.min(2.6, A[2] * 0.03)); ctx.stroke(); ctx.restore(); }); };
  /* noyau : enveloppe et volume */
  g.noyau = function(ctx, x, y, r, al, col){ if (!(al > 0.01)) return; var dk = D.dk(ctx); col = col || "#a893d4"; D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha *= al; ctx.fillStyle = D.rad(ctx, x - r * 0.3, y - r * 0.3, r * 0.05, r * 1.02, dk ? [[0, "#6f60a0"], [0.7, "#51447f"], [1, "#392f5e"]] : [[0, "#f4f0fb"], [0.7, "#dfd6f0"], [1, "#c2b4e0"]]); D.disc(ctx, x, y, r, ctx.fillStyle); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.strokeStyle = dk ? "#b5a3e6" : "#8d74c0"; ctx.lineWidth = Math.max(1, Math.min(2.2, r * 0.05)); ctx.stroke(); ctx.restore(); }); };
  /* ligne moyenne d'une chromatide, du bout p au bout q (2n + 1 points, centromère au milieu de la liste).
     o = {x, y (centromère), a (angle, 0 = bras q vers le bas), lp, lq, v (décalage latéral), b (courbure latérale des bras, rad), b0 (angle au centromère)} */
  var NB = 14; g.mid = function(o){ var a = o.a || 0, ux = -Math.sin(a), uy = Math.cos(a), vx = Math.cos(a), vy = Math.sin(a), b0 = o.b0 || 0, b1 = o.b || 0, v0 = o.v || 0, P = [], sd, i, L, u, v, q; function pt(u, v){ return [o.x + ux * u + vx * (v + v0), o.y + uy * u + vy * (v + v0)]; }
    for (sd = -1; sd <= 1; sd += 2){ L = sd < 0 ? o.lp : o.lq; u = 0; v = 0; q = []; for (i = 1; i <= NB; i++){ var th = b0 + b1 * (i - 0.5) / NB; u += L / NB * Math.cos(th); v += L / NB * Math.sin(th); q.push(pt(sd * u, v)); } if (sd < 0) P = q.reverse().concat([pt(0, 0)]); else P = P.concat(q); } return P; };
  /* chromatine décondensée : pelote de 2n + 1 points autour de (x, y) */
  g.pel = function(x, y, r, sd){ var P = [], n = 2 * NB, i, s, z = D.rng(sd * 977 + 13), a = z() * TAU, b = z() * TAU, c = z() * TAU, d = z() * TAU; for (i = 0; i <= n; i++){ s = i / n; P.push([x + r * (0.62 * Math.sin(TAU * 1.1 * s + a) + 0.42 * Math.sin(TAU * 2.7 * s + b)), y + r * (0.62 * Math.cos(TAU * 0.9 * s + c) + 0.42 * Math.sin(TAU * 3.1 * s + d))]); } return P; };
  g.mix = function(A, B, u){ return u <= 0 ? A : u >= 1 ? B : A.map(function(p, i){ return [D.lerp(p[0], B[i][0], u), D.lerp(p[1], B[i][1], u)]; }); };
  /* tige en volume le long de P ; cols = couleur ou [[fraction de départ, couleur], …] ; o = {ce (fraction du centromère), al, tex (bandes)} */
  g.tig = function(ctx, P, w, cols, o){ o = o || {}; if (!(w > 0.2)) return; var S = [0], i, n = P.length; for (i = 1; i < n; i++) S.push(S[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); var T = S[n - 1]; if (T < 0.3) return; if (typeof cols === "string") cols = [[0, cols]]; var dk = D.dk(ctx);
    function at(d){ for (var j = 1; j < n - 1; j++) if (S[j] >= d) break; var f = (d - S[j - 1]) / ((S[j] - S[j - 1]) || 1); return [D.lerp(P[j - 1][0], P[j][0], f), D.lerp(P[j - 1][1], P[j][1], f)]; }
    function sous(a, b){ var q = [at(a)]; for (var j = 1; j < n - 1; j++) if (S[j] > a + 0.01 && S[j] < b - 0.01) q.push(P[j]); q.push(at(b)); return q; }
    function st(q, c, l, dx, cap){ ctx.strokeStyle = c; ctx.lineWidth = l; ctx.lineCap = cap; ctx.beginPath(); q.forEach(function(p, j){ if (j) ctx.lineTo(p[0] + dx, p[1] + dx); else ctx.moveTo(p[0] + dx, p[1] + dx); }); ctx.stroke(); }
    function bras(f0, f1){ var L = []; cols.forEach(function(c, j){ var a = Math.max(f0, c[0]), b = Math.min(f1, j + 1 < cols.length ? cols[j + 1][0] : 1); if (b - a > 1e-4) L.push([sous(a * T, b * T), dk ? D.shade(c[1], 0.24) : c[1]]); }); if (!L.length) return; var one = L.length === 1, m = L.length - 1, A = L[0][0][0], Z = L[m][0], B = Z[Z.length - 1];
      [[-0.4, 1, 0], [0, 0.78, -0.035], [0.42, 0.27, -0.14]].forEach(function(z, pass){ if (pass === 2 && w < 3.2) return; L.forEach(function(q){ st(q[0], D.shade(q[1], z[0]), w * z[1], w * z[2], one ? "round" : "butt"); }); if (!one){ D.disc(ctx, A[0] + w * z[2], A[1] + w * z[2], w * z[1] / 2, D.shade(L[0][1], z[0])); D.disc(ctx, B[0] + w * z[2], B[1] + w * z[2], w * z[1] / 2, D.shade(L[m][1], z[0])); } if (pass === 1 && w >= 6 && o.tex !== 0){ ctx.save(); ctx.setLineDash([w * 0.2, w * 0.34]); L.forEach(function(q){ st(q[0], "rgba(10,18,35,.13)", w * 0.76, 0, "butt"); }); ctx.restore(); } }); }
    D.raw(ctx, function(){ ctx.save(); ctx.lineJoin = "round"; if (o.al != null) ctx.globalAlpha *= o.al; if (o.ce == null) bras(0, 1); else { var d = Math.min(0.12, w * 0.52 / T), c0 = null; cols.forEach(function(c){ if (c[0] <= o.ce + 1e-6) c0 = c[1]; }); if (dk) c0 = D.shade(c0, 0.24); var q = sous(Math.max(0, (o.ce - d * 1.2)) * T, Math.min(1, o.ce + d * 1.2) * T); st(q, D.shade(c0, -0.45), w * 0.62, 0, "butt"); st(q, D.shade(c0, -0.12), w * 0.36, 0, "butt"); if (o.ce - d > 0.01) bras(0, o.ce - d); if (o.ce + d < 0.99) bras(o.ce + d, 1); } ctx.restore(); }); };
  /* chromosome complet : une ou deux chromatides. o = mid + {w, c1, c2 (couleurs des chromatides −v et +v ; c2 absent : une seule), sep (écart entre centres des chromatides, 1 = accolées), br (ouverture des bras)} */
  g.chr = function(ctx, o){ var ce = o.lp / (o.lp + o.lq), q, k, w = o.w; function un(c, sg){ q = {}; for (k in o) q[k] = o[k]; if (sg){ q.v = (o.v || 0) + sg * w * 0.56 * (o.sep || 1); q.b = (o.b || 0) + sg * (o.br == null ? 0.22 : o.br); } g.tig(ctx, g.mid(q), w, c, {ce: ce, al: o.al, tex: o.tex}); } if (o.c2 == null) un(o.c1, 0); else { un(o.c1, -1); un(o.c2, 1); } };
  /* kinétochore */
  g.kin = function(ctx, x, y, r, al){ D.raw(ctx, function(){ ctx.save(); if (al != null) ctx.globalAlpha *= al; D.disc(ctx, x, y, r, "#6b4a10"); D.disc(ctx, x, y, r * 0.68, "#f0b84a"); ctx.restore(); }); };
  /* fuseau : pôles p et q, demi-hauteur h ; K = fibres [[pôle (0, 1), x, y], …] ; o = {al, cen (centrosomes), n} */
  g.fus = function(ctx, p, q, h, K, o){ o = o || {}; var al = o.al == null ? 1 : o.al; if (al <= 0.01) return; var dk = D.dk(ctx), c = dk ? "#7fc4b4" : "#4f8f82", i, n = o.n || 7, mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2, L = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, nx = -(q[1] - p[1]) / L, ny = (q[0] - p[0]) / L; D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha *= al; ctx.lineCap = "round"; ctx.strokeStyle = c;
      ctx.save(); ctx.globalAlpha *= 0.42; ctx.lineWidth = o.lw || 1.1; for (i = 0; i < n; i++){ var z = (i / (n - 1) * 2 - 1) * h * 2; ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.quadraticCurveTo(mx + nx * z, my + ny * z, q[0], q[1]); ctx.stroke(); }
      if (o.cen) [p, q].forEach(function(e, s){ var a0 = Math.atan2(my - e[1], mx - e[0]) + Math.PI; for (i = 0; i < 7; i++){ var a = a0 + (i - 3) * 0.36, l = h * 0.34 * (1 - 0.1 * Math.abs(i - 3)); ctx.beginPath(); ctx.moveTo(e[0], e[1]); ctx.lineTo(e[0] + l * Math.cos(a), e[1] + l * Math.sin(a)); ctx.stroke(); } }); ctx.restore();
      ctx.lineWidth = (o.lw || 1.1) * 1.5; ctx.globalAlpha *= 0.95; K.forEach(function(k){ var e = k[0] ? q : p; ctx.beginPath(); ctx.moveTo(e[0], e[1]); ctx.lineTo(k[1], k[2]); ctx.stroke(); });
      if (o.cen) [p, q].forEach(function(e){ D.disc(ctx, e[0], e[1], o.rc || 3.4, dk ? "#c9efe6" : "#2f6d61"); }); ctx.restore(); }); };
  return g;
})();
/* La méiose en continu : une cellule 2n = 4 se divise deux fois, le crossing-over se voit, la quantité d'ADN par cellule se trace */
(function(){
var U = 12.6, CE = [0.42, 0.42], FX = 0.68;   /* fin du temps ; centromère ; endroit de l'échange sur la longue paire */
SFA.sim({
  id: "b5-c07-meiose", ch: "c07", tag: "Classique",
  titre: "La méiose : une cellule, deux divisions, quatre gamètes",
  resume: "Une cellule se divise deux fois en continu : les paires se séparent, puis les chromatides ; la quantité d'ADN par cellule se trace en même temps.",
  but: "Une cellule 2n = 4 : une longue paire et une petite, en rouge les chromosomes de la mère, en bleu ceux du père. Glisse le curseur du graphe pour avancer ou reculer dans la méiose. Touche la petite paire pour la retourner, la longue pour activer ou non le crossing-over.",
  aRetenir: "La méiose, c'est une réplication puis deux divisions. Division I : les chromosomes homologues se séparent, on passe de 2n à n chromosomes. Division II : les chromatides se séparent. Résultat : 4 cellules haploïdes, avec 4C → 2C → 1C d'ADN par cellule. L'orientation au hasard des paires (brassage interchromosomique) et le crossing-over (brassage intrachromosomique) les rendent différentes.",
  piege: "La réplication double l'ADN, pas le nombre de chromosomes. Autre confusion : après la division I, il y a bien n chromosomes, mais chacun a encore deux chromatides (2C). Ne confonds pas avec la mitose, qui donne 2 cellules 2n identiques. 1C est la quantité d'ADN d'un gamète. Chez la femme, une seule des 4 cellules devient un ovule.",
  build: function(k, S){
    var H = 620, c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), GE = {}, TF = 27;
    var st = {u: 0, T: 0, play: false, drag: false, vu: false, ori: 0, wake: 5, al: 1};
    var av = k.slider("Avancement", 0, 100, 1, 0, "%", function(x){ stop(); st.play = false; st.u = x / 100 * U; });
    var ori = k.seg("Petite paire en métaphase I", [["a", "même sens"], ["b", "sens inverse"]], "a", function(){ stop(); });
    var cr = k.toggle("Crossing-over sur la longue paire", true, function(){ stop(); });
    k.button("Lecture / pause", function(){ var d = demo.on; stop(); if (d) st.play = false; else { st.play = !st.play; if (st.play && st.u > U - 0.05) st.u = 0; } }, true);
    var demo = D.demo(k, function(){ st.al = 1; cr.set(true); drive(0); });
    var ro = k.readouts(["Cellules", "Chromosomes par cellule", "Chromatides par chromosome", "ADN par cellule"]), nt = D.note(k);
    function stop(){ if (demo.on){ demo.stop(); st.al = 1; st.play = false; } }
    /* ---- démo : tout se déduit du temps t ---- */
    var T2 = 17;
    function drive(t){ var b = t >= T2; if (ori.value !== (t >= 18.3 ? "b" : "a")) ori.set(t >= 18.3 ? "b" : "a"); st.ori = D.e(t, 18, 18.7);
      st.u = b ? D.cles(t, [[T2, 5.6], [19.2, 5.9], [21, 7.3], [21.5, 8.6], [23, 10.2], [23.6, 11], [TF, 12.2]]) : D.cles(t, [[0, 0.35], [1.4, 1.1], [2.7, 2.3], [4.1, 3.9], [6.1, 5.3], [6.5, 5.95], [8.1, 7.25], [8.7, 8.7], [10.4, 10.2], [11.4, 11.4], [14, 12.6], [T2, 12.6]]);
      st.al = Math.min(D.u(t, 0, 0.25), b ? D.u(t, T2, T2 + 0.35) : 1 - D.u(t, T2 - 0.3, T2), 1 - D.u(t, TF - 0.25, TF)); if (t < 0.02) st.al = 0.02; }
    function titre(t){ return D.titre(t, [[0, "1 cellule, combien de gamètes ?", ["2n = 4 : une longue paire et une petite", "2n = 4 : deux paires"]],
      [1.4, "L'ADN est copié : 2C → 4C", ["toujours 4 chromosomes, mais à 2 chromatides"]],
      [2.9, "Les homologues s'apparient", ["prophase I : les deux chromosomes d'une paire se collent", "prophase I : chaque paire se rejoint"]],
      [4.4, [["Crossing-over", D.OTX]], ["une chromatide de la mère et une du père échangent un morceau", "deux chromatides échangent un morceau"]],
      [6.1, "Les paires se séparent", ["division I : on passe de 2n = 4 à n = 2 chromosomes", "division I : on passe de 2n à n"]],
      [8.3, "Les chromatides se séparent", ["division II, en même temps dans les 2 cellules", "division II, dans les 2 cellules"]],
      [10.4, [["1 cellule → 4 gamètes", D.GREEN]], ["n = 2 chromosomes chacun, tous les quatre différents", "n = 2 chacun, tous différents"]],
      [13.8, [["ADN : 4C → 2C → 1C", D.VI]], ["une seule réplication, puis deux divisions"]],
      [T2, "Et si une paire se retourne ?", ["en métaphase I, chaque paire s'oriente au hasard", "chaque paire s'oriente au hasard"]],
      [19.4, "Mêmes divisions, autre partage", ["la petite paire part dans l'autre sens"]],
      [23, [["4 autres gamètes", D.GREEN]], ["un autre brassage, qui s'ajoute au crossing-over", "un brassage de plus, avec le crossing-over"]]]); }
    /* ---- étapes : [début, titre, phrases, cellules, chromosomes par cellule, chromatides, ADN] ---- */
    function etape(u, x){ var L = [[0, "Avant la réplication", ["2n = 4 chromosomes à une chromatide, 2C d'ADN", "4 chromosomes à une chromatide"], "1", "4 (2n)", "1", "2C"],
      [1.1, "Réplication de l'ADN", ["2C → 4C, mais toujours 4 chromosomes"], "1", "4 (2n)", "1 → 2", "2C → 4C"],
      [2.2, "Prophase I", ["les homologues se rapprochent et s'apparient", "les homologues s'apparient"], "1", "4 (2n)", "2", "4C"],
      [4, x ? "Prophase I : crossing-over" : "Prophase I", x ? ["deux chromatides non sœurs échangent un morceau", "deux chromatides échangent un morceau"] : ["les homologues sont appariés, sans échange ici", "homologues appariés, sans échange"], "1", "4 (2n)", "2", "4C"],
      [5.2, "Métaphase I", ["les paires s'alignent au milieu de la cellule"], "1", "4 (2n)", "2", "4C"],
      [6, "Anaphase I", ["les homologues de chaque paire se séparent"], "1", "4 (2 par pôle)", "2", "4C"],
      [7.13, "2 cellules à n = 2", ["chaque chromosome a encore 2 chromatides"], "2", "2 (n)", "2", "2C"],
      [8.2, "Métaphase II", ["les chromosomes s'alignent dans chaque cellule", "les chromosomes s'alignent"], "2", "2 (n)", "2", "2C"],
      [8.9, "Anaphase II", ["les chromatides de chaque chromosome se séparent", "les chromatides se séparent"], "2", "4 (2 par pôle)", "1", "2C"],
      [10.08, "4 gamètes à n = 2", x ? ["tous différents, grâce au crossing-over"] : ["seulement 2 types : sans échange, ils vont par deux", "2 types : ils vont par deux"], "4", "2 (n)", "1", "1C"]]; return D.titre(u, L); }
    function adn(u){ return u < 1.1 ? 2 : u < 2.2 ? 2 + 2 * (u - 1.1) / 1.1 : u < 7.06 ? 4 : u < 7.2 ? D.lerp(4, 2, (u - 7.06) / 0.14) : u < 10.01 ? 2 : u < 10.15 ? D.lerp(2, 1, (u - 10.01) / 0.14) : 1; }
    /* ---- gestes ---- */
    c.pointer(function(type, q){ var p = V.pt(q), g = GE.ax && p.y > GE.ax.T - 14 && p.y < GE.ax.B + 18 && p.x > GE.ax.L - 12, z = -1; if (type !== "move") st.wake = 6;
      (GE.pr || []).forEach(function(b, j){ if (D.inBox(b, p, 6)) z = j; });
      if (type === "move"){ c.cv.style.cursor = g ? "ew-resize" : z >= 0 ? "pointer" : "default"; return; }
      if (type === "down"){ if (g){ stop(); st.play = false; st.drag = true; st.vu = true; } else if (z === 1){ stop(); ori.set(ori.value === "a" ? "b" : "a"); } else if (z === 0){ stop(); cr.set(!cr.value); } }
      if (type !== "up" && st.drag){ st.u = D.clamp(GE.ax.ix(p.x), 0, U); av.set(Math.round(st.u / U * 100)); } if (type === "up") st.drag = false; k.redraw(); });
    /* ---- chromosomes ---- */
    function vec(A, B, e){ return A.map(function(q, i){ return D.lerp(q, B[i], e); }); }
    function ligne(j, z, L){ var l = L[j] * z[5], lp = l * CE[j], dc = lp - l / 2, a = z[4]; return G.mid({x: z[0] - Math.sin(a) * dc, y: z[1] + Math.cos(a) * dc, lp: lp, lq: l - lp, v: z[2], b: z[3], a: a}); }
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, u = st.u, x = cr.value, o = on ? st.ori : ori.value === "b" ? 1 : 0, E = etape(u, x), T = st.T, i, j, h, s;
      if (!on){ st.oa = st.oa == null ? o : st.oa + (o - st.oa) * 0.22; if (Math.abs(st.oa - o) < 0.01) st.oa = o; else st.wake = Math.max(st.wake, 0.3); o = st.oa; } else st.oa = o;
      if (on){ var hh = titre(t); D.head(ctx, W, hh[1], hh[2]); } else D.head(ctx, W, u >= 10.08 ? [[E[1], D.GREEN]] : E[1], E[2]);
      /* ======== les cellules ======== */
      var yS = 90, hS = 358; D.card(ctx, 10, yS, W - 20, hS);
      D.T(ctx, E[3] + (E[3] === "1" ? " cellule" : " cellules"), 24, yS + 17, {s: 14, w: 800, a: "left"});
      var nC = u < 7.13 ? "2n = 4 chromosomes" : "n = 2 chromosomes" + (mob ? "" : " par cellule"); D.T(ctx, u >= 8.9 && u < 10.08 ? "n = 2 à chaque pôle" : nC, W - 24, yS + 17, {s: 14, w: 800, a: "right", c: u < 7.13 ? D.INK : D.VI});
      var cx = W / 2, cy = yS + 30 + (hS - 58) / 2, hh2 = (hS - 62) / 2, w0 = W - 20, R0 = Math.min(hh2 - 2, mob ? 118 : 138), r1 = Math.min((w0 - 26) / 4, 110), x1 = r1 + 4, r2 = Math.min(r1, hh2 / 2 - 4), x2 = D.lerp(r2, r1, 0.35) + 5, y2 = r2 + 4;
      var uc1 = D.e(u, 6.45, 7.15), uc2 = D.e(u, 9.3, 10.1), X = D.lerp(x1, x2, uc2), rA = D.lerp(R0, r1, uc1), rB = D.lerp(r1, r2, uc2);
      ctx.save(); ctx.globalAlpha = st.al; ctx.translate(cx, cy);
      if (u < 7.15) G.cell(ctx, "cel", [-x1 * uc1, 0, rA], [x1 * uc1, 0, rA], D.lerp(4 * R0, 0.1, Math.pow(uc1, 0.45)), {T: T});
      else if (u < 10.1) [-1, 1].forEach(function(z){ G.cell(ctx, "cel", [z * X, -y2 * uc2, rB], [z * X, y2 * uc2, rB], D.lerp(4 * r1, 0.1, Math.pow(uc2, 0.45)), {T: T + z}); });
      else [-1, 1].forEach(function(z){ [-1, 1].forEach(function(q){ G.cell(ctx, "cel", [z * X, q * y2, r2], null, 0, {T: T + z + 2 * q}); }); });
      G.noyau(ctx, 0, 0, R0 * 0.66, 1 - D.u(u, 2.6, 3.1));
      /* plaques équatoriales */
      var pl = Math.min(D.u(u, 5.1, 5.5), 1 - D.u(u, 6, 6.3)); D.raw(ctx, function(){ var cp = dk ? "rgba(170,190,225,.55)" : "rgba(95,107,122,.5)"; if (pl > 0){ ctx.save(); ctx.globalAlpha *= pl; D.line(ctx, [[0, -R0 + 6], [0, R0 - 6]], cp, 1.4, [5, 5]); ctx.restore(); } var p2 = Math.min(D.u(u, 8, 8.4), 1 - D.u(u, 8.9, 9.2)); if (p2 > 0){ ctx.save(); ctx.globalAlpha *= p2; [-1, 1].forEach(function(z){ D.line(ctx, [[z * x1 - r1 + 5, 0], [z * x1 + r1 - 5, 0]], cp, 1.4, [5, 5]); }); ctx.restore(); } });
      /* chaque chromatide : paire j, homologue h (0 mère, 1 père), sœur s ; état = [x, y, écart latéral, courbure, angle, taille] */
      var w = mob ? 11.5 : 14.5, LG = mob ? [98, 58] : [116, 68], gp = 18, yP = [-(LG[1] + gp) / 2, (LG[0] + gp) / 2], z2 = Math.min(1, (2 * r1 - 34) / (LG[0] + LG[1] + 14)), zA = Math.min(1, r1 * 1.7 / (LG[0] + LG[1] + gp)), z3 = Math.min(z2, (2 * r2 - 42) / LG[0]), CH = [], sW = 0.58 * w;
      var E0 = [[[-0.36, -0.3, 0.35], [0.36, -0.34, -0.5]], [[-0.2, 0.42, 1.2], [0.4, 0.3, -0.7]]], rep = D.u(u, 1.1, 2.2), con = D.u(u, 2.2, 3), P, e;
      for (j = 0; j < 2; j++) for (h = 0; h < 2; h++) for (s = 0; s < 2; s++){ if (s && u < 1.1) continue;
        var g0 = h ? 1 : -1, g = j ? g0 * (1 - 2 * o) : g0, gF = j && o > 0.5 ? -g0 : g0, sg = s ? 1 : -1, nap = Math.sin(T * 1.5 + j * 2), q = E0[j][h];
        var A0 = [q[0] * R0 * 0.62, q[1] * R0 * 0.95, sg * sW, sg * 0.24, q[2], 1], A1 = [g * w * 1.34, yP[j] + nap, sg * sW, sg * 0.1, 0, 1], A2 = [g * w * 1.62, yP[j], sg * sW, sg * 0.14, 0, 1], A3 = [gF * x1, yP[j] * zA, sg * sW, sg * 0.1 - gF * 0.55, 0, zA];
        var xL = [-(LG[1] + 14) / 2 * z2, (LG[0] + 14) / 2 * z2][j], A4 = [gF * x1 + xL, 0, sg * sW * 0.94, sg * 0.16, Math.PI / 2, z2], A5 = [gF * x1 + xL * 0.92, sg * r1 * 0.55, 0, -sg * 0.7, Math.PI / 2, z2], A6 = [gF * x2 + (j ? 2 : 0), sg * y2 + (j ? 1 : -1) * r2 * 0.3, 0, -0.16, Math.PI / 2, z3];
        e = u < 4 ? vec(A0, A1, D.e(u, 3, 3.9)) : u < 5.9 ? vec(A1, A2, D.e(u, 5.15, 5.6)) : u < 7.2 ? vec(A2, A3, D.e(u, 5.95, 6.9)) : u < 8.8 ? vec(A3, A4, D.e(u, 7.25, 8.2)) : u < 9.3 ? vec(A4, A5, D.e(u, 8.8, 9.3)) : vec(A5, A6, D.e(u, 9.3, 9.95));
        var wz = w * D.lerp(1, 0.94, D.e(u, 7.3, 8.2)) * D.lerp(1, Math.min(1, z3 / z2 * 1.06), D.e(u, 9.3, 9.95)); P = ligne(j, e, LG);
        if (u < 3){ var fil = G.pel([-0.3, 0.3, -0.18, 0.24][2 * j + h] * R0, [-0.24, -0.2, 0.26, 0.28][2 * j + h] * R0, R0 * (j ? 0.19 : 0.27), 2 * j + h + 1).map(function(v){ return [v[0] + (s ? 5 : 0) * rep, v[1] + (s ? 4 : 0) * rep]; }); P = G.mix(fil, P, D.ease(con)); wz = D.lerp(w * 0.3, w, con); }
        CH.push({P: P, w: wz, j: j, h: h, s: s, g: gF, sg: sg, ce: con > 0.6 ? CE[j] : null, al: s && u < 2.2 ? D.u(u, 1.1, 1.6) : 1, inn: j === 0 && (h ? s === 0 : s === 1)}); }
      function cen(z){ return z.P[z.P.length >> 1]; }
      /* fuseaux */
      var F1 = Math.min(D.u(u, 4.9, 5.5), 1 - D.u(u, 6.7, 7.05)), F2 = Math.min(D.u(u, 7.8, 8.4), 1 - D.u(u, 9.5, 9.9));
      if (F1 > 0) G.fus(ctx, [-(R0 - 20 + (x1 + r1 - R0) * uc1), 0], [R0 - 20 + (x1 + r1 - R0) * uc1, 0], R0 * 0.62, CH.filter(function(z){ return z.sg === z.g; }).map(function(z){ var q = cen(z); return [z.g > 0 ? 1 : 0, q[0] + z.g * 3, q[1]]; }), {al: F1, cen: 1, rc: 3.8, lw: 1.3});
      if (F2 > 0) [-1, 1].forEach(function(g){ var sp = D.lerp(r1 - 17, y2 + r2 - 17, uc2); G.fus(ctx, [g * X, -sp], [g * X, sp], r1 * 0.55, CH.filter(function(z){ return z.g === g; }).map(function(z){ var q = cen(z); return [z.sg > 0 ? 1 : 0, q[0], q[1] + z.sg * 3]; }), {al: F2, cen: 1, rc: 3.4, n: 6}); });
      /* chromatides ; au crossing-over, les bouts des deux chromatides voisines passent de l'une à l'autre */
      var col = [G.MA, G.PA], ex = x ? D.cles(u, [[4.1, 0], [4.45, 0.5], [4.72, 0.5], [5.02, 1]]) : 0, nI = CH.filter(function(z){ return z.inn; });
      function coul(z){ return z.inn && ex >= 1 ? [[0, col[z.h]], [FX, col[1 - z.h]]] : col[z.h]; }
      CH.forEach(function(z){ if (z.inn && ex > 0 && ex < 1) return; G.tig(ctx, z.P, z.w, coul(z), {ce: z.ce, al: z.al, tex: z.w > 7 ? 1 : 0}); });
      if (ex > 0 && ex < 1 && nI.length === 2){ var A = nI[0].P, B = nI[1].P, m = Math.round(FX * (A.length - 1)); G.tig(ctx, A.slice(0, m + 1), w, col[nI[0].h], {ce: CE[0] / FX, tex: 1}); G.tig(ctx, B.slice(0, m + 1), w, col[nI[1].h], {ce: CE[0] / FX, tex: 1}); var croix = function(M, N){ return M.slice(m).map(function(q, i, L){ var f = D.ease(D.clamp(ex * 2 - 1 + i / (L.length - 1), 0, 1)); return [D.lerp(q[0], N[m + i][0], f), q[1]]; }); }; G.tig(ctx, croix(A, B), w, col[nI[0].h], {tex: 1}); G.tig(ctx, croix(B, A), w, col[nI[1].h], {tex: 1}); }
      var an = x ? Math.min(D.u(u, 4.1, 4.4), 1 - D.u(u, 5.3, 5.6)) : 0; if (an > 0){ var yb = yP[0] + LG[0] * 0.27, rO = w * 2.1; ctx.save(); ctx.globalAlpha *= an; ctx.strokeStyle = D.ORANGE; ctx.lineWidth = 2.8; ctx.beginPath(); ctx.arc(0, yb, rO + 1.5 * Math.sin(T * 5), 0, 6.2832); ctx.stroke(); D.tag(ctx, "échange", R0 * 0.62, yb - 8, {s: 14, c: D.OTX}); D.line(ctx, [[rO + 3, yb], [R0 * 0.62 - D.tagW(ctx, "échange", 14) / 2 - 1, yb - 6]], D.ORANGE, 2); ctx.restore(); }
      ctx.restore();
      /* zones à toucher */
      GE.pr = []; if (u > 3.9 && u < 6){ [0, 1].forEach(function(j){ GE.pr.push([cx - 3.4 * w, cy + yP[j] - LG[j] / 2, cx + 3.4 * w, cy + yP[j] + LG[j] / 2]); }); if (!on && !st.play) D.appel(ctx, cx, cy + yP[1], LG[1] * 0.62, D.ORANGE, T); }
      /* légende */
      var yl = yS + hS - 15, t1 = "chromosomes de la mère", t2 = "du père", lw = D.tw(ctx, t1, 13, 700) + D.tw(ctx, t2, 13, 700) + 62, xl = W / 2 - lw / 2; [[G.MA, t1], [G.PA, t2]].forEach(function(q){ D.raw(ctx, function(){ D.rr(ctx, xl, yl - 4, 16, 8, 4); ctx.fillStyle = dk ? D.shade(q[0], 0.24) : q[0]; ctx.fill(); }); xl += 21; xl += D.T(ctx, q[1], xl, yl, {s: 13, a: "left"}) + 20; });
      /* ======== quantité d'ADN par cellule ======== */
      var yG = 456, hG = 154; D.card(ctx, 10, yG, W - 20, hG); D.T(ctx, "quantité d'ADN par cellule", 24, yG + 17, {s: 13.5, w: 800, a: "left"}); D.T(ctx, u >= 1.1 && u < 2.2 ? "2C → 4C" : E[6], W - 24, yG + 17, {s: 16, w: 800, a: "right", c: D.VI});
      var ax = GE.ax = D.plot(ctx, {L: 54, R: W - 26, T: yG + 38, B: yG + hG - 27, x0: 0, x1: U, y0: 0, y1: 4.4, xt: [], yt: [[1, "1C"], [2, "2C"], [4, "4C"]]});
      [[1.65, "réplication"], [7.12, "division I"], [10.1, "division II"]].forEach(function(q){ var p = u >= q[0] - 0.6; D.T(ctx, q[1], ax.X(q[0]), ax.B + 13, {s: 12.6, w: p ? 800 : 700, c: p ? D.INK : D.MUT}); D.raw(ctx, function(){ D.line(ctx, [[ax.X(q[0]), ax.B], [ax.X(q[0]), ax.B + 4]], dk ? "#8a97aa" : "#5f6b7a", 1.4); }); });
      var um = on ? (t >= T2 ? U : u) : u, P0 = [], P1 = []; for (i = 0; i <= 252; i++){ var ui = i / 252 * U; if (ui <= um) P0.push([ax.X(ui), ax.Y(adn(ui))]); P1.push([ax.X(ui), ax.Y(adn(ui))]); } if (um < U) P0.push([ax.X(um), ax.Y(adn(um))]);
      if (!on) D.line(ctx, P1, D.rgba(D.VI, 0.25), 3); if (t >= T2 && on) D.line(ctx, P0, D.rgba(D.VI, 0.35), 3); else { D.raw(ctx, function(){ ctx.beginPath(); P0.forEach(function(q, n){ if (n) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], ax.B), ctx.lineTo(q[0], q[1]); }); ctx.lineTo(P0[P0.length - 1][0], ax.B); ctx.closePath(); ctx.fillStyle = D.rgba(D.nt(ctx, D.VI), 0.1); ctx.fill(); }); D.line(ctx, P0, D.VI, 3.4); }
      if (on && t >= T2){ var P3 = []; for (i = 0; i <= 252; i++){ var uj = i / 252 * U; if (uj <= u && uj >= 5.6) P3.push([ax.X(uj), ax.Y(adn(uj))]); } if (P3.length > 1) D.line(ctx, P3, D.VI, 3.4); }
      if (on && t >= 13.8 && t < T2 || !on && u >= U - 0.3) [[4.6, "4C", 0], [8.6, "2C", 1], [11.5, "1C", 2]].forEach(function(q){ var a = on ? D.u(t, 13.8 + q[2] * 0.45, 14.2 + q[2] * 0.45) : 1; if (a > 0){ ctx.save(); ctx.globalAlpha = a; D.T(ctx, q[1], ax.X(q[0]), ax.Y(adn(q[0])) - 12, {s: 15, w: 800, c: D.VI, halo: true}); ctx.restore(); } });
      var px = ax.X(u), py = ax.Y(adn(u)); D.line(ctx, [[px, ax.T - 8], [px, ax.B]], D.MUT, 1.4, [4, 3]); D.dot(ctx, px, py, D.VI, 7); if (!on && !st.play && !st.vu && px > ax.L + 14) D.appel(ctx, px, py, 9, D.ORANGE, T);
      V.end();
      ro.set(0, E[3]); ro.set(1, E[4]); ro.set(2, E[5]); ro.set(3, E[6]); if (on || st.play) av.set(Math.round(u / U * 100));
      var inv = ori.value === "b"; nt(u < 1.1 ? "Chaque chromosome n'a qu'une chromatide. Quatre chromosomes, donc deux paires d'homologues : 2n = 4." : u < 2.2 ? "La réplication copie chaque chromatide : l'ADN double, mais le nombre de chromosomes ne change pas." : u < 5.2 ? (x ? "Pendant l'appariement, deux chromatides non sœurs se croisent et échangent un morceau : c'est le brassage intrachromosomique." : "Sans crossing-over, chaque chromatide garde une seule couleur.") : u < 6 ? "Chaque paire s'oriente au hasard, indépendamment de l'autre : retourne la petite paire et compare les gamètes à la fin." : u < 7.13 ? "Ce sont les homologues qui se séparent, pas les chromatides : c'est ici que le nombre de chromosomes est divisé par deux." : u < 10.08 ? "Chaque cellule a n = 2 chromosomes. La division II ressemble à une mitose : les chromatides se séparent." : (inv ? "Avec cette orientation, la longue de la mère part avec la petite du père. " : "Avec cette orientation, les deux chromosomes de la mère partent ensemble. ") + (x ? "Avec le crossing-over, les 4 gamètes sont tous différents." : "Sans crossing-over, il n'y a que 2 types de gamètes, chacun en double."), u >= 10.08 ? "ok" : "");
    }
    drive(0); k.draw(function(){ st.wake = 6; render(); });
    k.loop(function(){ var dt = tick(); st.T += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else if (st.play){ st.u += dt * 0.8; st.wake = 6; if (st.u >= U){ st.u = U; st.play = false; } } if (demo.on || (st.wake -= dt) > 0) render(); }).play();
  }
});
})();
})();
/* </v8 b5-c07-meiose> */

/* ---------- brassage interchromosomique ---------- */
function binom(n, k){ var r = 1, i; for (i = 1; i <= k; i++) r = r * (n - k + i) / i; return r; }
/* <v8 b5-c07-brassage> */
(function(){
var D = SFA.LX8;
/* aides locales : hasard reproductible, adoucis, images clés */
D = Object.create(D); D.rng = function(s){ return function(){ s = (s * 48271) % 2147483647; return s / 2147483647; }; };
D.e = function(t, a, b){ return D.ease(D.u(t, a, b)); };
D.cles = function(t, K){ if (t <= K[0][0]) return K[0][1]; for (var i = 1; i < K.length; i++) if (t < K[i][0]) return D.lerp(K[i - 1][1], K[i][1], (t - K[i - 1][0]) / (K[i][0] - K[i - 1][0])); return K[K.length - 1][1]; };
/* cellules qui se divisent, chromosomes en volume, fuseau, spermatozoïde. Couleurs : MA et PA = les deux homologues, TR = chromosome apporté par l'autre gamète */
var G = (function(){
  var g = {}, TAU = 6.28319;
  g.MA = "#c4502f"; g.PA = "#2a66b8"; g.TR = "#2f8f63"; g.GR = "#8b97a8";
  g.ST = { cel: {f: ["#fbfdff", "#dde8f5", "#a9bfda"], e: "#7793b8", df: ["#456794", "#2a4467", "#152740"], de: "#8db0df"},
    off: {f: ["#fafbfc", "#e9edf2", "#ccd4de"], e: "#a5b0bf", df: ["#2c3b52", "#22304a", "#18243a"], de: "#53657f"} };
  /* contour de deux cercles A et B = [x, y, r] reliés par un sillon de rayon rho ; renvoie 0 (un cercle), 1 (reliés), 2 (séparés) */
  g.duo = function(ctx, A, B, rho){ var dx = B[0] - A[0], dy = B[1] - A[1], L = Math.hypot(dx, dy), ph = Math.atan2(dy, dx), big = A[2] >= B[2] ? A : B; ctx.beginPath();
    if (L <= Math.abs(A[2] - B[2]) + 0.05){ ctx.arc(big[0], big[1], big[2], 0, TAU); return 0; }
    var a = A[2] + rho, b = B[2] + rho, xh = (a * a - b * b + L * L) / (2 * L), h2 = a * a - xh * xh, h = h2 > 0 ? Math.sqrt(h2) : 0;
    if (h <= rho + 0.05 && xh > L){ ctx.arc(big[0], big[1], big[2], 0, TAU); return 0; }
    if (h <= rho + 0.05){ ctx.arc(A[0], A[1], A[2], 0, TAU); ctx.closePath(); ctx.moveTo(B[0] + B[2], B[1]); ctx.arc(B[0], B[1], B[2], 0, TAU); ctx.closePath(); return 2; }
    function P(x, y){ var c = Math.cos(ph), s = Math.sin(ph); return [A[0] + x * c - y * s, A[1] + x * s + y * c]; } var F1 = P(xh, -h), F2 = P(xh, h), t1 = Math.atan2(h, xh), t2 = Math.atan2(h, xh - L);
    ctx.arc(A[0], A[1], A[2], ph + t1, ph + TAU - t1); ctx.arc(F1[0], F1[1], rho, ph + Math.atan2(h, -xh), ph + Math.atan2(h, L - xh), true); ctx.arc(B[0], B[1], B[2], ph - t2, ph + t2); ctx.arc(F2[0], F2[1], rho, ph + Math.atan2(-h, L - xh), ph + Math.atan2(-h, -xh), true); ctx.closePath(); return 1; };
  var GN = []; (function(){ var r = D.rng(41), i; for (i = 0; i < 26; i++) GN.push([Math.sqrt(r()) * 0.9, r() * TAU, r(), r()]); })();
  /* cellule en volume, seule (A) ou en train de se diviser (A, B, rho) ; o = {al, T (temps, pour les granules), gr (nombre de granules), lw, plat} */
  g.cell = function(ctx, st, A, B, rho, o){ o = o || {}; var dk = D.dk(ctx), s = g.ST[st], f = dk ? s.df : s.f, R = B ? [A, B] : [A], L = B ? Math.hypot(B[0] - A[0], B[1] - A[1]) : 0; if (B && L <= Math.abs(A[2] - B[2]) + 0.05){ R = [A[2] >= B[2] ? A : B]; B = null; A = R[0]; }
    function tr(){ if (B) g.duo(ctx, A, B, rho); else { ctx.beginPath(); ctx.arc(A[0], A[1], A[2], 0, TAU); } }
    D.raw(ctx, function(){ ctx.save(); if (o.al != null) ctx.globalAlpha *= o.al; ctx.save(); if (!dk && !o.plat){ ctx.shadowColor = "rgba(40,60,95,.26)"; ctx.shadowBlur = 5 + A[2] * 0.14; ctx.shadowOffsetY = 2 + A[2] * 0.05; } tr(); ctx.fillStyle = f[1]; ctx.fill(); ctx.restore();
      ctx.save(); tr(); ctx.clip(); R.forEach(function(q, i){ ctx.save(); if (B){ var O = R[1 - i], a = q[2] + rho, b = O[2] + rho, x = D.clamp((a * a - b * b + L * L) / (2 * L), -a, a), ph = Math.atan2(O[1] - q[1], O[0] - q[0]); ctx.translate(q[0], q[1]); ctx.rotate(ph); ctx.beginPath(); ctx.rect(-4 * a, -4 * a, 4 * a + x + 0.4, 8 * a); ctx.clip(); ctx.rotate(-ph); ctx.translate(-q[0], -q[1]); }
          var r = q[2]; ctx.fillStyle = D.rad(ctx, q[0] - r * 0.3, q[1] - r * 0.36, r * 0.04, r * 0.95, [[0, D.rgba(f[0], 1)], [1, D.rgba(f[0], 0)]]); ctx.fillRect(q[0] - 1.6 * r, q[1] - 1.6 * r, 3.2 * r, 3.2 * r); ctx.fillStyle = D.rad(ctx, q[0], q[1], r * 0.62, r * 1.01, [[0, D.rgba(f[2], 0)], [0.6, D.rgba(f[2], 0.28)], [1, D.rgba(f[2], 0.95)]]); ctx.fillRect(q[0] - 1.6 * r, q[1] - 1.6 * r, 3.2 * r, 3.2 * r);
          var n = o.gr == null ? Math.round(D.clamp(r / 5, 0, 22)) : o.gr, T = o.T || 0; ctx.fillStyle = dk ? D.rgba(s.de, 0.3) : D.rgba(f[2], 0.55); for (var j = 0; j < n; j++){ var z = GN[j], an = z[1] + 0.25 * Math.sin(T * (0.3 + 0.4 * z[2]) + j), ra = (z[0] + 0.03 * Math.sin(T * 0.9 + j * 2)) * r; ctx.beginPath(); ctx.arc(q[0] + ra * Math.cos(an), q[1] + ra * Math.sin(an), Math.max(0.7, r * (0.012 + 0.014 * z[3])), 0, TAU); ctx.fill(); }
          ctx.restore(); }); ctx.restore();
      tr(); ctx.strokeStyle = dk ? s.de : s.e; ctx.lineWidth = o.lw || Math.max(1.4, Math.min(2.6, A[2] * 0.03)); ctx.stroke(); ctx.restore(); }); };
  /* noyau : enveloppe et volume */
  g.noyau = function(ctx, x, y, r, al, col){ if (!(al > 0.01)) return; var dk = D.dk(ctx); col = col || "#a893d4"; D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha *= al; ctx.fillStyle = D.rad(ctx, x - r * 0.3, y - r * 0.3, r * 0.05, r * 1.02, dk ? [[0, "#6f60a0"], [0.7, "#51447f"], [1, "#392f5e"]] : [[0, "#f4f0fb"], [0.7, "#dfd6f0"], [1, "#c2b4e0"]]); D.disc(ctx, x, y, r, ctx.fillStyle); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.strokeStyle = dk ? "#b5a3e6" : "#8d74c0"; ctx.lineWidth = Math.max(1, Math.min(2.2, r * 0.05)); ctx.stroke(); ctx.restore(); }); };
  /* ligne moyenne d'une chromatide, du bout p au bout q (2n + 1 points, centromère au milieu de la liste).
     o = {x, y (centromère), a (angle, 0 = bras q vers le bas), lp, lq, v (décalage latéral), b (courbure latérale des bras, rad), b0 (angle au centromère)} */
  var NB = 14; g.mid = function(o){ var a = o.a || 0, ux = -Math.sin(a), uy = Math.cos(a), vx = Math.cos(a), vy = Math.sin(a), b0 = o.b0 || 0, b1 = o.b || 0, v0 = o.v || 0, P = [], sd, i, L, u, v, q; function pt(u, v){ return [o.x + ux * u + vx * (v + v0), o.y + uy * u + vy * (v + v0)]; }
    for (sd = -1; sd <= 1; sd += 2){ L = sd < 0 ? o.lp : o.lq; u = 0; v = 0; q = []; for (i = 1; i <= NB; i++){ var th = b0 + b1 * (i - 0.5) / NB; u += L / NB * Math.cos(th); v += L / NB * Math.sin(th); q.push(pt(sd * u, v)); } if (sd < 0) P = q.reverse().concat([pt(0, 0)]); else P = P.concat(q); } return P; };
  /* chromatine décondensée : pelote de 2n + 1 points autour de (x, y) */
  g.pel = function(x, y, r, sd){ var P = [], n = 2 * NB, i, s, z = D.rng(sd * 977 + 13), a = z() * TAU, b = z() * TAU, c = z() * TAU, d = z() * TAU; for (i = 0; i <= n; i++){ s = i / n; P.push([x + r * (0.62 * Math.sin(TAU * 1.1 * s + a) + 0.42 * Math.sin(TAU * 2.7 * s + b)), y + r * (0.62 * Math.cos(TAU * 0.9 * s + c) + 0.42 * Math.sin(TAU * 3.1 * s + d))]); } return P; };
  g.mix = function(A, B, u){ return u <= 0 ? A : u >= 1 ? B : A.map(function(p, i){ return [D.lerp(p[0], B[i][0], u), D.lerp(p[1], B[i][1], u)]; }); };
  /* tige en volume le long de P ; cols = couleur ou [[fraction de départ, couleur], …] ; o = {ce (fraction du centromère), al, tex (bandes)} */
  g.tig = function(ctx, P, w, cols, o){ o = o || {}; if (!(w > 0.2)) return; var S = [0], i, n = P.length; for (i = 1; i < n; i++) S.push(S[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); var T = S[n - 1]; if (T < 0.3) return; if (typeof cols === "string") cols = [[0, cols]]; var dk = D.dk(ctx);
    function at(d){ for (var j = 1; j < n - 1; j++) if (S[j] >= d) break; var f = (d - S[j - 1]) / ((S[j] - S[j - 1]) || 1); return [D.lerp(P[j - 1][0], P[j][0], f), D.lerp(P[j - 1][1], P[j][1], f)]; }
    function sous(a, b){ var q = [at(a)]; for (var j = 1; j < n - 1; j++) if (S[j] > a + 0.01 && S[j] < b - 0.01) q.push(P[j]); q.push(at(b)); return q; }
    function st(q, c, l, dx, cap){ ctx.strokeStyle = c; ctx.lineWidth = l; ctx.lineCap = cap; ctx.beginPath(); q.forEach(function(p, j){ if (j) ctx.lineTo(p[0] + dx, p[1] + dx); else ctx.moveTo(p[0] + dx, p[1] + dx); }); ctx.stroke(); }
    function bras(f0, f1){ var L = []; cols.forEach(function(c, j){ var a = Math.max(f0, c[0]), b = Math.min(f1, j + 1 < cols.length ? cols[j + 1][0] : 1); if (b - a > 1e-4) L.push([sous(a * T, b * T), dk ? D.shade(c[1], 0.24) : c[1]]); }); if (!L.length) return; var one = L.length === 1, m = L.length - 1, A = L[0][0][0], Z = L[m][0], B = Z[Z.length - 1];
      [[-0.4, 1, 0], [0, 0.78, -0.035], [0.42, 0.27, -0.14]].forEach(function(z, pass){ if (pass === 2 && w < 3.2) return; L.forEach(function(q){ st(q[0], D.shade(q[1], z[0]), w * z[1], w * z[2], one ? "round" : "butt"); }); if (!one){ D.disc(ctx, A[0] + w * z[2], A[1] + w * z[2], w * z[1] / 2, D.shade(L[0][1], z[0])); D.disc(ctx, B[0] + w * z[2], B[1] + w * z[2], w * z[1] / 2, D.shade(L[m][1], z[0])); } if (pass === 1 && w >= 6 && o.tex !== 0){ ctx.save(); ctx.setLineDash([w * 0.2, w * 0.34]); L.forEach(function(q){ st(q[0], "rgba(10,18,35,.13)", w * 0.76, 0, "butt"); }); ctx.restore(); } }); }
    D.raw(ctx, function(){ ctx.save(); ctx.lineJoin = "round"; if (o.al != null) ctx.globalAlpha *= o.al; if (o.ce == null) bras(0, 1); else { var d = Math.min(0.12, w * 0.52 / T), c0 = null; cols.forEach(function(c){ if (c[0] <= o.ce + 1e-6) c0 = c[1]; }); if (dk) c0 = D.shade(c0, 0.24); var q = sous(Math.max(0, (o.ce - d * 1.2)) * T, Math.min(1, o.ce + d * 1.2) * T); st(q, D.shade(c0, -0.45), w * 0.62, 0, "butt"); st(q, D.shade(c0, -0.12), w * 0.36, 0, "butt"); if (o.ce - d > 0.01) bras(0, o.ce - d); if (o.ce + d < 0.99) bras(o.ce + d, 1); } ctx.restore(); }); };
  /* chromosome complet : une ou deux chromatides. o = mid + {w, c1, c2 (couleurs des chromatides −v et +v ; c2 absent : une seule), sep (écart entre centres des chromatides, 1 = accolées), br (ouverture des bras)} */
  g.chr = function(ctx, o){ var ce = o.lp / (o.lp + o.lq), q, k, w = o.w; function un(c, sg){ q = {}; for (k in o) q[k] = o[k]; if (sg){ q.v = (o.v || 0) + sg * w * 0.56 * (o.sep || 1); q.b = (o.b || 0) + sg * (o.br == null ? 0.22 : o.br); } g.tig(ctx, g.mid(q), w, c, {ce: ce, al: o.al, tex: o.tex}); } if (o.c2 == null) un(o.c1, 0); else { un(o.c1, -1); un(o.c2, 1); } };
  /* kinétochore */
  g.kin = function(ctx, x, y, r, al){ D.raw(ctx, function(){ ctx.save(); if (al != null) ctx.globalAlpha *= al; D.disc(ctx, x, y, r, "#6b4a10"); D.disc(ctx, x, y, r * 0.68, "#f0b84a"); ctx.restore(); }); };
  /* fuseau : pôles p et q, demi-hauteur h ; K = fibres [[pôle (0, 1), x, y], …] ; o = {al, cen (centrosomes), n} */
  g.fus = function(ctx, p, q, h, K, o){ o = o || {}; var al = o.al == null ? 1 : o.al; if (al <= 0.01) return; var dk = D.dk(ctx), c = dk ? "#7fc4b4" : "#4f8f82", i, n = o.n || 7, mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2, L = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, nx = -(q[1] - p[1]) / L, ny = (q[0] - p[0]) / L; D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha *= al; ctx.lineCap = "round"; ctx.strokeStyle = c;
      ctx.save(); ctx.globalAlpha *= 0.42; ctx.lineWidth = o.lw || 1.1; for (i = 0; i < n; i++){ var z = (i / (n - 1) * 2 - 1) * h * 2; ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.quadraticCurveTo(mx + nx * z, my + ny * z, q[0], q[1]); ctx.stroke(); }
      if (o.cen) [p, q].forEach(function(e, s){ var a0 = Math.atan2(my - e[1], mx - e[0]) + Math.PI; for (i = 0; i < 7; i++){ var a = a0 + (i - 3) * 0.36, l = h * 0.34 * (1 - 0.1 * Math.abs(i - 3)); ctx.beginPath(); ctx.moveTo(e[0], e[1]); ctx.lineTo(e[0] + l * Math.cos(a), e[1] + l * Math.sin(a)); ctx.stroke(); } }); ctx.restore();
      ctx.lineWidth = (o.lw || 1.1) * 1.5; ctx.globalAlpha *= 0.95; K.forEach(function(k){ var e = k[0] ? q : p; ctx.beginPath(); ctx.moveTo(e[0], e[1]); ctx.lineTo(k[1], k[2]); ctx.stroke(); });
      if (o.cen) [p, q].forEach(function(e){ D.disc(ctx, e[0], e[1], o.rc || 3.4, dk ? "#c9efe6" : "#2f6d61"); }); ctx.restore(); }); };
  return g;
})();
/* Brassage interchromosomique : les paires s'alignent d'une façon ou de l'autre, la cellule se divise deux fois, les types de gamètes se rangent un par un ; puis 23 paires */
(function(){
var REL = [1, 0.84, 0.68, 0.58, 0.5, 0.44], GP = "#2f8f63", GM = "#c98a1e";
var ex = function(n){ return String(n).split("").map(function(q){ return "⁰¹²³⁴⁵⁶⁷⁸⁹"[+q]; }).join(""); };
function gros(v){ if (v < 1e9) return D.fx(v, 0); var e = Math.floor(Math.log10(v)); return D.fx(v / Math.pow(10, e), 1) + "·10" + ex(e); }
SFA.sim({
  id: "b5-c07-brassage", ch: "c07", tag: "Probabilités",
  titre: "Brassage interchromosomique : 2ⁿ gamètes",
  resume: "À chaque méiose, les paires de chromosomes s'alignent au hasard : les types de gamètes se rangent un par un, 8 pour 3 paires, plus de 8 millions pour 23.",
  but: "Touche une paire de la cellule pour la retourner, puis lance une méiose et regarde quels gamètes sortent. Combien de méioses pour obtenir tous les types ? Change ensuite le nombre de paires, jusqu'à 23, comme dans l'espèce humaine.",
  aRetenir: "Chaque paire d'homologues s'oriente au hasard en métaphase I : 2 possibilités par paire, donc 2ⁿ gamètes différents pour n paires (sans compter le crossing-over). Pour l'espèce humaine, 2²³ = 8 388 608. Avec deux parents : 2²³ × 2²³ ≈ 7,0·10¹³ cellules-œufs possibles. Voilà pourquoi des frères et sœurs, sauf vrais jumeaux, sont tous différents.",
  piege: "2ⁿ compte des gamètes possibles, pas les gamètes d'une méiose : une méiose donne 4 cellules, donc 2 types seulement (sans crossing-over). Et le crossing-over ajoute encore de la diversité à ce brassage.",
  build: function(k, S){
    var H = 620, c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), GE = {}, TF = 26, i;
    var st = {T: 0, n: 3, o: [], oa: [], c: 0.2, run: false, vus: {}, tir: 0, wake: 6, al: 1, vu: false, ph: 0};
    for (i = 0; i < 23; i++){ st.o.push(0); st.oa.push(0); }
    var ns = k.slider("Nombre de paires de chromosomes", 1, 23, 1, 3, "", function(x){ stop(); st.n = x; vide(); });
    k.button("Lancer une méiose", function(){ stop(); if (st.run) range(); if (st.fait){ hasard(); } st.run = true; st.c = 0.08; st.fait = false; }, true);
    k.button("Tirer 1 000 gamètes", function(){ stop(); if (st.run) range(); st.run = false; st.c = 0.2; st.vus = {}; st.tir = 1000; for (var q = 0; q < 1000; q++){ var g = Math.floor(Math.random() * Math.pow(2, st.n)); st.vus[g] = (st.vus[g] || 0) + 1; } });
    k.button("Tout effacer", function(){ stop(); vide(); });
    var demo = D.demo(k, function(){ vide(); st.o = st.o.map(function(){ return 0; }); drive(0); });
    var ro = k.readouts(["Gamètes différents (2ⁿ)", "Cellules-œufs possibles (4ⁿ)", "Chance d'un gamète précis", "Gamètes d'une seule origine"]), nt = D.note(k);
    function vide(){ st.vus = {}; st.tir = 0; st.run = false; st.c = 0.2; st.fait = false; }
    function hasard(){ for (var q = 0; q < 23; q++) st.o[q] = Math.random() < 0.5 ? 0 : 1; }
    function stop(){ if (!demo.on) return; demo.stop(); st.al = 1; st.ph = 0; ns.set(st.n); vide(); }
    /* contenu du pôle gauche : bit i = 1 si le chromosome du père est à gauche */
    function code(){ var g = 0; for (var q = 0; q < st.n; q++) if (st.o[q]) g += Math.pow(2, q); return g; }
    function range(){ var g = code(), h = Math.pow(2, st.n) - 1 - g; st.vus[g] = (st.vus[g] || 0) + 2; st.vus[h] = (st.vus[h] || 0) + 2; st.tir += 4; st.fait = true; }
    /* ---- démo : tout se déduit du temps t ---- */
    var SEQ = [0, 1, 5, 4], TC = [0, 4, 6.5, 8.1, 9.7];
    function bits(g){ for (var q = 0; q < 23; q++) st.o[q] = q < 3 ? (g >> q) & 1 : [0, 1, 1, 0, 1, 0, 0, 1][(q * 5 + (q >> 2)) % 8]; }
    function drive(t){ var m = 0, q; for (q = 0; q < 4; q++) if (t >= TC[q]) m = q; st.vus = {}; st.tir = 0; st.ph = 0; st.al = Math.min(1 - D.u(t, TF - 0.25, TF), Math.max(0.02, D.u(t, 0, 0.25)));
      for (q = 0; q < 4; q++) if (t >= (q ? TC[q + 1] : 3.9)){ st.vus[SEQ[q]] = st.vus[7 - SEQ[q]] = 2; st.tir += 4; }
      st.n = t < 13.2 ? 3 : Math.min(23, 3 + Math.floor(20 * Math.pow(D.u(t, 13.4, 17.5), 0.8) + 1e-6));
      if (t < TC[4]){ bits(SEQ[m]); var f0 = m === 1 ? 4.95 : TC[m], f = m ? D.ease(D.u(t, f0, f0 + 0.35)) : 1; for (q = 0; q < 3; q++) st.oa[q] = D.lerp(m ? (SEQ[m - 1] >> q) & 1 : 0, st.o[q], f); st.c = m === 1 ? D.cles(t, [[4, 0.02], [4.4, 0.15], [5.45, 0.28], [5.8, 0.55], [6.1, 0.76], [6.5, 1]]) : m ? D.cles(t - TC[m], [[0, 0.02], [0.45, 0.28], [0.85, 0.55], [1.18, 0.76], [1.6, 1]]) : D.cles(t, [[0, 0], [0.5, 0.12], [1.3, 0.28], [2.2, 0.55], [2.4, 0.56], [3.1, 0.76], [3.3, 0.77], [3.9, 1]]); }
      else { bits(SEQ[3]); st.oa = st.o.slice(); st.c = t < 18.4 ? D.cles(t, [[9.7, 0.02], [10.1, 0.2]]) : D.cles(t, [[18.4, 0.28], [19.4, 0.55], [20.4, 0.76]]); st.ph = D.u(t, 20.8, 21.3); }
      if (ns.value !== st.n) ns.set(st.n); }
    function titre(t){ return D.titre(t, [[0, "Combien de gamètes différents ?", ["3 paires de chromosomes, qui s'alignent au hasard", "3 paires, alignées au hasard"]],
      [1.4, "Les paires se séparent", ["division I : un chromosome de chaque paire par cellule", "division I : un de chaque paire"]],
      [3, "1 méiose : 2 types de gamètes", ["division II : chaque type sort en deux exemplaires", "chacun en deux exemplaires"]],
      [4.9, "Autre alignement, autres gamètes", ["une paire se retourne, et tout change", "une paire se retourne, tout change"]],
      [9.7, [["3 paires : 2 × 2 × 2 = 8 types", D.GREEN]], ["2 orientations possibles pour chaque paire : 2^{3} = 8", "2 orientations par paire : 2^{3} = 8"]],
      [13.2, "Et avec 23 paires, comme toi ?", ["chaque paire de plus double le nombre de gamètes", "chaque paire de plus double le total"]],
      [17.5, [["2^{23} = 8 388 608 gamètes", D.GREEN]], ["différents, pour une seule personne, sans crossing-over", "pour une seule personne"]],
      [21.3, [["2 parents : ≈ 70 000 milliards", D.VI]], ["2^{23} × 2^{23} ≈ 7,0·10^{13} cellules-œufs possibles", "≈ 7,0·10^{13} cellules-œufs possibles"]]]); }
    /* ---- gestes ---- */
    c.pointer(function(type, q){ var p = V.pt(q), z = -1; if (type !== "move") st.wake = 6; if (st.c < 0.3) (GE.pr || []).forEach(function(b, j){ if (D.inBox(b, p, st.n > 6 ? 0 : 5)) z = j; });
      if (type === "move"){ c.cv.style.cursor = z >= 0 ? "pointer" : "default"; return; }
      if (type === "down" && z >= 0){ stop(); st.run = false; st.c = 0.2; st.o[z] = 1 - st.o[z]; st.vu = true; st.fait = false; } k.redraw(); });
    /* ---- mise en place : sur la plaque, puis dans un gamète ---- */
    function plaque(n, R){ var L = [], q, y, l, sm = 0, w, f, gp; if (n <= 6){ gp = n > 4 ? 7 : 12; for (q = 0; q < n; q++) sm += REL[q]; f = Math.min(88, (2 * R * 0.84 - gp * (n - 1)) / sm); w = D.clamp(f * sm / n * (n > 4 ? 0.25 : 0.2), 5.4, 13.5); y = -(f * sm + gp * (n - 1)) / 2; for (q = 0; q < n; q++){ l = f * REL[q]; L.push({x: 1.62 * w, y: y + l / 2, l: l, w: w, sep: 0.58 * w, hz: 0}); y += l + gp; } return L; }
      var p = 2 * R * 0.9 / n; p = Math.min(p, 24); w = Math.min(6, p * 0.37); for (q = 0; q < n; q++){ var d = q % 2 ? -(q + 1) / 2 : q / 2; l = D.lerp(54, 24, q / 22) * R / 120; L.push({x: 3.5 + l / 2, y: (d + (n % 2 ? 0 : 0.5)) * p, l: l, w: w, sep: 0.56 * w, hz: 1}); } return L; }
    function lay(q, n, r){ var p, y, l; if (n <= 6){ p = Math.min(r * 0.5, 1.5 * r / n); y = (q - (n - 1) / 2) * p; return [0, y, Math.min(r * 1.3 * REL[q], 1.62 * Math.sqrt(r * r - y * y)), Math.min(r * 0.17, p * 0.62)]; }
      var nr = Math.ceil(n / 3), rw = Math.floor(q / 3), m = rw < nr - 1 ? 3 : n - 3 * (nr - 1); p = Math.min(1.24 * r / (nr - 1), 0.34 * r); return [(q % 3 - (m - 1) / 2) * 0.5 * r, (rw - (nr - 1) / 2) * p, 0.42 * r * (1 - 0.35 * q / n), Math.min(0.1 * r, p * 0.55)]; }
    function chroma(ctx, z, col, ce, al){ var l = z[5], w = z[6], a = z[4]; if (w >= 5.2){ var lp = l * ce, dc = lp - l / 2; G.tig(ctx, G.mid({x: z[0] - Math.sin(a) * dc, y: z[1] + Math.cos(a) * dc, lp: lp, lq: l - lp, v: z[2], b: z[3], a: a}), w, col, {ce: ce, al: al, tex: w > 7 ? 1 : 0}); return; }
      var ux = -Math.sin(a), uy = Math.cos(a), vx = Math.cos(a) * z[2], vy = Math.sin(a) * z[2], A = [z[0] - ux * l / 2 + vx, z[1] - uy * l / 2 + vy], B = [z[0] + ux * l / 2 + vx, z[1] + uy * l / 2 + vy], k0 = D.dk(ctx) ? D.shade(col, 0.24) : col; D.raw(ctx, function(){ ctx.save(); if (al != null) ctx.globalAlpha *= al; D.line(ctx, [A, B], D.shade(k0, -0.35), w); D.line(ctx, [A, B], k0, w * 0.68); ctx.restore(); }); }
    /* gamète complet : cellule et ses n chromosomes à une chromatide ; bit i de g = 1 : chromosome d'origine paternelle */
    function gamete(ctx, x, y, r, g, n, al, pal){ if (al <= 0.01) return; pal = pal || [G.MA, G.PA]; ctx.save(); ctx.globalAlpha *= al; G.cell(ctx, "cel", [x, y, r], null, 0, {gr: 0, lw: r < 40 ? 1.5 : 2, plat: r < 40 ? 1 : 0}); for (var q = 0; q < n; q++){ var L = lay(q, n, r); chroma(ctx, [x + L[0], y + L[1], 0, 0, Math.PI / 2, L[2], L[3]], pal[Math.floor(g / Math.pow(2, q)) % 2], 0.42); } ctx.restore(); }
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, n = st.n, N = Math.pow(2, n), T = st.T, cc = st.c, q, s, h, types = Object.keys(st.vus).length, petit = n <= 4;
      if (!on) for (q = 0; q < 23; q++){ var d0 = st.o[q] - st.oa[q]; st.oa[q] = Math.abs(d0) < 0.01 ? st.o[q] : st.oa[q] + d0 * 0.24; if (d0) st.wake = Math.max(st.wake, 0.3); }
      if (on){ var hh = titre(t); D.head(ctx, W, hh[1], hh[2]); }
      else D.head(ctx, W, [[n + (n > 1 ? " paires" : " paire") + " : ", D.INK], ["2^{" + n + "} = " + D.fx(N, 0) + (mob && n > 13 ? "" : " types"), D.GREEN]], st.tir >= 1000 ? (petit ? ["1 000 gamètes tirés : environ " + D.nz(1000 / N, 1) + " de chaque type", "environ " + D.nz(1000 / N, 1) + " de chaque type"] : ["1 000 gamètes tirés : " + D.fx(types, 0) + " types différents"]) : types ? [types + " types obtenus sur " + D.fx(N, 0) + " : lance une autre méiose", types + " types obtenus sur " + D.fx(N, 0)] : ["touche une paire pour la retourner, puis lance une méiose", "touche une paire pour la retourner"]);
      /* ======== la cellule en méiose ======== */
      var yS = 90, hS = 300, cx = W / 2, cy = yS + 28 + (hS - 54) / 2, m2 = (hS - 58) / 2, R0 = Math.min(m2, 120), r1 = Math.min((W - 46) / 4, 104), x1 = r1 + 4, r2 = Math.min(r1, m2 / 2 - 3), x2 = D.lerp(r2, r1, 0.4) + 5, y2 = r2 + 3; D.card(ctx, 10, yS, W - 20, hS);
      var e1 = D.ease(D.u(cc, 0.3, 0.5)), u1 = D.ease(D.u(cc, 0.38, 0.55)), e2 = D.ease(D.u(cc, 0.57, 0.72)), u2 = D.ease(D.u(cc, 0.6, 0.76)), fl = D.ease(D.u(cc, 0.78, 1)), app = D.u(cc, 0, 0.1), dv = cc >= 0.76, par = st.ph;
      var etp = cc < 0.3 ? "métaphase I" : cc < 0.56 ? "division I" : cc < 0.77 ? "division II" : "4 gamètes"; if (par < 0.5) D.T(ctx, etp, 24, yS + 17, {s: 14, w: 800, a: "left"}); D.T(ctx, par >= 0.5 ? "cellule-œuf : 2n = 46" : cc < 0.5 ? "2n = " + 2 * n + " chromosomes" : "n = " + n + (n > 1 ? " chromosomes" : " chromosome"), W - 24, yS + 17, {s: 14, w: 800, a: "right", c: cc < 0.5 || par >= 0.5 ? D.INK : D.VI});
      var g = code(), L0 = plaque(n, R0), zf = r1 / R0; GE.pr = [];
      /* rangement des types : une colonne par méiose, les deux gamètes complémentaires l'un sous l'autre */
      var yB = 398, hB = 212, nc = N / 2, pw = Math.min((W - 44) / nc, 112), rs = Math.min(33, pw / 2 - 2.2), pr = 86; function place(z){ var hi = z >= nc, co = hi ? N - 1 - z : z; return [W / 2 + (co - (nc - 1) / 2) * pw, yB + 34 + rs + (hi ? pr : 0) + (33 - rs) * 0.7, rs]; }
      D.card(ctx, 10, yB, W - 20, hB);
      if (petit){
        if (on && !types) D.T(ctx, "?", W / 2, yB + hB / 2 + 10, {s: 46, w: 800, c: D.rgba(D.MUT, 0.35)});
        for (q = 0; q < N; q++){ var P = place(q), v = st.vus[q]; if (v){ gamete(ctx, P[0], P[1], P[2], q, n, st.al); if (st.tir >= 1000) D.T(ctx, String(v), P[0], P[1] + P[2] + 10, {s: 13.5, w: 800, c: D.OTX}); } else if (!on) D.raw(ctx, function(){ ctx.save(); ctx.strokeStyle = dk ? "rgba(150,180,230,.4)" : "rgba(95,107,122,.4)"; ctx.setLineDash([4, 4]); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(P[0], P[1], P[2], 0, 6.2832); ctx.stroke(); ctx.restore(); }); } }
      else double(ctx, W, mob, yB, hB, n, N, types, on, dk);
      ctx.save(); ctx.globalAlpha = st.al * (1 - par);
      if (!dv){ ctx.save(); ctx.globalAlpha *= app; ctx.translate(cx, cy);
        if (cc < 0.56) G.cell(ctx, "cel", [-x1 * u1, 0, D.lerp(R0, r1, u1)], [x1 * u1, 0, D.lerp(R0, r1, u1)], D.lerp(4 * R0, 0.1, Math.pow(u1, 0.45)), {T: T}); else [-1, 1].forEach(function(z){ var X = z * D.lerp(x1, x2, u2), rr = D.lerp(r1, r2, u2); G.cell(ctx, "cel", [X, -y2 * u2, rr], [X, y2 * u2, rr], D.lerp(4 * r1, 0.1, Math.pow(u2, 0.45)), {T: T + z}); });
        var pl = 1 - D.u(cc, 0.3, 0.38); if (pl > 0) D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha *= pl; D.line(ctx, [[0, -R0 + 5], [0, R0 - 5]], dk ? "rgba(170,190,225,.55)" : "rgba(95,107,122,.5)", 1.4, [5, 5]); ctx.restore(); });
        G.fus(ctx, [-(R0 - 18 + (x1 + r1 - R0) * u1), 0], [R0 - 18 + (x1 + r1 - R0) * u1, 0], R0 * 0.62, n > 6 ? [] : L0.reduce(function(A, z, q){ [0, 1].forEach(function(h){ var gg = (h ? 1 : -1) * (1 - 2 * st.oa[q]); A.push([gg > 0 ? 1 : 0, D.lerp(gg * (z.x + z.w * 0.8), gg * x1, e1), D.lerp(z.y - z.l * 0.08, z.y * zf, e1)]); }); return A; }, []), {al: 0.9 * (1 - D.u(cc, 0.42, 0.52)), cen: 1, rc: 3.8, lw: 1.3});
        for (q = 0; q < n; q++) for (h = 0; h < 2; h++) for (s = 0; s < 2; s++){ var z = L0[q], gg = (h ? 1 : -1) * (1 - 2 * st.oa[q]), gf = st.o[q] ? (h ? -1 : 1) : (h ? 1 : -1), sg = s ? 1 : -1, Y = lay(q, n, r2), a0 = z.hz ? gg > 0 ? Math.PI / 2 : -Math.PI / 2 : 0, af = z.hz ? a0 : Math.PI / 2;
          var A = [gg * z.x, z.y, sg * z.sep, z.hz ? 0 : sg * 0.14, a0, z.l, z.w], B = [gf * x1, z.y * zf * 0.94, sg * z.sep, z.hz ? 0 : sg * 0.1 - gf * 0.5, a0, z.l * zf * 0.96, z.w * D.lerp(1, zf, 0.6)], C = [gf * x2 + Y[0], sg * y2 + Y[1], 0, 0, af, Y[2], Y[3]], E = A.map(function(a, i){ return D.lerp(D.lerp(a, B[i], e1), C[i], e2); }); chroma(ctx, E, h ? G.PA : G.MA, z.hz ? 0.3 : 0.42); }
        /* zones à toucher, anneau */
        if (cc < 0.3) L0.forEach(function(z){ var bx = z.hz ? z.x + z.l / 2 + 3 : z.w * 3.2, by = z.hz ? Math.abs((L0[1] || z).y - L0[0].y) / 2 : z.l / 2; GE.pr.push([cx - bx, cy + z.y - by, cx + bx, cy + z.y + by]); });
        ctx.restore();
        if (!on && !st.run && !st.vu && cc < 0.3) D.appel(ctx, cx, cy + L0[0].y, petit ? 34 : 20, D.ORANGE, T);
        if (on && t > 9.9 && t < 13.2 && n === 3) L0.forEach(function(z, q){ var a = D.u(t, 10 + q * 0.35, 10.3 + q * 0.35); if (a > 0){ ctx.save(); ctx.globalAlpha = a; D.tag(ctx, "× 2", cx + z.w * 3.2 + 30, cy + z.y, {s: 16, c: D.GREEN}); ctx.restore(); } }); }
      else { var ga = g, gb = N - 1 - g; [[-1, ga], [1, gb]].forEach(function(z){ [-1, 1].forEach(function(sg){ var P = petit ? place(z[1]) : [z[0] * x2 + cx, cy + sg * y2, r2], f = petit ? fl : 0; gamete(ctx, D.lerp(cx + z[0] * x2, P[0], f), D.lerp(cy + sg * y2, P[1], f), D.lerp(r2, P[2], f), z[1], n, petit ? 1 - 0.8 * Math.sin(Math.PI * f) : 1 - D.u(cc, 0.92, 1)); }); }); }
      ctx.restore();
      if (petit && par === 0) D.fit(ctx, on && t < 9.7 ? ["types de gamètes obtenus : " + types] : st.tir >= 1000 ? ["nombre de gamètes de chaque type, sur 1 000", "gamètes de chaque type, sur 1 000"] : ["types de gamètes obtenus : " + types + " sur " + N], 24, yB + 17, W - 48, {s: 13.5, w: 800, a: "left", halo: true});
      /* deux parents : un gamète de chacun, la cellule-œuf */
      if (par > 0){ var rp = Math.min(82, (W - 64) / 4 + 4), ap = D.ease(par), xp = D.lerp(rp + 60, rp + 8, ap); gamete(ctx, cx - xp, cy, rp, 2796202, 23, par * st.al, [G.MA, G.PA]); gamete(ctx, cx + xp, cy, rp, 1398101, 23, par * st.al, [GM, GP]); ctx.save(); ctx.globalAlpha = par * st.al; D.T(ctx, "gamète de la mère", cx - rp - 8, cy + rp + 18, {s: 13.5, w: 800}); D.T(ctx, "gamète du père", cx + rp + 8, cy + rp + 18, {s: 13.5, w: 800}); D.tag(ctx, "×", cx, cy, {s: 20, c: D.VI}); ctx.restore(); }
      else { var yl = yS + hS - 13, t1 = "chromosomes de la mère", t2 = "du père", lw = D.tw(ctx, t1, 13, 700) + D.tw(ctx, t2, 13, 700) + 62, xl = W / 2 - lw / 2; [[G.MA, t1], [G.PA, t2]].forEach(function(q){ D.raw(ctx, function(){ D.rr(ctx, xl, yl - 4, 16, 8, 4); ctx.fillStyle = dk ? D.shade(q[0], 0.24) : q[0]; ctx.fill(); }); xl += 21; xl += D.T(ctx, q[1], xl, yl, {s: 13, a: "left", halo: dv}) + 20; }); }
      V.end();
      /* ---- cases et note ---- */
      var su = !on || t >= 9.7 && t < 13.2 || t >= 17.5, sz = !on || t >= 21.3; ro.set(0, su ? D.fx(N, 0) : "?"); ro.set(1, sz ? gros(Math.pow(4, n)) : "?"); ro.set(2, su ? "1 sur " + D.fx(N, 0) : "?"); ro.set(3, su ? n === 1 ? "tous" : "2 sur " + D.fx(N, 0) : "?");
      if (on) nt(t < 9.7 ? "Dans chaque cellule, un chromosome de chaque paire, rouge ou bleu au hasard. Une méiose donne deux types de gamètes, complémentaires." : t < 13.2 ? "Première paire : 2 choix. Deuxième : encore 2. Troisième : encore 2. En tout, 2 × 2 × 2 = 8 types de gamètes." : t < 17.5 ? "Une paire de plus, et chaque gamète d'avant existe en deux versions : le nombre double." : t < 21.3 ? "Deux gamètes pris au hasard chez la même personne sont donc presque toujours différents." : "En rouge et bleu, les chromosomes que la mère a reçus de ses parents ; en orange et vert, ceux que le père a reçus des siens. Le crossing-over ajoute encore de la diversité.");
      else nt(st.tir >= 1000 ? (petit ? "Tous les types ont la même probabilité, 1 sur " + N + " : sur 1 000 gamètes, on en attend environ " + D.nz(1000 / N, 1) + " de chaque. Les écarts viennent du hasard." : types === 1000 ? "1 000 gamètes, et pas deux identiques. Une chance sur " + D.fx(N, 0) + " d'obtenir un type précis." : "1 000 gamètes tirés : " + D.fx(types, 0) + " types différents, sur " + D.fx(N, 0) + " possibles.") : n === 1 ? "Une seule paire : 2 types de gamètes, l'un avec le chromosome de la mère, l'autre avec celui du père." : "Avec " + n + " paires : 2" + ex(n) + " = " + D.fx(N, 0) + " types de gamètes, tous aussi probables. Une méiose en donne 2 à la fois, complémentaires.", st.tir >= 1000 ? "ok" : "");
    }
    /* à partir de 5 paires : le doublement, barre après barre */
    function double(ctx, W, mob, y0, h0, n, N, types, on, dk){ var L = 30, R = W - 30, B = y0 + h0 - 44, Tt = y0 + 62, bw = (R - L) / n, i, nv = D.nt(ctx, D.GREEN); D.fit(ctx, ["une paire de plus : deux fois plus de gamètes différents", "une paire de plus : deux fois plus"], 24, y0 + 17, W - 48, {s: 13.5, w: 800, a: "left"});
      D.raw(ctx, function(){ for (i = 1; i <= n; i++){ var hh = (B - Tt) * Math.pow(2, i - n), x = L + (i - 1) * bw; ctx.fillStyle = i === n ? D.lin(ctx, 0, B - hh, 0, B, [[0, D.shade(nv, 0.25)], [1, nv]]) : D.rgba(nv, 0.45); D.rr(ctx, x + bw * 0.12, B - Math.max(1.2, hh), bw * 0.76, Math.max(1.2, hh), Math.min(4, hh / 2)); ctx.fill(); } D.line(ctx, [[L - 4, B], [R + 4, B]], dk ? "#8a97aa" : "#5f6b7a", 1.4); });
      D.T(ctx, D.fx(N, 0), R, Tt - 17, {s: mob ? 22 : 26, w: 800, c: D.GREEN, a: "right"}); D.T(ctx, "2^{" + n + "} =", R - D.tw(ctx, D.fx(N, 0), mob ? 22 : 26, 800) - 10, Tt - 17, {s: mob ? 18 : 21, w: 800, a: "right"});
      for (i = 1; i <= n; i++) if (i === n || i === 1 || i % 5 === 0 && n - i > 1) D.T(ctx, i, L + (i - 0.5) * bw, B + 13, {s: 12.6, w: i === n ? 800 : 700, c: i === n ? D.INK : D.MUT});
      D.fit(ctx, [st.tir >= 1000 ? "1 000 gamètes tirés : " + D.fx(types, 0) + " types différents" : "nombre de paires de chromosomes"], (L + R) / 2, y0 + h0 - 15, W - 48, {s: 13.5, w: st.tir >= 1000 ? 800 : 700, c: st.tir >= 1000 ? D.OTX : D.MUT}); }
    drive(0); k.draw(function(){ st.wake = 6; render(); });
    k.loop(function(){ var dt = tick(); st.T += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else if (st.run){ st.wake = 6; st.c += dt * 0.26; if (st.c >= 1){ range(); st.run = false; hasard(); st.oa = st.o.slice(); st.fait = false; st.c = 0.001; st.ret = true; } } else if (st.c < 0.2){ st.wake = 6; st.c = Math.min(0.2, st.c + dt * 0.3); }
      if (demo.on || (st.wake -= dt) > 0) render(); }).play();
  }
});
})();
})();
/* </v8 b5-c07-brassage> */

/* ---------- crossing-over ---------- */
SFA.sim({
  id: "b5-c07-crossing", ch: "c07", tag: "Original",
  titre: "Crossing-over : place l'échange et mesure la recombinaison",
  resume: "Point d'échange et distance entre deux gènes → gamètes parentaux et recombinés.",
  but: "Fais glisser le point de crossing-over sur la paire de chromosomes. Regarde si les gènes A et B sont séparés (gamètes recombinés Ab et aB). Puis fais varier la distance entre les deux gènes et simule 1 000 gamètes : la fréquence des recombinants augmente avec la distance.",
  aRetenir: "Le crossing-over est un échange de segments entre deux chromatides non sœurs d'homologues, en prophase I. Il crée de nouvelles combinaisons d'allèles (brassage intrachromosomique). Plus deux gènes sont éloignés, plus un échange a de chances de les séparer : la fréquence de recombinaison approche 50 % pour des gènes très éloignés.",
  piege: "Un crossing-over qui ne tombe pas entre les deux gènes ne change pas leur combinaison. Et à l'échelle d'une méiose, seules 2 des 4 chromatides sont recombinées par un crossing-over. Modèle simplifié : un seul échange, fréquence de recombinaison r = ½·(1 − e^(−2d/100)).",
  build: function(k, S){
    var c1 = k.canvas(205), c2 = k.canvas(210), pal = S.draw.palette;
    var dist = k.slider("Distance entre A et B", 1, 80, 1, 25, "cM");
    var xco = 50;
    var ro = k.readouts(["Échange entre A et B ?", "Fréquence théorique r", "Gamètes recombinés observés", "Tirage"]);
    var nt = k.note("Glisse sur le chromosome pour placer le crossing-over.", "");
    var cnt = null;
    var pa = 10;
    function ax1(){ return {x0: 20, x1: c1.W - 20}; }
    c1.pointer(function(t, p){
      if (t === "down" || t === "drag"){ var a = ax1(); xco = Math.max(0, Math.min(100, (p.x - a.x0) / (a.x1 - a.x0) * 100)); k.redraw(); }
    });
    k.button("Simuler 1 000 gamètes", function(){
      var r = 0.5 * (1 - Math.exp(-2 * dist.value / 100)), cc = [0, 0, 0, 0], i;
      for (i = 0; i < 1000; i++){ var u = Math.random(); if (u < r / 2) cc[2]++; else if (u < r) cc[3]++; else if (u < r + (1 - r) / 2) cc[0]++; else cc[1]++; }
      cnt = cc;
    }, true);
    var lastD = null;
    k.draw(function(){
      if (lastD !== dist.value){ cnt = null; lastD = dist.value; }
      c1.clear();
      var a = ax1(), W = a.x1 - a.x0, ctx = c1.ctx, pb = pa + dist.value, between = xco > pa && xco < pb;
      function X(cm){ return a.x0 + W * cm / 100; }
      function bar(y, segs){ segs.forEach(function(s){ ctx.fillStyle = s[2]; ctx.fillRect(X(s[0]), y - 7, X(s[1]) - X(s[0]), 14); }); ctx.strokeStyle = "rgba(15,27,45,.6)"; ctx.lineWidth = 1; ctx.strokeRect(X(0), y - 7, W, 14); }
      /* chromatides : A B maternelle (rouge) / a b paternelle (bleu) ; la chromatide interne de chaque homologue participe à l'échange */
      S.draw.text(c1, "Prophase I : 2 chromatides non sœurs (rouge : maternelle, bleu : paternelle)", a.x0, 16, {align: "left", size: 12, color: pal.grey});
      bar(50, [[0, 100, RED]]); bar(80, [[0, 100, BLU]]);
      [[50, "A", "B", RED], [80, "a", "b", BLU]].forEach(function(r){
        S.draw.text(c1, r[1], X(pa), r[0] - 14, {size: 13, color: r[3]}); S.draw.text(c1, r[2], X(pb), r[0] - 14, {size: 13, color: r[3]});
        S.draw.dot(c1, X(pa), r[0], 3, "#f4c542"); S.draw.dot(c1, X(pb), r[0], 3, "#f4c542");
      });
      S.draw.line(c1, X(xco), 34, X(xco), 98, pal.amber, 2.4, [5, 3]); S.draw.text(c1, "✕", X(xco), 66, {size: 16, color: pal.amber});
      S.draw.text(c1, "Après échange (x = " + S.fmt(xco, 0) + " cM) : chromatides recombinées", a.x0, 118, {align: "left", size: 12, color: pal.grey});
      bar(138, [[0, xco, RED], [xco, 100, BLU]]); bar(168, [[0, xco, BLU], [xco, 100, RED]]);
      var l1 = (pa < xco ? "A" : "a") + (pb < xco ? "B" : "b"), l2 = (pa < xco ? "a" : "A") + (pb < xco ? "b" : "B");
      S.draw.text(c1, l1, a.x1 - 2, 138, {align: "right", size: 13, bg: "#fff"}); S.draw.text(c1, l2, a.x1 - 2, 168, {align: "right", size: 13, bg: "#fff"});
      /* gamètes */
      var r = 0.5 * (1 - Math.exp(-2 * dist.value / 100));
      c2.clear();
      var ax = S.draw.axes(c2, {x0: -0.5, x1: 3.5, y0: 0, y1: 0.6, xl: "", yl: "fréquence", stepX: 1, stepY: 0.1, b: 48});
      ["AB", "ab", "Ab", "aB"].forEach(function(nm, i){
        var th = i < 2 ? (1 - r) / 2 : r / 2, bw = (ax.X(1) - ax.X(0)) * 0.55;
        if (cnt){ var v = cnt[i] / 1000; c2.ctx.fillStyle = i < 2 ? "rgba(46,107,85,.6)" : "rgba(180,35,24,.6)"; c2.ctx.fillRect(ax.X(i) - bw / 2, ax.Y(v), bw, ax.Y(0) - ax.Y(v)); }
        S.draw.dot(c2, ax.X(i), ax.Y(th), 5, pal.ink); S.draw.text(c2, nm, ax.X(i), ax.B + 32, {size: 13});
      });
      B5.leg(c2, [["parentaux", pal.green], ["recombinés", pal.red]], ax.L + 8, ax.T + 34); S.draw.text(c2, "points noirs : théorie", ax.R - 4, ax.T + 14, {align: "right", size: 12, color: pal.grey});
      ro.set(0, between ? "oui" : "non"); ro.set(1, S.fmt(r * 100, 1) + " %"); ro.set(2, cnt ? S.fmt((cnt[2] + cnt[3]) / 10, 1) + " %" : "—"); ro.set(3, cnt ? "AB " + cnt[0] + " · ab " + cnt[1] + " · Ab " + cnt[2] + " · aB " + cnt[3] : "—");
      nt.set(between ? "Le crossing-over est entre A et B : 2 des 4 chromatides sont recombinées (" + l1 + " et " + l2 + "), les 2 autres restent AB et ab." : "Le crossing-over est hors de la zone A–B : les gènes A et B ne sont pas séparés, aucun gamète recombiné pour ces deux gènes.", between ? "ok" : "warn");
    });
  }
});

/* ---------- non-disjonction ---------- */
var AGE = [[20, 1667], [25, 1250], [30, 952], [35, 378], [40, 106], [45, 30]];
/* interpolation cubique monotone (Fritsch–Carlson) du logarithme du risque : courbe lisse qui passe par les données */
/* courbe lisse et croissante ajustée sur ces valeurs (moindres carrés sur le logarithme) : risque = 0,0006 + exp(−15,9 + 0,278 × âge) */
function riskAge(a){ a = Math.max(20, Math.min(45, a)); return 1 / (0.0006 + Math.exp(-15.9 + 0.278 * a)); }
/* gamètes obtenus : liste des chromosomes 21 (couleur) dans chacune des 4 cellules, de gauche à droite */
function ndGametes(e){ return e === "0" ? [[RED], [RED], [BLU], [BLU]] : e === "1" ? [[RED, BLU], [RED, BLU], [], []] : [[RED, RED], [], [BLU], [BLU]]; }
/* gamètes fécondés dans le film : celui à deux chromosomes 21 et celui sans (ou un gamète normal sans erreur) */
function ndTargets(e){ return e === "0" ? [0] : e === "1" ? [0, 2] : [0, 1]; }
SFA.sim({
  id: "b5-c07-nondisjonction", ch: "c07", tag: "Santé",
  titre: "Non-disjonction et trisomie 21",
  resume: "Erreur en méiose I ou II → gamètes à 0, 1 ou 2 chromosomes 21, puis fécondation : 47 ou 45 chromosomes ; risque selon l'âge de la mère.",
  but: "Regarde la méiose d'une cellule de la mère : sa paire de chromosomes 21 (rouge et bleu) doit se séparer comme l'autre paire (verte). Choisis le moment de l'erreur (méiose I ou II) et compte les chromosomes 21 des quatre cellules obtenues, puis regarde la fécondation par des spermatozoïdes normaux (chromosome 21 orange) : 47 ou 45 chromosomes. Glisse enfin l'âge de la mère sur la courbe du risque.",
  aRetenir: "Une non-disjonction est un défaut de séparation à la méiose : un gamète reçoit deux chromosomes 21, un autre aucun. Après fécondation par un gamète normal, la cellule-œuf a 3 chromosomes 21 (trisomie 21, 47 chromosomes) ou 1 seul (monosomie, non viable pour un autosome). En méiose I, ce sont les deux homologues qui ne se séparent pas (deux chromosomes 21 différents) ; en méiose II, ce sont les deux chromatides sœurs d'un même chromosome (deux copies identiques aux crossing-over près).",
  piege: "La trisomie 21 n'est pas due à une « maladie héritée » dans la grande majorité des cas : c'est un accident de la méiose. Le risque augmente avec l'âge de la mère, mais une part importante des enfants porteurs naissent de mères de moins de 35 ans, car elles sont plus nombreuses. Chez la femme, la méiose II ne s'achève qu'à la fécondation. Chez la femme, une seule des quatre cellules devient l'ovule (les autres sont des globules polaires) : on les montre toutes pour suivre les chromosomes. Seules deux paires de chromosomes sont dessinées. Courbe lisse ajustée sur des valeurs d'ordre de grandeur (données d'études de naissances).",
  build: function(k, S){
    var c = k.canvas(590), pal = S.draw.palette, D = S.draw;
    var err = k.seg("Erreur", [["0", "Aucune"], ["1", "Méiose I"], ["2", "Méiose II"]], "1", function(){ tf = 0; });
    var age = k.slider("Âge de la mère", 20, 45, 1, 35, "ans");
    var ro = k.readouts(["Chromosomes 21 dans les 4 gamètes", "Gamètes anormaux", "Cellules-œufs possibles", "Risque à la naissance (âge)"]);
    var nt = k.note("", "");
    var T = 14, tf = 0, G = {}, drag = null;
    var GRN = "#2e7a5c", SPZ = "#d9850b";
    var lp = k.loop(function(dt){ if (!drag) tf = (tf + dt) % T; k.redraw(); }); lp.play();
    c.cv.style.touchAction = "none";
    c.pointer(function(t, p){
      if (t === "down"){ if (p.y > G.by0 - 14 && p.y < G.by0 + 14) drag = "film"; else if (p.y > G.ry0) drag = "age"; }
      if ((t === "down" || t === "drag") && drag === "film") tf = Math.max(0, Math.min(T - 0.01, (p.x - G.bx0) / (G.bx1 - G.bx0) * T));
      if ((t === "down" || t === "drag") && drag === "age" && G.ax){ age.set(Math.max(20, Math.min(45, Math.round(G.ax.ix(p.x))))); k.redraw(); }
      if (t === "up") drag = null;
    });
    function sm(u){ u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); }
    function lerp(a, b, u){ return a + (b - a) * u; }
    function shade(hex, f){ var n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255; return "rgb(" + Math.round(r * f) + "," + Math.round(g * f) + "," + Math.round(b * f) + ")"; }
    /* chromatide : bâtonnet étranglé au centromère (cf = position du centromère depuis le haut) */
    function chromatid(ctx, x, y, h, w, col, lean, cf){
      ctx.save(); ctx.translate(x, y); ctx.rotate(lean || 0);
      var top = -h * cf, bot = h * (1 - cf), r = w / 2, wa = w * 0.3;
      ctx.beginPath();
      ctx.moveTo(-wa, 0); ctx.quadraticCurveTo(-r, top * 0.35, -r, Math.min(top + r, -r * 0.6)); ctx.arc(0, Math.min(top + r, -r * 0.6), r, Math.PI, 0); ctx.quadraticCurveTo(r, top * 0.35, wa, 0);
      ctx.quadraticCurveTo(r, bot * 0.35, r, bot - r); ctx.arc(0, bot - r, r, 0, Math.PI); ctx.quadraticCurveTo(-r, bot * 0.35, -wa, 0); ctx.closePath();
      var g = ctx.createLinearGradient(-r, 0, r, 0); g.addColorStop(0, shade(col, 0.72)); g.addColorStop(0.4, shade(col, 1.25)); g.addColorStop(1, shade(col, 0.62));
      ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = "rgba(15,27,45,.4)"; ctx.lineWidth = 0.8; ctx.stroke();
      /* bandes discrètes */
      ctx.strokeStyle = "rgba(255,255,255,.28)"; ctx.lineWidth = 1; [0.3, 0.6].forEach(function(q){ var yy = bot * q + 2; ctx.beginPath(); ctx.moveTo(-r * 0.8, yy); ctx.lineTo(r * 0.8, yy); ctx.stroke(); });
      ctx.restore();
    }
    /* chromosome : deux chromatides en X (two = true) ou une seule ; ouv = écartement des chromatides */
    function chromo(ctx, x, y, h, col, two, cf){
      var w = Math.max(5, h * 0.25);
      if (two){ chromatid(ctx, x - w * 0.42, y, h, w, col, -0.13, cf); chromatid(ctx, x + w * 0.42, y, h, w, col, 0.13, cf); }
      else chromatid(ctx, x, y, h, w, col, 0, cf);
    }
    function cellBody(ctx, x, y, rx, ry, al){
      ctx.save(); ctx.globalAlpha = al === undefined ? 1 : al;
      ctx.shadowColor = "rgba(60,40,70,.16)"; ctx.shadowBlur = 10; ctx.shadowOffsetY = 3;
      var g = ctx.createRadialGradient(x - rx * .35, y - ry * .4, Math.min(rx, ry) * .1, x, y, Math.max(rx, ry)); g.addColorStop(0, "#fbf8f6"); g.addColorStop(1, "#e8dde3");
      ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, 7); ctx.fill(); ctx.shadowColor = "transparent";
      ctx.strokeStyle = "rgba(120,95,120,.6)"; ctx.lineWidth = 1.3; ctx.stroke(); ctx.restore();
    }
    function spindle(ctx, x1, x2, y, ry, al){ if (al <= 0) return; ctx.save(); ctx.globalAlpha = al; ctx.strokeStyle = "rgba(110,130,160,.5)"; ctx.lineWidth = 1; for (var i = -3; i <= 3; i++){ ctx.beginPath(); ctx.moveTo(x1, y); ctx.quadraticCurveTo((x1 + x2) / 2, y + i * ry * 0.26, x2, y); ctx.stroke(); } ctx.restore(); }
    function sperm(ctx, x, y, t){
      ctx.save(); ctx.strokeStyle = "#8a6a3a"; ctx.lineWidth = 1.5; ctx.beginPath(); for (var q = 0; q < 24; q++){ var xx = x + 6 + q * 2.2, yy = y + Math.sin(q * 0.6 - t * 14) * 3 * (q / 24); if (q) ctx.lineTo(xx, yy); else ctx.moveTo(xx, yy); } ctx.stroke();
      var g = ctx.createRadialGradient(x - 2, y - 2, 1, x, y, 7); g.addColorStop(0, "#f8ead0"); g.addColorStop(1, "#b98c4e"); ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(x, y, 7, 5, 0, 0, 7); ctx.fill(); ctx.strokeStyle = "rgba(120,80,30,.6)"; ctx.lineWidth = 1; ctx.stroke(); ctx.restore();
    }
    k.draw(function(){
      var ctx = c.ctx, W = c.W, H = c.H, ph = W < 480, e = err.value, Gm = ndGametes(e), TG = ndTargets(e);
      c.clear();
      var FH = Math.round(H * 0.62); G.ry0 = FH + 4;
      var bg = ctx.createLinearGradient(0, 0, 0, FH); bg.addColorStop(0, "#faf8fb"); bg.addColorStop(1, "#efeaf2"); ctx.fillStyle = bg; ctx.fillRect(0, 0, W, FH);
      var cy = FH * 0.5, R0 = Math.min(W * 0.24, FH * 0.33), R1 = R0 * 0.7, R2 = R0 * 0.42;
      var xL = W / 2 - W * 0.22, xR = W / 2 + W * 0.22, gx = [xL - W * 0.11, xL + W * 0.11, xR - W * 0.11, xR + W * 0.11];
      var h21 = Math.max(16, R0 * 0.3), hA = h21 * 1.4, t = tf, CF21 = 0.25, CFA = 0.45;
      var p1 = sm((t - 1.4) / 1.8), cut1 = sm((t - 3.0) / 1.0), p2 = sm((t - 4.6) / 1.6), cut2 = sm((t - 6.0) / 0.8), fz = sm((t - 8.2) / 1.6), zz = sm((t - 9.8) / 0.8);
      var title, sub;
      if (t < 1.4){ title = "Méiose I"; sub = "les chromosomes homologues sont appariés au centre"; }
      else if (t < 4.0){ title = "Méiose I"; sub = e === "1" ? "les deux chromosomes 21 ne se séparent pas" : "chaque chromosome part vers un pôle"; }
      else if (t < 6.8){ title = "Méiose II"; sub = e === "2" ? "les chromatides d'un chromosome 21 ne se séparent pas" : "les chromatides sœurs se séparent"; }
      else if (t < 8.2){ title = "4 cellules haploïdes"; sub = "compte les chromosomes 21 de chaque cellule"; }
      else { title = "Fécondation"; sub = "par des spermatozoïdes normaux (21 orange)"; }
      D.text(c, title, 12, 17, {size: 15, color: "#3f1d4d", weight: 900, align: "left"});
      D.text(c, sub, 12, 35, {size: 12, color: (sub.indexOf("ne se sépar") > 0) ? "#a8200f" : "#2c3a4e", weight: 800, align: "left"});
      var ndLab = null;
      if (t < 4.0){
        var rx = R0 * (1 + 0.35 * p1), ry = R0 * (1 - 0.12 * p1);
        if (cut1 < 0.02) cellBody(ctx, W / 2, cy, rx, ry);
        else { var dx = lerp(rx * 0.5, W * 0.22, cut1), rr = lerp(R0 * 0.82, R1, cut1); cellBody(ctx, W / 2 - dx, cy, rr, rr); cellBody(ctx, W / 2 + dx, cy, rr, rr); }
        spindle(ctx, W / 2 - rx * 0.8, W / 2 + rx * 0.8, cy, ry, 1 - cut1);
        var dxs = cut1 > 0.02 ? lerp(rx * 0.5, W * 0.22, cut1) : (rx * 0.5) * p1;
        var redX = W / 2 - h21 * 0.5 - dxs, bluX = e === "1" ? W / 2 + h21 * 0.5 - dxs : W / 2 + h21 * 0.5 + dxs;
        chromo(ctx, redX, cy - R0 * 0.32, h21, RED, true, CF21); chromo(ctx, bluX, cy - R0 * 0.32, h21, BLU, true, CF21);
        chromo(ctx, W / 2 + hA * 0.4 + dxs, cy + R0 * 0.24, hA, GRN, true, CFA); chromo(ctx, W / 2 - hA * 0.4 - dxs, cy + R0 * 0.24, hA, "#6fae90", true, CFA);
        if (e === "1" && p1 > 0.3) ndLab = [W / 2 - dxs, cy - R0 * 0.32 - h21 * 0.4];
      } else {
        var cells = [{x: xL, c21: e === "1" ? [RED, BLU] : [RED], cA: "#6fae90"}, {x: xR, c21: e === "1" ? [] : [BLU], cA: GRN}];
        cells.forEach(function(ce, ci){
          var fadeOf = function(gi){ return t > 8.2 && TG.indexOf(gi) < 0 ? 1 - 0.65 * fz : 1; };
          if (cut2 < 0.02){ var erx = R1 * (1 + 0.3 * p2); cellBody(ctx, ce.x, cy, erx, R1 * (1 - 0.1 * p2)); spindle(ctx, ce.x - erx * 0.78, ce.x + erx * 0.78, cy, R1, p2 > 0 ? 1 : 0.5); }
          else { var dd = lerp(R1 * 0.6, W * 0.11, cut2), r2 = lerp(R1 * 0.75, R2, cut2);
            [-1, 1].forEach(function(s){ var gi = ci * 2 + (s > 0 ? 1 : 0), big = TG.indexOf(gi) >= 0 ? 1 + 0.22 * zz : 1; cellBody(ctx, ce.x + s * dd, cy, r2 * big, r2 * big, fadeOf(gi)); }); }
          var sepd = cut2 > 0.02 ? lerp(R1 * 0.6, W * 0.11, cut2) : (R1 * 0.55) * p2;
          function place(col, idx, nTot, yy, h, cf){
            var xo = (idx - (nTot - 1) / 2) * (h * 0.55);
            if (p2 < 0.02 && cut2 < 0.02){ chromo(ctx, ce.x + xo, yy, h, col, true, cf); return; }
            var nondis = e === "2" && col === RED, gL = ci * 2, gR = nondis ? ci * 2 : ci * 2 + 1;
            ctx.save(); ctx.globalAlpha = fadeOf(gL); chromo(ctx, ce.x - sepd + xo - (nondis ? h * 0.18 : 0), yy, h, col, false, cf); ctx.restore();
            ctx.save(); ctx.globalAlpha = fadeOf(gR); chromo(ctx, ce.x + (nondis ? -sepd : sepd) + xo + (nondis ? h * 0.18 : 0), yy, h, col, false, cf); ctx.restore();
          }
          ce.c21.forEach(function(col, j){ place(col, j, ce.c21.length, cy - R1 * 0.3, h21, CF21); });
          place(ce.cA, 0, 1, cy + R1 * 0.28, hA, CFA);
          if (e === "2" && ci === 0 && p2 > 0.3 && t < 8.2) ndLab = [ce.x - sepd, cy - R1 * 0.3 - h21 * 0.4];
        });
        /* nombre de chromosomes 21 sous chaque cellule */
        if (t >= 6.6 && t < 9.8){
          var ba = sm((t - 6.6) / 0.6);
          for (var i = 0; i < 4; i++){ var n21 = Gm[i].length, colB = n21 === 1 ? "#1d6a4f" : n21 === 2 ? "#a8200f" : "#4a5668";
            ctx.save(); ctx.globalAlpha = ba * (t > 8.2 && TG.indexOf(i) < 0 ? 0.4 : 1); D.text(c, String(n21), gx[i], cy + R2 + 20, {size: 20, color: colB, weight: 900}); D.text(c, "chr. 21", gx[i], cy + R2 + 37, {size: 11, color: colB, weight: 800}); ctx.restore(); }
        }
        /* fécondation : un spermatozoïde par gamète choisi ; il apporte un chromosome 21 (orange) et un vert */
        if (t >= 8.2){
          TG.forEach(function(gi, q){
            var X = gx[gi];
            if (t < 9.8){ var u = sm((t - 8.2) / 1.5), sx = lerp(W + 20 + q * 60, X + R2 * 0.95, u), sy2 = cy - R2 * (q ? -0.1 : 0.2); sperm(ctx, sx, sy2, t); }
            else {
              ctx.save(); ctx.globalAlpha = zz; chromo(ctx, X + R2 * 0.62, cy - R1 * 0.3, h21, SPZ, false, CF21); chromo(ctx, X + R2 * 0.62, cy + R1 * 0.28, hA, GRN, false, CFA); ctx.restore();
              var nz = Gm[gi].length + 1, tot = 45 + nz;
              ctx.save(); ctx.globalAlpha = zz;
              var lx = Math.max(ph ? 82 : 100, Math.min(W - (ph ? 82 : 100), X));
              if (nz === 3){ D.text(c, "47 chromosomes", lx, cy - R2 * 1.3 - 34, {size: ph ? 18 : 20, color: "#13233a", weight: 900}); D.text(c, "trisomie 21", lx, cy - R2 * 1.3 - 14, {size: ph ? 13 : 14, color: "#a8200f", weight: 900}); }
              else if (nz === 1){ D.text(c, "45 chromosomes", lx, cy + R2 * 1.3 + 22, {size: ph ? 18 : 20, color: "#13233a", weight: 900}); D.text(c, "monosomie 21 · non viable", lx, cy + R2 * 1.3 + 42, {size: ph ? 13 : 14, color: "#a8200f", weight: 900}); }
              else { D.text(c, "46 chromosomes", lx, cy - R2 * 1.3 - 18, {size: 18, color: "#1d6a4f", weight: 900}); D.text(c, "cellule-œuf normale", lx, cy - R2 * 1.3 + 2, {size: 12, color: "#1d6a4f", weight: 800}); }
              ctx.restore();
            }
          });
        }
      }
      /* étiquette « non-disjonction » au-dessus de la cellule, avec ligne de rappel */
      if (ndLab){ var lyy = 60, lxx = Math.max(70, Math.min(W - 70, ndLab[0])); D.line(c, lxx, lyy + 8, ndLab[0], ndLab[1] - 6, "#a8200f", 1); D.label(c, "non-disjonction", lxx, lyy, {size: 12, color: "#a8200f", fill: "#ffffff"}); }
      /* légende */
      var leg = [[RED, "chromosomes 21 de la mère (rouge, bleu)", BLU], [SPZ, "chromosome 21 du père (orange)"], [GRN, "une autre paire (vert)"]], lx2 = 12, ly2 = FH - 52;
      ctx.font = "700 11px Mulish, system-ui, sans-serif";
      leg.forEach(function(l){ var tw = ctx.measureText(l[1]).width + (l[2] ? 22 : 12); if (lx2 + tw + 14 > W - 8){ lx2 = 12; ly2 += 16; } ctx.fillStyle = l[0]; D.rrect(c, lx2, ly2 - 6, 6, 12, 3); ctx.fill(); if (l[2]){ ctx.fillStyle = l[2]; D.rrect(c, lx2 + 9, ly2 - 6, 6, 12, 3); ctx.fill(); } D.text(c, l[1], lx2 + (l[2] ? 20 : 11), ly2, {size: 11, color: "#2c3a4e", weight: 700, align: "left"}); lx2 += tw + 18; });
      /* barre du film */
      var bx0 = 12, bx1 = W - 12, by0 = FH - 14; G.bx0 = bx0; G.bx1 = bx1; G.by0 = by0;
      ctx.fillStyle = "#e1d7e8"; D.rrect(c, bx0, by0 - 3, bx1 - bx0, 6, 3); ctx.fill();
      ctx.fillStyle = "#7d4a98"; D.rrect(c, bx0, by0 - 3, (bx1 - bx0) * tf / T, 6, 3); ctx.fill();
      [1.4, 4.0, 6.8, 8.2].forEach(function(m){ var xm = bx0 + (bx1 - bx0) * m / T; ctx.fillStyle = "#fff"; ctx.fillRect(xm - 1, by0 - 3, 2, 6); });
      B5.circ(c, bx0 + (bx1 - bx0) * tf / T, by0, 7, "#fff", "#7d4a98", 2.5);
      /* ---------- risque selon l'âge (courbe lissée) ---------- */
      var ry0 = FH + 6;
      ctx.fillStyle = "#fbfcfe"; ctx.fillRect(0, ry0, W, H - ry0); ctx.fillStyle = "#e3e7ed"; ctx.fillRect(0, ry0 - 1, W, 1);
      var ax = D.axes(c, {x0: 20, x1: 45, y0: Math.log10(1 / 2000), y1: Math.log10(1 / 20), xl: "âge de la mère (ans) · glisse", stepX: 5, stepY: 10, t: ry0 + 26, b: 34, l: 58, r: 16});
      G.ax = ax;
      D.text(c, "trisomie 21 à la naissance (échelle logarithmique)", 12, ry0 + 12, {size: 11, color: "#2c3a4e", weight: 800, align: "left"});
      [[1 / 1000, "1/1 000"], [1 / 100, "1/100"], [1 / 30, "1/30"]].forEach(function(v){ var y = ax.Y(Math.log10(v[0])); D.line(c, ax.L, y, ax.R, y, "#eef1f5", 1); D.text(c, v[1], ax.L - 6, y, {size: 11, color: "#4a5668", weight: 700, align: "right"}); });
      var pts = []; for (var a = 20; a <= 45.001; a += 0.25) pts.push([a, Math.log10(1 / riskAge(a))]);
      D.area(c, ax, function(x){ return Math.log10(1 / riskAge(x)); }, 20, age.value, "#a8200f", 0.1, Math.log10(1 / 2000));
      B5.poly(c, ax, pts, "#a8200f", 2.6);
      var rk = riskAge(age.value), rkr = rk < 200 ? Math.round(rk / 5) * 5 : Math.round(rk / 10) * 10, ya = ax.Y(Math.log10(1 / rk)), xa = ax.X(age.value);
      var grp = function(n){ return S.fmt(n, 0).replace(/\B(?=(\d{3})+(?!\d))/g, " "); };
      D.line(c, xa, ax.T, xa, ax.B, "#13233a", 1.2, [4, 4]); B5.circ(c, xa, ya, 5, "#a8200f", "#fff", 1.5);
      D.label(c, age.value + " ans : ≈ 1 sur " + grp(rkr), Math.max(ax.L + 70, Math.min(ax.R - 70, xa)), Math.max(ax.T + 10, ya - 20), {size: 12, color: "#a8200f", fill: "rgba(255,255,255,.95)"});
      /* lectures */
      var bad = e === "0" ? 0 : e === "1" ? 4 : 2;
      ro.set(0, Gm.map(function(g){ return g.length; }).join(" · ")); ro.set(1, bad + " sur 4");
      ro.set(2, e === "0" ? "46 (normale)" : "47 (trisomie 21) ou 45 (monosomie)");
      ro.set(3, "≈ 1 sur " + grp(rkr) + " (" + S.fmt(100 / rk, 2) + " %)");
      nt.set((e === "0" ? "Méiose sans erreur → 2 chromosomes 21 dans la cellule-œuf → 46 chromosomes." : (e === "1" ? "Méiose I ratée" : "Méiose II ratée") + " → 3 chromosomes 21 → trisomie 21 (ou 1 seul : monosomie, non viable).") + " À " + age.value + " ans : 1 sur " + grp(rkr) + ".", e === "0" ? "ok" : "warn");
    });
  }
});
})();
