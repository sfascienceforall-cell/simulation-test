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
/* Chapitre 9 · Cycle menstruel, fécondation et contraception */
(function(){
var g = B5.g;
/* niveaux relatifs (0 à 1) des hormones, ovulation au jour o = L − 14 ; modèle qualitatif */
function hormones(d, L){
  var o = L - 14;
  var fsh = 0.15 + 0.45 * g(d, 3, 3) + 0.35 * g(d, o, 1.0);
  var lh = 0.12 + 0.88 * g(d, o - 0.2, 0.7);
  var e2 = 0.1 + 0.9 * g(d, o - 1, 3.0) + 0.5 * g(d, o + 7, 3.5);
  var p = d > o - 0.5 ? 0.05 + 0.95 * g(d, o + 7, 3.5) : 0.05;
  return {fsh: fsh, lh: lh, e2: Math.min(1, e2), p: p};
}
function endo(d, L){ var o = L - 14; return B5.interp([[1, 4], [3, 2], [5, 2.5], [o, 9], [o + 7, 12], [L - 1, 10], [L, 6], [40, 6]], d); }
function folliculeMm(d, L){ var o = L - 14; if (d <= o) return 4 + 16 * Math.pow(Math.max(0, d - 1) / Math.max(1, o - 1), 2.2); return B5.interp([[o, 20], [o + 7, 16], [L, 8]], d); }
function phase(d, L){ var o = L - 14; if (d <= 5) return "phase menstruelle"; if (d < o) return "phase folliculaire (proliférative)"; if (d === o) return "ovulation"; return "phase lutéale (sécrétoire)"; }
/* <v8 b5-c09-cycle> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : un modèle anatomique coupé (utérus, trompe, ovaire) debout sur son socle, devant lui les jours du cycle ; la carte montre les quatre hormones, en deux étages */
var Q = D.Q, H = 620, RO = "#c22f2f", OR = "#c96a12", BL = "#1f5fbf", VI = "#6a3fc0", VE = "#0f7a5c";
SFA.sim({
  id: "b5-c09-cycle", ch: "c09", tag: "Classique",
  titre: "Le cycle menstruel : hormones, follicule, endomètre",
  resume: "Jour du cycle et durée du cycle → quatre hormones, follicule, corps jaune et épaisseur de l'endomètre, sur un modèle anatomique à faire tourner.",
  but: "Glisse le repère posé sur les jours (ou sur les courbes) et observe l'ovaire, l'utérus et les quatre hormones en même temps. Puis change la durée du cycle (21 à 35 jours) : repère le jour de l'ovulation. Quelle phase dure toujours environ 14 jours ? Glisse à côté pour tourner la maquette.",
  aRetenir: "Un cycle commence le 1er jour des règles. La FSH fait mûrir un follicule, qui sécrète des œstrogènes ; leur pic provoque un pic de LH (rétrocontrôle positif), qui déclenche l'ovulation. Le corps jaune sécrète ensuite progestérone et œstrogènes, qui préparent l'endomètre à la nidation. Sans fécondation, le corps jaune dégénère et les règles surviennent. La phase lutéale dure toujours ≈ 14 jours : l'ovulation a lieu environ 14 jours avant les règles suivantes.",
  piege: "L'ovulation n'a pas toujours lieu le 14e jour : dans un cycle de 35 jours, c'est vers le 21e jour ; dans un cycle de 21 jours, vers le 7e. Seule la phase lutéale (≈ 14 jours) est à peu près constante. Courbes qualitatives, niveaux relatifs ; follicule et endomètre agrandis.",
  build: function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 28.5, T0 = 0, TAU = 6.28319, G = {}, mem = {}, orb = Q.orbite(c), drag = "", z = {}, joue = false, av = 14;
    var L = k.slider("Durée du cycle", 21, 35, 1, 28, "jours", stop), dd = k.slider("Jour du cycle", 1, 35, 1, 14, "", stop);
    k.button("Lire le cycle / pause", function(){ var d = demo.on; stop(); if (d) return; joue = !joue; av = Math.min(+dd.value, L.value); });
    var demo = D.demo(k, function(){ orb.remet(); joue = false; L.set(28); drive(0); }), ro = k.readouts(["Phase", "Jour de l'ovulation", "Follicule ou corps jaune", "Endomètre"]), nt = D.note(k);
    function stop(){ if (demo.on){ demo.stop(); dd.set(Math.round(+dd.value)); } joue = false; z = {}; }
    /* ---- modèle : niveaux relatifs (0 à 1), ovulation au jour o = durée − 14 ---- */
    function horm(d, l){ var o = l - 14; return {fsh: 0.12 + 0.42 * g(d, 3, 3) + 0.32 * g(d, o - 0.6, 0.9), lh: 0.10 + 0.88 * g(d, o - 0.6, 0.62), e2: 0.08 + 0.84 * g(d, o - 1.8, 2.5) + 0.42 * g(d, o + 7, 3.4), p: 0.05 + 0.88 * g(d, o + 7, 3.3) * D.ease(D.u(d, o - 0.5, o + 2.5))}; }
    /* ---- démo ---- */
    function drive(t){ var d = t < 4 ? 1 + 2.4 * D.u(t, 0.4, 4) : t < 8.8 ? D.lerp(3.4, 12, D.u(t, 4, 8.2)) : t < 13 ? D.lerp(12, 14.9, D.u(t, 8.8, 12.6)) : t < 18 ? D.lerp(15, 22, D.u(t, 13, 17.4)) : t < 22.4 ? D.lerp(22, 28, D.u(t, 18, 22)) : 1 + 3.2 * D.u(t, 22.6, 28); z = {d: d, fin: t >= 22.4}; dd.set(D.clamp(Math.floor(d), 1, 28)); }
    var TI = [[0, ""],
      [4, [["Un follicule "], ["mûrit", OR], [" dans l'ovaire"]], ["ses œstrogènes épaississent la paroi de l'utérus", "l'utérus s'épaissit"]],
      [8.8, [["Jour 14 : "], ["l'ovulation", BL]], ["un pic de LH, venu du cerveau, libère l'ovocyte", "un pic de LH libère l'ovocyte"]],
      [13, [["Puis vient "], ["la progestérone", VI]], ["le corps jaune prépare l'utérus à une grossesse", "elle prépare une grossesse"]],
      [18, [["Pas de grossesse : "], ["tout chute", VI]], ["le corps jaune disparaît, ses hormones aussi", "corps jaune et hormones disparaissent"]],
      [22.4, [["Sans hormones, "], ["la paroi se détache", RO]], ["ce sont les règles : un nouveau cycle commence", "ce sont les règles, au jour 1"]]];
    /* ---- géométrie du modèle : plan de coupe b = BF, épaisseur derrière ; U = axe de l'utérus ---- */
    var A1 = 1.42, B0 = -0.48, B1 = 0.60, BF = 0.06, EP = 0.34, U = -0.56, OV = [0.80, 0.80], i;
    function bz(p0, p1, p2, p3, n, P){ P = P || []; for (var i = P.length ? 1 : 0; i <= n; i++){ var t = i / n, m = 1 - t; P.push([m * m * m * p0[0] + 3 * m * m * t * p1[0] + 3 * m * t * t * p2[0] + t * t * t * p3[0], m * m * m * p0[1] + 3 * m * m * t * p1[1] + 3 * m * t * t * p2[1] + t * t * t * p3[1]]); } return P; }
    var TR = bz([U + 0.44, 1.44], [0.20, 1.74], [0.72, 1.80], [1.06, 1.55], 26), TR2; bz([1.06, 1.55], [1.22, 1.43], [1.24, 1.30], [1.12, 1.20], 12, TR); TR2 = bz([U - 0.44, 1.44], [U - 0.56, 1.58], [U - 0.66, 1.62], [U - 0.80, 1.60], 10);
    function uter(x){ x.beginPath(); x.moveTo(U - 0.15, 0.15); x.lineTo(U - 0.16, 0.42); x.bezierCurveTo(U - 0.17, 0.62, U - 0.20, 0.72, U - 0.34, 0.92); x.bezierCurveTo(U - 0.52, 1.14, U - 0.60, 1.30, U - 0.52, 1.46); x.bezierCurveTo(U - 0.44, 1.64, U - 0.2, 1.70, U, 1.70); x.bezierCurveTo(U + 0.2, 1.70, U + 0.44, 1.64, U + 0.52, 1.46); x.bezierCurveTo(U + 0.60, 1.30, U + 0.52, 1.14, U + 0.34, 0.92); x.bezierCurveTo(U + 0.20, 0.72, U + 0.17, 0.62, U + 0.16, 0.42); x.lineTo(U + 0.15, 0.15); x.closePath(); }
    function ligne(x, P){ x.beginPath(); P.forEach(function(q, i){ x[i ? "lineTo" : "moveTo"](q[0], q[1]); }); }
    function ova(x){ x.beginPath(); x.ellipse(OV[0], OV[1], 0.42, 0.31, 0.10, 0, TAU); }
    /* contour de la cavité : bord externe de l'endomètre, puis bord interne décalé de e vers l'intérieur */
    var CA = bz([-0.045, 0.60], [-0.06, 0.86], [-0.22, 1.04], [-0.37, 1.40], 24); bz([-0.37, 1.40], [-0.2, 1.50], [0.2, 1.50], [0.37, 1.40], 24, CA); bz([0.37, 1.40], [0.22, 1.04], [0.06, 0.86], [0.045, 0.60], 24, CA);
    var NO = CA.map(function(q, i){ var a = CA[Math.max(0, i - 1)], b = CA[Math.min(CA.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l]; });
    var IC = {}; function dedans(e){ var ky = e.toFixed(4); if (IC[ky]) return IC[ky]; var Z = CA.map(function(q, i){ var x = q[0] + NO[i][0] * e, y = q[1] + NO[i][1] * e, s = q[0] < 0 ? -1 : 1; if (s * x < 0.014) x = s * 0.014; return [x, Math.max(0.58, y)]; }).filter(function(p, i){ for (var j = 0; j < CA.length; j++) if (Math.hypot(p[0] - CA[j][0], p[1] - CA[j][1]) < e * 0.90 && CA[j][1] > 0.9) return false; return true; }); return (IC[ky] = Z.map(function(p){ return [p[0] + U, p[1]]; })); }
    /* ---- gestes ---- */
    c.pointer(function(type, q){ var p = V.pt(q), A = G.A, Y = G.Y; if (!Y) return; var f = Y.inv(p.x, p.y, 0.03), gc = p.y > G.y0, hj = gc ? p.x > A.L - 14 && p.x < A.R + 14 : Math.abs(p.x - G.px) < 24 && p.y > G.py - 62 && p.y < G.py + 14 || f[1] > 0.29 && f[1] < 0.56 && f[0] > -A1 && f[0] < A1;
      if (type === "down") drag = hj ? gc ? "g" : "j" : ""; if (drag && (type === "down" || type === "drag")){ var l = L.value, d = drag === "g" ? A.ix(p.x) : 1 + (f[0] + 1.33) / 2.66 * l - 0.5; stop(); dd.set(D.clamp(Math.round(d), 1, l)); k.redraw(); return; } if (type === "up") drag = "";
      if (orb.geste(type, p, hj || gc)) return; if (type === "move") c.cv.style.cursor = hj ? "ew-resize" : gc ? "default" : "grab"; });
    /* ---- face avant du modèle ---- */
    function cell(x, X, Y, r){ x.beginPath(); x.arc(X, Y, r, 0, TAU); x.fillStyle = D.rad(x, X - r * 0.3, Y + r * 0.35, r * 0.1, r * 1.2, [[0, "#fffdf4"], [0.6, "#fbdca0"], [1, "#e8a548"]]); x.fill(); x.strokeStyle = "#a35708"; x.lineWidth = r * 0.24; x.stroke(); x.beginPath(); x.arc(X, Y, r * 0.38, 0, TAU); x.fillStyle = "#a34a00"; x.fill(); }
    function dos(z, W){ var N = 16, i; for (i = 0; i <= N; i++){ var u = i / N, w = 0.10 * Math.sqrt(1 - Math.pow(1 - u, 2)), sh = D.lerp(-0.40, -0.10, u); W.plan(z, [0, BF - EP * (1 - u), 0], [1, 0, 0], [0, 0, 1], function(x){ x.lineJoin = x.lineCap = "round"; function f(col, lw){ x.strokeStyle = x.fillStyle = D.shade(col, sh); x.lineWidth = lw; } f("#e59a90", 0.07 + w * 0.6); ligne(x, [[U + 0.4, 1.30], [0.1, 1.12], [0.45, 0.88]]); x.stroke(); ligne(x, [[U - 0.44, 1.28], [U - 0.62, 1.16], [U - 0.80, 1.10]]); x.stroke(); f("#e8a096", 0.12 + w * 0.5); ligne(x, TR); x.stroke(); ligne(x, TR2); x.stroke(); f("#dd857c", w); uter(x); x.fill(); x.stroke(); f("#e9b79f", w); ova(x); x.fill(); x.stroke(); }); } }
    function face(ctx, W, d, l, T){ var o = l - 14, mm = endo(d, l), e = mm * 0.0135, lut = D.ease(D.u(d, o + 0.3, o + 3)), fin = D.ease(D.u(d, l - 2, l + 0.5)), i, x = ctx; W.plan(ctx, [0, BF, 0], [1, 0, 0], [0, 0, 1], function(x){ x.lineJoin = x.lineCap = "round";
        function tr(P, w, col){ x.strokeStyle = col; x.lineWidth = w; ligne(x, P); x.stroke(); }
        tr([[U + 0.4, 1.30], [0.1, 1.12], [0.45, 0.88]], 0.07, "#eeb0a4"); tr([[U - 0.44, 1.28], [U - 0.62, 1.16], [U - 0.80, 1.10]], 0.07, "#eeb0a4");
        tr(TR2, 0.15, "#c96d66"); tr(TR2, 0.125, "#f0aca2"); tr(TR2, 0.045, "#a94c4c"); tr(TR, 0.15, "#c96d66"); tr(TR, 0.125, "#f0aca2");
        /* pavillon de la trompe : des franges qui coiffent l'ovaire */
        for (i = 0; i < 7; i++){ var a = -2.7 + i * 0.30, r = 0.17 + 0.02 * Math.sin(T * 1.7 + i); tr([[1.13, 1.27], [1.11 + Math.cos(a) * r * 0.7, 1.22 + Math.sin(a) * r * 0.6], [1.11 + Math.cos(a - 0.12) * r * 1.05, 1.21 + Math.sin(a - 0.12) * r * 0.95]], 0.055, i % 2 ? "#e8938a" : "#f0aca2"); } tr(TR, 0.055, "#a94c4c");
        /* utérus : muscle */
        uter(x); x.fillStyle = D.rad(x, U, 1.15, 0.1, 0.95, [[0, "#f0a79c"], [0.6, "#ea958b"], [1, "#d97f77"]]); x.fill(); x.strokeStyle = "#b8564f"; x.lineWidth = 0.018; x.stroke(); x.save(); uter(x); x.clip(); x.strokeStyle = "rgba(170,70,64,.28)"; x.lineWidth = 0.008; for (i = 1; i < 5; i++){ x.save(); x.translate(U * (1 - (1 - i * 0.055)), 1.1 * i * 0.055); x.scale(1 - i * 0.055, 1 - i * 0.055); uter(x); x.stroke(); x.restore(); } x.restore();
        /* col et canal */
        tr([[U, 0.62], [U, 0.13]], 0.085, "#c2544e"); tr([[U, 0.62], [U, 0.12]], 0.046, "#8c2f33");
        /* endomètre : son épaisseur suit le jour */
        var O = CA.map(function(q){ return [q[0] + U, q[1]]; }), I = dedans(e); ligne(x, O); x.closePath(); x.fillStyle = D.mix(D.mix("#d0443f", "#c02f3a", lut), "#a8323a", fin); x.fill(); x.save(); ligne(x, O); x.closePath(); x.clip(); for (i = 2; i < O.length - 2; i += 2){ var q = O[i], n = NO[i], m; x.beginPath(); x.moveTo(q[0], q[1]); for (m = 1; m <= 8; m++){ var h = e * 0.92 * m / 8, s = Math.sin(m * 1.9 + i) * 0.016 * lut; x.lineTo(q[0] + n[0] * h - n[1] * s, q[1] + n[1] * h + n[0] * s); } x.strokeStyle = D.rgba("#ffd9cf", 0.45 + 0.4 * lut); x.lineWidth = 0.009 + 0.006 * lut; x.stroke(); } x.restore(); ligne(x, I); x.closePath(); x.fillStyle = "#4d1a24"; x.fill(); x.strokeStyle = "rgba(255,205,195,.7)"; x.lineWidth = 0.009; x.stroke(); ligne(x, O); x.strokeStyle = "#a33b38"; x.lineWidth = 0.010; x.stroke();
        /* règles : la paroi se détache et s'écoule */
        var sg = Math.min(D.u(d, 0.2, 1), 1 - D.u(d, 4.6, 5.9)); if (sg > 0.02){ x.save(); x.globalAlpha *= sg; for (i = 0; i < 13; i++){ var f = (i / 13 + T * 0.20) % 1, yy = 1.30 - 1.26 * f, xx = U + Math.sin(i * 2.4) * 0.26 * Math.pow(Math.max(0, 1 - f * 1.75), 1.2), rr = 0.030 + 0.014 * ((i * 0.618) % 1); x.globalAlpha = sg * Math.min(1, f * 10, (1 - f) * 7); x.beginPath(); x.ellipse(xx, yy, rr * 0.72, rr, 0, 0, TAU); x.fillStyle = "#e0262c"; x.fill(); } x.restore(); }
        /* ovaire */
        ova(x); x.fillStyle = D.rad(x, OV[0] - 0.1, OV[1] + 0.1, 0.05, 0.5, [[0, "#fdeadb"], [0.7, "#f6cdb6"], [1, "#e7ab92"]]); x.fill(); x.strokeStyle = "#bd7860"; x.lineWidth = 0.016; x.stroke();
        [[-0.30, 0.02, 0.030], [-0.22, -0.13, 0.024], [-0.05, -0.21, 0.030], [0.16, -0.19, 0.024], [0.31, -0.06, 0.026], [-0.17, 0.16, 0.022], [-0.33, -0.08, 0.02]].forEach(function(q){ cell(x, OV[0] + q[0], OV[1] + q[1], q[2]); });
        var fm = folliculeMm(d, l), X = OV[0] + 0.05, Yf, r = fm * 0.0102; if (d < o){ Yf = OV[1] + 0.30 - r - 0.01 - 0.05 * (1 - fm / 20); x.beginPath(); x.arc(X, Yf, r, 0, TAU); x.fillStyle = "#f3bd6b"; x.fill(); x.strokeStyle = "#b5701c"; x.lineWidth = 0.013; x.stroke(); if (r > 0.05){ x.beginPath(); x.arc(X, Yf, r * 0.78, 0, TAU); x.fillStyle = D.rad(x, X - r * 0.2, Yf + r * 0.3, 0.01, r, [[0, "#ffffff"], [1, "#c9e2f0"]]); x.fill(); } cell(x, X + r * 0.36, Yf + r * 0.34, Math.max(0.020, Math.min(0.042, r * 0.3))); }
        else { var vie = 1 - D.ease(D.u(d, l - 3.5, l)), rj = D.lerp(0.11, fm * 0.0102, D.ease(D.u(d, o, o + 2.5))); Yf = OV[1] + 0.29 - rj; var cj = D.mix("#d9b48f", "#f2bd2c", vie); x.beginPath(); for (i = 0; i <= 40; i++){ var g1 = i / 40 * TAU, rr2 = rj * (1 + 0.06 * Math.sin(g1 * 7)); x[i ? "lineTo" : "moveTo"](X + Math.cos(g1) * rr2, Yf + Math.sin(g1) * rr2); } x.closePath(); x.fillStyle = D.rad(x, X - rj * 0.3, Yf + rj * 0.3, 0.01, rj * 1.15, [[0, D.shade(cj, 0.45)], [0.6, cj], [1, D.shade(cj, -0.18)]]); x.fill(); x.strokeStyle = D.shade(cj, -0.38); x.lineWidth = 0.012; x.stroke(); x.beginPath(); x.arc(X, Yf, rj * 0.30, 0, TAU); x.fillStyle = D.shade(cj, 0.55); x.fill();
          var uo = (d - o) / 1.1; if (uo <= 1.25){ var F = [[X + 0.02, OV[1] + 0.33], [1.02, 1.20], [1.13, 1.28], [1.20, 1.37], [1.15, 1.47], [1.06, 1.55]], q2 = D.clamp(uo, 0, 1) * (F.length - 1), j = Math.min(F.length - 2, Math.floor(q2)), v = q2 - j; x.save(); x.globalAlpha *= 1 - D.u(uo, 1.02, 1.25); var ex = D.lerp(F[j][0], F[j + 1][0], v), ey = D.lerp(F[j][1], F[j + 1][1], v); x.beginPath(); x.arc(ex, ey, 0.066, 0, TAU); x.fillStyle = "rgba(255,230,170,.75)"; x.fill(); cell(x, ex, ey, 0.043); x.restore(); } }
      }); G.fo = [X0(OV[0] + 0.05), 0]; }
    function X0(v){ return v; }
    /* ---- image ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), l = +L.value, o = l - 14, d = on ? z.d : joue ? av : Math.min(+dd.value, l), di = D.clamp(Math.floor(d + 1e-6), 1, l), dv = d, y0 = 410, i;
      if (!on && !joue && di === o) dv = o + (T0 * 0.36) % 1.35;   /* le jour de l'ovulation, l'ovocyte part en boucle */
      Q.fond(ctx, c.W, c.H); if (on && t < 4){ var q = ["Pourquoi les règles", "reviennent-elles chaque mois ?"], al = D.u(t, 0, 0.3); { Q.head(ctx, W, q[0], null, al); ctx.save(); ctx.translate(0, 30); Q.head(ctx, W, q[1], null, al); ctx.restore(); } } else if (on) Q.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3));
      else { var J = "Jour " + di + " : "; if (di <= Math.min(5, o - 2)) Q.head(ctx, W, [[J], ["les règles", RO]], ["l'endomètre (la paroi interne) se détache", "l'endomètre se détache"]); else if (di < o - 1) Q.head(ctx, W, [[J], ["le follicule mûrit", OR]], ["ses œstrogènes épaississent l'endomètre", "il sécrète des œstrogènes"]); else if (di === o - 1) Q.head(ctx, W, [[J], ["pic de LH", BL]], ["le pic d'œstrogènes l'a déclenché", "déclenché par les œstrogènes"]); else if (di === o) Q.head(ctx, W, [[J], ["l'ovulation", BL]], ["14 jours avant les règles suivantes", "14 jours avant les règles"]); else if (di < l - 2) Q.head(ctx, W, [[J], ["le corps jaune agit", VI]], ["sa progestérone prépare l'endomètre", "il sécrète la progestérone"]); else Q.head(ctx, W, [[J], ["tout chute", VI]], ["le corps jaune disparaît, les règles approchent", "les règles approchent"]); }
      var ov = {a: D.clamp(orb.a - 0.34, -0.62, 0.40), e: orb.e + 0.0001}, EX = [[-A1 - 0.06, B0 - 0.06, -0.12], [A1 + 0.06, B0 - 0.06, -0.12], [A1 + 0.06, B1 + 0.06, -0.14], [-A1 - 0.06, B1 + 0.06, -0.14], [U - 0.5, BF - EP, 1.80], [U - 0.1, BF - EP, 1.90], [1.0, BF - EP, 1.74]], SS = Math.min((W - 10) / 3.66, 119), Y = Q.cadre(SS, W / 2 - 0.02 * SS, 396 - 0.94 * SS - (mob ? 22 : 0), dk, ov, EX, W, 86, 398), I = Y.I; G.Y = Y; G.y0 = y0;
      Q.scene(ctx, function(){
        Q.calque(mem, ctx, W, H, "m" + l, function(x){ Y.socle(x, -A1, A1, B0, B1, {sol: "beton", ep: 0.12}); x.save(); x.filter = "blur(5px)"; Y.poly(x, [[-1.1, -0.16, 0.001], [1.28, -0.16, 0.001], [1.28, 0.16, 0.001], [-1.1, 0.16, 0.001]], dk ? "#000814" : "#33475f", dk ? 0.5 : 0.22); x.restore();
          [[U, 0.16], [OV[0], 0.50]].forEach(function(s){ Y.cyl(x, s[0], BF - EP * 0.5, 0, 0.13, 0.035, dk ? "#6f86a8" : "#aebccd"); Y.tige(x, [s[0], BF - EP * 0.5, 0.03], [s[0], BF - EP * 0.5, s[1]], 0.05, dk ? "#8fa5c4" : "#9fb0c4"); }); dos(x, Y); }, ov);
        face(ctx, Y, dv, l, T0);
        /* les jours du cycle, posés devant ; le jour lu est relevé et porte le repère */
        var w = 2.66 / l, CJ = function(i){ var s = i <= Math.min(5, o - 2) ? "#e0605a" : i === o ? "#3f86dd" : i > o ? "#a98be0" : "#f0a860"; return dk ? D.shade(s, -0.25) : s; }; for (i = 1; i <= l; i++){ var a = -1.33 + (i - 1) * w, cu = i === di; Y.boite(ctx, a + w * 0.07, 0.32, 0, w * 0.86, 0.20, cu ? 0.09 : 0.03, cu ? D.shade(CJ(i), -0.12) : D.shade(CJ(i), 0.10)); }
        var ap = -1.33 + (di - 0.5) * w, p0 = I(ap, 0.42, 0.09), p1 = I(ap, 0.42, 0.34); Y.tige(ctx, [ap, 0.42, 0.09], [ap, 0.42, 0.34], 0.03, dk ? "#cfdcef" : "#2c3f5a"); if (!on) D.appel(ctx, p1[0], p1[1], 9, "#10305c", T0); ctx.beginPath(); ctx.arc(p1[0], p1[1], 7.5, 0, TAU); ctx.fillStyle = "#ffffff"; ctx.fill(); ctx.strokeStyle = dk ? "#7db2ff" : "#10305c"; ctx.lineWidth = 3.2; ctx.stroke(); G.px = p1[0]; G.py = p0[1]; });
      /* étiquettes */
      var sz = mob ? 14 : 15, fm = folliculeMm(d, l), mm = endo(d, l), po = I(OV[0] + 0.05, BF, OV[1] + (d < o ? 0.1 : 0.12)), pu = I(U + 0.16, BF, 1.36), bo = I(OV[0], BF, OV[1] - 0.31), to = I(1.28, BF, 1.6);
      Q.tag(ctx, W - (mob ? 60 : 70), mob ? 112 : 108, [["ovaire", null, sz], [d < o ? "follicule" : d < o + 1 ? "ovulation" : "corps jaune", d < o ? OR : d < o + 1 ? BL : VI, sz]], po[0] + 8, po[1] - 4, W);
      var pv = I(U - 0.30, BF, 1.16); Q.tag(ctx, 8, Math.max(116, pv[1] + (mob ? 40 : 52)), [["utérus", null, sz], ["paroi " + D.fx(mm, 0) + " mm", RO, sz]], pv[0] + 6, pv[1] + 6, W);
      var pf = I(-1.33 + (di - 0.5) * 2.66 / l, 0.56, 0); Q.tag(ctx, pf[0] - 14, Math.min(y0 - 20, pf[1] + 46), [["jour " + di, null, sz]], pf[0], pf[1], W); if (!SFA.studio && !on && !(pf[1] + 46 > y0 - 48 && pf[0] - 50 < 184)) orb.conseil(ctx, mob ? 92 : 96, y0 - 16, T0);
      /* carte : deux étages, un seul axe des jours */
      Q.carte(ctx, 12, y0, W - 24, H - y0 - 12); var A = G.A = {L: 30, R: W - 32}; A.X = function(v){ return A.L + (v - 1) / (l - 1) * (A.R - A.L); }; A.ix = function(p){ return 1 + (p - A.L) / (A.R - A.L) * (l - 1); };
      var E = [{T: y0 + 26, B: y0 + 84, n: "hypophyse", K: [["fsh", VE, "FSH"], ["lh", BL, "LH"]]}, {T: y0 + 108, B: y0 + 168, n: "ovaire", K: [["e2", OR, "œstrogènes"], ["p", VI, "progestérone"]]}], dm = on ? z.fin ? l : d : l, hs = horm(d, l);
      E.forEach(function(s, n){ function yy(v){ return s.B - v * (s.B - s.T); } D.raw(ctx, function(){ ctx.fillStyle = dk ? "rgba(224,96,90,.16)" : "rgba(224,96,90,.10)"; ctx.fillRect(A.L, s.T, A.X(Math.min(5.5, o - 1.5)) - A.L, s.B - s.T); D.line(ctx, [[A.X(o), s.T], [A.X(o), s.B]], dk ? "rgba(125,178,255,.5)" : "rgba(31,95,191,.35)", 1.4, [3, 3]); }); D.line(ctx, [[A.L, s.B], [A.R, s.B]], D.MUT, 1.3); var nl = !n && !mob ? "hypophyse (base du cerveau)" : s.n; D.T(ctx, nl, A.L - 4, s.T - 11, {s: 14, w: 800, c: D.MUT, a: "left"});
        s.K.forEach(function(K){ var P = [], v; for (v = 1; v < dm; v += 0.2) P.push([A.X(v), yy(horm(v, l)[K[0]])]); P.push([A.X(dm), yy(horm(dm, l)[K[0]])]); ctx.save(); if (!on || z.fin){ ctx.globalAlpha *= 1; } D.line(ctx, P, K[1], 3); ctx.restore(); });
        D.line(ctx, [[A.X(d), yy(Math.max(hs[s.K[0][0]], hs[s.K[1][0]]))], [A.X(d), s.B]], D.INK, 1.5, [5, 4]); s.K.forEach(function(K){ D.dot(ctx, A.X(d), yy(hs[K[0]]), K[1], 5); });
        /* légende : chaque hormone sur la ligne de la glande qui la sécrète */
        var xl = A.L - 4 + D.tw(ctx, nl, 14, 800) + 16; s.K.forEach(function(K){ xl += D.T(ctx, K[2], xl, s.T - 11, {s: 14, w: 800, c: K[1], a: "left"}) + 14; }); });
      for (i = 7; i <= l; i += 7) if (Math.abs(A.X(i) - A.X(d)) > 44) D.T(ctx, "" + i, A.X(i), E[1].B + 15, {s: 13, w: 700, c: D.MUT}); var tj = "jour " + di, wj = D.tagW(ctx, tj, 13.5); D.tag(ctx, tj, D.clamp(A.X(d), 20 + wj / 2, W - 20 - wj / 2), E[1].B + 16, {s: 13.5, c: D.INK});
      D.T(ctx, "niveau relatif", A.R + 4, y0 + 15, {s: 13, w: 600, c: D.MUT, a: "right"}); V.end();
      var ph = di <= Math.min(5, o - 2) ? "règles" : di < o ? "folliculaire" : di === o ? "ovulation" : "lutéale"; ro.set(0, ph); ro.set(1, "jour " + o); ro.set(2, D.fx(fm, 0) + " mm"); ro.set(3, D.fx(mm, 0) + " mm");
      var x0 = l !== 28 ? " Dans un cycle de " + l + " jours, l'ovulation a lieu le jour " + o + ", pas le 14e." : "";
      nt(on ? "Le modèle est coupé en deux : à gauche l'utérus, à droite la trompe et l'ovaire. L'hypophyse est une glande à la base du cerveau. Cycle d'exemple de 28 jours." : (ph === "règles" ? "Œstrogènes et progestérone sont au plus bas : l'endomètre se détache, ce sont les règles." : ph === "folliculaire" ? di >= o - 1 ? "Le pic d'œstrogènes déclenche le pic de LH (rétrocontrôle positif) : l'ovulation suit environ 24 à 36 h après le début de ce pic." : "La FSH fait grandir des follicules ; le follicule dominant sécrète de plus en plus d'œstrogènes, qui épaississent l'endomètre." : ph === "ovulation" ? "Le follicule libère son ovocyte, recueilli par la trompe. Il reste 14 jours avant les règles suivantes, quelle que soit la durée du cycle." : "Le corps jaune sécrète progestérone et œstrogènes : l'endomètre se prépare à la nidation. Sans fécondation, ils chutent et les règles reviennent.") + x0, on ? "" : "ok"); }
    drive(0); k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else if (joue){ av += dt * 2; if (av >= +L.value + 0.99) av = 1; dd.set(D.clamp(Math.floor(av), 1, +L.value)); } render(); }).play();
  }
});
})();
/* </v8 b5-c09-cycle> */

