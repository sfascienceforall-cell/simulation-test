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
/* Chapitre 9 · Écologie : populations, niches et interactions */
(function(){
var B = window.B6;

/* <v8 b6-c09-logistique> */
(function(){
var D = SFA.LX8;
/* refonte vague 8 (31/12/2026) : un lac en coupe qui se remplit de poissons jusqu'à sa capacité d'accueil, puis la pêche ; croissance logistique, valeurs d'exemple */
var AM = 40, AP = 20, KX = 1200, YX = 1300, DES = 10;   /* durée (ans), année où la pêche commence, plus grand lac, haut du graphe, poissons par dessin */
SFA.sim({
  id: "b6-c09-logistique", ch: "c09", tag: "Classique",
  titre: "Un lac se remplit de poissons : jusqu'où ?",
  resume: "20 poissons dans un lac : la population s'emballe, ralentit, puis se stabilise à la capacité d'accueil. Et si l'on pêche ?",
  but: "Une population de poissons grandit dans un lac. Glisse la rive pour agrandir ou réduire le lac, et le curseur du graphe pour changer d'année. À partir de l'an 20, tu peux pêcher une part de la population chaque année : jusqu'où peut-on aller sans vider le lac ?",
  aRetenir: "Croissance logistique : dN/dt = r·N·(1 − N/K). Au début, l'effectif N augmente presque comme une exponentielle ; la nourriture et l'espace limitent ensuite la croissance, qui s'annule à la capacité d'accueil K. La croissance est maximale pour N = K/2 et vaut r·K/4. Si l'on prélève chaque année une part h, l'effectif d'équilibre est K·(1 − h/r) ; si h ≥ r, la population disparaît.",
  piege: "K n'est pas une propriété de l'espèce seule : elle dépend du milieu et change avec lui. Pêcher la croissance maximale (h = r/2) est risqué : r et K sont mal connus, et une mauvaise année suffit à rendre la pêche excessive. Modèle simplifié : ni hasard, ni structure d'âge.",
  build: function(k, S){
    var c = k.canvas(606, {studio: true}), V = D.view(c, 606), tick = D.clock(), G = {}, TF = 30;
    var st = {K: 1000, r: 0.5, n0: 20, h: 0, an: 0, vk: 1, vx: 0, bat: 0, T: 0, play: false, drag: 0};
    var sK = k.slider("Taille du lac : capacité d'accueil K", 200, KX, 50, 1000, "poissons", function(v){ stop(); st.K = v; }), sr = k.slider("Taux de croissance r", 0.2, 1, 0.05, 0.5, "par an", function(v){ stop(); st.r = v; });
    var s0 = k.slider("Effectif de départ", 10, 300, 10, 20, "poissons", function(v){ stop(); st.n0 = v; }), sh = k.slider("Pêche dès l'an 20 : part pêchée par an", 0, 80, 5, 0, "%", function(v){ stop(); st.h = v / 100; });
    k.button("Repartir de l'an 0", function(){ stop(); st.an = 0; st.play = true; }, true);
    var demo = D.demo(k, start), ro = k.readouts(["Année", "Effectif N", "Croissance naturelle", "Prise de pêche"]), nt = D.note(k);
    function stop(){ if (demo.on){ st.play = true; st.vk = 1; st.vx = 0; st.bat = st.h > 0 && st.an > AP ? 1 : 0; } demo.stop(); }
    function start(){ st.K = 1000; st.r = 0.5; st.n0 = 20; sK.set(1000); sr.set(0.5); s0.set(20); st.play = false; drive(0); }
    /* ---- modèle ---- */
    function logi(N0, a, b, t){ if (Math.abs(a) < 1e-9) return N0 / (1 + b * N0 * t); var e = Math.exp(a * t); return a * N0 * e / (a + b * N0 * (e - 1)); }   /* dN/dt = a·N − b·N² */
    function eff(t){ var b = st.r / st.K; return t <= AP ? logi(st.n0, st.r, b, t) : logi(logi(st.n0, st.r, b, AP), st.r - st.h, b, t - AP); }
    /* ---- démo ---- */
    var TMI = Math.log(49) / 0.5;   /* 7,78 ans : N = K/2 */
    function drive(t){ var h = t < 17.2 ? 0 : t < 25 ? 0.25 : 0.8; st.h = h; sh.set(h * 100);
      st.an = t < 6.7 ? TMI * D.u(t, 1.2, 4.9) : t < 17.2 ? TMI + (AP - TMI) * D.u(t, 6.7, 11.1) : t < 25 ? AP + (AM - AP) * D.u(t, 18, 22.4) : AP + (AM - AP) * D.u(t, 25.6, 28.6);
      st.vk = D.u(t, 11.1, 11.7); st.vx = Math.min(D.u(t, 14, 14.4), 1 - D.u(t, 17, 17.3)); st.bat = D.ease(D.u(t, 17.2, 18.2)); }
    function titre(t){ return D.titre(t, [[0, "20 poissons : et dans 20 ans ?", ["un lac, de la nourriture, pas de pêche"]],
        [1.6, "Au début, tout s'accélère", ["la population double d'abord tous les 1,4 an environ", "elle double tous les 1,4 an environ"]],
        [4.9, [["Maximum : + 125 poissons par an", D.BLUE]], ["la croissance est la plus rapide à la moitié du remplissage", "la plus rapide : lac à moitié rempli"]],
        [6.7, "Puis la croissance ralentit", ["il reste moins de nourriture pour chaque poisson", "moins de nourriture pour chacun"]],
        [11.1, "Stable vers 1 000 poissons", ["c'est la capacité d'accueil K de ce lac"], D.GREEN],
        [14, "Sans limite : ≈ 440 000 !", ["la courbe « sans limite », exponentielle : impossible ici", "l'exponentielle : impossible dans ce lac"]],
        [17.2, "Et si on pêche 25 % par an ?", ["la population baisse, jusqu'où ?"]],
        [21.8, "Nouvel équilibre : vers 500", ["prise : environ 125 poissons par an, sans vider le lac", "prise : environ 125 poissons par an"], D.GREEN],
        [25, [["Pêche de 80 % par an", D.RED]], ["on prend plus que ce que la population peut remplacer", "plus que la population ne peut remplacer"]],
        [27.6, [["Le lac se vide", D.RED]], ["la part pêchée dépasse le taux de croissance r", "part pêchée > taux de croissance r"]]]); }
    /* ---- gestes : la rive, le curseur du temps ---- */
    c.pointer(function(type, q){ var p = V.pt(q), a = G.riv && Math.hypot(p.x - G.riv[0], p.y - G.riv[1]) < 24, b = D.inBox(G.gr, p, 10);
      if (type === "move"){ c.cv.style.cursor = a || b ? "ew-resize" : "default"; return; }
      if (type === "down" && (a || b)){ stop(); if (b) st.play = false; st.drag = a ? 1 : 2; st.off = a ? p.x - G.riv[0] : 0; }
      if (st.drag === 1 && type !== "up"){ st.K = D.clamp(Math.round((p.x - st.off - G.cx) / G.wx * KX / 50) * 50, 200, KX); sK.set(st.K); }
      if (st.drag === 2 && type !== "up") st.an = D.clamp(G.ix(p.x), 0, AM); if (type === "up") st.drag = 0; k.redraw(); });
    /* ---- dessin ---- */
    function hz(i, j){ var s = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return s - Math.floor(s); }
    function tri(z){ z = z - Math.floor(z); return z < 0.5 ? 2 * z : 2 - 2 * z; }
    /* gardon : dos gris-bleu, flanc argenté, nageoires orangées ; f : cap de −1 (gauche) à 1 (droite) */
    function gardon(ctx, x, y, L, f, an, dk, al, bat){ var h = L * 0.19, q = Math.sin(bat) * L * 0.05; ctx.save(); ctx.globalAlpha *= al; ctx.translate(x, y); ctx.rotate(an * f); ctx.scale(Math.abs(f) < 0.22 ? (f < 0 ? -0.22 : 0.22) : f, 1);
      ctx.fillStyle = dk ? "#ff9a6b" : "#d8663a"; ctx.beginPath(); ctx.moveTo(-L * 0.33, 0); ctx.lineTo(-L * 0.54, -h * 0.95 + q); ctx.lineTo(-L * 0.46, q); ctx.lineTo(-L * 0.54, h * 0.95 + q); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(L * 0.02, -h * 0.85); ctx.lineTo(-L * 0.1, -h * 1.65); ctx.lineTo(-L * 0.17, -h * 0.75); ctx.moveTo(L * 0.12, h * 0.75); ctx.lineTo(L * 0.0, h * 1.5); ctx.lineTo(-L * 0.03, h * 0.8); ctx.moveTo(-L * 0.14, h * 0.7); ctx.lineTo(-L * 0.25, h * 1.3); ctx.lineTo(-L * 0.24, h * 0.5); ctx.fill();
      function corps(){ ctx.beginPath(); ctx.moveTo(L * 0.46, h * 0.05); ctx.bezierCurveTo(L * 0.32, -h * 0.95, 0, -h * 1.35, -L * 0.36, -h * 0.22); ctx.lineTo(-L * 0.36, h * 0.22); ctx.bezierCurveTo(0, h * 1.3, L * 0.32, h * 0.95, L * 0.46, h * 0.05); ctx.closePath(); } corps();
      ctx.fillStyle = dk ? "#c9d8ec" : "#e8eef4"; ctx.fill(); ctx.save(); ctx.clip(); ctx.fillStyle = dk ? "#7f9cc6" : "#6d86a4"; ctx.beginPath(); ctx.moveTo(L * 0.5, -h * 0.1); ctx.quadraticCurveTo(0, -h * 0.55, -L * 0.4, -h * 0.05); ctx.lineTo(-L * 0.4, -h * 2); ctx.lineTo(L * 0.5, -h * 2); ctx.fill(); ctx.restore(); corps();
      ctx.strokeStyle = dk ? "#5f7ba6" : "#4d647f"; ctx.lineWidth = 0.8; ctx.stroke(); D.disc(ctx, L * 0.33, -h * 0.12, Math.max(0.9, L * 0.045), "#1b2636"); ctx.restore(); }
    function sapin(ctx, x, y, h, dk){ ctx.fillStyle = dk ? "#5a4a3c" : "#8a6f55"; ctx.fillRect(x - h * 0.04, y - h * 0.2, h * 0.08, h * 0.2); for (var i = 0; i < 3; i++){ ctx.fillStyle = dk ? ["#2f5b4c", "#356655", "#3c7260"][i] : ["#5f9480", "#6ba08b", "#79ac97"][i]; var b = y - h * (0.14 + i * 0.25), w = h * (0.29 - i * 0.065); ctx.beginPath(); ctx.moveTo(x - w, b); ctx.lineTo(x, b - h * 0.42); ctx.lineTo(x + w, b); ctx.closePath(); ctx.fill(); } }
    function bateau(ctx, x, y, s, dk, al, prof, prise){ ctx.save(); ctx.globalAlpha *= al; ctx.translate(x, y); ctx.scale(s, s);
      /* chalut : câbles, bouche, poche à mailles */
      var nx = -46, ny = prof / s, R = 15 + 12 * prise; ctx.strokeStyle = dk ? "#c3d2ea" : "#4b5b70"; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(-24, -6); ctx.lineTo(nx, ny - R); ctx.moveTo(-24, -6); ctx.lineTo(nx, ny + R); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(nx, ny - R); ctx.quadraticCurveTo(nx - 40, ny - R * 0.9, nx - 62, ny); ctx.quadraticCurveTo(nx - 40, ny + R * 0.9, nx, ny + R); ctx.closePath(); ctx.fillStyle = dk ? "rgba(200,215,240,.14)" : "rgba(75,91,112,.13)"; ctx.fill(); ctx.stroke(); ctx.save(); ctx.clip(); ctx.lineWidth = 0.7; ctx.beginPath(); for (var i = -12; i < 12; i++){ ctx.moveTo(nx - 64, ny + i * 8 - 30); ctx.lineTo(nx, ny + i * 8 + 30); ctx.moveTo(nx - 64, ny + i * 8 + 30); ctx.lineTo(nx, ny + i * 8 - 30); } ctx.stroke(); ctx.restore(); ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(nx, ny, 4, R, 0, 0, 6.2832); ctx.stroke();
      ctx.fillStyle = dk ? "#dfe8f6" : "#ffffff"; ctx.strokeStyle = dk ? "#8aa0c4" : "#5b6d84"; ctx.lineWidth = 1.1; D.rr(ctx, -4, -27, 20, 17, 2.5); ctx.fill(); ctx.stroke(); ctx.fillStyle = dk ? "#3b5684" : "#9cc3dc"; ctx.fillRect(1, -23, 5, 6); ctx.fillRect(8.5, -23, 5, 6);
      ctx.strokeStyle = dk ? "#8aa0c4" : "#5b6d84"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(-20, -10); ctx.lineTo(-20, -31); ctx.lineTo(-29, -17); ctx.moveTo(-20, -31); ctx.lineTo(-4, -20); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-31, -11); ctx.lineTo(33, -13); ctx.quadraticCurveTo(28, 5, 17, 6); ctx.lineTo(-24, 6); ctx.quadraticCurveTo(-30, 4, -31, -11); ctx.closePath(); ctx.fillStyle = D.lin(ctx, 0, -12, 0, 6, dk ? [[0, "#e0665c"], [1, "#9d3a33"]] : [[0, "#d2473c"], [1, "#a22d24"]]); ctx.fill(); ctx.fillStyle = "rgba(255,255,255,.85)"; ctx.fillRect(-30, -7.5, 61, 2.2); ctx.restore(); }
    function nb(v){ return D.fx(Math.round(v), 0); }
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, i, N = eff(st.an), K = st.K, w0 = W - 20, cr = st.r * N * (1 - N / K), pec = st.an > AP - 1e-9 && st.h > 0, pr = pec ? st.h * N : 0, Ne = Math.max(0, K * (1 - st.h / st.r)), an = Math.round(st.an);
      /* ---- bandeau ---- */
      if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2], null, 1, h[3]); }
      else { var sous, cs; if (pec && st.an > AP + 0.05){ if (st.h >= st.r - 1e-9){ sous = ["part pêchée ≥ taux de croissance r : la population disparaît", "part pêchée ≥ r : elle disparaît"]; cs = D.RED; } else { sous = [Math.abs(N - Ne) < 0.02 * K ? "équilibre avec la pêche : " + nb(Ne) + " poissons" : "la population se dirige vers un nouvel équilibre : " + nb(Ne), (Math.abs(N - Ne) < 0.02 * K ? "équilibre avec la pêche : " : "vers un nouvel équilibre : ") + nb(Ne)]; cs = D.GREEN; } }
        else if (Math.abs(N - K) < 0.02 * K){ sous = ["stable : la capacité d'accueil du lac est atteinte", "capacité d'accueil atteinte"]; cs = D.GREEN; } else if (N > K) sous = ["trop de poissons pour ce lac : l'effectif diminue", "trop de poissons : l'effectif diminue"]; else if (N < K / 2) sous = ["beaucoup de nourriture : la croissance s'accélère", "la croissance s'accélère"]; else sous = ["moins de nourriture pour chacun : la croissance ralentit", "la croissance ralentit"];
        D.head(ctx, W, [["An " + an + " : ", D.INK], [nb(N) + (Math.round(N) > 1 ? " poissons" : " poisson"), D.BLUE]], sous, null, 1, cs); }
      /* ---- le lac, en coupe ---- */
      var y0 = 90, h0 = 290, ys = y0 + 80, yb = y0 + 236, cx = W / 2, wx = w0 / 2 - 20, wl = wx * K / KX; G.cx = cx; G.wx = wx; D.card(ctx, 10, y0, w0, h0);
      function dl(v, m){ return Math.max(2, (wl - m) * Math.pow(Math.max(0, 1 - Math.pow(v, 4)), 0.25)); }
      function bassin(){ var j, v; ctx.beginPath(); ctx.moveTo(cx - wl, ys - 7); for (j = 0; j <= 40; j++){ v = Math.sin(j / 40 * 1.5708); ctx.lineTo(cx - wl * Math.pow(1 - Math.pow(v, 4), 0.25), ys + v * (yb - ys)); } for (j = 40; j >= 0; j--){ v = Math.sin(j / 40 * 1.5708); ctx.lineTo(cx + wl * Math.pow(1 - Math.pow(v, 4), 0.25), ys + v * (yb - ys)); } ctx.lineTo(cx + wl, ys - 7); }
      D.raw(ctx, function(){ ctx.save(); D.rr(ctx, 11, y0 + 1, w0 - 2, h0 - 2, 11); ctx.clip();
        ctx.fillStyle = D.lin(ctx, 0, y0, 0, ys, dk ? [[0, "#16243a"], [1, "#1d3050"]] : [[0, "#ffffff"], [1, "#eaf3f9"]]); ctx.fillRect(10, y0, w0, ys - y0);
        ctx.fillStyle = dk ? "#1b3140" : "#d3e4dc"; ctx.beginPath(); ctx.moveTo(10, ys); for (i = 0; i <= 24; i++) ctx.lineTo(10 + w0 * i / 24, ys - 16 - 9 * Math.sin(i * 0.8 + 1) - 5 * Math.sin(i * 1.9)); ctx.lineTo(W - 10, ys); ctx.fill();
        [[0.03, 42], [0.075, 32], [0.965, 40], [0.92, 32], [0.14, 30], [0.86, 31], [0.22, 38], [0.78, 34], [0.3, 30], [0.7, 40]].forEach(function(q){ var x = 10 + w0 * q[0], al = D.clamp((Math.abs(x - cx) - wl - q[1] * 0.3) / 6, 0, 1); if (al > 0){ ctx.save(); ctx.globalAlpha = al; sapin(ctx, x, ys - 5, q[1], dk); ctx.restore(); } });
        ctx.fillStyle = D.lin(ctx, 0, ys, 0, y0 + h0, dk ? [[0, "#4a4138"], [1, "#2c2a2c"]] : [[0, "#dccdae"], [1, "#efe6d3"]]); ctx.fillRect(10, ys - 7, w0, h0); ctx.fillStyle = dk ? "#41735f" : "#8dbb9f"; ctx.fillRect(10, ys - 8, w0, 5);
        for (i = 0; i < 46; i++){ var gx = 14 + hz(i, 31) * (w0 - 8), gy = ys + 8 + hz(i, 32) * (h0 - 92); D.disc(ctx, gx, gy, 1 + 1.6 * hz(i, 33), dk ? "rgba(255,255,255,.06)" : "rgba(120,95,55,.16)"); }
        /* eau */
        bassin(); ctx.closePath(); ctx.save(); ctx.clip(); ctx.fillStyle = dk ? "#1d3050" : "#eaf3f9"; ctx.fillRect(cx - wl, ys - 9, 2 * wl, 9); ctx.fillStyle = D.lin(ctx, 0, ys, 0, yb, dk ? [[0, "#27548a"], [1, "#152c50"]] : [[0, "#cfe6f3"], [1, "#8fbfdb"]]); ctx.beginPath(); ctx.moveTo(cx - wl, yb + 2); for (i = 0; i <= 40; i++) ctx.lineTo(cx - wl + wl * i / 20, ys + 1.6 * Math.sin(i * 0.9 + st.T * 1.4)); ctx.lineTo(cx + wl, yb + 2); ctx.fill();
        /* plancton : nourriture encore disponible */
        var np = Math.round(190 * wl / wx), li = D.clamp(1.03 - N / K, 0.03, 1); for (i = 0; i < np; i++){ var a = D.clamp(li * np - i, 0, 1); if (a <= 0) break; var v = 0.05 + 0.88 * hz(i, 7), x = cx + (2 * hz(i, 3) - 1) * dl(v, 7) + 3 * Math.sin(st.T * 0.5 + i); D.disc(ctx, x, ys + v * (yb - ys) + 2 * Math.cos(st.T * 0.7 + i), 1.1 + 0.9 * hz(i, 9), dk ? "rgba(110,225,150," + 0.8 * a + ")" : "rgba(38,128,72," + 0.72 * a + ")"); }
        ctx.restore();
        if (st.bat > 0){ var sb = Math.min(mob ? 0.86 : 1.05, wl / 95), bx = cx + wl * 0.12 + Math.sin(st.T * 0.45) * wl * 0.12 - (1 - st.bat) * wl * 0.5; ctx.save(); bassin(); ctx.lineTo(cx + wl, y0); ctx.lineTo(cx - wl, y0); ctx.closePath(); ctx.clip(); bateau(ctx, bx, ys + 1.5 * Math.sin(st.T * 1.3), sb, dk, D.clamp(st.bat * 2, 0, 1), 66, st.h); ctx.restore(); }
        /* poissons */
        ctx.save(); bassin(); ctx.closePath(); ctx.clip(); var n = Math.ceil(N / DES), L = (mob ? 19 : 24) * Math.min(1, 0.8 + 0.2 * wl / wx); for (i = 0; i < n && N >= 0.5; i++){ var al = i === 0 ? 1 : D.clamp(N / DES - i, 0, 1), sg = hz(i, 1) < 0.5 ? -1 : 1, vit = (0.016 + 0.016 * hz(i, 2)) * 260 / Math.max(90, wl), u0 = ((i * 0.754878 + 0.31) % 1) / 2;
          var U = function(z){ return 2 * tri(u0 + sg * vit * z) - 1; }, v1 = 0.09 + 0.8 * ((i * 0.56984 + 0.42) % 1), dv = 0.035 * Math.sin(st.T * (0.4 + 0.4 * hz(i, 5)) + 6.28 * hz(i, 6)), vv = v1 + dv, f = D.clamp((U(st.T + 0.35) - U(st.T - 0.35)) / (4 * vit * 0.35), -1, 1); gardon(ctx, cx + U(st.T) * dl(vv, L * 0.62), ys + vv * (yb - ys), L * (0.86 + 0.28 * hz(i, 8)), f, 0.12 * Math.cos(st.T * 0.6 + i), dk, al, st.T * 7 + i * 2); } ctx.restore();
        ctx.strokeStyle = dk ? "#6f5f4c" : "#b39d74"; ctx.lineWidth = 2; ctx.beginPath(); bassin(); ctx.stroke(); ctx.restore(); });
      /* textes de la scène */
      D.T(ctx, "an " + an, 24, y0 + 20, {s: 15, w: 800, a: "left", c: D.MUT}); D.T(ctx, nb(N) + (Math.round(N) > 1 ? " poissons" : " poisson"), W - 24, y0 + 20, {s: mob ? 17 : 19, w: 800, a: "right", c: D.BLUE});
      if (st.vk > 0){ ctx.save(); ctx.globalAlpha = st.vk; D.fit(ctx, ["capacité d'accueil de ce lac : K = " + nb(K) + " poissons", "capacité d'accueil : K = " + nb(K) + " poissons", "capacité d'accueil : K = " + nb(K)], cx, y0 + 254, w0 - 30, {s: 14.5, w: 800, c: D.GREEN}); ctx.restore(); }
      D.fit(ctx, ["1 dessin = 10 poissons · points verts : nourriture disponible", "1 dessin = 10 poissons · en vert : nourriture"], cx, y0 + 274, w0 - 30, {s: 12.6, w: 700, c: dk ? D.MUT : "#5a5140"});
      /* poignée de la rive */
      var px = cx + wl, py = ys - 4; G.riv = [px, py]; if (!on && st.drag !== 1) D.appel(ctx, px, py, 12, D.GREEN, st.T); D.raw(ctx, function(){ D.disc(ctx, px, py, 11, dk ? "#3ecf9a" : D.GREEN); var cw = dk ? "#10202f" : "#fff"; D.line(ctx, [[px - 6, py], [px + 6, py]], cw, 1.8); D.line(ctx, [[px - 3, py - 3.4], [px - 6.4, py], [px - 3, py + 3.4]], cw, 1.8); D.line(ctx, [[px + 3, py - 3.4], [px + 6.4, py], [px + 3, py + 3.4]], cw, 1.8); });
      /* ---- graphe ---- */
      var yc = y0 + h0 + 8, hc = 596 - yc; D.card(ctx, 10, yc, w0, hc);
      var P = D.plot(ctx, {L: 60, R: W - 34, T: yc + 48, B: yc + hc - 26, x0: 0, x1: AM, y0: 0, y1: YX, xt: [0, 5, 10, 15, 20, 25, 30, 35, 40].map(function(v){ return [v, mob && v % 10 || Math.abs(v - st.an) * (W - 94) / AM < 17 ? null : String(v)]; }), yt: [0, 250, 500, 750, 1000, 1250].map(function(v){ return [v, v % 500 ? null : nb(v)]; })}); G.gr = [P.L, P.T, P.R, P.B + 14]; G.ix = P.ix;
      D.T(ctx, mob ? "effectif N" : "effectif N selon l'année", 22, yc + 17, {s: 13.5, w: 800, a: "left"});
      var xl = W - 22, ce = st.vx > 0.5 ? D.INK : D.MUT; xl -= D.T(ctx, "sans limite", xl, yc + 17, {s: 13, w: st.vx > 0.5 ? 800 : 700, a: "right", c: ce}) + 6; D.line(ctx, [[xl - 20, yc + 17], [xl, yc + 17]], ce, 2, [5, 3]); xl -= 34; xl -= D.T(ctx, "dans le lac", xl, yc + 17, {s: 13, w: 700, a: "right", c: D.BLUE}) + 6; D.line(ctx, [[xl - 20, yc + 17], [xl, yc + 17]], D.BLUE, 3.2);
      if (st.h > 0 && (!on || t > 17.2)){ var x2 = P.X(AP); D.raw(ctx, function(){ ctx.fillStyle = dk ? "rgba(255,122,122,.08)" : "rgba(200,55,45,.06)"; ctx.fillRect(x2, P.T, P.R - x2, P.B - P.T); }); var xk = P.X(st.an), ph = Math.round(st.h * 100) + " %", tp = ["pêche : " + ph, "− " + ph], pz = null; tp.forEach(function(q){ if (pz) return; var w = D.tw(ctx, q, 12.8, 800); if (P.R - 4 - w > xk + 8 || xk < x2) pz = [q, P.R - 4]; else if (xk - 8 - w > x2 + 3) pz = [q, xk - 8]; }); if (pz) D.T(ctx, pz[0], pz[1], K > 1050 ? P.Y(K) + 14 : P.T + 13, {s: 12.8, w: 800, c: D.RED, a: "right"}); }
      if (st.vk > 0){ ctx.save(); ctx.globalAlpha = st.vk; D.line(ctx, [[P.L, P.Y(K)], [P.R, P.Y(K)]], D.GREEN, 1.8, [6, 4]); D.T(ctx, "K", P.R + 9, P.Y(K), {s: 14, w: 800, c: D.GREEN, a: "left"}); ctx.restore(); }
      /* exponentielle : 20·e^(rt), coupée en haut du graphe */
      var Q = [], xe = Math.min(st.an, Math.log(YX / st.n0) / st.r), z; for (z = 0; z < xe; z += 0.1) Q.push([P.X(z), P.Y(st.n0 * Math.exp(st.r * z))]); Q.push([P.X(xe), P.Y(st.n0 * Math.exp(st.r * xe))]); if (xe > 0.05) D.line(ctx, Q, st.vx > 0.5 ? D.INK : "#97a3b3", st.vx > 0.5 ? 3 : 2, [6, 4]);
      Q = []; for (z = 0; z < st.an; z += 0.2) Q.push([P.X(z), P.Y(eff(z))]); Q.push([P.X(st.an), P.Y(N)]); if (st.an > 0.05) D.line(ctx, Q, D.BLUE, 3.4);
      if (!on && st.h > 0 && st.h < st.r && st.an > AP + 0.05) D.line(ctx, [[P.X(AP), P.Y(Ne)], [P.R, P.Y(Ne)]], D.OTX, 1.5, [3, 3]);
      var xc = P.X(st.an); D.line(ctx, [[xc, P.T - 6], [xc, P.B]], D.INK, 1.6); D.dot(ctx, xc, P.Y(N), D.BLUE, 5.5); if (!on && !st.drag) D.appel(ctx, xc, P.B, 9, D.INK, st.T); D.raw(ctx, function(){ D.disc(ctx, xc, P.B, 8, dk ? "#e8eef8" : D.INK); D.line(ctx, [[xc - 2, P.B - 3], [xc - 2, P.B + 3]], dk ? "#16243a" : "#fff", 1.4); D.line(ctx, [[xc + 2, P.B - 3], [xc + 2, P.B + 3]], dk ? "#16243a" : "#fff", 1.4); });
      var tj = "an " + an, wj = D.tagW(ctx, tj, 12.6); D.tag(ctx, tj, D.clamp(xc, P.L + wj / 2 - 8, W - 18 - wj / 2), P.T - 8, {s: 12.6});
      V.end();
      /* ---- cases et note ---- */
      ro.set(0, String(an)); ro.set(1, nb(N)); ro.set(2, ((on ? Math.round(cr) : cr) > 0.05 ? "+ " : "") + (on ? nb(cr) : D.nz(cr, 1)) + " /an"); ro.set(3, pec ? (on ? nb(pr) : D.nz(pr, 1)) + " /an" : "aucune");
      var mx = st.r * K / 4, fin = " Valeurs d'exemple.";
      if (on && t < 11.1) nt("Le modèle suppose un lac fermé : les poissons naissent, grandissent et meurent sur place, avec une nourriture renouvelée chaque année en quantité limitée." + fin);
      else if (on && t < 17.2) nt("Quand l'effectif approche de K = 1 000, les naissances compensent tout juste les morts : la croissance s'annule. Sans aucune limite, 20 × e^(0,5 × 20) ≈ 440 500 poissons en 20 ans.".replace("e^(0,5 × 20)", "e<sup>0,5 × 20</sup>") + fin, "ok");
      else if (on && t < 21.8) nt("La pêche commence l'an 20 : chaque année, un quart de la population est prélevé." + fin);
      else if (on && t >= 25 && t < 27.6) nt("La pêche recommence l'an 20, avec une part bien plus grande." + fin);
      else if (pec && st.h >= st.r - 1e-9) nt("Part pêchée h = " + D.nz(st.h, 2) + " par an, taux de croissance r = " + D.nz(st.r, 2) + " par an : h ≥ r, la pêche prend plus que la population ne peut remplacer. L'effectif tend vers 0." + fin, "warn");
      else if (pec) nt("Effectif d'équilibre : K·(1 − h/r) = " + nb(K) + " × (1 − " + D.nz(st.h, 2) + "/" + D.nz(st.r, 2) + ")" + (Math.abs(Ne - Math.round(Ne)) < 1e-6 ? " = " : " ≈ ") + nb(Ne) + " poissons, pour une prise de " + D.nz(st.h * Ne, 1) + " par an. La plus grande prise durable vaut r·K/4 = " + D.nz(mx, 1) + " par an, pour h = r/2 = " + D.nz(st.r * 50, 1) + " %." + fin, "ok");
      else if (N > K * 1.02) nt("Il y a plus de poissons que la capacité d'accueil K = " + nb(K) + " : la nourriture manque, les morts dépassent les naissances et l'effectif redescend vers K." + fin, "warn");
      else nt("Croissance : r·N·(1 − N/K) ≈ " + D.nz(st.r, 2) + " × " + nb(N) + " × (1 − " + nb(N) + "/" + nb(K) + ") ≈ " + nb(cr) + " poissons par an. Elle est maximale pour N = K/2 = " + nb(K / 2) + " et vaut alors " + D.nz(mx, 1) + " par an. Agrandis le lac ou ajoute de la pêche." + fin);
    }
    start(); k.draw(render);
    k.loop(function(){ var dt = tick(); st.T += dt;
      if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); }
      else { if (st.play){ st.an = Math.min(AM, st.an + dt * 5); if (st.an >= AM) st.play = false; } var bv = st.h > 0 && st.an > AP - 1e-9 ? 1 : 0; st.bat += D.clamp(bv - st.bat, -dt * 1.6, dt * 1.6); }
      render(); }).play();
  }
});
})();
/* </v8 b6-c09-logistique> */

