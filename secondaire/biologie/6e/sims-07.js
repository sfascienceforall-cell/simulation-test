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
/* Chapitre 7 · Spéciation, preuves de l'évolution et phylogénie */
(function(){
var B = window.B6;

/* ---------- arbre phylogénétique ---------- */
var CHARS = ["mâchoires", "quatre membres", "amnios", "deux fenêtres temporales", "plumes", "poils et glandes mammaires"];
function node(name, ch, kids, chr){ return {name: name, ch: ch, kids: kids || null, chr: chr}; }
function makeTree(){
  return node("racine", null, [
    node("Lamproie", null, null, null),
    node("N2", 0, [node("Truite", null, null, null), node("N3", 1, [node("Grenouille", null, null, null), node("N4", 2, [node("Souris", 5, null, null), node("N5", 3, [node("Lézard", null, null, null), node("Pigeon", 4, null, null)])])])])
  ]);
}

/* <v8 b6-c07-arbre> */
(function(){
var D = SFA.LX8;
/* refonte vague 8 (31/12/2026) : l'arbre de six vertébrés se construit caractère par caractère, puis on fait tourner ses branches comme un mobile */
/* animaux de profil, tournés vers la droite, dans une boîte de 1 × 0,76 centrée en (0, 0) ; couleurs posées telles quelles (nuit comprise) */
function bete(ctx, q, x, y, s){ D.raw(ctx, function(){ ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineCap = "round"; ctx.lineJoin = "round";
    var dk = D.dk(ctx), E = function(a, b, rx, ry, col, r){ ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(a, b, rx, ry, r || 0, 0, 6.2832); ctx.fill(); };
    /* tracé : [x, y] départ, puis courbes de 6 nombres ou droites de 2 */
    var F = function(P, col, ferme){ ctx.beginPath(); P.forEach(function(p, i){ if (!i) ctx.moveTo(p[0], p[1]); else if (p.length === 2) ctx.lineTo(p[0], p[1]); else ctx.bezierCurveTo(p[0], p[1], p[2], p[3], p[4], p[5]); }); if (ferme !== 0) ctx.closePath(); if (col){ ctx.fillStyle = col; ctx.fill(); } };
    var T = function(P, col, w){ F(P, null, 0); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.stroke(); }, G = function(y0, y1, st){ return D.lin(ctx, 0, y0, 0, y1, st); };
    var oeil = function(a, b, r, iris){ E(a, b, r, r, iris || "#1a1512"); if (iris) E(a, b, r * 0.58, r * 0.62, "#120d0a"); E(a + r * 0.28, b - r * 0.34, r * 0.28, r * 0.28, "rgba(255,255,255,.95)"); };
    /* corps en ruban : axe P(u) et demi-largeur w(u), de la queue (0) à la tête (1) */
    var ruban = function(P, w, col, a, b){ var i, n = 44, A = [], B = []; for (i = 0; i <= n; i++){ var u = i / n, p = P(u), z = P(Math.min(1, u + 0.01)), o = P(Math.max(0, u - 0.01)), t = Math.atan2(z[1] - o[1], z[0] - o[0]), d = w(u); A.push([p[0] + Math.sin(t) * d * (a == null ? 1 : a), p[1] - Math.cos(t) * d * (a == null ? 1 : a)]); B.push([p[0] - Math.sin(t) * d * (b == null ? 1 : b), p[1] + Math.cos(t) * d * (b == null ? 1 : b)]); } ctx.beginPath(); A.concat(B.reverse()).forEach(function(p, i){ if (i) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); };
    if (q === 0){ /* lamproie : corps d'anguille, bouche ronde sans mâchoires, sept orifices branchiaux */
      var P0 = function(u){ return [-0.47 + 0.86 * u, 0.02 - 0.17 * Math.sin(u * 5.6 - 0.35) * (1 - 0.35 * u)]; }, w0 = function(u){ return u < 0.12 ? 0.012 + 0.26 * u : u < 0.75 ? 0.043 + (u - 0.12) * 0.05 : 0.075; };
      ruban(function(u){ var p = P0(0.02 + u * 0.36); return p; }, function(u){ return 0.05 + 0.05 * Math.sin(u * 3.14); }, "#8a9a86", 1.1, 0.2); ruban(function(u){ return P0(0.46 + u * 0.18); }, function(u){ return 0.07 + 0.045 * Math.sin(u * 3.14); }, "#8a9a86", 1, 0);
      ruban(P0, w0, "#5e6f63"); ruban(P0, w0, "#c9cdb4", -0.25, 1); ruban(P0, function(u){ return w0(u) * 0.55; }, "#74857a", 0.9, 0.35);
      for (var i = 0; i < 7; i++){ var p0 = P0(0.72 + i * 0.026); E(p0[0], p0[1] + 0.008, 0.0085, 0.011, "#2c3830"); } var pe = P0(0.935); oeil(pe[0], pe[1] - 0.02, 0.021, "#d8c98c");
      var pt = P0(1); E(pt[0] + 0.012, pt[1] + 0.006, 0.05, 0.094, "#4d5b51", 0.35); E(pt[0] + 0.022, pt[1] + 0.01, 0.036, 0.075, "#b86f62", 0.35); E(pt[0] + 0.026, pt[1] + 0.011, 0.016, 0.034, "#5c2620", 0.35); for (i = 0; i < 8; i++){ var an = i * 0.785; E(pt[0] + 0.024 + Math.cos(an) * 0.025, pt[1] + 0.01 + Math.sin(an) * 0.054, 0.006, 0.008, "#f3e6c8"); } }
    if (q === 1){ /* truite */
      var gn = "#7e8f5e"; F([[-0.33, 0], [-0.4, -0.05, -0.45, -0.13, -0.49, -0.17], [-0.47, -0.05, -0.46, 0.04, -0.49, 0.17], [-0.44, 0.12, -0.38, 0.06, -0.33, 0.02]], "#a07c4a"); F([[-0.02, -0.15], [0, -0.25, 0.06, -0.27, 0.1, -0.27], [0.12, -0.22, 0.16, -0.18, 0.2, -0.14]], gn); F([[-0.27, -0.09], [-0.28, -0.14, -0.25, -0.15, -0.22, -0.14], [-0.2, -0.09]], "#c0663a");
      F([[-0.06, 0.13], [-0.07, 0.2, -0.04, 0.23, 0, 0.24], [0.02, 0.19, 0.05, 0.16, 0.06, 0.13]], "#c98a52"); F([[-0.25, 0.09], [-0.27, 0.15, -0.24, 0.18, -0.2, 0.2], [-0.19, 0.15, -0.16, 0.12, -0.13, 0.11]], "#c98a52");
      var ct = [[-0.35, -0.035], [-0.2, -0.13, -0.02, -0.17, 0.12, -0.165], [0.28, -0.155, 0.4, -0.09, 0.47, 0], [0.47, 0.03, 0.44, 0.045, 0.42, 0.055], [0.32, 0.13, 0.18, 0.165, 0.06, 0.16], [-0.1, 0.155, -0.24, 0.1, -0.35, 0.04]]; F(ct, G(-0.17, 0.17, [[0, "#6f7f4e"], [0.38, "#a9a866"], [0.55, "#e0b48d"], [0.72, "#ecdcb4"], [1, "#f4ecd2"]]));
      [[-0.22, -0.05], [-0.13, -0.085], [-0.1, -0.02], [-0.02, -0.09], [0.02, -0.03], [0.08, -0.11], [0.12, -0.05], [0.19, -0.1], [-0.27, 0], [-0.17, 0.02], [0.33, -0.075]].forEach(function(z){ E(z[0], z[1], 0.012, 0.012, "#3c4228"); }); [[-0.06, 0.03], [0.05, 0.035], [0.14, 0.02], [-0.19, 0.05]].forEach(function(z){ E(z[0], z[1], 0.012, 0.012, "#c4472e"); });
      T([[0.25, -0.125], [0.2, -0.05, 0.2, 0.05, 0.255, 0.125]], "rgba(70,60,30,.6)", 0.013); F([[0.2, 0.05], [0.13, 0.06, 0.09, 0.1, 0.07, 0.13], [0.13, 0.14, 0.18, 0.12, 0.21, 0.09]], "#d39a5e"); T([[0.455, 0.022], [0.41, 0.028, 0.39, 0.04, 0.37, 0.05]], "#5a4a2c", 0.013); oeil(0.355, -0.03, 0.026, "#dcb552"); }
    if (q === 2){ /* grenouille assise */
      var v1 = "#4f9a45", v2 = "#3a7a37"; F([[-0.33, 0.2], [-0.4, 0.06, -0.24, -0.1, -0.03, -0.2], [0.04, -0.235, 0.12, -0.24, 0.2, -0.22], [0.3, -0.2, 0.41, -0.13, 0.42, -0.065], [0.42, -0.01, 0.35, 0.02, 0.29, 0.04], [0.27, 0.12, 0.2, 0.2, 0.1, 0.245], [-0.05, 0.27, -0.24, 0.28, -0.33, 0.2]], G(-0.24, 0.26, [[0, "#6db859"], [0.5, v1], [1, "#437f3c"]]));
      F([[0.42, -0.055], [0.41, -0.005, 0.35, 0.02, 0.29, 0.04], [0.27, 0.12, 0.2, 0.2, 0.1, 0.245], [0.05, 0.18, 0.12, 0.05, 0.22, 0], [0.28, -0.03, 0.36, -0.035, 0.42, -0.055]], "#dfe6b0"); T([[0.415, -0.06], [0.34, -0.03, 0.26, -0.03, 0.2, -0.05]], "#2d5a2a", 0.013);
      T([[0.17, 0.12], [0.22, 0.17, 0.2, 0.22, 0.2, 0.28]], v2, 0.062); T([[0.18, 0.3], [0.24, 0.3, 0.27, 0.305, 0.31, 0.315]], v2, 0.034); T([[0.2, 0.3], [0.23, 0.325, 0.24, 0.335, 0.26, 0.345]], v2, 0.028);
      F([[-0.35, 0.15], [-0.36, -0.02, -0.16, -0.06, -0.03, 0.05], [0.06, 0.13, 0.02, 0.24, -0.09, 0.26], [-0.22, 0.29, -0.34, 0.27, -0.35, 0.15]], G(-0.05, 0.28, [[0, "#62ad50"], [1, v2]])); T([[-0.3, 0.27], [-0.16, 0.3, -0.02, 0.29, 0.06, 0.3]], v2, 0.06); T([[0.04, 0.3], [0.09, 0.305, 0.11, 0.32, 0.14, 0.33]], v2, 0.03); T([[-0.29, 0.09], [-0.24, 0.02, -0.12, 0.02, -0.05, 0.09]], "rgba(30,70,30,.45)", 0.014);
      [[-0.18, 0.06, 0.03], [-0.08, 0.15, 0.024], [-0.24, 0.17, 0.026], [0.02, -0.12, 0.026], [-0.1, -0.09, 0.022]].forEach(function(z){ E(z[0], z[1], z[2], z[2] * 0.72, "rgba(38,82,36,.6)"); }); E(0.21, -0.205, 0.068, 0.066, v1); oeil(0.222, -0.21, 0.047, "#e3b83e"); E(0.125, -0.095, 0.036, 0.04, "#7fae4e"); E(0.125, -0.095, 0.02, 0.023, "#4d7f3c"); E(0.385, -0.115, 0.008, 0.007, "#24451f"); }
    if (q === 3){ /* souris */
      var g1 = "#8d8078"; T([[-0.3, 0.2], [-0.42, 0.24, -0.5, 0.14, -0.44, 0.02], [-0.4, -0.06, -0.46, -0.13, -0.49, -0.13]], "#cf9d92", 0.026); F([[-0.34, 0.2], [-0.38, 0, -0.2, -0.17, 0.02, -0.14], [0.08, -0.17, 0.16, -0.19, 0.23, -0.14], [0.33, -0.08, 0.42, 0.01, 0.46, 0.065], [0.47, 0.09, 0.44, 0.105, 0.4, 0.11], [0.32, 0.135, 0.25, 0.14, 0.2, 0.17], [0.14, 0.25, -0.02, 0.265, -0.14, 0.26], [-0.25, 0.26, -0.33, 0.26, -0.34, 0.2]], G(-0.18, 0.26, [[0, "#a3968c"], [0.55, g1], [1, "#c9beb2"]]));
      E(0.215, -0.17, 0.066, 0.08, "#7a6d66", 0.3); E(0.1, -0.165, 0.092, 0.108, "#8a7d75", -0.15); E(0.106, -0.158, 0.062, 0.078, "#dfaea4", -0.15); T([[-0.27, 0.22], [-0.28, 0.08, -0.12, 0.03, -0.05, 0.14]], "rgba(70,58,52,.35)", 0.016); T([[-0.2, 0.275], [-0.14, 0.285, -0.08, 0.285, -0.03, 0.28]], "#d9a399", 0.034); T([[0.13, 0.215], [0.16, 0.25, 0.18, 0.265, 0.22, 0.27]], "#d9a399", 0.03); oeil(0.3, -0.03, 0.026); E(0.462, 0.07, 0.019, 0.016, "#c9766c"); T([[0.41, 0.07], [0.38, 0.03, 0.33, 0, 0.26, 0.02]], dk ? "rgba(230,235,245,.6)" : "rgba(50,40,36,.5)", 0.007); T([[0.41, 0.08], [0.37, 0.07, 0.31, 0.07, 0.26, 0.09]], dk ? "rgba(230,235,245,.6)" : "rgba(50,40,36,.5)", 0.007); T([[0.41, 0.09], [0.38, 0.12, 0.34, 0.15, 0.3, 0.16]], dk ? "rgba(230,235,245,.6)" : "rgba(50,40,36,.5)", 0.007); }
    if (q === 4){ /* lézard */
      var P4 = function(u){ return [-0.49 + 0.86 * u, u < 0.5 ? 0.16 - 0.1 * Math.sin((0.5 - u) * 5.4) * (0.5 - u) * 2.2 : 0.16 - (u - 0.5) * (u - 0.5) * 0.92]; }, w4 = function(u){ return u < 0.5 ? 0.006 + 0.11 * u : 0.061 + 0.03 * Math.sin((u - 0.5) * 5.4) - (u > 0.78 ? (u - 0.78) * 0.17 : 0); }, pc = "#8c7434";
      T([[0.14, 0.13], [0.21, 0.13, 0.25, 0.17, 0.24, 0.27]], "#74602b", 0.04); T([[-0.08, 0.17], [-0.02, 0.17, 0.01, 0.2, -0.01, 0.28]], "#74602b", 0.044); ruban(P4, w4, "#a48a42"); ruban(P4, w4, "#e2d49c", -0.35, 1); ruban(P4, function(u){ return w4(u) * 0.5; }, "#7d9a45", 1.1, -0.1);
      for (var j = 0; j < 13; j++){ var pj = P4(0.3 + j * 0.043); E(pj[0], pj[1] - w4(0.3 + j * 0.043) * 0.12, 0.012, 0.009, "#4d4a22"); }
      F([[0.3, -0.045], [0.34, -0.075, 0.4, -0.075, 0.44, -0.045], [0.48, -0.02, 0.5, 0.005, 0.495, 0.022], [0.46, 0.045, 0.38, 0.075, 0.31, 0.085], [0.27, 0.06, 0.27, -0.01, 0.3, -0.045]], G(-0.07, 0.08, [[0, "#8da34a"], [0.55, "#a48a42"], [1, "#e2d49c"]])); T([[0.49, 0.02], [0.44, 0.025, 0.4, 0.035, 0.36, 0.035]], "#54431d", 0.011); oeil(0.4, -0.025, 0.02, "#e6b84a"); E(0.325, 0.012, 0.013, 0.018, "#5b4a22");
      T([[0.1, 0.16], [0.05, 0.2, 0.05, 0.24, 0.09, 0.29]], pc, 0.046); T([[-0.14, 0.18], [-0.22, 0.17, -0.25, 0.22, -0.17, 0.29]], pc, 0.05); [[0.09, 0.295], [-0.17, 0.295], [0.24, 0.275], [-0.01, 0.285]].forEach(function(z){ T([z, [z[0] + 0.055, z[1] + 0.012]], pc, 0.018); T([z, [z[0] + 0.045, z[1] - 0.012]], pc, 0.014); T([z, [z[0] + 0.028, z[1] + 0.026]], pc, 0.014); }); }
    if (q === 5){ /* pigeon */
      T([[0.02, 0.2], [0.02, 0.32]], "#c4574f", 0.026); T([[0.1, 0.19], [0.1, 0.32]], "#c4574f", 0.026); [0.02, 0.1].forEach(function(z){ T([[z - 0.03, 0.332], [z, 0.32], [z + 0.06, 0.332]], "#c4574f", 0.018); });
      F([[-0.24, 0.05], [-0.34, 0.1, -0.44, 0.17, -0.49, 0.22], [-0.44, 0.26, -0.33, 0.22, -0.2, 0.17]], "#5c6b80"); F([[-0.27, 0.07], [-0.22, -0.08, -0.04, -0.14, 0.08, -0.16], [0.13, -0.19, 0.16, -0.23, 0.17, -0.27], [0.19, -0.34, 0.27, -0.365, 0.325, -0.33], [0.36, -0.3, 0.365, -0.26, 0.35, -0.23], [0.33, -0.17, 0.35, -0.06, 0.31, 0.04], [0.26, 0.16, 0.12, 0.225, 0, 0.215], [-0.12, 0.21, -0.22, 0.17, -0.27, 0.07]], G(-0.36, 0.22, [[0, "#7288a5"], [0.4, "#8295ae"], [1, "#a9b6c8"]]));
      ctx.save(); F([[0.165, -0.26], [0.2, -0.22, 0.3, -0.22, 0.352, -0.235], [0.33, -0.17, 0.35, -0.09, 0.325, 0], [0.24, 0.02, 0.12, -0.05, 0.07, -0.155], [0.13, -0.19, 0.155, -0.22, 0.165, -0.26]], D.lin(ctx, 0.08, -0.2, 0.33, -0.02, [[0, "#3f8a72"], [0.5, "#5c7f8e"], [1, "#8a5c94"]])); ctx.restore();
      F([[0.14, -0.04], [0.02, -0.12, -0.12, -0.07, -0.22, 0.02], [-0.3, 0.09, -0.37, 0.14, -0.42, 0.185], [-0.28, 0.19, -0.05, 0.19, 0.07, 0.12], [0.14, 0.08, 0.17, 0.01, 0.14, -0.04]], G(-0.1, 0.19, [[0, "#b9c4d3"], [1, "#93a3b9"]])); T([[-0.06, -0.035], [-0.08, 0.04, -0.05, 0.1, -0.02, 0.145]], "#3e4a5c", 0.034); T([[-0.17, 0.02], [-0.18, 0.08, -0.15, 0.13, -0.12, 0.165]], "#3e4a5c", 0.032); T([[-0.42, 0.185], [-0.34, 0.165, -0.28, 0.15, -0.23, 0.12]], "#4b586c", 0.028);
      F([[0.345, -0.29], [0.39, -0.285, 0.42, -0.265, 0.43, -0.245], [0.4, -0.245, 0.37, -0.25, 0.35, -0.25]], "#4a4650"); E(0.362, -0.288, 0.019, 0.013, "#f0ece6", 0.3); oeil(0.29, -0.29, 0.021, "#e0702c"); }
    ctx.restore(); }); }
/* données : six vertébrés, caractères dérivés, arbre (nœuds 0 à 4, de la racine vers les branches) */
var BN = ["Lamproie", "Truite", "Grenouille", "Souris", "Lézard", "Pigeon"], BL = ["la lamproie", "la truite", "la grenouille", "la souris", "le lézard", "le pigeon"], DE = ["de la lamproie", "de la truite", "de la grenouille", "de la souris", "du lézard", "du pigeon"], NB = 6;
/* [nom, noms sur deux lignes, couleur, animaux qui le possèdent] : les quatre premiers sont partagés, les deux derniers propres à une espèce */
var CAR = [["mâchoires", ["mâchoires"], "#1a5fa8", [1, 2, 3, 4, 5]], ["quatre membres", ["quatre", "membres"], "#0f7a5c", [2, 3, 4, 5]], ["amnios", ["amnios"], "#c77410", [3, 4, 5]], ["2 fenêtres temporales", ["2 fenêtres", "temporales"], "#6236c4", [4, 5]], ["plumes", ["plumes"], "#b0317f", [5]], ["poils", ["poils"], "#8a5a2b", [3]]];
var KID = [[0, "n1"], [1, "n2"], [2, "n3"], [3, "n4"], [5, 4]];   /* nœud → deux enfants : animal (nombre) ou nœud */
function fils(n, fl){ var z = KID[n]; return fl[n] ? [z[1], z[0]] : z; }
function num(z){ return typeof z === "string" ? +z.slice(1) : -1; }
function feuilles(n, fl){ var o = []; fils(n, fl || [0, 0, 0, 0, 0]).forEach(function(z){ if (typeof z === "string") o = o.concat(feuilles(num(z), fl)); else o.push(z); }); return o; }
/* abscisses (en rang de feuille, 0 à 5) des animaux et des nœuds pour une présentation donnée */
function places(fl){ var a = [], n = [], r = 0; (function f(i){ var x = fils(i, fl).map(function(z){ if (typeof z === "string") return f(num(z)); a[z] = r++; return a[z]; }); return (n[i] = (x[0] + x[1]) / 2); })(0); return {a: a, n: n}; }
/* tourner la branche d'un nœud d'un demi-tour : tout ce qu'elle porte se retourne */
function tourner(fl, n){ var o = fl.slice(); for (var i = n; i < 5; i++) o[i] = 1 - o[i]; return o; }
function ancetre(a, b){ var n = 0; for (var i = 0; i < 5; i++){ var f = feuilles(i); if (f.indexOf(a) >= 0 && f.indexOf(b) >= 0) n = i; } return n; }
SFA.sim({
  id: "b6-c07-arbre", ch: "c07", tag: "Classique",
  titre: "Arbre phylogénétique : qui est le plus proche de qui ?",
  resume: "L'arbre de six vertébrés se construit caractère par caractère ; fais tourner une branche : le dessin change, pas la parenté.",
  but: "Un caractère dérivé partagé est hérité d'un même ancêtre : il réunit une branche. Règle le nombre de caractères pris en compte, touche deux animaux pour trouver leur dernier ancêtre commun, puis touche un nœud (ou glisse-le de côté) pour faire tourner sa branche.",
  aRetenir: "La parenté se lit aux nœuds, pas à la distance entre les animaux sur le dessin : deux espèces sont d'autant plus proches que leur dernier ancêtre commun est récent, et ce sont elles qui partagent le plus de caractères dérivés. Un groupe monophylétique réunit un ancêtre et tous ses descendants. Faire tourner une branche autour d'un nœud ne change rien à la parenté.",
  piege: "Un arbre n'est ni une échelle, ni un classement du plus « primitif » au plus « évolué » : toutes les espèces actuelles sont au même niveau. Un caractère présent chez une seule espèce (plumes, poils) n'établit aucune parenté dans cet arbre. Et les « reptiles » sans les oiseaux ne forment pas un groupe monophylétique : le lézard est plus proche du pigeon que de la souris.",
  build: function(k, S){
    var VH = 610, c = k.canvas(VH, {studio: true}), V = D.view(c, VH), tick = D.clock(), G = {}, TF = 27, ZE = [0, 0, 0, 0, 0];
    var st = {nc: 4, fl: ZE, rot: null, sel: [4, 5], T: 0, un: 1, ch: 1, qui: 0};
    var cs = k.slider("Caractères partagés pris en compte", 0, 4, 1, 4, "", function(v){ stop(); cs.set(v); st.nc = v; });
    var L0 = BN.map(function(n, i){ return [i, n]; }), s1 = k.select("Animal 1", L0, 4, function(v){ v = +v; stop(); pick(v, v === st.sel[1] ? st.sel[0] : st.sel[1]); }), s2 = k.select("Animal 2", L0, 5, function(v){ v = +v; stop(); pick(v === st.sel[0] ? (st.sel[1] == null ? (v + 1) % 6 : st.sel[1]) : st.sel[0], v); });
    k.button("Tourner une branche au hasard", function(){ stop(); lance(Math.floor(Math.random() * 5)); }, true);
    k.button("Remettre le dessin de départ", function(){ stop(); st.fl = ZE; st.rot = null; });
    var demo = D.demo(k, start), ro = k.readouts(["Caractères dérivés partagés", "Descendants de leur dernier ancêtre commun", "Plus proche parent de l'animal 1"]), nt = D.note(k);
    function pick(a, b){ st.sel = b == null ? [a] : [a, b]; s1.set(a); if (b != null) s2.set(b); }
    function stop(){ if (!demo.on) return; demo.stop(); if (st.rot){ st.fl = st.rot.u > 0.5 ? tourner(st.fl, st.rot.n) : st.fl; st.rot = null; } st.nc = 4; cs.set(4); st.un = 1; st.ch = 1; st.qui = 0; pick(4, 5); }
    function lance(n){ if (st.rot) finir(); st.rot = {n: n, u: 0, go: 1}; }
    function finir(){ if (st.rot && (st.rot.go > 0 || st.rot.u > 0.5)) st.fl = tourner(st.fl, st.rot.n); st.rot = null; }
    function start(){ st.sel = [4, 5]; s1.set(4); s2.set(5); st.fl = ZE; st.rot = null; drive(0); }
    /* ---- démo : tout l'état se déduit du temps t ---- */
    var TOUR = [[3, 13, 14.9], [1, 19.4, 20.9], [0, 21.4, 22.9]];
    function drive(t){ var i; st.nc = 0; for (i = 0; i < 4; i++) st.nc += D.ease(D.u(t, 1.8 + i * 1.7, 2.9 + i * 1.7)); st.un = D.u(t, 8.4, 8.8); st.ch = D.u(t, 8.6, 9.2); st.qui = 1 - D.u(t, 8.4, 8.7);
      st.fl = ZE; st.rot = null; TOUR.forEach(function(z){ if (t >= z[2]) st.fl = tourner(st.fl, z[0]); else if (t > z[1]) st.rot = {n: z[0], u: D.u(t, z[1], z[2])}; }); var r = Math.floor(st.nc + 1e-6); if (cs.value !== r) cs.set(r); }
    function titre(t){ return D.titre(t, [[0, "Qui est le plus proche du lézard ?", ["la grenouille, la souris ou le pigeon ?"]],
        [1.6, [["Mâchoires", CAR[0][2]], [" : 5 animaux sur 6", D.INK]], ["un caractère dérivé partagé : un même ancêtre le leur a transmis", "hérité d'un même ancêtre"]],
        [3.3, [["Quatre membres", CAR[1][2]], [" : 4 sur 6", D.INK]], ["une branche plus petite, emboîtée dans la première", "une branche emboîtée dans la première"]],
        [5, [["Amnios", CAR[2][2]], [" : 3 sur 6", D.INK]], ["l'embryon se développe dans une poche remplie de liquide", "l'embryon baigne dans une poche"]],
        [6.7, [["2 fenêtres temporales", CAR[3][2]], [" : 2 sur 6", D.INK]], ["deux ouvertures du crâne, derrière l'œil", "deux ouvertures derrière l'œil"]],
        [8.6, [["Le plus proche : le pigeon", D.RED]], ["4 caractères partagés avec le lézard, contre 3 pour la souris", "4 caractères partagés, contre 3 (souris)"]],
        [12.8, "On fait tourner une branche", ["le lézard arrive à côté de la grenouille", "le lézard arrive près de la grenouille"]],
        [15.2, [["Toujours le pigeon", D.RED]], ["voisin de la grenouille, mais 2 caractères partagés seulement", "la grenouille : 2 caractères partagés seulement", "grenouille : 2 caractères seulement"]],
        [19.2, "5 nœuds : 32 dessins, un seul arbre", ["chaque nœud peut tourner, la parenté ne change pas", "chaque nœud peut tourner"]],
        [23.4, "La parenté se lit aux nœuds", ["cherche le dernier ancêtre commun, pas le voisin", "cherche le dernier ancêtre commun"]]]); }
    /* ---- gestes : toucher un animal ; toucher ou glisser un nœud ---- */
    c.pointer(function(type, p0){ var p = V.pt(p0), n = -1, b = -1, bd = 24; (G.nd || []).forEach(function(z, i){ var d = Math.hypot(p.x - z[0], p.y - z[1]); if (d < bd){ bd = d; n = i; } }); if (n < 0) (G.an || []).forEach(function(R, i){ if (D.inBox(R, p)) b = i; });
      if (type === "move"){ c.cv.style.cursor = n >= 0 ? "ew-resize" : b >= 0 ? "pointer" : "default"; return; }
      if (type === "down"){ if (n >= 0){ stop(); if (st.rot) finir(); st.rot = {n: n, u: 0, go: 0}; st.x0 = p.x; st.bouge = 0; st.dg = 1; } else if (b >= 0){ stop(); if (st.sel.length === 1 && st.sel[0] !== b) pick(st.sel[0], b); else pick(b); } }
      if (type === "drag" && st.dg && st.rot){ var d1 = Math.abs(p.x - st.x0); if (d1 > 5) st.bouge = 1; if (st.bouge) st.rot.u = D.clamp(d1 / 130, 0, 1); }
      if (type === "up" && st.dg){ st.dg = 0; if (st.rot) st.rot.go = !st.bouge || st.rot.u > 0.35 ? 1 : -1; } k.redraw(); });
    /* ---- dessin ---- */
    function partages(a, b){ return CAR.slice(0, Math.floor(st.nc + 1e-6)).filter(function(z){ return z[3].indexOf(a) >= 0 && z[3].indexOf(b) >= 0; }); }
    function proches(a){ var m = -1, o = []; for (var i = 0; i < NB; i++) if (i !== a){ var v = partages(a, i).length; if (v > m){ m = v; o = [i]; } else if (v === m) o.push(i); } return o; }
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, i, a = st.sel[0], b = st.sel[1], duo = b != null, pa = duo ? partages(a, b) : [], np = pa.length, nR = Math.floor(st.nc + 1e-6), anc = duo ? Math.min(ancetre(a, b), nR) : -1, dsc = duo ? feuilles(anc).length : 0;
      if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2]); }
      else if (!duo) D.head(ctx, W, [[BN[a], D.RED], [" et… ?", D.INK]], ["touche un deuxième animal"]);
      else D.head(ctx, W, [[np + (np > 1 ? " caractères partagés" : " caractère partagé"), D.RED]], [BL[a] + " et " + BL[b] + " : leur dernier ancêtre commun a " + dsc + " descendants ici", BN[a].toLowerCase() + " et " + BN[b].toLowerCase()]);
      /* ---- positions ---- */
      var y0 = 90, hc = 414, pas = (W - 24) / NB, X = function(r){ return 12 + (r + 0.5) * pas; }, sA = pas * (mob ? 1.02 : 0.94), yA = y0 + (mob ? 38 : 48), yN = yA + sA * 0.42 + 13, yP = yN + (mob ? 31 : 20), yT = yP + 14, yR = y0 + hc - 44, dy = (yR - yT - 40) / 4, A = places(st.fl), Bq = null, u = 0, sn = 0, cR = 0;
      if (st.rot){ Bq = places(tourner(st.fl, st.rot.n)); u = (1 - Math.cos(Math.PI * st.rot.u)) / 2; sn = Math.sin(Math.PI * st.rot.u); cR = st.rot.n; }
      var dans = st.rot ? feuilles(cR) : [], xa = [], za = [], xn = [], yn = [yR]; for (i = 0; i < NB; i++){ xa[i] = X(Bq ? D.lerp(A.a[i], Bq.a[i], u) : A.a[i]); za[i] = dans.indexOf(i) >= 0 ? sn * D.clamp((A.a[i] - Bq.a[i]) / 3, -1, 1) : 0; }
      for (i = 0; i < 5; i++){ xn[i] = X(Bq ? D.lerp(A.n[i], Bq.n[i], u) : A.n[i]); if (i) yn[i] = D.lerp(yn[i - 1], yR - i * dy, D.clamp(st.nc - (i - 1), 0, 1)); }
      D.card(ctx, 10, y0, W - 20, hc); G.nd = []; G.an = [];
      /* ---- branche mise en valeur : caractère en cours, ou groupe issu du dernier ancêtre commun ---- */
      var enc = on && st.nc < 3.999 && t > 1.6 ? D.clamp(Math.floor((t - 1.6) / 1.7), 0, 3) : on && t > 6.7 && t < 8.6 ? 3 : -1, sh = enc >= 0 ? CAR[enc][3] : [];
      for (i = 0; i < NB; i++){ var ssel = !on || t > 8.5 ? st.sel.indexOf(i) >= 0 : t < 8.5 && i === 4 && enc < 0, cc = sh.indexOf(i) >= 0 ? CAR[enc][2] : ssel ? D.RED : null; if (!cc) continue; ctx.save(); if (dans.indexOf(i) >= 0) ctx.globalAlpha = Math.max(0, 1 - 1.7 * sn); D.raw(ctx, function(){ D.rr(ctx, xa[i] - pas / 2 + 1.5, yA - sA * 0.45, pas - 3, yP + 9 - yA + sA * 0.45, 9); ctx.fillStyle = D.rgba(D.nt(ctx, cc), dk ? 0.2 : 0.11); ctx.fill(); if (ssel || sh.length){ ctx.strokeStyle = D.rgba(D.nt(ctx, cc), 0.55); ctx.lineWidth = 1.4; ctx.stroke(); } }); ctx.restore(); }
      /* ---- arbre ---- */
      var segs = [], GR = "#5b6f8c", chem = {}; if (duo && st.ch > 0){ [a, b].forEach(function(q){ chem["a" + q] = 1; for (var m = 0; m < 5; m++) if (feuilles(m).indexOf(q) >= 0 && feuilles(m).length < feuilles(ancetre(a, b)).length) chem["n" + m] = 1; }); }
      function branche(x1, y1, x2, y2, col, w){ var r = Math.min(9, Math.abs(x2 - x1), Math.abs(y1 - y2)), s = x2 > x1 ? 1 : -1; ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.beginPath(); ctx.moveTo(x1, y1); if (Math.abs(x2 - x1) > 0.5){ ctx.lineTo(x2 - s * r, y1); ctx.quadraticCurveTo(x2, y1, x2, y1 - r); } ctx.lineTo(x2, y2); ctx.stroke(); }
      function lien(hot){ for (var n = 0; n < 5; n++) KID[n].forEach(function(z){ var m = num(z), cle = m >= 0 ? "n" + m : "a" + z, x2 = m >= 0 ? xn[m] : xa[z], y2 = m >= 0 ? yn[m] : yT; if (!hot){ segs.push([Math.min(xn[n], x2) - 3, yn[n] - 3, Math.max(xn[n], x2) + 3, yn[n] + 3], [x2 - 3, y2, x2 + 3, yn[n]]); branche(xn[n], yn[n], x2, y2, GR, 4); } else if (chem[cle] && !(m > nR && !on)){ var n1 = on ? n : Math.min(n, nR); ctx.save(); ctx.globalAlpha *= st.ch; branche(xn[n1], yn[n1], x2, y2, D.RED, 6); ctx.restore(); } }); }
      D.line(ctx, [[xn[0], yR], [xn[0], yR + 20]], GR, 4); segs.push([xn[0] - 3, yR, xn[0] + 3, yR + 20]); lien(0); lien(1);
      /* ---- caractères posés sur les branches ---- */
      var pris = [], alM = st.rot ? Math.max(0, 1 - 2.2 * sn) : 1; function libre(q){ return q[0] > 15 && q[2] < W - 15 && !segs.concat(pris).some(function(s){ return q[0] < s[2] && q[2] > s[0] && q[1] < s[3] && q[3] > s[1]; }); }
      for (i = 0; i < NB + 0; i++){ var av = i < 4 ? D.clamp((st.nc - i) * 1.6 - 0.6, 0, 1) : st.un * D.clamp(st.nc - 3, 0, 1); if (av <= 0) continue; var C = CAR[i], mx = i < 4 ? xn[i + 1] : xa[i === 4 ? 5 : 3], my = i < 4 ? (yn[i] + yn[i + 1]) / 2 : i === 4 ? (yn[4] + yT) / 2 + 1 : D.lerp(yn[3], yT, dy / (dy + yn[4] - yT)), fs = mob ? 12.6 : 14;
        ctx.save(); ctx.globalAlpha = av; D.raw(ctx, function(){ D.rr(ctx, mx - 12, my - 4, 24, 8, 4); ctx.fillStyle = D.nt(ctx, C[2]); ctx.fill(); ctx.strokeStyle = dk ? D.N.card : "#ffffff"; ctx.lineWidth = 1.6; ctx.stroke(); });
        if (alM > 0){ var ch = null; [[C[0]], C[1]].some(function(Ls){ var lw = 0; Ls.forEach(function(z){ lw = Math.max(lw, D.tw(ctx, z, fs, 800)); }); var hh = Ls.length * (fs + 2) / 2; return [1, -1].some(function(sg){ var q = sg > 0 ? [mx + 16, my - hh, mx + 18 + lw, my + hh] : [mx - 18 - lw, my - hh, mx - 16, my + hh]; if (libre(q)){ ch = [q, Ls]; return true; } return false; }); });
          if (ch){ pris.push(ch[0]); ctx.globalAlpha = av * alM; ch[1].forEach(function(z, j){ D.T(ctx, z, (ch[0][0] + ch[0][2]) / 2, (ch[0][1] + ch[0][3]) / 2 + (j - (ch[1].length - 1) / 2) * (fs + 2), {s: fs, w: 800, c: C[2]}); }); }
          else { var f2 = 12.2, w2 = 0; C[1].forEach(function(z){ w2 = Math.max(w2, D.tw(ctx, z, f2, 800)); }); var h2 = C[1].length * 13 + 5, xx = D.clamp(mx, 15 + w2 / 2 + 4, W - 15 - w2 / 2 - 4), yy2 = my + (C[1].length > 1 ? 1 : i === 4 ? -5 : 0); pris.push([xx - w2 / 2 - 5, yy2 - h2 / 2, xx + w2 / 2 + 5, yy2 + h2 / 2]); ctx.globalAlpha = av * alM; D.raw(ctx, function(){ D.rr(ctx, xx - w2 / 2 - 4, yy2 - h2 / 2, w2 + 8, h2, 7); ctx.fillStyle = dk ? D.N.card : "#ffffff"; ctx.fill(); ctx.strokeStyle = D.nt(ctx, C[2]); ctx.lineWidth = 1.6; ctx.stroke(); }); C[1].forEach(function(z, j){ D.T(ctx, z, xx, yy2 + 0.5 + (j - (C[1].length - 1) / 2) * 13, {s: f2, w: 800, c: C[2]}); }); } } ctx.restore(); }
      /* ---- nœuds : on les touche ou on les glisse ---- */
      for (i = 0; i < 5; i++){ if (i && st.nc < i - 0.02) continue; var f = duo && i === anc && st.ch > 0.5, rn = f ? 11 : 8.5; G.nd[i] = [xn[i], yn[i]]; D.raw(ctx, function(){ var cn = D.nt(ctx, f ? D.RED : GR); D.disc(ctx, xn[i], yn[i], rn, f ? cn : dk ? D.N.card : "#ffffff"); ctx.strokeStyle = cn; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.arc(xn[i], yn[i], rn, 0, 6.2832); ctx.stroke(); var ci = f ? "#ffffff" : cn, r2 = rn * 0.5; ctx.strokeStyle = ci; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(xn[i], yn[i], r2, 0.5, 5.2); ctx.stroke(); ctx.fillStyle = ci; ctx.beginPath(); var ax = xn[i] + r2 * Math.cos(5.35), ay = yn[i] + r2 * Math.sin(5.35); ctx.moveTo(ax + 2.6, ay + 1.8); ctx.lineTo(ax - 2.4, ay + 1.4); ctx.lineTo(ax + 1.4, ay - 2.8); ctx.fill(); }); }
      if (!on && !st.rot){ var q0 = nR >= 3 ? 3 : nR; D.appel(ctx, xn[q0], yn[q0], 12, GR, st.T); }
      if (on && st.rot) D.appel(ctx, xn[cR], yn[cR], 13, D.ORANGE, st.T);
      var man = nR < 4 && !on; D.fit(ctx, man ? ["branches non résolues : il manque des caractères", "il manque des caractères"] : "ancêtre commun aux six", xn[0] < W / 2 ? xn[0] + 12 : xn[0] - 12, yR + 23, Math.max(xn[0], W - xn[0]) - 40, {s: mob ? 12.6 : 13.5, w: 700, c: man ? D.OTX : D.MUT, a: xn[0] < W / 2 ? "left" : "right"});
      /* ---- animaux, du plus loin au plus près ---- */
      var ord = [0, 1, 2, 3, 4, 5].sort(function(p, q){ return za[p] - za[q]; }), rg = Bq && u > 0.5 ? Bq.a : A.a; ord.forEach(function(e){ var s = sA * (1 + 0.16 * za[e]), bob = Math.sin(st.T * 1.7 + e * 1.3) * 1.3; D.raw(ctx, function(){ ctx.fillStyle = dk ? "rgba(0,0,0,.28)" : "rgba(30,45,70,.13)"; ctx.beginPath(); ctx.ellipse(xa[e], yA + sA * 0.36 + za[e] * 15, s * 0.36, s * 0.045, 0, 0, 6.2832); ctx.fill(); }); bete(ctx, e, xa[e], yA + (e < 2 ? bob : 0) + za[e] * 15, s); var av2 = za[e] || dans.indexOf(e) >= 0 ? Math.max(0, 1 - 1.7 * sn) : 1; if (av2 <= 0){ G.an[e] = null; return; } ctx.save(); ctx.globalAlpha = av2;
        var ns = mob ? 12.4 : 14.5, wn = D.tw(ctx, BN[e], ns, 800) / 2, sl = st.sel.indexOf(e) >= 0 && (!on || t > 8.5 || e === 4); D.T(ctx, BN[e], D.clamp(xa[e], 15 + wn, W - 15 - wn), yN + (mob && rg[e] % 2 ? 14 : 0), {s: ns, w: 800, c: sl ? D.RED : D.INK});
        /* pastilles : caractères dérivés que possède l'animal */
        var P = CAR.map(function(z, j){ return z[3].indexOf(e) < 0 ? 0 : j < 4 ? D.clamp((st.nc - j) * 1.6 - 0.6, 0, 1) : st.un * D.clamp(st.nc - 3, 0, 1); }), tot = P.reduce(function(m, v){ return m + v; }, 0), rp = mob ? 3.7 : 5, ep = mob ? 9.2 : 13, px = xa[e] - (tot - 1) * ep / 2; P.forEach(function(v, j){ if (v <= 0) return; D.raw(ctx, function(){ D.disc(ctx, px, yP, rp * v, D.nt(ctx, CAR[j][2])); }); px += ep * v; }); ctx.restore();
        G.an[e] = [xa[e] - pas / 2, yA - sA * 0.45, xa[e] + pas / 2, yP + 8]; });
      /* ---- en bas : les caractères partagés ---- */
      var y1 = y0 + hc + 8, h1 = VH - 10 - y1; D.card(ctx, 10, y1, W - 20, h1); var bat = on && t < 8.5, L = bat ? CAR.slice(0, 4).filter(function(z, j){ return st.nc > j + 0.4; }) : pa;
      D.fit(ctx, bat ? ["caractères dérivés, et nombre d'animaux qui les possèdent", "caractères dérivés, et nombre d'animaux"] : !duo ? ["caractères dérivés partagés : choisis un deuxième animal", "choisis un deuxième animal"] : ["caractères dérivés partagés par " + BL[a] + " et " + BL[b], "partagés par " + BL[a] + " et " + BL[b]], 22, y1 + 18, W - 44, {s: 13.5, w: 800, a: "left"});
      var fx = mob ? 12.4 : 13.6, tx = L.map(function(z){ return z[0] + (bat ? " : " + z[3].length : ""); }), wx = tx.map(function(z){ return D.tw(ctx, z, fx, 800) + 22; }), lg = [[]], lx = 0; tx.forEach(function(z, j){ if (lx + wx[j] > W - 44){ lg.push([]); lx = 0; } lg[lg.length - 1].push([z, j, lx]); lx += wx[j] + 10; });
      if (!L.length) D.fit(ctx, bat ? ["aucun placé pour l'instant : tout le monde à égalité", "aucun placé : tout le monde à égalité"] : duo ? (nR ? "aucun" : "aucun caractère pris en compte") : "?", 22, y1 + 46, W - 48, {s: fx, w: 700, c: D.MUT, a: "left"});
      lg.forEach(function(ll, q){ var yy = y1 + (lg.length > 1 ? 41 : 48) + q * 22; ll.forEach(function(z){ D.raw(ctx, function(){ D.disc(ctx, 27 + z[2], yy, 5, D.nt(ctx, L[z[1]][2])); }); D.T(ctx, z[0], 37 + z[2], yy + 0.5, {s: fx, w: 800, c: L[z[1]][2], a: "left"}); }); });
      V.end();
      /* ---- cases et note ---- */
      var cach = on && t < 8.6 || !duo, pr = proches(a), lp = pr.map(function(z){ return BN[z].toLowerCase(); }); ro.set(0, cach ? "?" : np + " sur " + nR); ro.set(1, cach ? "?" : dsc + " des 6 espèces"); ro.set(2, cach ? "?" : pr.length === 1 ? lp[0] : pr.length === 2 ? lp.join(" et ") + ", à égalité" : pr.length + " espèces à égalité");
      if (on && t < 8.6) nt("Chaque caractère dérivé partagé (pastille de couleur) réunit une branche : ceux qui le possèdent l'ont hérité d'un même ancêtre.");
      else if (!duo) nt("Touche un deuxième animal pour trouver leur dernier ancêtre commun.");
      else { var der = duo ? feuilles(anc).map(function(z){ return BL[z]; }) : [], voi = Math.abs(A.a[a] - A.a[b]) > 1; nt("Le dernier ancêtre commun " + DE[a] + " et " + DE[b] + (nR < 4 && anc === nR && anc < 4 ? ", avec " + (nR ? nR + (nR > 1 ? " caractères" : " caractère") : "aucun caractère") + " pris en compte," : "") + " est le nœud rouge : il a pour descendants " + der.slice(0, -1).join(", ") + " et " + der[der.length - 1] + ". " + (voi && !st.rot ? "Ils ne sont pas voisins sur ce dessin : cela ne change rien à leur parenté." : "Fais tourner une branche : le nœud rouge reste le même."), "ok"); }
    }
    start(); k.draw(render);
    k.loop(function(){ var dt = tick(); st.T += dt; if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); }
      else if (st.rot && st.rot.go){ st.rot.u += st.rot.go * dt / 1.1; if (st.rot.u >= 1 || st.rot.u <= 0){ if (st.rot.go > 0) st.fl = tourner(st.fl, st.rot.n); st.rot = null; } }
      render(); }).play();
  }
});
})();
/* </v8 b6-c07-arbre> */