/* ---------- pilule ---------- */
function pilule2(forg){                 /* forg[i] = true si le comprimé du jour i (29 à 49) est oublié */
  var days = 84, taken = [], i;
  for (i = 1; i <= days; i++){ var pk = (i - 1) % 28; taken[i] = pk < 21 && !(forg[i]); }
  var F = 4, out = [], runMax = 0, run = 0, ov = -1;
  for (i = 1; i <= days; i++){
    if (taken[i]){ F = Math.max(4, F - 1.5); run = 0; } else { F += 1.3; run++; runMax = i >= 25 && i <= 60 ? Math.max(runMax, run) : runMax; }
    if (F >= 18 && ov < 0 && i >= 29 && i <= 70) ov = i;
    out.push([i, F]);
  }
  return {taken: taken, F: out, run: runMax, ov: ov};
}
SFA.sim({
  id: "b5-c09-pilule", ch: "c09", tag: "Contraception",
  titre: "La pilule combinée : pourquoi un oubli peut compter",
  resume: "Touche les comprimés pour les « oublier » : jours sans hormone, freinage de l'hypophyse et croissance du follicule.",
  but: "Voici la 2e plaquette (21 comprimés puis 7 jours de pause). Touche un comprimé pour l'oublier (ou utilise les réglages rapides), puis regarde les jours défiler : tant que les hormones de la pilule sont là, l'hypophyse est freinée et le follicule ne grandit pas. Défi : oublie 3 comprimés sans jamais dépasser 7 jours d'affilée sans hormone.",
  aRetenir: "La pilule apporte œstrogène et progestatif de synthèse : par rétrocontrôle négatif, FSH et LH restent bas, le follicule ne mûrit pas, il n'y a pas de pic de LH, donc pas d'ovulation ; la glaire cervicale est épaisse et l'endomètre mince. Ce qui compte, c'est la durée sans hormone : un oubli au début ou à la fin d'une plaquette allonge la pause et laisse un follicule croître.",
  piege: "La pilule n'agit pas seulement comme une « barrière » : elle empêche surtout l'ovulation. Cette simulation est pédagogique : les chiffres sont des illustrations, pas des règles. En cas d'oubli réel, il faut suivre la notice ou demander conseil à un médecin ou un pharmacien. La pilule ne protège pas des infections sexuellement transmissibles.",
  build: function(k, S){
    var c = k.canvas(560), pal = S.draw.palette, D = S.draw;
    var forg = {}, i;
    function preset(){ forg = {}; var mm = m.value, s0 = pos.value === "d" ? 29 : pos.value === "m" ? 36 : 49 - mm + 1; for (i = s0; i < s0 + mm && i <= 49; i++) forg[i] = true; }
    var m = k.slider("Comprimés oubliés (réglage rapide)", 0, 7, 1, 2, "", function(){ preset(); });
    var pos = k.seg("Où dans la plaquette ?", [["d", "début"], ["m", "milieu"], ["f", "fin"]], "d", function(){ preset(); });
    var ro = k.readouts(["Comprimés oubliés", "Jours sans hormone d'affilée", "Taille max du follicule", "Ovulation possible ?"]);
    var nt = k.note("", "");
    preset();
    var day = 22, an = 0, play = true, geo = {}, drag = false, rnd = B5.rng(3), Q = [];
    for (i = 0; i < 20; i++) Q.push({o: rnd(), u: rnd()});
    k.button("Lecture / pause des jours", function(){ play = !play; if (play && day >= 56.9) day = 22; }, true);
    k.button("Aucun oubli", function(){ forg = {}; });
    var lp = k.loop(function(dt){ an += dt; if (play){ day += dt * 2.5; if (day >= 56.99){ day = 56.99; play = false; } } k.redraw(); }); lp.play();
    c.cv.style.touchAction = "none";
    c.pointer(function(t, p){
      if (t === "down"){
        drag = false;
        if (geo.ax && p.y > geo.gy){ drag = true; }
        else if (geo.cs){ var col = Math.floor((p.x - geo.bx) / geo.cs), row = Math.floor((p.y - geo.by) / geo.cs); if (col >= 0 && col < 7 && row >= 0 && row < 3){ var d = 29 + row * 7 + col; forg[d] = !forg[d]; } }
      }
      if (drag && (t === "down" || t === "drag")){ day = B5.cl(geo.ax.ix(p.x), 22, 56.99); play = false; }
      if (t === "up") drag = false;
    });
    k.draw(function(){
      var r = pilule2(forg), nF = 0, d0 = Math.floor(day), Fd = r.F[d0 - 1][1] + (r.F[Math.min(83, d0)][1] - r.F[d0 - 1][1]) * (day - d0);
      for (i = 29; i <= 49; i++) if (forg[i]) nF++;
      var hormone = r.taken[d0], off = 0; for (i = d0; i >= 1 && !r.taken[i]; i--) off++;
      var block = hormone ? 1 : off <= 7 ? 0.6 : 0;
      c.clear(); var ctx = c.ctx, W = c.W, H = c.H, sh = 250;
      D.rrect(c, 6, 6, W - 12, sh, 12); ctx.fillStyle = "#f5f3f8"; ctx.fill();
      /* plaquette */
      var cs = Math.min(36, (W * 0.6 - 30) / 7), bx = 20, by = 46; geo.cs = cs; geo.bx = bx; geo.by = by;
      D.text(c, "2e plaquette", bx, 22, {align: "left", size: 11.5, color: pal.ink, weight: 900});
      D.rrect(c, bx - 8, by - 10, 7 * cs + 16, 4 * cs + 22, 10); var gm = ctx.createLinearGradient(0, by, 0, by + 4 * cs); gm.addColorStop(0, "#eef1f5"); gm.addColorStop(1, "#cfd6df"); ctx.fillStyle = gm; ctx.fill(); ctx.strokeStyle = "#9aa6b5"; ctx.lineWidth = 1.5; ctx.stroke();
      for (i = 0; i < 28; i++){
        var dd = 29 + i, col = i % 7, row = Math.floor(i / 7), X = bx + col * cs + cs / 2, Y = by + row * cs + cs / 2, rr = cs * 0.36;
        B5.circ(c, X, Y, rr + 2, "rgba(255,255,255,.7)", "#aeb8c5", 1);
        if (i < 21 && !forg[dd]){ var gp = ctx.createRadialGradient(X - rr * 0.3, Y - rr * 0.3, 1, X, Y, rr); gp.addColorStop(0, "#fff"); gp.addColorStop(1, dd < day ? "#e7b8c7" : "#f3c9d6"); ctx.fillStyle = gp; ctx.beginPath(); ctx.arc(X, Y, rr, 0, 6.283); ctx.fill(); ctx.strokeStyle = "#c27a95"; ctx.lineWidth = 1.2; ctx.stroke(); if (dd < day){ D.line(c, X - rr * 0.5, Y, X + rr * 0.5, Y, "rgba(120,60,80,.5)", 1.5); } }
        else if (i < 21){ B5.circ(c, X, Y, rr, "#fff", pal.red, 2); D.text(c, "✕", X, Y + 0.5, {size: Math.max(10, rr), color: pal.red, weight: 900}); }
        else { D.text(c, "–", X, Y, {size: 12, color: "#8a95a3", weight: 800}); }
        if (dd === d0) { ctx.strokeStyle = pal.ink; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.arc(X, Y, rr + 4, 0, 6.283); ctx.stroke(); }
      }
      D.text(c, "touche un comprimé pour l'oublier", bx - 4, by + 4 * cs + 22, {size: 9.5, color: pal.grey, weight: 800, align: "left"});
      /* hypophyse → ovaire */
      var rx0 = bx + 7 * cs + 22, rw = W - rx0 - 14, rcx = rx0 + rw / 2;
      ctx.fillStyle = "#f6c9d3"; ctx.strokeStyle = "#c27a8a"; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(rcx, 32, Math.min(56, rw / 2), 18, 0, Math.PI, 2 * Math.PI); ctx.fill(); ctx.stroke();
      B5.circ(c, rcx, 38, 7, "#e48aa2", "#9b2c4a", 1.6);
      D.text(c, "hypophyse", rcx, 55, {size: 10, color: "#9b2c4a", weight: 800});
      var oy = 184, fol = B5.cl(Fd, 4, 24);
      ctx.fillStyle = "#f6cdd4"; ctx.strokeStyle = "#c27a8a"; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(rcx, oy, Math.min(50, rw / 2 - 2), 30, 0, 0, 6.283); ctx.fill(); ctx.stroke();
      var frp = 3 + fol * 0.9; B5.circ(c, rcx + 8, oy - 2, frp, "rgba(255,248,225,.95)", fol >= 18 ? pal.red : "#c99a3a", 2); B5.circ(c, rcx + 8 + frp * 0.35, oy - 2 - frp * 0.2, 3, "#f4b6c2", "#9b2c4a", 1);
      D.text(c, "ovaire · follicule " + S.fmt(Fd, 0) + " mm", rcx, oy + 42, {size: 10, color: fol >= 18 ? pal.red : "#8a5a10", weight: 800});
      var nP = Math.round((1 - block) * 10 + (block < 1 ? 2 : 1));
      for (i = 0; i < nP; i++){ var f = (Q[i].o + an * 0.45) % 1, py = 60 + f * (oy - 40 - 60); if (block >= 1 && py > 96) continue; B5.circ(c, rcx - 14 + Q[i].u * 28, py, 3, i % 2 ? pal.teal : pal.blue, "#fff", 1); }
      D.text(c, "FSH, LH", rcx + Math.min(46, rw / 2 - 4), 82, {size: 9.5, color: pal.teal, weight: 800, align: "right"});
      if (block > 0){ D.rrect(c, rcx - Math.min(44, rw / 2 - 4), 104, 2 * Math.min(44, rw / 2 - 4), 10, 5); ctx.fillStyle = block >= 1 ? "rgba(192,50,29,.85)" : "rgba(192,50,29,.4)"; ctx.fill(); D.text(c, hormone ? "freinage par la pilule" : "freinage faiblit", rcx, 124, {size: 9.5, color: pal.red, weight: 800}); }
      else D.text(c, "hypophyse libérée !", rcx, 124, {size: 9.5, color: pal.red, weight: 800});
      D.label(c, (d0 < 29 ? "pause" : "jour " + (d0 - 28) + "/28") + (hormone ? " · hormone prise" : " · sans hormone : " + off + " j"), bx, by + 4 * cs + 42, {size: 10.5, color: hormone ? pal.green : pal.red, align: "left"});
      /* ---------- courbe ---------- */
      var gy = sh + 14; geo.gy = gy - 4; D.panel(c, 6, gy - 2, W - 12, H - gy - 2, {shadow: false, fill: "#fbfcfe"});
      var ax = D.axes(c, {x0: 22, x1: 57, y0: 0, y1: 24, xl: "jour (1 = début de la 1re plaquette) · glisse", stepX: 7, stepY: 6, t: gy + 40, b: 34, l: 40, r: 16}); geo.ax = ax;
      D.text(c, "follicule (mm)", 14, gy + 12, {size: 11, color: pal.grey, align: "left"});
      for (i = 22; i <= 56; i++){ ctx.fillStyle = r.taken[i] ? "rgba(36,119,90,.75)" : (i >= 29 && i <= 49 ? pal.red : "#c8ceda"); ctx.fillRect(ax.X(i) + 0.5, gy + 22, Math.max(1, ax.X(i + 1) - ax.X(i) - 1), 8); }
      D.text(c, "hormone prise", ax.R, gy + 12, {align: "right", size: 9.5, color: pal.green});
      ctx.fillStyle = "rgba(180,35,24,.08)"; ctx.fillRect(ax.L, ax.Y(24), ax.R - ax.L, ax.Y(18) - ax.Y(24));
      D.line(c, ax.L, ax.Y(18), ax.R, ax.Y(18), pal.red, 1.4, [5, 4]); D.text(c, "18 mm : ovulation possible", ax.R - 4, ax.Y(21), {align: "right", size: 10.5, color: pal.red});
      var pts = r.F.filter(function(p){ return p[0] >= 22 && p[0] <= 57; });
      B5.poly(c, ax, pts, "rgba(98,54,196,.25)", 2); B5.poly(c, ax, pts.filter(function(p){ return p[0] <= day; }).concat([[day, Fd]]), pal.violet, 3);
      D.line(c, ax.X(day), ax.T, ax.X(day), ax.B, pal.ink, 1.2, [4, 3]); D.dot(c, ax.X(day), ax.Y(Fd), 5, pal.violet);
      var mx = Math.max.apply(null, pts.filter(function(p){ return p[0] >= 29; }).map(function(p){ return p[1]; }));
      ro.set(0, String(nF)); ro.set(1, r.run + " j"); ro.set(2, S.fmt(mx, 1) + " mm"); ro.set(3, mx >= 18 ? "oui (dans ce modèle)" : "non");
      if (nF === 3 && r.run <= 7) nt.set("Défi réussi : 3 oublis, mais jamais plus de 7 jours d'affilée sans hormone. Les oublis loin de la pause sont les moins risqués ; ils restent des oublis (suivre la notice).", "ok");
      else if (r.run <= 7) nt.set("Pause de 7 jours maximum : le freinage hormonal est repris avant que le follicule ne mûrisse. Les règles de privation viennent de la chute d'hormones pendant la pause." + (nF !== 3 ? " Défi : oublie exactement 3 comprimés en restant à 7 jours maximum." : ""), "ok");
      else if (mx >= 18) nt.set(r.run + " jours sans hormone : le follicule atteint " + S.fmt(mx, 1) + " mm dans ce modèle, une ovulation devient possible. En pratique, un oubli demande de suivre la notice (comprimé à prendre dès que possible, précautions supplémentaires) et parfois la contraception d'urgence.", "warn");
      else nt.set(r.run + " jours sans hormone d'affilée (au lieu de 7 au maximum) : les oublis collés à la pause l'allongent. Le follicule grandit jusqu'à " + S.fmt(mx, 1) + " mm : risque non négligeable. Demande conseil (notice, pharmacien).", "warn");
    });
  }
});