/* <v8 b6-c09-competition> */
(function(){
var D = SFA.LX8;
/* refonte vague 8 (31/12/2026) : cultures de paramécies en tube, seules puis ensemble ; modèle de compétition à deux espèces, valeurs d'exemple */
var JM = 24, PAS = 0.05, NP = Math.round(JM / PAS);
/* K : capacité d'accueil du tube, r : taux de croissance (par jour), L : longueur dessinée, w : largeur relative */
var ESP = {
  a: {nom: "P. aurelia", col: "#1a5fa8", tx: "#1a5fa8", K: 100, r: 1.1, L: 15.5, w: 0.33},
  c: {nom: "P. caudatum", col: "#e08a1e", tx: "#a85a00", K: 65, r: 0.8, L: 25, w: 0.27},
  b: {nom: "P. bursaria", col: "#0f7a5c", tx: "#0f7a5c", K: 55, r: 0.6, L: 17, w: 0.5}};
/* e12 : place prise par un individu de l'espèce 2 dans la nourriture de l'espèce 1 ; e21 : l'inverse */
var DUO = {meme: {s: ["a", "c"], e12: 1.2, e21: 1, z: [[0, 1], [0, 1]]}, autre: {s: ["c", "b"], e12: 0.35, e21: 0.35, z: [[0, 0.56], [0.56, 1]]}};
SFA.sim({
  id: "b6-c09-competition", ch: "c09", tag: "Compétition",
  titre: "Deux espèces dans un tube : exclusion ou coexistence ?",
  resume: "Deux paramécies prospèrent seules. Dans le même tube, avec la même nourriture, l'une fait disparaître l'autre.",
  but: "Trois tubes : chaque espèce seule, puis les deux ensemble. Attrape le curseur du graphe pour remonter ou avancer dans le temps. Change le couple d'espèces, les effectifs de départ et la quantité de nourriture : qu'est-ce qui sauve la perdante ?",
  aRetenir: "Seule, une population augmente puis se stabilise à la capacité d'accueil de son milieu. Deux espèces qui utilisent la même ressource limitée sont en compétition : la moins efficace finit par disparaître, c'est l'exclusion compétitive. Si leurs ressources sont assez différentes, elles coexistent, avec des effectifs un peu plus faibles que seules.",
  piege: "Ce ne sont ni les effectifs de départ ni la quantité de nourriture qui décident ici, mais le partage de la ressource. Et la compétition n'est pas une bataille : une espèce élimine l'autre en consommant sa nourriture. Modèle simplifié : milieu constant, nourriture renouvelée chaque jour.",
  build: function(k, S){
    var c = k.canvas(606, {studio: true}), V = D.view(c, 606), tick = D.clock(), G = {}, TF = 25;
    var st = {duo: "meme", n: [5, 5], f: 1, d1: 0, d3: 0, vide: 0, T: 0, wake: 7, play: false, drag: false};
    var sg = k.seg("Couple d'espèces", [["meme", "Même nourriture"], ["autre", "Chacune la sienne"]], "meme", function(v){ st.duo = v; stop(); st.d1 = st.d3 = 0; st.play = true; });
    var s1 = k.slider("Départ, espèce 1", 5, 30, 1, 5, "individus", function(v){ stop(); st.n[0] = v; }), s2 = k.slider("Départ, espèce 2", 5, 30, 1, 5, "individus", function(v){ stop(); st.n[1] = v; });
    var sf = k.slider("Nourriture ajoutée chaque jour", 0.5, 1.5, 0.1, 1, "× la dose", function(v){ stop(); st.f = v; });
    k.button("Repartir du jour 0", function(){ stop(); st.d1 = st.d3 = 0; st.play = true; }, true);
    var demo = D.demo(k, start), ro = k.readouts(["Jour", "Espèce 1", "Espèce 2", "Dans le tube commun"]), nt = D.note(k), rl = ro.el.querySelectorAll("small"), lb = [s1, s2].map(function(z){ return z.el.parentNode.querySelector("label span"); });
    function stop(){ if (demo.on){ var d = st.vide || st.d1 < JM ? st.d1 : st.d3; st.d1 = st.d3 = st.vide ? 0 : d; st.play = true; st.vide = 0; } demo.stop(); }
    function start(){ st.n = [5, 5]; st.f = 1; s1.set(5); s2.set(5); sf.set(1); st.play = false; drive(0); }
    /* ---- modèle : dN1/dt = r1·N1·(1 − (N1 + e12·N2)/(f·K1)), et l'inverse ; Runge-Kutta 4 ---- */
    var memo = {};
    function calc(){ var q = [st.duo, st.n[0], st.n[1], st.f].join("|"); if (memo.q === q) return memo; var U = DUO[st.duo], A = ESP[U.s[0]], B = ESP[U.s[1]], K1 = A.K * st.f, K2 = B.K * st.f;
      function f(p, e){ return [A.r * p[0] * (1 - (p[0] + e * U.e12 * p[1]) / K1), B.r * p[1] * (1 - (p[1] + e * U.e21 * p[0]) / K2)]; }
      function go(e){ var p = [st.n[0], st.n[1]], o = [p.slice()], i, h = PAS; for (i = 0; i < NP; i++){ var a = f(p, e), b = f([p[0] + h / 2 * a[0], p[1] + h / 2 * a[1]], e), g = f([p[0] + h / 2 * b[0], p[1] + h / 2 * b[1]], e), w = f([p[0] + h * g[0], p[1] + h * g[1]], e);
          p = [p[0] + h / 6 * (a[0] + 2 * b[0] + 2 * g[0] + w[0]), p[1] + h / 6 * (a[1] + 2 * b[1] + 2 * g[1] + w[1])]; o.push(p.slice()); } return o; }
      memo = {q: q, U: U, E: [A, B], K: [K1, K2], seul: go(0), ens: go(1), y: Math.max(K1, K2, st.n[0], st.n[1]) * 1.13}; return memo; }
    function at(L, d, i){ var x = D.clamp(d / PAS, 0, NP), a = Math.floor(x), b = Math.min(NP, a + 1); return L[a][i] + (L[b][i] - L[a][i]) * (x - a); }
    /* ---- démo ---- */
    function drive(t){ var du = t < 15.4 ? "meme" : "autre"; if (st.duo !== du){ st.duo = du; } sg.value !== du && sg.set(du);
      if (du === "meme"){ st.d1 = JM * D.u(t, 1.2, 4.8); st.d3 = JM * D.u(t, 6.9, 11.7); st.vide = t < 6.6 ? 1 : 0; } else { st.d1 = st.d3 = JM * D.u(t, 16.7, 20.7); st.vide = 0; } }
    function titre(t){ return D.titre(t, [[0, "Deux espèces, un seul tube", ["même nourriture : que vont-elles devenir ?"]],
        [1.6, "Seule, chacune prospère", ["l'effectif augmente, puis se stabilise"]],
        [4.8, "Seules : 100 et 65", ["chaque tube a une limite : sa capacité d'accueil", "la limite du tube : sa capacité d'accueil"]],
        [6.6, "Et ensemble ?", ["même tube, mêmes bactéries à manger"]],
        [9.7, [["P. caudatum a disparu", ESP.c.tx]], ["seule : 65 individus ; avec P. aurelia : 0"]],
        [12.5, "Exclusion compétitive", ["même nourriture : la plus efficace élimine l'autre", "la plus efficace élimine l'autre"]],
        [15.4, "Chacune sa nourriture ?", ["P. caudatum mange en haut, P. bursaria au fond", "l'une mange en haut, l'autre au fond"]],
        [20.7, "52 et 37 : elles coexistent", ["ressources différentes : compétition plus faible", "la compétition est plus faible"], D.GREEN]]); }
    /* ---- gestes : le curseur du temps ---- */
    c.pointer(function(type, q){ if (type !== "move") st.wake = 7; var p = V.pt(q), on = D.inBox(G.gr, p, 10);
      if (type === "move"){ c.cv.style.cursor = on ? "ew-resize" : "default"; return; }
      if (type === "down" && on){ if (demo.on) st.vide = 0; stop(); st.vide = 0; st.play = false; st.drag = true; }
      if (st.drag && type !== "up"){ st.d1 = st.d3 = D.clamp(G.ix(p.x), 0, JM); } if (type === "up") st.drag = false; k.redraw(); });
    /* ---- dessin ---- */
    function hz(i, j){ var s = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return s - Math.floor(s); }
    /* paramécie : corps en pantoufle, cils, sillon oral, macronoyau, vacuole ; tête à droite */
    function para(ctx, e, x, y, an, sc, al){ var L = e.L * sc, w = L * e.w / 2, h = L / 2, cn = D.nt(ctx, e.col); ctx.save(); ctx.globalAlpha *= al; ctx.translate(x, y); ctx.rotate(an);
      ctx.beginPath(); ctx.moveTo(h, w * 0.1); ctx.bezierCurveTo(h, -w * 0.9, h * 0.4, -w * 1.05, 0, -w); ctx.bezierCurveTo(-h * 0.6, -w * 1.05, -h * 1.02, -w * 0.5, -h, w * 0.12); ctx.bezierCurveTo(-h * 0.9, w * 0.95, -h * 0.4, w * 1.1, 0, w * 0.95); ctx.bezierCurveTo(h * 0.45, w * 0.8, h * 0.95, w * 0.9, h, w * 0.1); ctx.closePath();
      ctx.strokeStyle = D.rgba(cn, 0.5); ctx.lineWidth = L > 20 ? 3.4 : 2.6; ctx.setLineDash([0.8, 1.5]); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = D.shade(cn, 0.5); ctx.fill(); ctx.strokeStyle = cn; ctx.lineWidth = 1; ctx.stroke();
      if (e.w > 0.4) for (var i = 0; i < 6; i++) D.disc(ctx, h * (0.75 * Math.cos(i * 1.05 + 0.4)), w * 0.62 * Math.sin(i * 1.05 + 0.4), L * 0.05, cn);
      ctx.fillStyle = D.shade(cn, -0.15); ctx.beginPath(); ctx.ellipse(-h * 0.08, -w * 0.08, h * 0.3, w * 0.4, 0.15, 0, 6.2832); ctx.fill();
      ctx.strokeStyle = D.shade(cn, -0.1); ctx.lineWidth = 0.9; ctx.beginPath(); ctx.moveTo(h * 0.72, w * 0.55); ctx.quadraticCurveTo(h * 0.45, w * 0.1, h * 0.28, w * 0.5); ctx.stroke();
      if (L > 18) D.disc(ctx, -h * 0.62, 0, w * 0.24, "rgba(255,255,255,.8)"); ctx.restore(); }
    /* un tube : (x) axe, (tw) largeur, de yt à yb ; pop = [[espèce, effectif, zone, graine], …] ; nour = part de nourriture restante [haut, bas] */
    function tube(ctx, x, tw, yt, yb, pop, nour, levu, ech){ var dk = D.dk(ctx), R = tw / 2, ys = yt + 24, i, hh = yb - R;
      function corps(m){ ctx.beginPath(); ctx.moveTo(x - R + m, yt); ctx.lineTo(x - R + m, hh); ctx.arc(x, hh, R - m, Math.PI, 0, true); ctx.lineTo(x + R - m, yt); }
      D.raw(ctx, function(){ ctx.save(); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.18)"; ctx.shadowBlur = 10; ctx.shadowOffsetY = 4; } corps(0); ctx.closePath(); ctx.fillStyle = dk ? "#1b2b45" : "#fbfdff"; ctx.fill(); ctx.restore();
        ctx.save(); corps(3); ctx.closePath(); ctx.clip(); ctx.fillStyle = D.lin(ctx, 0, ys, 0, yb, dk ? [[0, "#22375a"], [1, "#1b2c49"]] : [[0, "#eaf4fa"], [1, "#d6e7f1"]]); ctx.fillRect(x - R, ys, tw, yb - ys);
        ctx.fillStyle = dk ? "#36507a" : "#c4dbe8"; ctx.beginPath(); ctx.ellipse(x, ys, R - 3, 4.5, 0, 0, 6.2832); ctx.fill();
        /* nourriture : bactéries en suspension, levures déposées au fond */
        var nb = Math.round(tw * 0.8); ctx.lineCap = "round"; ctx.lineWidth = 1.7; for (i = 0; i < nb; i++){ var a = D.clamp(nour[0] * nb - i, 0, 1); if (a <= 0) break; var bx = x + (hz(i, 3) * 2 - 1) * (R - 8) + 3 * Math.sin(st.T * 0.5 + i), by = ys + 12 + hz(i, 7) * ((levu ? 0.5 : 0.92) * (yb - ys - 22)) + 2.5 * Math.cos(st.T * 0.6 + i * 2), bt = i * 1.7 + st.T * 0.15; ctx.strokeStyle = dk ? "rgba(190,205,230," + 0.75 * a + ")" : "rgba(92,108,130," + 0.72 * a + ")"; ctx.beginPath(); ctx.moveTo(bx - 1.9 * Math.cos(bt), by - 1.9 * Math.sin(bt)); ctx.lineTo(bx + 1.9 * Math.cos(bt), by + 1.9 * Math.sin(bt)); ctx.stroke(); }
        if (levu){ var nl = Math.round(tw * 0.62); for (i = 0; i < nl; i++){ var al = D.clamp(nour[1] * nl - i, 0, 1); if (al <= 0) break; var ly = yb - 8 - Math.pow(hz(i, 23), 1.5) * (yb - ys) * 0.36, lr = ly > hh ? Math.sqrt(Math.max(0, (R - 7) * (R - 7) - (ly - hh) * (ly - hh))) : R - 7; ctx.fillStyle = dk ? "rgba(236,205,150," + 0.8 * al + ")" : "rgba(176,132,62," + 0.75 * al + ")"; ctx.beginPath(); ctx.ellipse(x + (hz(i, 19) * 2 - 1) * lr, ly, 2.7, 2.1, i, 0, 6.2832); ctx.fill(); } }
        ctx.restore();
        ctx.save(); corps(3); ctx.closePath(); ctx.clip();
        pop.forEach(function(q){ var e = q[0], N = q[1], z = q[2], n = Math.ceil(N / 2), T = st.T; if (N < 0.5) return;
          for (i = 0; i < n; i++){ var al = i === 0 ? 1 : D.clamp(N / 2 - i, 0, 1), s0 = q[3] * 50 + i, m = e.L * ech * 0.5 + 3;
            function tri(z){ z = z - Math.floor(z); return z < 0.5 ? 2 * z : 2 - 2 * z; }
            function pos(t){ var u = 2 * tri((s0 * 0.754878 % 1) / 2 + t * (0.022 + 0.02 * hz(s0, 1)) * (i % 2 ? 1 : -1)) - 1, v = tri((s0 * 0.56984 % 1) / 2 + t * (0.014 + 0.016 * hz(s0, 8)) * (i % 3 ? 1 : -1) / (z[1] - z[0]));
              var a0 = ys + 9, b0 = yb - 7, yy = a0 + (z[0] + (z[1] - z[0]) * v) * (b0 - a0), rr = yy > hh ? Math.sqrt(Math.max(9, (R - 3) * (R - 3) - (yy - hh) * (yy - hh))) : R - 3; return [x + u * Math.max(2, rr - m), yy]; }
            var p = pos(T), q1 = pos(T - 0.5), q2 = pos(T + 0.5); para(ctx, e, p[0], p[1], Math.atan2(q2[1] - q1[1], q2[0] - q1[0]), ech, al); } });
        ctx.restore();
        /* verre : contour, reflet, rebord */
        corps(1.2); ctx.strokeStyle = dk ? "#7f99c4" : "#8ba3bd"; ctx.lineWidth = 2.2; ctx.stroke(); D.line(ctx, [[x - R + 9, yt + 14], [x - R + 9, hh - 6]], dk ? "rgba(255,255,255,.16)" : "rgba(255,255,255,.85)", 3.2);
        D.rr(ctx, x - R - 5, yt - 6, tw + 10, 8, 4); ctx.fillStyle = D.lin(ctx, 0, yt - 6, 0, yt + 2, dk ? [[0, "#6f8ab8"], [1, "#4b6390"]] : [[0, "#e9f0f7"], [1, "#a9bdd1"]]); ctx.fill(); ctx.strokeStyle = dk ? "#7f99c4" : "#8ba3bd"; ctx.lineWidth = 1; ctx.stroke(); }); }
    function nb(v){ return String(Math.round(v)); }
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, M = calc(), E = M.E, U = M.U, i;
      var a1 = at(M.seul, st.d1, 0), a2 = at(M.seul, st.d1, 1), b1 = at(M.ens, st.d3, 0), b2 = at(M.ens, st.d3, 1), fin = st.d3 >= JM - 1e-6, mort = b2 < 0.5, jr = Math.round(st.d3 * 10) / 10, dj = D.nz(jr, 1);
      /* ---- bandeau ---- */
      if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2], null, 1, h[3]); }
      else if (mort) D.head(ctx, W, [[E[1].nom + " a disparu", E[1].tx]], ["jour " + dj + " : seule, elle serait à " + nb(a2) + " individus", "jour " + dj + " ; seule : " + nb(a2) + " individus"]);
      else if (fin) D.head(ctx, W, [[nb(b1), E[0].tx], [" et ", D.INK], [nb(b2), E[1].tx], [" : elles coexistent", D.INK]], ["ressources différentes ; seules : " + nb(a1) + " et " + nb(a2), "seules : " + nb(a1) + " et " + nb(a2)], null, 1, D.GREEN);
      else D.head(ctx, W, [["Jour " + dj + " : ", D.INK], [nb(b1), E[0].tx], [" et ", D.INK], [nb(b2), E[1].tx]], ["dans le tube commun ; seules : " + nb(a1) + " et " + nb(a2), "seules : " + nb(a1) + " et " + nb(a2)]);
      /* ---- les trois tubes ---- */
      var y0 = 90, h0 = 296, w0 = W - 20, tw = Math.min(126, w0 * 0.275), xs = [10 + w0 * 0.172, 10 + w0 * 0.495, 10 + w0 * 0.825], yt = y0 + 54, yb = y0 + 244, ech = tw / 118 < 0.78 ? 0.78 : Math.min(1.04, tw / 118), lv = st.duo === "autre";
      D.card(ctx, 10, y0, w0, h0); D.raw(ctx, function(){ var xl = 10 + w0 * 0.66; D.rr(ctx, xl, y0 + 5, w0 * 0.33, h0 - 10, 10); ctx.fillStyle = dk ? "rgba(110,150,220,.10)" : "rgba(26,95,168,.055)"; ctx.fill(); });
      var sh = mob ? 13.5 : 15;
      for (i = 0; i < 2; i++){ D.fit(ctx, E[i].nom, xs[i], y0 + 18, tw + 16, {s: sh, w: 800, c: E[i].tx}); D.T(ctx, "seule", xs[i], y0 + 35, {s: 13, w: 700, c: D.MUT}); }
      D.T(ctx, "ensemble", xs[2], y0 + 18, {s: sh, w: 800}); D.fit(ctx, lv ? ["deux nourritures"] : ["même nourriture"], xs[2], y0 + 35, w0 * 0.33 - 4, {s: 13, w: 700, c: D.MUT});
      function reste(q){ return D.clamp(1.04 - q, 0.05, 1); }
      var r1 = reste(a1 / M.K[0]), r2 = reste(a2 / M.K[1]);
      tube(ctx, xs[0], tw, yt, yb, [[E[0], a1, U.z[0], 1]], [r1, 1], lv, ech); tube(ctx, xs[1], tw, yt, yb, [[E[1], a2, U.z[1], 2]], lv ? [1, r2] : [r2, 1], lv, ech);
      tube(ctx, xs[2], tw, yt, yb, st.vide ? [] : [[E[0], b1, U.z[0], 3], [E[1], b2, U.z[1], 4]], st.vide ? [1, 1] : lv ? [reste((b1 + U.e12 * b2) / M.K[0]), reste((b2 + U.e21 * b1) / M.K[1])] : [reste((b1 + U.e12 * b2) / M.K[0]), 1], lv, ech);
      if (st.vide) D.T(ctx, "?", xs[2], (yt + yb) / 2 + 6, {s: 54, w: 800, c: D.BLUE, halo: true, hw: 6});
      var yn = yb + 18; D.T(ctx, nb(a1), xs[0], yn, {s: 21, w: 800, c: E[0].tx}); D.T(ctx, nb(a2), xs[1], yn, {s: 21, w: 800, c: E[1].tx});
      if (st.vide) D.T(ctx, "?", xs[2], yn, {s: 22, w: 800, c: D.MUT}); else D.seg(ctx, [[nb(b1), E[0].tx], [" et ", D.MUT], [nb(b2), E[1].tx]], xs[2], yn, 21, "center");
      D.fit(ctx, lv ? ["effectifs · 1 dessin = 2 individus · bâtonnets : bactéries, grains au fond : levures", "1 dessin = 2 individus · au fond : levures", "1 dessin = 2 individus"] : ["effectifs · 1 dessin = 2 individus · petits bâtonnets : bactéries (nourriture)", "1 dessin = 2 individus · bâtonnets : bactéries", "bâtonnets : bactéries (nourriture)"], 10 + w0 / 2, y0 + h0 - 11, w0 - 24, {s: 12.4, w: 700, c: D.MUT});
      /* ---- graphe ---- */
      var yc = y0 + h0 + 8, hc = 596 - yc, ph1 = on && st.vide, dc = ph1 ? st.d1 : st.d3, yy = [], ps = M.y > 130 ? 50 : 25; D.card(ctx, 10, yc, w0, hc); for (i = 0; i <= M.y; i += ps) yy.push([i, String(i)]);
      var P = D.plot(ctx, {L: 52, R: W - 28, T: yc + 48, B: yc + hc - 26, x0: 0, x1: JM, y0: 0, y1: M.y, xt: [0, 4, 8, 12, 16, 20, 24].map(function(v){ return [v, Math.abs(v - dc) * (W - 80) / JM < 17 ? null : String(v)]; }), yt: yy}); G.gr = [P.L, P.T, P.R, P.B + 14]; G.ix = P.ix;
      D.T(ctx, mob ? "individus" : "nombre d'individus selon le jour", 22, yc + 17, {s: 13.5, w: 800, a: "left"});
      var xl = W - 22; xl -= D.T(ctx, "ensemble", xl, yc + 17, {s: 13, w: 700, a: "right", c: D.INK}) + 6; D.line(ctx, [[xl - 20, yc + 17], [xl, yc + 17]], D.INK, 3); xl -= 34; xl -= D.T(ctx, "seule", xl, yc + 17, {s: 13, w: 700, a: "right", c: D.MUT}) + 6; D.line(ctx, [[xl - 20, yc + 17], [xl, yc + 17]], D.MUT, 2, [5, 3]);
      function courbe(L, j, d, col, w, ds){ var Q = [], q, n = d / PAS; for (q = 0; q <= n; q += 4) Q.push([P.X(q * PAS), P.Y(L[q][j])]); Q.push([P.X(d), P.Y(at(L, d, j))]); if (Q.length > 1) D.line(ctx, Q, col, w, ds); }
      for (i = 0; i < 2; i++) courbe(M.seul, i, st.d1, D.rgba(E[i].col, 0.75), 2, [6, 4]); if (!st.vide) for (i = 1; i >= 0; i--) courbe(M.ens, i, st.d3, E[i].col, 3.4);
      var xc = P.X(dc); D.line(ctx, [[xc, P.T - 6], [xc, P.B]], D.INK, 1.6); if (!st.vide) for (i = 1; i >= 0; i--) D.dot(ctx, xc, P.Y(at(M.ens, dc, i)), E[i].col, 5); else for (i = 0; i < 2; i++) D.dot(ctx, xc, P.Y(at(M.seul, dc, i)), E[i].col, 5);
      if (!on && !st.drag) D.appel(ctx, xc, P.B, 9, D.INK, st.T); D.raw(ctx, function(){ D.disc(ctx, xc, P.B, 8, dk ? "#e8eef8" : D.INK); D.line(ctx, [[xc - 2, P.B - 3], [xc - 2, P.B + 3]], dk ? "#16243a" : "#fff", 1.4); D.line(ctx, [[xc + 2, P.B - 3], [xc + 2, P.B + 3]], dk ? "#16243a" : "#fff", 1.4); });
      var tj = "jour " + nb(dc), wj = D.tagW(ctx, tj, 12.6); D.tag(ctx, tj, D.clamp(xc, P.L + wj / 2 - 8, W - 18 - wj / 2), P.T - 8, {s: 12.6});
      V.end();
      /* ---- cases et note ---- */
      for (i = 0; i < 2; i++){ var lt = E[i].nom + " : seule / ensemble", l2 = "Départ, " + E[i].nom; if (rl[i + 1].textContent !== lt){ rl[i + 1].textContent = lt; lb[i].textContent = l2; } }
      ro.set(0, nb(dc)); ro.set(1, nb(a1) + " / " + (st.vide ? "?" : nb(b1))); ro.set(2, nb(a2) + " / " + (st.vide ? "?" : nb(b2)));
      ro.set(3, st.vide || on && (t < 9.7 || t > 15.4 && t < 20.7) ? "?" : mort ? "Exclusion de " + E[1].nom : fin ? "Coexistence" : "En cours");
      var ex = " Valeurs d'exemple, inspirées des cultures de Gause (1934), pour 0,5 cm³ de milieu.";
      if (on && st.vide) nt("Chaque espèce est d'abord cultivée seule, avec la même dose de bactéries chaque jour." + ex);
      else if (on && (t < 9.7 || t > 15.4 && t < 20.7)) nt((lv ? "P. caudatum mange les bactéries en suspension, P. bursaria surtout les levures du fond." : "Les deux espèces mangent les mêmes bactéries dans le même tube.") + ex);
      else if (mort) nt("Les deux espèces mangent les mêmes bactéries. P. aurelia continue d'augmenter alors qu'il n'en reste plus assez pour P. caudatum, dont l'effectif diminue jusqu'à 0. Change les départs ou la dose : le résultat final reste le même." + ex, "warn");
      else if (fin) nt("P. caudatum mange les bactéries en suspension, P. bursaria surtout les levures du fond : chacune garde une part de nourriture que l'autre prend peu. Leurs effectifs sont un peu plus faibles que seules." + ex, "ok");
      else nt("Jour " + dj + ". " + (lv ? "Les ressources sont en grande partie différentes." : "La même nourriture est partagée entre les deux espèces.") + " Avance le curseur jusqu'au jour 24 pour voir le résultat." + ex);
    }
    start(); k.draw(function(){ st.wake = 7; render(); });
    k.loop(function(){ var dt = tick(); st.T += dt;
      if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); }
      else if (st.play){ st.d1 = st.d3 = Math.min(JM, st.d3 + dt * 5); if (st.d3 >= JM) st.play = false; }
      render(); }).play();
  }
});
})();
/* </v8 b6-c09-competition> */

