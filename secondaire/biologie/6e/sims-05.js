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
/* Chapitre 5 · Génie génétique et biotechnologies */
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

/* <v8 b6-c05-pcr> */
(function(){
var D = SFA.LX8;
/* refonte vague 8 (31/12/2026) : l'élève règle lui-même la température du tube ; 95 °C sépare les brins, 55 °C fixe les amorces, 72 °C copie ; la loupe montre chaque doublement jusqu'à 512 copies */
var CA = "#2f6fb5", CB = "#c8553d", CP = "#17936a", OR = "#c9992f", PL = 1e12, RF = [1, 2, 4, 4, 8, 8, 16, 16, 32, 32], ARB = {}, TF = 26.4;
var es = function(t, a, b){ return D.ease(D.u(t, a, b)); };
function keys(t, K){ if (t <= K[0][0]) return K[0][1]; for (var i = 1; i < K.length; i++) if (t < K[i][0]) return D.lerp(K[i - 1][1], K[i][1], D.ease((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0]))); return K[K.length - 1][1]; }
/* descendance d'une copie, cycle après cycle (0 à 9) : à l'efficacité E, (1 + E)^k molécules, arrondi à l'unité ; ok = celles qui sont copiées à ce cycle */
function arbre(E){ var q = Math.round(E * 100); if (ARB[q]) return ARB[q]; var A = [[0]], K = [], k; function h(a){ var v = Math.sin(a * 12.9898 + k * 78.233 + 1.7) * 43758.5453; return v - Math.floor(v); }
  for (k = 0; k < 9; k++){ var L = A[k], z = Math.min(L.length, Math.round(Math.pow(1 + E, k + 1)) - L.length), ok = {}, M = []; L.slice().sort(function(a, b){ return h(a) - h(b); }).slice(0, z).forEach(function(i){ ok[i] = 1; }); L.forEach(function(i){ M.push(2 * i); if (ok[i]) M.push(2 * i + 1); }); K.push(ok); A.push(M); } return (ARB[q] = {A: A, ok: K}); }
/* trois chiffres significatifs */
function s3(v){ var e = Math.floor(Math.log10(v) + 1e-12), d = Math.max(0, 2 - e); return D.fx(+v.toPrecision(3), d); }
function mots(N){ var a = N < 999999.5 ? D.fx(N, 0) : N < 999.5e6 ? s3(N / 1e6) + (N < 1.995e6 ? " million" : " millions") : s3(N / 1e9) + (N < 1.995e9 ? " milliard" : " milliards"); return a; }
function sci(N){ if (N < 999999.5) return D.fx(N, 0); var p = (+N.toPrecision(3)).toExponential(2).split("e"); return (p[0] === "1.00" ? "" : p[0].replace(".", ",") + "·") + "10^{" + p[1].replace("+", "") + "}"; }
function htm(s){ return s.replace(/\^\{([^}]*)\}/g, "<sup>$1</sup>"); }
SFA.sim({
  id: "b6-c05-pcr", ch: "c05", tag: "Classique",
  titre: "PCR : l'amplification exponentielle de l'ADN",
  resume: "Règle la température du tube : 95, 55, puis 72 °C, et une molécule d'ADN en fait deux. En 30 cycles, plus d'un milliard.",
  but: "Fais glisser la température du tube : à 95 °C les deux brins se séparent, vers 55 °C les amorces se fixent, à 72 °C l'ADN polymérase copie. Un cycle, et le nombre de copies double. Glisse ensuite le point du graphe pour enchaîner les cycles, puis change l'efficacité.",
  aRetenir: "Un cycle = dénaturation (95 °C : les deux brins se séparent), hybridation des amorces (≈ 55 °C), élongation par l'ADN polymérase thermostable (≈ 72 °C). Si l'efficacité est de 100 %, N = N₀ × 2ⁿ ; si elle est de E, N = N₀ × (1 + E)ⁿ. Une petite baisse d'efficacité s'accumule : à 90 %, 30 cycles multiplient par 230 millions environ, et non par 1 milliard.",
  piege: "La croissance exponentielle ne dure pas : vers 10¹² copies, les réactifs s'épuisent et la courbe plafonne (ordre de grandeur). Et une PCR n'amplifie que la région encadrée par les amorces, pas tout le génome.",
  build: function(k, S){
    var c = k.canvas(620, {studio: true}), V = D.view(c, 620), tick = D.clock(), G = {}, st = {T: 0, n: 0, rg: 0, sep: 0, am: 0, el: 0, sp: -1, Tp: 72, Tv: 72, fast: 0, auto: 0, drag: 0, wake: 7, vu: 0, touche: 0};
    var cy = k.slider("Nombre de cycles", 0, 40, 1, 30, "", function(v){ stop(); poser(v); });
    var ef = k.slider("Efficacité par cycle", 70, 100, 1, 100, "%", stop);
    var n0 = k.select("Copies de départ", [["1", "1"], ["10", "10"], ["100", "100"], ["1000", "1 000"], ["10000", "10 000"]], "1", stop);
    var sc = k.seg("Échelle du graphe", [["l", "Logarithmique"], ["n", "Linéaire"]], "l", stop);
    k.button("Faire un cycle", function(){ stop(); if (st.n >= 40) poser(0); st.auto = 1; }, true);
    k.button("Repartir de zéro", function(){ stop(); poser(0); });
    var demo = D.demo(k, start), ro = k.readouts(["Copies après n cycles", "Amplification", "Cycles pour 10⁹ copies"]), nt = D.note(k);
    function N(n){ return Math.min(PL, +n0.value * Math.pow(1 + ef.value / 100, n)); }
    function poser(n){ st.n = n; cy.set(n); st.rg = st.sep = st.am = st.el = 0; st.sp = -1; st.fast = 0; st.auto = 0; st.Tv = st.Tp = 72; }
    /* un geste en pleine démo : l'étape en cours continue à la main ; pendant l'enchaînement, on garde le nombre de cycles atteint */
    function stop(){ if (demo.on){ demo.stop(); st.sp = -1; if (st.fast) poser(st.n); st.fast = 0; st.Tv = palier(st.Tp); st.vu = 1; } st.auto = 0; st.wake = 7; }
    function start(){ n0.set("1"); drive(0); }
    function palier(T){ return T < 63.5 ? 55 : T < 83.5 ? 72 : 95; }
    /* ---- démo : tout l'état se déduit du temps t ---- */
    var C2 = 8, C3 = 9.25, F0 = 10.5, F1 = 12.3, T30 = 13.4, TL = 16.8, TE = 20.4, TR = 22.2;
    function drive(t){ var u, q; st.rg = st.sep = st.am = st.el = 0; st.sp = -1; st.fast = 0; st.auto = 0;
      if (t < C2){ st.Tp = keys(t, [[0.2, 72], [1.3, 95], [2.7, 95], [3.2, 55], [4.4, 55], [4.8, 72]]); st.n = t < 6.5 ? 0 : 1; if (t < 6.5){ st.rg = 1; st.sep = es(t, 1.25, 2.4); st.am = es(t, 3.15, 4); st.el = D.u(t, 4.9, 6.5); } }
      else if (t < F0){ st.n = t < C3 ? 1 : 2; u = (t - (t < C3 ? C2 : C3)) / 1.25; st.Tp = keys(u, [[0, 72], [0.14, 95], [0.34, 95], [0.44, 55], [0.58, 55], [0.66, 72]]); st.rg = es(u, 0, 0.12); st.sep = es(u, 0.12, 0.32); st.am = es(u, 0.42, 0.56); st.el = D.u(u, 0.66, 0.97); }
      else if (t < F1){ q = (t - F0) / 0.3; st.b0 = 3 + Math.min(5, Math.floor(q)); st.sp = es(q - Math.floor(q), 0, 0.85); st.n = st.b0 + (st.sp > 0.5 ? 1 : 0); st.fast = 1;   /* le compteur change quand les copies se séparent */ }
      else { st.n = 9 + Math.floor(21 * D.u(t, F1, T30 - 0.05) + 1e-9); st.fast = t < T30 ? 1 : 0; st.Tp = 72; }
      st.Tv = palier(st.Tp); cy.set(st.n); ef.set(Math.round(100 - 10 * D.u(t, TE + 0.5, TR - 0.3))); var z = t > TL && t < TE ? "n" : "l"; if (sc.value !== z) sc.set(z); }
    function titre(t){ return D.titre(t, [[0, "Comment multiplier l'ADN ?", ["la PCR : un tube, trois températures", "un tube, trois températures"]],
        [1.5, [["95 °C", D.RED], [" : les brins se séparent"]], ["dénaturation de la molécule d'ADN"]],
        [3, [["55 °C", D.BLUE], [" : les amorces se fixent"]], ["hybridation : une amorce sur chaque brin"]],
        [4.6, [["72 °C", D.OTX], [" : la polymérase copie"]], ["élongation : elle complète chaque brin"]],
        [6.5, [["1 cycle : 2 copies", D.GREEN]], ["deux molécules identiques à celle de départ", "deux molécules identiques"]],
        [8.3, "Chaque cycle double tout", ["2, puis 4, 8, 16, 32… copies"]],
        [T30, [["30 cycles : ≈ 1,07 milliard", D.GREEN]], ["2^{30} = 1 073 741 824 copies, avec une seule au départ", "2^{30} copies, avec une seule au départ"]],
        [TL, "La moitié au dernier cycle", ["en échelle linéaire, tout se joue à la fin"]],
        [TE, "Et à 90 % d'efficacité ?", ["1 molécule sur 10 n'est pas copiée à chaque cycle", "1 sur 10 n'est pas copiée à chaque cycle"]],
        [TR, [["30 cycles : ≈ 230 millions", D.RED]], ["1,9^{30} au lieu de 2^{30} : 4,7 fois moins de copies", "1,9^{30} au lieu de 2^{30} : 4,7 fois moins"]]]); }
    /* ---- à la main : la température commande ce qui se passe ---- */
    function avance(dt){ if (!st.drag) st.Tp += D.clamp(st.Tv - st.Tp, -60 * dt, 60 * dt); var T = st.Tp, v = st.auto ? 1.25 : 1;
      if (st.auto){ st.Tv = st.sep < 1 ? 95 : st.am < 1 ? 55 : 72; }
      if (st.n >= 40) return;
      if (T >= 90){ if (st.el > 0) st.el = Math.max(0, st.el - 4 * dt); else if (st.am > 0) st.am = Math.max(0, st.am - 3 * dt); if (st.rg < 1) st.rg = Math.min(1, st.rg + dt / 0.35); else st.sep = Math.min(1, st.sep + v * dt / 1.1); }
      else if (T >= 50 && T <= 60){ if (st.sep > 0.6){ st.sep = Math.min(1, st.sep + 2 * dt); st.am = Math.min(1, st.am + v * dt / 0.9); } else if (st.sep > 0) st.sep = Math.max(0, st.sep - 2 * dt); }
      else if (T >= 67 && T <= 77 && st.am >= 1){ st.el = Math.min(1, st.el + v * dt / 1.5); if (st.el >= 1){ st.n++; cy.set(st.n); st.rg = st.sep = st.am = st.el = 0; st.auto = 0; st.vu = 1; } }
      if (st.auto || st.sep > 0 && st.sep < 1 || st.am > 0 && st.am < 1 || st.el > 0 || Math.abs(st.Tv - T) > 0.1) st.wake = Math.max(st.wake, 1); }
    function libre(){ var T = st.Tp, tt = Math.round(T) + " °C", n = st.n, E = ef.value / 100, idl = +n0.value * Math.pow(1 + E, n), app = E < 1 && n > 0 && n0.value * 1 < 1e9 || idl >= 999999.5, b = "1".replace("1", D.nz(1 + E, 2)), fo = D.fx(+n0.value, 0) + " × " + b + "^{" + n + "}";
      if (st.n >= 40 && T > 77) return ["40 cycles : fin du programme", ["glisse le point du graphe pour revenir en arrière", "reviens en arrière sur le graphe"]];
      if (T >= 90) return st.sep < 1 ? [[[tt, D.RED], [" : les brins se séparent"]], ["dénaturation"]] : ["Les brins sont séparés", ["descends vers 55 °C pour fixer les amorces", "descends à 55 °C : les amorces"]];
      if (T >= 50 && T <= 60) return st.sep <= 0.6 ? [[[tt, D.BLUE], [" : rien ne se fixe"]], ["les 2 brins sont collés : chauffe d'abord à 95 °C", "brins collés : chauffe d'abord à 95 °C"]] : st.am < 1 ? [[[tt, D.BLUE], [" : les amorces se fixent"]], ["hybridation : une amorce sur chaque brin"]] : ["Les amorces sont en place", ["remonte à 72 °C pour copier"]];
      if (T >= 67 && T <= 77 && st.sep > 0) return st.am < 1 ? [[[tt, D.OTX], [" : pas de copie"]], ["il manque les amorces : redescends vers 55 °C", "sans amorce : redescends à 55 °C"]] : [[[tt, D.OTX], [" : la polymérase copie"]], ["élongation : elle complète chaque brin"]];
      if (T < 67 || T > 77) return [tt, ["vise un palier : 55, 72 ou 95 °C"]];
      if (idl >= PL) return [[[n + " cycles : plateau", D.OTX]], ["réactifs épuisés : environ 1 000 milliards au plus", "réactifs épuisés, ≈ 10^{12} copies"]];
      return [[[n + (n > 1 ? " cycles : " : " cycle : ") + (app ? "≈ " : "") + mots(idl) + (idl < 999999.5 ? idl < 1.5 ? " copie" : " copies" : ""), D.GREEN]], n ? ["N = " + fo + (n0.value === "1" ? " : chaque cycle multiplie par " + b : ""), "N = " + fo] : ["chauffe le tube à 95 °C pour commencer", "chauffe à 95 °C pour commencer"]]; }
    /* ---- gestes ---- */
    c.pointer(function(ty, z){ var p = V.pt(z), r = D.inBox(G.rail, p, 4), g = D.inBox(G.plot, p, 6); if (ty === "move"){ c.cv.style.cursor = r || g ? "ew-resize" : "default"; return; }
      if (ty === "down"){ if (!r && !g) return; stop(); if (g && G.lin && st.sep > 0) poser(st.n); st.drag = r ? 1 : 2; st.x0 = p.x; st.touche = 1; }
      if (st.drag === 1){ if (ty === "down" && Math.abs(p.x - G.rx(st.Tp)) > 16){ st.drag = 0; st.Tv = palier(G.ri(p.x)); k.redraw(); return; } if (ty === "up") st.Tv = palier(st.Tp); else st.Tp = D.clamp(G.ri(p.x), 47, 99); }
      if (st.drag === 2 && ty !== "up"){ var v = Math.round(D.clamp(G.ax.ix(p.x), 0, 40)); if (v !== st.n || st.sep > 0) poser(v); }
      if (ty === "up") st.drag = 0; st.wake = 7; k.redraw(); });
    /* ---- brins ---- */
    function brin(ctx, x0, x1, y, col, sens, ph, amp, th, al){ if (al <= 0.01 || x1 - x0 < 1) return; var P = [], x, f = function(q){ return y + Math.sin(q * 0.045 + ph) * amp; }, pas = Math.max(4.2, th * 1.25); ctx.save(); ctx.globalAlpha *= al; ctx.strokeStyle = D.shade(col, 0.42); ctx.lineWidth = Math.max(1.1, th * 0.38); ctx.beginPath(); for (x = x0 + 2.5; x < x1; x += pas){ ctx.moveTo(x, f(x)); ctx.lineTo(x, f(x) + sens * th * 1.45); } ctx.stroke();
      for (x = x0; x < x1; x += 4) P.push([x, f(x)]); P.push([x1, f(x1)]); [[D.shade(col, -0.34), 1, 0], [col, 0.76, -0.05], [D.shade(col, 0.4), 0.26, -0.18]].forEach(function(q){ ctx.strokeStyle = q[0]; ctx.lineWidth = th * q[1]; ctx.lineJoin = "round"; ctx.beginPath(); P.forEach(function(z, i){ if (i) ctx.lineTo(z[0], z[1] + th * q[2]); else ctx.moveTo(z[0], z[1] + th * q[2]); }); ctx.stroke(); }); ctx.restore(); }
    function pol(ctx, x, y, r){ ctx.save(); ctx.shadowColor = "rgba(15,27,45,.25)"; ctx.shadowBlur = r * 0.3; ctx.shadowOffsetY = r * 0.12; ctx.fillStyle = "#8f6a17"; ctx.beginPath(); ctx.ellipse(x, y, r * 1.18, r * 0.98, 0, 0, 6.2832); ctx.fill(); ctx.restore();
      [[-0.42, -0.12, 0.7], [0.42, -0.16, 0.68], [0.02, 0.26, 0.68], [0, -0.3, 0.62]].forEach(function(q){ var X = x + q[0] * r, Y = y + q[1] * r, R = q[2] * r; ctx.fillStyle = D.rad(ctx, X - R * 0.3, Y - R * 0.35, R * 0.05, R * 1.25, [[0, "#f6e3b0"], [0.45, "#dcb75c"], [1, "#a97d22"]]); ctx.beginPath(); ctx.arc(X, Y, R, 0, 6.2832); ctx.fill(); }); }
    /* case de la molécule j parmi 2^lv, rangées R par colonne */
    function place(j, lv, R, B){ var C = (1 << lv) / R, w = B[2] / C, h = B[3] / R; return [B[0] + (Math.floor(j / R) + 0.5) * w, B[1] + (j % R + 0.5) * h, w, h]; }
    function dims(h){ return [Math.min(9.5, Math.max(1.4, h * 0.17)), Math.min(5.4, Math.max(1.5, h * 0.12))]; }
    /* loupe : lv = niveau dessiné (2^lv cases) ; en cours de cycle, chaque molécule s'ouvre dans sa case puis chaque brin est complété */
    function loupe(ctx, B, lv, E){ var ab = arbre(E), cyc = st.rg > 0 || st.sep > 0 || st.sp >= 0, T = st.T, seg = [[], []], lab = {}, l = lv, R0, R1, big;
      if (cyc) l = Math.min(lv, 8); R0 = RF[l]; R1 = cyc ? RF[l + 1] / 2 : R0; big = B[3] / R1 / (cyc ? 2 : 1) >= 25; if (cyc && lv > 8) { ctx.save(); ctx.globalAlpha *= 0.35 + 0.65 * Math.max(st.rg, st.sp); }
      ab.A[l].forEach(function(j){ var jit = 0.13 * Math.sin(j * 12.9 + T * (0.7 + (j % 5) * 0.13)), jx = 0.045 * Math.sin(j * 7.7 + T * 0.6), a = place(j, l, R0, B), b = R1 === R0 ? a : place(j, l, R1, B), g = st.sp >= 0 ? D.ease(st.sp * 2.4) : D.ease(st.rg), x = D.lerp(a[0], b[0], g), y = D.lerp(a[1], b[1], g), w = D.lerp(a[2], b[2], g), h = D.lerp(a[3], b[3], g), L = Math.min(w * 0.86, w - 3) * (h > 40 || st.sp >= 0 && h > 20 ? 1 : 0.94), xa = x - L / 2, xb = x + L / 2, ph = j * 1.7 + T * 0.7, ok = ab.ok[l] ? ab.ok[l][j] : 1, s = st.sep, d0 = dims(h), d1 = dims(h / 2), i, gp, th, am = Math.min(3.6, h * 0.03);
        function paire(yy, gg, tt, a1){ if (big){ brin(ctx, xa, xb, yy - gg, CA, 1, ph, a1, tt, 1); brin(ctx, xa, xb, yy + gg, CB, -1, ph, a1, tt, 1); } else { seg[0].push([xa, xb, yy - gg, tt, jit, x, jx * w]); seg[1].push([xa, xb, yy + gg, tt, jit, x, jx * w]); } }
        if (!cyc){ paire(y, d0[0], d0[1], am); lab = {x: x, y: y, gp: d0[0], xa: xa, xb: xb}; return; }
        if (st.sp >= 0){ var z = D.ease((st.sp - 0.3) / 0.7); gp = D.lerp(d0[0], d1[0], z); th = D.lerp(d0[1], d1[1], z); paire(y - h / 4 * z, gp, th, am); if (ok) paire(y + h / 4 * z, gp, th, am); return; }
        gp = D.lerp(d0[0], d1[0], s); th = D.lerp(d0[1], d1[1], s); var sx = ok ? s : s * (1 - D.ease(st.el * 1.4)), dy = h / 4 * sx, mv = ok ? 0 : h / 4 * D.ease(st.el * 1.4), ya = y - dy - gp - mv, yb = y + dy + gp - mv, am1 = am * (1 + 0.9 * sx * (1 - st.el)), pB = ph + sx * 1.2 * (1 - st.el);
        if (big){ brin(ctx, xa, xb, ya, CA, 1, ph, am1, th, 1); brin(ctx, xa, xb, yb, CB, -1, pB, am1, th, 1); } else { seg[0].push([xa, xb, ya, th, jit, x, jx * w]); seg[1].push([xa, xb, yb, th, jit, x, jx * w]); }
        lab = {x: x, ya: ya, yb: yb, gp: gp, xa: xa, xb: xb, lp: L * 0.17, h: h}; if (!ok || st.am <= 0) return;
        var lp = L * 0.17, fy = (1 - st.am) * h * 0.14, yA = ya + 2 * gp + fy, yB = yb - 2 * gp - fy, e1 = D.lerp(lp, L, st.el), al = D.u(st.am, 0, 0.35);
        if (big){ if (st.el > 0){ brin(ctx, xb - e1, xb - lp, yA, CB, -1, ph, am1, th, 1); brin(ctx, xa + lp, xa + e1, yB, CA, 1, pB, am1, th, 1); } brin(ctx, xb - lp, xb, yA, CP, -1, ph, am1, th, al); brin(ctx, xa, xa + lp, yB, CP, 1, pB, am1, th, al);
          if (st.el > 0 && st.el < 1){ var r = Math.min(15, h * 0.13); pol(ctx, xb - e1, yA - gp * 0.7 + Math.sin((xb - e1) * 0.045 + ph) * am1, r); pol(ctx, xa + e1, yB + gp * 0.7 + Math.sin((xa + e1) * 0.045 + pB) * am1, r); } }
        else { if (st.el > 0){ seg[1].push([xb - e1, xb - lp, yA, th, jit, x, jx * w]); seg[0].push([xa + lp, xa + e1, yB, th, jit, x, jx * w]); } seg[2] = seg[2] || []; seg[2].push([xb - lp, xb, yA, th, jit, x, jx * w], [xa, xa + lp, yB, th, jit, x, jx * w]); } });
      [CA, CB, CP].forEach(function(col, i){ if (!seg[i] || !seg[i].length) return; ctx.strokeStyle = col; ctx.lineWidth = seg[i][0][3] * 1.05; ctx.beginPath(); seg[i].forEach(function(q){ ctx.moveTo(q[0] + q[6], q[2] + (q[0] - q[5]) * q[4]); ctx.lineTo(q[1] + q[6], q[2] + (q[1] - q[5]) * q[4]); }); ctx.stroke(); });
      if (cyc && lv > 8) ctx.restore(); lab.l = l; lab.cyc = cyc; lab.nb = cyc ? ab.A[l].length : ab.A[lv].length; return lab; }
    /* ---- thermocycleur : boîtier, bloc chauffant, tube ---- */
    function appareil(ctx, x, y, w, h, T, dk){ var ch = D.clamp((T - 55) / 40, 0, 1), cb = D.mix(D.mix("#5f8fc4", "#e0a13c", D.u(ch, 0, 0.42)), "#d2482f", D.u(ch, 0.42, 1)), m = x + w / 2, bw = w - 20, bx = x + 10, by = y + 46, bh = 84, tw = Math.min(17, w * 0.2), ty = y + 14, tb = by + bh - 10;
      ctx.save(); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.2)"; ctx.shadowBlur = 10; ctx.shadowOffsetY = 4; } D.rr(ctx, x, y + 34, w, h - 34, 12); ctx.fillStyle = D.lin(ctx, x, 0, x + w, 0, dk ? [[0, "#33435e"], [0.5, "#3d4f6d"], [1, "#2b3a54"]] : [[0, "#eef2f7"], [0.5, "#ffffff"], [1, "#dde4ed"]]); ctx.fill(); ctx.restore(); D.rr(ctx, x + 0.5, y + 34.5, w - 1, h - 35, 12); ctx.strokeStyle = dk ? "#566a8c" : "#b7c3d3"; ctx.lineWidth = 1.2; ctx.stroke();
      D.rr(ctx, bx, by, bw, bh, 6); ctx.fillStyle = D.lin(ctx, bx, 0, bx + bw, 0, [[0, D.shade(cb, -0.22)], [0.35, D.shade(cb, 0.28)], [0.65, D.shade(cb, 0.12)], [1, D.shade(cb, -0.28)]]); ctx.fill();
      function forme(e){ ctx.beginPath(); ctx.moveTo(m - tw - e, ty + 8); ctx.lineTo(m - tw - e, by + bh * 0.42); ctx.lineTo(m - tw * 0.36 - e * 0.7, tb - 4); ctx.quadraticCurveTo(m, tb + 5 + e, m + tw * 0.36 + e * 0.7, tb - 4); ctx.lineTo(m + tw + e, by + bh * 0.42); ctx.lineTo(m + tw + e, ty + 8); ctx.closePath(); }
      forme(3); ctx.fillStyle = "rgba(20,30,48,.34)"; ctx.fill(); forme(0); ctx.fillStyle = "#f3f7fb"; ctx.fill(); ctx.save(); forme(0); ctx.clip(); ctx.fillStyle = D.lin(ctx, 0, by + 22, 0, tb, [[0, "#b8d8f3"], [1, "#6fa8db"]]); ctx.fillRect(m - tw - 2, by + 22, 2 * tw + 4, bh); ctx.fillStyle = "rgba(255,255,255,.7)"; ctx.fillRect(m - tw * 0.72, ty + 8, tw * 0.26, bh + 20); ctx.restore(); forme(0); ctx.strokeStyle = "#7f8da0"; ctx.lineWidth = 1.3; ctx.stroke(); D.rr(ctx, m - tw - 5, ty, 2 * tw + 10, 9, 3); ctx.fillStyle = "#dfe6ee"; ctx.fill(); ctx.stroke(); D.disc(ctx, m, tb - 20, 4.6, "#e08a1e"); G.goutte = [m, tb - 20]; }
    /* ---- dessin ---- */
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = on ? demo.t : -1, E = ef.value / 100, n = st.n, Nn = N(n), idl = +n0.value * Math.pow(1 + E, n), h = on ? titre(t).slice(1) : st.hp && !st.drag && Math.abs(st.Tv - st.Tp) > 4 ? st.hp : (st.hp = libre()), ha = D.halo(ctx), i, fast = st.fast;
      D.head(ctx, W, h[0], h[1], null);
      /* ---- appareil et loupe ---- */
      var Y1 = 90, H1 = 316, dx = 20, dw = mob ? 78 : 106, dy = Y1 + 8, dh = 236, lx = dx + dw + (mob ? 12 : 20), lw = W - 20 - lx, ly = Y1 + 10, lh = dh - 2; D.card(ctx, 10, Y1, W - 20, H1);
      D.raw(ctx, function(){ appareil(ctx, dx, dy, dw, dh, fast ? 76 : st.Tp, dk); D.rr(ctx, lx, ly, lw, lh, 14); ctx.fillStyle = dk ? "#122338" : "#f3f8fd"; ctx.fill(); ctx.strokeStyle = dk ? "rgba(150,180,230,.42)" : "#b3c1d3"; ctx.lineWidth = 1.5; ctx.stroke(); ctx.beginPath(); ctx.moveTo(G.goutte[0] + 4, G.goutte[1] - 2); ctx.lineTo(lx, ly + 18); ctx.moveTo(G.goutte[0] + 4, G.goutte[1] + 2); ctx.lineTo(lx, ly + 128); ctx.strokeStyle = dk ? "rgba(150,180,230,.5)" : "rgba(90,110,140,.55)"; ctx.lineWidth = 1.2; ctx.stroke(); });
      var lv = st.sp >= 0 ? st.b0 : Math.min(9, n), L; D.raw(ctx, function(){ ctx.save(); D.rr(ctx, lx, ly, lw, lh, 14); ctx.clip(); L = loupe(ctx, [lx + 7, ly + 8, lw - 14, lh - 42], lv, E); ctx.restore(); });
      var ym = ly + 8 + (lh - 42) / 2, xm = lx + lw / 2, s1 = mob ? 13.5 : 14.5, o = function(col){ return {s: s1, w: 800, c: col, halo: dk ? "#122338" : "#f3f8fd", hw: 5}; };
      if (L.l === 0){ if (!L.cyc || st.sep < 0.04 && st.am <= 0) D.T(ctx, "1 molécule d'ADN, 2 brins", xm, ym - 34, o(D.INK)); else if (st.am > 0.8 && st.el <= 0){ D.T(ctx, "amorce", L.xb - L.lp / 2 - 8, L.ya + 2 * L.gp + 25, o("#0f7a5c")); D.T(ctx, "amorce", L.xa + L.lp / 2 + 8, L.yb - 2 * L.gp - 25, o("#0f7a5c")); } else if (st.el > 0.04 && st.el < 0.97) D.T(ctx, "ADN polymérase", xm, ym, o("#8f6a17")); else if (st.am <= 0 && st.sep > 0.85) D.T(ctx, "brins séparés", xm, ym, o(D.INK)); }
      /* ce qui est dessiné, par rapport à ce qu'il y a dans le tube */
      var nd = L.nb, yL = ly + lh - 17, txt; if (st.sp >= 0) nd = arbre(E).A[L.l + (st.sp > 0.5 ? 1 : 0)].length; txt = n > 9 ? [nd + " copies dessinées sur " + mots(Nn), nd + " sur " + mots(Nn)] : n0.value !== "1" ? [nd + (nd > 1 ? " copies issues d'une seule" : " des " + D.fx(+n0.value, 0) + " copies de départ"), nd + (nd > 1 ? " copies issues d'1 seule" : " copie de départ")] : E < 1 && !L.cyc && nd > 1 ? ["≈ " + mots(Nn) + " copies"] : [nd + (nd > 1 ? " copies" : " copie")];
      D.tag(ctx, D.pick(ctx, txt, mob ? 13 : 14.5, 800, lw - 30), xm, yL, {s: mob ? 13 : 14.5, c: n > 9 ? D.BLUE : D.GREEN});
      /* afficheur et compteur */
      var zy = dy + 140, tl = fast ? "95·55·72" : Math.round(st.Tp) + " °C", cT = fast ? "#ffd27a" : st.Tp > 85 ? "#ff9d7a" : st.Tp > 64 ? "#ffd27a" : "#9fd0ff"; D.raw(ctx, function(){ D.rr(ctx, dx + 8, zy, dw - 16, 30, 6); ctx.fillStyle = "#16232f"; ctx.fill(); D.T(ctx, tl, dx + dw / 2, zy + 15.5, {s: fast ? 12.2 : mob ? 16 : 19, w: 800, c: cT}); });
      D.fit(ctx, [n > 1 ? "cycles finis" : "cycle fini"], dx + dw / 2, zy + 46, dw - 8, {s: 13.5, w: 700, c: D.MUT}); D.T(ctx, n, dx + dw / 2, zy + 71, {s: 28, w: 800, c: D.INK});
      /* ---- réglage de la température ---- */
      var rx0 = 34, rx1 = W - 34, yR = Y1 + 262, X = function(T){ return rx0 + (T - 45) / 55 * (rx1 - rx0); }, T = st.Tp, PA = [[55, "hybridation", "#2f6fb5", D.BLUE], [72, "élongation", "#dd9a2c", D.OTX], [95, "dénaturation", "#cf4630", D.RED]]; G.rx = X; G.ri = function(x){ return 45 + (x - rx0) / (rx1 - rx0) * 55; }; G.rail = [14, yR - 14, W - 14, yR + 42];
      D.raw(ctx, function(){ D.rr(ctx, rx0 - 6, yR - 5, rx1 - rx0 + 12, 10, 5); ctx.fillStyle = dk ? "#2b3b58" : "#dfe5ed"; ctx.fill(); PA.forEach(function(q){ D.rr(ctx, X(q[0] - 3.5), yR - 5, X(q[0] + 3.5) - X(q[0] - 3.5), 10, 5); ctx.fillStyle = q[2]; ctx.fill(); }); });
      PA.forEach(function(q){ var act = fast || Math.abs(T - q[0]) < 6; D.T(ctx, q[0] + " °C", X(q[0]), yR + 21, {s: 14, w: 800, c: act ? q[3] : D.MUT}); D.T(ctx, q[1], X(q[0]), yR + 37, {s: 13, w: act ? 800 : 700, c: act ? q[3] : D.MUT}); });
      if (!fast){ if (!on && !st.drag) D.appel(ctx, X(T), yR, 12, D.ORANGE, st.T); D.dot(ctx, X(T), yR, T > 83.5 ? D.RED : T > 63.5 ? D.ORANGE : D.BLUE, 10); D.raw(ctx, function(){ D.line(ctx, [[X(T) - 3, yR - 4], [X(T) - 3, yR + 4]], "#8291a6", 1.6); D.line(ctx, [[X(T) + 3, yR - 4], [X(T) + 3, yR + 4]], "#8291a6", 1.6); }); }
      graphe(ctx, W, mob, dk, on, t, E, n, Nn, idl); V.end();
      /* ---- cases et note ---- */
      ro.set(0, htm((E < 1 && n > 0 || Nn >= 999999.5 ? "≈ " : "") + sci(Nn))); ro.set(1, "× " + htm(sci(Nn / +n0.value))); var be = Math.ceil(Math.log(1e9 / +n0.value) / Math.log(1 + E) - 1e-9); ro.set(2, on && (t < T30 || t > TE && t < TR) ? "?" : be <= 40 ? be + " cycles" : "plus de 40");
      nt((!on && +n0.value > 1 ? "La loupe suit une seule des " + D.fx(+n0.value, 0) + " copies de départ. " : "") + (idl >= PL ? "Plateau : les amorces et les nucléotides s'épuisent, on plafonne vers 10<sup>12</sup> copies (ordre de grandeur). " : E < 1 && !on ? "À " + ef.value + " % d'efficacité, chaque cycle multiplie par " + D.nz(1 + E, 2) + " : dans la loupe, les places vides sont les copies manquées. " : "") + "Schéma : brins raccourcis, un seul fragment suivi. La température d'hybridation dépend des amorces (55 °C ici).", idl >= PL ? "warn" : ""); }
    /* ---- nombre de copies cycle après cycle ---- */
    function graphe(ctx, W, mob, dk, on, t, E, n, Nn, idl){ var Y = 414, lin = sc.value === "n", b = D.nz(1 + E, 2), j, a, P = []; D.card(ctx, 10, Y, W - 20, 198); G.lin = lin;
      D.T(ctx, lin ? "copies, en % du total" : "nombre de copies", 24, Y + 18, {s: 14, w: 800, a: "left"}); D.T(ctx, "N = N_{0} × " + b + "^{n}", W - 24, Y + 18, {s: 14.5, w: 800, a: "right", c: D.BLUE});
      if (lin){ a = D.plot(ctx, {L: 62, R: W - 24, T: Y + 44, B: Y + 170, x0: -0.6, x1: 40.6, y0: 0, y1: 1.16, xt: [[0, "0"], [10, "10"], [20, "20"], [30, "30"], [40, null]], yt: [[0, "0"], [0.5, "50 %"], [1, "100 %"]]});
        var bw = (a.R - a.L) / 41.2 * 0.74; for (j = 0; j <= n; j++){ var r = N(j) / Nn, y = a.Y(r), x = a.X(j); if (a.B - y < 0.4) continue; ctx.fillStyle = D.lin(ctx, x - bw / 2, 0, x + bw / 2, 0, j === n ? [[0, "#17936a"], [1, "#0f7a5c"]] : [[0, "#5a94d0"], [1, "#2f6fb5"]]); D.rr(ctx, x - bw / 2, y, bw, a.B - y, Math.min(1.6, (a.B - y) / 2)); ctx.fill(); }
        var xb = a.X(n), tv = mots(Nn), tw = D.tw(ctx, tv, 14.5, 800); var ga = xb + 8 - tw < a.L + 6; D.T(ctx, tv, ga ? a.L + 10 : xb + 8, a.Y(1) - 15, {s: 14.5, w: 800, c: D.GREEN, a: ga ? "left" : "right", halo: true}); if (n > 9 && idl < PL){ var r1 = N(n - 1) / Nn, ty = "au cycle " + (n - 1) + " : " + (E >= 1 ? "50 %" : "≈ " + D.fx(100 * r1, 0) + " %"), dc = xb - (a.R - a.L) / 41.2 - bw / 2 - 6; if ((!on || t > TL + 1) && dc - D.tw(ctx, ty, 13.5, 800) > a.L + 4) D.T(ctx, ty, dc, a.Y(r1) + 2, {s: 13.5, w: 800, c: D.BLUE, a: "right", halo: true}); } D.dot(ctx, xb, a.Y(1), D.GREEN, 6.5); if (!on && !st.drag) D.appel(ctx, xb, a.Y(1), 8, D.ORANGE, st.T + 0.5); }
      else { a = D.plot(ctx, {L: 62, R: W - 24, T: Y + 38, B: Y + 170, x0: 0, x1: 40.6, y0: -1.3, y1: 13.8, xt: [[0, "0"], [10, "10"], [20, "20"], [30, "30"], [40, null]], yt: [[0, Nn < 1.5 ? null : "1"], [3, "10^{3}"], [6, "10^{6}"], [9, "10^{9}"], [12, "10^{12}"]]}); var l0 = Math.log10(+n0.value), F = []; for (j = 0; j <= 40; j++){ P.push([a.X(j), a.Y(Math.log10(N(j)))]); F.push([a.X(j), a.Y(Math.min(12, l0 + j * Math.log10(2)))]); }
        D.line(ctx, [[a.L, a.Y(12)], [a.R, a.Y(12)]], "#b98a5a", 1.4, [5, 4]); D.T(ctx, "plateau", a.L + 8, a.Y(12) + 12, {s: 12.8, w: 800, c: "#96651f", a: "left"});
        if (E < 1 && (!on || t > TE)){ D.line(ctx, on ? F.slice(0, 31) : F, "#8c9bb0", 1.6, [4, 4]); } if (!on){ ctx.save(); ctx.globalAlpha *= 0.3; D.line(ctx, P, D.BLUE, 2.8); ctx.restore(); } if (n) D.line(ctx, P.slice(0, n + 1), D.BLUE, 3.2);
        var q = P[n], tl = sci(Nn), wl = D.tw(ctx, tl, 15, 800), dr = q[0] + 14 + wl < a.R - 2; if (!on && !st.drag) D.appel(ctx, q[0], q[1], 9, D.ORANGE, st.T + 0.5); D.dot(ctx, q[0], q[1], D.BLUE, 7); D.T(ctx, tl, dr ? q[0] + 13 : q[0] - 12, dr ? q[1] + (Math.log10(Nn) < 0.8 ? -13 : 15) : q[1] - 15, {s: 15, w: 800, c: D.BLUE, a: dr ? "left" : "right", halo: true}); }
      D.T(ctx, "cycles n", a.R, a.B + 13, {s: 13, w: 800, a: "right"}); G.ax = a; G.plot = [a.L, a.T, a.R, a.B + 4]; }
    start(); k.draw(function(){ st.wake = Math.max(st.wake, 3); render(); });
    k.loop(function(){ var dt = tick(); st.T += dt; if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); } else avance(Math.min(dt, 0.1)); if (demo.on || (st.wake -= dt) > 0) render(); }).play();
  }
});
})();
/* </v8 b6-c05-pcr> */

