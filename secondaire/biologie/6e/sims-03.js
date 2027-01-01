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
/* Chapitre 3 · Hérédité liée au sexe et gènes liés */
(function(){
var B = window.B6;
function frac(n, d){ var g = B.gcd(n, d) || 1; n /= g; d /= g; return d === 1 ? String(n) : n + "/" + d; }

/* ---------- arbres généalogiques et moteur d'inférence ---------- */
var PEDS = {
  A: {t: "Famille A", out: ["II-4"], key: "Une fille atteinte (II-1) a des parents sains : l'allèle est donc récessif (deux parents sains ne peuvent avoir un enfant atteint si l'allèle est dominant). Le père (I-1) est sain : il ne peut donc pas porter l'allèle sur son unique X, ce qui exclut la transmission liée à X.",
    people: [["I-1","M",0,.30,0],["I-2","F",0,.52,0],["II-1","F",1,.14,1],["II-2","M",0,.34,1],["II-3","F",0,.56,1],["II-4","M",0,.78,1],["III-1","M",0,.56,2],["III-2","F",0,.78,2]],
    unions: [["I-1","I-2",["II-1","II-2","II-3"]],["II-3","II-4",["III-1","III-2"]]]},
  B: {t: "Famille B", out: ["I-1","II-4"], key: "Seuls des garçons sont atteints (II-1, III-1), toujours nés d'une mère saine : le père de III-1 (II-4) vient d'une autre famille et ne porte pas l'allèle. Un garçon atteint de père non porteur ne peut s'expliquer que par une mère porteuse d'un allèle récessif sur le chromosome X.",
    people: [["I-1","M",0,.30,0],["I-2","F",0,.52,0],["II-1","M",1,.12,1],["II-3","M",0,.30,1],["II-2","F",0,.52,1],["II-4","M",0,.74,1],["III-1","M",1,.44,2],["III-2","F",0,.60,2],["III-3","M",0,.76,2]],
    unions: [["I-1","I-2",["II-1","II-3","II-2"]],["II-2","II-4",["III-1","III-2","III-3"]]]},
  C: {t: "Famille C", out: ["I-2","II-4"], key: "Chaque personne atteinte a un parent atteint, dans toutes les générations, et les deux sexes sont touchés : transmission verticale d'un allèle dominant. Le père I-1 transmet l'allèle à son fils II-3 (père → fils) : le chromosome X du fils vient de sa mère, donc la transmission n'est pas liée à X.",
    people: [["I-1","M",1,.30,0],["I-2","F",0,.52,0],["II-1","F",1,.14,1],["II-2","M",0,.34,1],["II-3","M",1,.56,1],["II-4","F",0,.78,1],["III-1","F",1,.56,2],["III-2","M",0,.78,2]],
    unions: [["I-1","I-2",["II-1","II-2","II-3"]],["II-3","II-4",["III-1","III-2"]]]}
};
var HYPS = {ar: "Autosomique récessive", ad: "Autosomique dominante", xr: "Récessive liée à X", xd: "Dominante liée à X"};
function aff(h, s, d){
  if (h === "ar") return d === 2; if (h === "ad") return d >= 1;
  if (h === "xr") return s === "F" ? d === 2 : d === 1; return s === "F" ? d >= 1 : d === 1;
}
function lab(h, s, d){
  if (h === "ar" || h === "ad") return ["NN", "Nm", "mm"][d];
  return s === "F" ? ["XᴺXᴺ", "XᴺXᵐ", "XᵐXᵐ"][d] : ["XᴺY", "XᵐY"][d];
}
function alleles(d){ return d === 0 ? [0] : d === 1 ? [0, 1] : [1]; }
function compat(h, cs, dc, dm, df){
  var A = alleles(dm), i, j;
  if (h === "ar" || h === "ad"){ var Bf = alleles(df); for (i = 0; i < A.length; i++) for (j = 0; j < Bf.length; j++) if (A[i] + Bf[j] === dc) return true; return false; }
  if (cs === "M") return A.indexOf(dc) >= 0;
  for (i = 0; i < A.length; i++) if (A[i] + df === dc) return true; return false;
}
function solve(ped, h){
  var P = ped.people.map(function(p){ return {id: p[0], s: p[1], a: p[2], y: p[4], d: -1}; }), byId = {}, par = {}, sets = {};
  P.forEach(function(p){ byId[p.id] = p; sets[p.id] = {}; });
  ped.unions.forEach(function(u){ var m = byId[u[0]].s === "F" ? u[0] : u[1], f = m === u[0] ? u[1] : u[0]; u[2].forEach(function(k){ par[k] = [m, f]; }); });
  P.sort(function(a, b){ return a.y - b.y; });
  var found = false;
  (function dfs(i){
    if (i === P.length){ found = true; P.forEach(function(p){ sets[p.id][lab(h, p.s, p.d)] = 1; }); return; }
    var p = P[i], opts = (h === "xr" || h === "xd") && p.s === "M" ? [0, 1] : [0, 1, 2];
    if (ped.out.indexOf(p.id) >= 0) opts = [0];
    opts.forEach(function(d){
      if (aff(h, p.s, d) !== !!p.a) return;
      if (par[p.id] && !compat(h, p.s, d, byId[par[p.id][0]].d, byId[par[p.id][1]].d)) return;
      p.d = d; dfs(i + 1); p.d = -1;
    });
  })(0);
  return {ok: found, sets: sets};
}

/* <v8 b6-c03-daltonisme> */
(function(){
var D = SFA.LX8;
/* refonte vague 8 (31/12/2026) : les chromosomes X et Y des parents descendent dans quatre enfants, une même planche de points est vue par chacun ; puis 1 000 hommes et 1 000 femmes */
var VIO = "#6a55b8", GY = "#8b8f98";
/* planche de points : même dessin, trois jeux de couleurs (éteinte, vision normale, daltonisme simulé). Dessin et chiffre propres à SFA */
var PL = (function(){ var im = null, M = [[0.367322, 0.860646, -0.227968], [0.280085, 0.672501, 0.047413], [-0.011820, 0.042940, 0.968881]], CH = [[0.30, -0.52], [-0.24, -0.52], [-0.29, -0.06], [-0.05, -0.14], [0.20, -0.07], [0.33, 0.15], [0.26, 0.40], [0.02, 0.53], [-0.30, 0.43]];
  function s8(v){ v = Math.max(0, Math.min(1, v)); return Math.round(255 * (v <= 0.0031308 ? 12.92 * v : 1.055 * Math.pow(v, 1 / 2.4) - 0.055)); } function css(q){ return "rgb(" + q.map(s8).join(",") + ")"; }
  function dist(x, y){ var b = 9, i; for (i = 1; i < CH.length; i++){ var p = CH[i - 1], q = CH[i], dx = q[0] - p[0], dy = q[1] - p[1], u = D.clamp(((x - p[0]) * dx + (y - p[1]) * dy) / (dx * dx + dy * dy), 0, 1); b = Math.min(b, Math.hypot(x - p[0] - u * dx, y - p[1] - u * dy)); } return b; }
  function faire(){ var s = 20261, rnd = function(){ s = (s * 48271) % 2147483647; return s / 2147483647; }, P = [], n, i, N = 440; for (n = 0; n < 26000 && P.length < 900; n++){ var r = n < 5000 ? 0.058 : n < 12000 ? 0.043 : 0.029, a = 6.2832 * rnd(), z = Math.sqrt(rnd()) * (0.965 - r), x = z * Math.cos(a), y = z * Math.sin(a), ok = true, ds = dist(x, y); if (Math.abs(ds - 0.125) < r * 0.55) continue; for (i = 0; i < P.length; i++) if (Math.hypot(P[i][0] - x, P[i][1] - y) < P[i][2] + r + 0.006){ ok = false; break; } if (ok) P.push([x, y, r, ds < 0.125, 0.62 + 0.62 * rnd(), rnd()]); }
    im = [0, 1, 2].map(function(k){ var q = document.createElement("canvas"), c; q.width = q.height = N; c = q.getContext("2d"); c.fillStyle = "#f6f3ec"; c.beginPath(); c.arc(N / 2, N / 2, N / 2 - 1, 0, 6.2832); c.fill();
      P.forEach(function(p){ var b = p[4], t = (p[3] ? 0.27 : -0.25) * b, L = [0.46 * b + t, 0.33 * b - 0.42 * t, (0.075 + 0.05 * p[5]) * b + 0.03 * t]; if (k === 0){ var g = 0.36 + 0.4 * b; L = [g * 0.88, g * 0.93, g]; } if (k === 2) L = M.map(function(m){ return m[0] * L[0] + m[1] * L[1] + m[2] * L[2]; }); c.fillStyle = css(L); c.beginPath(); c.arc(N / 2 + p[0] * N / 2, N / 2 + p[1] * N / 2, p[2] * N / 2, 0, 6.2832); c.fill(); }); return q; }); }
  return function(ctx, x, y, r, vu, dal){ if (!im) faire(); D.raw(ctx, function(){ ctx.save(); if (!D.dk(ctx)){ ctx.shadowColor = "rgba(15,27,45,.22)"; ctx.shadowBlur = 8; ctx.shadowOffsetY = 3; } D.disc(ctx, x, y, r, "#f6f3ec"); ctx.restore(); ctx.save(); var A = ctx.globalAlpha; function put(i, a){ if (a > 0.01){ ctx.globalAlpha = A * a; ctx.drawImage(im[i], x - r, y - r, 2 * r, 2 * r); } } put(0, 1); put(1, vu * (1 - dal)); if (dal > 0) put(2, dal < 1 ? vu * dal : vu); ctx.restore(); ctx.strokeStyle = D.dk(ctx) ? "rgba(190,210,240,.5)" : "rgba(40,60,90,.35)"; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.stroke(); }); }; })();
SFA.sim({
  id: "b6-c03-daltonisme", ch: "c03", tag: "Classique",
  titre: "Daltonisme : filles, garçons et chromosome X",
  resume: "Les chromosomes X et Y des parents descendent dans quatre enfants : la même planche de points, vue par chacun, montre qui est daltonien. Puis 1 000 hommes et 1 000 femmes.",
  but: "Clique un chromosome X d'un parent : son allèle change (D, vision normale ; d, daltonisme, récessif) et les quatre enfants possibles sont recalculés. Clique un enfant pour lire son génotype. Le mode « Population » compare 1 000 hommes et 1 000 femmes : glisse la fréquence de l'allèle d.",
  aRetenir: "Un garçon (XY) reçoit son X de sa mère et son Y de son père : un seul allèle récessif suffit pour qu'il soit atteint. Une fille (XX) doit recevoir deux allèles récessifs. Une mère porteuse (XᴰXᵈ) a une chance sur deux de transmettre Xᵈ à chaque enfant. Si Xᵈ a la fréquence q, la proportion d'hommes atteints est q, celle de femmes atteintes q².",
  piege: "Une fille peut être daltonienne (XᵈXᵈ) : il faut un père daltonien et une mère porteuse ou daltonienne. Un père daltonien ne transmet jamais son Xᵈ à ses fils : il leur donne son Y.",
  build: function(k, S){
    var c = k.canvas(620, {studio: true}), V = D.view(c, 620), tick = D.clock(), G = {rod: [], kid: [], tr: null}, TF = 29, st = {T: 0, up: 2, um: 2, rf: 1, rm: 1, dal: [0, 0, 0, 1], dp: [0, 0], sel: -1, pop: [1, 1], touche: 0, drag: 0, foc: -1, m1: "D", m2: "d", f1: "D"};
    var mode = k.seg("Mode", [["f", "Famille"], ["p", "Population"]], "f", function(){ stop(); montre(); });
    var mo = k.select("Mère", [["DD", "XᴰXᴰ : vision normale, non porteuse"], ["Dd", "XᴰXᵈ : vision normale, porteuse"], ["dd", "XᵈXᵈ : daltonienne"]], "Dd", function(v){ stop(); st.m1 = v[0]; st.m2 = v[1]; relance(); }), cm = k.ctrl.lastElementChild;
    var fa = k.select("Père", [["D", "XᴰY : vision normale"], ["d", "XᵈY : daltonien"]], "D", function(v){ stop(); st.f1 = v; relance(); }), cf = k.ctrl.lastElementChild;
    var q = k.slider("Fréquence de l'allèle Xᵈ", 0.5, 30, 0.5, 8, "%", function(){ stop(); }), cq = k.ctrl.lastElementChild;
    var demo = D.demo(k, debut), ro = k.readouts(["Garçons, hommes atteints", "Filles, femmes atteintes", "Filles, femmes porteuses", "Au total, tous sexes"]), nt = D.note(k);
    function montre(){ var p = mode.value === "p"; cm.style.display = cf.style.display = p ? "none" : ""; cq.style.display = p ? "" : "none"; }
    function stop(){ if (demo.on){ demo.stop(); st.up = st.um = 2; st.rf = st.rm = 1; st.pop = [1, 1]; st.foc = -1; } st.sel = -1; }
    function relance(){ st.up = st.um = 0; st.sel = -1; }
    function debut(){ st.sel = -1; st.dp = [0, 0]; st.dal = [0, 0, 0, 1]; q.set(8); drive(0); }
    /* les quatre enfants : 0 et 2 = filles, 1 et 3 = garçons ; rangée du haut : premier X de la mère */
    function enfant(i){ var g = i % 2 === 1, a = i < 2 ? st.m1 : st.m2, nd = (a === "d" ? 1 : 0) + (!g && st.f1 === "d" ? 1 : 0); return {g: g, m: a, nd: nd, at: g ? nd === 1 : nd === 2, po: !g && nd === 1}; }
    /* ---- démo : tout l'état se déduit du temps t ---- */
    function drive(t){ var p = t >= 20.6, b = t >= 14.4; if (mode.value !== (p ? "p" : "f")){ mode.set(p ? "p" : "f"); } montre(); st.m1 = "D"; st.m2 = "d"; st.f1 = b ? "d" : "D"; if (mo.value !== "Dd") mo.set("Dd"); if (fa.value !== st.f1) fa.set(st.f1);
      st.up = t < 14.4 ? 1.5 * D.u(t, 1.7, 4.1) : 1.5 * D.u(t, 14.8, 17.2); st.um = t < 4.3 ? 0 : t < 14.4 ? 1.5 * D.u(t, 4.3, 6.7) : 2; st.rm = D.u(t, 6.6, 7.1); st.rf = b ? D.u(t, 16.7, 17.2) : D.u(t, 10.4, 10.9) * (1 - D.u(t, 14, 14.4)); st.foc = t >= 6.8 && t < 10.4 ? 3 : t >= 17 && t < 20.6 ? 2 : -1; st.pop = [D.u(t, 21, 22.4), D.u(t, 23.6, 25)]; }
    function titre(t){ return D.titre(t, [[0, "Qui sera daltonien ?", ["mère porteuse, père à vision normale : quatre enfants possibles", "mère porteuse, père non daltonien"]],
      [1.6, "Le père donne X ou Y", ["son X à ses filles, son Y à ses garçons"]],
      [4.2, "La mère donne un de ses X", ["X^{D} ou X^{d}, au hasard : une chance sur deux"]],
      [6.8, [["1 garçon sur 2 est daltonien", D.RED]], ["son seul X porte d : il ne voit pas le 5"]],
      [10.6, [["Aucune fille daltonienne", D.GREEN]], ["le X^{D} du père suffit ; 1 fille sur 2 est porteuse"]],
      [14.2, "Et si le père est daltonien ?", ["il donne son X^{d} à toutes ses filles"]],
      [17, [["1 fille sur 2 l'est aussi", D.RED]], ["X^{d}X^{d} : un allèle d reçu de chaque parent"]],
      [20.6, "Et dans la population ?", ["8 % des chromosomes X portent l'allèle d", "8 % des X portent l'allèle d"]],
      [22.4, [["Hommes : 80 sur 1 000", D.RED]], ["un seul X : la fréquence de l'allèle, q = 8 %"]],
      [25, [["Femmes : environ 6 sur 1 000", D.RED]], ["il faut deux X^{d} : q² = 0,08 × 0,08 = 0,64 %"]]]); }
    /* ---- gestes ---- */
    function regle(x){ q.set(D.clamp(Math.round((0.5 + (x - G.tr[0]) / (G.tr[1] - G.tr[0]) * 29.5) * 2) / 2, 0.5, 30)); }
    c.pointer(function(ty, z){ var p = V.pt(z), r = -1, e = -1; if (mode.value === "f"){ G.rod.forEach(function(b, i){ if (D.inBox(b, p, 3)) r = i; }); G.kid.forEach(function(b, i){ if (D.inBox(b, p)) e = i; }); }
      var tr = mode.value === "p" && G.tr && Math.abs(p.y - G.tr[2]) < 18 && p.x > G.tr[0] - 16 && p.x < G.tr[1] + 16;
      if (ty === "move"){ c.cv.style.cursor = r >= 0 || e >= 0 ? "pointer" : tr ? "ew-resize" : "default"; return; }
      if (ty === "down"){ if (r >= 0){ stop(); st.touche = 1; if (r === 0) st.m1 = st.m1 === "D" ? "d" : "D"; if (r === 1) st.m2 = st.m2 === "D" ? "d" : "D"; if (r === 2) st.f1 = st.f1 === "D" ? "d" : "D"; mo.set(st.m1 === st.m2 ? st.m1 + st.m2 : "Dd"); fa.set(st.f1); relance(); } else if (e >= 0){ var s0 = st.sel; stop(); st.sel = s0 === e ? -1 : e; } else if (tr){ stop(); st.drag = 1; regle(p.x); } }
      if (ty === "drag" && st.drag) regle(p.x); if (ty === "up") st.drag = 0; k.redraw(); });
    /* ---- dessin ---- */
    function baton(ctx, x, y, L, w, ty, al, op){ /* al : "D", "d" ou null ; le gène est au bout du grand bras du X */ if (ty === "Y"){ y += L * 0.52; L *= 0.42; } var yc = y + L * (ty === "Y" ? 0.24 : 0.39), col = D.nt(ctx, ty === "Y" ? GY : VIO); ctx.save(); if (op != null) ctx.globalAlpha *= op; D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, x - w / 2, 0, x + w / 2, 0, [[0, D.shade(col, 0.5)], [0.42, D.shade(col, 0.14)], [1, D.shade(col, -0.28)]]); D.rr(ctx, x - w / 2, y, w, yc - y - 0.6, w / 2); ctx.fill(); D.rr(ctx, x - w / 2, yc + 0.6, w, y + L - yc - 0.6, w / 2); ctx.fill(); ctx.fillRect(x - w * 0.22, yc - 2, w * 0.44, 4);
        if (al){ var h = Math.max(9, L * 0.15), yb = y + L - h - w * 0.28, cb = D.nt(ctx, al === "d" ? D.RED : D.BLUE); D.rr(ctx, x - w / 2 - 2, yb, w + 4, h, 3); ctx.fillStyle = D.lin(ctx, x - w / 2, 0, x + w / 2, 0, [[0, D.shade(cb, 0.35)], [0.5, cb], [1, D.shade(cb, -0.22)]]); ctx.fill(); ctx.strokeStyle = D.dk(ctx) ? "#16243a" : "#ffffff"; ctx.lineWidth = 1.2; ctx.stroke(); } }); ctx.restore(); }
    function nom(ctx, x, y, ty, al, s){ D.T(ctx, ty === "Y" ? "Y" : "X^{" + al + "}", x, y, {s: s, w: 800, c: ty === "Y" ? D.MUT : al === "d" ? D.RED : D.BLUE}); }
    function signe(ctx, x, y, r, g, at){ var dk = D.dk(ctx); D.raw(ctx, function(){ ctx.save(); function f(){ if (g) D.rr(ctx, x - r, y - r, 2 * r, 2 * r, r * 0.2); else { ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); } } f(); ctx.fillStyle = at ? (dk ? "#dfe8f6" : "#22324d") : (dk ? "#1d2d48" : "#f4f7fa"); ctx.fill(); ctx.save(); f(); ctx.clip(); var b = at ? (dk ? "#5d7396" : "#93a7c6") : (dk ? "#5a7096" : "#b9c6d6"); D.disc(ctx, x, y - r * 0.24, r * 0.4, b); ctx.beginPath(); ctx.arc(x, y + r * 0.98, r * 0.74, 0, 6.2832); ctx.fillStyle = b; ctx.fill(); ctx.restore(); f(); ctx.strokeStyle = dk ? "#b7c6de" : "#22324d"; ctx.lineWidth = Math.max(1.4, r * 0.1); ctx.stroke(); ctx.restore(); }); }
    function famille(ctx, W, mob){
      var on = demo.on, hw = (W - 28) / 2, i, yP = 90, hP = 146, fz = D.u(hw, 153, 286), LP = 86, wP = D.lerp(15, 18, fz), src = [], KY0 = yP + hP + 8, hK = (610 - KY0 - 8) / 2, KD = [];
      /* parents */
      G.rod = []; var FP = []; [0, 1].forEach(function(j){ var x = 10 + j * (hw + 8), pr = D.lerp(28, 46, fz), rb = D.lerp(14, 21, fz), px = x + hw - pr - D.lerp(9, 22, fz), bx = x + D.lerp(25, 48, fz), rx = (bx + rb + px - pr) / 2 + 1, d = D.lerp(12.5, 20, fz), al = j ? [st.f1, null] : [st.m1, st.m2], nd = j ? (st.f1 === "d" ? 1 : 0) : (st.m1 === "d" ? 1 : 0) + (st.m2 === "d" ? 1 : 0), at = j ? nd === 1 : nd === 2; D.card(ctx, x, yP, hw, hP);
        signe(ctx, bx, yP + 44, rb, !!j, at); D.T(ctx, j ? "père" : "mère", bx, yP + 44 + rb + 14, {s: mob ? 13 : 14.5, w: 800});
        [0, 1].forEach(function(z){ var cx = rx + (z ? d : -d), ty = j && z ? "Y" : "X"; baton(ctx, cx, yP + 11, LP, wP, ty, al[z]); FP.push(function(){ nom(ctx, cx + (ty === "X" ? 1 : 0), yP + 11 + LP + 10, ty, al[z], mob ? 15 : 16); }); src.push([cx, yP + 11, ty, al[z]]); if (ty === "X") G.rod.push([cx - d + 1, yP + 8, cx + d - 1, yP + 118]); });
        PL(ctx, px, yP + 60, pr, 1, st.dp[j]); FP.push(function(){ D.fit(ctx, at ? [j ? "daltonien" : "daltonienne"] : !j && nd ? ["vision normale, porteuse", "voit le 5, porteuse"] : ["vision normale"], x + hw / 2, yP + hP - 13, hw - 14, {s: 13.6, w: 800, c: at ? D.RED : !j && nd ? D.OTX : D.GREEN}); }); });
      if (!on && !st.touche){ var a0 = src[0]; D.appel(ctx, a0[0], a0[1] + LP * 0.89, 9, D.ORANGE, st.T); }
      /* enfants */
      G.kid = []; var FL = []; for (i = 0; i < 4; i++){ var e = enfant(i), x = 10 + (i % 2) * (hw + 8), y = KY0 + (i >> 1) * (hK + 8), pr = Math.min(56, (hw - (mob ? 72 : 100)) / 2), px = x + (mob ? 10 : 26) + pr, py = y + 34 + (hK - 62) / 2, d = mob ? 11.5 : 21, rx = (px + pr + x + hw) / 2 + (mob ? 0 : -6), Lk = mob ? 74 : 86, wk = mob ? 13 : 16, rv = e.g ? st.rm : st.rf; D.card(ctx, x, y, hw, hK); G.kid.push([x, y, x + hw, y + hK]);
        if (st.foc === i || st.sel === i){ ctx.strokeStyle = st.sel === i ? D.BLUE : D.RED; ctx.lineWidth = 2.6; D.rr(ctx, x + 1, y + 1, hw - 2, hK - 2, 11); ctx.stroke(); }
        FL.push([x, y, e, rv]); signe(ctx, x + 20, y + 18, 9.5, e.g, e.at && rv >= 1); 
        PL(ctx, px, py, pr, rv, st.dal[i]);
        KD.push({e: e, X: [rx - d, rx + d], y: py - Lk / 2 - 8, L: Lk, w: wk});
        }
      /* chromosomes reçus et copies en route */
      var vol = []; KD.forEach(function(z, i){ var e = z.e, pI = e.g ? 1 : 0, mI = e.g ? 0 : 1; [[2 + (e.g ? 1 : 0), pI, st.up, e.g ? 0.12 : 0], [i < 2 ? 0 : 1, mI, st.um, i < 2 ? 0 : 0.12]].forEach(function(f){ var s = src[f[0]], a = D.u(f[2], f[3] + (i > 1 ? 0.1 : 0), f[3] + 0.8 + (i > 1 ? 0.1 : 0)), xx = z.X[f[1]]; if (a >= 1){ baton(ctx, xx, z.y, z.L, z.w, s[2], s[3]); nom(ctx, xx + (s[2] === "X" ? 1 : 0), z.y + z.L + 11, s[2], s[3], mob ? 14.5 : 15.5); } else { ctx.save(); ctx.setLineDash([4, 3]); ctx.strokeStyle = D.rgba(D.MUT, 0.45); ctx.lineWidth = 1.3; D.rr(ctx, xx - z.w / 2, z.y, z.w, z.L, z.w / 2); ctx.stroke(); ctx.restore(); if (a > 0) vol.push([s, xx, z, a]); } }); });
      vol.forEach(function(v){ var s = v[0], a = D.ease(v[3]); baton(ctx, D.lerp(s[0], v[1], a), D.lerp(s[1], v[2].y, a), D.lerp(LP, v[2].L, a), D.lerp(wP, v[2].w, a), s[2], s[3], Math.min(1, v[3] * 5)); });
      FP.forEach(function(f){ f(); });
      FL.forEach(function(f){ var x = f[0], y = f[1], e = f[2]; D.T(ctx, e.g ? "garçon" : "fille", x + 36, y + 18.5, {s: 14.5, w: 800, a: "left"}); D.fit(ctx, ["1 enfant sur 4", "1 sur 4"], x + hw - 12, y + 18.5, hw - 108, {s: 12.8, w: 700, c: D.MUT, a: "right"});
        ctx.save(); ctx.globalAlpha = f[3]; D.fit(ctx, e.at ? [e.g ? "daltonien : ne voit pas le 5" : "daltonienne : ne voit pas le 5", e.g ? "daltonien" : "daltonienne"] : e.po ? ["porteuse : elle voit le 5", "voit le 5, porteuse"] : ["vision normale : voit le 5", "voit le 5"], x + hw / 2, y + hK - 15, hw - 20, {s: 14.4, w: 800, c: e.at ? D.RED : e.po ? D.OTX : D.GREEN}); ctx.restore(); }); }
    /* ordre de remplissage des 1 000 personnes, tiré une fois pour toutes */
    var ORD = (function(){ var s = 4711, L = [], i; for (i = 0; i < 1000; i++) L.push(i); for (i = 999; i > 0; i--){ s = (s * 48271) % 2147483647; var j = s % (i + 1), z = L[i]; L[i] = L[j]; L[j] = z; } return L; })();
    function comptes(){ var f = q.value / 100; return {f: f, h: f * 1000, a: f * f * 1000, p: 2 * f * (1 - f) * 1000}; }
    function population(ctx, W, mob){ var n = comptes(), pw = (W - 28) / 2, nc = mob ? 20 : 25, nr = 1000 / nc, pas = Math.min((pw - 14) / nc, 352 / nr), dk = D.dk(ctx), on = demo.on; D.card(ctx, 10, 90, pw, 446); D.card(ctx, 18 + pw, 90, pw, 446);
      [0, 1].forEach(function(j){ var x = 10 + j * (pw + 8), cx = x + pw / 2, gx = cx - pas * nc / 2, gy = 126 + (352 - pas * nr) / 2, nd = Math.round(j ? n.a : n.h), np = j ? Math.round(n.p) : 0, rv = st.pop[j]; signe(ctx, x + 20, 109, 9.5, !j, false); D.fit(ctx, j ? ["1 000 femmes, deux X", "1 000 femmes"] : ["1 000 hommes, un seul X", "1 000 hommes"], x + 36, 109.5, pw - 44, {s: 14.5, w: 800, a: "left"});
        D.raw(ctx, function(){ var i, base = dk ? "#3b5075" : "#c9d4e2", cr = D.nt(ctx, D.RED), co = D.nt(ctx, D.ORANGE), R = pas * 0.4; for (i = 0; i < 1000; i++){ var o = ORD[i], xx = gx + (o % nc + 0.5) * pas, yy = gy + (Math.floor(o / nc) + 0.5) * pas, vu = i < (nd + np) * rv, d = i < nd && vu, p = !d && vu; ctx.fillStyle = d ? cr : p ? co : base; var r = d ? R * 1.18 : R; if (j){ ctx.beginPath(); ctx.arc(xx, yy, r, 0, 6.2832); ctx.fill(); } else ctx.fillRect(xx - r, yy - r, 2 * r, 2 * r); } });
        var vis = !on || rv >= 1; D.fit(ctx, !vis ? ["?"] : j && !nd ? ["moins d'une daltonienne", "moins d'une atteinte", "moins d'1 cas"] : j ? [entier(n.a) + D.fx(n.a, 0) + (nd > 1 ? " daltoniennes" : " daltonienne")] : [entier(n.h) + D.fx(n.h, 0) + " daltoniens"], cx, 497, pw - 16, {s: 17, w: 800, c: vis ? D.RED : D.MUT}); D.fit(ctx, !vis ? ["?"] : j ? ["et " + entier(n.p) + D.fx(n.p, 0) + " porteuses"] : ["pas de porteur sain"], cx, 519, pw - 16, {s: 14, w: 800, c: vis && j ? D.OTX : D.MUT}); });
      /* réglage de la fréquence */
      D.card(ctx, 10, 544, W - 20, 66); var L = 34, Rr = W - 34, y = 588, X = L + (q.value - 0.5) / 29.5 * (Rr - L); G.tr = [L, Rr, y]; D.fit(ctx, ["fréquence de l'allèle d parmi les chromosomes X : q = " + D.nz(q.value, 1) + " %", "fréquence de l'allèle d : q = " + D.nz(q.value, 1) + " %"], W / 2, 563, W - 48, {s: 14.5, w: 800}); D.raw(ctx, function(){ D.line(ctx, [[L, y], [Rr, y]], dk ? "#3b5075" : "#cfd8e4", 6); }); D.line(ctx, [[L, y], [X, y]], D.RED, 6); D.dot(ctx, X, y, D.RED, 9); if (!on && !st.touche) D.appel(ctx, X, y, 11, D.ORANGE, st.T); }
    function entier(v){ return Math.abs(v - Math.round(v)) < 1e-6 ? "" : "≈ "; }
    var TF1 = ["aucune fille", "1 fille sur 2", "toutes les filles"], TG = ["aucun garçon", "1 garçon sur 2", "tous les garçons"];
    function maj(s){ return s.charAt(0).toUpperCase() + s.slice(1); }
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, P = mode.value === "p", K = [0, 1, 2, 3].map(enfant), nf = K[0].at + K[2].at, ng = K[1].at + K[3].at, np = K[0].po + K[2].po, n = comptes();
      if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2]); }
      else if (P) D.head(ctx, W, [["Hommes ", D.INK], [pct(n.f), D.RED], [", femmes ", D.INK], [pct(n.f * n.f), D.RED]], ["daltoniens : q chez les hommes, q² chez les femmes", "q chez les hommes, q² chez les femmes"]);
      else if (st.sel >= 0){ var e = K[st.sel], a = st.f1, ge = e.g ? "X^{" + e.m + "}Y" : e.m === a ? "X^{" + a + "}X^{" + a + "}" : "X^{D}X^{d}"; D.head(ctx, W, [[(e.g ? "Garçon " : "Fille ") + ge + " : ", D.INK], [e.at ? (e.g ? "daltonien" : "daltonienne") : e.po ? "porteuse" : "vision normale", e.at ? D.RED : e.po ? D.OTX : D.GREEN]], e.g ? ["son seul X vient de sa mère, son Y de son père"] : ["un X^{" + a + "} de son père, un X^{" + e.m + "} de sa mère"]); }
      else { var tous = nf + ng; D.head(ctx, W, [[!tous ? "Aucun enfant daltonien" : tous === 4 ? "Tous les enfants daltoniens" : maj(TG[ng]) + ", " + TF1[nf], tous ? D.RED : D.GREEN]], !np ? [tous && tous < 4 ? "daltoniens ; aucune fille porteuse" : "aucune fille porteuse"] : [(tous ? "daltoniens ; " : "") + TF1[np] + (np > 1 ? " sont porteuses" : " est porteuse")]); }
      if (P) population(ctx, W, mob); else famille(ctx, W, mob);
      V.end();
      var va = ["aucun", "1/2", "tous"], ve = ["aucune", "1/2", "toutes"], vm = !on || t >= 22.4 || t >= 6.8 && !P, vf = !on || t >= 25 || t >= 17 && !P || t >= 10.6 && t < 14.2;
      if (P){ ro.set(0, vm ? pct(n.f) : "?"); ro.set(1, vf ? pct(n.f * n.f) : "?"); ro.set(2, vf ? pct(2 * n.f * (1 - n.f)) : "?"); ro.set(3, vf ? pct((n.f + n.f * n.f) / 2) : "?"); }
      else { ro.set(0, vm ? va[ng] : "?"); ro.set(1, vf ? ve[nf] : "?"); ro.set(2, vf ? ve[np] : "?"); ro.set(3, vf ? (nf + ng) + " sur 4" : "?"); }
      var sim = "Planche dessinée pour ce site, couleurs simulées pour un daltonisme complet au vert : ce n'est pas un test médical.";
      if (P && on && t < 25) nt("Dans cet exemple, 8 % des chromosomes X portent l'allèle d. On suppose que les couples se forment au hasard.");
      else if (P) nt("Au total : si la population compte autant d'hommes que de femmes. On suppose que les couples se forment au hasard. En Europe, environ 8 % des hommes sont daltoniens. Chez les femmes, on observe plutôt 0,5 % environ : le daltonisme vient en fait de deux gènes voisins du chromosome X (vision du rouge, vision du vert).");
      else nt("Chaque case est un enfant possible : elles sont équiprobables à chaque naissance, une famille de quatre enfants n'en montre pas forcément une de chaque. " + sim);
    }
    function pct(v){ var x = v * 100, d = x < 0.1 ? 4 : x < 1 ? 2 : 1; return (Math.abs(x - +x.toFixed(d)) < 1e-9 ? "" : "≈ ") + D.nz(x, d) + " %"; }
    debut(); k.draw(render);
    k.loop(function(){ var dt = tick(), i; st.T += dt; if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; debut(); } else drive(demo.t); } else { st.up = Math.min(2, st.up + dt / 1.5); st.um = Math.min(2, st.um + dt / 1.5); var pr = D.u(Math.min(st.up, st.um), 0.95, 1.3); st.rf = st.rm = pr; }
      for (i = 0; i < 4; i++){ var g = enfant(i).at ? 1 : 0, rv = i % 2 ? st.rm : st.rf; st.dal[i] = rv < 0.05 ? g : D.clamp(st.dal[i] + (g > st.dal[i] ? 1 : -1) * dt * 2.5, Math.min(g, st.dal[i]), Math.max(g, st.dal[i])); } [st.m1 === "d" && st.m2 === "d" ? 1 : 0, st.f1 === "d" ? 1 : 0].forEach(function(g, j){ st.dp[j] = D.clamp(st.dp[j] + (g > st.dp[j] ? 1 : -1) * dt * 2.5, Math.min(g, st.dp[j]), Math.max(g, st.dp[j])); });
      render(); }).play();
  }
});
})();
/* </v8 b6-c03-daltonisme> */