/* ---------- fenêtre de fertilité ---------- */
var CONC = {"-5": 0.10, "-4": 0.16, "-3": 0.14, "-2": 0.27, "-1": 0.31, "0": 0.33};
var EVT = [[0, "Ovulation : l'ovocyte II quitte l'ovaire et entre dans la trompe"], [0.5, "Fécondation dans l'ampoule de la trompe : le zygote a 46 chromosomes"], [1.5, "1ʳᵉ division : 2 cellules (segmentation)"], [3, "Morula (≈ 16 cellules), qui arrive dans l'utérus"], [5, "Blastocyste (≈ 100 cellules) : le massif embryonnaire et le trophoblaste se distinguent"], [7, "Nidation : le blastocyste s'implante dans l'endomètre"], [10, "Nidation terminée : sécrétion d'hCG (détectable dans le sang)"]];
SFA.sim({
  id: "b5-c09-fenetre", ch: "c09", tag: "Calendrier",
  titre: "La fenêtre de fertilité : quels jours risquent une fécondation ?",
  resume: "Durée du cycle et jour du rapport → probabilité de conception ; jours suivant l'ovulation.",
  but: "Touche un jour du calendrier pour y placer un rapport non protégé (ou utilise le curseur) et change la durée du cycle : lis la probabilité de conception et repère la fenêtre fertile (6 jours). Déplace ensuite le curseur du temps après l'ovulation pour suivre le trajet de l'embryon, de la fécondation à la nidation.",
  aRetenir: "L'ovocyte reste fécondable environ 12 à 24 h, mais les spermatozoïdes peuvent survivre jusqu'à 5 jours dans les voies génitales féminines : la fenêtre fertile compte donc les 5 jours avant l'ovulation et le jour de l'ovulation. Fécondation (dans la trompe) et nidation (dans l'utérus, vers 6 à 10 jours) sont deux événements différents.",
  piege: "Fécondation et nidation ne sont pas la même chose ; l'ovulation n'est pas le 14e jour de tous les cycles ; et la méthode du calendrier (ou « Ogino ») est peu fiable comme contraception parce que le jour de l'ovulation varie d'un cycle à l'autre. Probabilités : ordre de grandeur d'études d'observation (couples cherchant une grossesse).",
  build: function(k, S){
    var c = k.canvas(470), pal = S.draw.palette, D = S.draw;
    var L = k.slider("Durée du cycle", 21, 35, 1, 28, "jours");
    var d = k.slider("Jour du rapport", 1, 35, 1, 12, "");
    var t = k.slider("Temps écoulé depuis l'ovulation", 0, 10, 0.5, 0, "jours");
    var ro = k.readouts(["Jour de l'ovulation", "Fenêtre fertile", "Probabilité de conception (ce jour)", "Étape"]);
    var nt = k.note("", "");
    var geo = {};
    c.cv.style.touchAction = "none";
    c.pointer(function(ty, p){ if (ty !== "down" || !geo.cells) return; geo.cells.forEach(function(q){ if (p.x >= q.x && p.x <= q.x + q.w && p.y >= q.y && p.y <= q.y + q.h){ d.set(q.d); k.redraw(); } }); });
    k.draw(function(){
      var l = L.value, o = l - 14, dj = Math.min(d.value, l), rel = dj - o;
      c.clear(); var ctx = c.ctx, W = c.W, H = c.H;
      /* ---------- calendrier ---------- */
      var cols = 7, rows = Math.ceil(l / cols), gap = 4, cw = (W - 32 - gap * 6) / cols, chh = 36, top = 62;
      D.rrect(c, 8, 8, W - 16, top + rows * (chh + gap) + 10, 12); ctx.fillStyle = "#faf8fd"; ctx.fill();
      D.text(c, "Cycle de " + l + " jours · touche un jour pour y placer le rapport", 18, 24, {align: "left", size: 12, color: pal.ink, weight: 800});
      geo.cells = [];
      for (var i = 1; i <= l; i++){
        var r = i - o, p = CONC[String(r)] || 0, col = (i - 1) % cols, row = Math.floor((i - 1) / cols), x = 16 + col * (cw + gap), y = top + row * (chh + gap);
        geo.cells.push({x: x, y: y, w: cw, h: chh, d: i});
        D.rrect(c, x, y, cw, chh, 8); ctx.fillStyle = p > 0 ? D.tint(pal.violet, .12 + 2.0 * p) : (i <= 5 ? "#fde9e6" : "#f1f3f7"); ctx.fill();
        if (i === dj){ ctx.strokeStyle = pal.red; ctx.lineWidth = 3; ctx.stroke(); }
        else if (p > 0){ ctx.strokeStyle = "rgba(98,54,196,.5)"; ctx.lineWidth = 1.2; ctx.stroke(); }
        D.text(c, i, x + 9, y + 11, {size: 10.5, color: p > .2 ? "#fff" : pal.grey, weight: 800, align: "left"});
        if (p > 0) D.text(c, S.fmt(p * 100, 0) + " %", x + cw / 2, y + chh - 11, {size: 11, color: p > .2 ? "#fff" : pal.violet, weight: 900});
        else if (i <= 5) D.text(c, "règles", x + cw / 2, y + chh - 11, {size: 10, color: pal.red, weight: 700});
        if (i === o){ B5.circ(c, x + cw - 11, y + 11, 6, "#fff", pal.green, 2.5); }
        if (i === dj){ B5.circ(c, x + cw - 11, y + 11, 5, pal.red); }
      }
      var ly = top + rows * (chh + gap) - 2;
      B5.circ(c, 24, 42, 5, "#fff", pal.green, 2.5); D.text(c, "ovulation", 34, 42, {align: "left", size: 11, color: pal.ink, weight: 700}); B5.circ(c, 104, 42, 5, pal.red); D.text(c, "rapport choisi", 114, 42, {align: "left", size: 11, color: pal.ink, weight: 700}); D.text(c, "% = chance de conception", W - 18, 42, {align: "right", size: 11, color: pal.violet, weight: 700});
      /* ---------- trajet de l'embryon ---------- */
      var sy = ly + 28, sh = H - sy - 8;
      D.rrect(c, 8, sy, W - 16, sh, 12); ctx.fillStyle = "#fdf4f2"; ctx.fill();
      D.text(c, "Après l'ovulation : jour " + S.fmt(t.value, t.value % 1 ? 1 : 0), 18, sy + 16, {align: "left", size: 12, color: pal.ink, weight: 800});
      var x0 = 40, x1 = W - 34, yc = sy + sh * .56;
      /* trompe */
      ctx.lineCap = "round"; ctx.strokeStyle = "#e8a99e"; ctx.lineWidth = 26; ctx.beginPath(); ctx.moveTo(x0, yc); ctx.bezierCurveTo(x0 + (x1 - x0) * .3, yc - 22, x0 + (x1 - x0) * .5, yc + 22, x0 + (x1 - x0) * .62, yc); ctx.stroke();
      ctx.strokeStyle = "#fbe4df"; ctx.lineWidth = 18; ctx.stroke();
      /* utérus */
      var ux = x0 + (x1 - x0) * .62, uw = x1 - ux + 12; D.rrect(c, ux, yc - sh * .3, uw, sh * .6, 24); ctx.fillStyle = "#fbe4df"; ctx.fill(); ctx.strokeStyle = "#e8a99e"; ctx.lineWidth = 3; ctx.stroke();
      D.rrect(c, ux + 6, yc + sh * .2, uw - 12, 9, 4); ctx.fillStyle = "#e08a7a"; ctx.fill();
      D.text(c, "endomètre", ux + uw / 2, yc + sh * .2 + 21, {size: 10, color: "#a5463a", weight: 700});
      D.text(c, "trompe", x0 + 24, yc - 24, {size: 10.5, color: "#a5463a", weight: 800}); D.text(c, "utérus", ux + uw / 2, yc - sh * .3 - 9, {size: 10.5, color: "#a5463a", weight: 800});
      var ticks = [[0, "ovulation"], [0.5, "fécond."], [1.5, "2 cell."], [3, "morula"], [5, "blastocyste"], [7, "nidation"]];
      function px(tt){ return x0 + 14 + (ux + uw * .4 - x0 - 14) * Math.min(1, tt / 7); }
      ticks.forEach(function(e){ var xx = px(e[0]); D.line(c, xx, yc + 22, xx, yc + 30, pal.grey, 1.2); if (e[0] === 0.5 || e[0] === 1.5) return; D.text(c, "J" + e[0], xx, yc + 40, {size: 9.5, color: pal.grey, weight: 700}); });
      var tv = t.value, xe = px(tv), ye = tv >= 7 ? yc + sh * .2 - 10 : yc + Math.sin(tv * 1.1) * 3;
      /* spermatozoïdes près de l'ampoule avant J1 */
      if (tv < 1){ for (var q = 0; q < 6; q++){ var sx = x0 + 22 + q * 12, sy2 = yc + (q % 2 ? 7 : -7); ctx.strokeStyle = pal.violet; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(sx, sy2); ctx.lineTo(sx - 9, sy2 + 3); ctx.stroke(); B5.circ(c, sx, sy2, 2.2, pal.violet); } }
      /* embryon : dessin selon le stade */
      var R = 11;
      D.glow(c, xe, ye, 40, pal.amber, .4);
      if (tv < 0.5){ B5.circ(c, xe, ye, R, "#fff1ef", pal.red, 2); B5.circ(c, xe, ye, 4, "#f2b8ad"); }
      else if (tv < 1.5){ B5.circ(c, xe, ye, R, "#fff1ef", pal.red, 2); B5.circ(c, xe - 3.5, ye, 3.2, "#c9a7e8"); B5.circ(c, xe + 3.5, ye, 3.2, "#9bb8dd"); }
      else if (tv < 3){ [[-5, 0], [5, 0]].forEach(function(o2){ B5.circ(c, xe + o2[0] * 1.3, ye, 8, "#fff1ef", pal.red, 2); }); }
      else if (tv < 5){ B5.circ(c, xe, ye, R + 3, "#fff1ef", pal.red, 2); for (q = 0; q < 9; q++){ B5.circ(c, xe + Math.cos(q * 2.4) * (3 + q * .9), ye + Math.sin(q * 2.4) * (3 + q * .9), 3.2, "#f6c8bd", "#c9695b", 1); } }
      else if (tv < 7){ B5.circ(c, xe, ye, R + 5, "#e9f4fb", pal.red, 2); B5.circ(c, xe - 3, ye - 2, 6, "#f0a79b", "#c9695b", 1.5); D.text(c, "massif embryonnaire", xe, ye - R - 14, {size: 9.5, color: "#a5463a", weight: 700}); }
      else { B5.circ(c, xe, ye, R + 4, "#e9f4fb", pal.red, 2); B5.circ(c, xe, ye - 3, 6, "#f0a79b", "#c9695b", 1.5); ctx.fillStyle = "#b3392b"; ctx.fillRect(xe - 18, ye + R + 1, 36, 5); }
      var p0 = CONC[String(rel)] || 0, ev = EVT[0];
      EVT.forEach(function(e){ if (t.value >= e[0]) ev = e; });
      D.text(c, ev[1].split(":")[0], W / 2, sy + sh - 12, {size: 11.5, color: pal.ink, weight: 800});
      ro.set(0, "jour " + o); ro.set(1, "jours " + (o - 5) + " à " + o); ro.set(2, p0 > 0 ? S.fmt(p0 * 100, 0) + " %" : "≈ 0 %"); ro.set(3, ev[1]);
      nt.set(p0 > 0 ? "Rapport " + (rel < 0 ? Math.abs(rel) + " jour" + (rel < -1 ? "s" : "") + " avant" : "le jour de") + " l'ovulation : environ " + S.fmt(p0 * 100, 0) + " % de chances de conception pour ce rapport (ordre de grandeur). Un rapport 2 jours avant l'ovulation est le plus favorable avec celui de la veille et du jour même." : "Hors de la fenêtre fertile : la probabilité de conception est très faible dans ce modèle, mais l'estimation du jour d'ovulation reste incertaine d'un cycle à l'autre.", p0 > 0 ? "ok" : "warn");
    });
  }
});