/* ---------- spéciation ---------- */
/* <v8 b6-c07-speciation> */
(function(){
var D = SFA.LX8;
/* refonte vague 8 (31/12/2026) : une rivière coupe une population de carabes ; chaque groupe accumule ses mutations, puis les deux se retrouvent : peuvent-ils encore se reproduire ? */
var GEN = 200, SEUIL = 20, MUT = 0.08, NC = 8;
function alea(a){ return function(){ a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
/* modèle : deux groupes de N individus, 0,08 mutation nouvelle par individu et par génération ; à chaque génération, tirage au hasard des parents (dérive),
   nm migrants dans chaque sens, et 1 mutation sur 10 avantagée de s dans son milieu, désavantagée de s dans l'autre. Renvoie le nombre de mutations fixées dans un groupe et absentes de l'autre */
function evolution(N, nm, s, seed){ var r = alea(seed * 7919 + N * 31 + Math.round(nm * 4) * 1009 + Math.round(s * 100) * 97), S = [], a = [0], b = [0], m = nm / N;
  function tire(p){ if (p <= 0) return 0; if (p >= 1) return 1; var q = 0; for (var i = 0; i < N; i++) if (r() < p) q++; return q / N; }
  for (var g = 1; g <= GEN; g++){ var x = 0, y = 0, T = [];
    S.forEach(function(z){ var p = (1 - m) * z[0] + m * z[1], q = (1 - m) * z[1] + m * z[0], sp = z[2] === 2 ? s : z[2] === 1 ? -s : 0; p = tire(p * (1 + sp) / (1 + sp * p)); q = tire(q * (1 - sp) / (1 - sp * q)); if (p + q > 0 && p + q < 2){ T.push([p, q, z[2]]); if (p === 1 && q === 0) x++; if (q === 1 && p === 0) y++; } });
    for (var e = 0; e < 2; e++) for (var i = 0; i < N; i++) if (r() < MUT){ var sl = r() < 0.1 ? (e ? 1 : 2) : 0; T.push(e ? [0, 1 / N, sl] : [1 / N, 0, sl]); }
    S = T; a.push(x); b.push(y); }
  return {a: a, b: b, mx: Math.max.apply(0, a.map(function(v, j){ return v + b[j]; }))}; }
/* carabe vu de dessus, tête vers +x ; L = longueur du corps ; e = groupe, dv = 0 (type de départ) à 1 (type propre au groupe) ; ph = phase des pattes */
var CB = "#7f7b4c", CG = ["#138a68", "#cc5a26"];
function carabe(ctx, x, y, a, L, e, dv, v, ph, o){ o = o || {}; D.raw(ctx, function(){ ctx.save(); if (o.al != null) ctx.globalAlpha *= o.al; ctx.fillStyle = "rgba(20,30,25,.2)"; ctx.beginPath(); ctx.ellipse(x + L * 0.03, y + L * 0.08, L * 0.47, L * 0.25, a, 0, 6.2832); ctx.fill(); ctx.translate(x, y); ctx.rotate(a); ctx.scale(L, L); ctx.lineCap = "round"; ctx.lineJoin = "round";
    var c0 = D.mix(CB, CG[e], dv), c = v > 0 ? D.mix(c0, "#ffffff", v * 0.14) : D.mix(c0, "#000000", -v * 0.16), nr = "#2a211a", i, q; if (D.dk(ctx)){ nr = "#6d6258"; }
    /* pattes et antennes */
    ctx.strokeStyle = nr; [[0.24, 0.4, 0.3], [0.08, 0.03, 0.32], [-0.06, -0.36, 0.33]].forEach(function(p, j){ for (q = -1; q <= 1; q += 2){ var w = Math.sin(ph + j * 2.1 + (q > 0 ? 3.14 : 0)) * 0.05, xg = p[0] + (p[1] - p[0]) * 0.42 + w * 0.6; ctx.lineWidth = 0.034; ctx.beginPath(); ctx.moveTo(p[0], q * 0.12); ctx.lineTo(xg, q * 0.27); ctx.stroke(); ctx.lineWidth = 0.022; ctx.beginPath(); ctx.moveTo(xg, q * 0.27); ctx.lineTo(p[1] + w, q * p[2] * 1.1); ctx.stroke(); } });
    ctx.lineWidth = 0.02; for (q = -1; q <= 1; q += 2){ ctx.beginPath(); ctx.moveTo(0.46, q * 0.05); ctx.bezierCurveTo(0.56, q * 0.12, 0.6, q * 0.18, 0.7, q * (0.2 + 0.02 * Math.sin(ph * 0.7))); ctx.stroke(); }
    /* tête, corselet, élytres */
    var hd = D.shade(c, -0.42), g = D.lin(ctx, 0, -0.18, 0, 0.18, [[0, D.shade(c, -0.55)], [0.34, D.shade(c, 0.12)], [0.62, D.shade(c, -0.15)], [1, D.shade(c, -0.6)]]);
    ctx.fillStyle = hd; ctx.beginPath(); ctx.moveTo(0.47, -0.035); ctx.lineTo(0.545, -0.012); ctx.lineTo(0.5, 0); ctx.lineTo(0.545, 0.012); ctx.lineTo(0.47, 0.035); ctx.fill(); ctx.beginPath(); ctx.ellipse(0.415, 0, 0.078, 0.082, 0, 0, 6.2832); ctx.fill(); ctx.fillStyle = "#15100c"; for (q = -1; q <= 1; q += 2){ ctx.beginPath(); ctx.arc(0.43, q * 0.07, 0.022, 0, 6.2832); ctx.fill(); }
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(0.365, -0.09); ctx.bezierCurveTo(0.34, -0.24, 0.22, -0.23, 0.185, -0.15); ctx.lineTo(0.185, 0.15); ctx.bezierCurveTo(0.22, 0.23, 0.34, 0.24, 0.365, 0.09); ctx.closePath(); ctx.fill();
    var el = function(){ ctx.beginPath(); ctx.moveTo(0.17, -0.17); ctx.bezierCurveTo(0.06, -0.27, -0.34, -0.31, -0.46, -0.06); ctx.quadraticCurveTo(-0.485, 0, -0.46, 0.06); ctx.bezierCurveTo(-0.34, 0.31, 0.06, 0.27, 0.17, 0.17); ctx.closePath(); };
    el(); ctx.fillStyle = D.lin(ctx, 0, -0.25, 0, 0.25, [[0, D.shade(c, -0.5)], [0.2, D.shade(c, 0.02)], [0.34, D.shade(c, 0.42)], [0.5, D.shade(c, -0.05)], [0.68, D.shade(c, 0.1)], [1, D.shade(c, -0.58)]]); ctx.fill(); ctx.save(); el(); ctx.clip();
    ctx.strokeStyle = "rgba(0,0,0,.16)"; ctx.lineWidth = 0.008; for (i = 1; i <= 4; i++) for (q = -1; q <= 1; q += 2){ ctx.beginPath(); ctx.moveTo(0.17, q * 0.036 * i); ctx.quadraticCurveTo(-0.2, q * 0.062 * i, -0.47, q * 0.012 * i); ctx.stroke(); }
    if (dv > 0.02){ ctx.globalAlpha *= dv; if (e === 0){ ctx.strokeStyle = "#f0dc8a"; ctx.lineWidth = 0.034; for (q = -1; q <= 1; q += 2){ ctx.beginPath(); ctx.moveTo(0.13, q * 0.11); ctx.quadraticCurveTo(-0.16, q * 0.185, -0.41, q * 0.075); ctx.stroke(); } } else { ctx.fillStyle = "#2b1710"; [[0.06, 0.1, 0.042], [-0.1, 0.12, 0.05], [-0.26, 0.09, 0.04]].forEach(function(z){ for (q = -1; q <= 1; q += 2){ ctx.beginPath(); ctx.arc(z[0], q * z[1], z[2], 0, 6.2832); ctx.fill(); } }); } }
    ctx.restore(); ctx.strokeStyle = "rgba(15,10,5,.55)"; ctx.lineWidth = 0.012; ctx.beginPath(); ctx.moveTo(0.165, 0); ctx.lineTo(-0.485, 0); ctx.stroke(); ctx.restore(); }); }
SFA.sim({
  id: "b6-c07-speciation", ch: "c07", tag: "Originale",
  titre: "Spéciation : une population coupée en deux",
  resume: "Une rivière sépare des carabes : chaque groupe accumule ses mutations, puis ils se retrouvent. Peuvent-ils encore se reproduire ?",
  but: "Une population de carabes est coupée en deux par une rivière. Suis les générations, puis remets les groupes en contact et compte les couples mixtes fertiles. Glisse la berge : une rivière plus étroite laisse passer des migrants. Glisse aussi le point du graphe pour changer de génération.",
  aRetenir: "Sans échange de gènes, mutations, dérive et sélection font diverger les deux populations, plus vite si elles sont petites ou si leurs milieux diffèrent. Quand les individus des deux groupes ne donnent plus de descendants fertiles, l'isolement est reproductif : il y a deux espèces. Quelques migrants à chaque génération suffisent souvent : le flux de gènes freine la divergence et les maintient dans une seule espèce.",
  piege: "La barrière ne crée pas les différences : elle empêche seulement les gènes de circuler. Le hasard des mutations, la dérive et la sélection font le reste. Et une espèce n'apparaît pas à une date précise : l'isolement reproductif s'installe peu à peu (ici, le seuil de 20 différences est une convention du modèle).",
  build: function(k, S){
    var VH = 600, c = k.canvas(VH, {studio: true}), V = D.view(c, VH), tick = D.clock(), G = {}, TF = 27, SD = 8, i, P = [], rnd = alea(77);
    var st = {g: 0, sep: 0, con: 0, rv: 0, T: 0, play: 0, drag: "", seed: SD, gh: 0, nm: 0};
    for (i = 0; i < 2 * NC; i++) P.push({e: i < NC ? 0 : 1, i: i % NC, f1: rnd() * 6.28, f2: rnd() * 6.28, w1: 0.5 + rnd() * 0.4, w2: 0.45 + rnd() * 0.4, v: rnd() * 2 - 1, jx: rnd() * 2 - 1, jy: rnd() * 2 - 1, an: rnd() * 6.28, ph: rnd() * 6});
    var CEL = [[], []]; for (i = 0; i < 16; i++) CEL[((i % 4) + (i >> 2)) % 2].push([i % 4, i >> 2]);
    var gs = k.slider("Génération", 0, GEN, 1, 0, "", function(v){ arret(); st.g = v; st.play = 0; });
    var ms = k.slider("Migrants par génération, dans chaque sens", 0, 3, 0.25, 0, "", function(){ relance(); });
    var Ns = k.select("Carabes par groupe", [[20, "20"], [50, "50"], [100, "100"]], 20, function(){ relance(); });
    var ss = k.slider("Sélection : avantage d'une mutation utile", 0, 10, 1, 0, "%", function(){ relance(); });
    var vue = k.seg("Les deux groupes", [["sep", "séparés"], ["con", "remis en contact"]], "sep", function(v){ arret(); st.play = 0; if (v === "sep") st.rv = 0; });
    k.button("Autre tirage au sort", function(){ st.seed++; relance(); }, true);
    var demo = D.demo(k, start), ro = k.readouts(["Différences fixées entre les groupes", "Couples mixtes fertiles", "Combien d'espèces ?"]), nt = D.note(k), EV = evolution(20, 0, 0, SD), EV2 = evolution(20, 2, 0, SD);
    function evo(){ return demo.on && demo.t > 15.2 ? EV2 : EV; }
    function arret(){ if (!demo.on) return; var d2 = demo.t > 15.2; if (d2) EV = EV2; ms.set(d2 ? 2 : 0); demo.stop(); st.gh = 0; st.sep = st.con > 0.5 ? 0 : 1; vue.set(st.con > 0.5 ? "con" : "sep"); if (st.con <= 0.5) st.rv = 0; }
    function relance(){ var v = ms.value, on = demo.on; arret(); if (on) ms.set(v); EV = evolution(+Ns.value, ms.value, ss.value / 100, st.seed); vue.set("sep"); st.rv = 0; st.g = 0; st.play = 1; }
    function start(){ st.seed = SD; Ns.set(20); ss.set(0); EV = evolution(20, 0, 0, SD); drive(0); }
    /* ---- démo : tout l'état se déduit du temps t ---- */
    function drive(t){ var b = t > 15.2; st.play = 0;
      if (!b){ st.sep = D.ease(D.u(t, 1.5, 3)) * (1 - D.ease(D.u(t, 9.3, 10.1))); st.reg = D.ease(D.u(t, 1.3, 2.7)); st.g = Math.round(GEN * D.u(t, 3.2, 9)); st.con = D.ease(D.u(t, 9.5, 10.5)); st.rv = NC * D.u(t, 10.5, 11.4); st.gh = 0; st.nm = 0; }
      else { st.sep = D.ease(D.u(t, 15.3, 16)) * (1 - D.ease(D.u(t, 21.2, 21.9))); st.reg = 1; st.g = Math.round(GEN * D.u(t, 16.8, 21)); st.con = (1 - D.ease(D.u(t, 15.2, 16))) + D.ease(D.u(t, 21.3, 22.2)); st.rv = NC * D.u(t, 22.2, 23); st.gh = 1; st.nm = 2; }
      if (ms.value !== st.nm) ms.set(st.nm); if (gs.value !== st.g) gs.set(st.g); var vv = st.con > 0.5 ? "con" : "sep"; if (vue.value !== vv) vue.set(vv); }
    function titre(t, d){ var n = "à la génération " + st.g + " : " + d + (d > 1 ? " différences fixées" : " différence fixée"); return D.titre(t, [[0, "Une espèce peut-elle en donner deux ?", ["une population de carabes vit dans une vallée", "des carabes dans une vallée"]],
        [1.6, "Une rivière coupe la population", ["plus aucun échange de gènes entre les deux groupes", "plus aucun échange de gènes"]],
        [3.2, "Chaque groupe a ses mutations", [n]], [9.2, "Les groupes se retrouvent", ["peuvent-ils encore se reproduire entre eux ?", "encore des descendants fertiles ?"]],
        [11.4, [["0 couple fertile sur 8", D.RED], [" : deux espèces", D.INK]], ["29 différences fixées : l'isolement est devenu reproductif", "29 différences : isolement reproductif"]],
        [15.2, "Et si quelques-uns traversent ?", ["même départ, mais 2 migrants par génération", "cette fois, 2 migrants par génération"]],
        [17.2, "Les migrants mélangent les gènes", [n]], [21.2, "Les groupes se retrouvent", ["peuvent-ils encore se reproduire entre eux ?", "encore des descendants fertiles ?"]],
        [23, [["8 couples fertiles sur 8", D.GREEN], [" : une espèce", D.INK]], ["2 migrants par génération ont suffi à garder une seule espèce", "2 migrants par génération suffisent"]]]); }
    /* ---- gestes : berge, point du graphe ---- */
    c.pointer(function(type, p0){ var p = V.pt(p0), ax = G.ax, h = G.hb && Math.hypot(p.x - G.hb[0], p.y - G.hb[1]) < 24 ? "berge" : ax && p.x > ax.L - 8 && p.x < ax.R + 10 && p.y > ax.T - 10 && p.y < ax.B + 14 ? "gen" : "";
      if (type === "move"){ c.cv.style.cursor = h === "berge" ? "ew-resize" : h === "gen" ? "col-resize" : "default"; return; }
      if (type === "down" && h){ arret(); st.drag = h; if (h === "gen") st.play = 0; else st.dx = p.x - G.hb[0]; }
      if (type !== "move" && st.drag === "gen" && type !== "up"){ st.g = D.clamp(Math.round(ax.ix(p.x)), 0, GEN); gs.set(st.g); }
      if (type === "drag" && st.drag === "berge"){ var w = 2 * (p.x - st.dx - G.cx) / G.ke, v = D.clamp(Math.round((96 - w) / 66 * 12) / 4, 0, 3); if (v !== ms.value){ ms.set(v); relance(); st.play = 0; } }
      if (type === "up"){ if (st.drag === "berge") st.play = 1; st.drag = ""; } k.redraw(); });
    /* ---- décor ---- */
    var TF1 = []; for (i = 0; i < 46; i++) TF1.push([rnd(), rnd(), rnd()]);
    function sol(ctx, x, y, w, h, dk, sec){ ctx.fillStyle = D.lin(ctx, 0, y, 0, y + h, dk ? [[0, "#1d332f"], [1, "#182a2c"]] : [[0, "#edf3e2"], [1, "#dfe9d0"]]); ctx.fillRect(x, y, w, h);
      if (sec > 0){ ctx.save(); ctx.globalAlpha *= sec; ctx.fillStyle = D.lin(ctx, x + w * 0.4, 0, x + w * 0.62, 0, dk ? [[0, "rgba(74,58,38,0)"], [1, "rgba(74,58,38,.95)"]] : [[0, "rgba(243,228,196,0)"], [1, "rgba(243,228,196,1)"]]); ctx.fillRect(x, y, w, h); ctx.restore(); }
      TF1.forEach(function(z){ var a = x + z[0] * w, b = y + z[1] * h, s = 3 + z[2] * 3; if (z[2] > 0.8){ ctx.fillStyle = dk ? "rgba(150,165,180,.22)" : "rgba(120,130,130,.28)"; ctx.beginPath(); ctx.ellipse(a, b, s * 1.1, s * 0.7, z[0] * 3, 0, 6.2832); ctx.fill(); } else { ctx.strokeStyle = dk ? "rgba(120,190,140,.26)" : "rgba(96,140,84,.36)"; ctx.lineWidth = 1.3; ctx.lineCap = "round"; ctx.beginPath(); for (var q = -1; q <= 1; q++){ ctx.moveTo(a, b); ctx.quadraticCurveTo(a + q * s * 0.3, b - s * 0.8, a + q * s * 0.8, b - s * 1.4); } ctx.stroke(); } }); }
    function riviere(ctx, cx, y, h, w, dk){ if (w < 1) return; var X = function(q){ return cx + 9 * Math.sin(q / 46 + 0.6) + 4 * Math.sin(q / 19); }, q, z, bord = function(e){ ctx.beginPath(); for (q = -4; q <= h + 4; q += 6) ctx.lineTo(X(q) - w / 2 - e, y + q); for (q = h + 4; q >= -4; q -= 6) ctx.lineTo(X(q) + w / 2 + e, y + q); ctx.closePath(); };
      bord(Math.min(7, w * 0.12)); ctx.fillStyle = dk ? "#3a3d35" : "#d9c9a4"; ctx.fill(); bord(0); ctx.fillStyle = D.lin(ctx, cx - w / 2 - 10, 0, cx + w / 2 + 10, 0, dk ? [[0, "#1d4a72"], [0.5, "#2c6a9e"], [1, "#1d4a72"]] : [[0, "#6fb0de"], [0.5, "#a3d2f0"], [1, "#6fb0de"]]); ctx.fill(); ctx.save(); bord(0); ctx.clip(); ctx.strokeStyle = dk ? "rgba(190,225,255,.28)" : "rgba(255,255,255,.75)"; ctx.lineWidth = 1.6; ctx.lineCap = "round";
      for (z = 0; z < 14; z++){ var yy = (z * 47 + st.T * 30) % (h + 40) - 20, dx = ((z * 0.37) % 1 - 0.5) * w * 0.72; ctx.beginPath(); for (q = 0; q <= 22; q += 5) ctx.lineTo(X(yy + q) + dx + 1.5 * Math.sin(q / 4 + z), y + yy + q); ctx.stroke(); } ctx.restore(); return X; }
    function tronc(ctx, cx, y, w){ var a = cx - w / 2, r = 9; ctx.save(); ctx.fillStyle = "rgba(20,40,60,.25)"; D.rr(ctx, a + 2, y - r + 5, w, 2 * r, r); ctx.fill(); D.rr(ctx, a, y - r, w, 2 * r, 6); ctx.fillStyle = D.lin(ctx, 0, y - r, 0, y + r, [[0, "#8a6a48"], [0.35, "#b08c63"], [1, "#6a4d32"]]); ctx.fill(); ctx.strokeStyle = "rgba(60,40,22,.4)"; ctx.lineWidth = 1; [-4, 0, 4].forEach(function(q){ ctx.beginPath(); ctx.moveTo(a + 8, y + q); ctx.lineTo(a + w - 6, y + q + 0.8); ctx.stroke(); }); ctx.fillStyle = "#d3b48a"; ctx.beginPath(); ctx.ellipse(a + 1.5, y, 4, r - 0.5, 0, 0, 6.2832); ctx.fill(); ctx.restore(); }
    function verdict(ctx, x, y, r, ok){ D.raw(ctx, function(){ D.disc(ctx, x, y, r + 2, D.dk(ctx) ? "#16243a" : "#ffffff"); D.disc(ctx, x, y, r, ok ? "#0f7a5c" : "#c8372d"); D.line(ctx, ok ? [[x - r * 0.45, y + r * 0.02], [x - r * 0.1, y + r * 0.38], [x + r * 0.48, y - r * 0.36]] : [[x - r * 0.36, y - r * 0.36], [x + r * 0.36, y + r * 0.36]], "#ffffff", 2.4); if (!ok) D.line(ctx, [[x + r * 0.36, y - r * 0.36], [x - r * 0.36, y + r * 0.36]], "#ffffff", 2.4); }); }
    function fert(d){ return Math.max(0, Math.ceil(NC * (1 - d / SEUIL) - 1e-9)); }
    function render(dt){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, E = evo(), g = Math.round(st.g), d1 = E.a[g], d2 = E.b[g], d = d1 + d2, nf = fert(d), fini = st.con > 0.98 && st.rv >= NC, nm = ms.value, reg = on ? st.reg : 1;
      if (on){ var h = titre(t, d); D.head(ctx, W, h[1], h[2]); }
      else if (fini) D.head(ctx, W, [[nf + (nf > 1 ? " couples fertiles" : " couple fertile") + " sur 8", nf ? (nf === NC ? D.GREEN : D.OTX) : D.RED], [nf ? (nf === NC ? " : une espèce" : "") : " : deux espèces", D.INK]], [d + (d > 1 ? " différences fixées" : " différence fixée") + " à la génération " + g + (nf && nf < NC ? " : séparation en cours" : ""), "génération " + g + " : " + d + (d > 1 ? " différences" : " différence")]);
      else D.head(ctx, W, [["Génération " + g + " : ", D.INK], [d + (d > 1 ? " différences" : " différence"), D.BLUE]], st.con > 0.02 ? ["les groupes se retrouvent : encore des descendants fertiles ?", "encore des descendants fertiles ?"] : nm > 0 ? [D.nz(nm, 2) + " migrant" + (nm >= 2 ? "s" : "") + " par génération dans chaque sens : les gènes circulent", D.nz(nm, 2) + " migrant" + (nm >= 2 ? "s" : "") + " par génération dans chaque sens"] : ["aucun migrant : chaque groupe évolue de son côté", "aucun migrant entre les deux groupes"]);
      /* ---- la vallée ---- */
      var x0 = 10, y0 = 90, w = W - 20, hs = 286, cx = W / 2, ke = mob ? 0.72 : 1, L = mob ? D.lerp(33, 45, D.ease(st.con)) : 44, wr = (96 - 22 * nm) * ke, wv = wr * st.sep, yp = y0 + hs * 0.53; G.cx = cx; G.ke = ke; G.hb = null; D.card(ctx, x0, y0, w, hs);
      ctx.save(); D.rr(ctx, x0, y0, w, hs, 12); ctx.clip(); D.raw(ctx, function(){ sol(ctx, x0, y0, w, hs, dk, ss.value / 10); riviere(ctx, cx, y0, hs, wv, dk); if (nm > 0 && st.sep > 0.5){ ctx.save(); ctx.globalAlpha *= D.u(st.sep, 0.5, 0.9); tronc(ctx, cx, yp, wr + 44); ctx.restore(); } });
      var ya = y0 + 38, hb2 = hs - 74, dv = [D.clamp(d1 / 12, 0, 1), D.clamp(d2 / 12, 0, 1)], nCol = mob ? 2 : 4, nLig = NC / nCol, rowP = (hs - 16) / nLig, colP = w / nCol;
      P.forEach(function(b){ var q = b.i % 2, r = b.i >> 1, xa = b.e ? cx + wr / 2 + L * 0.62 + 10 * ke : x0 + L * 0.62 + 4, xb = b.e ? x0 + w - L * 0.62 - 4 : cx - wr / 2 - L * 0.62 - 10 * ke, am = Math.max(3, Math.min(14, (xb - xa) * 0.14)), hx = D.lerp(xa, xb, q ? 0.86 : 0.14) + (r % 2 ? 1 : -1) * am * 0.4, hy = ya + (r + 0.5) * hb2 / 4 + b.jy * 7 + (q ? 9 : -9);
        var cl = CEL[b.e][b.i], mx = x0 + (cl[0] + 0.5) * w / 4 + b.jx * 12 * ke, my = ya + (cl[1] + 0.5) * hb2 / 4 + b.jy * 12, wx = am * Math.sin(b.w1 * st.T + b.f1), wy = 11 * Math.sin(b.w2 * st.T + b.f2), x = D.lerp(mx, hx, reg) + wx, y = D.lerp(my, hy, reg) + wy;
        var pc = x0 + (b.i % nCol + 0.5) * colP, pl = y0 + 8 + (Math.floor(b.i / nCol) + 0.5) * rowP + (mob ? 9 : 16), px = pc + (b.e ? 1 : -1) * L * 0.72; x = D.lerp(x, px, st.con); y = D.lerp(y, pl, st.con);
        var vx = b.x == null ? 0 : x - b.x, vy = b.x == null ? 0 : y - b.y, sp = Math.hypot(vx, vy), ca = st.con > 0.93 ? (b.e ? Math.PI : 0) : sp > 0.02 && sp < 40 ? Math.atan2(vy, vx) : b.an, da = Math.atan2(Math.sin(ca - b.an), Math.cos(ca - b.an)); b.an += da * Math.min(1, dt * 6); if (st.con >= 1 && dt === 0) b.an = b.e ? Math.PI : 0; if (sp < 40) b.ph += sp * 0.55; b.x = x; b.y = y;
        carabe(ctx, x, y, b.an, L, b.e, dv[b.e], b.v, b.ph); });
      /* migrants sur le tronc */
      if (nm > 0 && st.sep > 0.9 && st.con < 0.1){ var cyc = st.T * Math.min(1, 0.25 + nm * 0.2) * 0.55, u = cyc % 1, e = Math.floor(cyc) % 2, xm = cx + (e ? -1 : 1) * D.lerp(-1, 1, u) * (wr / 2 + 34); carabe(ctx, xm, yp - 1, e ? Math.PI : 0, L * 0.92, e, dv[e], 0, st.T * 14, {al: Math.min(1, u * 7, (1 - u) * 7)}); }
      /* couples mixtes : descendants fertiles ou non */
      if (st.con > 0.98) for (i = 0; i < NC; i++){ var a = D.u(st.rv, i, i + 1); if (a <= 0) continue; var vx1 = x0 + (i % nCol + 0.5) * colP, vy1 = y0 + 8 + (Math.floor(i / nCol) + 0.5) * rowP + (mob ? 9 : 16), rr = (mob ? 9.5 : 13) * (0.6 + 0.4 * D.ease(a)); verdict(ctx, vx1, vy1 - (mob ? 27 : 36), rr, i < nf); if (i < nf && a >= 1) D.raw(ctx, function(){ [[-7, 0], [0, 3], [7, 0], [-3.5, 7], [3.5, 7]].forEach(function(z){ ctx.fillStyle = "#fffaf0"; ctx.strokeStyle = "rgba(120,95,50,.7)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.ellipse(vx1 + z[0] * ke, vy1 + L * 0.42 + z[1] * ke, 3.6 * ke, 2.7 * ke, 0.3, 0, 6.2832); ctx.fill(); ctx.stroke(); }); }); }
      ctx.restore();
      if (reg > 0.6 && st.con < 0.4){ ctx.save(); ctx.globalAlpha = Math.min(D.u(reg, 0.6, 1), 1 - st.con / 0.4); var ml = ss.value > 0; D.tag(ctx, ml ? "groupe 1 · humide" : "groupe 1", x0 + 10, y0 + 20, {a: "left", s: 13, c: D.GREEN}); D.tag(ctx, ml ? "groupe 2 · sec" : "groupe 2", x0 + w - 10, y0 + 20, {a: "right", s: 13, c: D.OTX}); ctx.restore(); }
      if (st.sep > 0.9 && st.con < 0.1){ D.tag(ctx, nm ? D.nz(nm, 2) + " migrant" + (nm >= 2 ? "s" : "") + " / génération" : "aucun migrant", cx, y0 + hs - 19, {s: 13, c: nm ? D.BLUE : D.INK}); var hx1 = cx + wr / 2 + 3, hy1 = y0 + hs * 0.27; G.hb = [hx1, hy1]; D.dot(ctx, hx1, hy1, D.BLUE, 8); D.line(ctx, [[hx1 - 3.4, hy1], [hx1 + 3.4, hy1]], D.BLUE, 2); if (!on) D.appel(ctx, hx1, hy1, 9, D.BLUE, st.T); }
      /* ---- en bas : le portrait de chaque groupe et le nombre de différences ---- */
      var y1 = y0 + hs + 8, h1 = VH - 10 - y1, col = mob ? 100 : 148, Lp = mob ? 74 : 88, xc = 14 + col / 2; D.card(ctx, 10, y1, W - 20, h1);
      [0, 1].forEach(function(e){ var yy = y1 + 37 + e * 94, n = e ? d2 : d1; carabe(ctx, xc, yy, 0, Lp, e, dv[e], 0, 0.6 + 0.25 * Math.sin(st.T * 1.6 + e)); D.fit(ctx, [n + (n > 1 ? " mutations propres" : " mutation propre"), n + (n > 1 ? " propres" : " propre")], xc, yy + (mob ? 37 : 41), col + 2, {s: mob ? 13 : 12.4, w: 800, c: e ? D.OTX : D.GREEN}); });
      var ymx = Math.max(30, Math.ceil((Math.max(E.mx, st.gh ? EV.mx : 0) + 2) / 10) * 10), yt = [], pas = ymx > 60 ? 20 : 10; for (i = 0; i <= ymx; i += pas) yt.push([i, i ? String(i) : null]); D.fit(ctx, ["différences fixées entre les deux groupes", "différences entre groupes"], W - 22, y1 + 17, W - col - 40, {s: 13.5, w: 800, a: "right"});
      var ax = G.ax = D.plot(ctx, {L: col + 46, R: W - 28, T: y1 + 36, B: y1 + h1 - 40, x0: 0, x1: GEN, y0: 0, y1: ymx, xt: [[0, "0"], [50, "50"], [100, "100"], [150, "150"], [200, "200"]], yt: yt}); D.T(ctx, "générations", ax.R, ax.B + 27, {s: 12.6, w: 700, c: D.MUT, a: "right"});
      D.line(ctx, [[ax.L, ax.Y(SEUIL)], [ax.R, ax.Y(SEUIL)]], D.RED, 1.8, [6, 4]);
      function marche(Z, gm, cc, lw, dash){ var p = [[ax.X(0), ax.Y(0)]], q; for (q = 1; q <= gm; q++){ var v = Z.a[q] + Z.b[q], u = Z.a[q - 1] + Z.b[q - 1]; if (v !== u) p.push([ax.X(q), ax.Y(u)], [ax.X(q), ax.Y(v)]); } p.push([ax.X(gm), ax.Y(Z.a[gm] + Z.b[gm])]); D.line(ctx, p, cc, lw, dash); }
      if (st.gh){ marche(EV, GEN, "#9aa7b8", 2); D.T(ctx, "sans migrant", ax.X(118), ax.Y(EV.a[118] + EV.b[118]) - 14, {s: 12.4, w: 700, c: D.MUT, a: "right", halo: true}); }
      marche(E, g, D.BLUE, 3.4); if (!st.gh || ax.R - ax.L > 260) D.fit(ctx, ["seuil : 20", "20"], ax.L + 6, ax.Y(SEUIL) - 10, 90, {s: 12.6, w: 800, c: D.RED, a: "left", halo: true});
      var dx = ax.X(g), dy = ax.Y(d); D.dot(ctx, dx, dy, D.BLUE, 6.5); if (!on && g < 60) D.appel(ctx, dx, dy, 9, D.BLUE, st.T); if (g > 0){ var gr = g > 150; D.T(ctx, String(d), gr ? dx - 12 : dx + 12, dy - 13, {s: 17, w: 800, c: D.BLUE, a: gr ? "right" : "left", halo: true}); }
      V.end();
      ro.set(0, on && t < 3.2 ? "?" : String(d)); ro.set(1, fini ? nf + " sur 8" : "?"); ro.set(2, !fini ? "?" : nf === 0 ? "deux" : nf === NC ? "une seule" : "séparation en cours");
      var mod = "Modèle simplifié : " + Ns.value + " carabes par groupe (8 dessinés), mutations plus fréquentes qu'en réalité, pour tenir en 200 générations. Différence fixée = mutation portée par tout un groupe, absente de l'autre.";
      if (on || st.play) nt(mod); else if (!fini) nt("Remets les groupes en contact pour savoir si les couples mixtes restent fertiles. " + mod);
      else nt((nf === 0 ? "À partir de 20 différences fixées, ce modèle ne donne plus aucun couple mixte fertile : isolement reproductif, donc deux espèces. " : nf === NC ? (nm > 0 ? "Les migrants apportent leurs allèles à l'autre groupe : une mutation se perd ou se répand partout, elle ne sépare plus les groupes. " : "Trop peu de différences pour l'instant : les couples mixtes sont encore fertiles. ") : "Les groupes ont divergé, mais certains couples mixtes sont encore fertiles : la spéciation n'est pas terminée. ") + "Tirage au hasard : essaie-en un autre. Seuil de 20 = convention du modèle.", nf === 0 ? "warn" : "ok");
    }
    start(); k.draw(function(){ render(0); });
    k.loop(function(){ var dt = tick(); st.T += dt; if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); }
      else { var vc = vue.value === "con" ? 1 : 0; st.con = D.clamp(st.con + (vc ? 1 : -1) * dt * 1.1, 0, 1); st.sep = D.clamp(st.sep + (vc ? -1 : 1) * dt * 1.4, 0, 1); if (vc && st.con >= 1) st.rv = Math.min(NC, st.rv + dt * 9); if (!vc) st.rv = 0;
        if (st.play && !st.drag){ st.g = Math.min(GEN, st.g + dt * 42); gs.set(Math.round(st.g)); if (st.g >= GEN) st.play = 0; } }
      render(dt); }).play();
  }
});
})();
/* </v8 b6-c07-speciation> */

/* ---------- séquences et horloge moléculaire ---------- */
(function(){
  var BASE = "ATGCCGTAGCTAAGCTTGACGATCCGATATCGGTAC", NAMES = ["Humain", "Chimpanzé", "Gorille", "Orang-outan", "Macaque"];
  var L0 = BASE + "AGCT"; /* 40 nucléotides */
  var CYC = {A: "C", C: "G", G: "T", T: "A"};
  function mut(seq, pos){ var a = seq.split(""); a[pos] = CYC[a[pos]]; return a.join(""); }
  function apply(seq, list){ list.forEach(function(p){ seq = mut(seq, p); }); return seq; }
  /* positions de mutations (toutes distinctes) le long des branches */
  var ROOT = L0, N1 = apply(ROOT, [3, 17]), N2 = apply(N1, [8, 26]), N3 = apply(N2, [11, 33]);
  var SEQ = [apply(N3, [5]), apply(N3, [22]), apply(N2, [14, 29, 37]), apply(N1, [0, 7, 19, 24, 35]), apply(ROOT, [1, 6, 12, 16, 21, 28, 31, 38])];
  function dist(a, b){ var d = 0; for (var i = 0; i < a.length; i++) if (a[i] !== b[i]) d++; return d; }
  var D = SEQ.map(function(a){ return SEQ.map(function(b){ return dist(a, b); }); });

  /* <v8 b6-c07-sequences> */
(function(){
var D = SFA.LX8;
/* refonte vague 8 (31/12/2026) : deux séquences se superposent, les différences s'allument, puis leur nombre donne l'arbre. Séquences d'exemple, inventées. */
var NOM = ["Humain", "Chimpanzé", "Gorille", "Orang-outan", "Macaque"], LE = ["l'humain", "le chimpanzé", "le gorille", "l'orang-outan", "le macaque"], MIN = ["humain", "chimpanzé", "gorille", "orang-outan", "macaque"], NS = 5, LG = 40, SEP = [5, 1, 3, 1];
var SUI = {A: "G", G: "C", C: "T", T: "A"};
/* mutations placées une à une sur les branches d'un arbre d'exemple (sites tous distincts) */
function mute(s, L){ var a = s.split(""); L.forEach(function(i){ a[i] = SUI[a[i]]; }); return a.join(""); }
var ANC = "GATCCTAGGCATTACGGATCTTGACCAGTCAGATTGCACT", NA = mute(ANC, [4, 15, 27, 36]), NB = mute(NA, [10]), NC = mute(NB, [31]);
var SEQ0 = [mute(NC, [13, 24]), mute(NC, [7, 35]), mute(NB, [2, 21, 29]), mute(NA, [6, 17, 25, 34]), mute(ANC, [1, 8, 12, 19, 22, 30, 33, 39])];
function ecart(a, b){ var n = 0; for (var i = 0; i < LG; i++) if (a[i] !== b[i]) n++; return n; }
/* regroupement des plus proches (distance moyenne entre groupes) */
function grouper(Q){ var g = Q.map(function(s, i){ return {m: [i], h: 0, i: i}; }), out = [], i, j;
  while (g.length > 1){ var bst = null; for (i = 0; i < g.length; i++) for (j = i + 1; j < g.length; j++){ var d = 0, n = 0; g[i].m.forEach(function(x){ g[j].m.forEach(function(y){ d += ecart(Q[x], Q[y]); n++; }); }); d /= n; if (!bst || d < bst.d - 1e-9) bst = {i: i, j: j, d: d}; }
    var a = g[bst.i], b = g[bst.j], k2 = Math.min.apply(0, a.m) < Math.min.apply(0, b.m) ? [a, b] : [b, a], c = {m: k2[0].m.concat(k2[1].m), h: bst.d / 2, d: bst.d, k: k2}; out.push(c); g.splice(bst.j, 1); g.splice(bst.i, 1); g.push(c); }
  return {r: g[0], n: out}; }
/* têtes de primates de profil, tournées vers la droite, à deux tons : pelage (ou cheveux) et peau ; courbes lissées passant par des points, dans un médaillon neutre */
var TETE = [
  {f: ["#54422f", "#2f4a6b"], p: "#d8a684", cou: [[-0.5, 1.2], [-0.4, 0.62], [-0.36, 0.3], [0, 0.2], [0.24, 0.62], [0.3, 0.84], [0.5, 1.2]],
   peau: [[-0.3, 0.42], [-0.34, -0.2], [-0.1, -0.66], [0.24, -0.66], [0.44, -0.44], [0.49, -0.2], [0.47, -0.08], [0.55, 0.06], [0.64, 0.19], [0.6, 0.25], [0.5, 0.27], [0.55, 0.35], [0.51, 0.4], [0.54, 0.46], [0.47, 0.52], [0.49, 0.62], [0.4, 0.72], [0.22, 0.7], [0, 0.56]],
   poil: [[-0.36, 0.46], [-0.5, 0.2], [-0.62, -0.14], [-0.58, -0.5], [-0.3, -0.8], [0.08, -0.86], [0.38, -0.7], [0.44, -0.46], [0.3, -0.46], [0.16, -0.4], [0.08, -0.16], [0.02, 0.06], [-0.08, 0.02], [-0.18, 0.14], [-0.2, 0.34]], ore: [-0.1, 0.06, 0.085, 0.13, 1], oeil: [0.36, -0.02], bouche: [[0.53, 0.4], [0.4, 0.41]], sourcil: [[0.27, -0.13], [0.43, -0.13]]},
  {f: ["#3a3330"], p: "#c79f83", cou: [[-0.75, 1.2], [-0.66, 0.5], [-0.4, 0.1], [0.06, 0.4], [0.2, 0.74], [0.3, 1.2]],
   poil: [[-0.5, 0.5], [-0.64, 0.1], [-0.62, -0.28], [-0.4, -0.6], [-0.06, -0.7], [0.22, -0.56], [0.34, -0.34], [0.34, 0], [0.3, 0.4], [0.16, 0.66], [-0.16, 0.66]],
   peau: [[0.16, -0.36], [0.32, -0.38], [0.44, -0.3], [0.42, -0.18], [0.44, -0.04], [0.56, 0.1], [0.72, 0.22], [0.8, 0.36], [0.76, 0.46], [0.78, 0.54], [0.66, 0.64], [0.46, 0.7], [0.26, 0.6], [0.12, 0.34], [0.1, 0.02], [0.12, -0.2]], ore: [-0.24, -0.02, 0.17, 0.22, 1], oeil: [0.31, -0.16], bouche: [[0.77, 0.47], [0.44, 0.46]], nar: [0.63, 0.2], sourcil: [[0.18, -0.31], [0.43, -0.29]]},
  {f: ["#33363d"], p: "#6d6a73", cou: [[-0.98, 1.2], [-0.86, 0.3], [-0.5, -0.1], [0.06, 0.4], [0.22, 0.78], [0.3, 1.2]],
   poil: [[-0.6, 0.5], [-0.72, 0.04], [-0.64, -0.4], [-0.36, -0.78], [-0.1, -0.86], [0.14, -0.66], [0.32, -0.42], [0.36, 0], [0.3, 0.44], [0.16, 0.72], [-0.2, 0.7]],
   peau: [[0.12, -0.38], [0.32, -0.44], [0.5, -0.36], [0.48, -0.22], [0.48, -0.06], [0.56, 0.08], [0.68, 0.2], [0.76, 0.36], [0.74, 0.48], [0.74, 0.58], [0.6, 0.7], [0.4, 0.74], [0.24, 0.62], [0.12, 0.34], [0.08, 0], [0.08, -0.22]], ore: [-0.2, -0.06, 0.08, 0.11, 1], oeil: [0.34, -0.19], bouche: [[0.74, 0.5], [0.4, 0.54]], nar: [0.62, 0.17], sourcil: [[0.14, -0.35], [0.47, -0.33]]},
  {f: ["#a8552b"], p: "#8d6c5f", cou: [[-0.94, 1.2], [-0.78, 0.4], [-0.5, 0], [0.1, 0.4], [0.34, 0.9], [0.44, 1.2]],
   poil: [[-0.56, 0.6], [-0.64, 0.1], [-0.58, -0.36], [-0.34, -0.72], [-0.02, -0.84], [0.24, -0.7], [0.34, -0.44], [0.34, 0], [0.38, 0.5], [0.44, 0.84], [0.2, 0.96], [-0.2, 0.86]],
   peau: [[0.12, -0.44], [0.28, -0.46], [0.36, -0.34], [0.35, -0.18], [0.34, -0.04], [0.42, 0.1], [0.58, 0.22], [0.7, 0.36], [0.68, 0.46], [0.7, 0.54], [0.58, 0.64], [0.4, 0.66], [0.24, 0.54], [0.12, 0.3], [0.06, 0], [0.06, -0.24]], ore: [-0.18, 0, 0.065, 0.09, 1], oeil: [0.24, -0.16], bouche: [[0.68, 0.47], [0.36, 0.46]], nar: [0.47, 0.17], sourcil: [[0.14, -0.27], [0.33, -0.27]]},
  {f: ["#94836a"], p: "#dba893", cou: [[-0.7, 1.2], [-0.56, 0.5], [-0.3, 0.1], [0.06, 0.34], [0.14, 0.7], [0.22, 1.2]],
   poil: [[-0.4, 0.5], [-0.56, 0.12], [-0.56, -0.26], [-0.36, -0.56], [-0.04, -0.64], [0.24, -0.52], [0.36, -0.34], [0.34, -0.04], [0.26, 0.3], [0.1, 0.56], [-0.16, 0.58]],
   peau: [[0.2, -0.34], [0.34, -0.36], [0.42, -0.26], [0.42, -0.12], [0.5, 0.04], [0.62, 0.18], [0.7, 0.3], [0.67, 0.4], [0.62, 0.5], [0.46, 0.56], [0.28, 0.48], [0.16, 0.26], [0.14, 0], [0.14, -0.2]], ore: [-0.22, -0.02, 0.11, 0.15, 1], oeil: [0.31, -0.14], bouche: [[0.66, 0.4], [0.42, 0.39]], nar: [0.63, 0.22], sourcil: [[0.2, -0.27], [0.41, -0.25]]}];
function lisse(ctx, P){ var n = P.length, i; ctx.beginPath(); ctx.moveTo(P[0][0], P[0][1]); for (i = 0; i < n; i++){ var a = P[(i + n - 1) % n], b = P[i], c = P[(i + 1) % n], d = P[(i + 2) % n]; ctx.bezierCurveTo(b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6, c[0] - (d[0] - b[0]) / 6, c[1] - (d[1] - b[1]) / 6, c[0], c[1]); } ctx.closePath(); }
function tete(ctx, x, y, r, e, bord, bw){ D.raw(ctx, function(){ var F = TETE[e], f = F.f[0], p = F.p, pf = D.shade(p, -0.2), tr = D.shade(p, -0.55); ctx.save(); ctx.translate(x, y); ctx.scale(r, r);
    ctx.beginPath(); ctx.arc(0, 0, 1, 0, 6.2832); ctx.fillStyle = "#dbe2ec"; ctx.fill(); ctx.save(); ctx.clip(); ctx.translate(-0.06, 0.04);
    lisse(ctx, F.cou); ctx.fillStyle = e ? D.shade(f, -0.14) : pf; ctx.fill(); if (!e){ ctx.beginPath(); ctx.ellipse(-0.06, 1.24, 0.86, 0.44, 0, 0, 6.2832); ctx.fillStyle = F.f[1]; ctx.fill(); }
    lisse(ctx, e ? F.poil : F.peau); ctx.fillStyle = e ? f : p; ctx.fill(); lisse(ctx, e ? F.peau : F.poil); ctx.fillStyle = e ? p : f; ctx.fill();
    var o = F.ore; ctx.beginPath(); ctx.ellipse(o[0], o[1], o[2], o[3], 0.12, 0, 6.2832); ctx.fillStyle = e ? p : D.shade(p, -0.08); ctx.fill(); ctx.beginPath(); ctx.ellipse(o[0] + o[2] * 0.12, o[1] + o[3] * 0.06, o[2] * 0.55, o[3] * 0.6, 0.12, 0, 6.2832); ctx.fillStyle = pf; ctx.fill();
    D.line(ctx, F.sourcil, e ? D.shade(p, -0.32) : f, e ? 0.085 : 0.05); D.line(ctx, F.bouche, tr, 0.035); D.disc(ctx, F.oeil[0], F.oeil[1], 0.05, "#1b1512"); if (F.nar) D.disc(ctx, F.nar[0], F.nar[1], 0.032, tr);
    ctx.restore(); ctx.restore(); ctx.strokeStyle = bord || "rgba(90,110,140,.55)"; ctx.lineWidth = bw || 1.4; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.stroke(); }); }
SFA.sim({
  id: "b6-c07-sequences", ch: "c07", tag: "Quantitatif",
  titre: "Comparer des séquences d'ADN : moins de différences, plus proche parent",
  resume: "Deux séquences se superposent, les différences s'allument : leur nombre donne la parenté, puis l'arbre.",
  but: "Le même morceau de gène chez cinq primates : 40 nucléotides, séquences d'exemple inventées. Superpose deux séquences en glissant celle du bas, choisis une autre espèce en la touchant, ou touche un nucléotide pour ajouter une mutation : l'arbre se recalcule.",
  aRetenir: "Deux espèces héritent leurs séquences d'un ancêtre commun, puis chaque lignée accumule ses propres mutations. Moins il y a de différences, plus l'ancêtre commun est récent, donc plus la parenté est proche. En réunissant à chaque étape les séquences les plus proches, on obtient un arbre. Pour aller plus loin : si les mutations s'accumulent à vitesse v à peu près constante (horloge moléculaire), la séparation date de T = d / (2v), avec d la part de nucléotides différents.",
  piege: "On divise par 2v, et pas par v : après la séparation, les deux lignées mutent chacune de leur côté. Et l'horloge moléculaire est une approximation : v change selon le gène et la lignée. Avec 40 nucléotides, une seule mutation de plus déplace la date ; les vraies études en comparent des milliers.",
  build: function(k, S){
    var VH = 610, c = k.canvas(VH, {studio: true}), V = D.view(c, VH), tick = D.clock(), G = {}, TF = 27.5, i0;
    var st = {a: 0, b: 1, s: 1, q: LG, m: 1, tr: 4, T: 0, vu: [], date: 1, hi: 0, mut: null, drag: 0}, Q = SEQ0.slice(), A = grouper(Q); for (i0 = 0; i0 < NS; i0++) st.vu.push(LG);
    var opts = NOM.map(function(n, i){ return [i, n]; });
    var sa = k.select("Séquence 1 (en bleu)", opts, 0, function(v){ choisir(+v, +v === st.b ? st.a : st.b); }), sb = k.select("Séquence 2 (en orange)", opts, 1, function(v){ choisir(+v === st.a ? st.b : st.a, +v); });
    var vue = k.seg("En bas", [["arbre", "l'arbre"], ["nb", "les différences"]], "arbre", function(){ stop(); });
    var mu = k.slider("Vitesse de mutation v (× 10⁻⁹ par nucléotide et par an)", 2, 14, 1, 7, "", function(){ stop(); });
    k.button("Séquences de départ", function(){ stop(); Q = SEQ0.slice(); A = grouper(Q); st.mut = null; }, true);
    var demo = D.demo(k, start), ro = k.readouts(["Différences", "Part des nucléotides différents", "Séparation estimée"]), nt = D.note(k);
    function plein(){ st.s = 1; st.q = LG; st.m = vue.value === "arbre" ? 1 : 0; st.tr = 4; st.date = 1; st.hi = 0; for (var i = 0; i < NS; i++) st.vu[i] = LG; }
    function stop(){ if (demo.on){ demo.stop(); plein(); } st.m = vue.value === "arbre" ? 1 : 0; }
    function choisir(a, b){ stop(); st.a = a; st.b = b; sa.set(a); sb.set(b); st.s = 0; st.q = 0; st.anim = 1; }
    function start(){ Q = SEQ0.slice(); A = grouper(Q); st.mut = null; st.anim = 0; vue.set("arbre"); mu.set(7); drive(0); }
    /* ---- démo : tout l'état se déduit du temps t ---- */
    function drive(t){ var j = t < 5.8 ? 1 : t < 7.4 ? 2 : t < 9 ? 3 : t < 10.6 ? 4 : 1, t0 = [0, 1.6, 5.8, 7.4, 9][j]; st.a = 0; st.b = j;
      if (t < 5.8){ st.s = D.ease(D.u(t, 1.6, 2.7)); st.q = LG * D.u(t, 2.7, 3.85); }
      else if (t < 10.6){ st.s = D.ease(D.u(t, t0 + 0.1, t0 + 0.6)); st.q = LG * D.u(t, t0 + 0.6, t0 + 1.25); }
      else { st.s = 1; st.q = LG; }
      for (var i = 1; i < NS; i++) st.vu[i] = i === 1 ? LG * D.u(t, 2.7, 3.85) : LG * D.u(t, [0, 0, 5.8, 7.4, 9][i] + 0.6, [0, 0, 5.8, 7.4, 9][i] + 1.25);
      st.hi = D.u(t, 10.6, 11); st.m = D.ease(D.u(t, 14, 14.7)); st.tr = D.u(t, 14.9, 15.9) + D.u(t, 16.3, 17.1) + D.u(t, 17.5, 18.3) + D.u(t, 18.7, 19.7); st.date = t > 21.4 ? 1 : 0; if (sa.value !== "0") sa.set(0); if (+sb.value !== j) sb.set(j); }
    function titre(t){ return D.titre(t, [[0, "Notre plus proche cousin ?", ["le même gène chez cinq primates : 40 nucléotides", "le même gène chez cinq primates"]],
        [1.6, "On superpose, on compare", ["deux lettres différentes : une mutation dans l'une des lignées", "deux lettres différentes : une mutation"]],
        [3.9, [["Chimpanzé : 4 différences", D.RED]], ["sur 40 nucléotides comparés avec l'humain", "sur 40 nucléotides comparés"]],
        [5.8, "Et les trois autres ?", ["chaque séquence est comparée à celle de l'humain", "chacun est comparé à l'humain"]],
        [10.6, [["Le plus proche : le chimpanzé", D.GREEN]], ["4 différences, contre 6, 8 et 16 : ancêtre commun plus récent", "4 différences, contre 6, 8 et 16"]],
        [14, "Et ces nombres font un arbre", ["on réunit d'abord les séquences les plus proches", "on réunit d'abord les plus proches"]],
        [19.7, "Plus de différences, plus loin", ["16 différences : l'ancêtre commun avec le macaque est le plus ancien", "macaque : ancêtre commun le plus ancien"]],
        [21.4, [["Séparés il y a ≈ 7 millions d'années", D.BLUE]], ["humain et chimpanzé : T = d/(2v), avec v constante", "T = d/(2v), avec v constante"]],
        [24.6, "Moins de différences, plus proches", ["le nombre de différences mesure la parenté", "les différences mesurent la parenté"]]]); }
    /* ---- gestes : glisser la séquence du bas, toucher une espèce, toucher un nucléotide ---- */
    c.pointer(function(type, p0){ var p = V.pt(p0), i, h = "", v = -1; (G.sp || []).forEach(function(R, j){ if (D.inBox(R, p)){ h = "sp"; v = j; } });
      if (!h) (G.bl || []).forEach(function(R, j){ if (D.inBox(R, p, 4)){ var q = Math.floor((p.x - R[0]) / G.cw); if (st.s > 0.98 && st.q >= LG){ h = "nt"; v = j * 20 + D.clamp(q, 0, 19); } else h = "gl"; } });
      if (D.inBox(G.gr, p, 8)) h = "gl";
      if (type === "move"){ c.cv.style.cursor = h === "gl" ? "ns-resize" : h ? "pointer" : "default"; return; }
      if (type === "down"){ if (h === "sp"){ if (v !== st.a) choisir(st.a, v); else choisir(st.b, st.a); } else if (h){ stop(); st.anim = 0; st.drag = 1; st.y0 = p.y; st.s0 = st.s; st.nt = h === "nt" ? v : -1; st.bouge = 0; } }
      if (type === "drag" && st.drag){ if (Math.abs(p.y - st.y0) > 5) st.bouge = 1; if (st.bouge){ st.s = D.clamp(st.s0 - (p.y - st.y0) / 26, 0, 1); if (st.s < 0.98) st.q = 0; else if (st.q < LG) st.anim = 1; } }
      if (type === "up" && st.drag){ st.drag = 0; if (!st.bouge && st.nt >= 0){ Q = Q.slice(); Q[st.b] = mute(Q[st.b], [st.nt]); A = grouper(Q); st.mut = [st.b, st.nt]; } else st.anim = st.s > 0.45 ? 1 : 0; if (st.s <= 0.45) st.s = 0; }
      if (type !== "move") k.redraw(); });
    /* ---- dessin ---- */
    var TN = {A: ["#cfe9dc", "#0d5c45"], T: ["#dfd6f4", "#4d2ba0"], G: ["#fae3b4", "#7d4a00"], C: ["#cfe2f7", "#164f8d"]}, TNn = {A: ["#1f4a3d", "#a6e6cd"], T: ["#3b3166", "#d3c6ff"], G: ["#5b4520", "#ffdf9e"], C: ["#1f4169", "#b5d8ff"]};
    function pave(ctx, x, y, w, h, bg, l, ink, fs, r){ D.rr(ctx, x + 0.6, y, w - 1.2, h, r == null ? 4 : r); ctx.fillStyle = bg; ctx.fill(); if (l) D.T(ctx, l, x + w / 2, y + h / 2 + 0.8, {s: fs, w: 800, c: ink}); }
    function bloc(ctx, j, ym, W, dk){ var x0 = G.x0, cw = G.cw, g = (1 - st.s) * 26, th = 24, a = Q[st.a], b = Q[st.b], fs = Math.min(16, Math.max(12.2, cw * 0.62)), i, N = dk ? TNn : TN;
      D.raw(ctx, function(){ var w = cw * 20, u = D.u(st.q, j * 20, j * 20 + 20), al = 1 - 0.65 * u;
        [[ym - g / 2 - th - 7, D.BLUE], [ym + g / 2 + th + 3, D.ORANGE]].forEach(function(z){ ctx.save(); ctx.globalAlpha *= al; D.rr(ctx, x0, z[0], w, 4, 2); ctx.fillStyle = D.nt(ctx, z[1]); ctx.fill(); ctx.restore(); });
        for (i = 0; i < 20; i++){ var n = j * 20 + i, la = a[n], lb = b[n], x = x0 + i * cw, m = st.s >= 0.98 ? D.ease(D.u(st.q * 1.07, n, n + 2.5)) : 0, y1 = ym - g / 2 - th, y2 = ym + g / 2;
          if (m <= 0){ pave(ctx, x, y1, cw, th - 0.6, N[la][0], la, N[la][1], fs); pave(ctx, x, y2 + 0.6, cw, th - 0.6, N[lb][0], lb, N[lb][1], fs); }
          else if (la === lb){ var h = D.lerp(48, 30, m), gr = dk ? "#22324d" : "#edf1f6"; pave(ctx, x, ym - h / 2, cw, h, m > 0.5 ? gr : N[la][0], la, m > 0.5 ? (dk ? "#8fa1bd" : "#8b98a9") : N[la][1], fs); }
          else { var e = 5 * Math.sin(m * Math.PI) + 2 * m; ctx.save(); if (!dk){ ctx.shadowColor = "rgba(200,55,45,.4)"; ctx.shadowBlur = 8 * m; } D.rr(ctx, x + 0.2, ym - th - e, cw - 0.4, 2 * th + 2 * e, 5); ctx.fillStyle = "#c8372d"; ctx.fill(); ctx.restore(); D.T(ctx, la, x + cw / 2, ym - 12 - e / 2, {s: fs + 1, w: 800, c: "#ffffff"}); D.T(ctx, lb, x + cw / 2, ym + 12.5 + e / 2, {s: fs + 1, w: 800, c: "#ffffff"}); D.line(ctx, [[x + 3, ym], [x + cw - 3, ym]], "rgba(255,255,255,.55)", 1); if (st.mut && st.mut[0] === st.b && st.mut[1] === n && !demo.on){ D.rr(ctx, x - 1.4, ym - th - e - 2, cw + 2.8, 2 * th + 2 * e + 4, 6); ctx.strokeStyle = D.nt(ctx, D.ORANGE); ctx.lineWidth = 2; ctx.stroke(); } } }
        var qx = st.q - j * 20; if (st.s >= 0.98 && qx > 0 && qx < 20){ ctx.save(); ctx.shadowColor = D.nt(ctx, D.BLUE); ctx.shadowBlur = 10; [-1, 1].forEach(function(z){ D.line(ctx, [[x0 + qx * cw, ym + z * 27], [x0 + qx * cw, ym + z * 40]], D.nt(ctx, D.BLUE), 4); }); ctx.restore(); } });
      G.bl[j] = [x0, ym - g / 2 - th, x0 + cw * 20, ym + g / 2 + th]; }
    function vuDe(j, q){ var n = 0; for (var i = 0; i < Math.min(LG, q); i++) if (Q[st.a][i] !== Q[j][i]) n++; return n; }
    function chemin(){ var o = []; (function f(n){ var ia = n.m.indexOf(st.a) >= 0, ib = n.m.indexOf(st.b) >= 0; if (ia && ib){ var kk = (n.k || []).filter(function(z){ return z.m.indexOf(st.a) >= 0 && z.m.indexOf(st.b) >= 0; })[0]; if (kk) f(kk); else o = n; } })(A.r); return o; }
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, i, d = ecart(Q[st.a], Q[st.b]), fini = st.q >= LG && st.s >= 0.98, T = d / LG / (2 * mu.value * 1e-9) / 1e6, vd = vuDe(st.b, st.q);
      if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2]); }
      else D.head(ctx, W, fini ? [[d + (d > 1 ? " différences" : " différence"), D.RED], [" sur 40", D.INK]] : "Superpose les séquences", fini ? ["entre " + LE[st.a] + " et " + LE[st.b] + " : " + D.nz(d * 2.5, 1) + " % des nucléotides", MIN[st.a] + " et " + MIN[st.b] + " : " + D.nz(d * 2.5, 1) + " %"] : ["glisse la séquence orange vers la bleue", "glisse la séquence orange"]);
      /* ---- les deux séquences ---- */
      var y0 = 90, hc = 276; D.card(ctx, 10, y0, W - 20, hc); G.x0 = 20; G.cw = (W - 40) / 20; G.bl = [];
      tete(ctx, 40, y0 + 27, 19, st.a, D.nt(ctx, D.BLUE), 2.4); D.T(ctx, NOM[st.a], 66, y0 + 28, {s: mob ? 14 : 16, w: 800, c: D.BLUE, a: "left"}); tete(ctx, W - 40, y0 + 27, 19, st.b, D.nt(ctx, D.ORANGE), 2.4); D.T(ctx, NOM[st.b], W - 66, y0 + 28, {s: mob ? 14 : 16, w: 800, c: D.OTX, a: "right"});
      bloc(ctx, 0, y0 + 98, W, dk); bloc(ctx, 1, y0 + 190, W, dk);
      var yg = y0 + 190 + (1 - st.s) * 13 + 36; G.gr = [W / 2 - 24, yg - 7, W / 2 + 24, yg + 7];
      D.raw(ctx, function(){ D.rr(ctx, W / 2 - 20, yg - 5, 40, 10, 5); ctx.fillStyle = D.nt(ctx, D.ORANGE); ctx.fill(); [-6, 0, 6].forEach(function(z){ D.line(ctx, [[W / 2 + z, yg - 2], [W / 2 + z, yg + 2]], "rgba(255,255,255,.9)", 1.6); }); }); if (!on && !fini && !st.anim) D.appel(ctx, W / 2, yg, 14, D.ORANGE, st.T);
      var yl = y0 + hc - 18; D.raw(ctx, function(){ D.rr(ctx, 22, yl - 6, 12, 12, 3); ctx.fillStyle = dk ? "#2c3f5f" : "#d9e0e9"; ctx.fill(); }); var wl = D.T(ctx, "identique", 39, yl, {s: 12.6, w: 700, c: D.MUT, a: "left"}); D.raw(ctx, function(){ D.rr(ctx, 39 + wl + 12, yl - 6, 12, 12, 3); ctx.fillStyle = "#c8372d"; ctx.fill(); }); D.T(ctx, "différent", 39 + wl + 29, yl, {s: 12.6, w: 700, c: D.MUT, a: "left"});
      if (st.q > 0 && st.s >= 0.98) D.T(ctx, vd + (vd > 1 ? " différences" : " différence"), W - 22, yl, {s: mob ? 16 : 19, w: 800, c: D.RED, a: "right"});
      /* ---- en bas : les nombres, puis l'arbre ---- */
      var y1 = y0 + hc + 8, h1 = VH - 10 - y1, ys = y1 + 46, pas = 36, R = 14, xi = W - 22 - (mob ? 82 : 92) - 20, xL = 24, ord = [], mb = 1 - st.m, tr = st.tr; D.card(ctx, 10, y1, W - 20, h1); (function f(n){ if (n.k) n.k.forEach(f); else ord.push(n.i); })(A.r); G.sp = [];
      if (mb > 0 && mb < 1 || on) ord = [0, 1, 2, 3, 4]; if (st.m === 0) ord = [st.a].concat([0, 1, 2, 3, 4].filter(function(z){ return z !== st.a; }));
      D.fit(ctx, st.m < 0.5 ? ["différences avec " + LE[st.a] + ", sur 40 nucléotides", "différences avec " + LE[st.a]] : ["arbre obtenu : chaque nombre = différences entre les deux groupes réunis", "nombre = différences entre groupes réunis", "différences entre groupes réunis"], 22, y1 + 18, W - 44, {s: 13.5, w: 800, a: "left"});
      var yr = {}; ord.forEach(function(e, q){ yr[e] = ys + q * pas; });
      if (st.hi > 0 && mb > 0){ ctx.save(); ctx.globalAlpha = st.hi * mb; D.raw(ctx, function(){ D.rr(ctx, 16, yr[1] - 17, W - 32, 34, 9); ctx.fillStyle = dk ? "rgba(70,190,150,.18)" : "rgba(15,122,92,.12)"; ctx.fill(); }); ctx.restore(); }
      /* arbre */
      var hmax = Math.max(8, A.r.h) * 1.09, xf = xi - R - 6, X = function(z){ return xf - z / hmax * (xf - xL); }, ch = chemin(), dur = [];
      if (st.m > 0){ ctx.save(); ctx.globalAlpha = st.m; var pos = {}, tot = A.n.length, hot = function(n){ return ch && ch.m && n !== ch && n.m.every(function(z){ return ch.m.indexOf(z) >= 0; }) && (n.m.indexOf(st.a) >= 0 || n.m.indexOf(st.b) >= 0) && (!on || t > 19.7); };
        var col = function(n){ return hot(n) ? (n.m.indexOf(st.a) >= 0 ? D.BLUE : D.ORANGE) : "#5b6f8c"; }, yy = function(n){ return n.k ? (yy(n.k[0]) + yy(n.k[1])) / 2 : yr[n.i]; };
        A.n.forEach(function(n, q){ var p = D.clamp(tr - q, 0, 1); if (p <= 0) return; var u = D.ease(D.u(p, 0, 0.65)), w = D.ease(D.u(p, 0.6, 1)), xn = X(n.h); n.k.forEach(function(z){ var x1 = X(z.h), yz = yy(z), cz = col(z), wz = hot(z) ? 4.4 : 3; D.line(ctx, [[x1, yz], [D.lerp(x1, xn, u), yz]], cz, wz); if (w > 0) D.line(ctx, [[xn, yz], [xn, D.lerp(yz, yy(n), w)]], cz, wz); }); if (n === A.r && w >= 1) D.line(ctx, [[xn, yy(n)], [xn - 9, yy(n)]], "#5b6f8c", 3); if (w > 0.8) dur.push([xn, yy(n), n]); });
        dur.forEach(function(z){ var s = Math.abs(z[2].d - Math.round(z[2].d)) < 1e-9 ? String(Math.round(z[2].d)) : D.fx(z[2].d, 1), cache = !on && !fini && z[2] === ch, f = z[2] === ch && (on ? t > 19.7 : fini), rr = f ? 13 : 11.5; if (cache) s = "?"; if (mob) rr -= 1; D.raw(ctx, function(){ D.disc(ctx, z[0], z[1], rr, f ? "#c8372d" : dk ? "#22324d" : "#ffffff"); ctx.strokeStyle = f ? "#c8372d" : D.nt(ctx, "#5b6f8c"); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(z[0], z[1], rr, 0, 6.2832); ctx.stroke(); D.T(ctx, s, z[0], z[1] + 0.5, {s: s.length > 2 ? 12 : 13, w: 800, c: f ? "#ffffff" : D.nt(ctx, D.INK)}); }); }); ctx.restore(); }
      /* barres : un carré par différence */
      if (mb > 0){ ctx.save(); ctx.globalAlpha = mb; var xb = 22 + (mob ? 86 : 98) + 34, mx = 16; for (i = 0; i < NS; i++) mx = Math.max(mx, ecart(Q[st.a], Q[i])); var cs = Math.min(24, (W - 22 - 30 - xb) / mx); ord.forEach(function(e){ if (e === st.a){ D.T(ctx, "référence", xb, yr[e], {s: 13, w: 700, c: D.MUT, a: "left"}); return; } var n = vuDe(e, on ? st.vu[e] : LG); if (!on && e === st.b && !fini) n = vd; for (var q = 0; q < n; q++) D.raw(ctx, function(){ D.rr(ctx, xb + q * cs, yr[e] - 9, cs - 1.6, 18, Math.min(4, cs * 0.25)); ctx.fillStyle = D.lin(ctx, 0, yr[e] - 9, 0, yr[e] + 9, [[0, "#dc5a4f"], [1, "#bd3026"]]); ctx.fill(); }); D.T(ctx, on && st.vu[e] < LG || !on && e === st.b && !fini ? "?" : String(n), xb + n * cs + 6, yr[e] + 0.5, {s: 17, w: 800, c: on && st.vu[e] < LG ? D.MUT : D.RED, a: "left"}); }); ctx.restore(); }
      /* médaillons : à gauche pour les barres, à droite pour l'arbre */
      ord.forEach(function(e){ var x = D.lerp(36, xi, st.m), y = yr[e], s = e === st.a ? D.BLUE : e === st.b ? D.ORANGE : null; tete(ctx, x, y, R, e, s ? D.nt(ctx, s) : null, s ? 2.6 : 1.4); D.T(ctx, NOM[e], x + R + 6, y + 0.5, {s: mob ? 13 : 14.5, w: 800, c: e === st.a ? D.BLUE : e === st.b ? D.OTX : D.INK, a: "left", halo: st.m > 0 && st.m < 1}); G.sp[e] = [x - R - 4, y - 17, x + R + 6 + (mob ? 82 : 96), y + 17]; });
      V.end();
      ro.set(0, fini ? d + " sur 40" : "?"); ro.set(1, fini ? D.nz(d * 2.5, 1) + " %" : "?"); ro.set(2, !fini || on && !st.date ? "?" : d ? "≈ " + D.fx(T, 1) + " Ma" : "0 Ma");
      if (on && t < 21.4) nt("Séquences d'exemple, inventées : elles respectent l'ordre de parenté connu des cinq primates. Rouge = nucléotide différent.");
      else if (!fini) nt("Fais glisser la séquence orange vers la bleue : les nucléotides se comparent un à un.");
      else nt((st.mut && !on ? "Mutation ajoutée chez " + LE[st.mut[0]] + " (nucléotide n° " + (st.mut[1] + 1) + ") : tous les nombres sont recalculés. " : "") + (d ? "Horloge moléculaire : T = d/(2v) = " + D.nz(d / LG, 3) + " / (2 × " + mu.value + "·10<sup>−9</sup>) ≈ " + D.fx(T, 1) + " millions d'années (Ma). Séquences inventées, différences exagérées : en réalité, environ 1,2 % des nucléotides diffèrent entre l'humain et le chimpanzé, avec une vitesse v environ dix fois plus petite." : "Les deux séquences sont identiques : cela ne prouve pas qu'il s'agit de la même espèce, seulement que ce morceau de gène n'a pas changé. Séquences d'exemple."), "ok");
    }
    start(); k.draw(render);
    k.loop(function(){ var dt = tick(); st.T += dt; if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); }
      else if (st.anim && !st.drag){ if (st.s < 1) st.s = Math.min(1, st.s + dt * 1.6); else if (st.q < LG) st.q = Math.min(LG, st.q + dt * 34); else st.anim = 0; } else if (st.drag && st.s >= 0.98 && st.q < LG) st.q = Math.min(LG, st.q + dt * 34);
      render(); }).play();
  }
});
})();
/* </v8 b6-c07-sequences> */
})();