/* <v8 b6-c03-arbre> */
(function(){
var D = SFA.LX8;
/* refonte vague 8 (31/12/2026) : l'arbre se construit, les chromosomes descendent des parents aux enfants, et chaque mode de transmission est mis à l'épreuve */
var FAM = {
  A: {P: [["I-1","M",0,.20,0],["I-2","F",0,.46,0],["II-1","F",1,.05,1],["II-2","M",0,.33,1],["II-3","F",0,.61,1],["II-4","M",0,.89,1],["III-1","M",0,.62,2],["III-2","F",0,.88,2]], U: [["I-1","I-2",["II-1","II-2","II-3"]],["II-4","II-3",["III-1","III-2"]]]},
  B: {P: [["I-1","M",0,.18,0],["I-2","F",0,.44,0],["II-1","M",1,.05,1],["II-2","M",0,.31,1],["II-3","F",0,.57,1],["II-4","M",0,.86,1],["III-1","M",1,.47,2],["III-2","F",0,.715,2],["III-3","M",0,.96,2]], U: [["I-1","I-2",["II-1","II-2","II-3"]],["II-4","II-3",["III-1","III-2","III-3"]]]},
  C: {P: [["I-1","M",1,.20,0],["I-2","F",0,.46,0],["II-1","F",1,.05,1],["II-2","M",0,.33,1],["II-3","M",1,.61,1],["II-4","F",0,.89,1],["III-1","F",1,.62,2],["III-2","M",0,.88,2]], U: [["I-1","I-2",["II-1","II-2","II-3"]],["II-3","II-4",["III-1","III-2"]]]}
};
var HN = {ar: "Autosomique récessif", ad: "Autosomique dominant", xr: "Récessif lié à X", xd: "Dominant lié à X"}, HK = ["ar", "ad", "xr", "xd"], VIO = "#6a55b8", ARD = "#7389a8";
function atteint(h, s, d){ return h === "ar" ? d === 2 : h === "ad" ? d >= 1 : h === "xr" ? (s === "F" ? d === 2 : d === 1) : d >= 1; }
function alle(d){ return d === 0 ? [0] : d === 1 ? [0, 1] : [1]; }
/* toutes les attributions de génotypes possibles (d = nombre d'allèles m) ; on garde celles qui demandent le moins d'allèles m aux fondateurs */
function resout(fam, aff, h){
  var X = h[0] === "x", P = fam.P, par = {}, sx = {}, best = 99, sets = null, sol = null, d = {};
  P.forEach(function(p){ sx[p[0]] = p[1]; }); fam.U.forEach(function(u){ u[2].forEach(function(e){ par[e] = [u[0], u[1]]; }); });
  (function va(i, cout){ if (cout > best) return;
    if (i === P.length){ if (cout < best){ best = cout; sets = {}; sol = {}; P.forEach(function(p){ sets[p[0]] = {}; sol[p[0]] = d[p[0]]; }); } P.forEach(function(p){ sets[p[0]][d[p[0]]] = 1; }); return; }
    var id = P[i][0], s = P[i][1], q = par[id];
    (X && s === "M" ? [0, 1] : [0, 1, 2]).forEach(function(v){
      if (atteint(h, s, v) !== !!aff[id]) return;
      if (q){ var F = alle(d[q[0]]), M = alle(d[q[1]]), ok = false; if (X && s === "M") ok = M.indexOf(v) >= 0; else M.forEach(function(m){ (X ? [d[q[0]]] : F).forEach(function(f){ if (m + f === v) ok = true; }); }); if (!ok) return; }
      d[id] = v; va(i + 1, cout + (q ? 0 : v)); });
  })(0, 0);
  return {ok: !!sets, n: best, sets: sets, sol: sol, par: par, sx: sx, X: X}; }
/* une hypothèse impossible l'est toujours à cause d'un enfant et de ses parents : on cherche lesquels */
function conflit(fam, aff, h){ var r = null, X = h[0] === "x", sx = {}; fam.P.forEach(function(p){ sx[p[0]] = p[1]; });
  fam.U.forEach(function(u){ u[2].forEach(function(e){ if (r) return; var f = aff[u[0]], m = aff[u[1]], a = aff[e], g = sx[e] === "M", F = u[0], M = u[1], sera = (a ? "serait sain" : "serait atteint") + (g ? "" : "e"), il = g ? "il " : "elle ";
    if (h === "ad" && a && !f && !m) r = {e: e, qui: [F, M], R: [0, 0], t: [F + " et " + M + ", sains, sont NN : " + e + " " + sera, "parents sains, donc NN : " + il + sera]};
    if (h === "ar" && !a && f && m) r = {e: e, qui: [F, M], R: [1, 1], t: [F + " et " + M + ", atteints, sont mm : " + e + " " + sera, "parents mm : " + il + sera]};
    if (h === "xr" && a && !g && !f) r = {e: e, qui: [F], R: [0, -1], t: [F + ", sain, donne son X^{N} à sa fille : elle " + sera, "le père donne X^{N} : elle " + sera]};
    if (h === "xr" && !a && g && m) r = {e: e, qui: [M], R: [2, 1], t: [M + ", atteinte, donne X^{m} à son fils : il " + sera, "la mère donne X^{m} : il " + sera]};
    if (h === "xr" && !a && !g && f && m) r = {e: e, qui: [F, M], R: [1, 1], t: [F + " et " + M + " n'ont que des X^{m} : " + e + " " + sera, "deux X^{m} reçus : elle " + sera]};
    if (h === "xd" && !a && !g && f) r = {e: e, qui: [F], R: [1, -1], t: [F + ", atteint, donne son X^{m} à sa fille : elle " + sera, "le père donne X^{m} : elle " + sera]};
    if (h === "xd" && a && g && !m) r = {e: e, qui: [M], R: [2, 0], t: [M + ", saine, n'a que des X^{N} : son fils " + sera, "la mère n'a que X^{N} : il " + sera]};
    if (h === "xd" && a && !g && !f && !m) r = {e: e, qui: [F, M], R: [0, 0], t: [F + " et " + M + ", sains, n'ont que X^{N} : " + e + " " + sera, "deux X^{N} reçus : elle " + sera]};
    if (r){ r.sera = sera; r.F = F; r.M = M; } }); }); return r; }
SFA.sim({
  id: "b6-c03-arbre", ch: "c03", tag: "Raisonnement",
  titre: "Arbre généalogique : quel mode de transmission ?",
  resume: "L'arbre se construit, les chromosomes descendent des parents aux enfants : quatre modes de transmission passent à l'épreuve, un seul reste.",
  but: "Clique une personne : elle devient atteinte ou saine, et les quatre modes sont testés aussitôt. Clique un mode en bas pour voir les allèles descendre de génération en génération, ou l'endroit exact où ça bloque. Carré = homme, rond = femme, symbole plein = atteint.",
  aRetenir: "Deux parents sains avec un enfant atteint : l'allèle de la maladie (m) est récessif. Si, de plus, cet enfant est une fille, le gène n'est pas sur le chromosome X : son père sain lui aurait donné un Xᴺ. Un père ne donne jamais son X à un fils. Atteints à chaque génération et père atteint qui transmet à son fils : autosomique dominant est le plus probable.",
  piege: "Un arbre exclut des modes, il en prouve rarement un seul. Quand plusieurs restent possibles et que la maladie est rare, le plus probable est celui qui suppose le moins d'allèles m au départ de la famille.",
  build: function(k, S){
    var c = k.canvas(620, {studio: true}), V = D.view(c, 620), tick = D.clock(), G = {pos: {}, til: []}, TF = 27, DU = 4.4;
    var st = {aff: {}, u: 0, gen: [1, 1, 1], T: 0, touche: 0, vu: {ar: 1, ad: 1, xr: 1, xd: 1}}, R = {}, K = {};
    var fam = k.seg("Famille", [["A", "A"], ["B", "B"], ["C", "C"]], "A", function(){ stop(); charge(); st.touche = 0; });
    var hyp = k.select("Mode de transmission testé", HK.map(function(h){ return [h, HN[h]]; }), "ar", function(){ stop(); st.u = 0; });
    k.button("Remettre la famille d'origine", function(){ stop(); charge(); }, true);
    var demo = D.demo(k, debut), ro = k.readouts(["Mode testé", "Modes impossibles", "Allèles m au départ", "Le plus probable"]), nt = D.note(k);
    function charge(){ st.aff = {}; FAM[fam.value].P.forEach(function(p){ st.aff[p[0]] = p[2]; }); st.u = 0; calc(); }
    function calc(){ HK.forEach(function(h){ R[h] = resout(FAM[fam.value], st.aff, h); K[h] = R[h].ok ? null : conflit(FAM[fam.value], st.aff, h); }); var ok = HK.filter(function(h){ return R[h].ok; }), mn = Math.min.apply(null, ok.map(function(h){ return R[h].n; })); R.ok = ok; R.best = ok.filter(function(h){ return R[h].n === mn; }); }
    function stop(){ if (demo.on){ demo.stop(); st.gen = [1, 1, 1]; st.vu = {ar: 1, ad: 1, xr: 1, xd: 1}; if (st.u < 0) st.u = 0; } }
    function debut(){ fam.set("A"); charge(); drive(0); }
    /* ---- démo : tout l'état se déduit du temps t ---- */
    function drive(t){ st.gen = [D.u(t, 0, 0.45), D.u(t, 1.3, 2.1), D.u(t, 2.9, 3.7)]; var h = t < 9.2 ? "ad" : t < 15 ? "ar" : t < 20.6 ? "xr" : "ar"; if (hyp.value !== h) hyp.set(h);
      st.u = t < 4.4 ? -1 : t < 9.2 ? D.u(t, 4.8, 7.2) : t < 15 ? D.u(t, 9.5, 14.2) : t < 20.6 ? D.u(t, 15.4, 18.2) : D.u(t, 20.6, 24.6);
      st.vu = {ad: t >= 6.7, ar: t >= 11.5, xr: t >= 17.7, xd: t >= 17.7}; }
    function titre(t){ return D.titre(t, [[0, "Dominant ou récessif ?", ["une maladie rare dans une famille : l'arbre répond", "une maladie rare, une famille"]],
      [2, "Parents sains, fille atteinte", ["II-1 est malade, ni son père ni sa mère ne le sont", "II-1 est malade, pas ses parents"]],
      [4.4, "Et si m est dominant ?", ["un seul m rendrait malade : les parents sont NN", "les parents sains seraient NN"]],
      [6.7, [["Dominant : impossible", D.RED]], ["NN × NN ne donne que NN : II-1 serait saine", "NN × NN : II-1 serait saine"]],
      [9.2, "Et si m est récessif ?", ["il faut mm pour être malade : un m de chaque parent", "il faut mm : un m de chaque parent"]],
      [11.5, [["Récessif : ça marche", D.GREEN]], ["parents Nm, porteurs sains : II-1 a reçu deux m", "parents porteurs sains : Nm × Nm"]],
      [15, "Et sur le chromosome X ?", ["le père sain n'a qu'un X : c'est un X^{N}", "père sain : son seul X est X^{N}"]],
      [17.7, [["Lié à X : impossible", D.RED]], ["le père donne son X^{N} à sa fille : elle serait saine", "sa fille reçoit X^{N} : elle serait saine"]],
      [20.6, [["Autosomique récessif", D.GREEN]], ["le seul des 4 modes possible avec cet arbre", "le seul mode possible ici"]]]); }
    /* ---- gestes ---- */
    c.pointer(function(ty, q){ var p = V.pt(q), id = null, h = null, z; for (z in G.pos) if (Math.abs(p.x - G.pos[z][0]) < 24 && p.y > G.pos[z][1] - 24 && p.y < G.pos[z][1] + 60) id = z; G.til.forEach(function(b){ if (D.inBox(b, p)) h = b[4]; });
      if (ty === "move"){ c.cv.style.cursor = id || h ? "pointer" : "default"; return; } if (ty !== "down") return;
      if (id){ stop(); st.aff[id] = st.aff[id] ? 0 : 1; st.touche = 1; st.u = 0; calc(); } else if (h){ stop(); hyp.set(h); st.u = 0; } k.redraw(); });
    /* ---- dessin ---- */
    function baton(ctx, x, y, L, w, ty, al, op){ /* ty : "A" autosome, "X", "Y" ; al : 0 = N, 1 = m, -1 = inconnu, null = pas de gène ; (x, y) = haut */
      var ce = ty === "Y" ? 0.25 : 0.4, yc = y + L * ce, col = D.nt(ctx, ty === "A" ? ARD : ty === "X" ? VIO : "#8b8f98"); ctx.save(); if (op != null) ctx.globalAlpha *= op;
      D.raw(ctx, function(){ var g = D.lin(ctx, x - w / 2, 0, x + w / 2, 0, [[0, D.shade(col, 0.45)], [0.45, D.shade(col, 0.12)], [1, D.shade(col, -0.25)]]); ctx.fillStyle = g; D.rr(ctx, x - w / 2, y, w, yc - y - 0.6, w / 2); ctx.fill(); D.rr(ctx, x - w / 2, yc + 0.6, w, y + L - yc - 0.6, w / 2); ctx.fill(); ctx.fillRect(x - w * 0.22, yc - 1.5, w * 0.44, 3);
        if (al != null){ var yb = y + L * 0.7, hb = Math.max(6, L * 0.22), cb = al < 0 ? (D.dk(ctx) ? "#c4cfdf" : "#c9d2de") : D.nt(ctx, al ? D.RED : D.BLUE); D.rr(ctx, x - w / 2 - 1.5, yb - hb / 2, w + 3, hb, 2.4); ctx.fillStyle = D.lin(ctx, x - w / 2, 0, x + w / 2, 0, [[0, D.shade(cb, 0.3)], [0.5, cb], [1, D.shade(cb, -0.2)]]); ctx.fill(); ctx.strokeStyle = D.dk(ctx) ? "#16243a" : "#ffffff"; ctx.lineWidth = 0.9; ctx.stroke(); } }); ctx.restore(); }
    function lettre(ctx, x, y, ty, al, s, op){ var tx = ty === "Y" ? "Y" : al < 0 ? "?" : (ty === "X" ? "X^{" + (al ? "m" : "N") + "}" : al ? "m" : "N"); ctx.save(); if (op != null) ctx.globalAlpha *= op; D.T(ctx, tx, x, y, {s: s, w: 800, c: ty === "Y" || al < 0 ? D.MUT : al ? D.RED : D.BLUE}); ctx.restore(); }
    function symbole(ctx, x, y, r, s, a, op){ var dk = D.dk(ctx); function f(){ if (s === "M") D.rr(ctx, x - r, y - r, 2 * r, 2 * r, 4); else { ctx.beginPath(); ctx.arc(x, y, r + 0.8, 0, 6.2832); } } D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha *= op; ctx.save(); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.24)"; ctx.shadowBlur = 6; ctx.shadowOffsetY = 2.5; } f(); ctx.fillStyle = a ? (dk ? D.lin(ctx, 0, y - r, 0, y + r, [[0, "#f3f7fd"], [1, "#cfdbec"]]) : D.lin(ctx, 0, y - r, 0, y + r, [[0, "#33456a"], [1, "#16243d"]])) : (dk ? "#1d2d48" : D.lin(ctx, 0, y - r, 0, y + r, [[0, "#ffffff"], [1, "#eef3f8"]])); ctx.fill(); ctx.restore();
        ctx.save(); f(); ctx.clip(); var b = a ? (dk ? "#5d7396" : "#93a7c6") : (dk ? "#5a7096" : "#b9c6d6"); D.disc(ctx, x, y - r * 0.24, r * 0.4, b); ctx.beginPath(); ctx.ellipse(x, y + r * 0.98, r * 0.74, r * 0.74, 0, 0, 6.2832); ctx.fillStyle = b; ctx.fill(); ctx.restore(); f(); ctx.strokeStyle = dk ? "#b7c6de" : "#22324d"; ctx.lineWidth = 2; ctx.stroke(); ctx.restore(); }); }
    function croix(ctx, x, y, r, col){ D.line(ctx, [[x - r, y - r], [x + r, y + r]], col, 3); D.line(ctx, [[x + r, y - r], [x - r, y + r]], col, 3); }
    function coche(ctx, x, y, r, col){ D.line(ctx, [[x - r, y], [x - r * 0.25, y + r * 0.75], [x + r, y - r * 0.8]], col, 3); }
    /* les deux chromosomes d'une personne : [type, allèle] ; ordre : du père, de la mère */
    function paire(rs, id){ var s = rs.sx[id], q = rs.par[id], n = Object.keys(rs.sets[id]).map(Number), d = rs.sol[id], X = rs.X; if (X && s === "M") return [["X", n.length > 1 ? -1 : d], ["Y", null]]; var ty = X ? "X" : "A";
      if (n.length === 3 || n.length === 2 && n.indexOf(1) < 0) return [[ty, -1], [ty, -1]]; if (n.length === 2) return [[ty, n.indexOf(0) >= 0 ? 0 : 1], [ty, -1]]; if (d === 1 && q){ var fa = X ? [rs.sol[q[0]]] : alle(rs.sol[q[0]]), ma = alle(rs.sol[q[1]]); return fa.indexOf(1) >= 0 && ma.indexOf(0) >= 0 ? [[ty, 1], [ty, 0]] : [[ty, 0], [ty, 1]]; } return [[ty, d === 2 ? 1 : 0], [ty, d >= 1 ? 1 : 0]]; }
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, F = FAM[fam.value], h = hyp.value, rs = R[h], cf = K[h], L = mob ? 45 : 54, Rr = W - L, r = mob ? 20.5 : 23, Y = [142, 268, 394], pos = {}, u = st.u, ec = D.ease, na = F.P.filter(function(p){ return st.aff[p[0]]; }).length;
      F.P.forEach(function(p){ pos[p[0]] = [L + p[3] * (Rr - L), Y[p[4]], p]; }); G.pos = pos;
      /* ---- bandeau ---- */
      if (on){ var q = titre(t); D.head(ctx, W, q[1], q[2]); }
      else if (!na) D.head(ctx, W, "Personne n'est atteint", ["clique une personne pour la rendre atteinte", "clique une personne"]);
      else if (!rs.ok) D.head(ctx, W, [[HN[h] + " : impossible", D.RED]], cf.t);
      else { var seul = R.ok.length === 1, b = R.best.indexOf(h) >= 0, eg = R.best.length > 1, au = HN[R.best[0]].toLowerCase().replace(" x", " X"); D.head(ctx, W, [[HN[h] + (seul ? " : le seul" : b && !eg ? " : le plus probable" : b ? " : possible" : " : peu probable"), b ? D.GREEN : D.OTX]], seul ? ["les trois autres modes sont impossibles avec cet arbre", "les 3 autres modes sont impossibles"] : b && !eg ? [pl(rs.n) + " au départ : c'est le mode qui en demande le moins", pl(rs.n) + " au départ, c'est le minimum"] : b ? ["à égalité avec un autre mode : cet arbre ne tranche pas", "cet arbre ne tranche pas"] : ["il suppose " + pl(rs.n) + " au départ, contre " + R[R.best[0]].n + " pour « " + au + " »", pl(rs.n) + " au départ au lieu de " + R[R.best[0]].n]); }
      /* ---- arbre ---- */
      D.card(ctx, 10, 90, W - 20, 407);
      ["I", "II", "III"].forEach(function(g, i){ ctx.save(); ctx.globalAlpha = st.gen[i]; D.raw(ctx, function(){ D.rr(ctx, 14, Y[i] - 26, W - 28, 106, 10); ctx.fillStyle = D.dk(ctx) ? "rgba(140,170,220,.05)" : "rgba(26,95,168,.035)"; ctx.fill(); }); ctx.restore(); });
      /* légende */
      var LG = mob ? ["plein : atteint", "N : normal", "m : maladie"] : ["symbole plein : atteint", "N : allèle normal", "m : allèle de la maladie"], lw = Math.max.apply(null, LG.map(function(z){ return D.tw(ctx, z, 12.8, 800); })); LG.forEach(function(z, i){ D.T(ctx, z, W - 24 - lw, 116 + i * 19, {s: 12.8, w: 800, c: [D.MUT, D.BLUE, D.RED][i], a: "left"}); });
      var lc = "#5b6f8c", PB = 87;
      if (st.gen[2] < 1) D.raw(ctx, function(){ ctx.save(); ctx.strokeStyle = D.dk(ctx) ? "rgba(160,185,225,.24)" : "rgba(60,85,125,.2)"; ctx.lineWidth = 1.6; ctx.setLineDash([4, 4]); F.P.forEach(function(p){ var q = pos[p[0]]; if (p[1] === "M") D.rr(ctx, q[0] - r, q[1] - r, 2 * r, 2 * r, 4); else { ctx.beginPath(); ctx.arc(q[0], q[1], r, 0, 6.2832); } ctx.stroke(); }); ctx.restore(); });
      F.U.forEach(function(un, i){ var a = pos[un[0]], b = pos[un[1]], x0 = Math.min(a[0], b[0]), x1 = Math.max(a[0], b[0]), mx = (a[0] + b[0]) / 2, y = a[1], yb = y + PB, g = st.gen[i + 1], g0 = st.gen[i]; if (g0 <= 0) return; ctx.save(); ctx.globalAlpha = g0; D.line(ctx, [[x0 + r, y], [x1 - r, y]], lc, 2.2); ctx.restore(); if (g <= 0) return;
        var g1 = ec(D.u(g, 0, 0.35)), g2 = ec(D.u(g, 0.3, 0.7)), xs = un[2].map(function(e){ return pos[e][0]; }), xa = Math.min.apply(null, xs), xb = Math.max.apply(null, xs); D.line(ctx, [[mx, y], [mx, D.lerp(y, yb, g1)]], lc, 2.2); if (g2 > 0){ D.line(ctx, [[D.lerp(mx, Math.min(mx, xa), g2), yb], [D.lerp(mx, Math.max(mx, xb), g2), yb]], lc, 2.2); xs.forEach(function(x){ if (Math.abs(x - mx) <= g2 * Math.max(mx - xa, xb - mx) + 1) D.line(ctx, [[x, yb], [x, D.lerp(yb, y + 126 - r, g2)]], lc, 2.2); }); } });
      /* conflit : le chemin fautif en rouge */
      var mal = !rs.ok && u > 0 && na, uk = mal ? D.u(u, 0.72, 0.86) : 0;
      if (mal && uk > 0){ var e0 = pos[cf.e], fa = pos[cf.F], mo = pos[cf.M], xm = (fa[0] + mo[0]) / 2; ctx.save(); ctx.globalAlpha = uk; D.line(ctx, [[xm, fa[1]], [xm, fa[1] + PB], [e0[0], fa[1] + PB], [e0[0], e0[1] - r]], D.RED, 3); cf.qui.concat([cf.e]).forEach(function(z){ var s = pos[z]; D.raw(ctx, function(){ ctx.strokeStyle = D.rgba(D.nt(ctx, D.RED), 0.35 + 0.25 * Math.sin(st.T * 5)); ctx.lineWidth = 5; if (s[2][1] === "M") D.rr(ctx, s[0] - r - 3.5, s[1] - r - 3.5, 2 * r + 7, 2 * r + 7, 7); else { ctx.beginPath(); ctx.arc(s[0], s[1], r + 4.2, 0, 6.2832); } ctx.stroke(); }); }); ctx.restore(); }
      F.P.forEach(function(p){ var g = p[4] ? D.u(st.gen[p[4]], 0.6, 1) : st.gen[0], q = pos[p[0]]; if (g <= 0) return; symbole(ctx, q[0], q[1], D.lerp(r * 0.6, r, ec(g)), p[1], st.aff[p[0]], g); });
      if (!on && !st.touche){ var z0 = pos["II-2"]; D.appel(ctx, z0[0], z0[1], r + 3, D.ORANGE, st.T); }
      /* chromosomes */
      var FL = []; var lon = mob ? 34 : 36, wb = mob ? 10 : 12, dx = rs.X ? (mob ? 11.5 : 13) : mob ? 9 : 11, yr = r + 5; function px(id, i){ return pos[id][0] + (i ? dx : -dx); }
      function voler(de, vers, i, ty, al, a){ /* une copie descend d'un parent (rang i0) vers l'enfant */ var A = [de[0], de[1]], B = vers, C = [(A[0] + B[0]) / 2, A[1] + 46], w = ec(a), x = (1 - w) * (1 - w) * A[0] + 2 * w * (1 - w) * C[0] + w * w * B[0], y = (1 - w) * (1 - w) * A[1] + 2 * w * (1 - w) * C[1] + w * w * B[1]; baton(ctx, x, y, ty === "Y" ? lon * 0.62 : lon, wb, ty, al, Math.min(1, a * 6)); }
      function pose(id, P, op){ P.forEach(function(z, i){ var x = px(id, i), y = pos[id][1] + yr; baton(ctx, x, z[0] === "Y" ? y + lon * 0.38 : y, z[0] === "Y" ? lon * 0.62 : lon, wb, z[0], z[1], op); FL.push(function(){ lettre(ctx, x + (z[0] === "X" ? 1 : 0), y + lon + 8.5, z[0], z[1], rs.X ? 13.6 : 14.5, op); }); }); }
      if (u > 0 && na && rs.ok){ var PR = {}; F.P.forEach(function(p){ PR[p[0]] = paire(rs, p[0]); });
        F.P.forEach(function(p){ var id = p[0], q = rs.par[id], g = p[4], t0 = g === 0 ? 0 : g === 1 ? (q ? 0.14 : 0.38) : 0.56, t1 = q ? t0 + 0.3 : t0 + 0.1, a = D.u(u, t0, t1); if (a <= 0) return; if (!q || a >= 1){ pose(id, PR[id], q ? 1 : a); return; }
          PR[id].forEach(function(z, i){ var gx = rs.X && rs.sx[id] === "M", pe = gx ? i === 1 : i === 0, de = q[pe ? 0 : 1], sr = PR[de], j = z[0] === "Y" ? 1 : rs.X && pe ? 0 : sr[1][1] === z[1] && sr[0][1] !== z[1] ? 1 : 0; voler([px(de, j), pos[de][1] + yr], [px(id, i), pos[id][1] + yr], i, z[0], z[1], a); }); }); }
      if (u > 0 && mal){ var X = rs.X, ty = X ? "X" : "A", a0 = D.u(u, 0, 0.16), a1 = D.u(u, 0.26, 0.68), dp = {}; cf.qui.forEach(function(z){ var m = rs.sx[z] === "M", v = cf.R[z === cf.F ? 0 : 1]; dp[z] = X && m ? [["X", v], ["Y", null]] : [[ty, v], [ty, v]]; pose(z, dp[z], a0); });
        if (a1 > 0){ var gc = cf.R[0] === 2, E = (gc ? [1, 0] : [0, 1]).map(function(i){ var v = cf.R[i]; return v === 2 ? ["Y", null, i] : [ty, v, i]; }), y1 = pos[cf.e][1] + yr; if (a1 >= 1) pose(cf.e, E, 1); else E.forEach(function(z, i){ var de = z[2] ? cf.M : cf.F; if (!dp[de]) return; voler([px(de, X && !z[2] ? 0 : i), pos[de][1] + yr], [px(cf.e, i), y1], i, z[0], z[1], a1); }); }
        if (uk > 0){ var tx = cf.sera, wt = D.tagW(ctx, tx, 13.5), xe = pos[cf.e][0], xt = pos[cf.e][2][3] < 0.4 ? xe + dx + 12 + wt / 2 : xe - dx - 12 - wt / 2, yt = pos[cf.e][1] + yr + lon * 0.62; ctx.save(); ctx.globalAlpha = uk; D.tag(ctx, tx, xt, yt, {s: 13.5, c: D.RED}); ctx.restore(); } }
      FL.forEach(function(f){ f(); });
      F.P.forEach(function(p){ var g = p[4] ? D.u(st.gen[p[4]], 0.6, 1) : st.gen[0], q = pos[p[0]]; if (g <= 0) return; ctx.save(); ctx.globalAlpha = g; D.T(ctx, p[0], q[0] + (p[4] ? 7 : 0), q[1] - r - (p[4] ? 8.5 : 11), {s: 12.8, w: 800, a: p[4] ? "left" : "center", c: D.MUT}); ctx.restore(); });
      /* ---- les quatre modes ---- */
      G.til = []; var tw = (W - 28) / 2, th = 52; HK.forEach(function(m, i){ var x = 10 + (i % 2) * (tw + 8), y = 504 + (i >> 1) * (th + 7), vu = st.vu[m], rr = R[m], sel = m === h && u >= 0, X = m[0] === "x"; D.card(ctx, x, y, tw, th, 11); if (sel){ ctx.strokeStyle = D.BLUE; ctx.lineWidth = 2.4; D.rr(ctx, x + 1, y + 1, tw - 2, th - 2, 10); ctx.stroke(); } G.til.push([x, y, x + tw, y + th, m]);
        var xb = mob ? x + tw - 28 : x + 22, yi = mob ? y + 25 : y + 9, li = mob ? 23 : 34, wi = mob ? 7.5 : 9; baton(ctx, xb, yi, li, wi, X ? "X" : "A", 1); baton(ctx, xb + wi + 4, yi, li, wi, X ? "X" : "A", m[1] === "r" ? 1 : 0);
        var xt = mob ? x + 11 : xb + 27, mx = x + tw - xt - 10; D.fit(ctx, [HN[m]], xt, y + 16.5, mx, {s: 14.5, w: 800, a: "left"}); if (mob) mx -= 26;
        if (!vu) D.T(ctx, "?", xt, y + 36.5, {s: 15, w: 800, c: D.MUT, a: "left"}); else if (!rr.ok){ croix(ctx, xt + 5, y + 36.5, 4.5, D.RED); D.T(ctx, "impossible", xt + 16, y + 36.5, {s: 13.8, w: 800, c: D.RED, a: "left"}); }
        else { var be = R.best.indexOf(m) >= 0, co = be ? D.GREEN : D.OTX; coche(ctx, xt + 5, y + 36.5, 5.5, co); D.fit(ctx, !na ? ["possible"] : ["possible, avec " + rr.n + " m au départ", "possible (" + rr.n + " m au départ)", rr.n + " m au départ", "possible"], xt + 16, y + 36.5, mx - 16, {s: 13.6, w: 800, c: co, a: "left"}); } });
      V.end();
      /* ---- cases et note ---- */
      var cache = on && !(st.vu[h] && u >= 0), nimp = HK.filter(function(m){ return !R[m].ok; }).length;
      ro.set(0, on && u < 0 ? "?" : HN[h] + (cache ? " : ?" : !na ? " : possible" : rs.ok ? " : possible" : " : impossible")); ro.set(1, on && t < 20.6 ? "?" : nimp + " sur 4"); ro.set(2, cache ? "?" : rs.ok ? String(rs.n) : "—"); ro.set(3, on && t < 20.6 ? "?" : !na ? "—" : !R.ok.length ? "aucun des quatre" : R.best.length > 1 ? "l'arbre ne tranche pas" : HN[R.best[0]]);
      var fin = "Modèle simple : pas de mutation nouvelle, et tout porteur d'un allèle dominant est atteint. Famille inventée.";
      if (on && t < 20.6) nt("Dans un arbre, un carré est un homme, un rond une femme ; un symbole plein est une personne atteinte. Chaque enfant reçoit un chromosome de chaque parent : suis-les quand ils descendent. " + fin);
      else if (!na) nt("Sans personne atteinte, aucun mode n'est exclu. Clique une personne pour la rendre atteinte.");
      else if (!R.ok.length) nt("Aucun des quatre modes simples ne convient à cet arbre : " + HK.map(function(m){ return HN[m].toLowerCase().replace(" x", " X") + " (" + sup(K[m].t[0]) + ")"; }).join(" ; ") + ". " + fin, "warn");
      else nt((nimp ? "Modes impossibles : " + HK.filter(function(m){ return !R[m].ok; }).map(function(m){ return "<b>" + HN[m].toLowerCase().replace(" x", " X") + "</b> (" + sup(K[m].t[0]) + ")"; }).join(" ; ") + ". " : "Aucun mode n'est impossible. ") + "« Au départ » : allèles m que doivent porter les personnes dont l'arbre ne montre pas les parents. Pour une maladie rare, moins il en faut, plus le mode est probable. « ? » : N ou m, l'arbre ne permet pas de le savoir. " + fin, rs.ok ? "ok" : "warn");
    }
    function pl(n){ return n + " allèle" + (n > 1 ? "s" : "") + " m"; }
    function sup(s){ return s.replace(/\^\{([^}]*)\}/g, "<sup>$1</sup>"); }
    debut(); k.draw(render);
    k.loop(function(){ var dt = tick(); st.T += dt; if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; debut(); } else drive(demo.t); } else { st.u += dt / DU; if (st.u > 1.9) st.u = 0.001; } render(); }).play();
  }
});
})();
/* </v8 b6-c03-arbre> */