SFA.sim({
  id: "b6-c09-proie-predateur", ch: "c09", tag: "Oscillations",
  titre: "Proies et prédateurs : des oscillations couplées",
  resume: "Plus il y a de proies, plus les prédateurs prospèrent ; plus ils sont nombreux, plus ils épuisent les proies : les effectifs oscillent.",
  but: "Règle les paramètres de croissance et de prédation, ou touche le plan proies–prédateurs pour choisir les effectifs de départ. Active la capacité d'accueil pour les proies : les oscillations s'amortissent.",
  aRetenir: "Le modèle de Lotka–Volterra décrit des oscillations dont le pic des prédateurs est décalé par rapport à celui des proies : ni l'un ni l'autre ne disparaît. À l'équilibre, N_proies = m/(e·a) et N_prédateurs = r/a. La période est d'environ 2π/√(r·m) (petites oscillations). Une capacité d'accueil pour les proies amortit les oscillations vers un équilibre.",
  piege: "Les prédateurs ne « régulent » pas seuls les proies : le cycle est un couplage dans les deux sens. Et dans la réalité, les oscillations sont rarement aussi régulières (hasard, autres proies, maladies, climat). Modèle simplifié : les effectifs ne tombent jamais à zéro, même très bas.",
  build: function(k, S){
    var c = k.canvas(470), P = S.draw.palette, st = [80, 30], sx = 180, sy = 150;
    var r = k.slider("Croissance des proies r", 0.2, 1, 0.05, 0.5, "/an"), a = k.slider("Efficacité de la prédation a", 0.005, 0.03, 0.001, 0.01, "");
    var m = k.slider("Mortalité des prédateurs m", 0.1, 0.8, 0.05, 0.3, "/an"), Kt = k.toggle("Proies limitées par leur milieu (K = 150)", false);
    var ro = k.readouts(["Équilibre proies", "Équilibre prédateurs", "Période (modèle sans K)", "Maxima observés (proies / prédateurs)"]);
    var note = k.note("", ""), e = 0.5, TT = 80;
    function geo(){ return {L: 46, R: c.W - 16, T: 202, B: c.H - 14}; }
    c.pointer(function(t, p){ if (t === "up") return; var g = geo(); if (p.y < g.T) return; st = [Math.max(2, Math.min(sx, (p.x - g.L) / (g.R - g.L) * sx)), Math.max(2, Math.min(sy, (g.B - p.y) / (g.B - g.T) * sy))]; k.redraw(); });
    k.draw(function(){
      c.clear(); var ctx = c.ctx, R = r.value, A = a.value, Mo = m.value, K = Kt.value ? 150 : 1e12, x = st[0], y = st[1], dt = 0.05, tr = [[0, x, y]];
      function f(u, v){ return [R * u * (1 - u / K) - A * u * v, e * A * u * v - Mo * v]; }
      for (var i = 0; i < TT / dt; i++){ var q1 = f(x, y), q2 = f(x + dt / 2 * q1[0], y + dt / 2 * q1[1]), q3 = f(x + dt / 2 * q2[0], y + dt / 2 * q2[1]), q4 = f(x + dt * q3[0], y + dt * q3[1]);
        x += dt / 6 * (q1[0] + 2 * q2[0] + 2 * q3[0] + q4[0]); y += dt / 6 * (q1[1] + 2 * q2[1] + 2 * q3[1] + q4[1]); x = Math.max(1e-3, x); y = Math.max(1e-3, y); if (i % 4 === 3) tr.push([(i + 1) * dt, x, y]); }
      var mxX = 0, mxY = 0; tr.forEach(function(p){ mxX = Math.max(mxX, p[1]); mxY = Math.max(mxY, p[2]); });
      var ex0 = Mo / (e * A); sx = Math.max(150, 3 * ex0); sy = Math.max(100, 3 * (R / A)); var xs = mxX * 1.1, ys = mxY * 1.1;
      var ax = S.draw.axes(c, {x0: 0, x1: TT, y0: 0, y1: Math.max(xs, ys), stepX: 10, t: 12, b: c.H - 160, xl: "temps (années)", yl: "effectifs", l: 46});
      var ex = Mo / (e * A), ey = Kt.value ? R * (1 - ex / 150) / A : R / A, extinct = Kt.value && ex >= 150;
      if (extinct){ ex = 150; ey = 0; }   /* proies trop limitées par leur milieu pour nourrir des prédateurs : équilibre (K, 0) */
      ctx.save(); ctx.beginPath(); ctx.rect(ax.L, ax.T, ax.R - ax.L, ax.B - ax.T); ctx.clip();
      [[1, P.acc], [2, P.red]].forEach(function(s){ ctx.strokeStyle = s[1]; ctx.lineWidth = 2.6; ctx.beginPath(); tr.forEach(function(p, j){ var X = ax.X(p[0]), Y = ax.Y(p[s[0]]); if (j === 0) ctx.moveTo(X, Y); else ctx.lineTo(X, Y); }); ctx.stroke(); }); ctx.restore();
      S.draw.text(c, "proies", ax.R - 6, ax.T + 10, {size: 12, color: P.acc, align: "right"}); S.draw.text(c, "prédateurs", ax.R - 6, ax.T + 28, {size: 12, color: P.red, align: "right"});
      /* plan de phase */
      var g = geo(); ctx.strokeStyle = "#8a95a3"; ctx.strokeRect(g.L, g.T, g.R - g.L, g.B - g.T);
      var PX = function(u){ return g.L + u / sx * (g.R - g.L); }, PY = function(v){ return g.B - v / sy * (g.B - g.T); };
      ctx.save(); ctx.beginPath(); ctx.rect(g.L, g.T, g.R - g.L, g.B - g.T); ctx.clip();
      ctx.strokeStyle = P.ink; ctx.lineWidth = 2; ctx.beginPath(); tr.forEach(function(p, j){ var X = PX(p[1]), Y = PY(p[2]); if (j === 0) ctx.moveTo(X, Y); else ctx.lineTo(X, Y); }); ctx.stroke();
      S.draw.dot(c, PX(st[0]), PY(st[1]), 6, P.green); S.draw.dot(c, PX(ex), PY(ey), 5, P.red); ctx.restore();
      S.draw.text(c, "plan de phase : proies → , prédateurs ↑ · touche pour le départ", c.W / 2, g.T - 8, {size: 12, color: P.grey});
      var per = 2 * Math.PI / Math.sqrt(R * Mo);
      ro.set(0, S.fmt(ex, 0)); ro.set(1, S.fmt(ey, 0)); ro.set(2, Kt.value ? "amortie (pas de période pure)" : "≈ " + S.fmt(per, 1) + " ans"); ro.set(3, S.fmt(mxX, 0) + " / " + S.fmt(mxY, 0));
      note.set(extinct ? "Les proies, limitées à K = 150, ne sont pas assez nombreuses pour nourrir les prédateurs (il en faudrait " + S.fmt(Mo / (e * A), 0) + ") : les prédateurs disparaissent et les proies reviennent à K (point rouge)." : Kt.value ? "Avec une capacité d'accueil, les oscillations s'amortissent : les effectifs convergent vers l'équilibre (point rouge)." : "Les prédateurs atteignent leur maximum un peu après les proies : leur courbe est décalée dans le temps. L'équilibre (point rouge) n'est jamais atteint : la trajectoire tourne autour.", "");
    });
  }
});