/* ---------- datation radiométrique ---------- */
SFA.sim({
  id: "b6-c07-datation", ch: "c07", tag: "Pour aller plus loin",
  titre: "Datation radiométrique : quel chronomètre pour quel âge ?",
  resume: "La quantité d'isotope père diminue de moitié à chaque demi-vie : on en déduit l'âge d'une roche ou d'un fossile, à condition de choisir le bon isotope.",
  but: "Mode « Désintégration » : choisis un isotope et le pourcentage d'isotope père encore présent ; l'âge s'affiche. Mode « Quel chronomètre ? » : fixe l'âge d'un échantillon et vois quels isotopes sont utilisables.",
  aRetenir: "Après n demi-vies, il reste (1/2)ⁿ de l'isotope père : âge = demi-vie × log₂(1/f), où f est la fraction restante. Les demi-vies : carbone 14 : 5 730 ans ; potassium 40 : 1,25 milliard d'années ; uranium 238 : 4,47 milliards d'années. Un chronomètre est fiable pour des âges de l'ordre de 0,1 à 10 demi-vies.",
  piege: "Le carbone 14 ne date pas les dinosaures (plus de 60 millions d'années) ni les roches : il n'en reste plus rien de mesurable au-delà d'environ 50 000 ans. On date un fossile grâce aux roches volcaniques encadrantes avec un isotope à longue demi-vie. Les valeurs de demi-vie sont arrondies.",
  build: function(k, S){
    var c = k.canvas(420), P = S.draw.palette;
    var ISO = {c14: ["Carbone 14", 5730, "ans"], k40: ["Potassium 40", 1.25e9, "ans"], u238: ["Uranium 238", 4.47e9, "ans"]};
    var mode = k.seg("Mode", [["d", "Désintégration"], ["q", "Quel chronomètre ?"]], "d");
    var iso = k.select("Isotope (mode Désintégration)", Object.keys(ISO).map(function(x){ return [x, ISO[x][0] + " (demi-vie " + (ISO[x][1] < 1e6 ? S.fmt(ISO[x][1], 0).replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " ans" : S.fmt(ISO[x][1] / 1e9, 2) + " Ga") + ")"]; }), "c14");
    var fr = k.slider("Isotope père restant (mode Désintégration)", 0.1, 100, 0.1, 25, "%");
    var la = k.slider("Âge (mode Chronomètre) : exposant de 10, en années", 3, 9.7, 0.1, 4.5, "");
    var ro = k.readouts(["Âge", "Demi-vies écoulées", "Fiabilité"]);
    var note = k.note("", "");
    function fmtAge(y){ return y >= 1e9 ? S.fmt(y / 1e9, 2) + " Ga" : y >= 1e6 ? S.fmt(y / 1e6, 1) + " Ma" : S.fmt(Math.round(y / 10) * 10, 0).replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " ans"; }
    k.draw(function(){
      c.clear(); var ctx = c.ctx;
      if (mode.value === "d"){
        var T = ISO[iso.value][1], f = fr.value / 100, n = Math.log2(1 / f), age = T * n;
        /* atomes */
        var cols = 20, rows = 5, cs = Math.min(15, (c.W - 28) / cols), ox = (c.W - cs * cols) / 2, rg = B.rng(5), order = []; for (var i = 0; i < 100; i++) order.push(i);
        for (i = 99; i > 0; i--){ var j = Math.floor(rg() * (i + 1)), t = order[i]; order[i] = order[j]; order[j] = t; }
        var remain = Math.round(f * 100);
        for (i = 0; i < 100; i++){ var idx = order.indexOf(i), isP = idx < remain; ctx.fillStyle = isP ? P.acc : "#e0942b"; ctx.beginPath(); ctx.arc(ox + (i % cols) * cs + cs / 2, 12 + Math.floor(i / cols) * cs + cs / 2, cs / 2 - 1.5, 0, 6.2832); ctx.fill(); }
        S.draw.text(c, "100 atomes : bleu = père (reste " + remain + "), orange = fils", c.W / 2, 12 + rows * cs + 14, {size: 12, color: P.grey});
        var ax = S.draw.axes(c, {x0: 0, x1: 10, y0: 0, y1: 100, stepX: 1, stepY: 25, t: 12 + rows * cs + 30, b: 32, xl: "demi-vies écoulées", yl: "% de père restant", l: 44});
        S.draw.fn(c, ax, function(x){ return 100 * Math.pow(0.5, x); }, P.acc, 2.8);
        S.draw.line(c, ax.X(n), ax.Y(f * 100), ax.X(n), ax.B, P.red, 1.3, [4, 3]); S.draw.line(c, ax.L, ax.Y(f * 100), ax.X(n), ax.Y(f * 100), P.red, 1.3, [4, 3]); S.draw.dot(c, ax.X(n), ax.Y(f * 100), 6, P.red);
        ro.set(0, fmtAge(age)); ro.set(1, S.fmt(n, 2));
        var rel = f < 0.001 ? "peu fiable (moins de 0,1 % restant)" : f > 0.9 ? "peu fiable (variation trop faible)" : "bonne";
        ro.set(2, rel);
        note.set(f < 0.001 ? "Il reste moins de 0,1 % d'isotope père : la quantité est trop faible pour une mesure précise." : f > 0.9 ? "Moins d'une demi-vie écoulée de façon marquée : il faut mesurer une très petite variation, d'où une grande incertitude." : "Âge = T½ × log₂(1/f) = " + fmtAge(T) + " × " + S.fmt(n, 2) + " = " + fmtAge(age) + ".", f < 0.001 || f > 0.9 ? "warn" : "ok");
      } else {
        var Y = Math.pow(10, la.value), items = Object.keys(ISO), ok = [];
        S.draw.text(c, "Âge de l'échantillon : " + fmtAge(Y), c.W / 2, 16, {size: 14, color: P.acc});
        items.forEach(function(x, q){
          var Th = ISO[x][1], fo = Math.pow(0.5, Y / Th), good = fo <= 0.9 && fo >= 0.001, y = 44 + q * 80;
          S.draw.text(c, ISO[x][0], 10, y, {align: "left", size: 13});
          ctx.fillStyle = "#e5e9ee"; ctx.fillRect(10, y + 14, c.W - 20, 22); ctx.fillStyle = good ? P.green : "#b0b9c4"; ctx.fillRect(10, y + 14, (c.W - 20) * Math.max(fo, 0.004), 22);
          S.draw.text(c, "reste " + (fo < 0.0001 ? "< 0,01" : S.fmt(fo * 100, fo < 0.1 ? 2 : 1)) + " % du père (" + S.fmt(Y / Th, 2) + (Y / Th >= 2 ? " demi-vies)" : " demi-vie)"), 16, y + 25, {align: "left", size: 12, color: good ? "#fff" : P.ink, bg: good ? null : "rgba(255,255,255,.7)"});
          S.draw.text(c, good ? "utilisable" : fo > 0.9 ? "trop peu désintégré" : "trop désintégré", c.W - 16, y, {align: "right", size: 12, color: good ? P.green : P.red}); if (good) ok.push(ISO[x][0]);
        });
        ro.set(0, fmtAge(Y)); ro.set(1, "—"); ro.set(2, ok.length ? ok.join(", ") : "aucun isotope utilisable");
        note.set(ok.length ? "Chronomètre(s) utilisable(s) : " + ok.join(", ") + " (entre 0,1 % et 90 % de père restant)." : "Aucun de ces trois isotopes ne convient à cet âge.", ok.length ? "ok" : "warn");
      }
    });
  }
});
})();