/* <v8 b6-c03-recombinaison> */
(function(){
var D = SFA.LX8;
/* refonte vague 8 (31/12/2026) : un crossing-over par méiose, placé au hasard sur un bras de 50 cM ; on glisse B, et les mêmes méioses donnent plus ou moins de recombinés ; descendants = quatre drosophiles */
var CB = "#3b7cc0", CO = "#dba032", LB = ["AB", "ab", "Ab", "aB"], BR = 50, GRD = 735 * 7919;
SFA.sim({
  id: "b6-c03-recombinaison", ch: "c03", tag: "Classique",
  titre: "Gènes liés : crossing-over et fréquence de recombinants",
  resume: "Deux gènes sur le même chromosome de drosophile : glisse le gène B, et vois combien de crossing-over tombent entre A et B et combien de descendants sont recombinés.",
  but: "Une drosophile femelle AB/ab est croisée avec un mâle ab/ab (croisement-test) : chaque descendant montre le gamète reçu de sa mère. Glisse le gène B sur le chromosome (ou le curseur) : les mêmes méioses donnent plus ou moins de recombinés. Change ensuite le nombre de descendants, ou refais un croisement.",
  aRetenir: "Un crossing-over échange les extrémités de deux chromatides non sœurs. S'il tombe entre A et B, 2 gamètes sur 4 sont recombinés (Ab et aB) ; sinon, aucun. Plus deux gènes sont éloignés, plus cela arrive souvent : 1 centimorgan (cM, ou unité génétique) = 1 % de gamètes recombinés. Les descendants parentaux (AB, ab) sont majoritaires, les recombinés minoritaires et à peu près en nombres égaux.",
  piege: "Des gènes liés ne sont pas « collés » pour toujours : ils se séparent avec la fréquence de recombinaison. Cette fréquence ne dépasse jamais 50 % : à partir de là, les gènes se comportent comme des gènes indépendants (1 : 1 : 1 : 1).",
  build: function(k, S){
    var c = k.canvas(620, {studio: true}), V = D.view(c, 620), tick = D.clock(), G = {}, TF = 27.5, st = {T: 0, U: [], n: 0, m: 0, x: 7, g: 1, i: 0, drag: 0, touche: 0, puls: -9, pc: 0, fl: []};
    var d = k.slider("Distance entre A et B", 0, BR, 1, 15, "cM", function(){ stop(); st.touche = 1; });
    var nn = k.select("Descendants du croisement-test", [["50", "50"], ["200", "200"], ["1000", "1 000"], ["5000", "5 000"]], "200", function(){ stop(); st.n = 0; st.m = 0; });
    k.button("Nouveau croisement-test", function(){ stop(); tire(1 + Math.floor(Math.random() * 2147480000), 0); }, true);
    var demo = D.demo(k, debut), ro = k.readouts(["Recombinés attendus", "Recombinés observés", "Distance mesurée", "Crossing-over entre A et B"]), nt = D.note(k);
    function tire(s, dem){ var r = function(){ s = (s * 48271) % 2147483647; return s / 2147483647; }; r(); st.U = []; for (var i = 0; i < 5000; i++){ var a = BR * r(), b = Math.floor(4 * r()); st.U.push([a, b]); } if (dem){ st.U[0] = [7, 1]; st.U[1] = [33, 0]; } st.n = 0; st.m = 0; st.i = 0; montre(0); }
    function montre(i){ st.i = i; st.x = st.U[i][0]; st.g = st.U[i][1]; }
    function stop(){ if (demo.on){ demo.stop(); st.n = +nn.value; st.m = 0; st.fl = []; } }
    function debut(){ nn.set("200"); d.set(15); tire(GRD, 1); drive(0); }
    /* rang du gamète choisi (0 à 3) et crossing-over en x → classe 0 AB, 1 ab, 2 Ab, 3 aB */
    function classe(u, D0){ var e = u[0] < D0; return u[1] === 0 ? 0 : u[1] === 3 ? 1 : u[1] === 1 ? (e ? 2 : 0) : (e ? 3 : 1); }
    function compte(){ var C = [0, 0, 0, 0], h = 0, i, n = Math.floor(st.n), D0 = d.value; for (i = 0; i < n; i++){ C[classe(st.U[i], D0)]++; if (st.U[i][0] < D0) h++; } return {C: C, h: h, n: n, r: C[2] + C[3]}; }
    /* ---- démo : tout l'état se déduit du temps t ---- */
    function drive(t){ var v = t < 14.9 ? 15 : t < 21.9 ? D.lerp(15, 40, D.ease(D.u(t, 14.9, 17.8))) : D.lerp(40, 50, D.ease(D.u(t, 21.9, 23))); d.set(v);
      if (t < 6){ montre(0); st.m = t < 1.5 ? 0.16 * t / 1.5 : t < 3.6 ? D.lerp(0.16, 0.5, D.u(t, 1.5, 3.4)) : D.lerp(0.5, 0.74, D.u(t, 3.6, 4.5)); if (t > 5.1) st.m = D.lerp(0.75, 1, D.u(t, 5.1, 6)); st.n = t < 5.95 ? 0 : 1; }
      else if (t < 8.4){ montre(1); st.m = t < 6.3 ? 0.1 : t < 7.3 ? D.lerp(0.1, 0.5, D.u(t, 6.3, 7.2)) : D.lerp(0.5, 0.74, D.u(t, 7.3, 7.7)); if (t > 7.7) st.m = D.lerp(0.75, 1, D.u(t, 7.8, 8.4)); st.n = t < 8.36 ? 1 : 2; }
      else { st.n = Math.round(2 + 198 * Math.pow(D.u(t, 8.5, 10.7), 1.5)); st.m = 0; if (t > 11.2){ var u = t - 11.2, q = Math.floor(u / 3.4); montreClasse(q); st.m = D.u(u - q * 3.4, 0, 3.4); } } }
    /* après le comptage, on remontre des méioses du tirage */
    function montreClasse(q){ var z = [[4, 11], [20, 30], [18, 34], [42, 48], [10, 40]][Math.min(q, 4)], i = 2 + q * 23; if (st.q === q && st.i > 1) return; st.q = q; while (st.U[i][0] < z[0] || st.U[i][0] > z[1] || st.U[i][1] % 3 === 0) i++; montre(i); }
    function titre(t){ return D.titre(t, [[0, "Gènes liés : séparables ?", ["A et B sont sur le même chromosome", "A et B, sur le même chromosome"]],
      [1.5, "Un crossing-over entre A et B", ["deux chromatides non sœurs échangent leurs extrémités", "deux chromatides échangent leurs bouts"]],
      [3.8, [["2 gamètes recombinés sur 4", D.RED]], ["Ab et aB : des associations nouvelles d'allèles", "Ab et aB : associations nouvelles"]],
      [6, "S'il tombe à côté : aucun", ["l'échange se fait après B : A reste avec B, a avec b", "échange après B : A reste avec B"]],
      [8.4, "200 méioses, 200 descendants", ["le crossing-over tombe au hasard sur le chromosome", "le crossing-over tombe au hasard"]],
      [11, [["31 recombinés sur 200", D.RED]], ["15,5 % : A et B sont à environ 15 cM (1 cM = 1 %)", "15,5 % : A et B à environ 15 cM"]],
      [14.6, "Et si B est plus loin ?", ["mêmes méioses, on éloigne seulement B", "mêmes méioses, B s'éloigne"]],
      [18, [["81 recombinés sur 200", D.RED]], ["40,5 % à 40 cM : l'échange tombe plus souvent entre A et B", "40,5 % : A et B sont à 40 cM"]],
      [21.7, "Et encore plus loin ?", ["B à 50 cM : un crossing-over entre A et B à chaque méiose", "un échange à chaque méiose"]],
      [23.4, [["Jamais plus de 50 %", D.RED]], ["un crossing-over ne recombine que 2 gamètes sur 4", "2 gamètes sur 4 au plus"]]]); }
    /* ---- gestes ---- */
    c.pointer(function(ty, q){ var p = V.pt(q), h = G.x0 != null && p.y > 122 && p.y < 273 && Math.abs(p.x - G.X(d.value)) < 22 || G.x0 != null && p.y > 241 && p.y < 273 && p.x > G.x0 && p.x < W0; if (ty === "move"){ c.cv.style.cursor = h ? "ew-resize" : "default"; return; }
      if (ty === "down" && h){ stop(); st.drag = 1; st.touche = 1; st.off = Math.abs(p.x - G.X(d.value)) < 22 ? d.value - G.ix(p.x) : 0; } if ((ty === "down" || ty === "drag") && st.drag) d.set(D.clamp(Math.round(G.ix(p.x) + st.off), 0, BR)); if (ty === "up") st.drag = 0; k.redraw(); }); var W0 = 600;
    /* ---- dessin ---- */
    function tube(ctx, P, w, col){ D.raw(ctx, function(){ ctx.save(); ctx.lineJoin = "round"; ctx.lineCap = "round"; [[D.shade(col, -0.34), w, 0], [col, w * 0.78, -w * 0.05], [D.shade(col, 0.45), w * 0.24, -w * 0.2]].forEach(function(z){ ctx.strokeStyle = z[0]; ctx.lineWidth = z[1]; ctx.beginPath(); P.forEach(function(q, i){ if (i) ctx.lineTo(q[0], q[1] + z[2]); else ctx.moveTo(q[0], q[1] + z[2]); }); ctx.stroke(); }); ctx.restore(); }); }
    function plaque(ctx, x, y, t, col, s){ var cn = D.nt(ctx, col); D.raw(ctx, function(){ D.rr(ctx, x - s * 0.62, y - s * 0.66, s * 1.24, s * 1.32, 4); ctx.fillStyle = D.dk(ctx) ? "#16243a" : "#ffffff"; ctx.fill(); ctx.strokeStyle = cn; ctx.lineWidth = 1.6; ctx.stroke(); }); D.T(ctx, t, x, y + 0.5, {s: s, w: 800, c: D.INK}); }
    /* drosophile vue de dessus : corps gris ou noir, ailes longues ou vestigiales */
    function mouche(ctx, x, y, s, noir, vest, al){ D.raw(ctx, function(){ var dk = D.dk(ctx), b = noir ? (dk ? "#59524c" : "#3b3530") : "#b99c6b", b2 = noir ? (dk ? "#2b2622" : "#1f1b18") : "#7d6238", i; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); if (al != null) ctx.globalAlpha *= al; ctx.lineCap = "round"; ctx.lineJoin = "round";
      ctx.strokeStyle = dk && noir ? "#7a716a" : b2; ctx.lineWidth = 0.055; [[-0.42, -0.62, -0.80], [-0.24, -0.16, -0.02], [-0.08, 0.28, 0.62]].forEach(function(l){ [-1, 1].forEach(function(g){ ctx.beginPath(); ctx.moveTo(g * 0.2, l[0]); ctx.lineTo(g * 0.52, l[1]); ctx.lineTo(g * 0.68, l[2]); ctx.stroke(); }); });
      function ell(cx, cy, rx, ry, a, f){ ctx.save(); ctx.translate(cx, cy); ctx.rotate(a); ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, 0, 6.2832); ctx.fillStyle = f; ctx.fill(); ctx.restore(); }
      var ga = ctx.createLinearGradient(-0.3, 0, 0.3, 0); ga.addColorStop(0, D.shade(b, 0.3)); ga.addColorStop(0.5, b); ga.addColorStop(1, D.shade(b, -0.3)); ell(0, 0.4, 0.27, 0.46, 0, ga); ctx.save(); ctx.beginPath(); ctx.ellipse(0, 0.4, 0.27, 0.46, 0, 0, 6.2832); ctx.clip(); ctx.strokeStyle = b2; ctx.lineWidth = 0.06; for (i = 0; i < 4; i++){ ctx.beginPath(); ctx.moveTo(-0.3, 0.22 + i * 0.16); ctx.quadraticCurveTo(0, 0.3 + i * 0.16, 0.3, 0.22 + i * 0.16); ctx.stroke(); } ctx.restore();
      ell(0, -0.24, 0.26, 0.29, 0, ga); ell(0, -0.63, 0.23, 0.16, 0, b); ell(-0.2, -0.64, 0.1, 0.13, 0.3, "#c0392b"); ell(0.2, -0.64, 0.1, 0.13, -0.3, "#c0392b"); ell(-0.225, -0.68, 0.03, 0.04, 0, "rgba(255,255,255,.6)"); ell(0.175, -0.68, 0.03, 0.04, 0, "rgba(255,255,255,.6)");
      [-1, 1].forEach(function(g){ ctx.save(); ctx.translate(g * 0.17, -0.3); ctx.rotate(-g * (vest ? 0.75 : 0.3)); var L = vest ? 0.36 : 1.28, l = vest ? 0.09 : 0.235; ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(g * l * 1.5, L * 0.2, g * l * 1.5, L * 0.9, g * l * 0.25, L); ctx.bezierCurveTo(-g * l * 0.75, L * 0.9, -g * l * 0.6, L * 0.3, 0, 0); ctx.fillStyle = vest ? D.shade(b, 0.25) : dk ? "rgba(200,220,245,.5)" : "rgba(196,212,230,.62)"; ctx.fill(); ctx.strokeStyle = dk ? "rgba(225,236,250,.85)" : "rgba(70,90,120,.75)"; ctx.lineWidth = 0.035; ctx.stroke(); if (!vest){ ctx.lineWidth = 0.022; [[0.55, 0.92], [0.05, 0.96], [-0.35, 0.86]].forEach(function(v){ ctx.beginPath(); ctx.moveTo(0, 0.08); ctx.quadraticCurveTo(g * l * v[0] * 1.2, L * 0.5, g * l * v[0] * 0.8, L * v[1]); ctx.stroke(); }); } ctx.restore(); }); ctx.restore(); }); }
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, D0 = d.value, N = +nn.value, q = compte(), tot = Math.max(1, q.n), i, dk = D.dk(ctx), exp = D0 / 100; W0 = W;
      /* ---- bandeau ---- */
      if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2]); }
      else if (!q.n) D.head(ctx, W, "Croisement-test en cours", ["chaque descendant vient d'une méiose"]);
      else if (D0 < 0.5) D.head(ctx, W, [["Aucun recombiné", D.GREEN]], ["A et B sont au même endroit : jamais séparés"]);
      else D.head(ctx, W, [[D.fx(q.r, 0) + " recombiné" + (q.r > 1 ? "s" : "") + " sur " + D.fx(q.n, 0), D.RED]], D0 >= BR ? [pc(q.r / tot) + " observés ; on attend 50 %, comme des gènes indépendants", pc(q.r / tot) + " ; attendu : 50 %, le maximum"] : [pc(q.r / tot) + " observés ; on attend " + D.fx(D0, 0) + " % à " + D.fx(D0, 0) + " cM", pc(q.r / tot) + " ; attendu à " + D.fx(D0, 0) + " cM : " + D.fx(D0, 0) + " %"]);
      /* ---- la méiose ---- */
      D.card(ctx, 10, 90, W - 20, 258); var L = mob ? 44 : 52, R = W - (mob ? 37 : 42), sc = (R - L) / BR, X = function(v){ return L + v * sc; }, w = mob ? 16 : 18, yc = 179, sep = D.ease(D.u(st.m, 0.5, 0.68)), ech = D.ease(D.u(st.m, 0.24, 0.46)), pas = D.lerp(18.5, 30, sep), gap = D.lerp(1, 0, D.ease(D.u(st.m, 0.02, 0.18))) * 4 * (1 - sep), xb = X(D0), xc = X(st.x), Y = [-1.5, -0.5, 0.5, 1.5].map(function(z){ return yc + z * pas * (z * z > 1 ? D.lerp(1.12, 1, sep) : D.lerp(1, 1, sep)) + (z < 0 ? -gap : gap); }), x0 = L - (mob ? 20 : 26), x1 = R + 9, entre = st.x < D0, ss = mob ? 13 : 14.5; G.x0 = L; G.X = X; G.ix = function(p){ return (p - L) / sc; };
      var rapide = q.n > 2 && q.n < N, vis = on ? t >= 3.8 : true; D.fit(ctx, ["méiose chez la femelle AB/ab : 4 chromatides, 4 gamètes", "méiose de la femelle AB/ab"], 22, 108, W - 44, {s: 13.6, w: 800, a: "left"});
      var bl = D.nt(ctx, CB), go = D.nt(ctx, CO), al = st.m > 0.94 && !rapide ? 1 - D.u(st.m, 0.94, 1) * 0.999 : st.m < 0.05 && !(on && t < 1) ? D.u(st.m, 0, 0.05) : 1; if (rapide || on && t > 8.4 && t < 11.2){ ech = 0; al = 1; }
      ctx.save(); ctx.globalAlpha = al;
      /* recombinés : halo rouge */
      if (sep > 0.5 && entre) [1, 2].forEach(function(z){ D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha *= (sep - 0.5) * 2; D.rr(ctx, x0 - w / 2 - 4, Y[z] - w / 2 - 4, x1 - x0 + w + 8, w + 8, w / 2 + 4); ctx.fillStyle = D.rgba(D.nt(ctx, D.RED), 0.2); ctx.fill(); ctx.restore(); }); });
      var tr = 13; function brin(z, col, col2){ /* z : 1 ou 2, le brin intérieur ; sa partie droite passe sur l'autre rang */ var o = 3 - z; if (ech <= 0){ tube(ctx, [[x0, Y[z]], [x1, Y[z]]], w, col); return; } var P = [[x0, Y[z]], [xc - tr, Y[z]]], n = 8, i; for (i = 1; i <= n; i++) P.push([xc - tr + 2 * tr * i / n, D.lerp(Y[z], Y[o], D.ease(i / n) * ech)]); P.push([x1, D.lerp(Y[z], Y[o], ech)]); tube(ctx, P, w, col); }
      tube(ctx, [[x0, Y[0]], [x1, Y[0]]], w, bl); tube(ctx, [[x0, Y[3]], [x1, Y[3]]], w, go);
      if (sep <= 0){ brin(2, go); brin(1, bl); } else { [[1, bl, go], [2, go, bl]].forEach(function(z){ ctx.save(); ctx.beginPath(); ctx.rect(0, Y[z[0]] - w, xc, 2 * w); ctx.clip(); tube(ctx, [[x0, Y[z[0]]], [x1, Y[z[0]]]], w, z[1]); ctx.restore(); ctx.save(); ctx.beginPath(); ctx.rect(xc, Y[z[0]] - w, W, 2 * w); ctx.clip(); tube(ctx, [[x0, Y[z[0]]], [x1, Y[z[0]]]], w, z[2]); ctx.restore(); }); }
      /* centromères */
      if (sep < 1) [[0, 1, bl], [2, 3, go]].forEach(function(z){ ctx.save(); ctx.globalAlpha *= 1 - sep; D.raw(ctx, function(){ var y = (Y[z[0]] + Y[z[1]]) / 2; D.rr(ctx, x0 - 8, y - pas * 0.72, 13, pas * 1.44, 6); ctx.fillStyle = D.lin(ctx, x0 - 8, 0, x0 + 5, 0, [[0, D.shade(z[2], 0.1)], [1, D.shade(z[2], -0.4)]]); ctx.fill(); }); ctx.restore(); });
      /* allèles : les plaques s'écartent un peu si A et B sont très proches */
      var ec = Math.max(0, (ss * 1.24 + 3 - D0 * sc) / 2), xa = X(0) - ec, xB = xb + ec, su = entre ? ech : 0; [0, 1, 2, 3].forEach(function(z){ plaque(ctx, xa, Y[z], z < 2 ? "A" : "a", z < 2 ? CB : CO, ss); });
      plaque(ctx, xB, Y[0], "B", CB, ss); plaque(ctx, xB, Y[3], "b", CO, ss); var cot = ss * 0.72 * Math.sin(Math.PI * su); plaque(ctx, xB + cot, D.lerp(Y[2], Y[1], su), "b", CO, ss); plaque(ctx, xB - cot, D.lerp(Y[1], Y[2], su), "B", CB, ss);
      /* repère du crossing-over */
      if (st.m > 0.1 && st.m < 0.68 && al === 1 && !rapide && !(on && t > 8.4 && t < 11.2)){ var av = Math.min(D.u(st.m, 0.1, 0.18), 1 - D.u(st.m, 0.5, 0.55)); ctx.save(); ctx.globalAlpha *= av; D.line(ctx, [[xc, Y[0] - 13], [xc, Y[3] + 13]], entre ? D.RED : D.MUT, 2, [4, 3]); var tc = entre ? "crossing-over entre A et B" : "crossing-over à côté", wc = D.tw(ctx, tc, 13.4, 800); D.T(ctx, tc, D.clamp(xc, 22 + wc / 2, W - 22 - wc / 2), Y[0] - 21.5, {s: 13.4, w: 800, c: entre ? D.RED : D.MUT, halo: true}); ctx.restore(); }
      ctx.restore();
      /* comptage rapide : les derniers crossing-over s'allument */
      if (rapide) for (i = Math.max(0, q.n - 7); i < q.n; i++){ var ux = X(st.U[i][0]), en = st.U[i][0] < D0, f = (i - q.n + 8) / 8; D.line(ctx, [[ux, yc - 14], [ux, yc + 14]], D.rgba(D.nt(ctx, en ? D.RED : D.MUT), f), 3); }
      /* ---- règle et poignée de B ---- */
      var yr = 257; D.raw(ctx, function(){ D.line(ctx, [[L, yr], [X(BR), yr]], dk ? "#3b5075" : "#cfd8e4", 5); }); D.line(ctx, [[L, yr], [xb, yr]], D.RED, 5); D.line(ctx, [[L, yr - 7], [L, yr + 7]], D.INK, 2.4); D.dot(ctx, xb, yr, D.RED, 9); if (!on && !st.touche) D.appel(ctx, xb, yr, 11, D.ORANGE, st.T);
      var td = D.fx(D0, 0) + " cM", wd = D.tw(ctx, td, 14.5, 800); D.T(ctx, td, D0 * sc > wd + 34 ? (L + xb) / 2 : D.clamp(xb + 16 + wd / 2, 0, W), yr + (D0 * sc > wd + 34 ? -13 : 0), {s: 14.5, w: 800, c: D.RED, halo: true});
      if (D0 < 32) D.T(ctx, "glisse B", X(BR), yr - 13, {s: 12.8, w: 700, c: D.MUT, a: "right"});
      /* où tombent les crossing-over : un bâtonnet par cM */
      var bin = [], mx = 1; for (i = 0; i < BR; i++) bin.push(0); for (i = 0; i < q.n; i++) bin[Math.min(BR - 1, Math.floor(st.U[i][0]))]++; bin.forEach(function(v){ mx = Math.max(mx, v); }); mx = Math.max(mx, N / BR * 1.6, 4); var yb = 320, hb = 40;
      D.raw(ctx, function(){ for (i = 0; i < BR; i++){ var hh = bin[i] / mx * hb, xx = X(i) + 0.5; if (!hh) continue; ctx.fillStyle = i + 0.5 < D0 ? D.nt(ctx, D.RED) : dk ? "#6d7f9d" : "#a9b6c8"; ctx.fillRect(xx, yb - hh, Math.max(1.5, sc - 1), hh); } D.line(ctx, [[L, yb + 1], [X(BR), yb + 1]], dk ? "#5b7196" : "#8fa0b6", 1.4); });
      var mh = !on || t >= 11 && t < 14.6 || t >= 18 && t < 21.7 || t >= 23.4; D.fit(ctx, !q.n ? ["ici, chaque crossing-over laissera une marque", "un trait par crossing-over"] : mh ? [D.fx(q.h, 0) + " crossing-over sur " + D.fx(q.n, 0) + " tombés entre A et B", D.fx(q.h, 0) + " sur " + D.fx(q.n, 0) + " entre A et B"] : ["en rouge : tombés entre A et B"], W / 2, yb + 16, W - 44, {s: 13.6, w: 800, c: q.n && mh ? D.RED : D.MUT});
      /* ---- descendants ---- */
      var y2 = 354; D.card(ctx, 10, y2, W - 20, 256); var cw = (W - 32) / 4, CX = [0, 1, 2, 3].map(function(z){ return 16 + (z + 0.5) * cw; }), ybar = 460, hm = 52; [0, 1].forEach(function(z){ var xm = (CX[2 * z] + CX[2 * z + 1]) / 2, s = z ? q.r : q.n - q.r, col = z ? D.RED : D.INK, ch = pc(s / tot); D.raw(ctx, function(){ D.rr(ctx, CX[2 * z] - cw / 2 + 2, y2 + 6, 2 * cw - 4, 244, 9); ctx.fillStyle = z ? D.rgba(D.nt(ctx, D.RED), dk ? 0.1 : 0.05) : dk ? "rgba(140,170,220,.06)" : "rgba(26,95,168,.04)"; ctx.fill(); }); D.fit(ctx, !q.n || !mh ? [z ? "recombinés" : "parentaux"] : [(z ? "recombinés : " : "parentaux : ") + ch, (z ? "recomb. " : "parent. ") + ch], xm, y2 + 20, 2 * cw - 10, {s: 14.5, w: 800, c: col}); });
      for (i = 0; i < 4; i++){ var fr = q.C[i] / N, hh = Math.min(1, fr / 0.55) * hm, cx = CX[i], bw = Math.min(46, cw * 0.56), col = i < 2 ? "#6f84a3" : D.RED, at = N * (i < 2 ? (1 - exp) / 2 : exp / 2), ya = ybar - at / N / 0.55 * hm, pu = i === st.pc ? 1 - D.u(st.T - st.puls, 0, 0.5) : 0;
        D.raw(ctx, function(){ var cn = D.nt(ctx, col); if (hh > 0.4){ D.rr(ctx, cx - bw / 2, ybar - hh, bw, hh, Math.min(4, hh / 2)); ctx.fillStyle = D.lin(ctx, cx - bw / 2, 0, cx + bw / 2, 0, [[0, D.shade(cn, 0.25)], [0.5, cn], [1, D.shade(cn, -0.2)]]); ctx.fill(); } D.line(ctx, [[cx - bw / 2 - 5, ybar + 1], [cx + bw / 2 + 5, ybar + 1]], dk ? "#5b7196" : "#8fa0b6", 1.4); });
        if (q.n >= N && (!on || mh)) D.line(ctx, [[cx - bw / 2 - 6, ya], [cx + bw / 2 + 6, ya]], D.INK, 1.8, [4, 3]);
        D.T(ctx, D.fx(q.C[i], 0), cx, Math.min(ybar - hh, q.n >= N && (!on || mh) ? ya : 999) - 11, {s: 15.5, w: 800, c: i < 2 ? D.INK : D.RED});
        mouche(ctx, cx, 505, (mob ? 34 : 36) * (1 + 0.12 * pu), i === 1 || i === 3, i === 1 || i === 2);
        D.seg(ctx, [[LB[i].charAt(0), LB[i].charAt(0) === "A" ? D.BLUE : D.OTX], [LB[i].charAt(1), LB[i].charAt(1) === "B" ? D.BLUE : D.OTX]], cx, 560, 17, "center"); D.fit(ctx, [(mob ? "" : "corps ") + (i === 0 || i === 2 ? "gris" : "noir") + (mob ? ", ailes" : "")], cx, 580, cw - 4, {s: 12.6, w: 700, c: D.MUT}); D.fit(ctx, i === 0 || i === 3 ? ["ailes longues", "longues"] : ["ailes vestigiales", "vestigiales"], cx, 596, cw - 5, {s: 12.6, w: 700, c: D.MUT}); }
      /* le gamète choisi descend vers son descendant */
      if (st.m > 0.75 && !rapide && !(on && t > 8.4 && t < 11.2)){ var a = D.ease(D.u(st.m, 0.75, 0.93)), g = st.g, cl = classe([st.x, g], D0), xg = D.lerp((x0 + x1) / 2, CX[cl], a), yg = D.lerp(Y[g], 505, a), lg = D.lerp(x1 - x0, mob ? 46 : 60, a), wg = D.lerp(w, 9, a), xl = xg - lg / 2, ck = g === 0 || g === 1 ? bl : go, c2 = g === 1 ? go : g === 2 ? bl : ck, fx = (xc - x0) / (x1 - x0); if (st.m < 0.95){ ctx.save(); ctx.globalAlpha = 1 - D.u(st.m, 0.91, 0.95); ctx.save(); ctx.beginPath(); ctx.rect(0, yg - 20, xl + lg * fx, 40); ctx.clip(); tube(ctx, [[xl, yg], [xl + lg, yg]], wg, ck); ctx.restore(); ctx.save(); ctx.beginPath(); ctx.rect(xl + lg * fx, yg - 20, W, 40); ctx.clip(); tube(ctx, [[xl, yg], [xl + lg, yg]], wg, c2); ctx.restore(); var s2 = D.lerp(ss, 12.2, a), pA = xl + lg * D.lerp((xa - x0) / (x1 - x0), 0.14, a), pB = xl + lg * D.lerp((xB - x0) / (x1 - x0), 0.86, a); plaque(ctx, pA, yg, LB[cl].charAt(0), g < 2 ? CB : CO, s2); plaque(ctx, pB, yg, LB[cl].charAt(1), LB[cl].charAt(1) === "B" ? CB : CO, s2); ctx.restore(); } if (st.m > 0.93 && st.puls < st.T - 1){ st.puls = st.T; st.pc = cl; } }
      V.end();
      /* ---- cases et note ---- */
      var ok = !on || mh; ro.set(0, ok ? D.fx(D0, 0) + " %" : "?"); ro.set(1, ok && q.n ? pc(q.r / tot) : "?"); ro.set(2, ok && q.n ? (D0 >= BR ? "50 cM ou plus" : D0 < 0.5 ? "0 cM" : "≈ " + D.nz(q.r / tot * 100, 1) + " cM") : "?"); ro.set(3, ok && q.n ? D.fx(q.h, 0) + " sur " + D.fx(q.n, 0) : "?");
      var ge = " A : corps gris, a : corps noir ; B : ailes longues, b : ailes vestigiales. ", md = "Modèle : un seul crossing-over par méiose, au hasard sur un bras de 50 cM ; distances d'exemple (chez la vraie drosophile, ces deux gènes sont à 18,5 cM environ).";
      if (!ok || !q.n) nt("Le mâle ab/ab ne donne que des gamètes ab : le corps et les ailes de chaque descendant montrent donc le gamète de sa mère." + ge + md);
      else if (D0 >= BR) nt("À 50 cM, chaque méiose a un crossing-over entre A et B, mais il ne recombine que 2 gamètes sur 4 : 50 % de recombinés, comme pour des gènes indépendants. Au-delà, un seul croisement-test ne mesure plus la distance." + ge + md, "warn");
      else if (D0 < 0.5) nt("A et B au même endroit du chromosome : aucun crossing-over ne peut tomber entre eux, tous les descendants sont parentaux." + ge + md);
      else nt("Distance mesurée = part des recombinés : " + D.fx(q.r, 0) + "/" + D.fx(q.n, 0) + (pc(q.r / tot).charAt(0) === "≈" ? " " : " = ") + pc(q.r / tot) + ". Pointillés : effectifs attendus. " + (N < 1000 ? "Avec peu de descendants, le hasard écarte la mesure des " + D.fx(D0, 0) + " cM réels : essaie 5 000." : "Avec " + D.fx(N, 0) + " descendants, la mesure est proche des " + D.fx(D0, 0) + " cM réels.") + ge + md, "ok");
    }
    function pc(v){ var x = v * 100; return (Math.abs(x - +x.toFixed(1)) < 1e-9 ? "" : "≈ ") + D.nz(x, 1) + " %"; }
    debut(); k.draw(render);
    k.loop(function(){ var dt = tick(); st.T += dt; if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; debut(); } else drive(demo.t); } else { var N = +nn.value; if (st.n < N) st.n = Math.min(N, st.n + dt * N / 2.4); else { st.m += dt / 4.6; if (st.m >= 1){ st.m = 0; montre((st.i + 1) % N); } } } render(); }).play();
  }
});
})();
/* </v8 b6-c03-recombinaison> */