/* <v8 b6-c05-electrophorese> */
(function(){
var D = SFA.LX8;
/* refonte vague 8 (31/12/2026) : l'ADN est coupé sur la carte, ses fragments tombent dans le puits et courent dans la cuve vers le pôle + ; un repère qu'on glisse lit leur taille sur l'échelle */
var LAD = [10000, 8000, 6000, 5000, 4000, 3000, 2000, 1500, 1000, 500, 250], LT = 6000, LG = 8, KM = 4.2, A0 = 4.2, TF = 24.9;   /* gel de 8 cm ; distance (cm) = 4,2 · (U/100 V) · (t/30 min) · (4,2 − log taille) */
var ENZ = [["E", "EcoRI", [1500, 4000], "#b4531a"], ["B", "BamHI", [2500], "#6236c4"], ["H", "HindIII", [700, 3300, 5000], "#0b7285"]];
/* une couleur par taille : deux fragments de même taille ont la même couleur */
var CT = {700: "#d9480f", 800: "#c79200", 1000: "#c2255c", 1500: "#0f7a5c", 1700: "#1a5fa8", 1800: "#6236c4", 2000: "#2f6fb5", 2500: "#e08a1e", 2600: "#0f7a5c", 3500: "#6236c4", 6000: "#4c6180"};
var es = function(t, a, b){ return D.ease(D.u(t, a, b)); };
SFA.sim({
  id: "b6-c05-electrophorese", ch: "c05", tag: "Originale",
  titre: "Électrophorèse : couper l'ADN et lire les bandes",
  resume: "Coupe un ADN de 6 000 pb avec des enzymes de restriction, regarde les fragments migrer vers le pôle +, puis glisse le repère pour lire leur taille.",
  but: "Clique une enzyme sur la carte : elle coupe l'ADN de 6 000 paires de bases (pb) à ses sites. Les fragments migrent dans le gel vers le pôle +, les petits devant. Glisse ensuite le repère sur une bande : l'échelle de tailles connues, à gauche, donne sa taille.",
  aRetenir: "L'ADN, chargé négativement, migre vers le pôle positif ; plus un fragment est petit, plus il migre loin (la distance diminue à peu près régulièrement quand le logarithme de la taille augmente). Une enzyme de restriction coupe à des séquences précises : n sites de coupure dans un ADN linéaire donnent n + 1 fragments. Les positions des coupures sont fictives ici.",
  piege: "Deux fragments de même taille forment une seule bande, plus intense : le nombre de bandes peut être plus petit que le nombre de fragments. Et la taille se lit en comparant à l'échelle : la distance, elle, dépend aussi de la tension et de la durée.",
  build: function(k, S){
    var c = k.canvas(620, {studio: true}), V = D.view(c, 620), tick = D.clock(), G = {ch: []}, st = {T: 0, tm: 30, cut: 1, drop: 1, rep: -1, ral: 0, run: 0, drag: 0, wake: 7, fl: 0};
    var tg = ENZ.map(function(q, i){ return k.toggle(q[1] + " (coupe en " + q[2].map(function(v){ return D.fx(v, 0); }).join(q[2].length > 2 ? ", " : " et ").replace(/, ([^,]*)$/, " et $1") + ")", i === 0, function(){ stop(); lancer(1); }); });
    var U = k.slider("Tension", 50, 200, 10, 100, "V", regle), M = k.slider("Durée de migration", 0, 60, 5, 30, "min", regle);
    k.button("Lancer la migration", function(){ stop(); lancer(0); }, true);
    var demo = D.demo(k, start), ro = k.readouts(["Fragments (pb)", "Bandes visibles", "Taille au repère"]), nt = D.note(k);
    function coupes(){ var L = []; ENZ.forEach(function(q, i){ if (tg[i].value) q[2].forEach(function(s){ L.push([s, i]); }); }); return L.sort(function(a, b){ return a[0] - b[0]; }); }
    function frags(){ var p = [0].concat(coupes().map(function(q){ return q[0]; }), [LT]), F = [], i; for (i = 1; i < p.length; i++) F.push([p[i - 1], p[i], p[i] - p[i - 1]]); return F; }
    function fac(){ return U.value / 100 * st.tm / 30; }
    function dist(s){ return KM * fac() * (A0 - Math.log10(s)); }
    function lancer(neuf){ st.cut = neuf ? 0 : 1; st.drop = 0; st.tm = 0; st.run = 1; st.wake = 8; }
    function regle(){ stop(); st.run = 0; st.cut = st.drop = 1; st.tm = M.value; }
    function stop(){ if (demo.on){ demo.stop(); if (st.tm < M.value || st.cut < 1 || st.drop < 1) st.run = 1; if (st.rep < 0) st.rep = KM * U.value / 100 * M.value / 30 * (A0 - Math.log10(3000)); st.ral = 1; } st.wake = 7; }
    function start(){ U.set(100); M.set(30); drive(0); }
    /* ---- démo : tout l'état se déduit du temps t ---- */
    var B2 = 16.1;
    function drive(t){ var b = t >= B2 + 0.4; tg[0].set(true); tg[1].set(b); tg[2].set(false); st.run = 0; if (!b){ st.cut = es(t, 0.7, 1.5); st.drop = D.u(t, 1.65, 2.65); st.tm = 30 * D.u(t, 2.7, 7.4); } else { st.cut = es(t, B2 + 0.5, B2 + 1.3); st.drop = D.u(t, B2 + 1.5, B2 + 2.4); st.tm = 30 * D.u(t, B2 + 2.5, B2 + 4.5); }
      var P = [2500, 2000, 1500], d = P.map(function(s){ return KM * (A0 - Math.log10(s)); }); st.rep = t < 8.5 ? -1 : t < B2 + 0.4 ? D.lerp(D.lerp(D.lerp(1.6, d[0], es(t, 8.8, 9.7)), d[1], es(t, 11.4, 11.9)), d[2], es(t, 13.3, 13.8)) : t < B2 + 5 ? -1 : D.lerp(1.6, d[2], es(t, B2 + 5.1, B2 + 6)); st.ral = b ? D.u(t, B2 + 5, B2 + 5.3) : D.u(t, 8.5, 8.8); }
    function titre(t){ return D.titre(t, [[0, "4 fragments, 3 bandes ?", ["pourquoi une bande de moins que de morceaux d'ADN ?", "pourquoi une bande de moins ?"]],
        [1.5, [["EcoRI", ENZ[0][3]], [" : 3 fragments"]], ["trois morceaux : 1 500, 2 500 et 2 000 pb"]],
        [3, "L'ADN file vers le pôle +", ["il est chargé négativement, le + l'attire", "chargé négativement, il va vers le +"]],
        [5, [["Les petits vont plus loin", D.GREEN]], ["les mailles du gel freinent les grands fragments", "le gel freine les grands fragments"]],
        [7.5, "3 fragments, 3 bandes", ["reste à lire leur taille : on glisse un repère", "on glisse un repère pour lire leur taille"]],
        [9.7, [["1re bande : ≈ 2 500 pb", D.OTX]], ["lu sur l'échelle, entre 2 000 et 3 000 pb"]],
        [11.9, [["2e bande : ≈ 2 000 pb", D.BLUE]], ["à la hauteur du trait 2 000 de l'échelle"]],
        [13.8, [["3e bande : ≈ 1 500 pb", D.GREEN]], ["le plus petit fragment, le plus près du pôle +"]],
        [B2, "Et avec une 2e enzyme ?", ["BamHI coupe en deux le fragment de 2 500 pb", "BamHI coupe le fragment de 2 500 pb"]],
        [B2 + 1.6, "Combien de bandes ?", ["4 fragments : 1 500, 1 000, 1 500 et 2 000 pb"]],
        [B2 + 4.5, [["4 fragments, mais 3 bandes", D.RED]], ["2 fragments de 1 500 pb : une seule bande, plus foncée", "2 × 1 500 pb : une seule bande, plus foncée"]]]); }
    /* ---- bandes du puits « ADN coupé » : regroupées par taille, puis par position (moins de 4,5 px : on ne les distingue plus) ---- */
    function bandes(){ var m = {}, B = []; frags().forEach(function(f){ m[f[2]] = (m[f[2]] || 0) + 1; }); Object.keys(m).map(Number).sort(function(a, b){ return b - a; }).forEach(function(s){ var d = dist(s); B.push({s: s, n: m[s], d: d, out: d > LG}); }); return B; }
    function groupes(B){ var g = 0, p = -9; B.forEach(function(b){ if (b.out) return; if ((b.d - p) * G.cm >= 4.5) g++; p = b.d; }); return g; }
    function lire(d){ var f = fac(); if (f <= 0) return null; var v = Math.pow(10, A0 - d / (KM * f)); return v; }
    function taille(v){ return v === null ? "—" : v > 10500 ? "> 10 000 pb" : v < 240 ? "< 250 pb" : "≈ " + D.fx(+v.toPrecision(2), 0) + " pb"; }
    function sur(B){ if (st.rep < 0) return null; var r = null; B.forEach(function(b){ if (!b.out && Math.abs(b.d - st.rep) * G.cm < 2.6) r = b; }); return r; }
    /* ---- gestes ---- */
    function pose(y){ var d = D.clamp((y - G.y0) / G.cm, 0, LG), m = 5 / G.cm; bandes().forEach(function(b){ if (!b.out && Math.abs(b.d - d) < m){ m = Math.abs(b.d - d); d = b.d; } }); st.rep = d; }
    c.pointer(function(ty, z){ var p = V.pt(z), g = D.inBox(G.gel, p, 2), h = -1; G.ch.forEach(function(b, i){ if (D.inBox(b, p, 3)) h = i; }); if (ty === "move"){ c.cv.style.cursor = h >= 0 ? "pointer" : g ? "ns-resize" : "default"; return; }
      if (ty === "down"){ if (h >= 0){ stop(); tg[h].set(!tg[h].value); lancer(1); } else if (g){ stop(); st.drag = 1; } }
      if (st.drag && ty !== "up") pose(p.y); if (ty === "up") st.drag = 0; st.wake = Math.max(st.wake, 7); k.redraw(); });
    /* ---- dessin : double hélice couchée ---- */
    function helice(ctx, x0, x1, y, col, a, al){ if (x1 - x0 < 1.5) return; var w = 0.3, q, x, P; ctx.save(); if (al != null) ctx.globalAlpha *= al; ctx.lineCap = "round"; ctx.strokeStyle = D.shade(col, 0.62); ctx.lineWidth = 1.5; ctx.beginPath(); for (x = x0 + 2; x < x1; x += 4.2){ var s = Math.sin(x * w) * a; ctx.moveTo(x, y - s); ctx.lineTo(x, y + s); } ctx.stroke();
      for (q = 0; q < 2; q++){ ctx.strokeStyle = q ? col : D.shade(col, 0.3); ctx.lineWidth = Math.max(2, a * 0.5); ctx.beginPath(); for (x = x0; x <= x1 + 0.01; x += Math.min(1.5, Math.max(0.2, x1 - x || 1))){ P = y + (q ? 1 : -1) * Math.sin(x * w) * a; if (x === x0) ctx.moveTo(x, P); else ctx.lineTo(x, P); if (x >= x1) break; } ctx.stroke(); } ctx.restore(); }
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = on ? demo.t : -1, F = frags(), i, X0, X1; G.cm = 36; G.y0 = 290; var B = bandes(), gr = groupes(B), hors = B.filter(function(b){ return b.out; }), rb = st.run ? null : sur(B), h, nf = F.length;
      /* ---- bandeau ---- */
      if (on) h = titre(t).slice(1); else if (st.run && st.cut < 1) h = [nf > 1 ? nf - 1 + (nf > 2 ? " coupures" : " coupure") : "Aucune coupure", ["les enzymes coupent à leurs sites"]]; else if (st.run && st.drop < 1) h = ["L'ADN va dans le puits", ["puis on branche le courant"]]; else if (st.run) h = ["Migration : " + Math.round(st.tm) + " min", ["les petits fragments passent devant"]];
      else if (st.tm <= 0) h = ["Pas encore de migration", ["l'ADN attend dans les puits : augmente la durée", "augmente la durée de migration"]];
      else if (rb) h = [[["Bande à ≈ " + D.fx(rb.s, 0) + " pb", CT[rb.s]]], rb.n > 1 ? [rb.n + " fragments de cette taille : une seule bande, plus foncée", rb.n + " fragments, une seule bande"] : rb.s === LT ? ["l'ADN entier, non coupé"] : ["c'est le fragment de " + D.fx(rb.s, 0) + " pb de la carte"]];
      else if (hors.length) h = [[[hors.length > 1 ? hors.length + " bandes sorties du gel" : "Une bande sortie du gel", D.RED]], ["réduis la durée ou la tension"]];
      else h = [nf + (nf > 1 ? " fragments, " : " fragment, ") + gr + (gr > 1 ? " bandes" : " bande"), gr < B.length ? ["bandes trop serrées : laisse migrer plus longtemps", "trop serrées : migre plus longtemps"] : ["glisse le repère sur une bande pour lire sa taille", "glisse le repère sur une bande"]];
      D.head(ctx, W, h[0], h[1], null);
      /* ---- carte de l'ADN et enzymes ---- */
      var Y1 = 90, H1 = 100, x = 22, hb = 24; D.card(ctx, 10, Y1, W - 20, H1); G.ch = [];
      ENZ.forEach(function(q, j){ var v = tg[j].value, s = mob ? 13.5 : 14.5, w = D.tw(ctx, q[1], s, 800) + 38, y = Y1 + 9; G.ch.push([x, y, x + w, y + hb]); var cl = D.nt(ctx, q[3]); D.raw(ctx, function(){ D.rr(ctx, x + 0.5, y + 0.5, w - 1, hb - 1, 12); ctx.fillStyle = v ? D.rgba(cl, dk ? 0.28 : 0.12) : dk ? "#1d2c46" : "#f4f6f9"; ctx.fill(); ctx.strokeStyle = v ? cl : dk ? "#475a7b" : "#b9c3d0"; ctx.lineWidth = v ? 1.8 : 1.2; ctx.stroke(); }); pion(ctx, x + 13, y + hb / 2, q[0], q[3], v, dk, 8); D.T(ctx, q[1], x + 26, y + hb / 2 + 0.5, {s: s, w: 800, c: v ? q[3] : D.MUT, a: "left"}); x += w + (mob ? 7 : 10); });
      if (!mob) D.T(ctx, "ADN de 6 000 pb", W - 24, Y1 + 21, {s: 14, w: 800, c: D.MUT, a: "right"});
      var CO = coupes(), gap = 7 * st.cut, xa = 26, xb = W - 26, ech = (xb - xa - 7 * CO.length) / LT, off = (7 * CO.length - gap * CO.length) / 2, ya = Y1 + 65, PX = []; X0 = function(p, q){ return xa + off + p * ech + q * gap; };
      F.forEach(function(f, j){ var a = X0(f[0], j), b = X0(f[1], j), cl = st.cut > 0.02 ? D.mix("#4c6180", CT[f[2]], st.cut * 1.4) : "#4c6180", hot = rb && rb.s === f[2]; PX.push([(a + b) / 2, b - a, cl]); if (hot) D.raw(ctx, function(){ D.rr(ctx, a - 2, ya - 12, b - a + 4, 24, 8); ctx.fillStyle = D.rgba(D.nt(ctx, CT[f[2]]), 0.2); ctx.fill(); }); D.raw(ctx, function(){ helice(ctx, a + 1, b - 1, ya, D.nt(ctx, cl), 6.5); }); if (nf === 1 || st.cut > 0.6){ ctx.save(); ctx.globalAlpha = nf === 1 ? 1 : D.u(st.cut, 0.6, 1); D.T(ctx, D.fx(f[2], 0), (a + b) / 2, ya + 22, {s: mob ? 13 : 14.5, w: 800, c: CT[f[2]]}); ctx.restore(); } });
      if (st.cut < 1) CO.forEach(function(q, j){ var xs = (X0(q[0], j) + X0(q[0], j + 1)) / 2; pion(ctx, xs, ya - 13 + 6 * Math.sin(3.14 * st.cut), ENZ[q[1]][0], ENZ[q[1]][3], 1, dk, 7.5); D.line(ctx, [[xs, ya - 4], [xs, ya + 11]], ENZ[q[1]][3], 2, [3, 3]); });
      else CO.forEach(function(q, j){ var xs = (X0(q[0], j) + X0(q[0], j + 1)) / 2; D.line(ctx, [[xs, ya - 7], [xs, ya + 11]], ENZ[q[1]][3], 1.6, [3, 3]); pion(ctx, xs, ya - 14, ENZ[q[1]][0], ENZ[q[1]][3], 1, dk, 7.5); });
      cuve(ctx, W, mob, dk, on, t, B, rb, PX, F, gr, hors); V.end();
      /* ---- cases et note ---- */
      var fs = F.map(function(f){ return f[2]; }).sort(function(a, b){ return b - a; }).map(function(s){ return D.fx(s, 0); }).join(" · "), v = st.rep >= 0 && st.ral > 0.5 ? lire(st.rep) : null, att = st.run || on && st.tm < 30 || on && t > B2 && t < B2 + 4.5;
      ro.set(0, on && (t < 1.5 || t > B2 && t < B2 + 1.6) ? "?" : fs); ro.set(1, st.tm <= 0 && !att ? "0" : att || on && t < 7.5 ? "?" : gr); ro.set(2, st.rep < 0 || att ? "?" : taille(v));
      var som = F.map(function(f){ return D.fx(f[2], 0); }).join(" + "), base = nf === 1 ? "Aucune enzyme : l'ADN reste entier, 6 000 pb. " : (nf - 1) + (nf > 2 ? " coupures" : " coupure") + " dans un ADN linéaire : " + nf + " fragments. Vérifie la somme : " + som + " = 6 000 pb. ";
      nt((on && (t < 1.5 || t > B2 && t < B2 + 1.6) ? "" : base) + (!on && !st.run && hors.length ? "<b>" + hors.map(function(b){ return D.fx(b.s, 0); }).join(", ") + " pb : sorti du gel.</b> " : "") + "Sites et réglages fictifs. Couleurs ajoutées pour suivre les fragments : en vrai, les bandes n'apparaissent qu'avec un colorant de l'ADN, toutes de la même couleur.", !on && !st.run && hors.length ? "warn" : ""); }
    function pion(ctx, x, y, l, col, v, dk, r){ D.raw(ctx, function(){ var cl = D.nt(ctx, col); D.disc(ctx, x, y, r, v ? cl : dk ? "#33445f" : "#d5dbe4"); D.T(ctx, l, x, y + 0.5, {s: 12.2, w: 800, c: v ? dk ? "#101b2d" : "#ffffff" : dk ? "#a9b8d0" : "#5f6b7a"}); }); }
    /* ---- générateur, cuve, gel vus de dessus ---- */
    function cuve(ctx, W, mob, dk, on, t, B, rb, PX, F, gr, hors){ var Y2 = 198, x0 = 20, x1 = W - 20, gy = Y2 + 8, ty = 244, tb = 604, gx0 = x0 + 10, gx1 = x1 - (mob ? 14 : 18), gt = 259, gb = G.y0 + LG * G.cm + 6, y0 = G.y0, i, marche = st.tm > 0 && (on ? st.tm < 30 : !!st.run); D.card(ctx, 10, Y2, W - 20, 414);
      var lw = mob ? 41 : 74, pas = mob ? 48 : 90, l0 = gx0 + (mob ? 51 : 62), LX = [l0, l0 + pas, l0 + 2 * pas], fin = l0 + 2 * pas + lw; G.gel = [gx0, y0 - 14, gx1, gb];
      D.raw(ctx, function(){
        /* générateur */
        D.rr(ctx, x0, gy, x1 - x0, 32, 8); ctx.fillStyle = D.lin(ctx, 0, gy, 0, gy + 32, dk ? [[0, "#43546f"], [1, "#2c3a53"]] : [[0, "#5d6d85"], [1, "#3c4a60"]]); ctx.fill();
        [["U = " + D.fx(U.value, 0) + " V", 0], [Math.round(st.tm) + " min", 1]].forEach(function(q){ var bw = mob ? 78 : 96, bx = x0 + 8 + q[1] * (bw + 8); D.rr(ctx, bx, gy + 5, bw, 22, 5); ctx.fillStyle = "#13202c"; ctx.fill(); D.T(ctx, q[0], bx + bw / 2, gy + 16.5, {s: mob ? 14 : 15.5, w: 800, c: "#a6f0c0"}); });
        D.disc(ctx, x1 - 146 + (mob ? 38 : 0), gy + 16, 4.5, marche ? "#7dff9f" : "#7d8899"); if (!mob) D.T(ctx, marche ? "en marche" : "à l'arrêt", x1 - 136, gy + 16.5, {s: 13, w: 700, c: "#e4ebf5", a: "left"});
        /* cuve, tampon, électrodes */
        ctx.save(); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.22)"; ctx.shadowBlur = 10; ctx.shadowOffsetY = 4; } D.rr(ctx, x0, ty, x1 - x0, tb - ty, 10); ctx.fillStyle = dk ? "#2a3c5a" : "#c9d6e4"; ctx.fill(); ctx.restore(); D.rr(ctx, x0 + 4, ty + 4, x1 - x0 - 8, tb - ty - 8, 7); ctx.fillStyle = D.lin(ctx, x0, 0, x1, 0, dk ? [[0, "#17304d"], [0.5, "#1c3a5c"], [1, "#152b46"]] : [[0, "#bfdcf0"], [0.5, "#d6eaf8"], [1, "#b8d6ec"]]); ctx.fill(); ctx.strokeStyle = dk ? "#4a6187" : "#9fb3c9"; ctx.lineWidth = 1.2; ctx.stroke();
        var ym = ty + 9, yp = tb - 9.5, cm = dk ? "#b9c6da" : "#2b3648", cp = dk ? "#ff8f7d" : "#c8372d"; D.line(ctx, [[x0 + 12, ym], [x1 - 9, ym]], cm, 2.6); D.line(ctx, [[x0 + 12, yp], [x1 - 9, yp]], cp, 2.6);
        /* fils : − vers le haut de la cuve, + vers le bas */
        D.line(ctx, [[x1 - 34, gy + 16], [x1 - 34, ym]], dk ? "#0c1422" : "#1c2432", 3.4); D.line(ctx, [[x1 - 9, gy + 16], [x1 - 9, yp]], cp, 3.4); [[x1 - 34, "−", "#1c2432"], [x1 - 11, "+", "#c8372d"]].forEach(function(q){ D.disc(ctx, q[0], gy + 16, 9, q[2]); ctx.strokeStyle = "rgba(255,255,255,.6)"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(q[0], gy + 16, 9, 0, 6.2832); ctx.stroke(); D.T(ctx, q[1], q[0], gy + 16, {s: 15, w: 800, c: "#ffffff"}); });
        /* gel */
        ctx.save(); if (!dk){ ctx.shadowColor = "rgba(30,60,100,.28)"; ctx.shadowBlur = 7; ctx.shadowOffsetY = 3; } D.rr(ctx, gx0, gt, gx1 - gx0, gb - gt, 5); ctx.fillStyle = D.lin(ctx, 0, gt, 0, gb, dk ? [[0, "#223a5c"], [1, "#1b304e"]] : [[0, "#f7fafd"], [1, "#e9f0f7"]]); ctx.fill(); ctx.restore(); ctx.strokeStyle = dk ? "rgba(180,210,255,.4)" : "#ffffff"; ctx.lineWidth = 1.5; ctx.stroke();
        LX.forEach(function(x, j){ ctx.fillStyle = dk ? "rgba(255,255,255,.035)" : "rgba(60,100,150,.055)"; ctx.fillRect(x, y0, lw, gb - y0 - 3); });
        if (marche) for (i = 0; i < 26; i++){ var f = (st.T * 0.9 + i * 0.37) % 1; ctx.fillStyle = dk ? "rgba(220,235,255," + 0.7 * (1 - f) + ")" : "rgba(255,255,255," + (1 - f) + ")"; ctx.beginPath(); ctx.arc(x0 + 16 + (i * 0.618 % 1) * (x1 - x0 - 40), (i % 3 ? ym : yp) + 3 - 6 * f, 2, 0, 7); ctx.fill(); }
        /* puits */
        LX.forEach(function(x){ D.rr(ctx, x, y0 - 9, lw, 8, 2); ctx.fillStyle = dk ? "#0e1c31" : "#a9bdd3"; ctx.fill(); ctx.strokeStyle = dk ? "#5b7196" : "#7f96b0"; ctx.lineWidth = 1; ctx.stroke(); });
        /* bandes */
        function bande(x, d, col, m, al){ if (d > LG || al <= 0.01) return; var y = y0 + d * G.cm - (d > 0 ? 0 : 5), hh = 3.6 + 5 * m, cl = D.nt(ctx, col); ctx.save(); ctx.globalAlpha *= al * (0.5 + 0.5 * Math.min(1, m * 2.2)); ctx.fillStyle = D.rgba(cl, 0.22); D.rr(ctx, x + 1, y - hh / 2 - 2, lw - 2, hh + 4, hh / 2 + 2); ctx.fill(); ctx.fillStyle = cl; D.rr(ctx, x + 3, y - hh / 2, lw - 6, hh, hh / 2); ctx.fill(); ctx.restore(); }
        var f0 = fac(); LAD.forEach(function(s){ bande(LX[0], f0 > 0 ? dist(s) : 0, dk ? "#aebed6" : "#53647c", 0.18, 0.95); }); bande(LX[1], f0 > 0 ? dist(LT) : 0, CT[LT], 1, 1); if (st.drop >= 1 || !F.length) B.forEach(function(b){ bande(LX[2], f0 > 0 ? b.d : 0, CT[b.s], Math.min(1, b.s * b.n / LT), 1); });
      });
      var yr = y0 + st.rep * G.cm, col = rb ? CT[rb.s] : D.RED; var mq = st.rep >= 0 && st.ral > 0 && !st.run && st.tm > 0; if (mq){ ctx.save(); ctx.globalAlpha = D.u(st.ral, 0.5, 1); D.line(ctx, [[gx0 + 4, yr], [gx1 - 6, yr]], col, 1.8, [6, 4]); ctx.restore(); }
      /* tailles de l'échelle, puis noms des puits */
      var last = -99, D1 = D.u(fac(), 0.12, 0.3); if (D1 > 0) LAD.forEach(function(s){ var y = y0 + dist(s) * G.cm; if (y - last < 11.8 || y > gb - 5) return; last = y; ctx.save(); ctx.globalAlpha = D1; D.T(ctx, D.fx(s, 0), LX[0] - 5, y, {s: mob ? 12.2 : 12.8, w: 700, c: D.INK, a: "right", halo: mq && Math.abs(y - yr) < 7 ? dk ? "#1f3556" : "#f1f5fa" : null, hw: 5}); ctx.restore(); });
      [["échelle"], [mob ? "entier" : "ADN entier"], [mob ? "coupé" : "ADN coupé"]].forEach(function(q, j){ D.T(ctx, q[0], LX[j] + lw / 2, y0 - 20, {s: 13.5, w: 800, c: j === 2 ? D.INK : D.MUT}); });
      if (!mob) D.T(ctx, "(pb)", LX[0] - 6, y0 - 20, {s: 12.4, w: 700, c: D.MUT, a: "right"});
      /* « × 2 » : fragments de même taille */
      var px = -99, dec = 0; if (st.tm > 0 && st.drop >= 1 && !(on && st.tm < 30) && !st.run && gr === B.length - hors.length) B.forEach(function(b, j){ if (b.n < 2 || b.out) return; var y = y0 + b.d * G.cm; dec = y - px < 12 ? dec + 1 : 0; px = y; if (rb === b || st.rep >= 0 && Math.abs(st.rep - b.d) * G.cm < 19) return; D.T(ctx, "× " + b.n, fin + 5 + 25 * dec, y, {s: 13.5, w: 800, c: CT[b.s], a: "left"}); });
      /* les fragments quittent la carte, passent derrière le générateur, descendent à droite du nom du puits et y entrent : aucun texte n'est recouvert */
      if (st.drop > 0 && st.drop < 1) D.raw(ctx, function(){ var hf = Math.min(lw, 74) * 0.4, nm = D.tw(ctx, mob ? "coupé" : "ADN coupé", 13.5, 800) / 2, xc = LX[2] + lw / 2, xr = Math.min(gx1 - hf - 2, xc + (nm + 9 + hf) / 0.79), yw = y0 - 5; ctx.save(); ctx.beginPath(); ctx.rect(0, Y2 - 9, W, gy - Y2 + 9); ctx.rect(0, gy + 32, W, 620); ctx.clip();
        PX.forEach(function(p, j){ var e = D.u(st.drop, j * 0.07, 0.74 + j * 0.065), u = D.ease(D.u(e, 0, 0.42)), v = D.ease(D.u(e, 0.36, 1)), w = 1 - v, L = D.lerp(p[1] - 2, Math.min(p[1], lw) * 0.8, u), x = D.lerp(D.lerp(p[0], xr, u), xc, v * v * v), y = D.lerp(Y2 - 2, gy + 16, u) + (yw - gy - 16) * (1 - w * w * w); helice(ctx, x - L / 2, x + L / 2, y, D.nt(ctx, p[2]), D.lerp(5, 2.6, u), D.u(e, 0, 0.08)); }); ctx.restore(); });
      /* sens de la migration */
      var xd = (fin + gx1) / 2, vis = st.run ? 1 : st.rep >= 0 ? 1 - D.u(st.ral, 0, 0.5) : 1; if (vis > 0 && (on || st.run)){ ctx.save(); ctx.globalAlpha = vis; D.T(ctx, "ADN", xd - 9, y0 + 24, {s: 16, w: 800, c: D.INK}); D.raw(ctx, function(){ D.disc(ctx, xd + 20, y0 + 24, 8, dk ? "#dfe8f6" : "#1c2432"); D.T(ctx, "−", xd + 20, y0 + 24, {s: 14, w: 800, c: dk ? "#1c2432" : "#ffffff"}); }); D.arrow(ctx, xd, y0 + 44, xd, gb - 44, D.RED, 3.4, 14); D.T(ctx, "pôle", xd - 10, gb - 24, {s: 16, w: 800, c: D.RED}); D.raw(ctx, function(){ D.disc(ctx, xd + 20, gb - 24, 8, dk ? "#ff8f7d" : "#c8372d"); D.T(ctx, "+", xd + 20, gb - 24, {s: 14, w: 800, c: dk ? "#2a0f0b" : "#ffffff"}); }); ctx.restore(); }
      /* repère de lecture */
      if (mq){ var tx = taille(lire(st.rep)), s = mob ? 13 : 15; ctx.save(); ctx.globalAlpha = D.u(st.ral, 0.5, 1); if (!on && !st.drag) D.appel(ctx, gx0 + 5, yr, 8, D.ORANGE, st.T); D.dot(ctx, gx0 + 5, yr, col, 6.5); D.tag(ctx, tx, gx1 - 5, D.clamp(yr, y0 + 6, gb - 14), {s: s, a: "right", c: col}); ctx.restore(); } }
    start(); k.draw(function(){ st.wake = Math.max(st.wake, 3); render(); });
    k.loop(function(){ var dt = tick(); st.T += dt; if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); }
      else if (st.run){ st.wake = 6; if (st.cut < 1) st.cut = Math.min(1, st.cut + dt / 0.7); else if (st.drop < 1) st.drop = Math.min(1, st.drop + dt / 0.9); else { st.tm = Math.min(M.value, st.tm + dt * M.value / 3.2); if (st.tm >= M.value) st.run = 0; } }
      if (demo.on || (st.wake -= dt) > 0) render(); }).play();
  }
});
})();
/* </v8 b6-c05-electrophorese> */