/* ---------- test de grossesse ---------- */
function hcg(d){ return d < 8 ? 0 : Math.min(1e5, 4 * Math.pow(2, (d - 9) / 1.8)); }
SFA.sim({
  id: "b5-c09-hcg", ch: "c09", tag: "Biologie médicale",
  titre: "Test de grossesse : l'hCG double tous les 2 jours",
  resume: "Nidation, sécrétion d'hCG par le trophoblaste, corps jaune maintenu ; test urinaire positif ou non.",
  but: "Glisse le jour après l'ovulation sur le graphique : suis le blastocyste jusqu'à la nidation, puis l'hCG sécrétée par le trophoblaste qui maintient le corps jaune. Choisis la sensibilité du test et appuie sur « Faire le test » pour voir l'urine migrer sur la bandelette. Défi : trouve le premier jour où ce test devient positif.",
  aRetenir: "L'hCG est sécrétée par le trophoblaste de l'embryon après la nidation. Elle augmente d'environ le double tous les 2 jours au début : on la détecte dans le sang vers 8 à 10 jours après l'ovulation, et dans l'urine par un test dès le jour du retard de règles (seuil ≈ 25 mUI/mL). Elle maintient le corps jaune, qui continue de sécréter la progestérone.",
  piege: "Un test négatif très tôt ne prouve pas l'absence de grossesse (faux négatif) : l'hCG n'a pas encore atteint le seuil. Un test positif doit être confirmé par un médecin. Courbe : moyenne théorique, la variation individuelle est grande.",
  build: function(k, S){
    var c = k.canvas(560), pal = S.draw.palette, D = S.draw;
    var d = k.slider("Jours après l'ovulation", 0, 42, 1, 6, "j", function(){ mig = -1; });
    var th = k.seg("Sensibilité du test", [["10", "10 mUI/mL"], ["25", "25 mUI/mL"], ["50", "50 mUI/mL"]], "25", function(){ mig = -1; });
    var ro = k.readouts(["hCG estimée", "Test", "Semaines d'aménorrhée (SA)", "Corps jaune"]);
    var nt = k.note("", "");
    var an = 0, mig = -1, geo = {}, drag = false, rnd = B5.rng(8), Q = [], i;
    for (i = 0; i < 30; i++) Q.push({o: rnd(), u: rnd()});
    k.button("Faire le test ce jour-là", function(){ mig = 0; }, true);
    var lp = k.loop(function(dt){ an += dt; if (mig >= 0 && mig < 1) mig = Math.min(1, mig + dt / 2.2); k.redraw(); }); lp.play();
    c.cv.style.touchAction = "none";
    c.pointer(function(t, p){
      if (t === "down") drag = geo.ax && p.y > geo.gy;
      if (drag && (t === "down" || t === "drag")){ var v = B5.cl(Math.round(geo.ax.ix(p.x)), 0, 42); if (v !== d.value){ d.set(v); mig = -1; } }
      if (t === "up") drag = false;
    });
    k.draw(function(){
      var T = parseInt(th.value, 10), dd = d.value, h = hcg(dd), pos = h >= T, first = null, j;
      for (j = 8; j <= 42; j++) if (hcg(j) >= T){ first = j; break; }
      c.clear(); var ctx = c.ctx, W = c.W, H = c.H, sh = 250;
      D.rrect(c, 6, 6, W - 12, sh, 12); ctx.fillStyle = "#f8f3f5"; ctx.fill();
      /* utérus, trompe, ovaire */
      var bw = Math.min(110, W * 0.28), bx = W - bw - 18, sw = Math.min(W - 150, 330), ux = 16 + sw * 0.45, uy = 120, uw = sw * 0.27;
      ctx.fillStyle = "#e9a7b4"; ctx.strokeStyle = "#a94f63"; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(ux - uw, uy - 60); ctx.quadraticCurveTo(ux, uy - 78, ux + uw, uy - 60); ctx.quadraticCurveTo(ux + uw * 1.05, uy + 30, ux + 16, uy + 92); ctx.lineTo(ux - 16, uy + 92); ctx.quadraticCurveTo(ux - uw * 1.05, uy + 30, ux - uw, uy - 60); ctx.closePath(); ctx.fill(); ctx.stroke();
      var endo = 0.55 + 0.45 * B5.cl(dd / 7, 0, 1);
      ctx.fillStyle = "#f6d1d8"; ctx.beginPath(); ctx.moveTo(ux - uw * 0.62, uy - 48); ctx.quadraticCurveTo(ux, uy - 56, ux + uw * 0.62, uy - 48); ctx.quadraticCurveTo(ux + uw * 0.55, uy + 20, ux + 6, uy + 70); ctx.lineTo(ux - 6, uy + 70); ctx.quadraticCurveTo(ux - uw * 0.55, uy + 20, ux - uw * 0.62, uy - 48); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#fff4f6"; var cw = uw * (0.62 - 0.3 * endo); ctx.beginPath(); ctx.moveTo(ux - cw, uy - 40); ctx.quadraticCurveTo(ux, uy - 46, ux + cw, uy - 40); ctx.quadraticCurveTo(ux + cw * 0.8, uy + 20, ux + 2, uy + 64); ctx.lineTo(ux - 2, uy + 64); ctx.quadraticCurveTo(ux - cw * 0.8, uy + 20, ux - cw, uy - 40); ctx.closePath(); ctx.fill();
      D.text(c, "utérus · endomètre", ux, uy + 104, {size: 9.5, color: "#a94f63", weight: 800});
      /* trompe droite + ovaire avec corps jaune */
      var tx0 = ux + uw, ty0 = uy - 58, ox = Math.min(bx - 34, ux + uw + 50), oy = uy - 24;
      ctx.strokeStyle = "#d48a9c"; ctx.lineWidth = 9; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(tx0 - 6, ty0); ctx.quadraticCurveTo(ox - 10, ty0 - 34, ox + 6, oy - 26); ctx.stroke();
      ctx.strokeStyle = "#f6d1d8"; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(tx0 - 6, ty0); ctx.quadraticCurveTo(ox - 10, ty0 - 34, ox + 6, oy - 26); ctx.stroke();
      ctx.fillStyle = "#f6cdd4"; ctx.strokeStyle = "#c27a8a"; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(ox, oy, 26, 17, 0.3, 0, 6.283); ctx.fill(); ctx.stroke();
      var cjAlive = dd < 12 || h >= 3, cjR = cjAlive ? 9 + Math.min(4, dd / 6) : Math.max(3, 9 - (dd - 12) * 0.8);
      B5.circ(c, ox + 4, oy - 2, cjR, cjAlive ? "#f2c94c" : "#d8cfb8", cjAlive ? "#b58a10" : "#9a9280", 1.6);
      D.text(c, "corps jaune", ox, oy + 28, {size: 9.5, color: "#8a6508", weight: 800});
      if (cjAlive && dd >= 8){ for (i = 0; i < 4; i++){ var fp = (Q[i].o + an * 0.5) % 1; B5.circ(c, ox - 6 - fp * (ox - ux - 18), oy + 6 + fp * 40, 2.6, pal.amber); } D.text(c, "progestérone", (ox + ux) / 2 + 8, oy + 52, {size: 9, color: pal.amber, weight: 800}); }
      /* l'embryon : trajet, nidation, trophoblaste */
      var ex, ey, er;
      if (dd < 5){ var f = dd / 5, u = 1 - f; ex = u * u * (ox + 6) + 2 * u * f * (ox - 10) + f * f * (tx0 - 6); ey = u * u * (oy - 26) + 2 * u * f * (ty0 - 34) + f * f * ty0; er = 4 + dd * 0.4; }
      else if (dd < 7){ var f2 = (dd - 5) / 2; ex = tx0 - 6 - f2 * (tx0 - 6 - ux - cw * 0.5); ey = ty0 + f2 * 34; er = 6; }
      else { ex = ux + cw * 0.55; ey = uy - 20; er = 6 + Math.min(14, (dd - 7) * 0.5); }
      if (dd >= 7){ ctx.fillStyle = "rgba(196,58,122,.35)"; ctx.beginPath(); ctx.arc(ex + er * 0.4, ey, er + 6, -1.2, 1.2); ctx.fill(); }
      B5.circ(c, ex, ey, er, "#fff6e6", "#c43a7a", 2); B5.circ(c, ex - er * 0.35, ey, er * 0.45, "#e6a7c3");
      var lab = dd === 0 ? "ovocyte fécondé" : dd < 3 ? "segmentation" : dd < 5 ? "morula" : dd < 7 ? "blastocyste" : dd < 10 ? "nidation" : "embryon + trophoblaste";
      D.label(c, lab, Math.min(Math.max(ex, 60), W - 190), ey - er - 14, {size: 10, color: "#c43a7a"});
      var nh = h > 0 ? Math.min(18, Math.round(Math.log10(h + 1) * 4)) : 0;
      for (i = 0; i < nh; i++){ var q = Q[i + 6], fh = (q.o + an * 0.4) % 1; var hx = ex + er + fh * (ox - ex - er - 20), hy = ey + Math.sin(fh * 3.14) * -24 + (q.u - 0.5) * 16; ctx.fillStyle = pal.violet; ctx.save(); ctx.translate(hx, hy); ctx.rotate(an + i); ctx.fillRect(-2.5, -2.5, 5, 5); ctx.restore(); }
      if (nh) D.text(c, "hCG", (ex + ox) / 2, ey - 36, {size: 10.5, color: pal.violet, weight: 900});
      D.label(c, "J" + dd + " après l'ovulation", 16, 22, {align: "left", size: 10.5, color: pal.ink});
      /* bandelette de test */
      var by = 24, bh = 212;
      D.rrect(c, bx, by, bw, bh, 18); ctx.fillStyle = "#fdfdfd"; ctx.fill(); ctx.strokeStyle = "#8a95a3"; ctx.lineWidth = 1.5; ctx.stroke();
      var wx = bx + bw * 0.3, ww = bw * 0.4, wy = by + 40, wh = 110;
      D.rrect(c, wx, wy, ww, wh, 6); ctx.fillStyle = "#f4f6f9"; ctx.fill(); ctx.strokeStyle = "#aeb8c5"; ctx.stroke();
      var fill = mig < 0 ? 0 : mig; if (fill > 0){ ctx.fillStyle = "rgba(244,197,66,.22)"; ctx.fillRect(wx + 2, wy + wh - 2 - (wh - 4) * fill, ww - 4, (wh - 4) * fill); }
      var yT = wy + wh * 0.62, yC = wy + wh * 0.25;
      if (fill > 0.5){ ctx.fillStyle = "#c2185b"; ctx.fillRect(wx + 4, yC - 3, ww - 8, 6); }
      if (fill > 0.85 && pos){ ctx.globalAlpha = Math.min(1, 0.25 + 0.75 * Math.log10(h / T + 1) / 2) * Math.min(1, (fill - 0.85) / 0.15); ctx.fillStyle = "#c2185b"; ctx.fillRect(wx + 4, yT - 3, ww - 8, 6); ctx.globalAlpha = 1; }
      D.text(c, "C", wx - 10, yC, {size: 11, color: pal.grey}); D.text(c, "T", wx - 10, yT, {size: 11, color: pal.grey});
      D.rrect(c, bx + bw / 2 - 12, by + bh - 34, 24, 22, 6); ctx.fillStyle = "#e3e7ed"; ctx.fill();
      D.text(c, "urine ↑", bx + bw / 2, by + bh - 46, {size: 9.5, color: pal.grey, weight: 800});
      D.text(c, mig < 0 ? "« Faire le test »" : fill < 1 ? "migration…" : pos ? "POSITIF" : "négatif", bx + bw / 2, by + 20, {size: mig >= 1 ? 12 : 10, color: mig >= 1 ? (pos ? pal.red : pal.grey) : pal.grey, weight: 900});
      /* ---------- courbe ---------- */
      var gy = sh + 14; geo.gy = gy - 4; D.panel(c, 6, gy - 2, W - 12, H - gy - 2, {shadow: false, fill: "#fbfcfe"});
      var ax = D.axes(c, {x0: 0, x1: 42, y0: 0, y1: 5.5, xl: "jours après l'ovulation · glisse", stepX: 7, stepY: 1, t: gy + 24, b: 34, l: 40, r: 16}); geo.ax = ax;
      D.text(c, "log₁₀ hCG (mUI/mL)", 14, gy + 12, {size: 11, color: pal.grey, align: "left"});
      ctx.fillStyle = "rgba(196,58,122,.08)"; ctx.fillRect(ax.X(7), ax.T, ax.X(10) - ax.X(7), ax.B - ax.T); D.text(c, "nidation", ax.X(8.5), ax.B - 10, {size: 9.5, color: "#c43a7a"});
      var pts = []; for (var x = 8; x <= 42; x += 0.5) pts.push([x, Math.log10(Math.max(1, hcg(x)))]);
      B5.poly(c, ax, pts, pal.violet, 2.8);
      D.line(c, ax.L, ax.Y(Math.log10(T)), ax.R, ax.Y(Math.log10(T)), pal.red, 1.5, [5, 4]); D.label(c, "seuil du test " + T, ax.R - 4, ax.Y(Math.log10(T)) + 12, {align: "right", size: 10, color: pal.red});
      D.line(c, ax.X(14), ax.T, ax.X(14), ax.B, pal.green, 1.2, [3, 4]); D.text(c, "règles attendues", ax.X(14) + 4, ax.T + 10, {align: "left", size: 10, color: pal.green});
      D.line(c, ax.X(dd), ax.T, ax.X(dd), ax.B, pal.ink, 1.3, [5, 4]);
      D.dot(c, ax.X(dd), ax.Y(Math.log10(Math.max(1, h))), 6, pos ? pal.red : pal.violet);
      ro.set(0, h > 0 ? S.fmt(h, h < 10 ? 1 : 0) + " mUI/mL" : "indétectable (avant nidation)"); ro.set(1, mig >= 1 ? (pos ? "positif" : "négatif") : "pas encore fait"); ro.set(2, S.fmt((14 + dd) / 7, 1) + " SA (cycle de 28 j)"); ro.set(3, dd < 12 ? "actif (cycle normal)" : cjAlive ? "maintenu par l'hCG" : "régresse");
      if (dd === first) nt.set("Défi réussi : avec un test à " + T + " mUI/mL, le premier jour positif est J" + first + " après l'ovulation" + (first > 14 ? ", soit " + (first - 14) + " jour(s) après le retard de règles." : first < 14 ? ", " + (14 - first) + " jour(s) avant les règles attendues : test très sensible." : ", le jour des règles attendues."), "ok");
      else if (dd < 8) nt.set("Avant la nidation, il n'y a pas d'hCG : un test est forcément négatif, même en cas de fécondation. Défi : trouve le premier jour positif.", "warn");
      else if (!pos) nt.set("hCG (" + S.fmt(h, 1) + " mUI/mL) encore sous le seuil : faux négatif possible. Refaire 2 à 3 jours plus tard.", "warn");
      else nt.set("hCG ≥ seuil : la bande T apparaît. " + (first !== null && dd > first ? "Mais ce n'est pas le premier jour positif : recule." : ""), "ok");
    });
  }
});
})();
