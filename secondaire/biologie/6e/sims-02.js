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
/* Chapitre 2 · Dihybridisme et indépendance des gènes */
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
(function(){
var B = window.B6;
function sortG(a, b){ return a <= b ? a + b : b + a; }
function frac(n, d){ var g = B.gcd(n, d) || 1; n /= g; d /= g; return d === 1 ? String(n) : n + "/" + d; }

/* <v8 b6-c02-dihybride> */
(function(){
var D = SFA.LX8;
/* refonte vague 8 (31/12/2026) : pois de deux parents ; les gamètes se rencontrent dans l'échiquier, puis des centaines de graines tombent dans quatre bocaux */
var TAU = 6.28319, NOM = ["rond jaune", "rond vert", "ridé jaune", "ridé vert"], P1 = "#1a5fa8", P2 = "#a8431f";
function hasard(s){ var a = s >>> 0; return function(){ a = (a + 0x6D2B79F5) >>> 0; var t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
/* graine de pois en volume ; q = 0 rond jaune, 1 rond vert, 2 ridé jaune, 3 ridé vert */
function pois(ctx, x, y, r, q, o){ o = o || {}; if (r <= 0) return; var dk = D.dk(ctx), V = q % 2, R = q > 1, C = V ? ["#dff3c4", "#86c55e", "#3f7f2d", "#2c5f20"] : ["#fff6c4", "#f2cd45", "#bf8d12", "#8f6608"], i, a, z;
  D.raw(ctx, function(){ ctx.save(); if (o.al != null) ctx.globalAlpha *= o.al; var g0 = ctx.globalAlpha; ctx.translate(x, y); if (o.a) ctx.rotate(o.a);
    function forme(){ ctx.beginPath(); if (!R) ctx.arc(0, 0, r, 0, TAU); else for (i = 0; i <= 48; i++){ a = i / 48 * TAU; z = r * (0.95 + 0.055 * Math.sin(5 * a + 0.8) + 0.05 * Math.sin(8 * a + 2.1)); if (i) ctx.lineTo(z * Math.cos(a), z * 0.94 * Math.sin(a)); else ctx.moveTo(z * Math.cos(a), z * 0.94 * Math.sin(a)); } ctx.closePath(); }
    ctx.save(); if (!dk && r > 7 && !o.mini){ ctx.shadowColor = "rgba(50,45,20,.32)"; ctx.shadowBlur = r * 0.34; ctx.shadowOffsetY = r * 0.16; } forme(); ctx.fillStyle = D.rad(ctx, -r * 0.34, -r * 0.4, r * 0.04, r * 1.45, [[0, C[0]], [0.42, C[1]], [1, C[2]]]); ctx.fill(); ctx.restore();
    if (R){ ctx.save(); forme(); ctx.clip(); ctx.lineCap = "round"; [[-0.75, -0.25, -0.2, -0.55, 0.35, -0.3], [-0.5, 0.2, 0, -0.1, 0.62, 0.12], [-0.6, 0.6, -0.1, 0.32, 0.3, 0.62], [0.1, -0.85, 0.3, -0.5, 0.75, -0.42], [-0.15, 0.1, -0.02, 0.35, -0.12, 0.55]].forEach(function(p, j){ if (o.mini && j > 2) return; [[0, C[3], 0.13, 0.62], [0.075, C[0], 0.07, 0.75]].forEach(function(s){ ctx.globalAlpha = g0 * s[3]; ctx.strokeStyle = s[1]; ctx.lineWidth = Math.max(0.5, r * s[2]); ctx.beginPath(); ctx.moveTo(p[0] * r, (p[1] + s[0]) * r); ctx.quadraticCurveTo(p[2] * r, (p[3] + s[0]) * r, p[4] * r, (p[5] + s[0]) * r); ctx.stroke(); }); }); ctx.restore(); }
    else if (r > 5){ ctx.save(); ctx.fillStyle = "rgba(255,255,255,.62)"; ctx.beginPath(); ctx.ellipse(-r * 0.36, -r * 0.44, r * 0.24, r * 0.14, -0.7, 0, TAU); ctx.fill(); ctx.restore(); }
    forme(); ctx.strokeStyle = D.rgba(C[3], 0.75); ctx.lineWidth = Math.max(0.6, r * 0.045); ctx.stroke(); ctx.restore(); }); }
var SPR = {}; function mini(ctx, x, y, r, q){ var dk = D.dk(ctx), z = Math.round(r * 4) / 4, key = q + "|" + z + "|" + dk, S0 = SPR[key], e = 4; if (!S0){ S0 = SPR[key] = document.createElement("canvas"); S0.width = S0.height = Math.ceil(z * 2.6 * e); var g = S0.getContext("2d"); g.scale(e, e); pois(g, z * 1.3, z * 1.3, z, q, {mini: true}); } ctx.drawImage(S0, x - z * 1.3, y - z * 1.3, z * 2.6, z * 2.6); }
/* gamète : cellule avec un allèle de chaque gène */
function gamete(ctx, x, y, r, t, col, al, s){ if (!(al > 0.01)) return; var dk = D.dk(ctx), cn = D.nt(ctx, col); ctx.save(); ctx.globalAlpha *= al; D.raw(ctx, function(){ ctx.save(); if (!dk){ ctx.shadowColor = "rgba(30,45,75,.22)"; ctx.shadowBlur = 5; ctx.shadowOffsetY = 2; } D.disc(ctx, x, y, r, D.rad(ctx, x - r * 0.35, y - r * 0.4, r * 0.05, r * 1.4, dk ? [[0, "#33496b"], [1, "#1a2942"]] : [[0, "#ffffff"], [1, D.mix("#ffffff", col, 0.24)]])); ctx.restore(); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.strokeStyle = cn; ctx.lineWidth = 2; ctx.stroke(); }); D.T(ctx, t, x, y + 0.5, {s: s, w: 800, c: col}); ctx.restore(); }

SFA.sim({
  id: "b6-c02-dihybride", ch: "c02", tag: "Classique",
  titre: "Croisement dihybride : d'où vient 9 : 3 : 3 : 1 ?",
  resume: "Les gamètes des deux parents se rencontrent dans l'échiquier, puis des centaines de graines de pois tombent dans quatre bocaux : 9 : 3 : 3 : 1.",
  but: "Chez le pois, rond (A) domine ridé (a) et jaune (B) domine vert (b). Choisis les génotypes des parents : les gamètes se rencontrent dans les 16 cases, puis les graines tombent, chacune d'une case tirée au hasard. Clique une case pour revoir sa rencontre, clique un bocal pour retrouver les cases qui le remplissent.",
  aRetenir: "Un dihybride AaBb produit 4 types de gamètes en proportions égales (AB, Ab, aB, ab), car les deux gènes, situés sur des chromosomes différents, se séparent indépendamment. AaBb × AaBb donne 9 : 3 : 3 : 1 ; AaBb × aabb (croisement-test) donne 1 : 1 : 1 : 1.",
  piege: "Un gamète ne contient qu'un allèle de chaque gène : AB, Ab, aB ou ab, jamais « Aa » ni « AaBb ». Et 9 : 3 : 3 : 1 suppose des gènes indépendants ; c'est une proportion attendue : un tirage réel s'en approche, surtout quand il y a beaucoup de descendants.",
  build: function(k, S){
    var c = k.canvas(620, {studio: true}), V = D.view(c, 620), tick = D.clock(), TF = 26.5, G = {}, st = {T: 0, fill: 0, nf: 0, U: [], par: 0, gam: 1, hi: -1, sel: -1, k: 0, v: 0, over: -1, lig: 1};
    var gl = ["AaBb", "AABB", "AABb", "AaBB", "AAbb", "aaBB", "Aabb", "aaBb", "aabb"];
    var p1 = k.select("Parent 1", gl, "AaBb", refait), p2 = k.select("Parent 2", gl, "AaBb", refait);
    var sn = k.slider("Graines récoltées", 16, 640, 16, 320, "", function(){ stop(); });
    var sh = k.select("Surligner un phénotype", [["-1", "(aucun)"], ["0", "rond jaune (A–B–)"], ["1", "rond vert (A–bb)"], ["2", "ridé jaune (aaB–)"], ["3", "ridé vert (aabb)"]], "-1", function(v){ stop(); st.hi = +v; st.sel = -1; st.v = 1; });
    k.button("Nouvelle récolte", function(){ stop(); st.U = tirage(Math.random); st.nf = 0; }, true);
    var demo = D.demo(k, start), ro = k.readouts(["Rapport attendu", "Observé (sur 16)", "Gamètes du parent 1", "Gamètes du parent 2"]), nt = D.note(k);
    function tirage(f){ var U = [], i; for (i = 0; i < 640; i++) U.push(Math.floor(f() * 16)); return U; }
    function stop(){ if (demo.on){ demo.stop(); st.par = 0; st.gam = 1; st.fill = 99; st.hi = +sh.value; st.sel = -1; st.v = 0; st.k = 5; st.lig = 1; } }
    function refait(){ stop(); st.sel = -1; st.fill = 0; st.nf = 0; }
    function start(){ p1.set("AaBb"); p2.set("AaBb"); sn.set(320); sh.set("-1"); st.sel = -1; st.U = tirage(hasard(5954)); drive(0); }
    /* fill : temps de remplissage ; la case i se remplit de DEB(i) à DEB(i) + DUR(i) */
    /* première ligne : une rencontre à la fois ; lignes suivantes : les cases se remplissent, sans gamète en vol */
    function deb(i){ return !i ? 0 : i < 4 ? 1.6 + (i - 1) * 0.95 : 4.45 + (i - 4) * 0.135; } function dur(i){ return !i ? 1.6 : i < 4 ? 0.95 : 0.24; }
    function drive(t){ st.par = 1 - D.ease(D.u(t, 2, 2.7)); st.gam = D.u(t, 1.1, 2.6); st.fill = t < 3 ? 0 : t - 3; st.hi = t < 9.4 ? -1 : t < 10.6 ? 0 : t < 11.5 ? 1 : t < 12.4 ? 2 : t < 13.5 ? 3 : t < 22.4 ? -1 : t < 26 ? 3 : -1; st.nf = 320 * Math.pow(D.u(t, 13.8, 20.3), 1.9); st.lig = D.u(t, 13.6, 14); }
    function titre(t, C){ return D.titre(t, [[0, "Des graines ridées et vertes ?", ["les deux parents AaBb viennent de graines rondes et jaunes", "les deux parents sont ronds et jaunes"]],
      [1.6, "Quatre types de gamètes", ["un allèle de chaque gène : AB, Ab, aB ou ab", "un seul allèle de chaque gène"]],
      [4.4, "Une rencontre, une case", ["16 rencontres, toutes aussi probables"]],
      [9.2, [["9 : 3 : 3 : 1", D.GREEN]], ["9 rond jaune, 3 rond vert, 3 ridé jaune, 1 ridé vert", "une seule case sur 16 : ridé vert"]],
      [13.6, "Et en récoltant 320 graines ?", ["chaque graine vient d'une case tirée au hasard", "chacune vient d'une case au hasard"]],
      [20.4, [["320 graines : " + C.join(", "), D.GREEN]], ["attendu : 180, 60, 60 et 20 ; l'écart vient du hasard", "attendu : 180, 60, 60 et 20"]],
      [23.4, C[3] + " ridées vertes sur 320", ["1 sur 16 attendue, soit 20 : on s'en approche", "1 sur 16 attendue, soit 20"]]]); }
    /* ---- génétique ---- */
    function gam(g){ var r = []; [g[0], g[1]].forEach(function(x){ [g[2], g[3]].forEach(function(y){ r.push(x + y); }); }); return r; }
    function geno(a, b){ return tri(a[0], b[0]) + tri(a[1], b[1]); } function tri(x, y){ return x < y ? x + y : y + x; }
    function phen(g){ return (g.indexOf("A") >= 0 ? 0 : 2) + (g.indexOf("B") >= 0 ? 0 : 1); }
    function pgcd(a, b){ return b ? pgcd(b, a % b) : a; }
    /* ---- gestes ---- */
    c.pointer(function(ty, q){ var p = V.pt(q), h = -1, j = -1; (G.cases || []).forEach(function(z, i){ if (D.inBox(z, p)) h = i; }); (G.boc || []).forEach(function(z, i){ if (D.inBox(z, p)) j = i; }); if (ty === "move"){ st.over = h >= 0 ? h : j >= 0 ? 100 + j : -1; c.cv.style.cursor = st.over >= 0 ? "pointer" : "default"; return; }
      if (ty !== "down" || h < 0 && j < 0) return; stop(); if (h >= 0){ st.sel = st.sel === h ? -1 : h; st.k = h; st.v = 0; st.hi = -1; sh.set("-1"); } else { st.hi = st.hi === j ? -1 : j; sh.set(String(st.hi)); st.sel = -1; st.v = 1; } k.redraw(); });
    /* ---- dessin ---- */
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, i, j, G1 = gam(p1.value), G2 = gam(p2.value), GE = [], PH = [], cas = [0, 0, 0, 0], vus = [0, 0, 0, 0], N = sn.value, nn = Math.min(N, Math.floor(st.nf)), cl = [], K = [], tot = [0, 0, 0, 0], cnt = [0, 0, 0, 0], avc = [];
      for (i = 0; i < 16; i++){ GE[i] = geno(G1[i % 4], G2[i >> 2]); PH[i] = phen(GE[i]); cas[PH[i]]++; avc[i] = D.u(st.fill, deb(i), deb(i) + dur(i)); if (avc[i] >= 0.8) vus[PH[i]]++; }
      for (i = 0; i < N; i++){ cl[i] = PH[st.U[i]]; K[i] = tot[cl[i]]++; if (i < nn) cnt[cl[i]]++; }
      var plein = avc[15] >= 0.8, fini = plein && nn >= N, gg = 0; cas.forEach(function(v){ gg = pgcd(gg, v); }); var nz = cas.filter(function(v){ return v > 0; }), rap = nz.length === 1 ? "un seul phénotype" : nz.map(function(v){ return v / gg; }).join(" : "), att = cas.map(function(v){ return N * v / 16; });
      /* bandeau */
      if (on){ var h = titre(t, cnt); D.head(ctx, W, h[1], h[2], null, 1); }
      else if (st.sel >= 0) D.head(ctx, W, [[G1[st.sel % 4], P1], [" × ", D.INK], [G2[st.sel >> 2], P2], [" → " + GE[st.sel], D.INK]], [NOM[PH[st.sel]] + " ; cette rencontre a 1 chance sur 16, comme les autres", NOM[PH[st.sel]] + " ; 1 chance sur 16"]);
      else if (!plein) D.head(ctx, W, p1.value + " × " + p2.value, ["les gamètes se rencontrent : 16 cases"]);
      else D.head(ctx, W, nz.length === 1 ? [["100 % " + NOM[cas.indexOf(16)], D.GREEN]] : [[rap, D.GREEN]], [p1.value + " × " + p2.value + (fini ? " ; récolte de " + N + " graines : " + cnt.join(", ") : " ; récolte en cours"), fini ? N + " graines : " + cnt.join(", ") : "récolte en cours"]);
      /* ---- carte 1 : l'échiquier ---- */
      var y1 = 90, h1 = 288; D.card(ctx, 10, y1, W - 20, h1); var mg = mob ? 40 : 54, x0 = 20 + mg, yt = y1 + 61, cw = (W - 20 - x0) / 4, ch = 55, rg = mob ? 15 : 17, xh = 20 + mg / 2 - 2, yh = y1 + 40, sg = mob ? 12.6 : 14, B = function(q){ return [x0 + cw * (q % 4 + 0.5), yt + ch * ((q >> 2) + 0.5)]; };
      D.T(ctx, "↓ parent 2 : " + p2.value, 22, y1 + 12, {s: 12.8, w: 800, a: "left", c: P2}); D.T(ctx, "parent 1 : " + p1.value + " →", W - 22, y1 + 12, {s: 12.8, w: 800, a: "right", c: P1}); G.cases = []; G.boc = [];
      D.raw(ctx, function(){ for (i = 0; i < 16; i++){ var x = x0 + cw * (i % 4), y = yt + ch * (i >> 2), q = PH[i], f = D.u(avc[i], 0.7, 1), vif = st.hi < 0 || st.hi === q; D.rr(ctx, x + 1.5, y + 1.5, cw - 3, ch - 3, 7); ctx.fillStyle = dk ? "rgba(130,160,210,.08)" : "rgba(19,35,58,.035)"; ctx.fill(); if (f > 0){ ctx.save(); ctx.globalAlpha *= f * (vif ? 1 : 0.25); ctx.fillStyle = q % 2 ? (dk ? "rgba(126,197,94,.2)" : "rgba(126,190,90,.2)") : dk ? "rgba(242,205,69,.17)" : "rgba(242,205,69,.22)"; ctx.fill(); ctx.restore(); }
          if (f >= 1 && st.hi === q || !on && st.sel === i || st.over === i){ ctx.strokeStyle = st.hi === q || st.sel === i ? (dk ? "#f4c542" : "#d07a12") : dk ? "#8a97aa" : "#a9b6c6"; ctx.lineWidth = 2.2; D.rr(ctx, x + 1.5, y + 1.5, cw - 3, ch - 3, 7); ctx.stroke(); } } });
      for (i = 0; i < 16; i++) G.cases.push([x0 + cw * (i % 4), yt + ch * (i >> 2), x0 + cw * (i % 4 + 1), yt + ch * ((i >> 2) + 1)]);
      /* bocaux : mesures, et graines qui tombent (dans l'échiquier, elles passent derrière les pois et les génotypes) */
      var y2 = y1 + h1 + 8, h2 = 610 - y2, bw = (W - 40) / 4, li = bw - (mob ? 12 : 22), yb = y2 + 152, hj = 98, cap = Math.max.apply(null, tot.concat(att)) * 1.04, ps = 13, co, rw; do { ps -= 0.1; co = Math.floor(li / ps - 0.5); rw = Math.floor((hj - 6) / (ps * 0.87)); } while (co * rw < cap);
      function X(j){ return 20 + bw * (j + 0.5); } function place(j, n){ var l = Math.floor(n / co); return [X(j) + (n % co - (co - 1) / 2 + (l % 2 ? 0.25 : -0.25)) * ps, yb - 3 - (l * 0.87 + 0.5) * ps]; }
      function chute(haut){ if (plein && nn < N && st.nf > 0) for (var i = nn; i < Math.min(N, nn + N * 0.13); i++){ var av = Math.min(1, 1 - (i - st.nf) / (N * 0.13)); if (av <= 0) continue; var b0 = B(st.U[i]), p0 = place(cl[i], K[i]), sx0 = mob ? b0[0] : b0[0] - cw * 0.25, sy0 = mob ? b0[1] - 7.5 : b0[1], yy = D.lerp(sy0, p0[1], av * av); if (haut ? yy < y2 - 12 : yy > yb - hj + 8) mini(ctx, D.lerp(sx0, p0[0], D.ease(av)), yy, D.lerp(mob ? 6 : 7.5, ps * 0.52, av), cl[i]); } }
      chute(true);
      /* récolte : la case d'où part une graine s'allume */
      var flash = {}; if (nn < N && st.nf > 0) for (i = nn; i < Math.min(N, nn + N * 0.13); i++){ var a0 = 1 - (i - st.nf) / (N * 0.13); if (a0 > 0 && a0 < 0.4) flash[st.U[i]] = 1 - a0 / 0.4; }
      for (i = 0; i < 16; i++){ var f1 = avc[i], pt = B(i); if (f1 < 0.7) continue; var po = D.u(f1, 0.7, 1), z = on ? po < 1 ? 0.5 + 0.5 * D.ease(po) + 0.16 * Math.sin(po * 3.14) : 1 : 1, vf = st.hi < 0 || st.hi === PH[i], ca = !on && plein && nn >= N && st.k === i ? Math.max(1 - D.u(st.v, 0, 0.07), D.u(st.v, 0.66, 0.8)) : 1, cel = !on && plein && st.k === i && st.v > 0.62 && st.v < 0.92 ? 1 + 0.16 * Math.sin((st.v - 0.62) / 0.3 * 3.14) : 1, rs = (mob ? 15 : 18) * z * cel * (1 + 0.1 * (flash[i] || 0)); ctx.save(); ctx.globalAlpha *= (vf ? 1 : 0.25) * ca; pois(ctx, mob ? pt[0] : pt[0] - cw * 0.25, mob ? pt[1] - 7.5 : pt[1], rs, PH[i], {al: Math.min(1, po * 2)});
        if (po > 0.3) D.T(ctx, GE[i], mob ? pt[0] : pt[0] + cw * 0.2, mob ? pt[1] + 18 : pt[1], {s: mob ? 13 : Math.min(16, cw * 0.142), w: 800}); ctx.restore(); }
      /* parents au centre, puis les gamètes gagnent les bords */
      var cxg = (x0 + W - 20) / 2, cyg = yt + ch * 2 - 14, dx = mob ? 64 : 100, SP = [[cxg + dx, cyg], [cxg - dx, cyg]], rp = mob ? 38 : 50;
      if (st.par > 0){ ctx.save(); ctx.globalAlpha *= st.par; [0, 1].forEach(function(n){ var b = 1 + 0.02 * Math.sin(st.T * 3 + n * 2); pois(ctx, SP[n][0], SP[n][1], rp * b * (0.8 + 0.2 * st.par), phen(n ? p2.value : p1.value)); D.T(ctx, n ? p2.value : p1.value, SP[n][0], SP[n][1] + rp + 18, {s: 18, w: 800, c: n ? P2 : P1}); D.T(ctx, "parent " + (n ? 2 : 1), SP[n][0], SP[n][1] + rp + 37, {s: 13.5, w: 700, c: D.MUT}); }); D.T(ctx, "×", cxg, cyg, {s: 26, w: 800, c: D.MUT}); ctx.restore(); }
      var cur = -1; if (!plein) for (i = 0; i < 16; i++) if (avc[i] > 0 && avc[i] < 1) cur = i;
      for (i = 0; i < 4; i++){ var u = D.ease(D.u(st.gam, i * 0.1, 0.65 + i * 0.1)), HC = [x0 + cw * (i + 0.5), yh], HR = [xh, yt + ch * (i + 0.5)], ac = cur >= 0 ? cur % 4 === i : !on && plein && st.k % 4 === i && st.v <= 0.98, ar = cur >= 0 ? cur >> 2 === i : !on && plein && st.k >> 2 === i && st.v <= 0.98; if (u > 0){ gamete(ctx, D.lerp(SP[0][0], HC[0], u), D.lerp(SP[0][1], HC[1], u), rg, G1[i], P1, Math.min(1, u * 3), sg); gamete(ctx, D.lerp(SP[1][0], HR[0], u), D.lerp(SP[1][1], HR[1], u), rg, G2[i], P2, Math.min(1, u * 3), sg); }
        if (ac || ar) D.raw(ctx, function(){ ctx.strokeStyle = dk ? "#f4c542" : "#d07a12"; ctx.lineWidth = 2.4; if (ac){ ctx.beginPath(); ctx.arc(HC[0], HC[1], rg + 3, 0, TAU); ctx.stroke(); } if (ar){ ctx.beginPath(); ctx.arc(HR[0], HR[1], rg + 3, 0, TAU); ctx.stroke(); } }); }
      /* rencontre : chaque copie apparaît entre l'en-tête (cerclé) et la case, jamais sur un texte */
      function rencontre(q, v){ if (v <= 0 || v >= 0.8) return; var e = D.ease(D.u(v, 0, 0.62)), b = B(q), f = 1 - D.u(v, 0.66, 0.8), fi = D.u(v, 0.05, 0.25), d = rg * 0.97, l0 = q < 4, c0 = q % 4 === 0; gamete(ctx, l0 ? b[0] + d * e * e : b[0] + d, D.lerp(l0 ? yh + 2 * rg + 2 : b[1] - 9, b[1], e), rg, G1[q % 4], P1, f * fi, sg); gamete(ctx, D.lerp(c0 ? xh + 2 * rg + 2 : b[0] - Math.max(d, cw / 2 - rg - 2), b[0] - d, e), b[1], rg, G2[q >> 2], P2, f * fi, sg); }
      if (!plein) for (i = 0; i < 4; i++) rencontre(i, avc[i]); else if (!on && nn >= N) rencontre(st.k, st.v);
      /* ---- carte 2 : quatre bocaux ---- */
      D.card(ctx, 10, y2, W - 20, h2);
      /* une grosse graine par case remplie, jusqu'au début de la récolte */
      var gr = mob ? 7.6 : 9.4, gc = Math.floor((li - 4) / (gr * 2)), ga = 1 - D.u(st.nf, 0, N * 0.012), rang = [0, 0, 0, 0], GR = []; if (ga > 0) for (i = 0; i < 16; i++) if (avc[i] >= 0.8 || avc[i] > 0 && i > 3 && plein){ var nq = rang[PH[i]]++, lq = Math.floor(nq / gc), ec = D.u(st.fill, deb(i) + dur(i) * 0.8, deb(i) + dur(i) * 0.8 + 0.45), yf = yb - 3 - gr - lq * gr * 1.9; GR.push([PH[i], X(PH[i]) + (nq % gc - (gc - 1) / 2) * gr * 2, D.lerp(yb - hj + gr + 8, yf, ec * ec), Math.min(1, ec * 5)]); }
      var mot = D.tw(ctx, "attendu 640", mob ? 12.2 : 14, 800) > bw - 8 ? "prévu" : "attendu", lig = st.lig > 0.02 && (nn > 0 || !on);
      for (j = 0; j < 4; j++){ var x = X(j), vj = st.hi < 0 || st.hi === j; G.boc.push([x - bw / 2 + 2, y2 + 28, x + bw / 2 - 2, 606]); ctx.save(); ctx.globalAlpha *= vj ? 1 : 0.35;
        D.raw(ctx, function(){ function bocal(){ D.rr(ctx, x - li / 2 - 2, yb - hj, li + 4, hj, 9); } bocal(); ctx.fillStyle = dk ? "rgba(160,190,230,.09)" : "rgba(214,228,243,.5)"; ctx.fill(); });
        GR.forEach(function(z){ if (z[0] === j){ ctx.save(); ctx.globalAlpha *= ga * z[3]; pois(ctx, z[1], z[2], gr, j); ctx.restore(); } });
        for (i = 0; i < nn; i++) if (cl[i] === j){ var pl = place(j, K[i]); mini(ctx, pl[0], pl[1], ps * 0.52, j); }
        D.raw(ctx, function(){ ctx.fillStyle = dk ? "rgba(255,255,255,.10)" : "rgba(255,255,255,.5)"; D.rr(ctx, x - li / 2 + 3, yb - hj + 8, mob ? 4 : 6, hj - 22, 3); ctx.fill(); D.rr(ctx, x - li / 2 - 2, yb - hj, li + 4, hj, 9); var s0 = st.hi === j; ctx.strokeStyle = s0 ? (dk ? "#f4c542" : "#d07a12") : st.over === 100 + j ? "#6d86a6" : dk ? "#7f95b5" : "#8fa3bd"; ctx.lineWidth = s0 ? 2.6 : 1.6; ctx.stroke(); D.rr(ctx, x - li / 2 - 5, yb - hj - 4, li + 10, 8, 4); ctx.fillStyle = dk ? "#31435f" : "#e9f0f8"; ctx.fill(); ctx.stroke(); });
        /* niveau attendu : n graines remplissent n / co rangées */
        if (lig && plein){ ctx.save(); ctx.globalAlpha *= st.lig; var yl = yb - 3 - att[j] / co * 0.87 * ps; D.line(ctx, [[x - li / 2 - 5, yl], [x + li / 2 + 5, yl]], D.VI, 2.6); ctx.restore(); }
        var nm = NOM[j]; if (mob){ D.T(ctx, nm, x, yb + 15, {s: 12.8, w: 800}); } else { var wn = D.tw(ctx, nm, 14.5, 800); pois(ctx, x - wn / 2 - 4, yb + 16, 8, j); D.T(ctx, nm, x + 9, yb + 16, {s: 14.5, w: 800}); }
        var don = plein && (!on || t >= 9.2); D.T(ctx, don ? cas[j] + "/16" : vus[j] ? vus[j] + " case" + (vus[j] > 1 ? "s" : "") : "?", x, yb + 36, {s: don ? 19 : 15, w: 800, c: don ? D.GREEN : D.MUT}); if (don && lig) { ctx.save(); ctx.globalAlpha *= st.lig; D.T(ctx, mot + " " + D.nz(att[j], 0), x, yb + 56, {s: mob ? 12.2 : 14, w: 800, c: D.VI}); ctx.restore(); } ctx.restore(); }
      /* graines qui tombent, chacune de sa case */
      chute(false);
      D.T(ctx, nn ? nn + " graine" + (nn > 1 ? "s" : "") + " récoltée" + (nn > 1 ? "s" : "") : avc[0] >= 0.8 ? "une graine par case" : "quatre phénotypes", 22, y2 + 15, {s: 13.8, w: 800, a: "left", halo: true}); if (lig){ ctx.save(); ctx.globalAlpha *= st.lig; var wl = D.tw(ctx, "niveau " + mot, 13, 800); D.T(ctx, "niveau " + mot, W - 22, y2 + 15, {s: 13, w: 800, a: "right", c: D.VI, halo: true}); D.line(ctx, [[W - 28 - wl - 22, y2 + 15], [W - 28 - wl, y2 + 15]], D.VI, 2.4); ctx.restore(); }
      if (nn > 0) for (j = 0; j < 4; j++){ ctx.save(); ctx.globalAlpha *= st.hi < 0 || st.hi === j ? 1 : 0.35; D.T(ctx, "" + cnt[j], X(j), y2 + 37, {s: 16.5, w: 800, halo: true}); ctx.restore(); }
      if (!on && plein && nn >= N && st.sel < 0 && st.hi < 0){ var ba = B(st.k); if (st.v > 0.86) D.appel(ctx, mob ? ba[0] : ba[0] - cw * 0.25, mob ? ba[1] - 7.5 : ba[1], (mob ? 15 : 18) + 1, D.ORANGE, (st.v - 0.86) / 0.14 / 0.8); }
      V.end();
      /* ---- cases et note ---- */
      function types(L){ var s = []; L.forEach(function(z){ if (s.indexOf(z) < 0) s.push(z); }); return s.join(", "); }
      ro.set(0, plein && (!on || t >= 9.2) ? rap : "?"); ro.set(1, fini && (!on || t >= 20.4) ? cnt.map(function(v){ return D.nz(v / N * 16, 2); }).join(" : ") : "?"); ro.set(2, on && t < 1.6 ? "?" : types(G1)); ro.set(3, on && t < 1.6 ? "?" : types(G2));
      var n1 = types(G1).split(", ").length, n2 = types(G2).split(", ").length;
      if (on && t < 9.2) nt("Forme : A (rond) domine a (ridé). Couleur : B (jaune) domine b (vert). Les deux gènes sont sur des chromosomes différents.");
      else if (on && t < 20.4) nt("Dans l'échiquier, chaque case a la même probabilité : 1/4 × 1/4 = 1/16. Récolte simulée.");
      else if (p1.value === "AaBb" && p2.value === "AaBb") nt("Chaque case : 1/4 × 1/4 = 1/16. Gène par gène : 3/4 rond et 3/4 jaune, donc 3/4 × 3/4 = 9/16 rond jaune ; 1/4 × 1/4 = 1/16 ridé vert. " + (N < 100 ? "Avec si peu de graines, l'écart avec 9 : 3 : 3 : 1 peut être grand. " : "") + "Récolte simulée" + (on ? ", choisie proche de la moyenne pour la démo." : "."), "ok");
      else nt("Parent 1 : " + n1 + " type" + (n1 > 1 ? "s" : "") + " de gamètes ; parent 2 : " + n2 + " type" + (n2 > 1 ? "s" : "") + ". L'échiquier garde 16 cases : un gamète identique y revient plusieurs fois. " + (nz.length === 1 ? "Toutes les graines ont le même phénotype." : (p1.value === "aabb" || p2.value === "aabb") ? "Croisement-test : avec aabb, le phénotype de la graine montre le gamète de l'autre parent." : "Rapport attendu : " + rap + ".") + " Récolte simulée.");
    }
    start(); k.draw(render);
    k.loop(function(){ var dt = tick(); st.T += dt;
      if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); }
      else { var N = sn.value; st.fill += dt * 1.9; if (st.fill > 7){ if (st.nf > N) st.nf = N; else if (st.nf < N) st.nf = Math.min(N, st.nf + dt * N / 2.6); if (st.nf >= N){ st.v += dt / 2.4; if (st.v >= 1){ st.v = 0; st.k = st.sel >= 0 ? st.sel : (st.k + 5) % 16; if (st.hi >= 0){ var G1 = gam(p1.value), G2 = gam(p2.value); for (var q = 0; q < 16 && phen(geno(G1[st.k % 4], G2[st.k >> 2])) !== st.hi; q++) st.k = (st.k + 1) % 16; } } } } }
      render(); }).play();
  }
});
})();
/* </v8 b6-c02-dihybride> */

SFA.sim({
  id: "b6-c02-produit", ch: "c02", tag: "Calcul",
  titre: "La règle du produit : calculer sans échiquier",
  resume: "Pour des gènes indépendants, on multiplie les probabilités de chaque gène : bien plus rapide qu'un échiquier de 256 cases.",
  but: "Dans la serre, les 256 pois du bac sont les 256 cases de l'échiquier du croisement AaBbCcRr × AaBbCcRr (quatre gènes supposés indépendants : couleur des fleurs, taille de la tige, couleur des gousses, forme des graines). Choisis ce que tu cherches pour chaque gène (menus, ou touche une étiquette en haut) : le tri se fait gène par gène et la fraction restante est le produit des probabilités. Touche un pois pour lire son génotype.",
  aRetenir: "Pour un gène : P(phénotype dominant) = 3/4, P(récessif) = 1/4, P(AA) = 1/4, P(Aa) = 1/2. Pour plusieurs gènes indépendants, on multiplie. Exemple : dominant pour A et B, récessif pour C : 3/4 × 3/4 × 1/4 = 9/64, soit 36 cases sur 256.",
  piege: "On ne multiplie que si les gènes sont indépendants. Et ne confonds pas « génotype Aa » (1/2) et « phénotype dominant » (3/4) : ce dernier regroupe AA et Aa.",
  build: function(k, S){
    var D = window.B6S, mob = window.innerWidth < 760;
    var c = k.canvas(0, {ratio: mob ? 1.45 : 0.98});
    var T5 = [["d", "Phénotype dominant (3/4)", 3, 4], ["r", "Phénotype récessif (1/4)", 1, 4], ["h", "Génotype hétérozygote (1/2)", 1, 2], ["o", "Génotype homozygote dominant (1/4)", 1, 4], ["x", "Peu importe (1)", 1, 1]];
    var GN = [["A", "couleur des fleurs", "pourpre", "blanche"], ["B", "taille de la tige", "haute", "naine"], ["C", "couleur des gousses", "verte", "jaune"], ["R", "forme des graines", "lisse", "ridée"]];
    var def = ["d", "d", "r", "x"];
    var sels = GN.map(function(g, i){ return k.select("Gène " + g[0] + " (" + g[1] + ")", T5.map(function(t){ return [t[0], t[1]]; }), def[i], function(){ restart(); }); });
    var ro = k.readouts(["Produit", "Pourcentage", "Cases retenues sur 256", "Sur 1 000 descendants"]);
    var note = k.note("", "");
    var T = 0, ph = 0, chips = [], cells = [], tip = null;
    function restart(){ ph = 0; }
    function frac(n, d){ var g = B.gcd(n, d) || 1; n /= g; d /= g; return d === 1 ? String(n) : n + "/" + d; }
    function cond(i){ var v = sels[i].value; return T5.filter(function(t){ return t[0] === v; })[0]; }
    /* génotype de la case (ligne = gamète du parent 1, colonne = gamète du parent 2) : nombre d'allèles dominants par gène (0, 1, 2) */
    function nDom(r, q, g){ return ((r >> (3 - g)) & 1) + ((q >> (3 - g)) & 1); }
    function ok(nd, v){ return v === "d" ? nd > 0 : v === "r" ? nd === 0 : v === "h" ? nd === 1 : v === "o" ? nd === 2 : true; }
    function gam(r){ return GN.map(function(g, i){ return (r >> (3 - i)) & 1 ? g[0] : g[0].toLowerCase(); }).join(""); }
    function gt(r, q){ return GN.map(function(g, i){ var n = nDom(r, q, i); return n === 2 ? g[0] + g[0] : n === 1 ? g[0] + g[0].toLowerCase() : g[0].toLowerCase() + g[0].toLowerCase(); }).join(""); }
    c.pointer(function(t, p){ if (t !== "down") return;
      for (var i = 0; i < chips.length; i++){ var ch = chips[i]; if (p.x > ch.x && p.x < ch.x + ch.w && p.y > ch.y && p.y < ch.y + ch.h){ var o = ["d", "r", "h", "o", "x"], v = sels[i].value; sels[i].set(o[(o.indexOf(v) + 1) % 5]); restart(); k.redraw(); return; } }
      var best = null, bd = 1e9; cells.forEach(function(cl){ var d = Math.pow(cl.x - p.x, 2) + Math.pow(cl.y - p.y, 2) * 0.6; if (d < bd){ bd = d; best = cl; } });
      tip = best && bd < 900 ? {r: best.r, q: best.q, x: best.x, y: best.y, at: T} : null; });
    /* un plant de pois en pot (empty : pot vide, terre seule) */
    function plant(ctx, x, y, s, r, q, empty, glow){
      var A = nDom(r, q, 0) > 0, Bt = nDom(r, q, 1) > 0, C = nDom(r, q, 2) > 0, Dd = nDom(r, q, 3) > 0;
      if (glow) S.draw.glow(c, x, y - s * 0.6, s * 1.0, "#ffe08a", 0.4);
      D.shadow(ctx, x + s * 0.05, y + s * 0.02, s * 0.36, s * 0.09, 0.35);
      var pw = s * 0.5, ph2 = s * 0.34, gp = ctx.createLinearGradient(x - pw / 2, 0, x + pw / 2, 0); gp.addColorStop(0, "#de9468"); gp.addColorStop(0.45, "#c06a3e"); gp.addColorStop(1, "#7e3f22");
      ctx.fillStyle = gp; ctx.beginPath(); ctx.moveTo(x - pw / 2, y - ph2); ctx.lineTo(x + pw / 2, y - ph2); ctx.lineTo(x + pw * 0.36, y); ctx.lineTo(x - pw * 0.36, y); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#3e2a1c"; ctx.beginPath(); ctx.ellipse(x, y - ph2, pw / 2, pw * 0.15, 0, 0, 6.2832); ctx.fill();
      if (empty) return;
      var hgt = s * (Bt ? 1.25 : 0.62), top = y - ph2 - hgt;
      D.cap(ctx, x, y - ph2, x + Math.sin(T * 1.3 + r + q) * s * 0.04, top, Math.max(1.2, s * 0.09), "#3f8a3a");
      for (var l = 0; l < 2; l++){ var ly = y - ph2 - hgt * (0.3 + l * 0.3), sd = l % 2 ? 1 : -1, gl2 = ctx.createLinearGradient(x, ly - s * 0.08, x, ly + s * 0.08); gl2.addColorStop(0, "#7cc35f"); gl2.addColorStop(1, "#3c8a35"); ctx.fillStyle = gl2; ctx.beginPath(); ctx.ellipse(x + sd * s * 0.17, ly, s * 0.17, s * 0.075, sd * 0.45, 0, 6.2832); ctx.fill(); }
      var gx = x + s * 0.17, gy = y - ph2 - hgt * 0.55;
      ctx.fillStyle = C ? "#5c9e3a" : "#e2c13a"; ctx.beginPath();
      ctx.ellipse(gx, gy, s * 0.07, s * 0.17, 0.25, 0, 6.2832); ctx.fill();
      /* une graine posée sur le pot : lisse (R) ou ridée (rr) */
      var sx0 = x - s * 0.13, sy0 = y - ph2 - s * 0.03, sr = Math.max(1.6, s * 0.075);
      if (Dd) D.ball(ctx, sx0, sy0, sr, "#c9c25a"); else { ctx.fillStyle = "#a9a24a"; ctx.beginPath(); for (var z = 0; z < 10; z++){ var az = z / 10 * 6.2832, rz = sr * (z % 2 ? 0.72 : 1.1); ctx.lineTo(sx0 + Math.cos(az) * rz, sy0 + Math.sin(az) * rz); } ctx.closePath(); ctx.fill(); }
      var fc = A ? "#8e3fa8" : "#f6f2ea";
      for (var pt = 0; pt < 3; pt++){ var gfl = ctx.createRadialGradient(x - s * 0.05, top - s * 0.1, 0, x, top - s * 0.04, s * 0.2); gfl.addColorStop(0, D.sh(fc, 0.35)); gfl.addColorStop(1, D.sh(fc, -0.15)); ctx.fillStyle = gfl; ctx.beginPath(); ctx.ellipse(x + (pt - 1) * s * 0.11, top - s * 0.05, s * 0.12, s * 0.16, (pt - 1) * 0.6, 0, 6.2832); ctx.fill(); }
      if (!A){ ctx.strokeStyle = "rgba(120,110,100,.5)"; ctx.lineWidth = 0.7; ctx.beginPath(); ctx.arc(x, top - s * 0.04, s * 0.14, 0, 6.2832); ctx.stroke(); }
    }
    var SW = 0.9, CD = 1.0, PH = SW + CD, HOLD = 3.2;
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, i, j;
      var cs = [0, 1, 2, 3].map(cond), num = 1, den = 1; cs.forEach(function(t){ num *= t[2]; den *= t[3]; });
      var irr = frac(num, den) === Math.round(256 * num / den) + "/256", P = num / den, keep = Math.round(256 * P), res = frac(num, den);
      var phase = Math.min(4, Math.floor(ph / PH)), tph = ph - phase * PH, u = Math.min(1, tph / SW), showing = phase < 4 && tph >= SW;
      /* effectifs après chaque gène (comptés dans l'échiquier) */
      var after = [256, 0, 0, 0, 0];
      for (var gq = 0; gq < 4; gq++){ var nn = 0; for (var r0 = 0; r0 < 16; r0++) for (var q0 = 0; q0 < 16; q0++){ var okk = true; for (var g2 = 0; g2 <= gq; g2++) if (!ok(nDom(r0, q0, g2), cs[g2][0])) okk = false; if (okk) nn++; } after[gq + 1] = nn; }
      c.clear();
      /* serre */
      var g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#d9e9ef"); g.addColorStop(0.55, "#eef4ef"); g.addColorStop(1, "#cdd6cc"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      ctx.save(); ctx.filter = "blur(2px)"; ctx.strokeStyle = "rgba(110,130,140,.22)"; ctx.lineWidth = 3;
      for (i = 0; i <= 6; i++){ var xx = W * i / 6; ctx.beginPath(); ctx.moveTo(xx, 0); ctx.lineTo(W / 2 + (xx - W / 2) * 1.5, H * 0.34); ctx.stroke(); }
      ctx.beginPath(); ctx.moveTo(0, H * 0.17); ctx.lineTo(W, H * 0.17); ctx.stroke(); ctx.restore();
      var sun = ctx.createRadialGradient(W * 0.85, -20, 10, W * 0.85, -20, W * 0.7); sun.addColorStop(0, "rgba(255,244,210,.6)"); sun.addColorStop(1, "rgba(255,244,210,0)"); ctx.fillStyle = sun; ctx.fillRect(0, 0, W, H);
      /* étiquettes des gènes (cliquables) */
      chips = []; var cw = mob ? (W - 26) / 4 : (W - 140) / 4, chh = 46, cy = 10, x0 = 10;
      for (i = 0; i < 4; i++){
        var t = cs[i], gn = GN[i], v = t[0], act = phase === i, past = phase > i, cx = x0 + i * (cw + 2);
        var txt = v === "d" ? gn[2] : v === "r" ? gn[3] : v === "h" ? gn[0] + gn[0].toLowerCase() : v === "o" ? gn[0] + gn[0] : "peu importe";
        D.card(ctx, cx, cy, cw - 4, chh, {r: 8, fill: act ? "#fff6d8" : "rgba(255,255,255,.92)", stroke: false});
        D.T(ctx, "Gène " + gn[0], cx + 8, cy + 13, {s: 11, w: 800, c: "#5f6b7a", a: "left"});
        D.T(ctx, t[2] + "/" + t[3], cx + cw - 11, cy + 13, {s: act ? (mob ? 13 : 15) : 12, w: 800, c: past || act ? "#1f4b9e" : "#8a95a3", a: "right", mono: true});
        D.T(ctx, txt, cx + (mob ? 6 : 8), cy + 33, {s: mob ? 11 : 12, w: 800, c: "#13233a", a: "left"});
        chips.push({x: cx, y: cy, w: cw - 4, h: chh});
      }
      if (!mob){ var rx = x0 + 4 * (cw + 2) + 4; D.card(ctx, rx, cy, W - rx - 10, chh, {r: 8, fill: "#13233a", stroke: false}); D.T(ctx, "= " + res, rx + (W - rx - 10) / 2, cy + chh / 2 + 1, {s: 18, w: 800, c: "#fff", mono: true}); }
      else { D.card(ctx, 10, cy + chh + 6, W - 20, 30, {r: 8, fill: "#13233a", stroke: false}); D.T(ctx, cs.map(function(q){ return q[2] + "/" + q[3]; }).join(" × ") + " = " + res, W / 2, cy + chh + 21.5, {s: 13, w: 800, c: "#fff", mono: true}); }
      /* bac de 16 × 16 pois en perspective */
      var topY = mob ? 180 : 144, botY = H - (mob ? 50 : 54), bL = W * 0.2, bR = W * 0.8, fL = W * 0.02, fR = W * 0.98;
      function pt(a, b){ var bb = b * (0.62 + 0.38 * b), yy = topY + (botY - topY) * bb, L = bL + (fL - bL) * bb, R = bR + (fR - bR) * bb; return [L + (R - L) * a, yy, (R - L) / 16]; }
      var c0 = pt(0, 0), c1 = pt(1, 0), c2 = pt(1, 1), c3 = pt(0, 1);
      D.shadow(ctx, W / 2 + 6, c3[1] + 28, W * 0.58, 20, 0.6);
      ctx.fillStyle = "#2c2f2a"; ctx.beginPath(); ctx.moveTo(c0[0] - 4, c0[1] - 6); ctx.lineTo(c1[0] + 4, c1[1] - 6); ctx.lineTo(c2[0] + 4, c2[1] + 4); ctx.lineTo(c3[0] - 4, c3[1] + 4); ctx.closePath(); ctx.fill();
      var gs = ctx.createLinearGradient(0, c0[1], 0, c3[1]); gs.addColorStop(0, "#6b4a32"); gs.addColorStop(1, "#8a6040"); ctx.fillStyle = gs; ctx.beginPath(); ctx.moveTo(c0[0], c0[1]); ctx.lineTo(c1[0], c1[1]); ctx.lineTo(c2[0], c2[1]); ctx.lineTo(c3[0], c3[1]); ctx.closePath(); ctx.fill();
      var gf = ctx.createLinearGradient(0, c3[1], 0, c3[1] + 22); gf.addColorStop(0, "#3a3d37"); gf.addColorStop(1, "#1d1f1b"); ctx.fillStyle = gf; ctx.fillRect(c3[0] - 4, c3[1] + 4, c2[0] - c3[0] + 8, 18);
      if (phase < 4 && !showing){ var sx = c3[0] + (c2[0] - c3[0]) * u, bx = c0[0] + (c1[0] - c0[0]) * u; ctx.save(); var gl = ctx.createLinearGradient(sx - 18, 0, sx + 18, 0); gl.addColorStop(0, "rgba(255,230,140,0)"); gl.addColorStop(0.5, "rgba(255,230,140,.38)"); gl.addColorStop(1, "rgba(255,230,140,0)"); ctx.fillStyle = gl; ctx.beginPath(); ctx.moveTo(bx - 9, c0[1]); ctx.lineTo(bx + 9, c0[1]); ctx.lineTo(sx + 18, c3[1]); ctx.lineTo(sx - 18, c3[1]); ctx.closePath(); ctx.fill(); ctx.restore(); }
      var fin = phase === 4, list = []; cells = [];
      for (j = 0; j < 16; j++) for (i = 0; i < 16; i++){
        var bj = 0.09 + 0.91 * (j + 0.5) / 16, p = pt((i + 0.5) / 16, bj), r = j, q = i, pass = true; p = [p[0], p[1], p[2] * (0.72 + 0.32 * bj)];
        for (gq = 0; gq < 4; gq++){ var applied = gq < phase || (gq === phase && (i + 0.5) / 16 < u); if (applied && !ok(nDom(r, q, gq), cs[gq][0])) pass = false; }
        list.push([p, r, q, pass]); cells.push({x: p[0], y: p[1] - p[2] * 0.3, r: r, q: q});
      }
      list.forEach(function(it){ if (!it[3]) plant(ctx, it[0][0], it[0][1] + it[0][2] * 0.22, it[0][2] * 1.1, it[1], it[2], true, false); });
      if (fin){ ctx.fillStyle = "rgba(10,12,8,.4)"; ctx.beginPath(); ctx.moveTo(c0[0] - 4, c0[1] - 6); ctx.lineTo(c1[0] + 4, c1[1] - 6); ctx.lineTo(c2[0] + 4, c2[1] + 22); ctx.lineTo(c3[0] - 4, c3[1] + 22); ctx.closePath(); ctx.fill(); }
      var grow = fin ? 1 + 0.15 * D.ease((ph - 4 * PH) / 0.5) : 1;
      list.forEach(function(it){ if (it[3]) plant(ctx, it[0][0], it[0][1] + it[0][2] * 0.22, it[0][2] * 1.1 * grow, it[1], it[2], false, fin); });
      /* le nombre restant, en grand, à chaque étape */
      var big = null, small = null;
      if (showing){ big = String(after[phase + 1]); small = "pois après le gène " + GN[phase][0] + " (× " + cs[phase][2] + "/" + cs[phase][3] + ")"; }
      else if (fin){ big = keep + " / 256"; small = irr ? "des descendants" : "= " + res; }
      /* encart au-dessus du bac, hors des plantes : toujours le nombre de pois restants */
      if (!big){ var alive0 = list.filter(function(it){ return it[3]; }).length; big = String(alive0); small = "pois restent · tri selon le gène " + GN[phase][0]; }
      var cyb = mob ? 124 : 88, wb2 = D.tw(ctx, big, 30, 800), ws2 = D.tw(ctx, small, 12, 800), bw2 = wb2 + ws2 + 40;
      D.card(ctx, W / 2 - bw2 / 2, cyb - 24, bw2, 48, {r: 14, fill: fin ? "#13233a" : "rgba(255,255,255,.94)", stroke: false});
      D.T(ctx, big, W / 2 - bw2 / 2 + 16, cyb + 1, {s: 30, w: 800, c: fin ? "#fff" : "#13233a", a: "left"}); D.T(ctx, small, W / 2 - bw2 / 2 + 26 + wb2, cyb + 2, {s: 12, w: 800, c: fin ? "#f4c542" : "#1f4b9e", a: "left"});
      /* légende du bas : suit l'étape affichée */
      var tx = fin ? keep + " pois sur 256" + (irr ? "" : " = " + res) : showing ? "Après le gène " + GN[phase][0] + " : " + after[phase + 1] + " pois" : "Tri selon le gène " + GN[phase][0] + " (" + after[phase] + " pois avant)";
      var tw0 = D.tw(ctx, tx, 12, 800) + 30;
      D.card(ctx, W / 2 - tw0 / 2, H - (mob ? 38 : 42), tw0, 30, {r: 15, fill: fin ? "#13233a" : "rgba(255,255,255,.92)", stroke: false});
      D.T(ctx, tx, W / 2, H - (mob ? 23 : 27), {s: 12, w: 800, c: fin ? "#fff" : "#13233a"});
      /* info-bulle */
      if (tip && T - tip.at < 5){ var tg = gt(tip.r, tip.q), l1 = gam(tip.r) + " × " + gam(tip.q) + " → " + tg, okAll = [0, 1, 2, 3].every(function(gq2){ return ok(nDom(tip.r, tip.q, gq2), cs[gq2][0]); });
        var l2 = GN.map(function(gg, gq2){ return nDom(tip.r, tip.q, gq2) > 0 ? gg[2] : gg[3]; }).join(", ");
        var tw2 = Math.min(W - 12, Math.max(D.tw(ctx, l1, 11, 800), D.tw(ctx, l2, 11, 700)) + 20), tx2 = D.cl(tip.x - tw2 / 2, 6, W - tw2 - 6), ty2 = Math.max(6, tip.y - 70);
        D.card(ctx, tx2, ty2, tw2, 50, {r: 8, fill: "#13233a", stroke: false});
        D.T(ctx, l1, tx2 + 10, ty2 + 16, {s: 11, w: 800, c: "#fff", a: "left", mono: true}); D.T(ctx, l2, tx2 + 10, ty2 + 35, {s: 11, w: 700, c: okAll ? "#f4c542" : "#c9d3df", a: "left"});
      } else tip = null;
      ro.set(0, res); ro.set(1, S.fmt(P * 100, 2) + " %"); ro.set(2, keep + " sur 256"); ro.set(3, "≈ " + S.fmt(1000 * P, 0));
      note.set("Le bac contient l'échiquier complet : 16 types de gamètes par parent, 16 × 16 = 256 cases. Compter les cases retenues donne " + keep + "/256" + (irr ? "" : " = " + res) + " ; la règle du produit donne le même résultat sans échiquier : " + cs.map(function(q){ return q[2] + "/" + q[3]; }).join(" × ") + " = " + res + ".", fin ? "ok" : "");
    }
    k.draw(render);
    var L = k.loop(function(dt){ T += dt; ph += dt; if (ph > PH * 4 + HOLD) ph = 0; render(); });
    L.play();
  }
});