SFA.sim({
  id: "b6-c05-plaques", ch: "c05", tag: "Pour aller plus loin",
  titre: "Transformation bactérienne : quelles colonies ont le gène ?",
  resume: "Sur trois boîtes de Pétri (LB, LB + ampicilline, LB + ampicilline + X-gal), seules certaines colonies portent le plasmide recombinant.",
  but: "On met en contact 400 bactéries avec des plasmides et on étale. Règle la fréquence de transformation et le succès de la ligature (plasmides contenant l'insert). Compare les trois boîtes.",
  aRetenir: "Le plasmide porte un gène de résistance à l'ampicilline : seules les bactéries transformées survivent sur la boîte avec antibiotique. L'insert (gène d'intérêt, par exemple l'insuline humaine) s'insère dans le gène lacZ : avec X-gal, les colonies à plasmide vide sont bleues, celles à plasmide recombinant sont blanches.",
  piege: "Une colonie blanche porte un plasmide avec un insert, mais il faut encore vérifier que l'insert est le bon et qu'il est exprimé (PCR, séquençage, dosage de la protéine). Aucune étape ne garantit à elle seule qu'une bactérie produit de l'insuline.",
  build: function(k, S){
    var c = k.canvas(0, {ratio: 0.62}), P = S.draw.palette;
    var tp = k.slider("Fréquence de transformation", 0.5, 20, 0.5, 5, "%");
    var lg = k.slider("Plasmides avec insert (ligature réussie)", 5, 90, 5, 30, "%");
    var seed = 1; k.button("Nouvelle expérience", function(){ seed++; });
    var ro = k.readouts(["Colonies sur LB", "Colonies sur LB + ampicilline", "Bleues / blanches", "Part de blanches"]);
    var note = k.note("", "");
    k.draw(function(){
      c.clear(); var ctx = c.ctx, r = B.rng(seed * 2741 + 3), NB = 400;
      var T = B.binom(NB, tp.value / 100, r), T1 = B.binom(T, lg.value / 100, r), T0 = T - T1;
      var R = Math.min(c.W / 6.4, c.H / 2 - 20), cy = c.H / 2 - 8, titles = ["LB seul", "LB + ampicilline", "LB + ampi + X-gal"];
      var pos = []; var rp = B.rng(777 + seed); for (var i = 0; i < NB; i++){ var a = rp() * 6.2832, rr = Math.sqrt(rp()) * (R - 6); pos.push([Math.cos(a) * rr, Math.sin(a) * rr]); }
      for (var q = 0; q < 3; q++){
        var cx = c.W * (q + 0.5) / 3; ctx.fillStyle = "#f6efd9"; ctx.strokeStyle = "#8a95a3"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 6.2832); ctx.fill(); ctx.stroke();
        var cnt = q === 0 ? NB : T;
        for (var j = 0; j < cnt; j++){
          var white = q === 2 && j < T1, blue = q === 2 && !white;
          ctx.fillStyle = blue ? "#2f5fd0" : white ? "#fffdf5" : "#d9b66a"; ctx.strokeStyle = blue ? "#1b3b99" : "rgba(80,60,20,.5)"; ctx.lineWidth = 0.8;
          ctx.beginPath(); ctx.arc(cx + pos[j][0], cy + pos[j][1], q === 0 ? 2 : 3.4, 0, 6.2832); ctx.fill(); ctx.stroke();
        }
        S.draw.text(c, titles[q], cx, cy + R + 16, {size: 12}); S.draw.text(c, (q === 0 ? NB : q === 1 ? T : T) + " colonies", cx, cy + R + 33, {size: 12, color: P.grey, weight: 600});
      }
      ro.set(0, NB + " (toutes)"); ro.set(1, T); ro.set(2, T0 + " bleues / " + T1 + " blanches"); ro.set(3, T ? S.fmt(T1 / T * 100, 0) + " %" : "—");
      note.set(T === 0 ? "Aucune bactérie transformée dans cette expérience : augmente la fréquence de transformation." : "Sur " + NB + " bactéries, " + T + " ont pris un plasmide (survivent à l'ampicilline) ; parmi elles, " + T1 + " ont un plasmide recombinant (colonies blanches) à analyser. Les " + (NB - T) + " autres n'ont pas de plasmide et meurent sur la boîte avec ampicilline.", T1 === 0 ? "warn" : "ok");
    });
  }
});