/* <v8 b6-c03-ecaille> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « schéma animé » : une vraie chatte écaille de tortue ; on remonte à l'embryon, chaque cellule éteint un X au hasard, puis ses cellules filles colorent le pelage */
var H = 620, OR = "#e8872b", NO = "#2a272c", OT = "#b65a00", GX = "#9aa6b6", PW = 400, PH = 236;
SFA.sim({
  id: "b6-c03-ecaille", ch: "c03", tag: "Originale",
  titre: "Chats écaille de tortue : l'inactivation d'un chromosome X",
  resume: "Pourquoi cette chatte est-elle orange et noire ? Remonte à l'embryon : chaque cellule y éteint au hasard l'un de ses deux X.",
  but: "Le gène de la couleur orange est porté par le chromosome X (Xᴼ orange, Xᴺ non-orange, noir). Touche une plage du pelage pour voir toutes les cellules nées de la même cellule de départ. Change le génotype, le nombre de cellules de départ ou le stade du développement.",
  aRetenir: "Dans chaque cellule d'une femelle, un des deux X est inactivé au hasard très tôt dans l'embryon ; toutes les cellules filles gardent le même choix. Une chatte XᴼXᴺ est donc une mosaïque de plages orange et noires. Il y a peu de cellules fondatrices : plages grandes ; beaucoup : plages petites.",
  piege: "Ce n'est pas un mélange de couleurs dans chaque cellule : chaque cellule exprime un seul X. Les mâles écaille de tortue sont rares et ont un chromosome X en trop (XᴼXᴺY), ils sont souvent stériles. Modèle simplifié : le motif réel dépend aussi d'un autre gène (taches blanches).",
  build: function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 24.5, T0 = 0, G = {}, seed = 2, sel = -1, tsel = 0, memo = {}, im = null;
    var gt = k.select("Génotype", [["f", "Femelle XᴼXᴺ (écaille de tortue)"], ["o", "Femelle XᴼXᴼ (orange)"], ["n", "Femelle XᴺXᴺ (noire)"], ["mo", "Mâle XᴼY (orange)"], ["mn", "Mâle XᴺY (noir)"], ["kl", "Mâle XᴼXᴺY (rare, stérile)"]], "f", stop);
    var N = k.slider("Cellules fondatrices (au moment de l'inactivation)", 2, 64, 1, 12, "", stop), st = k.slider("Stade du développement", 5, 100, 5, 100, "%", stop);
    k.button("Nouvel embryon", function(){ stop(); seed++; }, true);
    var demo = D.demo(k, function(){ gt.set("f"); N.set(12); st.set(100); seed = 2; sel = -1; }), ro = k.readouts(["Cellules orange", "Plages (zones d'une couleur)"]), nt = D.note(k);
    function stop(){ demo.stop(); sel = -1; }
    /* ---- la chatte : contours dans une boîte de 400 × 236 ---- */
    var TETE = "M49 55 C46 40 45 26 47 13 C59 18 69 27 75 36 C81 34 91 34 97 36 C103 27 113 17 125 12 C127 26 126 41 122 55 C133 69 132 90 120 102 C110 112 98 117 85 117 C72 117 60 112 50 102 C38 90 38 69 49 55 Z",
      CORPS = "M112 60 C150 58 186 76 228 74 C272 71 306 62 332 80 C352 95 357 122 352 146 C349 160 352 170 357 181 C362 194 355 206 354 218 C355 228 350 233 340 233 L322 233 C312 233 311 224 320 221 C329 217 331 206 327 193 C322 178 306 172 295 159 C262 173 212 175 180 166 C179 186 176 204 174 219 C174 229 169 233 160 233 L140 233 C131 233 131 224 139 221 C146 217 146 198 143 182 C137 158 116 150 108 128 C100 106 92 76 112 60 Z",
      LOIN = "M150 150 C152 172 128 190 122 219 C117 222 104 222 104 230 C104 234 110 235 116 235 L134 235 C140 235 143 231 144 226 C148 206 172 184 176 160 Z M286 150 C286 176 280 190 290 203 C294 210 292 217 290 221 C282 222 274 223 274 230 C274 234 279 235 285 235 L303 235 C310 235 312 230 312 223 C313 207 306 200 308 188 C312 176 330 168 332 150 Z";
    var pT, pC, pL; function chemins(){ if (!pT){ pT = new Path2D(TETE); pC = new Path2D(CORPS); pL = new Path2D(LOIN); } }
    /* queue : bande de largeur variable le long d'une courbe, qui se balance */
    function queue(T){ var P = [], Q = [], i, a = Math.sin(T * 1.3) * 7, B = [[334, 94], [382, 104], [392 + a * 0.5, 62], [374 + a, 22]], n = 18; function pt(u){ var v = 1 - u; return [0, 1].map(function(j){ return v * v * v * B[0][j] + 3 * v * v * u * B[1][j] + 3 * v * u * u * B[2][j] + u * u * u * B[3][j]; }); }
      for (i = 0; i <= n; i++){ var p = pt(i / n), q = pt(Math.min(1, i / n + 0.02)), r = pt(Math.max(0, i / n - 0.02)), L = Math.hypot(q[0] - r[0], q[1] - r[1]) || 1, w = 12.5 - 3 * i / n; if (i > n - 4) w *= Math.sqrt(1 - Math.pow((i - n + 4) / 4.2, 2)); P.push([p[0] - (q[1] - r[1]) / L * w, p[1] + (q[0] - r[0]) / L * w]); Q.unshift([p[0] + (q[1] - r[1]) / L * w, p[1] - (q[0] - r[0]) / L * w]); }
      var z = new Path2D(); P.concat(Q).forEach(function(p, j){ z[j ? "lineTo" : "moveTo"](p[0], p[1]); }); z.closePath(); return z; }
    /* ---- le pelage : chaque point appartient au descendant de la cellule de départ la plus proche (contours irréguliers) ---- */
    function h2(a, b, s){ var n = Math.imul(a, 374761393) + Math.imul(b, 668265263) + Math.imul(s, 974634777) | 0; n = Math.imul(n ^ (n >>> 13), 1274126177); return ((n ^ (n >>> 16)) >>> 0) / 4294967296; }
    function bruit(x, y, s){ var i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j; u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v); return (h2(i, j, s) * (1 - u) + h2(i + 1, j, s) * u) * (1 - v) + (h2(i, j + 1, s) * (1 - u) + h2(i + 1, j + 1, s) * u) * v - 0.5; }
    var masque; function masq(){ if (masque) return masque; chemins(); var e = document.createElement("canvas"); e.width = PW; e.height = PH; var x = e.getContext("2d", {willReadFrequently: true}); x.fillStyle = "#000"; x.fill(pT); x.fill(pC); x.fill(pL); x.fill(queue(0)); var d = x.getImageData(0, 0, PW, PH).data, m = new Uint8Array(PW * PH), i; for (i = 0; i < m.length; i++) m[i] = d[i * 4 + 3] > 127 ? 1 : 0; return (masque = m); }
    function motif(s, n, mo){ var key = s + "/" + n + "/" + mo; if (memo[key]) return memo[key]; var m = masq(), r = window.B6.rng(s * 8191 + n * 31), P = [], i, j, q, x, y, best, bd, d, tries; while (P.length < n){ best = null; bd = -1; for (tries = 0; tries < 10; tries++){ do { x = r() * PW; y = r() * PH; } while (!m[Math.floor(y) * PW + Math.floor(x)]); d = 1e9; P.forEach(function(p){ d = Math.min(d, Math.hypot(p.x - x, p.y - y)); }); if (d > bd){ bd = d; best = {x: x, y: y}; } } best.c = r() < 0.5 ? 1 : 0; P.push(best); }
      if (mo !== "x") P.forEach(function(p){ p.c = mo === "o" ? 1 : 0; }); var id = new Uint8Array(PW * PH), ds = new Float32Array(PW * PH), mx = 1;
      for (j = 0; j < PH; j++) for (i = 0; i < PW; i++){ x = i + 34 * bruit(i / 27, j / 27, 3) + 15 * bruit(i / 9, j / 9, 5) + 7 * bruit(i / 3, j / 3, 7); y = j + 34 * bruit(i / 27, j / 27, 11) + 15 * bruit(i / 9, j / 9, 13) + 7 * bruit(i / 3, j / 3, 17); bd = 1e9; best = 0; for (q = 0; q < n; q++){ d = (P[q].x - x) * (P[q].x - x) + (P[q].y - y) * (P[q].y - y); if (d < bd){ bd = d; best = q; } } q = j * PW + i; id[q] = best; ds[q] = Math.sqrt(bd); if (m[q] && ds[q] > mx) mx = ds[q]; }
      if (Object.keys(memo).length > 12) memo = {}; return (memo[key] = {P: P, id: id, ds: ds, mx: mx}); }
    /* part d'orange et nombre de plages parmi les cellules déjà en place */
    function compte(M, g){ var k0 = "c" + g.toFixed(3); if (M[k0]) return M[k0]; var m = masq(), R = g * M.mx, or = 0, tot = 0, i, j, p = 4, w = PW / p, h = PH / p, a = new Int8Array(w * h).fill(-1), vu = new Uint8Array(w * h), n = 0; for (i = 0; i < m.length; i++) if (m[i] && M.ds[i] <= R){ tot++; or += M.P[M.id[i]].c; }
      for (j = 0; j < h; j++) for (i = 0; i < w; i++){ var q = (j * p + 2) * PW + i * p + 2; if (m[q] && M.ds[q] <= R) a[j * w + i] = M.P[M.id[q]].c; }
      for (i = 0; i < a.length; i++) if (a[i] >= 0 && !vu[i]){ var S0 = [i], t = 0; vu[i] = 1; while (S0.length){ var z = S0.pop(), x = z % w; t++; [[z - 1, x > 0], [z + 1, x < w - 1], [z - w, z >= w], [z + w, z < w * h - w]].forEach(function(e){ if (e[1] && !vu[e[0]] && a[e[0]] === a[i]){ vu[e[0]] = 1; S0.push(e[0]); } }); } if (t >= 6) n++; }
      return (M[k0] = {or: tot ? or / tot : 0, n: n}); }
    function peau(M, g, s, dk){ var key = [seed, M.P.length, gt.value, g.toFixed(3), s, dk].join(); if (!im){ im = document.createElement("canvas"); im.width = PW; im.height = PH; } if (im.key === key) return im; im.key = key; var x = im.getContext("2d"), I = x.createImageData(PW, PH), d = I.data, R = g * M.mx, i, q, v, f; for (i = 0; i < M.id.length; i++){ q = i * 4; f = (h2(i % PW, Math.floor(i / PW / 3), 23) - 0.5) * 20; if (M.ds[i] > R) v = dk ? [92, 108, 134] : [217, 223, 231]; else if (M.P[M.id[i]].c) v = [228 + f * 0.6, 132 + f, 44 + f]; else v = [(dk ? 50 : 44) + f * 0.6, (dk ? 46 : 39) + f * 0.6, (dk ? 54 : 45) + f * 0.6];
        if (s >= 0 && M.id[i] !== s && M.ds[i] <= R) v = v.map(function(z, j){ return z * 0.3 + [200, 207, 218][j] * (dk ? 0.35 : 0.7); }); d[q] = v[0]; d[q + 1] = v[1]; d[q + 2] = v[2]; d[q + 3] = 255; } x.putImageData(I, 0, 0); return im; }
    function chat(x, X0, Y0, s, M, g, T, o){ chemins(); var q = queue(T), dk = D.dk(x), ct = dk ? "#c3cee0" : "#4b3f3a", img = peau(M, g, o.sel, dk); x.save(); x.translate(X0, Y0); x.scale(s, s); if (o.al != null) x.globalAlpha *= o.al;
      x.fillStyle = D.rad(x, 0, 0, 20, 150, [[0, "rgba(20,25,40,.26)"], [1, "rgba(20,25,40,0)"]]); x.save(); x.translate(232, 234); x.scale(1, 0.085); x.beginPath(); x.arc(0, 0, 150, 0, 6.2832); x.fill(); x.restore();
      function pan(p, sombre, hb){ x.save(); x.clip(p); x.drawImage(img, 0, 0); if (sombre){ x.fillStyle = "rgba(20,16,24," + sombre + ")"; x.fillRect(0, 0, PW, PH); } x.fillStyle = D.lin(x, 0, hb[0], 0, hb[1], [[0, "rgba(255,255,255,.24)"], [0.4, "rgba(255,255,255,0)"], [1, "rgba(10,6,14,.34)"]]); x.fillRect(0, 0, PW + 20, PH); x.restore(); x.strokeStyle = ct; x.lineWidth = 1.5; x.lineJoin = "round"; x.stroke(p); }
      pan(pL, 0.34, [150, 235]); pan(q, 0.08, [10, 110]); pan(pC, 0, [58, 235]);
      /* modelé : épaule, cuisse, ombre de la tête */
      x.save(); x.clip(pC); x.fillStyle = D.rad(x, 104, 104, 20, 62, [[0, "rgba(8,5,12,.42)"], [1, "rgba(8,5,12,0)"]]); x.fillRect(40, 40, 140, 140); x.strokeStyle = "rgba(8,5,12,.28)"; x.lineWidth = 2; x.lineCap = "round"; x.beginPath(); x.moveTo(300, 160); x.bezierCurveTo(286, 140, 290, 112, 306, 100); x.moveTo(178, 168); x.bezierCurveTo(182, 148, 178, 128, 168, 116); x.stroke(); x.restore();
      pan(pT, 0, [12, 120]);
      /* visage : oreilles, yeux, museau, moustaches */
      [["M54 50 C52 38 51 30 52 22 C60 27 66 33 70 39 C64 42 58 46 54 50 Z"], ["M117 50 C120 38 121 29 120 21 C112 26 106 33 102 39 C108 42 113 46 117 50 Z"]].forEach(function(e){ x.fillStyle = "rgba(236,176,170,.75)"; x.fill(new Path2D(e[0])); });
      var bl = (T % 4.6) < 0.16 ? 0.12 : 1; [[67, 74], [104, 74]].forEach(function(e, j){ x.save(); x.translate(e[0], e[1]); x.rotate(j ? -0.14 : 0.14); x.beginPath(); x.moveTo(-10.5, 1); x.quadraticCurveTo(0, -11.5 * bl, 10.5, 1); x.quadraticCurveTo(0, 9.5 * bl, -10.5, 1); x.closePath(); x.fillStyle = D.rad(x, 0, -1, 1, 11, [[0, "#e9e27a"], [0.6, "#b9c04a"], [1, "#6f7d28"]]); x.fill(); x.save(); x.clip(); x.fillStyle = "#15110f"; x.beginPath(); x.ellipse(0, 0, 2.7, 7.2 * bl, 0, 0, 6.2832); x.fill(); x.fillStyle = "rgba(255,255,255,.9)"; x.beginPath(); x.arc(-2.6, -3, 1.5 * bl, 0, 6.2832); x.fill(); x.restore(); x.strokeStyle = "#171214"; x.lineWidth = 1.7; x.stroke(); x.restore(); });
      x.fillStyle = "rgba(255,246,236,.34)"; x.beginPath(); x.ellipse(78, 98, 9.5, 7.5, 0.1, 0, 6.2832); x.ellipse(93, 98, 9.5, 7.5, -0.1, 0, 6.2832); x.fill(); x.fillStyle = "#d98a86"; x.beginPath(); x.moveTo(79.5, 88); x.lineTo(91.5, 88); x.quadraticCurveTo(90, 93.6, 85.5, 95); x.quadraticCurveTo(81, 93.6, 79.5, 88); x.fill(); x.strokeStyle = "#171214"; x.lineWidth = 1.3; x.beginPath(); x.moveTo(85.5, 95); x.lineTo(85.5, 99); x.quadraticCurveTo(80, 104, 75, 100.5); x.moveTo(85.5, 99); x.quadraticCurveTo(91, 104, 96, 100.5); x.stroke();
      x.strokeStyle = dk ? "rgba(240,246,255,.8)" : "rgba(255,255,255,.95)"; x.lineWidth = 1; x.beginPath(); [[72, 97, 38, 92], [72, 100, 37, 102], [73, 103, 42, 112], [99, 97, 134, 92], [99, 100, 135, 102], [98, 103, 130, 112]].forEach(function(e){ x.moveTo(e[0], e[1]); x.quadraticCurveTo((e[0] + e[2]) / 2, e[1] - 4, e[2], e[3]); }); x.stroke(); if (!dk){ x.strokeStyle = "rgba(90,80,80,.45)"; x.lineWidth = 0.7; x.stroke(); }
      x.restore(); }
    /* ---- chromosomes et cellules ---- */
    function xactif(x, a, b, h, al, o){ var w = h * 0.24, y0 = b - h / 2, yc = y0 + h * 0.40, k0 = al === "Y" ? "#7d8a9c" : al ? OR : NO, n = D.dk(x), g = n ? "#a9b7cc" : "#c3ccd8"; if (al === "Y"){ h *= 0.46; w *= 0.95; y0 = b - h / 2; yc = y0 + h * 0.3; } x.save(); if (o && o.al != null) x.globalAlpha *= o.al; x.fillStyle = D.lin(x, a - w / 2, 0, a + w / 2, 0, [[0, D.shade(g, 0.05)], [0.35, D.shade(g, 0.55)], [1, D.shade(g, -0.22)]]); D.rr(x, a - w / 2, y0, w, yc - y0 + 1.5, w / 2); x.fill(); D.rr(x, a - w / 2, yc, w, y0 + h - yc, w / 2); x.fill(); D.disc(x, a, yc, w * 0.3, D.shade(g, -0.3)); if (al !== "Y"){ x.fillStyle = k0; x.fillRect(a - w / 2, y0 + h * 0.60, w, h * 0.2); if (n && !al){ x.strokeStyle = "#c3cee0"; x.lineWidth = 1; x.strokeRect(a - w / 2, y0 + h * 0.60, w, h * 0.2); } } x.restore(); }
    function eteint(x, a, b, r, al){ x.save(); x.globalAlpha *= al; x.fillStyle = D.rad(x, a - r * 0.3, b - r * 0.3, 1, r * 1.2, [[0, "#8d98a8"], [1, "#56616f"]]); x.beginPath(); for (var i = 0; i <= 22; i++){ var t = i / 22 * 6.2832, q = r * (1 + 0.09 * Math.sin(t * 5)); x[i ? "lineTo" : "moveTo"](a + Math.cos(t) * q, b + Math.sin(t) * q); } x.fill(); x.restore(); }
    /* état d'une cellule : u = 0 deux X actifs, u = 1 un X éteint ; act = allèle resté actif */
    function cellule(x, a, b, R, A, act, u, T, y, cache){ var dk = D.dk(x), ac = A[act], t0 = ac ? [255, 226, 196] : [196, 194, 202], bs = dk ? [44, 62, 92] : [232, 239, 247], z = t0.map(function(v, j){ return Math.round(D.lerp(bs[j], dk ? v * (ac ? 0.55 : 0.5) : v, u)); }), i; x.save(); if (!dk){ x.shadowColor = "rgba(20,40,70,.2)"; x.shadowBlur = 12; x.shadowOffsetY = 4; } x.fillStyle = D.rad(x, a - R * 0.35, b - R * 0.4, R * 0.1, R * 1.25, [[0, dk ? "rgb(" + z.map(function(v){ return Math.min(255, v + 34); }) + ")" : "#ffffff"], [1, "rgb(" + z + ")"]]); x.beginPath(); x.arc(a, b, R, 0, 6.2832); x.fill(); x.restore(); x.strokeStyle = u > 0.5 ? (ac ? OT : dk ? "#c3cee0" : NO) : D.nt(x, "#8fa0b6"); x.lineWidth = 2.2; x.beginPath(); x.arc(a, b, R, 0, 6.2832); x.stroke();
      /* pigment : grains orange ou noirs qui partent de l'X actif */
      if (u > 0.3) for (i = 0; i < 16; i++){ var v = (T * 0.16 + i * 0.137) % 1, th = i * 2.4 + 0.4, rr = R * (0.30 + 0.58 * v); x.save(); x.globalAlpha *= Math.sin(Math.PI * v) * (u - 0.3) / 0.7; D.disc(x, a + Math.cos(th) * rr, b + Math.sin(th) * rr, R * 0.045 + 0.6, ac ? OR : dk ? "#0d0b10" : NO); x.restore(); }
      if (cache) return; var e = R * (y ? 0.40 : 0.26), pos = y ? [-e, 0, e] : A.length > 1 ? [-e, e] : [0], L = y ? A.concat("Y") : A; L.forEach(function(al, j){ var f = al !== "Y" && A.length > 1 && j !== act, h = R * 0.95; if (!f) xactif(x, a + pos[j], b, h, al); else { if (u < 1) xactif(x, a + pos[j], b, h * (1 - 0.5 * u), al, {al: 1 - u}); if (u > 0) eteint(x, a + pos[j], b + 4, R * 0.17, u); } }); }
    /* ---- démonstration ---- */
    var TI = [[0, 0], [3.5, "On remonte à l'embryon", ["12 cellules, avec chacune un X orange et un X noir", "12 cellules : un X orange, un X noir"]], [7.4, [["Chacune "], ["éteint un X au hasard", OT]], ["l'orange ou le noir, et ce choix est définitif", "l'orange ou le noir, pour toujours"]], [12.4, "Les cellules filles gardent ce choix", ["elles se multiplient et colorent le pelage", "elles colorent le pelage"]], [18.2, [["Chaque cellule n'utilise "], ["qu'un seul X", OT]], ["l'orange ici, le noir là : une mosaïque, pas un mélange", "l'orange ici, le noir là : une mosaïque"]]];
    c.pointer(function(type, q){ var p = V.pt(q), B = G.B; if (!B) return; var x = (p.x - B[0]) / B[2], y = (p.y - B[1]) / B[2], m = x >= 0 && y >= 0 && x < PW && y < PH && masq()[Math.floor(y) * PW + Math.floor(x)]; if (type === "move"){ c.cv.style.cursor = m ? "pointer" : "default"; return; } if (type === "down" && m){ var s = sel; if (demo.on){ stop(); s = -1; } var M = motif(seed, +N.value, mode()), i = M.id[Math.floor(y) * PW + Math.floor(x)]; sel = s === i ? -1 : i; tsel = T0; } else if (type === "down" && !demo.on) sel = -1; });
    function mode(){ var g = gt.value; return g === "f" || g === "kl" ? "x" : g === "o" || g === "mo" ? "o" : "n"; }
    /* ---- dessin ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, dk = D.dk(ctx), h = D.titre(t, TI), g0 = gt.value, n = +N.value, M = motif(seed, n, mode()), g = on ? 1 : +st.value / 100, em = 0, cu = 1, i;
      if (on){ g = t < 3.5 ? 1 : t < 5 ? 1 - D.ease(D.u(t, 3.5, 4.9)) : t < 13.4 ? 0 : D.ease(D.u(t, 13.4, 17.8)); em = D.ease(D.u(t, 4.8, 5.9)) * (1 - D.ease(D.u(t, 12.4, 13.5))); cu = t < 5 ? 1 : D.ease(D.u(t, 8, 9)); } var r = compte(M, Math.max(0.05, g)), al = sel >= 0 && !on ? M.P[sel].c : -1;
      /* titre */
      if (on && h[1] === 0){ D.card(ctx, 10, 10, W - 20, 72); D.T(ctx, "Pourquoi cette chatte", W / 2, 32, {s: mob ? 22 : 24.5, w: 800}); D.seg(ctx, [["est-elle "], ["orange", OT], [" et noire ?"]], W / 2, 61, mob ? 22 : 24.5, "center", 800); } else if (on) D.head(ctx, W, h[1], h[2], null, D.u(t, h[0], h[0] + 0.3));
      else if (sel >= 0) D.head(ctx, W, [["Toutes nées "], ["d'une seule cellule", al ? OT : D.INK]], mode() === "x" ? ["elles ont toutes éteint le même X : ici l'X " + (al ? "noir" : "orange"), "X éteint partout ici : le " + (al ? "noir" : "orange")] : ["même couleur que le reste : un seul allèle", "même couleur partout"]);
      else if (g0 === "f") D.head(ctx, W, [["X^{O}X^{N} : "], [D.fx(r.or * 100, 0) + " % orange", OT]], n <= 14 ? [n + " cellules de départ : de grandes plages", "peu de cellules : grandes plages"] : n < 30 ? n + " cellules de départ : plages moyennes" : [n + " cellules de départ : de petites plages mêlées", n + " cellules : petites plages"]);
      else if (g0 === "kl") D.head(ctx, W, [["X^{O}X^{N}Y : "], ["un mâle écaille", OT]], ["très rare : il a un X en trop, et il est souvent stérile", "très rare : il a un X en trop"]); else if (g0 === "o" || g0 === "n") D.head(ctx, W, [[g0 === "o" ? "X^{O}X^{O} : " : "X^{N}X^{N} : "], [g0 === "o" ? "toute orange" : "toute noire", g0 === "o" ? OT : D.INK]], ["un X est éteint aussi, mais l'autre porte la même couleur", "les deux X ont la même couleur"]); else D.head(ctx, W, [[g0 === "mo" ? "X^{O}Y : " : "X^{N}Y : "], [g0 === "mo" ? "tout orange" : "tout noir", g0 === "mo" ? OT : D.INK]], ["un mâle n'a qu'un X : rien à éteindre, pas de mosaïque", "un seul X : rien à éteindre"]);
      /* ---- la chatte ---- */
      var y1 = mob ? 356 : 386, s = Math.min((W - (mob ? 26 : 44)) / 400, 1.14), X0 = (W - 400 * s) / 2 - (mob ? 1 : 6) * s, Y0 = y1 - 20 - 236 * s; G.B = [X0, Y0, s]; D.card(ctx, 10, 92, W - 20, y1 - 92);
      D.raw(ctx, function(){ ctx.save(); D.rr(ctx, 14, 96, W - 28, y1 - 100, 10); ctx.clip(); ctx.fillStyle = dk ? D.lin(ctx, 0, 96, 0, y1, [[0, "#2c4164"], [1, "#22344f"]]) : D.lin(ctx, 0, 96, 0, y1, [[0, "#f4f8fc"], [0.78, "#e6edf5"], [0.79, "#d9e2ec"], [1, "#e4ebf3"]]); ctx.fillRect(10, 92, W, y1); chat(ctx, X0, Y0, s, M, g, T0, {sel: on ? -1 : sel, al: 1 - 0.82 * em}); ctx.restore();
        /* cellules de départ : sur le corps, puis réunies en embryon */
        var vi = on ? (t < 3.5 ? 0 : D.u(t, 4.3, 4.9) * (1 - D.u(t, 14.6, 15.6))) : (1 - D.u(g, 0.3, 0.6)) * 0.95; if (vi > 0){ var CX = W / 2, CY = mob ? 232 : 244, RC = mob ? 74 : 84, NN = M.P.length; if (em > 0.4){ ctx.save(); ctx.globalAlpha = (em - 0.4) / 0.6; ctx.fillStyle = dk ? "rgba(120,150,200,.16)" : "rgba(120,150,190,.16)"; ctx.beginPath(); ctx.arc(CX, CY, RC * 1.28, 0, 6.2832); ctx.fill(); ctx.strokeStyle = dk ? "#7f95b8" : "#9db0c8"; ctx.lineWidth = 2; ctx.stroke(); ctx.restore(); }
          ctx.save(); ctx.globalAlpha = vi; M.P.forEach(function(p, j){ var a = j * 2.39996, rr = RC * Math.sqrt((j + 0.5) / NN), x = D.lerp(X0 + p.x * s, CX + Math.cos(a) * rr, em) + Math.sin(T0 * 1.2 + j) * 1.5 * em, y = D.lerp(Y0 + p.y * s, CY + Math.sin(a) * rr, em) + Math.cos(T0 * 1.1 + j * 2) * 1.5 * em, R = D.lerp(6.5, mob ? 20 : 22.5, em), u = on ? (t < 12 ? D.ease(D.u(t, 7.9 + j * 0.27, 8.4 + j * 0.27)) : 1) : 1;
            var cl = D.mix(dk ? "#40577e" : "#f5f8fc", p.c ? "#f2a75c" : dk ? "#2d2a31" : "#4b474f", u); D.disc(ctx, x, y + 1.5, R + 1, "rgba(20,35,60,.22)"); ctx.fillStyle = D.rad(ctx, x - R * 0.3, y - R * 0.35, 1, R * 1.3, [[0, D.shade(cl, 0.35)], [1, cl]]); ctx.beginPath(); ctx.arc(x, y, R, 0, 6.2832); ctx.fill(); ctx.strokeStyle = u > 0.5 ? (p.c ? "#a85200" : dk ? "#b9c6da" : "#1b181d") : "#8fa0b6"; ctx.lineWidth = 1.6; ctx.stroke();
            if (R > 12) [1, 0].forEach(function(al2, q){ var xx = x + (q ? 1 : -1) * R * 0.32, ok = al2 === p.c, hh = R * 0.95; if (ok || u < 1){ ctx.save(); ctx.globalAlpha *= ok ? 1 : 1 - u; ctx.fillStyle = al2 ? "#e07a14" : dk ? "#0c0a0e" : "#1d1a20"; D.rr(ctx, xx - R * 0.13, y - hh / 2, R * 0.26, hh, R * 0.13); ctx.fill(); ctx.strokeStyle = "rgba(255,255,255,.7)"; ctx.lineWidth = 1; ctx.stroke(); ctx.restore(); } if (!ok && u > 0){ ctx.save(); ctx.globalAlpha *= u; D.disc(ctx, xx, y + 1, R * 0.15, "#8a95a5"); ctx.restore(); } }); }); ctx.restore(); } });
      if (on && em > 0.6) D.T(ctx, "embryon", W / 2, mob ? 111 : 112, {s: 15, w: 800, c: D.MUT}); if (!on && !SFA.studio) D.T(ctx, sel >= 0 ? "touche à nouveau pour tout revoir" : "touche une plage du pelage", W / 2, 112, {s: 13, w: 700, c: D.BLUE}); if (!on && g < 0.995) D.T(ctx, "stade : " + D.fx(g * 100, 0) + " %", W - 24, mob ? 134 : 112, {s: 13.5, w: 800, c: D.MUT, a: "right"});
      /* ---- zoom : une cellule de chaque couleur ---- */
      var yz = y1 + 10; D.card(ctx, 10, yz, W - 20, H - yz - 10); var A = g0 === "f" || g0 === "kl" ? [1, 0] : g0 === "o" ? [1, 1] : g0 === "n" ? [0, 0] : g0 === "mo" ? [1] : [0], Yc = g0[0] === "m" || g0 === "kl", x1 = W * 0.27, x2 = W * 0.73, R = mob ? 68 : 62, yc = yz + (mob ? 112 : 100), cache = on && t < 4.9; D.T(ctx, "zoom sur deux cellules", W / 2, yz + 19, {s: 14, w: 800, c: D.MUT});
      [x1, x2].forEach(function(x, j){ var act = A.length > 1 ? j : 0, u = A.length > 1 ? cu : 1, ac = A[act], ds = on && t < 3.5 ? 0.9 : 1; D.raw(ctx, function(){ cellule(ctx, x, yc, R, A, act, u, T0 + j * 1.7, Yc, cache); if (cache) D.T(ctx, "?", x, yc, {s: 46, w: 800, c: ac ? OT : dk ? "#ffffff" : NO}); if (sel >= 0 && !on && A[act] !== al && mode() === "x"){ ctx.save(); ctx.globalAlpha = 0.62; D.disc(ctx, x, yc, R + 2, dk ? "#16243a" : "#ffffff"); ctx.restore(); } });
        if (u < 0.5) D.seg(ctx, [["X orange", OT], [" + ", D.MUT], ["X noir"]], x, yc + R + 22, mob ? 13.5 : 15, "center"); else { D.T(ctx, ac ? "orange" : "noire", x, yc + R + 18, {s: 16, w: 800, c: ac ? OT : D.INK}); D.T(ctx, cache ? "pourquoi ?" : A.length < 2 ? "un seul X" : "X " + (A[0] === A[1] ? "n° " + (2 - j) : ac ? "noir" : "orange") + " éteint", x, yc + R + 37, {s: 13.5, w: 700, c: D.MUT}); } });
      V.end(); var rs = !on || g > 0.9; ro.set(0, rs ? D.fx(r.or * 100, 0) + " %" : "?"); ro.set(1, rs ? r.n : "?");
      if (on) nt("Xᴼ porte l'allèle orange, Xᴺ l'allèle noir. Dans chaque cellule, l'X éteint se condense (boule grise) et ne sert plus."); else nt(mode() === "x" ? "Mosaïque : chaque plage descend d'une ou de plusieurs cellules de départ voisines qui ont éteint le même X. En moyenne, la moitié des cellules sont orange." : "Un seul type d'allèle (ou un seul X) : pelage uniforme, aucune mosaïque, même si un X est éteint chez les femelles homozygotes.", mode() === "x" ? "ok" : ""); }
    k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; } render(); }).play();
  }
});
})();
/* </v8 b6-c03-ecaille> */
})();