/* <v8 b6-c02-khi2> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : χ² = Σ (O − E)²/E, chaque terme sous sa barre, la somme sur la courbe de la loi du χ² */
var M = D.M, H = 620;
SFA.sim({
  id: "b6-c02-khi2", ch: "c02", tag: "Statistique",
  titre: "Le test du khi-deux : l'écart est-il dû au hasard ?",
  resume: "Compare des effectifs observés aux effectifs attendus : le khi-deux (χ²) additionne les écarts et le seuil décide.",
  but: "Choisis un jeu de données (Mendel, Morgan…) ou modifie toi-même les effectifs observés : glisse le sommet d'une barre. Sous chaque barre, lis sa part de χ² = Σ (O − E)²/E ; la somme se place sur la courbe de la loi du χ², face au seuil de 5 %.",
  aRetenir: "Si χ² est inférieur au seuil (3,84 pour 2 classes, 7,81 pour 4 classes), l'écart est compatible avec le hasard : on ne rejette pas le modèle. Au-dessus, le modèle est rejeté. Pour les données de Morgan, un χ² énorme signale que les gènes ne sont pas indépendants : ils sont liés.",
  piege: "« Ne pas rejeter » ne veut pas dire « prouver » : on dit que les données sont compatibles avec le modèle. Le test exige des effectifs attendus d'au moins 5 par classe.",
  build: function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 27, T0 = 0, G = {b: []}, drag = -1, vfix = 0, wake = 3;
    var DATA = {pois: {m: "d", v: [315, 108, 101, 32], t: "Pois de Mendel (rond/ridé, jaune/vert)", n: [["rond jaune"], ["rond vert"], ["ridé jaune"], ["ridé vert"]]},
      mois: {m: "t", v: [787, 277, 0, 0], t: "Pois de Mendel (tige haute/naine)", n: [["tige haute"], ["tige naine"], ["classe 3"], ["classe 4"]]},
      dros: {m: "u", v: [965, 944, 206, 185], t: "Drosophile, test-cross de Morgan", n: [["corps gris", "ailes longues", "gris", "longues"], ["corps noir", "ailes courtes", "noir", "courtes"], ["corps gris", "ailes courtes", "gris", "courtes"], ["corps noir", "ailes longues", "noir", "longues"]]},
      perso: {m: "d", v: [90, 30, 30, 10], t: "Données personnalisées", n: [["classe 1"], ["classe 2"], ["classe 3"], ["classe 4"]]}};
    var FR = {d: [9 / 16, 3 / 16, 3 / 16, 1 / 16], u: [0.25, 0.25, 0.25, 0.25], t: [0.75, 0.25]}, NM = {d: "9 : 3 : 3 : 1", u: "1 : 1 : 1 : 1", t: "3 : 1"};
    var pre = k.select("Jeu de données", Object.keys(DATA).map(function(x){ return [x, DATA[x].t]; }), "pois", function(v){ stop(); charge(v); });
    var model = k.seg("Modèle attendu", [["d", "9:3:3:1"], ["u", "1:1:1:1"], ["t", "3:1"]], "d", stop), sl = [0, 1, 2, 3].map(function(i){ return k.slider("Effectif de la classe " + (i + 1), 0, 1000, 1, DATA.pois.v[i], "", function(){ stop(); pre.set("perso"); }); });
    var demo = D.demo(k, function(){ vu = ""; drive(0); }), ro = k.readouts(["Total", "χ²", "Seuil à 5 %", "Probabilité (p)"]), nt = D.note(k), vu = "";
    function stop(){ demo.stop(); wake = 2; }
    function charge(v){ var d = DATA[v], i; pre.set(v); model.set(d.m); for (i = 0; i < 4; i++) sl[i].set(d.v[i]); }
    function drive(t){ var v = t < 14.2 ? "pois" : "dros"; if (v !== vu){ vu = v; charge(v); } }
    function erfc(x){ var t = 1 / (1 + 0.5 * x), y = t * Math.exp(-x * x - 1.26551223 + t * (1.00002368 + t * (0.37409196 + t * (0.09678418 + t * (-0.18628806 + t * (0.27886807 + t * (-1.13520398 + t * (1.48851587 + t * (-0.82215223 + t * 0.17087277))))))))); return y; }
    function ck(v){ return v >= 99.995 ? D.fx(v, 0) : D.fx(v, 2); }
    var TI = [[0, "Mendel : un écart dû au hasard ?"],
      [3.2, [["Sa loi prévoit "], ["9 : 3 : 3 : 1", "BL"]]],
      [5.8, [["On additionne les écarts", "VE"]]],
      [9.2, [["χ² ≈ 0,47", "VE"], [" : le hasard suffit"]], ["sous le seuil de 7,81 : on garde la loi"]],
      [14.2, "Et les mouches de Morgan ?"],
      [17, [["χ² ≈ 1 003", "VE"], [" : loin du seuil"]]],
      [20.6, [["Le hasard ne suffit plus", "RO"]], ["les deux gènes sont souvent transmis ensemble : ils sont liés", "les deux gènes sont liés"]]];
    /* ---- gestes : le sommet d'une barre ---- */
    c.pointer(function(type, q){ var p = V.pt(q), b = -1; G.b.forEach(function(z, i){ if (Math.abs(p.x - z.x) < z.w / 2 + 12 && Math.abs(p.y - z.y) < 26) b = i; });
      if (type === "move"){ c.cv.style.cursor = b >= 0 ? "ns-resize" : "default"; return; } if (type === "down" && b >= 0){ stop(); drag = b; vfix = G.m; }
      if ((type === "down" || type === "drag") && drag >= 0){ sl[drag].set(D.clamp(Math.round((G.yb - p.y) / (G.yb - G.yt) * vfix), 0, 1000)); pre.set("perso"); wake = 1; } if (type === "up"){ drag = -1; vfix = 0; wake = 1; } });
    /* pois dessiné au trait : rond ou ridé, vert = hachuré */
    function pois(ctx, x, y, r, i){ var ri = i > 1, v = i % 2, P = function(q){ for (var a = 0; a <= 48; a++){ var g = a / 48 * 6.2832, e = ri ? r * (1 + 0.10 * Math.cos(7 * g) + 0.05 * Math.sin(4 * g)) : r; q[a ? "lineTo" : "moveTo"](x + e * Math.cos(g), y + e * Math.sin(g)); } }; if (v) M.hach(ctx, P, "EN", 4, [x - r * 1.3, y - r * 1.3, x + r * 1.3, y + r * 1.3]); D.raw(ctx, function(){ ctx.save(); ctx.strokeStyle = M.col(ctx, "EN"); ctx.lineWidth = 1.6; ctx.lineJoin = "round"; ctx.beginPath(); P(ctx); ctx.stroke(); ctx.restore(); }); if (ri && !v) M.line(ctx, [[x - r * 0.45, y - r * 0.2], [x - r * 0.1, y + r * 0.1], [x + r * 0.3, y - r * 0.15]], "EN", 1); }
    /* ---- dessin ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), mo = model.value, fr = FR[mo], nc = fr.length, O = [], N = 0, i, set = DATA[pre.value] || DATA.perso, u = function(a, b){ return on ? D.u(t, a, b) : 1; }, mor = on && t >= 14.2;
      for (i = 0; i < nc; i++){ O.push(+sl[i].value); N += O[i]; } var E = fr.map(function(f){ return f * N; }), K = O.map(function(o, i){ return E[i] > 0 ? (o - E[i]) * (o - E[i]) / E[i] : 0; }), chi = K.reduce(function(a, b){ return a + b; }, 0), df = nc - 1, cr = df === 1 ? 3.84 : 7.81, z = Math.sqrt(chi / 2), p = df === 1 ? erfc(z) : erfc(z) + Math.sqrt(2 * chi / Math.PI) * Math.exp(-chi / 2), small = N > 0 && E.some(function(e){ return e < 5; }), rej = chi > cr; if (N === 0) p = 1;
      ctx.save(); ctx.translate(-V.ox, 0); M.page(ctx, c.W / V.sc, H + 2); ctx.restore();
      var tx = "χ² " + (Math.abs(chi - +chi.toFixed(2)) < 1e-9 ? "=" : "≈") + " " + ck(chi);
      if (on) M.head(ctx, W, h[1], h[2], h[0] ? D.u(t, h[0], h[0] + 0.3) : 1); else if (!N) M.head(ctx, W, "Aucun effectif", "glisse un sommet de barre vers le haut"); else M.head(ctx, W, rej ? [[tx, "VE"], [" : "], ["modèle rejeté", "RO"]] : [[tx, "VE"], [" : non rejeté"]], rej ? ["au-dessus du seuil de " + D.fx(cr, 2) + " : le hasard seul ne suffit pas", "au-dessus du seuil de " + D.fx(cr, 2)] : ["sous le seuil de " + D.fx(cr, 2) + " : écart compatible avec le hasard", "sous le seuil de " + D.fx(cr, 2)]);
      /* instants d'apparition : attendu, termes, somme */
      var tE = mor ? [15.1, 15.6] : [3.4, 4], t1 = mor ? 15.8 : 6.1, pas = mor ? 0.22 : 0.7, tS = mor ? 17 : 9.2, som = !on || t >= tS;
      M.eq(ctx, [["χ²", "VE"], " = ", {g: "∑"}, {f: [{p: [["*O*", "OR"], " − ", ["*E*", "BL"]], e: "2"}, ["*E*", "BL"]]}, som && N ? (tx.indexOf("≈") > 0 ? " ≈ " : " = ") : " = ", [som && N ? ck(chi) : "?", "VE"]], W / 2, 128, {s: mob ? 34 : 39, mx: W - 30});
      /* barres : observé (plein), attendu (trait pointillé) */
      var xl = 18, cw = (W - 36) / nc, bw = Math.min(64, cw * 0.56), yb = G.yb = 332, yt = G.yt = 198, vm = vfix || Math.max(20, Math.max.apply(0, O.concat(E))) * 1.02; G.m = vm; G.b = []; var gr = on ? (mor ? D.ease(D.u(t, 14.2, 15.1)) : 0.8 + 0.2 * D.ease(D.u(t, 0, 1.4))) : 1, yv = function(v){ return yb - (yb - yt) * Math.min(1.04, v / vm); };
      for (i = 0; i < nc; i++){ var x = xl + cw * (i + 0.5), yo = yb - (yb - yv(O[i])) * gr, ye = yv(E[i]), oE = u(tE[0], tE[1]), oK = u(t1 + i * pas, t1 + i * pas + 0.4), ac = on && !mor && t >= t1 + i * pas && t < t1 + (i + 1) * pas && t < 9.2;
        M.zone(ctx, function(q){ q.rect(x - bw / 2, yo, bw, yb - yo); }, "OR", 0.22); M.line(ctx, [[x - bw / 2, yb], [x - bw / 2, yo], [x + bw / 2, yo], [x + bw / 2, yb]], "OR", 2.2);
        if (oE > 0 && N){ ctx.save(); ctx.globalAlpha *= oE; M.line(ctx, [[x - bw / 2 - 9, ye], [x + bw / 2 + 9, ye]], "BL", 2.4, [6, 4]); ctx.restore(); }
        /* écart entre l'observé et l'attendu, s'il se voit */
        if (oK > 0 && Math.abs(yo - ye) > 9) M.fl(ctx, x + bw / 2 + 5, ye, x + bw / 2 + 5, D.lerp(ye, yo, oK), "VE", 2.6, 10);
        var haut = Math.min(yo, oE > 0.3 && N && Math.abs(ye - yo) < 24 ? ye : yo); M.T(ctx, D.fx(O[i], 0), x, haut - (on ? 13 : 20), {s: mob ? 17 : 19, c: "OR", a: "center", fond: oE > 0.3 && ye < haut - 2 && ye > haut - 34});
        if (!on){ M.poi(ctx, x, yo, "OR", drag === i ? 9 : 7.5); } G.b.push({x: x, y: yo, w: bw});
        var nm = set.n[i], l1 = mob && nm[2] || nm[0], l2 = nm[1] && (mob && nm[3] || nm[1]); if (set === DATA.pois){ pois(ctx, x, yb + 16, 9, i); M.T(ctx, l1, x, yb + 36, {s: mob ? 14.5 : 16, st: "i", a: "center"}); } else { M.T(ctx, l1, x, yb + (l2 ? 16 : 24), {s: mob ? 14.5 : 16, st: "i", a: "center"}); if (l2) M.T(ctx, l2, x, yb + 34, {s: mob ? 14.5 : 16, st: "i", a: "center"}); }
        if (oE > 0 && N){ ctx.save(); ctx.globalAlpha *= oE; M.T(ctx, D.nz(E[i], 2), x, yb + 57, {s: mob ? 16 : 18, c: "BL", a: "center"}); ctx.restore(); }
        if (oK > 0 && N){ ctx.save(); ctx.globalAlpha *= oK; M.T(ctx, K[i] >= 100 ? D.fx(K[i], K[i] < 1000 ? 1 : 0) : D.fx(K[i], 2), x, yb + 81, {s: (mob ? 17 : 20) + (ac ? 3 : 0), c: "VE", a: "center", st: ac ? "b" : ""}); if (i) M.T(ctx, "+", x - cw / 2, yb + 81, {s: mob ? 17 : 20, a: "center"}); ctx.restore(); } }
      M.line(ctx, [[xl, yb], [W - xl, yb]], "EN", 1.8);
      /* loi du χ² : aire rouge au-delà du seuil, aire hachurée au-delà de la valeur trouvée */
      var loin = chi > 13.4, f = df === 1 ? function(x){ return Math.exp(-x / 2) / Math.sqrt(2 * Math.PI * Math.max(x, 1e-3)); } : function(x){ return Math.sqrt(x) * Math.exp(-x / 2) / 2.5066; }, ym = df === 1 ? 0.5 : 0.26;
      ctx.save(); var A = M.axes(ctx, {L: mob ? 30 : 40, R: W - (mob ? 42 : 52), T: 446, B: 556, x0: 0, x1: 14, y0: 0, y1: ym, xt: [0, 2, 4, 6, 8, 10, 12].map(function(v){ return [v, Math.abs(v - cr) < 0.9 ? null : "" + v]; }), yt: [], nx: loin && som ? null : "χ²"}), sous = function(a, b){ return function(q){ q.moveTo(A.X(a), A.B); for (var j = 0; j <= 60; j++){ var v = a + (b - a) * j / 60; q.lineTo(A.X(v), A.Y(Math.min(ym, f(v)))); } q.lineTo(A.X(b), A.B); q.closePath(); }; };
        M.zone(ctx, sous(cr, 14), "RO", 0.40); M.courbe(ctx, function(v){ return Math.min(ym * 1.2, f(v)); }, A, 0.001, 14, "EN", 2.4); M.line(ctx, [[A.X(cr), A.T + 4], [A.X(cr), A.B + 4]], "RO", 2, [6, 4]); M.T(ctx, D.fx(cr, 2), A.X(cr), A.B + 15, {s: 16, c: "RO", a: "center"});
        M.T(ctx, "seuil", A.X(cr) + 7, A.T + 10, {s: 16, c: "RO", st: "i"}); M.T(ctx, "5 % au-delà", A.X(cr) + 7, A.T + 30, {s: mob ? 14 : 15.5, c: "RO", st: "i"});
        if (N && som){ var w = on ? D.ease(mor ? D.u(t, 17, 18.2) : D.u(t, 9.2, 10.4)) : 1, xx = A.X(Math.min(13.7, chi) * w), op = on ? (mor ? 0 : D.u(t, 10.8, 11.3)) : 1, bout = loin && w > 0.86;
          if (chi < 10 && op > 0){ ctx.save(); ctx.globalAlpha *= op; M.hach(ctx, sous(chi, 14), "VE", 7, [A.L, A.T, A.R, A.B]); if (p > 0.15) M.T(ctx, D.fx(p * 100, 0) + " %", A.X(Math.max(chi + 1.2, df === 1 ? 1.5 : 2.2)), A.B - (df === 1 ? 14 : 24), {s: 18, c: "VE", a: "center", fond: 1}); ctx.restore(); }
          /* valeur hors du graphe : une flèche au bout, au-dessus de l'axe, qui reste lisible ainsi que le seuil */
          if (bout){ M.fl(ctx, A.R - 44, A.B - 15, A.R + 12, A.B - 15, "VE", 4, 15); M.T(ctx, tx, A.R + 12, A.B - 35, {s: 18, c: "VE", a: "right"}); } else { if (!loin) M.line(ctx, [[xx, A.B], [xx, A.Y(Math.min(ym, f(Math.max(0.05, chi * w))))]], "VE", 2); M.pt(ctx, xx, A.B, "VE", 7); } }
        ctx.restore();
      M.leg(ctx, W, H - 22, [["*O* : observé", "OR"], ["*E* : attendu", "BL"], ["χ² : écart total", "VE"]], mob ? 14 : 16); V.end();
      /* cases et note */
      var q = on && !som; ro.set(0, N); ro.set(1, q || !N ? "?" : ck(chi)); ro.set(2, D.fx(cr, 2)); ro.set(3, q || !N ? "?" : p < 0.001 ? "< 0,001" : D.nz(p, 3));
      if (q){ nt("Effectifs observés en orange, attendus avec le modèle " + NM[mo] + " en bleu."); return; } if (!N){ nt("Aucun effectif : règle les curseurs ou glisse les barres.", "warn"); return; }
      var x1 = (mo === "t" ? " <i>Modèle 3 : 1 : seules les classes 1 et 2 comptent ; les curseurs 3 et 4 sont ignorés.</i>" : "") + (small ? " <i>Attention : un effectif attendu est inférieur à 5, le test est peu fiable.</i>" : "");
      if (rej) nt(tx + " &gt; seuil " + D.fx(cr, 2) + " : avec le hasard seul, un écart au moins aussi grand arriverait moins de 5 fois sur 100. <b>On rejette le modèle</b>." + (pre.value === "dros" && mo === "u" ? " Pour un test-cross dihybride, cela signale des gènes liés. Ailes courtes : mutation <i>vestigial</i>." : "") + x1, "warn"); else nt(tx + " ≤ seuil " + D.fx(cr, 2) + " : l'écart est compatible avec le hasard. <b>Le modèle n'est pas rejeté.</b>" + x1, small ? "warn" : "ok"); }
    k.draw(function(){ wake = 1; render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); render(); } else if ((wake -= dt) > 0 || drag >= 0) render(); }).play(); drive(0);
  }
});
})();
/* </v8 b6-c02-khi2> */