SFA.sim({
  id: "b6-c05-profil", ch: "c05", tag: "Enquête",
  titre: "Profil ADN : combien de marqueurs faut-il pour accuser ?",
  resume: "Compare l'ADN d'une scène de crime avec quatre suspects locus par locus et calcule la probabilité d'une coïncidence.",
  but: "Au laboratoire de police scientifique, le gel posé sur la table à UV compare l'ADN trouvé sur la scène de crime à celui de quatre suspects. Chaque zone du gel est un locus (marqueur à répétitions) : deux bandes par personne, une par allèle. Augmente le nombre de loci analysés : le gel s'allonge, et un suspect est exclu dès qu'un locus diffère. Fais glisser la loupe sur le gel pour lire les allèles. Valeurs illustratives, simplifiées.",
  aRetenir: "Un seul marqueur ne suffit jamais : beaucoup de personnes partagent le même génotype. En comparant n marqueurs indépendants, on multiplie les fréquences génotypiques : la probabilité d'une coïncidence chute de façon exponentielle. Une seule différence suffit à exclure une personne ; une concordance ne fait que la maintenir parmi les suspects.",
  piege: "Confusion classique : avec 6 marqueurs, « la probabilité qu'un innocent ait ce profil est de 1 sur 1,5 million » n'est pas « la probabilité que ce suspect soit innocent est de 1 sur 1,5 million ». Dans une ville d'un million d'habitants, on attend encore environ 0,7 personne au même profil : il faut tenir compte de la population concernée et de l'ensemble des preuves. Les apparentés ont des profils proches.",
  build: function(k, S){
    var D = window.B6S, mob = window.innerWidth < 760;
    var c = k.canvas(0, {ratio: mob ? 1.62 : 0.98});
    var n = k.slider("Marqueurs (loci) comparés", 1, 8, 1, 3, "", function(v){ if (v > nPrev) mig = T; nPrev = v; });
    var pop = k.select("Population concernée", [[1e4, "10 000 personnes"], [1e5, "100 000 personnes"], [1e6, "1 million de personnes"], [1e7, "10 millions de personnes"]], 1e6);
    var ro = k.readouts(["Probabilité d'une coïncidence", "Coïncidences attendues dans la population", "Suspects non exclus"]);
    var note = k.note("", "");
    var FR = [0.09, 0.12, 0.07, 0.11, 0.10, 0.08, 0.13, 0.09];
    var scene = ["14/16", "9/11", "12/12", "8/10", "18/20", "15/15", "7/9", "22/24"];
    var lanes = [["Scène", scene], ["A", scene.slice()], ["B", ["14/16", "9/11", "12/12", "8/10", "18/20", "15/15", "7/8", "22/23"]],
      ["C", ["14/16", "9/11", "11/12", "8/10", "18/19", "15/16", "7/9", "21/24"]], ["D", ["14/15", "9/10", "12/12", "8/9", "17/20", "15/15", "9/9", "22/25"]]];
    var POPN = {"10000": "10 000", "100000": "100 000", "1000000": "1 million", "10000000": "10 millions"};
    var T = 0, nPrev = n.value, mig = -9, loupe = {li: 3, zi: 2, x: -1, y: 0, free: false, tour: true}, drag = false, geo = null;
    function grp(v){ return String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, " "); }
    function sciT(v){ var e = Math.floor(Math.log10(v)), mt = Math.round(v / Math.pow(10, e)); if (mt >= 10){ mt = 1; e++; } return mt + "·10" + String(e).split("").map(function(d){ return d === "-" ? "⁻" : "⁰¹²³⁴⁵⁶⁷⁸⁹"[+d]; }).join(""); }
    function center(li, zi){ return [geo.gx + geo.lw * (li + 0.5), geo.gy + 12 + geo.zh * (zi + 0.5)]; }
    c.pointer(function(t, p){
      if (!geo) return;
      if (t === "down"){ drag = true; loupe.free = true; loupe.tour = false; loupe.dx = Math.hypot(p.x - loupe.x, p.y - loupe.y) < geo.R + 20 ? loupe.x - p.x : 0; loupe.dy = loupe.dx ? loupe.y - p.y : 0; if (!loupe.dx){ loupe.x = p.x; loupe.y = p.y; } }
      if (t === "drag" && drag){ loupe.x = D.cl(p.x + loupe.dx, 10, c.W - 10); loupe.y = D.cl(p.y + loupe.dy, 10, c.H - 10); }
      if (t === "up" && drag){ drag = false; /* la loupe se cale sur la case la plus proche : le cadre agrandi y tient en entier */
        loupe.li = D.cl(Math.floor((loupe.x - geo.gx) / geo.lw), 0, 4); loupe.zi = D.cl(Math.floor((loupe.y - geo.gy - 12) / geo.zh), 0, geo.zones - 1); loupe.free = false; }
    });
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, nn = n.value, i, j;
      c.clear();
      var prob = 1; for (i = 0; i < nn; i++) prob *= FR[i];
      var exp = prob * pop.value, inv = 1 / prob;
      /* laboratoire sombre */
      var bg = ctx.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, "#1a2130"); bg.addColorStop(0.55, "#232b3b"); bg.addColorStop(1, "#141a24"); ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
      /* bandeau : le chiffre-chute */
      var bh0 = mob ? 66 : 58; D.card(ctx, 10, 8, W - 20, bh0, {r: 10, fill: "rgba(255,255,255,.95)", stroke: false});
      D.T(ctx, nn + (nn > 1 ? " loci" : " locus") + " : 1 personne sur " + (inv < 1e9 ? grp(inv) : S.fmt(inv / 1e9, 1) + " milliard") + " a ce profil", 22, 22, {s: 11, w: 700, c: "#5f6b7a", a: "left"});
      var tiny = exp < 0.01, bigTxt = tiny ? "moins de 1" : "≈ " + (exp >= 10 ? grp(exp) : S.fmt(exp, exp >= 1 ? 1 : 2)), wb = D.tw(ctx, bigTxt, 24, 800), col = exp >= 1 ? "#b4432f" : "#24775a";
      D.T(ctx, bigTxt, 22, 8 + bh0 - 19, {s: 24, w: 800, c: col, a: "left"});
      var pre = tiny ? "personne (≈ " + sciT(exp) + ")" : "personne" + (exp >= 2 ? "s ont" : " a") + " ce profil", tail = pre + " sur " + POPN[String(pop.value)];
      if (32 + wb + D.tw(ctx, tail, 12, 800) < W - 20) D.T(ctx, tail, 32 + wb, 8 + bh0 - 18, {s: 12, w: 800, c: "#13233a", a: "left"});
      else { D.T(ctx, pre, 32 + wb, 8 + bh0 - 26, {s: 11, w: 800, c: "#13233a", a: "left"}); D.T(ctx, "sur " + POPN[String(pop.value)], 32 + wb, 8 + bh0 - 12, {s: 11, w: 800, c: "#13233a", a: "left"}); }
      /* table à UV : la zone de gel grandit avec le nombre de loci */
      var gx = W * (mob ? 0.06 : 0.12), gw = W - 2 * gx, gy = bh0 + (mob ? 70 : 56), gelMax = H - gy - (mob ? 130 : 140) - 76, zones = Math.min(8, nn + 1), zh = Math.min(62, (gelMax - 14) / zones), gh = zones * zh + 14;
      var lw = gw / 5, R = mob ? 52 : 58; geo = {gx: gx, gy: gy, lw: lw, zh: zh, zones: zones, R: R};
      D.shadow(ctx, gx + gw / 2, gy + gh + 34, gw * 0.62, 14, 0.5);
      var gbox = ctx.createLinearGradient(gx - 18, 0, gx + gw + 18, 0); gbox.addColorStop(0, "#4b5463"); gbox.addColorStop(0.5, "#5d6676"); gbox.addColorStop(1, "#3c4452"); ctx.fillStyle = gbox; D.rr(ctx, gx - 18, gy - 14, gw + 36, gh + 42, 10); ctx.fill();
      ctx.fillStyle = "#2a303b"; D.rr(ctx, gx - 18, gy + gh + 12, gw + 36, 16, 6); ctx.fill();
      var flick = 0.92 + 0.08 * Math.sin(T * 7) * Math.sin(T * 3.1);
      var guv = ctx.createRadialGradient(gx + gw / 2, gy + gh / 2, 10, gx + gw / 2, gy + gh / 2, gw * 0.8); guv.addColorStop(0, "rgba(120,70,210," + (0.95 * flick) + ")"); guv.addColorStop(1, "rgba(48,22,110," + flick + ")");
      ctx.fillStyle = guv; D.rr(ctx, gx - 6, gy - 6, gw + 12, gh + 14, 6); ctx.fill();
      ctx.fillStyle = "rgba(30,10,60,.55)"; D.rr(ctx, gx, gy, gw, gh, 4); ctx.fill();
      var gl = ctx.createLinearGradient(gx, gy, gx + gw * 0.6, gy + gh); gl.addColorStop(0, "rgba(255,255,255,.12)"); gl.addColorStop(0.4, "rgba(255,255,255,0)"); ctx.fillStyle = gl; ctx.fillRect(gx, gy, gw, gh);
      var excl = [false, false, false, false, false], firstX = [-1, -1, -1, -1, -1];
      for (i = 1; i < 5; i++) for (j = 0; j < nn; j++) if (lanes[i][1][j] !== scene[j]){ excl[i] = true; if (firstX[i] < 0) firstX[i] = j; }
      for (i = 0; i < 5; i++){ var lx = gx + lw * (i + 0.5);
        ctx.fillStyle = "rgba(10,0,25,.8)"; ctx.fillRect(lx - lw * 0.32, gy + 3, lw * 0.64, 5);
        var rowY = mob ? (i % 2 ? gy - 39 : gy - 22) : gy - 23;
        D.T(ctx, i === 0 ? "Scène" : (mob ? "Susp. " : "Suspect ") + lanes[i][0], lx, mob ? gy - 56 : gy - 40, {s: 11, w: 800, c: i === 0 ? "#ffb0a0" : excl[i] ? "#8a95a3" : "#e8f1f7"});
        if (i === 0) D.T(ctx, "trace", lx, rowY, {s: 11, w: 700, c: "#c99a90"});
        else { var txt = excl[i] ? "exclu (L" + (firstX[i] + 1) + ")" : "compatible", tw = D.tw(ctx, txt, 11, 800) + 8;
          D.rr(ctx, lx - tw / 2, rowY - 9, tw, 17, 8.5); ctx.fillStyle = excl[i] ? "rgba(255,255,255,.14)" : "rgba(255,255,255,.88)"; ctx.fill();
          D.T(ctx, txt, lx, rowY, {s: 11, w: 800, c: excl[i] ? "#ffb0a6" : "#1e5a3c"}); }
      }
      var tMig = D.ease((T - mig) / 0.9);
      for (j = 0; j < zones; j++){
        var zy = gy + 12 + j * zh, used = j < nn, all = lanes.map(function(l){ return l[1][j].split("/").map(Number); }), mn = 99, mx = 0;
        all.forEach(function(a){ mn = Math.min(mn, a[0], a[1]); mx = Math.max(mx, a[0], a[1]); }); mn -= 1; mx += 1;
        D.T(ctx, "L" + (j + 1), gx - 8, zy + zh / 2, {s: 11, w: 800, c: used ? "#d9c8ff" : "#7d7898", a: "right"});
        if (j){ ctx.strokeStyle = "rgba(200,170,255,.14)"; ctx.setLineDash([3, 4]); ctx.beginPath(); ctx.moveTo(gx + 4, zy); ctx.lineTo(gx + gw - 4, zy); ctx.stroke(); ctx.setLineDash([]); }
        for (i = 0; i < 5; i++){
          var lx2 = gx + lw * (i + 0.5), al = all[i], bad = used && i > 0 && lanes[i][1][j] !== scene[j], bwid = lw * 0.58;
          if (used) al.forEach(function(a, q){ if (q === 1 && al[1] === al[0]) return;
            var fy = zy + 6 + (mx - a) / (mx - mn) * (zh - 12), yy = j === nn - 1 && T - mig < 0.9 ? gy + 6 + (fy - gy - 6) * tMig : fy;
            ctx.save(); ctx.globalAlpha = used ? 1 : 0.22; ctx.shadowColor = "rgba(255,190,150,.9)"; ctx.shadowBlur = used ? 10 : 0;
            var gbd = ctx.createLinearGradient(0, yy - 2.5, 0, yy + 2.5); gbd.addColorStop(0, "rgba(255,190,150,.7)"); gbd.addColorStop(0.5, "rgba(255,242,228,1)"); gbd.addColorStop(1, "rgba(255,190,150,.7)");
            ctx.fillStyle = gbd; D.rr(ctx, lx2 - bwid / 2, yy - 2.4, bwid, 4.8, 2.4); ctx.fill(); ctx.restore(); });
          if (bad){ ctx.strokeStyle = "#ff6a5a"; ctx.lineWidth = 1.2; D.rr(ctx, lx2 - lw * 0.4, zy + 2, lw * 0.8, zh - 4, 4); ctx.stroke(); }
          else if (used && i > 0) D.T(ctx, "✓", lx2 + bwid / 2 + 6, zy + zh / 2, {s: 11, w: 800, c: "#7fe3a7", a: "left"});
        }
        if (!used){ ctx.fillStyle = "rgba(20,12,40,.55)"; ctx.fillRect(gx + 1, zy + 1, gw - 2, zh - 2); D.tag(ctx, "locus suivant : pas encore analysé", gx + gw / 2, zy + zh / 2, {s: 11, bg: "rgba(40,28,70,.95)", c: "#d9c8ff"}); }
      }
      var span = nn * zh, sy = gy + 12 + ((T * 0.45) % 1) * span; var gsc = ctx.createLinearGradient(0, sy - 10, 0, sy + 10); gsc.addColorStop(0, "rgba(120,255,200,0)"); gsc.addColorStop(0.5, "rgba(120,255,200,.3)"); gsc.addColorStop(1, "rgba(120,255,200,0)"); ctx.fillStyle = gsc; ctx.fillRect(gx + 2, sy - 10, gw - 4, 20);
      /* loupe ×1,3, calée sur une case */
      loupe.zi = Math.min(loupe.zi, zones - 1);
      if (loupe.tour){ loupe.li = (3 + Math.floor(T / 1.8)) % 5; loupe.zi = Math.min(2, nn - 1); }
      if (!loupe.free){ var cc = center(loupe.li, loupe.zi); if (loupe.x < 0){ loupe.x = cc[0]; loupe.y = cc[1]; } loupe.x += (cc[0] - loupe.x) * 0.12; loupe.y += (cc[1] - loupe.y) * 0.12; }
      var zLoc = D.cl(Math.floor((loupe.y - gy - 12) / zh), 0, zones - 1), Z = 1.6, dpr = c.cv.width / W;
      var sy2 = gy + gh + 46, lo = 8 + bh0 + 6 + R, hi = sy2 - 14 - R - 22; if (hi < lo){ lo = hi = (lo + hi) / 2; }
      loupe.y = D.cl(loupe.y, lo, hi);
      D.T(ctx, "Allèles (nombre de répétitions) au locus " + (zLoc + 1) + (zLoc >= nn ? " (pas encore analysé)" : ""), gx - 8, sy2 - 18, {s: 11, w: 800, c: "#b9c4d2", a: "left"});
      for (i = 0; i < 5; i++){ var s2 = lanes[i][1][zLoc], lx4 = gx + lw * (i + 0.5), tw2 = D.tw(ctx, s2, mob ? 11 : 12, 800) + 12;
        ctx.fillStyle = "rgba(255,255,255,.88)"; D.rr(ctx, lx4 - tw2 / 2, sy2 - 9, tw2, 19, 5); ctx.fill(); D.T(ctx, s2, lx4, sy2 + 0.5, {s: mob ? 11 : 12, w: 800, c: i === 0 || s2 === scene[zLoc] || zLoc >= nn ? "#1d2a3a" : "#b4321f", mono: true}); }
      ctx.save(); ctx.beginPath(); ctx.arc(loupe.x, loupe.y, R, 0, 6.2832); ctx.clip();
      try { ctx.drawImage(c.cv, (loupe.x - R / Z) * dpr, (loupe.y - R / Z) * dpr, 2 * R / Z * dpr, 2 * R / Z * dpr, loupe.x - R, loupe.y - R, 2 * R, 2 * R); } catch (e){}
      var gls = ctx.createRadialGradient(loupe.x - R * 0.4, loupe.y - R * 0.5, 2, loupe.x, loupe.y, R); gls.addColorStop(0, "rgba(255,255,255,.22)"); gls.addColorStop(0.5, "rgba(255,255,255,0)"); gls.addColorStop(1, "rgba(0,0,0,.2)"); ctx.fillStyle = gls; ctx.fillRect(loupe.x - R, loupe.y - R, 2 * R, 2 * R);
      ctx.restore();
      var ha = 0.8, hx = loupe.x + Math.cos(ha) * R, hy = loupe.y + Math.sin(ha) * R;
      D.cap(ctx, hx + 4, hy + 4, hx + Math.cos(ha) * 34, hy + Math.sin(ha) * 34, 11, "#1b1f27"); D.cap(ctx, hx + 6, hy + 5, hx + Math.cos(ha) * 32, hy + Math.sin(ha) * 32, 5, "#4a5160");
      ctx.lineWidth = 6; var grim = ctx.createLinearGradient(loupe.x - R, loupe.y - R, loupe.x + R, loupe.y + R); grim.addColorStop(0, "#d9dde3"); grim.addColorStop(0.5, "#7d8694"); grim.addColorStop(1, "#c4cad2"); ctx.strokeStyle = grim; ctx.beginPath(); ctx.arc(loupe.x, loupe.y, R + 2, 0, 6.2832); ctx.stroke();
      /* courbe : personnes attendues au même profil selon le nombre de loci */
      var cy0 = sy2 + 20, curveH = H - cy0 - 8; D.card(ctx, 10, cy0, W - 20, curveH, {r: 10, fill: "rgba(255,255,255,.95)", stroke: false});
      D.T(ctx, "Personnes au même profil (échelle log.)", 20, cy0 + 13, {s: 11, w: 800, c: "#5f6b7a", a: "left"});
      var L = 48, Rr = W - 24, Tt = cy0 + 30, Bb = cy0 + curveH - 20, X = function(v){ return L + (v - 1) / 7 * (Rr - L); }, Y = function(e){ return Bb - (D.cl(e, -5, 6) + 5) / 11 * (Bb - Tt); };
      [[6, "10⁶"], [3, "10³"], [0, "1"], [-3, "10⁻³"]].forEach(function(tk){ ctx.save(); if (tk[0] === 0){ ctx.setLineDash([4, 4]); ctx.strokeStyle = "#24775a"; ctx.lineWidth = 1.2; } else { ctx.strokeStyle = "#e3e7ec"; ctx.lineWidth = 1; } ctx.beginPath(); ctx.moveTo(L, Y(tk[0])); ctx.lineTo(Rr, Y(tk[0])); ctx.stroke(); ctx.restore();
        D.T(ctx, tk[1], L - 6, Y(tk[0]), {s: 11, w: 800, c: tk[0] === 0 ? "#24775a" : "#8a95a3", a: "right"}); });
      D.T(ctx, "1 personne", Rr, Y(0) - 9, {s: 11, w: 800, c: "#24775a", a: "right"});
      D.T(ctx, "1 locus", L, Bb + 11, {s: 11, w: 700, c: "#8a95a3", a: "left"}); D.T(ctx, "8 loci", Rr, Bb + 11, {s: 11, w: 700, c: "#8a95a3", a: "right"});
      ctx.strokeStyle = "#1f4b9e"; ctx.lineWidth = 2.2; ctx.beginPath(); var cp = 1;
      for (i = 1; i <= 8; i++){ cp *= FR[i - 1]; var v = Math.log10(cp * pop.value); if (i === 1) ctx.moveTo(X(i), Y(v)); else ctx.lineTo(X(i), Y(v)); } ctx.stroke();
      S.draw.glow(c, X(nn), Y(Math.log10(exp)), 12, col, 0.45); D.ball(ctx, X(nn), Y(Math.log10(exp)), 5, col);
      var alive = excl.slice(1).filter(function(e){ return !e; }).length;
      ro.set(0, "1 sur " + (inv < 1e9 ? grp(inv) : S.sci(inv, 2))); ro.set(1, exp >= 100 ? grp(exp) : S.sci(exp, 2)); ro.set(2, alive + " sur 4");
      note.set(exp >= 1 ? "Avec " + nn + " marqueur" + (nn > 1 ? "s" : "") + ", on attend encore environ " + (exp >= 100 ? grp(exp) : S.fmt(exp, 1)) + " personne" + (exp >= 2 ? "s" : "") + " au même profil dans la population : une concordance prouve très peu." : "Avec " + nn + " marqueurs, on attend moins d'une coïncidence dans cette population : le profil devient très discriminant (sauf pour des apparentés).", exp >= 1 ? "warn" : "ok");
    }
    k.draw(render);
    var L0 = k.loop(function(dt){ T += dt; render(); });
    L0.play();
  }
});
})();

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