SFA.sim({
  id: "b6-c09-niches", ch: "c09", tag: "Niche utile",
  titre: "Niche écologique, chevauchement et types d'interactions",
  resume: "Deux espèces utilisent une même ressource : plus leurs niches se chevauchent, plus la compétition est forte. Puis identifie le type d'interaction.",
  but: "Mode « Niches » : fais glisser les deux courbes (ou règle les curseurs) pour modifier leur position et leur largeur sur le gradient de taille des graines ; lis le chevauchement. Mode « Interactions » : donne l'effet (−, 0, +) de chaque espèce sur l'autre et trouve le nom de l'interaction.",
  aRetenir: "L'habitat est le lieu où vit une espèce ; la niche écologique est l'ensemble de ses conditions et de ses ressources utilisées (ce qu'elle mange, quand, où…). Un chevauchement faible limite la compétition : les espèces coexistent en se partageant les ressources. Interactions : mutualisme (+ +), commensalisme (+ 0), parasitisme ou prédation (+ −), compétition (− −), amensalisme (0 −), neutralisme (0 0).",
  piege: "Habitat et niche ne sont pas synonymes : plusieurs espèces partagent un même habitat avec des niches différentes. Et le parasitisme ne tue pas toujours l'hôte : un parasite qui tue son hôte trop vite se prive de sa ressource. Chevauchement calculé avec l'indice de Pianka sur deux courbes en cloche (modèle).",
  build: function(k, S){
    var c = k.canvas(380), P = S.draw.palette, ex = 0, msg = "", okm = true;
    var mode = k.seg("Mode", [["n", "Niches"], ["i", "Interactions"]], "n");
    var m1 = k.slider("Position de l'espèce A (taille des graines)", 2, 18, 0.5, 7, "mm"), m2 = k.slider("Position de l'espèce B", 2, 18, 0.5, 11, "mm");
    var s1 = k.slider("Largeur de la niche A", 0.5, 4, 0.1, 1.5, "mm"), s2 = k.slider("Largeur de la niche B", 0.5, 4, 0.1, 1.5, "mm");
    var ea = k.seg("Effet de B sur A", [["-", "−"], ["0", "0"], ["+", "+"]], "0", function(){ msg = ""; }), eb = k.seg("Effet de A sur B", [["-", "−"], ["0", "0"], ["+", "+"]], "0", function(){ msg = ""; });
    k.button("Valider (exemple)", function(){ var q = EX[ex % EX.length], good = ea.value === q[1] && eb.value === q[2]; okm = good; msg = good ? "Exact : " + q[3] : "Pas tout à fait : " + q[3]; });
    k.button("Exemple suivant", function(){ ex++; msg = ""; });
    var ro = k.readouts(["Chevauchement (Pianka)", "Interaction (réponse choisie)"]);
    var note = k.note("", "");
    var EX = [["Abeille (A) et fleur (B) : l'abeille se nourrit du nectar, la fleur est pollinisée", "+", "+", "mutualisme (+ +)."], ["Rémora (A) accroché à un requin (B) : il se nourrit des restes ; le requin n'est pas affecté", "+", "0", "commensalisme (+ 0)."],
      ["Tique (A) sur un chien (B) : la tique se nourrit de son sang", "+", "-", "parasitisme (+ −)."], ["Deux lions (A et B) chassant la même gazelle limitée", "-", "-", "compétition (− −)."],
      ["Noyer (A) dont les feuilles libèrent une substance qui gêne les plantes (B) sous son feuillage, sans bénéfice pour lui", "0", "-", "amensalisme (0 −)."], ["Renard (A) et chevreuil (B), sans aucun contact ni ressource commune", "0", "0", "neutralisme (0 0)."]];
    function name(a, b){ var s = [a, b].sort().join(""); return {"++": "mutualisme", "+0": "commensalisme", "+-": "parasitisme ou prédation", "--": "compétition", "-0": "amensalisme", "00": "neutralisme"}[s.split("").sort().join("")] || {"0+": "commensalisme", "-+": "parasitisme ou prédation", "-0": "amensalisme", "0-": "amensalisme", "+0": "commensalisme"}[s] || "—"; }
    function nm(a, b){ var k2 = a + b; var T = {"++": "mutualisme", "+0": "commensalisme", "0+": "commensalisme", "+-": "parasitisme ou prédation", "-+": "parasitisme ou prédation", "--": "compétition", "0-": "amensalisme", "-0": "amensalisme", "00": "neutralisme"}; return T[k2]; }
    var drag = 0;
    c.pointer(function(t, p){ if (mode.value !== "n" || t === "up") return; var x = (p.x - 40) / (c.W - 56) * 20;   /* axe des x : 0 à 20 mm */ if (t === "down"){ drag = Math.abs(x - m1.value) < Math.abs(x - m2.value) ? 1 : 2; } if (t === "drag" || t === "down"){ (drag === 1 ? m1 : m2).set(Math.max(2, Math.min(18, Math.round(x * 2) / 2))); k.redraw(); } });
    k.draw(function(){
      c.clear(); var ctx = c.ctx;
      if (mode.value === "n"){
        var u1 = m1.value, u2 = m2.value, sa = s1.value, sb = s2.value, f = function(x, u, s){ return Math.exp(-Math.pow(x - u, 2) / (2 * s * s)) / (s * Math.sqrt(2 * Math.PI)); };
        var ax = S.draw.axes(c, {x0: 0, x1: 20, y0: 0, y1: 0.9, stepX: 2, stepY: 0.3, yl: "utilisation de la ressource", l: 40, t: 14, b: 44});
        var dx = 0.02, ov = 0, sab = 0, saa = 0, sbb = 0;
        ctx.fillStyle = "rgba(180,35,24,.25)"; ctx.beginPath(); ctx.moveTo(ax.X(0), ax.Y(0)); for (var x = 0; x <= 20; x += dx){ var a = f(x, u1, sa), b = f(x, u2, sb), mn = Math.min(a, b); ov += mn * dx; sab += a * b * dx; saa += a * a * dx; sbb += b * b * dx; ctx.lineTo(ax.X(x), ax.Y(mn)); } ctx.lineTo(ax.X(20), ax.Y(0)); ctx.closePath(); ctx.fill();
        S.draw.fn(c, ax, function(x){ return f(x, u1, sa); }, P.acc, 3); S.draw.fn(c, ax, function(x){ return f(x, u2, sb); }, P.green, 3);
        S.draw.text(c, "A", ax.X(u1), ax.Y(f(u1, u1, sa)) - 12, {size: 14, color: P.acc}); S.draw.text(c, "B", ax.X(u2), ax.Y(f(u2, u2, sb)) - 12, {size: 14, color: P.green});
        var pia = sab / Math.sqrt(saa * sbb); S.draw.text(c, "taille des graines (mm) · zone rouge = ressource utilisée par les deux", c.W / 2, ax.B + 30, {size: 12, color: P.red});
        ro.set(0, S.fmt(pia, 2) + " (0 = aucun, 1 = total)"); ro.set(1, "—");
        note.set(pia > 0.8 ? "Chevauchement très fort : compétition intense, l'une des deux espèces risque d'être exclue (principe de Gause)." : pia > 0.4 ? "Chevauchement partiel : compétition modérée, coexistence possible si chaque espèce se limite surtout elle-même." : "Chevauchement faible : les espèces se partagent la ressource, la compétition est limitée.", pia > 0.8 ? "warn" : "ok");
      } else {
        var q = EX[ex % EX.length];
        var words = q[0].split(" "), line = "", ly = 40, maxc = Math.floor((c.W - 20) / 6.6); c.clear();
        words.forEach(function(w){ if ((line + " " + w).length > maxc){ S.draw.text(c, line, c.W / 2, ly, {size: 13}); ly += 19; line = w; } else line = line ? line + " " + w : w; }); S.draw.text(c, line, c.W / 2, ly, {size: 13});
        var Ax = c.W * 0.25, Bx = c.W * 0.75, cy = 190, sg = function(v){ return v === "-" ? "−" : v; }, cc = function(v){ return v === "+" ? P.green : v === "-" ? P.red : P.grey; };
        [[Ax, "A"], [Bx, "B"]].forEach(function(q){ ctx.fillStyle = "#e8eef7"; ctx.strokeStyle = P.acc; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.arc(q[0], cy, 34, 0, 6.2832); ctx.fill(); ctx.stroke(); S.draw.text(c, q[1], q[0], cy, {size: 22, color: P.acc}); });
        S.draw.arrow(c, Ax + 36, cy - 14, Bx - 38, cy - 14, cc(eb.value), 3); S.draw.text(c, "effet de A sur B : " + sg(eb.value), c.W / 2, cy - 34, {size: 13, color: cc(eb.value)});
        S.draw.arrow(c, Bx - 36, cy + 14, Ax + 38, cy + 14, cc(ea.value), 3); S.draw.text(c, "effet de B sur A : " + sg(ea.value), c.W / 2, cy + 36, {size: 13, color: cc(ea.value)});
        S.draw.text(c, "+ : avantagé · 0 : sans effet · − : désavantagé", c.W / 2, 300, {size: 12, color: P.grey});
        ro.set(0, "—"); ro.set(1, nm(ea.value, eb.value));
        note.set(msg || "Choisis l'effet de B sur A et de A sur B, puis valide. Interaction choisie : <b>" + nm(ea.value, eb.value) + "</b>.", msg ? (okm ? "ok" : "warn") : "");
      }
    });
  }
});
})();