SFA.sim({
  id: "b6-c02-explosion", ch: "c02", tag: "Pour aller plus loin",
  titre: "Combien de gènes ? L'explosion des combinaisons",
  resume: "Avec n gènes hétérozygotes, les gamètes différents sont 2ⁿ et les cases d'un échiquier 4ⁿ : obtenir un double récessif devient vite improbable.",
  but: "À l'ouverture, n monte de 1 à 23 paires de chromosomes (le cas humain) : le nombre de génotypes, 3ⁿ, dépasse la population de la France puis celle de la Terre ; 2ⁿ, le nombre de gamètes différents, atteint 8,4 millions. Ensuite la cellule reprend sa méiose : chaque paire (bleu = chromosome reçu du père, bordeaux = reçu de la mère) s'oriente au hasard ; la méiose I donne deux cellules aux combinaisons complémentaires, puis la méiose II donne 4 gamètes (2 de chaque type) qui rejoignent la collection. Touche une paire pour la retourner, règle n et compte les gamètes différents obtenus.",
  aRetenir: "Pour n gènes hétérozygotes indépendants : 2ⁿ gamètes différents, 3ⁿ génotypes possibles, 2ⁿ phénotypes (dominance complète), 4ⁿ cases d'échiquier, et P(tout récessif) = (1/4)ⁿ. Chez l'humain (23 paires), 2²³ ≈ 8,4 millions de gamètes différents par le seul brassage interchromosomique, avant même le crossing-over.",
  piege: "Ces calculs supposent des gènes indépendants (sur des chromosomes différents) et tous hétérozygotes. Les gènes liés (même chromosome) ne se combinent pas librement, et la plupart des gènes ne sont pas hétérozygotes chez un individu donné.",
  build: function(k, S){
    var D = window.B6S, mob = window.innerWidth < 760;
    var c = k.canvas(0, {ratio: mob ? 2.0 : 1.32});
    var n = k.slider("Gènes hétérozygotes indépendants (n)", 1, 23, 1, 4, "", function(){ demo = null; resetAll(); prime(); });
    var m = k.slider("Descendants obtenus", 1, 200, 1, 16, "", function(){ demo = null; });
    k.button("+ 100 gamètes d'un coup", function(){ demo = null; for (var i = 0; i < 25; i++){ var o = randO(), oc = (~o) & ((1 << n.value) - 1); addG(o); addG(o); addG(oc); addG(oc); } });
    k.button("Revoir l'explosion (1 → 23)", function(){ demo = {t: 0}; });
    var ro = k.readouts(["Gamètes différents 2ⁿ", "Génotypes 3ⁿ", "Cases de l'échiquier 4ⁿ", "P(tout récessif)", "P(au moins un) parmi les descendants", "Descendants pour 95 % de chances"]);
    var note = k.note("", "");
    var CP = "#4f6d8f", CMo = "#8e3b52", T = 0, ph = 0.8, ori = 0, nori = 0, dom = 0, seen = {}, nSeen = 0, made = 0, gal = [], fly = [], pairs = [], rnd = Math.random, sent = false, demo = {t: 0};
    var UP = "ABCDEFGHIJKLMNOPQRSTUVW", LO = UP.toLowerCase();
    function grp(v){ return String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, " "); }
    function sup(v){ return String(v).split("").map(function(d){ return "⁰¹²³⁴⁵⁶⁷⁸⁹"[+d]; }).join(""); }
    function randO(){ var o = 0; for (var i = 0; i < n.value; i++) if (rnd() < 0.5) o |= 1 << i; return o; }
    /* un gamète = pour chaque paire, le chromosome qui part à droite : bit = 1 → chromosome paternel */
    function addG(o){ var key = o & ((1 << n.value) - 1); made++; if (!seen[key]){ seen[key] = 1; nSeen++; } gal.push(key); if (gal.length > 40) gal.shift(); }
    function resetAll(){ sent = false; var r = B.rng(5 + n.value * 17); dom = 0; for (var i = 0; i < n.value; i++) if (r() < 0.5) dom |= 1 << i; ori = randO(); nori = ori; seen = {}; nSeen = 0; made = 0; gal = []; fly = []; ph = 0; }
    /* démarrage : deux méioses déjà faites (huit gamètes, deux de chaque type par méiose), pour que la collection ne soit pas vide */
    function prime(){ for (var q = 0; q < 2; q++){ var o = randO(), oc = (~o) & ((1 << n.value) - 1); addG(o); addG(o); addG(oc); addG(oc); } }
    function letters(key){ var s = ""; for (var i = 0; i < (n.value > 8 ? 4 : n.value); i++){ var pat = (key >> i) & 1; s += ((dom >> i) & 1) === pat ? UP[i] : LO[i]; } return s; }
    c.pointer(function(t, p){ if (t !== "down") return; demo = null; pairs.forEach(function(pp){ if (Math.abs(p.y - pp.y) < pp.h / 2 + 2 && Math.abs(p.x - pp.x) < pp.h * 1.4){ nori ^= 1 << pp.i; if (ph > 0.6){ ph = 0; sent = false; } } }); });
    /* chromosome répliqué : deux chromatides sœurs, centromère pincé */
    function chromo(ctx, x, y, h, col, lab){
      var w = Math.max(2, h * 0.17), cy = y - h * 0.1, half = w * 0.55;
      [-1, 1].forEach(function(sd){ var xc = x + sd * half, g = ctx.createLinearGradient(xc - w / 2, 0, xc + w / 2, 0); g.addColorStop(0, D.sh(col, 0.35)); g.addColorStop(0.5, col); g.addColorStop(1, D.sh(col, -0.35));
        D.cap(ctx, xc, y - h / 2 + w / 2, xc + sd * w * 0.08, cy - w * 0.35, w, g); D.cap(ctx, xc + sd * w * 0.08, cy + w * 0.35, xc + sd * w * 0.2, y + h / 2 - w / 2, w, g); });
      ctx.fillStyle = D.sh(col, -0.4); ctx.beginPath(); ctx.ellipse(x, cy, w * 0.95, w * 0.42, 0, 0, 6.2832); ctx.fill();
      if (lab && h >= 22) D.T(ctx, lab, x, y + h * 0.22, {s: 11, w: 800, c: "#fff", halo: "rgba(20,25,35,.85)", hw: 3});
    }
    function gameteCell(ctx, x, y, r, key, nn){
      D.shadow(ctx, x, y + r * 0.98, r * 0.9, r * 0.22, 0.3);
      var g = ctx.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.1, x, y, r); g.addColorStop(0, "rgba(255,250,240,.75)"); g.addColorStop(0.75, "rgba(236,222,200,.45)"); g.addColorStop(1, "rgba(200,180,150,.55)");
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "rgba(240,225,200,.8)"; ctx.lineWidth = 1.2; ctx.stroke();
      ctx.fillStyle = "rgba(170,150,210,.35)"; ctx.beginPath(); ctx.ellipse(x, y + r * 0.05, r * 0.6, r * 0.5, 0, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "rgba(150,130,200,.6)"; ctx.lineWidth = 0.8; ctx.stroke();
      var k2 = Math.min(nn, 12), bw = Math.min(3.4, r * 1.0 / k2 * 1.1);
      for (var i = 0; i < k2; i++){ var pat = (key >> i) & 1, xx = x - (k2 - 1) * bw * 0.65 + i * bw * 1.3; D.cap(ctx, xx, y - r * 0.26, xx, y + r * 0.3, bw, pat ? CP : CMo); }
      ctx.fillStyle = "rgba(255,255,255,.55)"; ctx.beginPath(); ctx.ellipse(x - r * 0.4, y - r * 0.5, r * 0.25, r * 0.12, -0.6, 0, 6.2832); ctx.fill();
    }
    var grain = []; (function(){ var r = B.rng(11); for (var i = 0; i < 90; i++) grain.push([r() * 2 - 1, r() * 2 - 1, 0.6 + r() * 1.2]); })();
    /* champ du microscope (tissu flou), dessiné une fois par taille de canevas */
    var fieldCv = null, fieldKey = "";
    function field(W, H, fx, fy, Rf){
      var dpr = c.cv.width / W, key = W + "x" + H + "x" + Math.round(Rf);
      if (fieldKey === key) return fieldCv;
      fieldCv = document.createElement("canvas"); fieldCv.width = Math.round(W * dpr); fieldCv.height = Math.round(H * dpr); fieldKey = key;
      var g = fieldCv.getContext("2d"); g.setTransform(dpr, 0, 0, dpr, 0, 0);
      g.fillStyle = "#07090d"; g.fillRect(0, 0, W, H);
      g.save(); g.beginPath(); g.arc(fx, fy, Rf, 0, 6.2832); g.clip();
      var bgf = g.createRadialGradient(fx - Rf * 0.2, fy - Rf * 0.3, Rf * 0.1, fx, fy, Rf); bgf.addColorStop(0, "#f3e4ee"); bgf.addColorStop(1, "#d9bfd3"); g.fillStyle = bgf; g.fillRect(fx - Rf, fy - Rf, 2 * Rf, 2 * Rf);
      /* coupe de tube séminifère floue : cellules voisines (cytoplasme rose, noyaux violets) */
      g.filter = "blur(5px)"; var r = B.rng(29);
      for (var i = 0; i < 46; i++){ var a = r() * 6.2832, d = Math.sqrt(r()) * Rf * 1.05, x = fx + Math.cos(a) * d, y = fy + Math.sin(a) * d, s = Rf * (0.09 + r() * 0.08);
        g.fillStyle = "rgba(214,150,190,.55)"; g.beginPath(); g.ellipse(x, y, s * 1.2, s, a, 0, 6.2832); g.fill();
        g.fillStyle = "rgba(110,70,150,.55)"; g.beginPath(); g.arc(x + s * 0.1, y, s * 0.45, 0, 6.2832); g.fill(); }
      g.filter = "none";
      var vig = g.createRadialGradient(fx, fy, Rf * 0.72, fx, fy, Rf); vig.addColorStop(0, "rgba(0,0,0,0)"); vig.addColorStop(1, "rgba(0,0,0,.55)"); g.fillStyle = vig; g.fillRect(fx - Rf, fy - Rf, 2 * Rf, 2 * Rf);
      g.restore();
      g.strokeStyle = "rgba(160,170,185,.35)"; g.lineWidth = 3; g.beginPath(); g.arc(fx, fy, Rf + 1.5, 0, 6.2832); g.stroke();
      return fieldCv;
    }
    function sig3(p){ return p >= 1e-3 ? p.toPrecision(3).replace(".", ",") : S.sci(p, 2); }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, N = n.value, i, tot = Math.pow(2, N);
      c.clear();
      /* mise en page : la cellule (objet principal) occupe la moitié du cadre */
      var titleH = mob ? 56 : 48, rx = W * (mob ? 0.44 : 0.42), ry = H * (mob ? 0.285 : 0.3), cx = W / 2, cy = titleH + 4 + ry, Rf = Math.max(W * 0.49, ry * 1.05);
      ctx.drawImage(field(W, H, cx, cy, Rf), 0, 0, W, H);
      /* le chiffre-chute : 2ⁿ en grand */
      var big = "2" + sup(N) + " = " + grp(tot), wb = D.tw(ctx, big, 24, 800);
      D.T(ctx, big, 14, 24, {s: 24, w: 800, c: "#ffffff", a: "left", halo: "rgba(7,9,13,.8)", hw: 4});
      if (!mob) D.T(ctx, "gamètes différents", 26 + wb, 27, {s: 12, w: 800, c: "#cdd9e5", a: "left", halo: "rgba(7,9,13,.8)"});
      else D.T(ctx, "gamètes différents", 14, 46, {s: 12, w: 800, c: "#cdd9e5", a: "left", halo: "rgba(7,9,13,.8)"});
      /* barre d'échelle : la cellule (spermatocyte en division) mesure environ 20 µm de long */
      var bar = 5 * (2 * rx) / 20; D.cap(ctx, W - 14 - bar, 30, W - 14, 30, 3, "#ffffff"); D.T(ctx, "5 µm", W - 14 - bar / 2, 17, {s: 11, w: 800, c: "#ffffff", halo: "rgba(7,9,13,.8)"});
      /* cellule en méiose */
      var m2 = D.ease((ph - 2.45) / 0.5); ctx.save(); ctx.globalAlpha = 1 - m2;
      var ana = D.ease((ph - 1.0) / 0.7), pinch = D.ease((ph - 1.55) / 0.45) * 0.45;
      function cellPath(sc){ ctx.beginPath(); for (var q = 0; q <= 64; q++){ var a = q / 64 * 6.2832, sx = Math.cos(a), sy = Math.sin(a), pk = 1 - pinch * Math.exp(-sx * sx * 18); ctx.lineTo(cx + rx * sc * sx, cy + ry * sc * sy * pk); } ctx.closePath(); }
      D.shadow(ctx, cx + 6, cy + ry * 0.92, rx * 0.95, ry * 0.18, 0.25);
      var gcell = ctx.createRadialGradient(cx - rx * 0.3, cy - ry * 0.4, 10, cx, cy, rx); gcell.addColorStop(0, "#fdf8fb"); gcell.addColorStop(0.75, "#eadbe7"); gcell.addColorStop(1, "#cdb0c9");
      cellPath(1); ctx.fillStyle = gcell; ctx.fill();
      ctx.save(); cellPath(0.985); ctx.clip(); grain.forEach(function(gq){ ctx.fillStyle = "rgba(120,80,120,.13)"; ctx.beginPath(); ctx.arc(cx + gq[0] * rx * 0.95, cy + gq[1] * ry * 0.95, gq[2] * 1.3, 0, 6.2832); ctx.fill(); }); ctx.restore();
      cellPath(1); ctx.lineWidth = 2.4; ctx.strokeStyle = "rgba(255,255,255,.85)"; ctx.stroke(); cellPath(0.975); ctx.lineWidth = 1; ctx.strokeStyle = "rgba(150,110,150,.55)"; ctx.stroke();
      ctx.strokeStyle = "rgba(255,255,255,.55)"; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(cx, cy, rx * 0.9, ry * 0.88, 0, 3.6, 4.4); ctx.stroke();
      /* fuseau */
      var pL = cx - rx * 0.84, pR = cx + rx * 0.84; [pL, pR].forEach(function(px){ S.draw.glow(c, px, cy, 20, "#ffcf5a", 0.5); D.ball(ctx, px, cy, 4.5, "#e0a030"); });
      var ND = N > 8 ? 4 : N, top = cy - ry * (N > 8 ? 0.66 : 0.8), bot = cy + ry * (N > 8 ? 0.56 : 0.8), sp = (bot - top) / ND, hC = Math.min(mob ? 60 : 62, sp * 0.84), dX = Math.max(hC * 0.36, 6);
      pairs = [];
      var spread = dX + ana * (rx * 0.55 - dX);
      ctx.save(); ctx.strokeStyle = "rgba(120,100,130,.3)"; ctx.lineWidth = 0.9;
      for (i = 0; i < ND; i++){ var yy = top + sp * (i + 0.5); ctx.beginPath(); ctx.moveTo(pL, cy); ctx.lineTo(cx - spread, yy); ctx.moveTo(pR, cy); ctx.lineTo(cx + spread, yy); ctx.stroke(); }
      ctx.restore();
      if (ph < 1.0){ ctx.save(); ctx.setLineDash([4, 5]); ctx.strokeStyle = "rgba(90,70,110,.3)"; ctx.beginPath(); ctx.moveTo(cx, top - 8); ctx.lineTo(cx, bot + 8); ctx.stroke(); ctx.restore(); }
      var sw = D.ease(ph / 0.6);
      for (i = 0; i < ND; i++){
        var y = top + sp * (i + 0.5), o0 = (ori >> i) & 1, o1 = (nori >> i) & 1, s0 = o0 ? 1 : -1, s1 = o1 ? 1 : -1;
        var sgn = ph < 0.6 ? s0 + (s1 - s0) * sw : s1, lift = ph < 0.6 && o0 !== o1 ? Math.sin(sw * Math.PI) * hC * 0.5 : 0;
        var xP = cx + sgn * spread, xM = cx - sgn * spread, dP = ((dom >> i) & 1) === 1;
        chromo(ctx, xP, y - lift, hC, CP, dP ? UP[i] : LO[i]); chromo(ctx, xM, y + lift, hC, CMo, dP ? LO[i] : UP[i]);
        pairs.push({i: i, x: cx, y: y, h: Math.max(hC, 12)});
      }
      ctx.restore();
      /* méiose II : quatre cellules, deux de chaque type */
      var cells4 = [[cx + rx * 0.5, cy - ry * 0.45, 1], [cx + rx * 0.5, cy + ry * 0.45, 1], [cx - rx * 0.5, cy - ry * 0.45, 0], [cx - rx * 0.5, cy + ry * 0.45, 0]], r4 = Math.min(rx * 0.32, ry * 0.46);
      if (m2 > 0){ ctx.save(); ctx.globalAlpha = m2; cells4.forEach(function(q4){ var ox = cx + (q4[0] - cx) * (0.6 + 0.4 * m2), oy = cy + (q4[1] - cy) * m2;
          var g4 = ctx.createRadialGradient(ox - r4 * 0.3, oy - r4 * 0.4, 2, ox, oy, r4); g4.addColorStop(0, "#fdf8fb"); g4.addColorStop(0.8, "#eadbe7"); g4.addColorStop(1, "#cdb0c9");
          ctx.fillStyle = g4; ctx.beginPath(); ctx.arc(ox, oy, r4, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "rgba(255,255,255,.85)"; ctx.lineWidth = 2; ctx.stroke();
          var bw4 = Math.min(7, r4 * 1.2 / ND / 1.4); for (var i4 = 0; i4 < ND; i4++){ var right = ((nori >> i4) & 1) === 1, col4 = (q4[2] ? right : !right) ? CP : CMo, xx4 = ox - (ND - 1) * bw4 * 0.75 + i4 * bw4 * 1.5; D.cap(ctx, xx4, oy - r4 * 0.42, xx4, oy + r4 * 0.42, bw4, col4); } });
        ctx.restore(); }
      if (N > 8 && m2 < 0.5) D.tag(ctx, "+ " + (N - 4) + " autres paires", cx, bot + 16, {s: 12});
      var stage = demo ? "Le nombre de paires augmente…" : ph < 0.6 ? "Chaque paire s'oriente au hasard" : ph < 1.05 ? "Métaphase I : paires alignées à l'équateur" : ph < 1.75 ? "Anaphase I : chaque chromosome part vers un pôle" : ph < 2.45 ? "Fin de méiose I : deux cellules aux combinaisons complémentaires" : "Méiose II : 4 gamètes, 2 de chaque type";
      var sub = ph >= 1.75 && ph < 2.45 && !demo ? "(après la méiose II : 4 gamètes, 2 de chaque type)" : "";
      var lines = [[stage, 12, 800, "#ffffff"]];
      if (D.tw(ctx, stage, 12, 800) > W - 20){ var cut = stage.lastIndexOf(" ", Math.floor(stage.length * 0.55)); lines = [[stage.slice(0, cut), 12, 800, "#ffffff"], [stage.slice(cut + 1), 12, 800, "#ffffff"]]; }
      if (sub) lines.push([sub, 11, 700, "#e6d6e6"]);
      var ly0 = cy + ry + 14;
      lines.forEach(function(ln, q){ D.T(ctx, ln[0], W / 2, ly0 + q * 15, {s: ln[1], w: ln[2], c: ln[3], halo: "rgba(7,9,13,.85)", hw: 4}); });
      /* collection de gamètes : une rangée basse */
      var gy0 = ly0 + (mob ? 40 : 26), gh = 70;
      D.card(ctx, 10, gy0, W - 20, gh, {r: 10, fill: "rgba(12,16,24,.82)", stroke: false, sa: 0.3});
      D.T(ctx, N <= 6 ? "Gamètes produits : " + made + " · types vus : " + nSeen + " sur " + tot : "Tu vois " + nSeen + " types de gamètes sur " + grp(tot) + " possibles", 20, gy0 + 13, {s: 11, w: 800, c: "#e8f1f7", a: "left"});
      var K = mob ? 6 : 8, gr = Math.min(15, (W - 40) / K / 2.8), shown = gal.slice(-K), gyy = gy0 + 36;
      for (i = 0; i < shown.length; i++){ var gx = 10 + (W - 20) * (i + 0.5) / K; gameteCell(ctx, gx, gyy, gr, shown[i], ND); D.T(ctx, letters(shown[i]) + (N > 8 ? "…" : ""), gx, gyy + gr + 10, {s: 11, w: 800, c: "#e8f1f7", mono: true}); }
      fly.forEach(function(f){ if (T < f.t) return; var u = D.ease((T - f.t) / 0.7), q4 = cells4[f.c], x0 = q4[0], y0f = q4[1], x1 = 10 + (W - 20) * (K - 0.5) / K; gameteCell(ctx, x0 + (x1 - x0) * u, y0f + (gyy - y0f) * u - Math.sin(u * Math.PI) * 30, gr * (1.6 - 0.6 * u), f.key, ND); });
      /* encart : courbes 2ⁿ, 3ⁿ, 4ⁿ (échelle logarithmique) */
      var sy0 = gy0 + gh + 6, sh = H - sy0 - 8;
      D.card(ctx, 10, sy0, W - 20, sh, {r: 10, fill: "rgba(255,255,255,.95)", stroke: false});
      var L = 38, R = W - (mob ? 40 : 46), Tt = sy0 + 10, Bb = sy0 + sh - 18, X = function(v){ return L + (v - 1) / 22 * (R - L); }, Y = function(e){ return Bb - e / 14 * (Bb - Tt); };
      D.T(ctx, "n = 1", X(1), Bb + 10, {s: 11, w: 700, c: "#8a95a3", a: "left"}); D.T(ctx, "n = 23", X(23), Bb + 10, {s: 11, w: 700, c: "#8a95a3", a: "right"});
      D.T(ctx, "10" + sup(14), L - 4, Tt + 4, {s: 11, w: 700, c: "#8a95a3", a: "right"}); D.T(ctx, "1", L - 4, Bb, {s: 11, w: 700, c: "#8a95a3", a: "right"});
      [[Math.log10(6.8e7), "France"], [Math.log10(8.1e9), "Terre"]].forEach(function(rf){ ctx.save(); ctx.setLineDash([4, 4]); ctx.strokeStyle = "#9aa6b5"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(L, Y(rf[0])); ctx.lineTo(R, Y(rf[0])); ctx.stroke(); ctx.restore(); D.T(ctx, rf[1], L + 4, Y(rf[0]) + (rf[1] === "France" ? 8 : -7), {s: 11, w: 800, c: "#5f6b7a", a: "left"}); });
      [[2, "2ⁿ", "#3f6fa6"], [3, "3ⁿ", "#c58a1c"], [4, "4ⁿ", "#8e3b52"]].forEach(function(q){
        ctx.strokeStyle = q[2]; ctx.lineWidth = 2; ctx.beginPath(); for (var v = 1; v <= 23; v += 0.25){ var e = Math.min(14, v * Math.log10(q[0])); if (v === 1) ctx.moveTo(X(v), Y(e)); else ctx.lineTo(X(v), Y(e)); } ctx.stroke();
        var e2 = N * Math.log10(q[0]); if (e2 <= 14){ S.draw.glow(c, X(N), Y(e2), 11, q[2], 0.4); D.ball(ctx, X(N), Y(e2), 4.5, q[2]); }
        var ve = Math.min(23, 14 / Math.log10(q[0])); D.T(ctx, q[1], X(ve) + 6, Y(Math.min(14, ve * Math.log10(q[0]))), {s: 11, w: 800, c: q[2], a: "left"}); });
      var eT = Math.log10(8.1e9), v3 = eT / Math.log10(3); if (N >= v3){ S.draw.glow(c, X(v3), Y(eT), 14, "#c58a1c", 0.55); D.ball(ctx, X(v3), Y(eT), 6, "#c58a1c"); D.tag(ctx, "3" + sup(N) + " dépasse la Terre", X(v3) - 10, Y(eT) + 16, {s: 11, a: "right"}); }
      var p = Math.pow(0.25, N), M = m.value, pa = -Math.expm1(M * Math.log1p(-p)), need = Math.log(0.05) / Math.log1p(-p), pct = pa * 100, c4 = Math.pow(4, N);
      ro.set(0, S.sci(Math.pow(2, N), 3)); ro.set(1, S.sci(Math.pow(3, N), 3)); ro.set(2, S.sci(c4, 3));
      ro.set(3, "1/" + (c4 < 1e6 ? grp(c4) : S.sci(c4, 3)) + " ≈ " + sig3(p));
      ro.set(4, (pct >= 0.01 ? S.fmt(pct, pct >= 10 ? 1 : 2) : S.sci(pct, 2)) + " %");
      ro.set(5, need >= 1e6 ? "≈ " + S.sci(need, 2) : grp(Math.ceil(need - 1e-9)));
      note.set(N <= 6 ? "Avec " + N + " paire" + (N > 1 ? "s" : "") + ", il n'existe que " + tot + " gamètes différents : produis-en beaucoup (+ 100) et tu les verras tous apparaître. Un descendant entièrement récessif a la probabilité (1/4)<sup>" + N + "</sup> = 1/" + grp(c4) + "." : "Avec " + N + " paires, 2<sup>" + N + "</sup> = " + (tot < 1e6 ? grp(tot) : S.sci(tot, 3)) + " gamètes différents" + (N >= 12 ? " : presque chaque gamète produit est nouveau" : "") + ". Il faudrait environ " + (need >= 1e6 ? S.sci(need, 2) : grp(Math.ceil(need))) + " descendants pour avoir 95 % de chances d'obtenir un seul individu entièrement récessif.", "");
    }
    resetAll(); prime();
    k.draw(render);
    var Lp = k.loop(function(dt){ T += dt;
      if (demo){ demo.t += dt; var nv = Math.min(23, 1 + Math.floor(demo.t / 0.32)); if (nv !== n.value){ n.set(nv); resetAll(); prime(); } ph = 0.8; if (demo.t > 9.5){ demo = null; n.set(4); resetAll(); prime(); ph = 0; } render(); return; }
      ph += dt;
      if (ph >= 3.0 && !sent){ sent = true; var kR = nori & ((1 << n.value) - 1), kL = (~nori) & ((1 << n.value) - 1); [kR, kR, kL, kL].forEach(function(kk, q){ fly.push({t: T + q * 0.12, c: q, key: kk}); }); }
      fly = fly.filter(function(f){ if (T - f.t > 0.7 && T >= f.t){ addG(f.key); return false; } return true; });
      if (ph > 3.8){ ph = 0; ori = nori; nori = randO(); sent = false; }
      render(); });
    Lp.play();
  }
});
})();