/*B3D-ADD:b6-3d-crispr*/
SFA.sim({
  id:"b6-3d-crispr", ch:"c05", tag:"3D · CRISPR-Cas9",
  titre:"CRISPR-Cas9 : des ciseaux moléculaires guidés par un ARN",
  resume:"Un ARN guide conduit la protéine Cas9 sur une séquence précise de l'ADN, où elle coupe. Teste un bon guide, un mauvais guide, l'absence de PAM et deux types de réparation.",
  but:"Choisis un ARN guide et fais glisser Cas9 le long de l'ADN (ou lance la recherche automatique). Lis l'appariement guide/ADN dans la bande de séquence. Quand le site est reconnu, avance étape par étape : ouverture, coupure, réparation. Glisse pour tourner la vue.",
  aRetenir:"CRISPR-Cas9 est un outil d'édition du génome. L'ARN guide (≈ 20 nucléotides) s'apparie par complémentarité avec la séquence cible de l'ADN ; Cas9 ne coupe que s'il y a une bonne correspondance et la séquence PAM (NGG) juste à côté. Les deux brins sont coupés. La cellule répare : soit de façon approximative (des bases insérées ou perdues, le gène est inactivé), soit en utilisant une matrice d'ADN fournie (le gène est corrigé ou modifié). Les applications vont de la recherche à des thérapies (drépanocytose), avec des questions éthiques importantes.",
  piege:"Cas9 n'est pas un « chercheur de gène » intelligent : c'est la complémentarité de l'ARN guide qui décide de l'endroit. Un guide mal choisi coupe au mauvais endroit ou ne coupe pas, et sans PAM, même un guide parfait ne coupe pas. Couper n'est pas corriger : c'est la réparation qui détermine le résultat.",
  build:function(k, S){
    var B = window.B3D, c = k.canvas(380), cam = B.cam(0.3, 0.3, 8);
    var PRE = "ATCGGA", TGT = "GACCTGAGTCCATGGCTAAC", SUF = "CATTGCA";
    function flip(ch){ return {A:"T", T:"A", G:"C", C:"G"}[ch]; }
    var G2 = TGT.split(""); [11, 13, 15, 17].forEach(function(i){ G2[i] = flip(G2[i]); });
    var GUIDES = {g1:TGT, g2:G2.join(""), g3:"TTGACCGATACGGTCAGTCA"};
    var gsel = k.select("ARN guide", [["g1","Guide 1 : complémentaire du gène cible"],["g2","Guide 2 : 4 erreurs dans le « germe »"],["g3","Guide 3 : vise un autre gène"]], "g1", function(){ reset(false); });
    var pam = k.toggle("Séquence PAM (NGG) présente à côté de la cible", true, function(){ reset(false); });
    var rep = k.seg("Réparation", [["nhej","Approximative (NHEJ)"],["hdr","Avec matrice (HDR)"]], "nhej");
    var pos = k.slider("Position de Cas9 sur l'ADN", 0, 13, 1, 0, "pb", function(){ if (stage > 0) reset(false); auto = false; });
    var rot = k.toggle("Rotation automatique", false, function(v){ cam.auto = v; });
    k.button("Étape suivante", function(){ nextStage(); }, true);
    k.button("Chercher automatiquement", function(){ reset(false); pos.set(0); auto = true; });
    k.button("Recommencer", function(){ reset(true); });
    var ro = k.readouts(["Appariement guide / ADN", "PAM (NGG)", "Étape", "Résultat"]);
    var nt = k.note("", "");
    cam.auto = false;
    var stage = 0, auto = false, tick = 0, T = 0, ins = ["A", "C"], gap = 0, scis = 0;
    function genome(){ return PRE + TGT + (pam.value ? "TGG" : "TCA") + SUF; }
    function eval1(p){ var g = GUIDES[gsel.value], gn = genome(), m = 0, seed = true, j; for (j = 0; j < 20; j++){ if (g[j] === gn[p + j]) m++; else if (j >= 10) seed = false; } var pm = gn[p + 21] === "G" && gn[p + 22] === "G"; return {m:m, seed:seed, pam:pm, ok:m >= 18 && seed && pm}; }
    function reset(full){ stage = 0; gap = 0; if (full){ pos.set(0); auto = false; } ins = [["A", "C", "G", "T"][Math.floor(Math.random() * 4)], ["A", "C", "G", "T"][Math.floor(Math.random() * 4)]]; }
    function nextStage(){ var e = eval1(pos.value); if (stage === 0){ if (e.ok) stage = 1; else { auto = false; blocked = true; } } else if (stage < 3) stage++; }
    var blocked = false;
    var BASEC = {A:B.hex("#2e9e5b"), T:B.hex("#d64545"), G:B.hex("#2563eb"), C:B.hex("#e0a100")};
    B.drag(c, cam, function(){ render(); });
    function step(dt){
      T += dt;
      if (stage >= 2) gap += ((stage === 2 ? 0.34 : 0.0) - gap) * Math.min(1, dt * 3);
      if (auto && stage === 0){ tick += dt; if (tick > 0.55){ tick = 0; var e = eval1(pos.value); if (e.ok){ auto = false; stage = 1; } else if (pos.value < 13) pos.set(pos.value + 1); else auto = false; } }
    }
    function render(){
      B.background(c);
      var gn = genome(), N = gn.length, DX = 0.14, p = pos.value, sc = B.scene(c, cam, Math.min(c.W / 6.4, c.H / 3.2), 4);
      var cutIdx = p + 16, R = 0.28, e = eval1(p);
      var xs = function(i){ var x = (i - (N - 1) / 2) * DX; if (stage >= 2){ var gp = (stage === 2 ? 0.2 : 0.0); x += (i <= cutIdx ? -gp : gp); if (stage === 3) x += (i <= cutIdx ? -0.09 : 0.09); } return x; };
      var OPEN = stage >= 1 && stage <= 2;
      var prev1 = null, prev2 = null;
      for (var i = 0; i < N; i++){
        var a = i * 0.628 + T * 0.4, x = xs(i), op = OPEN && i >= p && i < p + 20 ? 0.33 : 0;
        var q1 = [x, R * Math.cos(a), R * Math.sin(a)], q2 = [x, -R * Math.cos(a) + op * 0.0 + (op ? 0.0 : 0), -R * Math.sin(a)];
        if (op){ q2 = [x, -R * Math.cos(a) + 0.25, -R * Math.sin(a) + 0.15]; }
        if (prev1 && !(stage >= 2 && i === cutIdx + 1)){ sc.tube(prev1, q1, 0.03, B.hex("#1e3f8f")); sc.tube(prev2, q2, 0.03, B.hex("#1e3f8f")); }
        sc.sphere(q1, 0.055, B.hex("#1e3f8f")); sc.sphere(q2, 0.055, B.hex("#1e3f8f"));
        var b1 = gn[i], b2 = flip(b1), mid = [(q1[0] + q2[0]) / 2, (q1[1] + q2[1]) / 2, (q1[2] + q2[2]) / 2];
        if (!op){ sc.tube(q1, mid, 0.025, BASEC[b1]); sc.tube(q2, mid, 0.025, BASEC[b2]); }
        else { sc.tube(q1, [q1[0], q1[1] * 0.5, q1[2] * 0.5], 0.025, BASEC[b1]); }
        prev1 = q1; prev2 = q2;
      }
      /* bases insérées / matrice */
      if (stage === 3){ var xm = xs(cutIdx) + 0.07; for (var j = 0; j < 2; j++){ var xx = xm + j * 0.07 * 1.0, aa = (cutIdx + 1 + j) * 0.628 + T * 0.4; var s1 = [xx, R * Math.cos(aa), R * Math.sin(aa)], s2 = [xx, -R * Math.cos(aa), -R * Math.sin(aa)];
        var col = rep.value === "hdr" ? B.hex("#16a34a") : B.hex("#f97316"); sc.sphere(s1, 0.055, col); sc.sphere(s2, 0.055, col); sc.tube(s1, s2, 0.03, col); } }
      /* Cas9 + ARN guide */
      var xc = (p + 9.5 - (N - 1) / 2) * DX, hov = stage === 0 ? 0.62 : 0.5;
      sc.sphere([xc - 0.2, hov + 0.45, 0.0], 0.62, B.hex("#60a5fa"), 0.42, "#1d4ed8"); sc.sphere([xc + 0.35, hov + 0.35, 0.05], 0.5, B.hex("#94a3b8"), 0.45, "#475569");
      sc.label([xc, hov + 1.25, 0], "Cas9", "#1d4ed8", 12, 0, 0);
      for (var g = 0; g < 20; g++){ var gx = (p + g - (N - 1) / 2) * DX, gy = (stage >= 1 ? 0.0 : hov - 0.1) + (stage >= 1 ? 0.0 : 0.04 * Math.sin(g)), mt = GUIDES[gsel.value][g] === gn[p + g];
        if (stage >= 1){ gx = xs(p + g); var aa2 = (p + g) * 0.628 + T * 0.4; sc.sphere([gx, 0.06 + 0.0, 0.05], 0.05, B.hex("#f97316")); }
        else sc.sphere([gx, hov - 0.12, 0.1 * Math.sin(g * 0.6)], 0.05, mt ? B.hex("#f97316") : B.hex("#b45309")); }
      if (stage === 2) sc.label([xs(cutIdx) , 0.62, 0], "coupure", "#b91c1c", 12, 0, 0);
      if (stage === 3) sc.label([xs(cutIdx), 0.62, 0], rep.value === "hdr" ? "séquence corrigée" : "bases insérées", rep.value === "hdr" ? "#15803d" : "#c2410c", 11, 0, 0);
      sc.flush(); B.hint(c);
      /* bande de séquence en 2D */
      var ctx = c.ctx, cw = Math.min(11, (c.W - 70) / N), x0 = 62, y0 = c.H - 62; ctx.save(); ctx.font = "700 " + Math.max(8, cw - 1) + "px 'JetBrains Mono',monospace"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.fillStyle = "#475569"; ctx.textAlign = "right"; ctx.font = "700 10px Mulish,system-ui,sans-serif"; ctx.fillText("ADN 5'→3'", x0 - 6, y0); ctx.fillText("ARN guide", x0 - 6, y0 + 28); ctx.textAlign = "center"; ctx.font = "700 " + Math.max(8, cw - 1) + "px 'JetBrains Mono',monospace";
      for (var i2 = 0; i2 < N; i2++){ var inT = i2 >= p && i2 < p + 20, inP = i2 >= p + 20 && i2 < p + 23, cx2 = x0 + i2 * cw + cw / 2;
        if (inT){ ctx.fillStyle = "rgba(249,115,22,.18)"; ctx.fillRect(x0 + i2 * cw, y0 - 9, cw, 18); }
        if (inP){ ctx.fillStyle = e.pam ? "rgba(22,163,74,.3)" : "rgba(220,38,38,.25)"; ctx.fillRect(x0 + i2 * cw, y0 - 9, cw, 18); }
        ctx.fillStyle = "#0f1b2d"; ctx.fillText(gn[i2], cx2, y0);
        if (inT){ var gch = GUIDES[gsel.value][i2 - p], ok = gch === gn[i2]; ctx.fillStyle = ok ? "#16a34a" : "#dc2626"; ctx.fillText(ok ? "|" : "×", cx2, y0 + 14); ctx.fillStyle = "#0f1b2d"; ctx.fillText(gch === "T" ? "U" : gch, cx2, y0 + 28); } }
      ctx.fillStyle = e.pam ? "#15803d" : "#b91c1c"; ctx.textAlign = "left"; ctx.font = "700 10px Mulish,system-ui,sans-serif"; ctx.fillText(e.pam ? "PAM NGG ✓" : "pas de PAM", x0 + (p + 20) * cw, y0 - 16); ctx.restore();
      ro.set(0, e.m + " / 20" + (e.seed ? "" : " (germe ✗)")); ro.set(1, e.pam ? "oui" : "non"); ro.set(2, ["Recherche", "Ouverture de l'ADN", "Coupure", "Réparation"][stage]);
      ro.set(3, stage < 3 ? "—" : (rep.value === "hdr" ? "gène corrigé" : "gène inactivé"));
      var msg, kind = "";
      if (stage === 0){ if (blocked && !e.ok){ msg = !e.pam ? "Pas de PAM (NGG) : Cas9 ne s'attache pas, même si le guide correspond. Elle se détache et continue de chercher." : (!e.seed || e.m < 18 ? "L'ARN guide ne s'apparie pas assez avec l'ADN (" + e.m + "/20, germe " + (e.seed ? "bon" : "non conforme") + ") : pas d'ouverture, pas de coupure." : "Pas de coupure ici."); kind = "warn"; }
        else msg = e.ok ? "Correspondance parfaite et PAM présente : Cas9 peut se fixer. Clique sur « Étape suivante »." : "Cas9 glisse le long de l'ADN en testant les séquences voisines de PAM. Ici : " + e.m + "/20 appariés" + (e.pam ? "" : ", pas de PAM") + ". Déplace-la ou lance la recherche automatique."; }
      else if (stage === 1) msg = "L'ARN guide s'apparie avec 20 bases de l'ADN, qui s'ouvre localement. Cas9 vérifie la correspondance avant de couper.";
      else if (stage === 2) msg = "Cas9 coupe les deux brins, environ 3 bases avant la PAM : cassure double-brin.";
      else msg = rep.value === "hdr" ? "Réparation avec une matrice d'ADN fournie par l'expérimentateur : la séquence voulue (vert) est copiée. Le gène est corrigé ou modifié de façon précise." : "Réparation approximative (NHEJ) : la cellule recolle les extrémités mais des bases sont ajoutées ou perdues (orange). Le gène est décalé, donc inactivé (« knock-out »).";
      if (stage > 0) blocked = false;
      nt.set(msg, stage === 3 ? "ok" : kind);
    }
    k.draw(render);
    var L = k.loop(function(dt){ B.spin(cam, dt, 0.25); step(dt); render(); });
    L.play();
  }
});
/*B3D-ADD-END:b6-3d-crispr*/
