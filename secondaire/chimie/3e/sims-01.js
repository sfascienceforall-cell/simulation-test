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
/* Chapitre 1 · Mélanges, corps purs et techniques de séparation */
/* LABC : aides de dessin du lot refonte-phys-c, style « labo épuré » et « schéma 2D » (décision du 12/12/2026) ; même bloc dans chaque fichier, le premier chargé sert */
window.LABC = window.LABC || (function(){
  var F = "Mulish, system-ui, sans-serif", X = {};
  X.INK = "#13233a"; X.MUT = "#5f6b7a"; X.LINE = "#c9d1dc"; X.BLUE = "#1a5fa8"; X.GREEN = "#0f7a5c"; X.RED = "#c8372d"; X.ORANGE = "#e08a1e";
  X.font = function(s, w){ return (w || 700) + " " + s + "px " + F; };
  X.clamp = function(v, a, b){ return v < a ? a : v > b ? b : v; };
  X.ease = function(u){ u = X.clamp(u, 0, 1); return u * u * (3 - 2 * u); };
  X.lerp = function(a, b, u){ return a + (b - a) * u; };
  /* hauteur du canevas selon sa largeur */
  X.adapt = function(c, f){ Object.defineProperty(c, "ratio", {configurable:true, get:function(){ var w = Math.max(260, c.cv.parentNode ? c.cv.parentNode.clientWidth : 600); return f(w) / w; }}); c.resize(); };
  X.rr = function(ctx, x, y, w, h, r){ r = Math.max(0, Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2)); ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); };
  X.lin = function(ctx, x0, y0, x1, y1, st){ var g = ctx.createLinearGradient(x0, y0, x1, y1); st.forEach(function(s){ g.addColorStop(s[0], s[1]); }); return g; };
  X.rad = function(ctx, x, y, r0, r1, st){ var g = ctx.createRadialGradient(x, y, Math.max(0, r0), x, y, Math.max(0.01, r1)); st.forEach(function(s){ g.addColorStop(s[0], s[1]); }); return g; };
  function hex(h){ var m0 = /^rgba?\((\d+)[ ,]+(\d+)[ ,]+(\d+)/.exec(String(h)); if (m0) return [+m0[1], +m0[2], +m0[3]]; h = String(h); if (h.length === 4) h = "#" + h[1] + h[1] + h[2] + h[2] + h[3] + h[3]; var n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; }
  X.hex = hex;
  /* palette de nuit du mode studio (k.canvas(h, {studio:true})) : X.dk(ctx) dit si elle est active ; X.raw(ctx, fn) dessine
     sans traduction automatique, pour les couleurs de décor choisies ici (cartes bleu nuit, métal sombre, écrans, ombres) */
  X.dk = function(ctx){ return !!(window.SFA && SFA.studio && ctx && ctx.canvas && ctx.canvas._night); };
  X.raw = function(ctx, fn){ var o = ctx._raw; ctx._raw = true; try { fn(); } finally { ctx._raw = o; } };
  X.N = {card:"#16243a", edge:"rgba(150,180,230,.22)", grid:"rgba(130,160,210,.07)", tag:"rgba(22,36,58,.94)", m0:"#2c3849", m1:"#19212e", scr:"#0d1b15", txt:"#a6f0c0"};
  X.nhex = function(col){ var v = SFA.night(col, "f"), m = /^rgba?\((\d+)[ ,]+(\d+)[ ,]+(\d+)/.exec(v); return m ? "#" + ((1 << 24) + (+m[1] << 16) + (+m[2] << 8) + +m[3]).toString(16).slice(1) : v; };
  X.shade = function(h, f){ var c = hex(h); return "rgb(" + c.map(function(v){ return Math.max(0, Math.min(255, Math.round(f < 0 ? v * (1 + f) : v + (255 - v) * f))); }).join(",") + ")"; };
  X.rgba = function(h, a){ var c = hex(h); return "rgba(" + c[0] + "," + c[1] + "," + c[2] + "," + a + ")"; };
  X.rgb = function(v){ return "rgb(" + v.map(function(x){ return Math.round(255 * X.clamp(x, 0, 1)); }).join(",") + ")"; };
  /* fond clair du labo : dégradé très doux et quadrillage léger */
  X.bg = function(ctx, W, H, grid){
    if (X.dk(ctx)){ ctx.clearRect(0, 0, W, H); if (grid !== false) X.raw(ctx, function(){ ctx.strokeStyle = X.N.grid; ctx.lineWidth = 1; ctx.beginPath(); var s = grid || 24, i; for (i = s; i < W; i += s){ ctx.moveTo(Math.round(i) + 0.5, 0); ctx.lineTo(Math.round(i) + 0.5, H); } for (i = s; i < H; i += s){ ctx.moveTo(0, Math.round(i) + 0.5); ctx.lineTo(W, Math.round(i) + 0.5); } ctx.stroke(); }); return; }
    ctx.fillStyle = X.lin(ctx, 0, 0, 0, H, [[0, "#f5f7fa"], [1, "#e6eaf0"]]); ctx.fillRect(0, 0, W, H);
    if (grid !== false){ ctx.strokeStyle = "rgba(120,135,160,.10)"; ctx.lineWidth = 1; ctx.beginPath(); var s = grid || 24, i; for (i = s; i < W; i += s){ ctx.moveTo(Math.round(i) + 0.5, 0); ctx.lineTo(Math.round(i) + 0.5, H); } for (i = s; i < H; i += s){ ctx.moveTo(0, Math.round(i) + 0.5); ctx.lineTo(W, Math.round(i) + 0.5); } ctx.stroke(); } };
  /* fond blanc uni du schéma */
  X.paper = function(ctx, W, H){ if (X.dk(ctx)){ ctx.clearRect(0, 0, W, H); return; } ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, W, H); };
  /* ombre portée douce, elliptique */
  X.shadow = function(ctx, x, y, rx, ry, a){ if (rx <= 0 || ry <= 0) return; if (X.dk(ctx) && !ctx._raw){ X.raw(ctx, function(){ X.shadow(ctx, x, y, rx, ry, Math.min(0.6, (a == null ? 0.25 : a) * 2.2)); }); return; } ctx.save(); ctx.translate(x, y); ctx.scale(1, ry / rx); ctx.fillStyle = X.rad(ctx, 0, 0, 0, rx, [[0, "rgba(15,20,30," + (a == null ? 0.25 : a) + ")"], [1, "rgba(15,20,30,0)"]]); ctx.beginPath(); ctx.arc(0, 0, rx, 0, 6.2832); ctx.fill(); ctx.restore(); };
  X.glow = function(ctx, x, y, r, col, a){ if (r <= 0 || a <= 0) return; ctx.save(); ctx.globalAlpha = Math.min(1, a); ctx.fillStyle = X.rad(ctx, x, y, 0, r, [[0, col], [1, X.rgba(col.charAt(0) === "#" ? col : "#ffffff", 0)]]); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); ctx.restore(); };
  X.ball = function(ctx, x, y, r, col){ if (r <= 0) return; if (X.dk(ctx) && !ctx._raw){ var cn = X.nhex(col); X.raw(ctx, function(){ X.ball(ctx, x, y, r, cn); }); return; } ctx.fillStyle = X.rad(ctx, x - r * 0.35, y - r * 0.4, r * 0.05, r * 1.05, [[0, X.shade(col, 0.5)], [0.4, col], [1, X.shade(col, -0.45)]]); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); };
  /* boîtier d'instrument : face légèrement bombée, ombre portée */
  X.box = function(ctx, x, y, w, h, col, r){
    /* studio : métal sombre (boîtier gris) ou teinte de nuit assombrie (boîtier coloré), liseré fin */
    if (X.dk(ctx)){ var c0 = hex(col), gr = Math.max(c0[0], c0[1], c0[2]) - Math.min(c0[0], c0[1], c0[2]) < 40, cn = gr ? null : X.nhex(col);
      X.raw(ctx, function(){ ctx.save(); ctx.shadowColor = "rgba(0,0,0,.45)"; ctx.shadowBlur = 10; ctx.shadowOffsetY = 4; X.rr(ctx, x, y, w, h, r == null ? 8 : r); ctx.fillStyle = gr ? X.lin(ctx, x, y, x, y + h, [[0, X.N.m0], [1, X.N.m1]]) : X.lin(ctx, x, y, x, y + h, [[0, X.shade(cn, -0.25)], [1, X.shade(cn, -0.5)]]); ctx.fill(); ctx.restore();
        X.rr(ctx, x + 0.5, y + 0.5, w - 1, h - 1, r == null ? 8 : r); ctx.strokeStyle = X.N.edge; ctx.lineWidth = 1; ctx.stroke(); }); return; }
    ctx.save(); ctx.shadowColor = "rgba(15,27,45,.22)"; ctx.shadowBlur = 10; ctx.shadowOffsetY = 4; X.rr(ctx, x, y, w, h, r == null ? 8 : r); ctx.fillStyle = X.lin(ctx, x, y, x, y + h, [[0, X.shade(col, 0.18)], [1, X.shade(col, -0.12)]]); ctx.fill(); ctx.restore(); X.rr(ctx, x + 0.5, y + 0.5, w - 1, h - 1, r == null ? 8 : r); ctx.strokeStyle = "rgba(15,27,45,.18)"; ctx.lineWidth = 1; ctx.stroke(); };
  /* écran d'afficheur */
  X.lcd = function(ctx, x, y, w, h, txt, s, col){
    if (X.dk(ctx)){ var tc = col ? SFA.night(col, "f") : X.N.txt; X.raw(ctx, function(){ X.rr(ctx, x, y, w, h, 4); ctx.fillStyle = X.N.scr; ctx.fill(); ctx.strokeStyle = X.N.edge; ctx.lineWidth = 1; ctx.stroke(); X.T(ctx, txt, x + w - 8, y + h / 2 + 1, {s:s, w:800, c:tc, a:"right"}); }); return; }
    X.rr(ctx, x, y, w, h, 4); ctx.fillStyle = X.lin(ctx, 0, y, 0, y + h, [[0, "#1d2a24"], [1, "#26352d"]]); ctx.fill(); X.T(ctx, txt, x + w - 8, y + h / 2 + 1, {s:s, w:800, c:col || "#9ff0b8", a:"right"}); };
  /* texte avec indices : « U_s », « R_{ch} » */
  function parts(t){ var out = [], re = /_\{([^}]*)\}|_([A-Za-z0-9]+)/g, m, last = 0; t = String(t); while ((m = re.exec(t))){ if (m.index > last) out.push([t.slice(last, m.index), 0]); out.push([m[1] != null ? m[1] : m[2], 1]); last = re.lastIndex; } if (last < t.length) out.push([t.slice(last), 0]); return out; }
  X.tw = function(ctx, t, s, w){ ctx.save(); var v = 0; parts(t).forEach(function(p){ ctx.font = X.font(p[1] ? s * 0.72 : s, w); v += ctx.measureText(p[0]).width; }); ctx.restore(); return v; };
  /* texte : o = {s, w, c, a (align), b (baseline), halo} */
  X.T = function(ctx, t, x, y, o){ o = o || {}; var s = o.s || 13, w = o.w || 700, P = parts(t), tw = X.tw(ctx, t, s, w), x0 = o.a === "left" ? x : o.a === "right" ? x - tw : x - tw / 2;
    ctx.save(); ctx.textAlign = "left"; ctx.textBaseline = o.b || "middle";
    P.forEach(function(p){ var ss = p[1] ? s * 0.72 : s, yy = y + (p[1] ? s * 0.28 : 0); ctx.font = X.font(ss, w);
      if (o.halo){ ctx.lineJoin = "round"; ctx.lineWidth = o.hw || 3.5; ctx.strokeStyle = o.halo; ctx.strokeText(p[0], x0, yy); }
      ctx.fillStyle = o.c || X.INK; ctx.fillText(p[0], x0, yy); x0 += ctx.measureText(p[0]).width; });
    ctx.restore(); return tw; };
  /* carte blanche ombrée */
  X.card = function(ctx, x, y, w, h, o){ o = o || {};
    /* studio : carte bleu nuit un peu plus claire que le fond, liseré fin, sans ombre */
    if (X.dk(ctx) && (!o.fill || /^#f{3}(f{3})?$|^rgba?\(255, ?255, ?255/i.test(o.fill))){ X.raw(ctx, function(){ X.rr(ctx, x, y, w, h, o.r || 12); ctx.fillStyle = X.N.card; ctx.fill(); X.rr(ctx, x + 0.5, y + 0.5, w - 1, h - 1, o.r || 12); ctx.strokeStyle = X.N.edge; ctx.lineWidth = 1; ctx.stroke(); }); return; }
    ctx.save(); ctx.shadowColor = "rgba(15,27,45," + (o.sh == null ? 0.12 : o.sh) + ")"; ctx.shadowBlur = 12; ctx.shadowOffsetY = 3; X.rr(ctx, x, y, w, h, o.r || 12); ctx.fillStyle = o.fill || "#ffffff"; ctx.fill(); ctx.restore(); X.rr(ctx, x + 0.5, y + 0.5, w - 1, h - 1, o.r || 12); ctx.strokeStyle = o.stroke || "rgba(15,27,45,.07)"; ctx.lineWidth = 1; ctx.stroke(); };
  /* étiquette en pastille ; renvoie sa largeur. o = {s, w, c, bg, a, dot} */
  X.tag = function(ctx, t, x, y, o){ o = o || {}; var s = o.s || 12, tw = X.tw(ctx, t, s, o.w || 800), pad = 7, dw = o.dot ? 13 : 0, w = tw + pad * 2 + dw, h = s + 9, x0 = o.a === "left" ? x : o.a === "right" ? x - w : x - w / 2;
    if (X.dk(ctx) && !o.bg) X.raw(ctx, function(){ ctx.save(); X.rr(ctx, x0, y - h / 2, w, h, h / 2); ctx.fillStyle = X.N.tag; ctx.fill(); ctx.strokeStyle = X.N.edge; ctx.lineWidth = 1; ctx.stroke(); ctx.restore(); });
    else { ctx.save(); X.rr(ctx, x0, y - h / 2, w, h, h / 2); ctx.fillStyle = o.bg || "rgba(255,255,255,.94)"; ctx.fill(); ctx.strokeStyle = o.stroke || "rgba(15,27,45,.12)"; ctx.lineWidth = 1; ctx.stroke(); ctx.restore(); }
    if (o.dot){ ctx.fillStyle = o.dot; ctx.beginPath(); ctx.arc(x0 + pad + 4, y, 4, 0, 6.2832); ctx.fill(); }
    X.T(ctx, t, x0 + pad + dw, y + 0.5, {s:s, w:o.w || 800, c:o.c || X.INK, a:"left"}); return w; };
  X.tagW = function(ctx, t, o){ o = o || {}; return X.tw(ctx, t, o.s || 12, o.w || 800) + 14 + (o.dot ? 13 : 0); };
  /* flèche : trait + pointe pleine */
  X.arrow = function(ctx, x0, y0, x1, y1, col, w, hs, dash){ var a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 1) return; hs = Math.min(hs || 9, L * 0.6); ctx.save(); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = w || 2; ctx.lineCap = "round"; if (dash) ctx.setLineDash(dash);
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1 - Math.cos(a) * hs * 0.8, y1 - Math.sin(a) * hs * 0.8); ctx.stroke(); ctx.setLineDash([]);
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x1 - Math.cos(a - 0.4) * hs, y1 - Math.sin(a - 0.4) * hs); ctx.lineTo(x1 - Math.cos(a + 0.4) * hs, y1 - Math.sin(a + 0.4) * hs); ctx.closePath(); ctx.fill(); ctx.restore(); };
  X.line = function(ctx, pts, col, w, dash){ ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w || 2; ctx.lineJoin = "round"; ctx.lineCap = "round"; if (dash) ctx.setLineDash(dash); ctx.beginPath(); pts.forEach(function(q, i){ if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.stroke(); ctx.restore(); };
  /* point sur une polyligne, à la fraction f de sa longueur */
  X.along = function(pts, f){ var L = 0, seg = [], i; for (i = 1; i < pts.length; i++){ var l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(l); L += l; } var d = ((f % 1) + 1) % 1 * L; for (i = 0; i < seg.length; i++){ if (d <= seg[i]){ var u = seg[i] ? d / seg[i] : 0; return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * u, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * u]; } d -= seg[i]; } return pts[pts.length - 1]; };
  /* poignée à attraper (cercle blanc cerclé) */
  X.grip = function(ctx, x, y, col, r){ r = r || 7; ctx.save(); ctx.shadowColor = "rgba(15,27,45,.25)"; ctx.shadowBlur = 5; ctx.shadowOffsetY = 1; ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); ctx.restore(); ctx.strokeStyle = col; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.stroke(); };
  /* titre de la carte du haut : grande valeur + phrase sobre en minuscules */
  X.head = function(ctx, x, y, w, h, big, small, o){ o = o || {}; X.card(ctx, x, y, w, h); var bs = o.bs || 24; X.T(ctx, big, x + 16, y + (small ? h * 0.38 : h / 2), {s:bs, w:800, a:"left", c:o.c || X.INK}); if (small) X.T(ctx, small, x + 16, y + h * 0.74, {s:o.ss || 13, w:600, a:"left", c:o.sc || X.MUT}); };
  /* démonstration automatique : tourne dès l'ouverture, s'arrête dès qu'on touche une commande */
  X.demo = function(k, onStart){ var d = {on:true, t:0}; d.stop = function(){ d.on = false; }; d.btn = k.button("▶ Relancer la démo", function(){ d.on = true; d.t = 0; if (onStart) onStart(); }); return d; };
  return X;
})();
/* ---------- aides graphiques partagées du cours de chimie 3e (chargées avec le chapitre 1) ---------- */
(function(){
var D = SFA.draw, P = D.palette;
var CH = window.CH = {};
CH.lite = function(col,t){ var m=/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(col); if(!m) return col; var v=[1,2,3].map(function(i){ var x=parseInt(m[i],16); return Math.round(x+(255-x)*t); }); return "rgb("+v.join(",")+")"; };
CH.rng = function(seed){ var a=seed>>>0; return function(){ a|=0; a=a+0x6D2B79F5|0; var t=Math.imul(a^a>>>15,1|a); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }; };
CH.rr = function(c,x,y,w,h,fill,stroke,lw,r){ var g=c.ctx; g.save(); g.beginPath(); if(g.roundRect) g.roundRect(x,y,w,h,r==null?8:r); else g.rect(x,y,w,h); if(fill){g.fillStyle=fill;g.fill();} if(stroke){g.strokeStyle=stroke;g.lineWidth=lw||1.5;g.stroke();} g.restore(); };
CH.circ = function(c,x,y,r,fill,stroke,lw){ var g=c.ctx; g.beginPath(); g.arc(x,y,r,0,6.2832); if(fill){g.fillStyle=fill;g.fill();} if(stroke){g.strokeStyle=stroke;g.lineWidth=lw||1;g.stroke();} };
/* fond de scène : dégradé doux + plan de paillasse optionnel */
CH.bg = function(c, bench){ var g=c.ctx, gr=g.createLinearGradient(0,0,0,c.H); gr.addColorStop(0,"#f7f9fd"); gr.addColorStop(1,"#eaf0f8"); g.fillStyle=gr; g.fillRect(0,0,c.W,c.H);
  if(bench){ var y=bench; g.fillStyle="#d9e0ea"; g.fillRect(0,y,c.W,c.H-y); g.fillStyle="#c5cedb"; g.fillRect(0,y,c.W,2); } };
/* sphère ombrée (atome, ion, molécule) */
CH.ball = function(c,x,y,r,col,txt,o){ o=o||{}; var g=c.ctx; g.save(); var gr=g.createRadialGradient(x-r*.35,y-r*.4,r*.1,x,y,r); gr.addColorStop(0,CH.lite(col,.5)); gr.addColorStop(1,col);
  g.beginPath(); g.arc(x,y,r,0,6.2832); g.fillStyle=gr; g.fill(); g.lineWidth=o.lw||1.2; g.strokeStyle=o.stroke||"rgba(255,255,255,.9)"; g.stroke(); g.restore();
  if(txt!=null&&txt!=="") D.text(c,txt,x,y+.5,{size:o.size||Math.max(11,Math.min(16,r*.9)),color:o.tc||"#fff",math:o.math,halo:o.halo}); };
/* bécher / éprouvette : liquide à niveau lvl (0-1), graduations */
CH.glass = function(c,x,y,w,h,lvl,col,o){ o=o||{}; var g=c.ctx, tw=o.taper||0; g.save();
  function path(){ g.beginPath(); g.moveTo(x,y); g.lineTo(x+tw,y+h-(o.round||6)); g.quadraticCurveTo(x+tw,y+h,x+tw+(o.round||6),y+h); g.lineTo(x+w-tw-(o.round||6),y+h); g.quadraticCurveTo(x+w-tw,y+h,x+w-tw,y+h-(o.round||6)); g.lineTo(x+w,y); }
  if(lvl>0){ g.save(); path(); g.lineTo(x,y); g.closePath(); g.clip(); var ly=y+h*(1-lvl); var gr=g.createLinearGradient(0,ly,0,y+h); gr.addColorStop(0,col); gr.addColorStop(1,CH.lite(col,.45)); g.fillStyle=gr; g.fillRect(x-2,ly,w+4,h); g.fillStyle="rgba(255,255,255,.35)"; g.fillRect(x-2,ly,w+4,2); g.restore(); }
  path(); g.strokeStyle="#6b7a90"; g.lineWidth=2.4; g.lineCap="round"; g.lineJoin="round"; g.stroke();
  g.beginPath(); g.moveTo(x+5+tw,y+8); g.lineTo(x+5+tw,y+h*.7); g.strokeStyle="rgba(255,255,255,.7)"; g.lineWidth=3; g.stroke();
  if(o.ticks){ for(var i=1;i<=o.ticks;i++){ var ty=y+h-h*i/(o.ticks+1)*.92; D.line(c,x+w-(i%2?10:16),ty,x+w,ty,"#8a95a3",1.2); } }
  g.restore(); };
/* erlenmeyer : x,y = coin haut-gauche de l'encombrement ; lvl = fraction de la hauteur totale remplie de liquide */
CH.flask = function(c,x,y,w,h,lvl,col,o){ o=o||{}; var g=c.ctx, nw=w*.26, nx=x+(w-nw)/2, sy=y+h*.42;
  function path(){ g.beginPath(); g.moveTo(nx-3,y); g.lineTo(nx,y+4); g.lineTo(nx,sy); g.lineTo(x+4,y+h-8); g.quadraticCurveTo(x,y+h,x+12,y+h); g.lineTo(x+w-12,y+h); g.quadraticCurveTo(x+w,y+h,x+w-4,y+h-8); g.lineTo(nx+nw,sy); g.lineTo(nx+nw,y+4); g.lineTo(nx+nw+3,y); }
  g.save();
  if(lvl>0){ g.save(); path(); g.closePath(); g.clip(); var ly=y+h*(1-lvl); var gr=g.createLinearGradient(0,ly,0,y+h); gr.addColorStop(0,col); gr.addColorStop(1,CH.lite(col,.4)); g.fillStyle=gr; g.fillRect(x-2,ly,w+4,h); g.fillStyle="rgba(255,255,255,.4)"; g.fillRect(x-2,ly,w+4,2); g.restore(); }
  path(); g.strokeStyle="#6b7a90"; g.lineWidth=2.4; g.lineJoin="round"; g.lineCap="round"; g.stroke();
  g.beginPath(); g.moveTo(x+w*.2,y+h*.7); g.lineTo(x+w*.3,y+h*.52); g.strokeStyle="rgba(255,255,255,.75)"; g.lineWidth=3; g.stroke(); g.restore(); };
/* balance à plateau avec afficheur : x,y = coin haut-gauche ; renvoie la hauteur du plateau (y du dessus) */
CH.scale = function(c,x,y,w,txt,col){ var g=c.ctx; CH.rr(c,x,y,w,38,"#d3dae4","#6b7a90",2,10); D.line(c,x+w*.08,y,x+w*.92,y,"#8a97a9",5);
  CH.rr(c,x+w*.2,y+8,w*.6,22,"#16212f",null,0,5); D.text(c,txt,x+w/2,y+19.5,{size:14,color:col||"#7cf0a5",mono:true}); return y; };
/* pastille texte avec titre de scène */
CH.title = function(c,s,col){ D.label(c,s,10,14,{align:"left",color:col||P.mat,size:12}); };
/* légende sous la scène */
CH.cap = function(c,s,x,y,col){ D.text(c,s,x==null?c.W/2:x,y==null?c.H-10:y,{size:12,color:col||"#5f6b7a",weight:700}); };
/* bouton dessiné sur le canvas (zone cliquable) : renvoie le rectangle */
CH.chip = function(c,s,x,y,col,on,w){ var g=c.ctx; g.save(); g.font="800 12px Mulish, system-ui"; var ww=w||g.measureText(s).width+22; g.restore();
  CH.rr(c,x,y,ww,28,on?col:"#fff",col,1.6,14); D.text(c,s,x+ww/2,y+14.5,{size:12,color:on?"#fff":col}); return {x:x,y:y,w:ww,h:28}; };
CH.hit = function(r,p){ return p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h; };
/* taille de police adaptée à la largeur (téléphone) */
CH.fs = function(c,a,b){ return c.W<420?a:b; };
})();
(function(){
var D = SFA.draw, P = D.palette, T = D.text, F = SFA.fmt;
function rr(c,x,y,w,h,fill,stroke,lw,r){ var g=c.ctx; g.save(); g.beginPath(); if(g.roundRect) g.roundRect(x,y,w,h,r||6); else g.rect(x,y,w,h); if(fill){g.fillStyle=fill;g.fill();} if(stroke){g.strokeStyle=stroke;g.lineWidth=lw||1.5;g.stroke();} g.restore(); }

/* ---------- 1 · Atelier de séparation ---------- */
var COL = {sable:"#c9a45c", sel:"#9fb4c9", "sel (dissous)":"#9fb4c9", eau:"#6fb1e6", huile:"#e0b832", "éthanol":"#b19cd9", fer:"#555d68"};
function C(n,kind,id,bp){ return {n:n, kind:kind, id:id||"", bp:bp||0}; }
var MIX = {
  a:{t:"Sable + sel de cuisine dissous dans l'eau", make:function(){ return [C("sable","solid"), C("sel (dissous)","diss"), C("eau","liq","aq",100)]; }, hint:"Idée : le sable ne passe pas dans un filtre, le sel dissous oui. Comment récupérer ensuite le sel ?"},
  b:{t:"Huile + eau salée", make:function(){ return [C("huile","liq","org",300), C("eau","liq","aq",100), C("sel (dissous)","diss")]; }, hint:"Idée : l'huile et l'eau ne se mélangent pas. Quelle technique exploite cela ?"},
  c:{t:"Eau + éthanol", make:function(){ return [C("eau","liq","aq",100), C("éthanol","liq","aq",78)]; }, hint:"Idée : les deux liquides se mélangent parfaitement, mais bouillent à des températures différentes."},
  d:{t:"Limaille de fer + sable + sel (poudres sèches)", make:function(){ return [C("fer","mag"), C("sable","solid"), C("sel","sol")]; }, hint:"Idée : un seul des solides est attiré par un aimant, un seul se dissout dans l'eau."}
};
SFA.sim({
  id:"c3-c01-atelier", ch:"c01", tag:"Classique",
  titre:"Atelier de séparation : enchaîne les bonnes techniques",
  resume:"Choisis un mélange puis applique tes techniques dans le bon ordre jusqu'à isoler chaque constituant.",
  but:"Choisis un mélange et clique sur les techniques une à une. Chaque technique ne sépare que ce pour quoi elle est faite : à toi de trouver l'ordre qui isole tous les constituants.",
  aRetenir:"Une technique de séparation exploite une différence de propriété : l'aimant (magnétisme), la filtration (taille des grains / solubilité), la décantation (liquides non miscibles), l'évaporation (un solide dissous reste), la distillation (températures d'ébullition différentes).",
  piege:"Filtrer ne sépare pas un solide dissous de l'eau : le sel dissous traverse le filtre. Et l'évaporation fait perdre le liquide ; seule la distillation le récupère.",
  build:function(k,S){
    var c = k.canvas(330);
    var sel = k.select("Mélange", [["a",MIX.a.t],["b",MIX.b.t],["c",MIX.c.t],["d",MIX.d.t]], "a", function(){ reset(); });
    var st, log, lost;
    var nt = k.note("", "");
    var lg = k.note("", "");
    function reset(){ var m = MIX[sel.value]; st = {cur:m.make(), fr:[]}; log=[]; lost=[]; nt.set(m.hint,""); lg.set("Journal : aucune technique appliquée.",""); }
    function has(arr,f){ return arr.some(f); }
    function act(name){
      var cur = st.cur, out = [];
      var liq = cur.filter(function(x){return x.kind==="liq";});
      var msg = "";
      if (name==="aimant"){ out = cur.filter(function(x){return x.kind==="mag";});
        if(!out.length) msg="L'aimant n'attire rien ici."; else { st.cur = cur.filter(function(x){return x.kind!=="mag";}); st.fr.push({l:"À l'aimant",a:out}); msg="Le fer est attiré et récupéré."; } }
      else if (name==="eau"){
        var sol = cur.filter(function(x){return x.kind==="sol";});
        if(!sol.length) msg="Il n'y a rien à dissoudre.";
        else { sol.forEach(function(x){ x.kind="diss"; x.n="sel (dissous)"; }); if(!has(cur,function(x){return x.n==="eau";})) cur.push(C("eau","liq","aq",100)); msg="Le sel se dissout : il devient invisible mais il est toujours là."; } }
      else if (name==="filtre"){
        if(!liq.length) msg="La filtration a besoin d'un liquide : ajoute d'abord de l'eau.";
        else { out = cur.filter(function(x){return x.kind==="solid";});
          if(!out.length) msg="Le filtre ne retient rien : le sel dissous est passé avec l'eau (filtrat inchangé)."; else { st.cur = cur.filter(function(x){return x.kind!=="solid";}); st.fr.push({l:"Sur le filtre",a:out}); msg="Les solides non dissous restent sur le filtre."; } } }
      else if (name==="decante"){
        var ids = {}; liq.forEach(function(x){ids[x.id]=1;});
        if(Object.keys(ids).length<2) msg="Il n'y a pas deux liquides non miscibles : la décantation ne sépare rien.";
        else { out = cur.filter(function(x){return x.kind==="liq"&&x.id==="org";}); st.cur = cur.filter(function(x){return !(x.kind==="liq"&&x.id==="org");}); st.fr.push({l:"Décanté (dessus)",a:out}); msg="Le liquide le moins dense surnage et est soutiré par le robinet de l'ampoule."; } }
      else if (name==="evap"){
        if(!liq.length) msg="Il n'y a plus de liquide à évaporer.";
        else { liq.forEach(function(x){ lost.push(x.n); }); st.cur = cur.filter(function(x){return x.kind!=="liq";});
          st.cur.forEach(function(x){ if(x.kind==="diss"){ x.kind="sol"; x.n="sel"; } });
          msg="Le liquide part dans l'air (il est perdu) ; les solides dissous cristallisent."; } }
      else if (name==="dist"){
        if(!liq.length) msg="Il n'y a pas de liquide à distiller.";
        else { liq.sort(function(a,b){return a.bp-b.bp;});
          liq.forEach(function(x,i){ st.fr.push({l:"Distillat n°"+(i+1)+" (éb. "+x.bp+" °C)",a:[x]}); });
          st.cur = cur.filter(function(x){return x.kind!=="liq";});
          st.cur.forEach(function(x){ if(x.kind==="diss"){ x.kind="sol"; x.n="sel"; } });
          msg="Les liquides sont recueillis dans l'ordre de leurs températures d'ébullition ; les solides restent dans le ballon."; } }
      pulse=1; log.push(msg); lg.set("<b>Journal.</b> "+log.map(function(x,i){return (i+1)+". "+x;}).join("<br>"), "");
      check();
    }
    function check(){
      var groups = [st.cur].concat(st.fr.map(function(f){return f.a;})), ok = true;
      groups.forEach(function(g){ if(g.length>1) ok=false; });
      var precious = lost.filter(function(n){ return n!=="eau"; });
      if (!st.cur.length && !st.fr.length){
        nt.set("Il ne reste plus rien : tout est parti dans l'air ("+lost.join(", ")+"). Recommence et récupère les constituants avant d'évaporer.","warn");
      } else if (ok && log.length && !precious.length){
        nt.set("<b>Bravo !</b> Chaque constituant est isolé"+(lost.length?" (l'eau évaporée est perdue dans l'air, c'est acceptable ici)":"")+". Essaie un autre mélange.","ok");
      } else if (ok && log.length){
        nt.set("Les constituants restants sont séparés, mais tu as évaporé <i>"+precious.join(", ")+"</i> : il est perdu. Recommence et utilise une technique qui le récupère (décantation, distillation).","warn");
      } else nt.set("Un groupe contient encore plusieurs constituants : continue.","warn");
    }
    [["Aimant","aimant"],["Ajouter de l'eau","eau"],["Filtration","filtre"],["Décantation","decante"],["Évaporation","evap"],["Distillation","dist"]].forEach(function(p){ k.button(p[0], function(){ act(p[1]); }); });
    var pulse=0, nfr=0;
    var lp = k.loop(function(dt){ if(pulse>0){ pulse=Math.max(0,pulse-dt*1.4); k.redraw(); } });
    lp.play();
    k.button("Recommencer", function(){ reset(); pulse=0; }, true);
    var KC = {sable:"#c9a45c", fer:"#3b424d", sel:"#f4f6fa", "sel (dissous)":"#dfe7f2"};
    function grains(g,x,y,w,h,items,seed){ var R=CH.rng(seed); items.forEach(function(it,ii){ var col=KC[it.n]; if(!col||it.kind==="liq"||it.kind==="diss") return; var n=Math.round(w*h/(it.kind==="mag"?60:34)); for(var i=0;i<n;i++){ var gx=x+R()*w, gy=y+h-R()*h*(1-Math.pow(R(),0.7)); g.fillStyle=col; g.globalAlpha=.95; g.beginPath(); g.arc(gx,gy,it.kind==="mag"?1.6:2,0,6.3); g.fill(); if(it.n==="sel"){ g.strokeStyle="#b8c2d0"; g.lineWidth=.6; g.stroke(); } } g.globalAlpha=1; }); }
    function vessel(x,y,w,h,items,seed,label,hi){
      var g=c.ctx, liq=items.filter(function(i){return i.kind==="liq";}), diss=items.filter(function(i){return i.kind==="diss";});
      var lvl=liq.length||diss.length?0.6:0, lc="rgba(111,177,230,.55)";
      var hasOil=liq.some(function(i){return i.id==="org";}), hasAq=liq.some(function(i){return i.id==="aq";}), hasEth=liq.some(function(i){return i.n==="éthanol";}), hasW=liq.some(function(i){return i.n==="eau";});
      if(hasEth&&hasW) lc="rgba(160,150,230,.5)"; else if(hasEth) lc="rgba(177,156,217,.5)"; else if(hasOil&&!hasAq) lc="rgba(224,184,50,.65)"; else if(!liq.length&&diss.length) lc="rgba(111,177,230,.55)";
      if(hi){ D.glow(c,x+w/2,y+h/2,w*.9,P.green,.5); }
      CH.glass(c,x,y,w,h,lvl,lc,{taper:w>90?6:3});
      if(hasOil&&hasAq){ g.save(); g.beginPath(); g.rect(x+3,y+h*(1-lvl),w-6,h*lvl*.36); g.fillStyle="rgba(232,190,40,.8)"; g.fill(); g.restore(); }
      g.save(); g.beginPath(); g.rect(x+2,y+2,w-4,h-4); g.clip(); grains(g,x+4,y+h-h*.22,w-8,h*.2,items,seed);
      if(diss.length&&lvl){ var R=CH.rng(seed+3); g.fillStyle="rgba(255,255,255,.8)"; for(var i=0;i<26;i++){ g.beginPath(); g.arc(x+6+R()*(w-12),y+h*(1-lvl)+8+R()*h*lvl*.7,1.3,0,6.3); g.fill(); } } g.restore();
      D.text(c,label,x+w/2,y+h+11,{size:c.W<420?10.5:11.5,color:hi?P.green:"#4b586a",weight:800});
    }
    reset();
    k.draw(function(){
      c.clear(); CH.bg(c,c.H-8); var W=c.W,H=c.H,g=c.ctx;
      var bw=Math.min(150,W*0.34), bh=H*0.5, bx=14, by=H*0.2;
      CH.title(c,"Paillasse · "+MIX[sel.value].t.split(" (")[0]);
      vessel(bx,by,bw,bh,st.cur,7,"Bécher de départ",false);
      // légende des constituants
      var ly=by+bh+30; st.cur.forEach(function(it,i){ var col=COL[it.n]||"#999"; CH.circ(c,bx+6,ly+i*17,5,col); D.text(c,it.n,bx+16,ly+i*17,{size:11.5,align:"left",color:"#2c3a4e",weight:700}); });
      // fractions
      var fx=bx+bw+22, fw=W-fx-8, cw=Math.min(66,fw/Math.max(2,Math.min(3,st.fr.length||1))-8), per=Math.max(1,Math.floor(fw/(cw+8)));
      if(!st.fr.length){ D.text(c,"Les fractions",fx+fw/2,H*0.4,{size:12.5,color:"#7b8798"}); D.text(c,"séparées arriveront ici",fx+fw/2,H*0.4+17,{size:12.5,color:"#7b8798"}); }
      st.fr.forEach(function(f,i){ var col=i%per, row=Math.floor(i/per), x=fx+col*(cw+8), y=by-6+row*(bh*0.62+26), isN=i===st.fr.length-1; var l=f.l.replace("Distillat n°","Distillat ").replace(" (dessus)","").replace("Sur le filtre","Filtre"); var items=f.a.map(function(a){ return {n:a.n,kind:a.kind,id:a.id}; });
        vessel(x,y,cw,bh*0.62,items,20+i,l.length>16?l.slice(0,15)+"…":l,isN&&pulse>0); });
      if(lost.length){ D.label(c,"Perdu dans l'air : "+lost.join(", "),W-8,H-24,{align:"right",color:P.red,size:11.5}); }
      var ok=log.length>0; if(ok){ D.text(c,"Étape "+log.length,W-10,16,{size:11.5,align:"right",color:P.grey}); }
    });
  }
});

/* ---------- 2 · Courbe de chauffe ---------- */
var SUBS = {
  eau:{n:"Eau pure (glace à −20 °C)", pure:true, segs:function(m){ return [[m*2.1*20,-20,0,"solide"],[m*334,0,0,"fusion"],[m*4.18*100,0,100,"liquide"],[m*2260,100,100,"ébullition"],[m*2.0*40,100,140,"gaz"]]; }},
  eth:{n:"Éthanol pur (liquide à 20 °C)", pure:true, segs:function(m){ return [[m*2.44*58,20,78,"liquide"],[m*850,78,78,"ébullition"],[m*1.7*30,78,108,"gaz"]]; }},
  mel:{n:"Mélange eau + éthanol 50/50 en masse (liquide à 20 °C)", pure:false, segs:function(m){ return [[m*3.3*62,20,82,"liquide"],[m*1550,82,97,"ébullition"]]; }},
  /* eau salée à 10 % en masse : ébullition commençante vers 101,8 °C ; le modèle s'arrête à la saturation (≈ 108,7 °C), quand 69 % de l'eau
     s'est évaporée (solubilité prise égale à 36 g de sel pour 100 g d'eau, comme les 360 g/L du chapitre 6) : le sel commence alors à cristalliser */
  sal:{n:"Eau salée à 10 % en masse (liquide à 20 °C)", pure:false, segs:function(m){ return [[m*3.8*81.8,20,101.8,"liquide"],[m*0.9*(1-1/(9*0.36))*2260,101.8,108.7,"ébullition"]]; }}
};
SFA.sim({
  id:"c3-c01-courbe-chauffe", ch:"c01", tag:"Classique",
  titre:"Courbe de chauffe : palier ou pas palier ?",
  resume:"Un bécher sur une plaque chauffante, un thermomètre, et la courbe de température qui se trace en direct : seul le corps pur garde sa température pendant un changement d'état.",
  but:"Regarde le bécher chauffer : le thermomètre et la courbe donnent la température à chaque instant, la loupe montre les particules (une seule sorte pour un corps pur, deux pour un mélange). Repère les paliers. Change la substance, la masse ou la puissance (tu peux aussi tourner le bouton de la plaque), et glisse le doigt sur la courbe pour revenir à un instant. Pour un mélange, la courbe du corps pur est rappelée en gris.",
  aRetenir:"Un corps pur change d'état à température constante (palier) : cette température est une constante physique qui permet de l'identifier (eau : 0 °C et 100 °C ; éthanol : 78 °C à l'ébullition). Un mélange n'a pas de palier net : sa température continue de monter pendant le changement d'état.",
  piege:"Pendant un palier, on continue à fournir de l'énergie : elle sert à changer l'état (écarter les particules), pas à augmenter la température. Les valeurs d'énergie sont des données de référence arrondies ; l'allure des mélanges est simplifiée, et on suppose que toute l'énergie de la plaque passe dans la substance. L'animation ralentit pendant la fusion et accélère pendant l'ébullition pour qu'on voie tout : les durées réelles sont celles de l'axe du temps.",
  build:function(k,S){
    var D = LABC, c = k.canvas(560, {studio:true});
    D.adapt(c, function(w){ return w < 520 ? 580 : 444; });
    var KEYS = Object.keys(SUBS), DEMO = ["eau", "sal", "eth", "mel"], GH = {sal:"eauL", mel:"eth"};
    /* courbe de comparaison de l'eau salée : eau pure qui part du même état (liquide à 20 °C) */
    var REF = {eauL:{pure:true, segs:function(m){ return [[m * 4.18 * 80, 20, 100, "liquide"], [m * 2260, 100, 100, "ébullition"], [m * 2.0 * 40, 100, 140, "gaz"]]; }}};
    var SN = {eau:"eau pure", eauL:"eau pure", eth:"éthanol pur", mel:"eau + éthanol 50/50", sal:"eau salée à 10 %"}, SATF = 1 - 1 / (9 * 0.36), DURV = {solide:1.4, fusion:4, liquide:3, "ébullition":5, gaz:1.6};
    var st = {v:0, u:0, play:true, hold:0, wait:0.3, T:0, drag:null, zoom:0, ztgt:0}, G = {};
    function stop(){ demo.stop(); }
    function restart(){ st.v = 0; st.u = 0; st.play = true; st.hold = 0; st.wait = 0.3; st.zoom = 0; }
    var sb = k.select("Substance", KEYS.map(function(i){ return [i, SUBS[i].n]; }), "eau", function(){ stop(); restart(); });
    var m = k.slider("Masse", 50, 200, 10, 100, "g", function(){ stop(); st.v = vOf(model(), st.u); });
    var p = k.slider("Puissance de chauffe", 100, 1000, 50, 500, "W", function(){ stop(); });
    var tc = k.slider("Moment observé", 0, 100, 1, 0, "% de la courbe", function(v){ stop(); st.play = false; st.u = v / 100; st.v = vOf(model(), st.u); });
    k.button("▶ Chauffer depuis le début", function(){ stop(); restart(); }, true);
    var demo = D.demo(k, function(){ sb.set("eau"); restart(); });
    var ro = k.readouts(["Temps", "Température", "État", "Énergie reçue"]);
    var nt = k.note("", "");
    var LIQ = {eau:[0.42, 0.66, 0.92, 0.5], eth:[0.80, 0.84, 0.93, 0.5], mel:[0.62, 0.70, 0.93, 0.5], sal:[0.50, 0.70, 0.88, 0.52]};
    var STN = {"solide":"solide", "fusion":"fusion : solide + liquide", "liquide":"liquide", "ébullition":"ébullition : liquide + gaz", "gaz":"gaz"};
    function model(key){ var kk = key || sb.value, s = SUBS[kk] || REF[kk], segs = s.segs(m.value), Q = 0, V = 0, arr = [];
      segs.forEach(function(g){ var vd = DURV[g[3]] || 2; arr.push({q0:Q, q1:Q + g[0], T0:g[1], T1:g[2], ph:g[3], v0:V, v1:V + vd}); Q += g[0]; V += vd; });
      var ib = 0; arr.forEach(function(g, i){ if (g.ph === "ébullition" && !ib) ib = i; });
      return {segs:arr, Qt:Q, Vt:V, pure:s.pure, vStop:arr[ib].v0 + (kk === "sal" ? 1 : s.pure ? 0.92 : 0.8) * (arr[ib].v1 - arr[ib].v0)}; }
    function uOf(M, v){ for (var i = 0; i < M.segs.length; i++){ var s = M.segs[i]; if (v <= s.v1){ var f = D.clamp((v - s.v0) / (s.v1 - s.v0), 0, 1); return (s.q0 + f * (s.q1 - s.q0)) / M.Qt; } } return 1; }
    function vOf(M, u){ var q = u * M.Qt; for (var i = 0; i < M.segs.length; i++){ var s = M.segs[i]; if (q <= s.q1 + 1e-9){ var f = s.q1 > s.q0 ? (q - s.q0) / (s.q1 - s.q0) : 1; return s.v0 + D.clamp(f, 0, 1) * (s.v1 - s.v0); } } return M.Vt; }
    function at(M, q){ for (var i = 0; i < M.segs.length; i++){ var s = M.segs[i]; if (q <= s.q1 + 1e-9){ var f = s.q1 > s.q0 ? (q - s.q0) / (s.q1 - s.q0) : 1; f = D.clamp(f, 0, 1); return {T:s.T0 + (s.T1 - s.T0) * f, ph:s.ph, f:f, i:i, plateau:s.T0 === s.T1}; } }
      var l = M.segs[M.segs.length - 1]; return {T:l.T1, ph:l.ph, f:1, i:M.segs.length - 1, plateau:false}; }
    function frac(r){ var f = r.f; if (sb.value === "sal" && r.ph === "ébullition") return [0, 1 - 0.9 * SATF * f, 0.9 * SATF * f];   /* seule l'eau s'évapore */
      return r.ph === "solide" ? [1, 0, 0] : r.ph === "fusion" ? [1 - f, f, 0] : r.ph === "liquide" ? [0, 1, 0] : r.ph === "ébullition" ? [0, 1 - f, f] : [0, 0, 1]; }
    function f1(v){ var s = (Math.round(v * 10 + (v < 0 ? -1e-7 : 1e-7)) / 10).toFixed(1); if (s === "-0.0") s = "0.0"; return s.replace(".", ",").replace("-", "−"); }
    function nice(r, n){ var raw = r / n, pw = Math.pow(10, Math.floor(Math.log10(raw))), q = [1, 2, 5, 10]; for (var i = 0; i < 4; i++) if (q[i] * pw >= raw) return q[i] * pw; return 10 * pw; }
    function inR(R, pt){ return R && pt.x >= R.x && pt.x <= R.x + R.w && pt.y >= R.y && pt.y <= R.y + R.h; }
    function hsh(i, s){ var x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x); }
    function scrub(x){ var A = G.ax; if (!A) return; st.u = D.clamp((x - A.x0) / (A.x1 - A.x0) * A.tMax / A.tEnd, 0, 1); st.v = vOf(model(), st.u); }
    c.pointer(function(type, pt){
      if (type === "move"){ c.cv.style.cursor = st.drag ? "grabbing" : inR(G.graph, pt) ? "ew-resize" : inR(G.plate, pt) ? "grab" : "default"; return; }
      if (type === "down"){
        if (inR(G.graph, pt)){ stop(); st.drag = "g"; st.play = false; scrub(pt.x); }
        else if (inR(G.plate, pt)){ stop(); st.drag = {x:pt.x, p:p.value}; }
      }
      if (type === "drag" && st.drag){ if (st.drag === "g") scrub(pt.x); else p.set(Math.round((st.drag.p + (pt.x - st.drag.x) * 5) / 50) * 50); tc.set(st.u * 100); render(); }
      if (type === "up") st.drag = null;
    });
    function beakerPath(ctx, x, y, w, h){ ctx.beginPath(); ctx.moveTo(x - 5, y - 2); ctx.quadraticCurveTo(x, y, x, y + 6); ctx.lineTo(x, y + h - 9); ctx.quadraticCurveTo(x, y + h, x + 9, y + h); ctx.lineTo(x + w - 9, y + h); ctx.quadraticCurveTo(x + w, y + h, x + w, y + h - 9); ctx.lineTo(x + w, y + 6); ctx.quadraticCurveTo(x + w, y, x + w + 5, y - 2); }
    /* glaçon translucide, coins vifs, sans contour */
    function iceCube(ctx, x, y, s, rot){ if (s < 1.5) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
      D.rr(ctx, -s / 2, -s / 2, s, s, s * 0.09); ctx.fillStyle = D.lin(ctx, -s / 2, -s / 2, s / 2, s / 2, [[0, "rgba(232,244,255,.8)"], [0.55, "rgba(190,218,243,.7)"], [1, "rgba(150,190,228,.78)"]]); ctx.fill();
      ctx.strokeStyle = "rgba(80,120,170,.45)"; ctx.lineWidth = 0.9; ctx.stroke();
      ctx.strokeStyle = "rgba(255,255,255,.95)"; ctx.lineWidth = 1; D.rr(ctx, -s / 2 + 1.5, -s / 2 + 1.5, s - 3, s - 3, s * 0.07); ctx.stroke();
      ctx.fillStyle = "rgba(255,255,255,.3)"; D.rr(ctx, -s * 0.36, -s * 0.36, s * 0.42, s * 0.42, s * 0.06); ctx.fill(); ctx.restore(); }
    /* vapeur : 4 volutes d'un seul trait, plus larges en montant (2 → 8 px), qui s'effacent */
    function wisps(ctx, x, y, w, rise, amt, T, dk){ if (amt <= 0.02 || rise < 8) return; var n = 4, a = amt * 0.25, col = dk ? "255,255,255" : "120,140,168";
      for (var i = 0; i < n; i++){ var x0 = x + w * (0.2 + 0.6 * i / (n - 1)), K = 18, C = [], kk;
        for (kk = 0; kk <= K; kk++){ var f = kk / K; C.push([x0 + Math.sin(T * 1.7 - kk * 0.42 + i * 1.9) * 7 * f + f * 9 * Math.sin(i * 2.3), y - rise * f, 1 + 3 * f]); }
        var Lf = [], Rt = [];
        for (kk = 0; kk <= K; kk++){ var p0 = C[Math.max(0, kk - 1)], p1 = C[Math.min(K, kk + 1)], dx = p1[0] - p0[0], dy = p1[1] - p0[1], l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l;
          Lf.push([C[kk][0] + nx * C[kk][2], C[kk][1] + ny * C[kk][2]]); Rt.push([C[kk][0] - nx * C[kk][2], C[kk][1] - ny * C[kk][2]]); }
        D.raw(ctx, function(){ ctx.save(); ctx.beginPath(); Lf.forEach(function(q, j){ if (j) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); for (var j = Rt.length - 1; j >= 0; j--) ctx.lineTo(Rt[j][0], Rt[j][1]); ctx.closePath();
          ctx.fillStyle = D.lin(ctx, 0, y, 0, y - rise, [[0, "rgba(" + col + ",0)"], [0.12, "rgba(" + col + "," + a + ")"], [0.55, "rgba(" + col + "," + (a * 0.6) + ")"], [1, "rgba(" + col + ",0)"]]); ctx.fill(); ctx.restore(); }); } }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 520, wide = W >= 440, dk = D.dk(ctx), M = model(), q = M.Qt * st.u, r = at(M, q), P = p.value, t = q / P, tEnd = M.Qt / P, i;
      var fr = frac(r), heating = st.play && st.v < M.vStop, seg = M.segs[r.i];
      c.clear(); D.bg(ctx, W, H, 24);
      /* ---- carte du haut : température, substance, phase ---- */
      var hh = wide ? 74 : 66, bs = wide ? 26 : 22, ss = wide ? 14 : 12.5, big = "T = " + f1(r.T) + " °C", small;
      if (M.pure && r.plateau && st.u > 0) small = (r.ph === "fusion" ? "palier de fusion" : "palier d'ébullition") + " : T reste à " + S.fmt(seg.T0, 0) + " °C";
      else if (sb.value === "sal" && st.u > 0.999) small = "saturation : le sel commence à cristalliser";
      else if (!M.pure && r.ph === "ébullition") small = "mélange : T monte pendant l'ébullition";
      else small = STN[r.ph] + " : la température monte";
      small += " · t = " + S.fmt(t, 0) + " s";
      if (D.tw(ctx, small, ss, 600) > W - 50) small = small.replace(" : la température monte", "");
      D.head(ctx, 10, 10, W - 20, hh, big, small, {bs:bs, ss:ss});
      var nm = SN[sb.value], ns = wide ? 17 : 14;
      if (D.tw(ctx, big, bs, 800) + D.tw(ctx, nm, ns, 800) + 60 > W) nm = sb.value === "mel" ? "eau + éthanol" : sb.value === "sal" ? "eau salée" : nm;
      D.T(ctx, nm, W - 26, 10 + hh * 0.38, {s:ns, w:800, a:"right", c:D.BLUE});
      /* ---- zones ---- */
      var sx = 10, sy = 10 + hh + 10, sw, sh, gx, gy, gw, gh;
      if (mob){ sw = W - 20; sh = 250; gx = 10; gy = sy + sh + 10; gw = W - 20; gh = H - gy - 10; }
      else { sw = Math.round((W - 30) * 0.46); sh = H - sy - 10; gx = sx + sw + 10; gy = sy; gw = W - 10 - gx; gh = sh; }
      D.card(ctx, sx, sy, sw, sh, {fill:"rgba(255,255,255,.9)"});
      var side = sw >= 300, narrow = side && sw < 420;   /* scène large : thermomètre à droite du bécher ; étroite (téléphone) : loupe plus petite, bécher décalé */
      /* ---- plaque chauffante ---- */
      var bench = sy + sh - 14, pw = side ? Math.min(sw * 0.5, 172) : Math.min(sw * 0.62, 190), gcx = side ? sx + sw * 0.42 + (narrow ? 12 : 0) : sx + sw / 2 + 8, px0 = gcx - pw / 2, pBody = 42;
      D.shadow(ctx, px0 + pw / 2, bench + 2, pw * 0.56, 5, 0.25);
      D.box(ctx, px0, bench - pBody, pw, pBody, "#dfe3e9", 7);
      var hot = heating && st.wait <= 0 ? 0.25 + 0.6 * P / 1000 : 0.1, dw = pw * 0.86, dx = px0 + (pw - dw) / 2, dy = bench - pBody - 8;
      D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, 0, dy, 0, dy + 8, [[0, "#596372"], [1, "#2e3540"]]); D.rr(ctx, dx, dy, dw, 9, 3); ctx.fill();
        ctx.save(); ctx.globalAlpha = hot; ctx.fillStyle = D.lin(ctx, dx, 0, dx + dw, 0, [[0, "rgba(255,90,40,0)"], [0.5, "rgba(255,90,40,1)"], [1, "rgba(255,90,40,0)"]]); D.rr(ctx, dx, dy, dw, 4, 2); ctx.fill(); ctx.restore(); });
      var kx = px0 + 24, ky = bench - pBody / 2, kr = 12, ang = -2.36 + 4.71 * (P - 100) / 900;
      D.shadow(ctx, kx, ky + 3, kr, 4, 0.2);
      ctx.fillStyle = D.rad(ctx, kx - 4, ky - 4, 1, kr + 2, [[0, "#ffffff"], [1, "#9aa3ae"]]); ctx.beginPath(); ctx.arc(kx, ky, kr, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "rgba(19,35,58,.35)"; ctx.lineWidth = 1; ctx.stroke();
      D.line(ctx, [[kx, ky], [kx + Math.sin(ang) * (kr - 3), ky - Math.cos(ang) * (kr - 3)]], D.RED, 2.5);
      D.lcd(ctx, px0 + pw - 72, ky - 11, 62, 22, S.fmt(P, 0) + " W", 12.5, heating ? "#ffb08a" : "#9ff0b8");
      ctx.fillStyle = heating ? "#ff5a2a" : "#9aa3ae"; ctx.beginPath(); ctx.arc(px0 + pw - 80, ky, 3, 0, 6.2832); ctx.fill();
      G.plate = {x:px0, y:bench - pBody, w:pw, h:pBody};
      /* ---- bécher ---- */
      var bh = Math.min(140, sh - 64 - 60), bw = Math.min(pw * 0.72, bh * 1.0, 132), bx = px0 + pw / 2 - bw / 2, by = dy - bh - 1;
      var inH = bh - 10, lev = 0.62 * fr[1], surf = by + bh - 2 - inH * lev, col = LIQ[sb.value];
      var liqCol = "rgba(" + Math.round(col[0] * 255) + "," + Math.round(col[1] * 255) + "," + Math.round(col[2] * 255) + "," + col[3] + ")";
      ctx.save(); beakerPath(ctx, bx, by, bw, bh); ctx.closePath(); ctx.clip();
      if (dk) D.raw(ctx, function(){ ctx.fillStyle = "rgba(160,190,230,.06)"; ctx.fillRect(bx, by, bw, bh); }); else { ctx.fillStyle = "rgba(246,250,254,.7)"; ctx.fillRect(bx, by, bw, bh); }
      if (fr[1] > 0.002){ ctx.fillStyle = D.lin(ctx, 0, surf, 0, by + bh, [[0, liqCol], [1, D.rgba(D.shade("#" + col.slice(0, 3).map(function(v){ return ("0" + Math.round(v * 255).toString(16)).slice(-2); }).join(""), -0.15), col[3] + 0.1)]]); ctx.fillRect(bx, surf, bw, by + bh - surf);
        ctx.fillStyle = "rgba(255,255,255,.6)"; ctx.fillRect(bx, surf - 0.5, bw, 1.5); }
      var Tb = r.ph === "liquide" ? seg.T1 : 0, rate = r.ph === "ébullition" ? 1 : r.ph === "liquide" && M.segs[r.i + 1] ? D.clamp((r.T - (Tb - 14)) / 14, 0, 1) * 0.3 : 0;
      if (fr[1] > 0.01) for (i = 0; i < 22; i++){ if (i / 22 >= rate) break; var ph2 = (st.T * (0.7 + hsh(i, 1) * 0.8) + hsh(i, 2)) % 1, yb = by + bh - 4 - ph2 * (by + bh - 4 - surf), xb = bx + 8 + hsh(i, 4) * (bw - 16) + Math.sin(st.T * 5 + i) * 2, rb = 1.6 + ph2 * 3.2;
        D.raw(ctx, function(){ ctx.strokeStyle = dk ? "rgba(220,235,255,.75)" : "rgba(255,255,255,.95)"; ctx.fillStyle = dk ? "rgba(220,235,255,.18)" : "rgba(255,255,255,.35)"; ctx.lineWidth = 1.1; ctx.beginPath(); ctx.arc(xb, yb, rb, 0, 6.2832); ctx.fill(); ctx.stroke(); }); }
      if (fr[0] > 0.001){ var NC = 8, s0 = Math.min(bw * 0.27, 30), scI = Math.cbrt(fr[0]);
        for (i = 0; i < NC; i++){ var row = i < 3 ? 0 : i < 6 ? 1 : 2, cl = i < 3 ? i : i < 6 ? i - 3 : i - 6, nr = row < 2 ? 3 : 2, s = s0 * scI * (0.86 + 0.2 * hsh(i, 7));
          var cxI = bx + bw / 2 + (cl - (nr - 1) / 2) * s0 * 1.02 + (hsh(i, 8) - 0.5) * 4, rest = by + bh - 4 - s0 * 0.5 - row * s0 * 0.92, flo = surf + 0.4 * s - (2 - row) * 2;
          iceCube(ctx, cxI, Math.min(rest, fr[1] > 0.02 ? flo : rest), s, (hsh(i, 9) - 0.5) * 0.5); } }
      /* eau salée : à la saturation, les cristaux de sel se déposent au fond (le sel ne disparaît pas) */
      var cry = sb.value === "sal" && r.ph === "ébullition" ? D.clamp((r.f - 0.96) / 0.04, 0, 1) : 0;
      if (cry > 0) for (i = 0; i < 11; i++){ if (i / 11 >= cry) break; var cs2 = 5 + hsh(i, 21) * 3, cxc = bx + 12 + hsh(i, 22) * (bw - 24), cyc = by + bh - 4 - cs2 / 2 - (i % 3 === 2 ? cs2 * 0.8 : 0);
        D.raw(ctx, function(){ ctx.save(); ctx.translate(cxc, cyc); ctx.rotate((hsh(i, 23) - 0.5) * 0.6); ctx.fillStyle = dk ? "#e9eef5" : "#ffffff"; ctx.strokeStyle = dk ? "rgba(200,215,235,.8)" : "rgba(90,105,125,.75)"; ctx.lineWidth = 1; ctx.fillRect(-cs2 / 2, -cs2 / 2, cs2, cs2); ctx.strokeRect(-cs2 / 2, -cs2 / 2, cs2, cs2); ctx.restore(); }); }
      ctx.restore();
      if (cry >= 1){ D.line(ctx, [[bx - 6, by + bh - 14], [bx + 14, by + bh - 6]], "rgba(19,35,58,.45)", 1); var cl1 = "cristaux de sel"; if (bx - 8 - D.tagW(ctx, cl1, {s:11.5}) > sx + 2) D.tag(ctx, cl1, bx - 6, by + bh - 14, {s:11.5, c:D.INK, a:"right"});
        else { var cw2 = D.tw(ctx, "cristaux", 11.5, 800) + 14, cx2 = Math.max(sx + 4, bx - 6 - cw2); D.card(ctx, cx2, by + bh - 31, cw2, 34, {r:9, sh:0.06, stroke:"rgba(15,27,45,.12)"}); D.T(ctx, "cristaux", cx2 + cw2 / 2, by + bh - 21, {s:11.5, w:800, c:D.INK}); D.T(ctx, "de sel", cx2 + cw2 / 2, by + bh - 7, {s:11.5, w:800, c:D.INK}); } }   /* pas assez de place à gauche du bécher : sur deux lignes */
      for (i = 1; i <= 4; i++){ var gyy = by + bh - 4 - inH * 0.62 * i / 4; D.line(ctx, [[bx + 2, gyy], [bx + (i % 2 ? 10 : 15), gyy]], "rgba(91,110,134,.7)", 1.1); }
      beakerPath(ctx, bx, by, bw, bh); ctx.strokeStyle = "#5b6e86"; ctx.lineWidth = 2; ctx.stroke();
      if (dk) D.raw(ctx, function(){ D.line(ctx, [[bx + bw - 8, by + 12], [bx + bw - 8, by + bh - 14]], "rgba(220,235,255,.16)", 3); }); else D.line(ctx, [[bx + bw - 8, by + 12], [bx + bw - 8, by + bh - 14]], "rgba(255,255,255,.85)", 3);
      wisps(ctx, bx + 6, by - 2, bw - 12, Math.min(56, by - sy - 10), r.ph === "ébullition" ? 0.55 + 0.45 * Math.min(1, r.f * 3) : rate * 0.5, st.T, dk);
      /* ---- thermomètre numérique ---- */
      var tw = 98, thx = sx + sw - tw - 10, thy = side ? by + 12 : sy + 10, prx = bx + bw * 0.74, prTop = by - 30, prBot = by + bh - 14;
      ctx.strokeStyle = dk ? "#6b7a90" : "#3c4656"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(prx, prTop - 10);
      if (side) ctx.bezierCurveTo(prx, prTop - 44, thx + tw / 2, thy - 46, thx + tw / 2, thy); else ctx.bezierCurveTo(prx, prTop - 40, thx + 14, thy + 76, thx + 18, thy + 52);
      ctx.stroke();
      D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, prx - 2, 0, prx + 2, 0, [[0, "#7d8796"], [0.5, "#eef1f5"], [1, "#6c7682"]]); ctx.fillRect(prx - 1.8, prTop, 3.6, prBot - prTop); });
      D.box(ctx, prx - 5, prTop - 22, 10, 24, "#2f3742", 3);
      D.box(ctx, thx, thy, tw, 52, "#e9edf2", 8);
      D.lcd(ctx, thx + 6, thy + 6, tw - 12, 26, f1(r.T) + " °C", 15);
      D.T(ctx, "thermomètre", thx + tw / 2, thy + 42, {s:11, w:700, c:D.MUT});
      /* ---- loupe : particules ---- */
      var lr = narrow ? 30 : side ? 34 : 33, lx = sx + lr + 12, ly = narrow ? sy + 36 + lr : sy + lr + 12, N = 25;
      D.raw(ctx, function(){ ctx.save(); ctx.shadowColor = "rgba(15,27,45,.2)"; ctx.shadowBlur = 8; ctx.fillStyle = dk ? "#101a2b" : "#ffffff"; ctx.beginPath(); ctx.arc(lx, ly, lr, 0, 6.2832); ctx.fill(); ctx.restore(); });
      ctx.save(); ctx.beginPath(); ctx.arc(lx, ly, lr - 2, 0, 6.2832); ctx.clip();
      var vib = 0.03 + 0.05 * D.clamp((r.T + 30) / 160, 0, 1), pr = lr * 0.12, CW = "#2f7fd1", CE = "#8a6fd0", CNa = "#9a7be0", CCl = "#2fa84f";
      /* une sorte de particule pour un corps pur, deux pour un mélange (eau + éthanol ; eau + ions sodium et chlorure, qui restent dans le liquide) */
      function ptype(i){ var k2 = sb.value; if (k2 === "eth") return [CE, pr]; if (k2 === "mel") return i % 2 ? [CE, pr] : [CW, pr]; if (k2 === "sal"){ if (i === 0 || i === 7) return [CNa, pr * 0.8]; if (i === 2 || i === 5) return [CCl, pr * 1.05]; } return [CW, pr]; }
      for (i = 0; i < N; i++){ var u0 = (i + 0.5) / N, gxn = ((i % 5) - 2) * 0.34, gyn = (Math.floor(i / 5) - 2) * 0.34, X0, Y0;
        if (u0 < fr[0]){ X0 = gxn + Math.sin(st.T * 23 + i) * vib; Y0 = gyn + Math.cos(st.T * 19 + i * 1.7) * vib; }
        else if (u0 < fr[0] + fr[1]){ X0 = gxn * 0.95 + 0.13 * Math.sin(st.T * (0.9 + hsh(i, 5)) + i * 2.1) + 0.06 * Math.sin(st.T * 2.3 + i); Y0 = gyn * 0.75 + 0.2 + 0.11 * Math.cos(st.T * (0.8 + hsh(i, 6)) + i); }
        else { var trw = function(v){ v = ((v % 2) + 2) % 2; return v < 1 ? v : 2 - v; }; X0 = -0.75 + 1.5 * trw(st.T * (0.35 + hsh(i, 10) * 0.4) + hsh(i, 11) * 2); Y0 = -0.75 + 1.5 * trw(st.T * (0.3 + hsh(i, 12) * 0.4) + hsh(i, 13) * 2); }
        var pt2 = ptype(i); D.ball(ctx, lx + X0 * lr, ly + Y0 * lr, pt2[1], pt2[0]); }
      ctx.restore();
      ctx.strokeStyle = dk ? "#8a97aa" : "#5b6e86"; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(lx, ly, lr, 0, 6.2832); ctx.stroke();
      D.line(ctx, [[lx + lr * 0.7, ly + lr * 0.7], [lx + lr * 1.02, ly + lr * 1.02]], dk ? "#8a97aa" : "#5b6e86", 4);
      var stl = fr[0] > 0.01 && fr[1] > 0.01 ? "solide + liquide" : fr[1] > 0.01 && fr[2] > 0.01 ? "liquide + gaz" : fr[0] > 0.01 ? "solide" : fr[1] > 0.01 ? "liquide" : "gaz";
      var lgY;
      if (narrow){ D.tag(ctx, stl, sx + 8, sy + 18, {s:11.5, c:D.INK, a:"left"}); lgY = ly + lr + 14; } else { D.tag(ctx, stl, lx + 4, ly + lr + 16, {s:11.5, c:D.INK}); lgY = ly + lr + 36; }
      if (!M.pure){ var lg = sb.value === "sal" ? [[CW, "eau"], [CNa, "Na⁺"], [CCl, "Cl⁻"]] : [[CW, "eau"], [CE, "éthanol"]], lgx = sx + 10;
        if (narrow || !side) lg.forEach(function(q, j){ D.ball(ctx, lgx + 6.5, lgY + j * 15, 4.5, q[0]); D.T(ctx, q[1], lgx + 15, lgY + j * 15, {s:11, w:700, c:D.MUT, a:"left"}); });   /* téléphone : en colonne, à gauche du bécher */
        else lg.forEach(function(q){ D.ball(ctx, lgx + 4.5, lgY, 4.5, q[0]); lgx += 12 + D.T(ctx, q[1], lgx + 12, lgY, {s:11, w:700, c:D.MUT, a:"left"}) + 7; }); }
      /* ---- graphe T(t) qui se trace ; pour un mélange, l'axe des T se resserre sur l'ébullition ---- */
      D.card(ctx, gx, gy, gw, gh);
      var gk = GH[sb.value], GM = gk ? model(gk) : null, tEndG = GM ? GM.Qt / P : 0, bseg = M.segs.filter(function(s){ return s.ph === "ébullition"; })[0];
      var zlo = Math.floor((bseg.T0 - 8) / 5) * 5, zhi = Math.ceil((bseg.T1 + 6) / 5) * 5, z = M.pure ? 0 : D.ease(st.zoom);
      st.ztgt = !M.pure && q >= bseg.q0 - 1e-6 ? 1 : 0;
      var L = gx + 40, R = gx + gw - 12, Tt = gy + 34, B = gy + gh - 28, tMax = Math.max(tEnd, tEndG) * 1.04, y0 = D.lerp(-30, zlo, z), y1 = D.lerp(150, zhi, z);
      function X(v){ return L + v / tMax * (R - L); } function Y(v){ return B - (v - y0) / (y1 - y0) * (B - Tt); }
      G.graph = {x:L - 6, y:Tt - 6, w:R - L + 12, h:B - Tt + 12}; G.ax = {x0:L, x1:R, tMax:tMax, tEnd:tEnd};
      D.T(ctx, "T (°C)", L - 30, gy + 14, {s:11, w:800, c:D.INK, a:"left"});
      var stx = nice(tMax, 4), sty = [5, 10, 20, 30].filter(function(q2){ return q2 >= (y1 - y0) / 7; })[0] || 30, v;
      for (v = Math.ceil(y0 / sty - 1e-9) * sty; v <= y1 + 1e-6; v += sty){ D.line(ctx, [[L, Y(v)], [R, Y(v)]], v === 0 ? "rgba(19,35,58,.28)" : "rgba(19,35,58,.08)", 1); D.T(ctx, S.fmt(v, 0), L - 6, Y(v), {s:11, w:600, c:D.MUT, a:"right"}); }
      for (v = stx; v < tMax; v += stx){ D.line(ctx, [[X(v), Tt], [X(v), B]], "rgba(19,35,58,.06)", 1); D.T(ctx, S.fmt(v, 0), X(v), B + 11, {s:11, w:600, c:D.MUT}); }
      D.line(ctx, [[L, B], [R, B]], "rgba(19,35,58,.45)", 1.4); D.line(ctx, [[L, Tt - 4], [L, B]], "rgba(19,35,58,.45)", 1.4);
      D.T(ctx, "t (s)", R, B - 9, {s:11, w:800, c:D.INK, a:"right"});
      ctx.save(); ctx.beginPath(); ctx.rect(L + 1, Tt - 8, R - L + 4, B - Tt + 7); ctx.clip();
      /* courbe du corps pur en gris (pour un mélange) */
      var gpl = null;
      if (GM){ var gp = [[X(0), Y(GM.segs[0].T0)]]; GM.segs.forEach(function(s){ gp.push([X(s.q1 / P), Y(s.T1)]); }); D.line(ctx, gp, "rgba(120,132,150,.45)", 2.4); gpl = GM.segs.filter(function(s){ return s.ph === "ébullition"; })[0]; }
      var full = [[0, M.segs[0].T0]]; M.segs.forEach(function(s){ full.push([s.q1 / P, s.T1]); });
      var hold = st.play && st.v >= M.vStop - 1e-6;
      if (!st.play || hold) D.line(ctx, full.map(function(a){ return [X(a[0]), Y(a[1])]; }), hold ? "rgba(26,95,168,.38)" : "rgba(26,95,168,.2)", 2.2, [5, 4]);
      var tr2 = [[X(0), Y(M.segs[0].T0)]]; M.segs.forEach(function(s){ if (s.q1 <= q) tr2.push([X(s.q1 / P), Y(s.T1)]); }); tr2.push([X(t), Y(r.T)]);
      D.line(ctx, tr2, D.BLUE, 3);
      M.segs.forEach(function(s){ if (s.q0 >= q || !(M.pure && s.T0 === s.T1)) return; D.line(ctx, [[X(s.q0 / P), Y(s.T0)], [Math.max(X(s.q0 / P) + 1, X(Math.min(q, s.q1) / P)), Y(s.T0)]], D.ORANGE, 5); });
      D.line(ctx, [[X(t), B], [X(t), Y(r.T)]], "rgba(200,55,45,.6)", 1.3, [4, 3]); D.line(ctx, [[L, Y(r.T)], [X(t), Y(r.T)]], "rgba(200,55,45,.6)", 1.3, [4, 3]);
      ctx.restore();
      D.glow(ctx, X(t), Y(r.T), 13, "#ff8a7a", 0.45); D.ball(ctx, X(t), Y(r.T), 5.5, "#d6402e");
      /* étiquettes, dessinées après le pointillé de lecture */
      if (gpl && Y(gpl.T0) > Tt && Y(gpl.T0) < B - 16) D.T(ctx, SN[gk], X((gpl.q0 + gpl.q1) / 2 / P), Y(gpl.T0) + 13, {s:11, w:800, c:D.MUT, halo:"#ffffff"});
      M.segs.forEach(function(s){ if (s.q0 >= q) return; var xa = X(s.q0 / P), xb = X(Math.min(q, s.q1) / P);
        if (M.pure && s.T0 === s.T1){ var lab = "palier " + S.fmt(s.T0, 0) + " °C", lw = D.tagW(ctx, lab, {s:11.5}), lxp = xb - xa > lw + 10 ? (xa + xb) / 2 : D.clamp(xa + 4 + lw / 2, L + lw / 2 + 2, R - lw / 2);
          D.tag(ctx, lab, lxp, Y(s.T0) + 17, {s:11.5, c:D.ORANGE}); }
        if (!M.pure && s.ph === "ébullition" && z < 0.5 && xb - xa > 20) D.tag(ctx, "pas de palier", D.clamp(xb - 40, L + 50, R - 50), Y(s.T1) - 24, {s:11.5, c:D.RED}); });
      if (!M.pure && z > 0.4){ var dT = "+ " + S.fmt(bseg.T1 - bseg.T0, 1) + " °C pendant l'ébullition", dts = W >= 440 ? 16 : 14.5; while (dts > 11.5 && D.tagW(ctx, dT, {s:dts}) > R - L - 12) dts -= 0.5; ctx.save(); ctx.globalAlpha = D.clamp((z - 0.4) / 0.4, 0, 1); D.tag(ctx, dT, (L + R) / 2, Tt + 4, {s:dts, c:D.RED}); ctx.restore(); }
      if (st.u === 0 && !st.drag && !demo.on) D.T(ctx, "↔ glisse sur la courbe", (L + R) / 2, Tt + 10, {s:11, w:700, c:D.MUT});
      /* ---- lectures ---- */
      ro.set(0, S.fmt(t, 0) + " s"); ro.set(1, f1(r.T) + " °C"); ro.set(2, STN[r.ph] + (M.pure && r.plateau && st.u > 0 ? " (palier)" : "")); ro.set(3, S.fmt(q / 1000, 1) + " kJ");
      nt.set(M.pure ? "Corps pur : cherche les paliers horizontaux. Pendant un palier, la plaque fournit toujours " + S.fmt(P, 0) + " J chaque seconde, mais la température ne bouge pas : l'énergie sert à changer d'état. Leur température est une constante physique." : "Mélange : la température monte sans palier net pendant l'ébullition (de " + S.fmt(bseg.T0, 1) + " °C à " + S.fmt(bseg.T1, 1) + " °C ici). La courbe grise est celle du corps pur (" + SN[gk] + ", liquide à 20 °C au départ) pour comparer." + (sb.value === "sal" ? " Seule l'eau s'évapore : le sel reste dans le bécher. Quand environ " + S.fmt(SATF * 100, 0) + " % de l'eau s'est évaporée, l'eau restante est saturée (36 g de sel pour 100 g d'eau) : le sel commence à cristalliser au fond, vers 108,7 °C. Le modèle s'arrête là." : " Le mélange s'appauvrit en éthanol, qui s'évapore plus facilement : sa température d'ébullition monte."), M.pure ? "ok" : "warn");
    }
    k.draw(render);
    var lp = k.loop(function(dt){ st.T += dt; var M = model(); st.zoom += (st.ztgt - st.zoom) * Math.min(1, dt * 2.5); if (Math.abs(st.ztgt - st.zoom) < 0.002) st.zoom = st.ztgt;
      if (st.play && !st.drag){
        if (st.wait > 0) st.wait -= dt;
        else if (st.v < M.vStop) st.v = Math.min(M.vStop, st.v + dt);
        else { st.hold += dt; if (demo.on && st.hold > 3.6){ sb.set(DEMO[(DEMO.indexOf(sb.value) + 1) % DEMO.length]); restart(); } }
        st.u = uOf(M, st.v); }
      tc.set(st.u * 100); render(); });
    lp.play();
  }
});

/* ---------- 3 · Chromatographie ---------- */
var RFD = {
  eau:{n:"Eau", rf:{jaune:0.80, rouge:0.55, bleu:0.25}},
  mix:{n:"Eau + éthanol (1 : 1)", rf:{jaune:0.90, rouge:0.70, bleu:0.45}},
  eth:{n:"Éthanol", rf:{jaune:0.95, rouge:0.85, bleu:0.65}}
};
var ENC = [
  {id:"vert", n:"Feutre vert", comp:["jaune","bleu"]},
  {id:"violet", n:"Feutre violet", comp:["rouge","bleu"]},
  {id:"noir", n:"Feutre noir", comp:["jaune","rouge","bleu"]},
  {id:"orange", n:"Feutre orange", comp:["jaune","rouge"]},
  {id:"inc", n:"Encre inconnue", comp:["jaune","rouge"]}
];
var CC = {jaune:"#e8c20a", rouge:"#d33a2c", bleu:"#2058d6"};
SFA.sim({
  id:"c3-c01-chromato", ch:"c01", tag:"Mesure",
  titre:"Chromatographie : fais monter le solvant et mesure Rf",
  resume:"Un solvant monte dans le papier et entraîne les colorants plus ou moins vite : mesure le rapport frontal.",
  but:"Fais monter le front du solvant. Mesure la distance parcourue par une tache et par le solvant, calcule Rf, puis identifie l'encre inconnue en la comparant aux autres.",
  aRetenir:"Rf = distance parcourue par la tache ÷ distance parcourue par le solvant (depuis la ligne de dépôt). Rf ne dépend pas de la hauteur atteinte par le front, mais du colorant, du solvant et du papier : c'est une carte d'identité.",
  piege:"Les distances se mesurent à partir de la ligne de dépôt, pas du bas du papier. Et deux taches de même couleur ne sont pas forcément le même colorant : compare les Rf avec le même solvant.",
  build:function(k,S){
    var c = k.canvas(340);
    var sv = k.select("Solvant", Object.keys(RFD).map(function(i){return [i,RFD[i].n];}), "eau");
    var fr = k.slider("Distance parcourue par le solvant", 0, 8, 0.5, 6, "cm");
    var en = k.select("Encre à mesurer", ENC.map(function(e){return [e.id,e.n];}), "noir");
    var col = k.select("Tache à mesurer", [["jaune","jaune"],["rouge","rouge"],["bleu","bleu"]], "rouge");
    var ro = k.readouts(["Distance du solvant","Distance de la tache","Rf"]);
    var rv = k.toggle("Révéler la composition de l'inconnue", false);
    var nt = k.note("","");
    k.draw(function(){
      c.clear(); var W=c.W, H=c.H, g=c.ctx, rf=RFD[sv.value].rf;
      var top=26, bot=H-40, cm=(bot-top)/10, y0=bot-1.5*cm, left=44, sw=(W-left-10)/ENC.length;
      rr(c,left-4,top,W-left-6,bot-top,"#fbf7ec","#d8cfb8",1.5,4);
      // règle
      for(var i=0;i<=10;i++){ var yy=bot-i*cm; D.line(c,left-10,yy,left-4,yy,P.grey,1); if(i%2===0) T(c,String(i),left-18,yy,{size:12,color:P.grey}); }
      T(c,"cm",14,top-10,{size:12,color:P.grey});
      D.line(c,left-4,y0,W-6,y0,P.grey,1.2,[4,3]); T(c,"dépôt",left+14,y0+10,{size:12,color:P.grey});
      var yf=y0-fr.value*cm; D.line(c,left-4,yf,W-6,yf,P.acc,2); T(c,"front",W-24,yf-9,{size:12,color:P.acc});
      var cur=ENC.filter(function(e){return e.id===en.value;})[0];
      ENC.forEach(function(e,j){
        var cx=left+sw*(j+0.5);
        if (e.id==="inc"&&false) return;
        g.save(); g.fillStyle="#2f3b4d"; g.beginPath(); g.arc(cx,y0,3,0,6.3); g.fill(); g.restore();
        e.comp.forEach(function(cl){
          var d=rf[cl]*fr.value, y=y0-d*cm;
          g.save(); g.fillStyle=CC[cl]; g.globalAlpha=0.85; g.beginPath(); g.ellipse(cx,y,Math.min(15,sw*0.28),5+fr.value*0.4,0,0,6.3); g.fill(); g.restore();
        });
        T(c,e.id==="inc"?"?":e.n.replace("Feutre ",""),cx,bot+14,{size:12,color:e.id==="inc"?P.red:P.ink});
      });
      // repère de la tache mesurée
      var dm=rf[col.value]*fr.value, ym=y0-dm*cm;
      if (cur.comp.indexOf(col.value)>=0){ var j=ENC.indexOf(cur), cx=left+sw*(j+0.5);
        g.save(); g.strokeStyle=P.ink; g.lineWidth=1.5; g.setLineDash([3,3]); g.beginPath(); g.moveTo(left-4,ym); g.lineTo(cx-12,ym); g.stroke(); g.restore(); }
      T(c,"Solvant : "+RFD[sv.value].n,left+4,H-8,{size:12,color:P.grey,align:"left"});
      var has=cur.comp.indexOf(col.value)>=0;
      ro.set(0,F(fr.value,1)+" cm");
      ro.set(1,has?F(dm,2)+" cm":"pas de tache");
      ro.set(2,has&&fr.value>0?F(dm/fr.value,2):"—");
      if (!has) nt.set("Cette encre ne contient pas de colorant "+col.value+" : choisis une autre tache.","warn");
      else if (fr.value===0) nt.set("Le solvant n'a pas encore bougé : fais-le monter.","warn");
      else nt.set("Rf = "+F(dm,2)+" ÷ "+F(fr.value,1)+" = <b>"+F(dm/fr.value,2)+"</b>. Change la distance du solvant : Rf ne bouge pas. Change de solvant : il change.","ok");
      if (rv.value){ nt.set(nt.el.innerHTML+"<br><b>Composition de l'inconnue :</b> "+ENC[4].comp.join(" + ")+" → elle est identique au feutre orange.","ok"); }
    });
  }
});

/* ---------- 4 · Distillation fractionnée ---------- */
/* <v8 c3-c01-distillation> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : ballon, colonne de Vigreux, réfrigérant et portoir de cinq tubes qui glisse sous la sortie. Équilibre eau-éthanol mesuré à 1 atm ; colonne = deux étages de plus que le ballon ; volumes supposés additifs */
var Q = D.Q, H = 620, VIO = "#7a35c9", EAU = "#4aaee6", V0 = 200;
var XM = [0, .019, .0721, .0966, .1238, .1661, .2337, .2608, .3273, .3965, .5079, .5198, .5732, .6763, .7472, .8943], YM = [0, .17, .3891, .4375, .4704, .5089, .5445, .5580, .5826, .6122, .6564, .6599, .6841, .7385, .7815, .8943], TM = [100, 95.5, 89, 86.7, 85.3, 84.1, 82.7, 82.3, 81.5, 80.7, 79.8, 79.7, 79.3, 78.74, 78.41, 78.15];
function itp(A, B, a){ if (a <= A[0]) return B[0]; for (var i = 1; i < A.length; i++) if (a <= A[i]) return B[i - 1] + (B[i] - B[i - 1]) * (a - A[i - 1]) / (A[i] - A[i - 1]); return B[B.length - 1]; }
function tete(v, n){ var m = (v / 58.4) / (v / 58.4 + (1 - v) / 18.07), i; for (i = 0; i < n; i++) m = itp(XM, YM, m); return [m * 58.4 / (m * 58.4 + (1 - m) * 18.07), itp(YM, TM, m)]; }
/* tableau tous les 0,1 mL de distillat : éthanol recueilli, température en tête, teneur de la vapeur en tête, teneur du ballon */
var MEM = {};
function table(p, n){ var k = p + "|" + n; if (MEM[k]) return MEM[k]; var E = V0 * p / 100, E0 = E, v = V0, L = [], i, h; for (i = 0; i <= 1000; i++){ h = tete(Math.max(0, E) / v, n); L.push([E0 - E, h[1], h[0], Math.max(0, E) / v]); var d = Math.min(h[0], E / 0.1) * 0.1; E -= d; v -= 0.1; } return (MEM[k] = L); }
SFA.sim({
  id:"c3-c01-distillation", ch:"c01", tag:"Original",
  titre:"Distillation fractionnée eau – éthanol",
  resume:"Le montage complet en maquette : ballon, colonne, réfrigérant et cinq tubes. L'éthanol passe en premier, l'eau ensuite ; la température en tête de colonne le dit.",
  but:"Chauffe le mélange et regarde la température en tête de colonne et la part d'éthanol de chaque tube. Recommence sans la colonne et compare le tube 1. Glisse la maquette pour la tourner, glisse le point sur la courbe pour avancer ou reculer.",
  aRetenir:"L'espèce qui a la température d'ébullition la plus basse (éthanol, 78 °C) passe en premier : la température en tête de colonne reste presque constante, puis elle monte vers 100 °C quand c'est l'eau qui passe. Dans la colonne, la vapeur d'eau se condense et retombe dans le ballon : la séparation est meilleure qu'avec une distillation simple.",
  piege:"Même avec une colonne, on n'obtient pas de l'éthanol pur : il reste toujours un peu d'eau dans la première fraction (limite vers 96 % en volume). Modèle simplifié : équilibre eau-éthanol réel, mais colonne idéale et volumes additionnés.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 28.2, T0 = 0, G = {}, mem = {}, drag = false, orb = Q.orbite(c), v = 0, w = 0, col = 1, run = false, son = 0, Y0 = 452;
    var ph0 = k.slider("Éthanol dans le mélange de départ", 10, 70, 5, 30, "%", function(){ main(); if (v < 100) run = true; }), sp = k.slider("Vitesse de la simulation", 1, 4, 1, 2, "×", function(){ main(); if (v < 100) run = true; });
    var cs = k.seg("Montage", [["avec", "Avec colonne"], ["sans", "Sans colonne"]], "avec", function(){ var z = cs.value; main(); v = 0; run = true; son = z === "sans" ? 1 : 0; });
    k.button("Chauffer / pause", function(){ if (demo.on){ main(); run = v < 100 && !run0; return; } if (v >= 100){ v = 0; run = true; } else run = !run; }, true);
    k.button("Recommencer", function(){ main(); v = 0; w = 0; run = false; });
    var demo = D.demo(k, function(){ orb.remet(); ph0.set(30); drive(0); }), ro = k.readouts(["Température en tête", "Dans le ballon", "Distillat recueilli", "Éthanol du tube 1"]), nt = D.note(k), run0 = true, tx = function(T){ return D.fx(T, T < 30 || T > 99.94 ? 0 : 1) + " °C"; };
    function main(){ if (!demo.on) return; demo.stop(); run0 = run; cs.set(son ? "sans" : "avec"); run = false; }
    /* ---- démo : tout l'état vient du temps ---- */
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.u(t, L[i - 1][0], L[i][0])); return r; }
    function drive(t){ son = t >= 18 ? 1 : 0; w = t < 18 ? D.u(t, 0.1, 1.7) : D.u(t, 19, 20.2); v = t < 18 ? va(t, [[1.7, 0], [10.6, 62], [14.4, 100]]) : va(t, [[20.2, 0], [22.1, 20], [26.4, 100]]); col = 1 - D.ease(D.u(t, 18, 19.2)); run = t < 14.4 || t > 19 && t < 26.4; if (cs.value !== (son ? "sans" : "avec")) cs.set(son ? "sans" : "avec"); }
    function part(L, i, q){ var a = i * 20, b = Math.min(q, a + 20); return b - a < 0.05 ? null : D.clamp((lit(L, b, 0) - lit(L, a, 0)) / (b - a), 0, 1); }
    function lit(L, q, j){ var z = D.clamp(q * 10, 0, 1000), i = Math.min(999, Math.floor(z)); return D.lerp(L[i][j], L[i + 1][j], z - i); }
    function pc(x){ return D.fx(x * 100, 0) + " %"; }
    var p1 = part(table(30, 3), 0, 100), p5 = part(table(30, 3), 4, 100), s1 = part(table(30, 1), 0, 100);
    var TI = [[0, "Séparer l'eau et l'éthanol ?"],
      [3.2, [["L'éthanol ", VIO], ["passe en premier"]], ["il bout à 78 °C, l'eau à 100 °C"]],
      [7.4, [["Tube 1 : "], [pc(p1) + " d'éthanol", VIO]]],
      [10.5, [["La température monte vers "], ["100 °C", "#c8372d"]], ["maintenant, c'est l'eau qui passe"]],
      [14.8, [["Tube 1 : "], [pc(p1), VIO], [", tube 5 : "], [pc(p5), "#1a6fb0"]]],
      [18, "Et sans la colonne ?"],
      [22.2, [["Sans colonne : "], [pc(s1) + " seulement", "#c8372d"]], ["d'éthanol dans le tube 1 : la colonne retient l'eau", "d'éthanol : la colonne retient l'eau"]]];
    c.pointer(function(type, q){ var p = V.pt(q), A = G.A, h = A && p.x > A.L - 16 && p.x < A.R + 16 && p.y > A.T - 14 && p.y < A.B + 40; if (orb.geste(type, p, h || p.y > Y0 - 4)) return; if (type === "move"){ c.cv.style.cursor = h ? "ew-resize" : p.y < Y0 ? "grab" : "default"; return; }
      if (type === "down" && h) drag = true; if (drag && (type === "down" || type === "drag")){ main(); run = false; w = 1; v = D.clamp(Math.round(A.ix(p.x)), 0, 100); } if (type === "up") drag = false; });
    /* ---- dessin : verre, montage ---- */
    function gl(W){ return W.n ? "rgba(190,215,245,.9)" : "rgba(52,92,136,.85)"; }
    /* tube de verre entre deux points : o = {f remplissage, in contenu} */
    function tube(x, W, p, q, r, o){ o = o || {}; var A = W.I(p[0], p[1], p[2]), B = W.I(q[0], q[1], q[2]), L = Math.hypot(B[0] - A[0], B[1] - A[1]), h = r * W.rx; x.save(); x.translate(A[0], A[1]); x.rotate(Math.atan2(B[1] - A[1], B[0] - A[0])); D.rr(x, 0, -h, L, 2 * h, Math.min(h, o.b == null ? 3 : o.b)); x.fillStyle = o.f || (W.n ? "rgba(160,200,240,.14)" : "rgba(255,255,255,.55)"); x.fill(); if (o.fn) o.fn(L, h); x.strokeStyle = o.c || gl(W); x.lineWidth = o.w || 1.5; D.rr(x, 0, -h, L, 2 * h, Math.min(h, o.b == null ? 3 : o.b)); x.stroke(); if (h > 3.5){ x.strokeStyle = W.n ? "rgba(255,255,255,.35)" : "rgba(255,255,255,.9)"; x.lineWidth = 1.6; x.beginPath(); x.moveTo(4, -h * 0.5); x.lineTo(L - 4, -h * 0.5); x.stroke(); } x.restore(); }
    function souple(x, W, P, col, e){ var i, L = P.map(function(p){ return W.I(p[0], p[1], p[2]); }); x.save(); x.lineCap = x.lineJoin = "round"; [[D.shade(col, -0.2), e], [D.shade(col, 0.3), e * 0.36]].forEach(function(s){ x.strokeStyle = s[0]; x.lineWidth = s[1]; x.beginPath(); x.moveTo(L[0][0], L[0][1]); for (i = 1; i < L.length - 1; i++) x.quadraticCurveTo(L[i][0], L[i][1], (L[i][0] + L[i + 1][0]) / 2, (L[i][1] + L[i + 1][1]) / 2); x.lineTo(L[L.length - 1][0], L[L.length - 1][1]); x.stroke(); }); x.restore(); }
    var A0 = -0.74, B0 = 0.12, ZH = 1.205, RB = 0.205, C0 = [-0.52, B0, 1.14], C1 = [0.20, B0, 0.775], SO = [0.35, B0, 0.60], PAS = 0.16, RT = 0.051, HT = 0.41, BP = -0.21, ht = function(i){ var z = Math.sin(i * 127.1 + 3.7) * 43758.5453; return z - Math.floor(z); };
    function potence(x, W, a, b, h, cl){ W.ombre(x, a, b, 0.15, 0.18); W.boite(x, a - 0.13, b - 0.08, 0, 0.26, 0.16, 0.035, W.n ? "#42566f" : "#77879b"); W.tige(x, [a, b, 0.03], [a, b, h], 0.030, W.n ? "#9fb2ca" : "#a9b6c5"); cl.forEach(function(z){ W.tige(x, [a, b, z], [a, B0 - 0.05, z], 0.028, W.n ? "#7f93ad" : "#8291a5"); W.boite(x, a - 0.03, b - 0.03, z - 0.03, 0.06, 0.06, 0.06, W.n ? "#c2453a" : "#d2503f"); }); }
    /* ballon, chauffe-ballon, support élévateur, colonne, tête et thermomètre */
    function colonne(x, W, lt, tt){ var n = W.n, lc = 0.50 * col, zn = ZH - 0.13 - lc, zc = zn - 0.30, zj = zc - 0.27, z, i, m = n ? "#5d6f88" : "#8d9bad", P = W.I(A0, B0, zc), R = RB * W.rx, hw = 0.05 * W.rx, yn = P[1] - (zn - zc) * W.vz;
      W.ombre(x, A0, B0, 0.30, 0.26); W.boite(x, A0 - 0.2, B0 - 0.2, 0, 0.4, 0.4, 0.03, m); for (i = 0; i < 2; i++){ var zu = Math.max(0.03, zj - 0.03); [[0.2, 0], [0, 1]].forEach(function(u){ var f = function(s, q){ return u[1] ? [A0 + 0.19, B0 + s * 0.16, q] : [A0 + s * 0.16, B0 + 0.19, q]; }; W.tige(x, f(-1, i ? zu : 0.03), f(1, i ? 0.03 : zu), 0.022, n ? "#8fa3bd" : "#b3bfcd"); }); } W.boite(x, A0 - 0.2, B0 - 0.2, Math.max(0.03, zj - 0.03), 0.4, 0.4, 0.03, m);
      W.cyl(x, A0, B0, zj, 0.245, 0.235, n ? "#3f5876" : "#dfe6ee", {haut:n ? "#1c2c42" : "#5b6b80"}); var O = W.I(A0, B0, zj + 0.235); if (lt.ch > 0){ x.save(); x.globalAlpha *= lt.ch * (0.8 + 0.2 * Math.sin(tt * 7)); x.strokeStyle = "#ff7a1f"; x.lineWidth = 3; x.beginPath(); x.ellipse(O[0], O[1], 0.225 * W.rx, 0.225 * W.ry, 0, 0, 6.2832); x.stroke(); x.restore(); }
      /* ballon : liquide, bulles, verre */
      function forme(){ var g = Math.acos(hw / R) ; x.beginPath(); x.moveTo(P[0] - hw, Math.min(yn, P[1] - Math.sqrt(R * R - hw * hw))); x.lineTo(P[0] - hw, P[1] - Math.sqrt(R * R - hw * hw)); x.arc(P[0], P[1], R, -Math.PI + g, -g, true); x.lineTo(P[0] + hw, Math.min(yn, P[1] - Math.sqrt(R * R - hw * hw))); x.closePath(); }
      x.save(); forme(); x.fillStyle = n ? "rgba(160,200,240,.16)" : "rgba(255,255,255,.62)"; x.fill(); x.clip(); var f = lt.vb / 245, u0 = 0, u1 = 1; for (i = 0; i < 24; i++){ var um = (u0 + u1) / 2; if (3 * um * um - 2 * um * um * um < f) u0 = um; else u1 = um; } var zl = zc - RB + 2 * RB * u0, ql = W.I(A0, B0, zl), rl = Math.sqrt(Math.max(0, RB * RB - (zl - zc) * (zl - zc))), cb = D.mix(EAU, VIO, lt.x * 0.95); if (n) cb = D.mix(cb, "#101a2b", 0.22);
      x.globalAlpha *= 0.86; x.fillStyle = D.lin(x, P[0] - R, 0, P[0] + R, 0, [[0, D.shade(cb, 0.12)], [0.35, D.shade(cb, 0.30)], [1, D.shade(cb, -0.16)]]); x.beginPath(); x.ellipse(ql[0], ql[1], rl * W.rx, rl * W.ry, 0, 0, Math.PI); x.lineTo(P[0] - R - 2, P[1] + R + 4); x.lineTo(P[0] + R + 2, P[1] + R + 4); x.fill(); x.fillRect(P[0] - R, ql[1] + rl * W.ry * 0.5, 2 * R, 2 * R); x.fillStyle = D.shade(cb, 0.42); x.beginPath(); x.ellipse(ql[0], ql[1], rl * W.rx, rl * W.ry, 0, 0, 6.2832); x.fill(); x.globalAlpha /= 0.86;
      if (lt.ch > 0.3) for (i = 0; i < 12; i++){ var ub = (tt * (0.8 + 0.5 * ht(i)) + ht(i + 40)) % 1, bx = P[0] + (ht(i + 9) - 0.5) * R * 1.3, by = D.lerp(P[1] + R * 0.85, ql[1], ub); D.disc(x, bx, by, (1.2 + 2 * ht(i + 3)) * (0.5 + 0.5 * ub) * lt.ch, "rgba(255,255,255,.75)"); } x.restore();
      x.save(); forme(); x.strokeStyle = gl(W); x.lineWidth = 1.7; x.stroke(); x.strokeStyle = n ? "rgba(255,255,255,.4)" : "rgba(255,255,255,.95)"; x.lineWidth = 3; x.lineCap = "round"; x.beginPath(); x.arc(P[0], P[1], R * 0.76, 3.5, 4.35); x.stroke(); x.restore();
      /* avant du chauffe-ballon, qui cache le bas du ballon */
      var q0 = W.I(A0, B0, zj), r0 = 0.245 * W.rx, r1 = 0.245 * W.ry; x.save(); x.fillStyle = D.lin(x, q0[0] - r0, 0, q0[0] + r0, 0, n ? [[0, "#34495f"], [0.32, "#5c7694"], [1, "#22344a"]] : [[0, "#cfd8e2"], [0.32, "#f6f9fc"], [0.62, "#dfe6ee"], [1, "#a3b0c0"]]); x.beginPath(); x.ellipse(O[0], O[1], r0, r1, 0, 0, Math.PI); x.lineTo(q0[0] - r0, q0[1]); x.ellipse(q0[0], q0[1], r0, r1, 0, Math.PI, 0, true); x.closePath(); x.fill(); x.strokeStyle = n ? "#8fa3bd" : "#8796a8"; x.lineWidth = 1.4; x.beginPath(); x.ellipse(O[0], O[1], r0, r1, 0, 0, Math.PI); x.stroke(); x.restore(); var vo = W.I(A0 + 0.173, B0 + 0.173, zj + 0.11); D.disc(x, vo[0], vo[1], W.S * 0.035, n ? "#1c2c42" : "#4a5a6e"); D.disc(x, vo[0] + W.S * 0.085, vo[1] - W.S * 0.03, W.S * 0.016, lt.ch > 0.3 ? "#ff5a2a" : "#8796a8");
      /* colonne de Vigreux : pointes de verre et étages */
      if (lc > 0.02) tube(x, W, [A0, B0, zn], [A0, B0, zn + lc], 0.078, {b:5, fn:function(L, h){ x.strokeStyle = gl(W); x.lineWidth = 1.5; x.lineCap = "round"; for (i = 0; i < 6; i++) [-1, 1].forEach(function(s){ var xx = L * (i + (s > 0 ? 0.35 : 0.8)) / 6.1; x.beginPath(); x.moveTo(xx + 3, s * h); x.lineTo(xx - 2, s * h * 0.30); x.lineTo(xx - 1, s * h); x.stroke(); }); }});
      /* molécules : violettes = éthanol, bleues = eau */
      var zs = Math.max(zl, zc - 0.05), nr = Math.round(5 + 13 * col), rp = Math.max(2.3, W.S * 0.024); if (lt.ch > 0.3){ for (i = 0; i < nr; i++){ var ur = (tt * 0.22 * (0.8 + 0.4 * ht(i + 70)) + ht(i + 20)) % 1, zm = D.lerp(zn - 0.05, zn + lc, 0.25 + 0.7 * ht(i + 31) * ht(i + 31)), up = ur < 0.6, zz = up ? D.lerp(zs, zm, ur / 0.6) : D.lerp(zm, zs, (ur - 0.6) / 0.4), am = Math.min(1, 6 * ur, 6 * (1 - ur)) * lt.ch, et = ht(i + 55) < lt.x * 0.45, qq = W.I(A0, B0, zz), dx = up ? (ht(i + 5) - 0.5) * 0.07 * W.rx + Math.sin(tt * 3 + i) * 1.4 : (i % 2 ? 1 : -1) * 0.052 * W.rx; x.save(); x.globalAlpha *= am; D.disc(x, qq[0] + dx, qq[1], rp, et ? VIO : "#1f8fd6"); x.restore(); } }
      /* tête de colonne, thermomètre */
      tube(x, W, [A0, B0, ZH - 0.14], [A0, B0, ZH + 0.09], 0.06, {b:4}); tube(x, W, [A0 + 0.05, B0, ZH], [C0[0] + 0.02, B0, C0[2]], 0.036, {b:3}); var th = D.clamp((lt.T - 15) / 92, 0, 1); tube(x, W, [A0, B0, ZH - 0.03], [A0, B0, ZH + 0.28], 0.021, {b:3, f:n ? "#dfe8f4" : "#ffffff"}); W.boite(x, A0 - 0.04, B0 - 0.04, ZH + 0.075, 0.08, 0.08, 0.045, n ? "#a04438" : "#c9584a"); W.tige(x, [A0, B0, ZH - 0.02], [A0, B0, ZH + 0.11 + 0.14 * th], 0.018, "#e0352b"); var bq = W.I(A0, B0, ZH - 0.03); D.disc(x, bq[0], bq[1], W.S * 0.026, "#e0352b"); return zs; }
    /* molécules qui arrivent en tête, puis se liquéfient dans le réfrigérant */
    function passe(x, W, lt, tt, zs){ if (lt.ch < 0.6 || !lt.fl) return; var i, rp = Math.max(2.3, W.S * 0.024); for (i = 0; i < 12; i++){ var u = (tt * 0.20 + i / 12 + ht(i + 90) * 0.05) % 1, p, liq = u > 0.62, et = ht(i + 11) < lt.y; if (u < 0.42) p = [A0 + (ht(i) - 0.5) * 0.05, B0, D.lerp(zs, ZH, u / 0.42)]; else if (u < 0.56) p = [D.lerp(A0, C0[0], (u - 0.42) / 0.14), B0, D.lerp(ZH, C0[2], (u - 0.42) / 0.14)]; else p = [D.lerp(C0[0], C1[0], (u - 0.56) / 0.44), B0, D.lerp(C0[2], C1[2], (u - 0.56) / 0.44)]; var q = W.I(p[0], p[1], p[2]); x.save(); x.globalAlpha *= Math.min(1, 8 * u); if (liq){ x.fillStyle = et ? VIO : "#1f8fd6"; x.beginPath(); x.ellipse(q[0], q[1] + 1, rp * 1.5, rp * 0.9, 0.7, 0, 6.2832); x.fill(); } else D.disc(x, q[0], q[1], rp, et ? VIO : "#1f8fd6"); x.restore(); } }
    function refrigerant(x, W, lt, tt){ tube(x, W, C0, C1, 0.095, {b:7, f:W.n ? "rgba(60,130,190,.42)" : "rgba(122,196,236,.62)", w:1.7, fn:function(L, h){ x.strokeStyle = W.n ? "rgba(190,225,255,.5)" : "rgba(255,255,255,.85)"; x.lineWidth = 2; x.lineCap = "round"; for (var i = 0; i < 7; i++){ var z = L - ((tt * 26 + i * L / 7) % L); [-0.68, 0.68].forEach(function(s){ x.globalAlpha = Math.min(1, z / 14, (L - z) / 14); x.beginPath(); x.moveTo(z, s * h); x.lineTo(Math.max(2, z - 9), s * h); x.stroke(); }); } x.globalAlpha = 1; x.fillStyle = W.n ? "#14233a" : "#f4f9fd"; x.fillRect(0, -h * 0.34, L, h * 0.68); x.strokeStyle = gl(W); x.lineWidth = 1.3; x.beginPath(); x.moveTo(0, -h * 0.34); x.lineTo(L, -h * 0.34); x.moveTo(0, h * 0.34); x.lineTo(L, h * 0.34); x.stroke(); }}); }
    function sortie(x, W){ tube(x, W, C1, [SO[0] - 0.01, B0, SO[2] + 0.085], 0.034, {b:3}); tube(x, W, [SO[0], B0, SO[2] + 0.10], [SO[0], B0, SO[2] - 0.03], 0.026, {b:3}); }
    /* portoir : cinq tubes en ligne, qui glisse sur ses deux rails ; numéro au pied de chaque tube */
    function portoir(x, W, ar, L, n){ var bo = n ? "#7d5a35" : "#d9a066", a = ar - 0.08, l = 4 * PAS + 0.16, j, q, f, cl, p, d = Math.min(0.17, 0.085 / Math.max(0.2, Math.cos(Math.PI / 4 + orb.a))) * W.ry;
      W.poly(x, [[a + 0.03, B0 - 0.05, 0.002], [a + l + 0.07, B0 - 0.05, 0.002], [a + l + 0.07, B0 + 0.13, 0.002], [a + 0.03, B0 + 0.13, 0.002]], n ? "#000814" : "#3b2a17", 0.18); W.boite(x, a, B0 - 0.085, 0.012, l, 0.17, 0.045, bo);
      [[0.02, -0.07], [l - 0.02, -0.07]].forEach(function(z){ W.tige(x, [a + z[0], B0 + z[1], 0.05], [a + z[0], B0 + z[1], 0.30], 0.022, n ? "#9fb2ca" : "#a9b6c5"); }); W.boite(x, a, B0 - 0.085, 0.27, l, 0.03, 0.03, bo);
      for (j = 0; j < 5; j++){ q = part(L, j, v); f = D.clamp((v - j * 20) / 20, 0, 1); cl = D.mix(EAU, VIO, q || 0); if (n) cl = D.mix(cl, "#101a2b", 0.15); W.verre(x, ar + j * PAS, B0, 0.06, RT, HT, 0.33 * f, cl); }
      W.boite(x, a, B0 + 0.055, 0.27, l, 0.03, 0.03, bo); [[0.02, 0.07], [l - 0.02, 0.07]].forEach(function(z){ W.tige(x, [a + z[0], B0 + z[1], 0.05], [a + z[0], B0 + z[1], 0.27], 0.022, n ? "#9fb2ca" : "#a9b6c5"); });
      for (j = 0; j < 5; j++){ q = Math.cos(Math.PI / 4 + orb.a) < 0.45; p = W.I(ar + j * PAS, B0 + (q ? 0.19 : 0), 0); D.T(x, String(j + 1), p[0], p[1] + (q ? 0 : d + 10), {s:14.5, w:800, c:n ? "#eaf1fb" : "#10305c", halo:n ? "rgba(16,26,43,.8)" : "rgba(255,255,255,.85)", hw:3}); } }
    /* cadrage : la maquette remplit la place entre le titre et la carte ; une fois tournée, elle y reste */
    var SA = [-1.04, 1.15], SB = [-0.48, 0.40], HA = ZH + 0.29, BORD = [[SA[0], SB[0], 0], [SA[1], SB[0], -0.16], [SA[0], SB[1], -0.16], [SA[1], SB[1], -0.16], [A0, B0, HA], [A0, BP, ZH + 0.05]];
    function cadre(W, dk){ var h0 = 82, h1 = Y0 - 12, ht0 = HA - 0.5 * (A0 + B0), hb = 0.5 * (SA[1] + SB[1] + 0.1) + 0.11, s = Math.min((W - 10) / (0.866 * (SA[1] - SA[0] + SB[1] - SB[0] + 0.2)), (h1 - h0) / (ht0 + hb)); return Q.cadre(s, W / 2 - (SA[0] + SA[1] - SB[0] - SB[1]) / 2 * 0.866 * s, h1 - hb * s - (h1 - h0 - (ht0 + hb) * s) * 0.4, dk, orb, BORD, W, h0, h1); }
    function render(){ var ctx = c.ctx, W = V.begin(), on = demo.on, t = demo.t, mob = W < 420, h = D.titre(t, TI), dk = D.dk(ctx), n = son ? 1 : 3, L = table(+ph0.value, n), Th = D.lerp(20, lit(L, v, 1), D.ease(w)), ti = Math.min(4, Math.floor(v / 20 + 1e-9)), e1 = part(L, 0, v), xb = lit(L, v, 3), fin = v >= 99.99, act = part(L, ti, v);
      Q.fond(ctx, c.W, c.H); if (on) Q.head(ctx, W, h[1], h[2], h[0] ? D.u(t, h[0], h[0] + 0.3) : 1); else if (e1 == null) Q.head(ctx, W, run ? "Ça chauffe" : "Mélange à " + D.nz(+ph0.value, 0) + " % d'éthanol", run ? ["la vapeur arrive en tête de colonne".replace("en tête de colonne", son ? "dans la tête" : "en tête de colonne")] : ["appuie sur « Chauffer » pour remplir les tubes", "appuie sur « Chauffer »"]);
      else Q.head(ctx, W, fin ? [["Tube 1 : "], [pc(e1), VIO], [", tube 5 : "], [pc(part(L, 4, 100)), part(L, 4, 100) > 0.5 ? VIO : "#1a6fb0"]] : [["Tube 1 : "], [pc(e1) + " d'éthanol", VIO]], [(son ? "sans colonne" : "avec colonne") + " ; " + tx(Th) + " en tête, tube " + (ti + 1) + (fin ? " plein" : " en cours"), (son ? "sans colonne" : "avec colonne") + " ; " + tx(Th) + " en tête"]);
      var Y = cadre(W, dk), SS = Y.S, I3 = Y.I, lt = {vb:V0 - v, x:xb, y:lit(L, v, 2), T:Th, ch:run ? D.ease(w * 1.4) : 0, fl:run && w > 0.95 && (!on || t > 1.2)}; G.Y = Y;
      if (on && t < 1.7) lt.ch = 0.5 + 0.5 * D.ease(D.u(t, 0, 0.8)); lt.chs = lt.ch;
      Q.scene(ctx, function(){
        Q.calque(mem, ctx, W, H, "d", function(x){ Y.socle(x, SA[0], SA[1], SB[0], SB[1], {sol:"carrelage", pas:0.22, ep:0.11}); [-0.055, 0.035].forEach(function(z){ Y.boite(x, SO[0] - 4 * PAS - 0.10, B0 + z, 0, 8 * PAS + 0.20, 0.02, 0.012, dk ? "#7f93ad" : "#9aa9bb"); });
          /* arrivée d'eau et tuyaux souples du réfrigérant */
          Y.ombre(x, -0.38, -0.36, 0.16, 0.18); Y.boite(x, -0.56, -0.46, 0, 0.36, 0.13, 0.20, dk ? "#3f5876" : "#c6d2df"); [[-0.29, "#3f8fd0"], [-0.47, "#d0644f"]].forEach(function(z){ Y.tige(x, [z[0], -0.33, 0.11], [z[0], -0.29, 0.11], 0.04, z[1]); });
          souple(x, Y, [[-0.29, -0.29, 0.11], [-0.20, -0.16, 0.04], [0.14, -0.20, 0.10], [0.16, -0.12, 0.56], [0.11, B0 - 0.05, 0.785]], "#3f8fd0", SS * 0.042); souple(x, Y, [[-0.47, -0.29, 0.11], [-0.46, -0.14, 0.10], [-0.30, -0.28, 0.66], [-0.34, -0.12, 1.04], [-0.43, B0 - 0.05, 1.07]], "#d0644f", SS * 0.042);
          potence(x, Y, A0, BP, 1.24, [ZH - 0.10]); potence(x, Y, -0.10, BP, 1.03, [0.92]); });
        /* le portoir avance d'un tube à la fois : le tube actif vient sous la sortie */
        var rot = ti === 0 ? 0 : ti - 1 + D.ease(D.clamp((v - ti * 20) / 2.4, 0, 1)), zs = 0;
        Y.trie(ctx, [[A0, B0, function(){ zs = colonne(ctx, Y, lt, T0); }], [-0.17, B0, function(){ refrigerant(ctx, Y, lt, T0); passe(ctx, Y, lt, T0, zs); }]]);
        portoir(ctx, Y, SO[0] - rot * PAS, L, dk);
        /* goutte et sortie du réfrigérant, au-dessus du tube actif */
        if (lt.fl && v < 100 && Math.abs(rot - Math.round(rot)) < 0.02){ var fq = D.clamp((v - ti * 20) / 20, 0, 1), cg = ht(Math.floor(T0 * 2.2)) < lt.y ? VIO : "#1f8fd6", ug = (T0 * 2.2) % 1, pg = I3(SO[0], B0, SO[2] - 0.03), qg = I3(SO[0], B0, 0.06 + 0.33 * fq); ctx.fillStyle = cg; ctx.beginPath(); ctx.ellipse(pg[0], D.lerp(pg[1] + 3, qg[1], ug * ug), SS * 0.018, SS * 0.030, 0, 0, 6.2832); ctx.fill(); } sortie(ctx, Y); });
      /* étiquettes */
      var pt = I3(A0, B0, ZH + 0.22), pr = I3(-0.10, B0, 0.97); Q.tag(ctx, Math.max(pt[0] + (mob ? 74 : 84), 110), Math.max(98, pt[1] + 2), [[tx(Th), "#c8372d", mob ? 16 : 18]], pt[0] + 3, pt[1] + 2, W); Q.tag(ctx, W - 78, Math.max(150, pr[1] - (mob ? 42 : 30)), [["réfrigérant", "#1a5fa8", 14], ["eau froide", "#5f6b7a", 14]], pr[0] + 7, pr[1] - 4, W);
      D.raw(ctx, function(){ var x = mob ? W - 92 : W - 104, y = 92; [[VIO, "éthanol"], ["#1f8fd6", "eau"]].forEach(function(z, i){ D.disc(ctx, x, y + i * 20, 5, z[0]); D.T(ctx, z[1], x + 11, y + i * 20 + 0.5, {s:14, w:800, c:dk ? "#dbe7f7" : "#10305c", a:"left"}); }); });
      if (!SFA.studio) orb.conseil(ctx, 94, Y0 - 20, T0);
      /* carte : température en tête, et part d'éthanol de chaque tube, sous la même échelle de volume */
      Q.carte(ctx, 14, Y0, W - 28, H - Y0 - 12); var A = G.A = D.plot(ctx, {L:83, R:W - 30, T:Y0 + 33, B:Y0 + 84, x0:0, x1:100, y0:74, y1:104, xt:[20, 40, 60, 80, 100].map(function(z){ return [z, null]; }), yt:[[78, null], [100, null]]}); [78, 100].forEach(function(z){ D.T(ctx, "" + z, A.L - 9, A.Y(z), {s:14, w:700, c:D.MUT, a:"right"}); }); D.T(ctx, mob || son ? "température en tête (°C)" : "température en tête de colonne (°C)", 28, Y0 + 17, {s:14, w:800, c:D.RED, a:"left"}); if (on && son && t > 18.4){ var wl = D.T(ctx, "avec colonne", W - 30, Y0 + 17, {s:14, w:700, c:D.MUT, a:"right"}); D.line(ctx, [[W - 36 - wl - 20, Y0 + 17], [W - 36 - wl, Y0 + 17]], D.MUT, 2, [5, 4]); } else D.T(ctx, mob ? "→ distillat" : "→ distillat recueilli", W - 30, Y0 + 17, {s:14, w:700, c:D.MUT, a:"right"});
      function trace(Z, a, b, co, e, da){ var K = [], q; for (q = a; q <= b; q += 1) K.push([A.X(q), A.Y(lit(Z, q, 1))]); K.push([A.X(b), A.Y(lit(Z, b, 1))]); if (K.length > 1) D.line(ctx, K, co, e, da); }
      if (on && son){ ctx.save(); ctx.globalAlpha = 0.5 * D.u(t, 18, 18.6); trace(table(30, 3), 0, 100, D.MUT, 2, [5, 4]); ctx.restore(); }
      if (v > 0.3) trace(L, 0, v, "#c8372d", 3); var px = A.X(v), py = A.Y(Math.max(74.5, Th));
      var ye = Y0 + 91, hc = 16, g = (A.R - A.L) / 5; for (var i = 0; i < 5; i++){ var q = part(L, i, v), f = D.clamp((v - i * 20) / 20, 0, 1), x = A.L + i * g + 1.5, ww = g - 3; D.raw(ctx, function(){ D.rr(ctx, x, ye, ww, hc, 5); ctx.fillStyle = dk ? "#223450" : "#e6edf5"; ctx.fill(); if (q != null){ ctx.save(); D.rr(ctx, x, ye, ww, hc, 5); ctx.clip(); ctx.fillStyle = dk ? "#1f7fbd" : "#8ecdf0"; ctx.fillRect(x, ye, ww * f, hc); ctx.fillStyle = dk ? "#8b4fd8" : VIO; ctx.fillRect(x, ye, ww * f * q, hc); ctx.restore(); } }); D.T(ctx, f > 0.97 ? pc(q) : q != null ? "…" : "?", x + ww / 2, ye + hc + 12, {s:15, w:800, c:f > 0.97 ? VIO : D.MUT}); D.T(ctx, String(i + 1), x + ww / 2, ye + hc + 30, {s:14, w:800, c:i === ti && v > 0 ? D.INK : D.MUT}); } D.T(ctx, "éthanol", 76, ye + hc + 12, {s:14, w:700, c:VIO, a:"right"}); D.T(ctx, "tube", 76, ye + hc + 30, {s:14, w:700, c:D.MUT, a:"right"});
      if (!on && v > 5) D.appel(ctx, px, py, 9, "#c8372d", T0); if (!on || Th > 74.5){ D.line(ctx, [[px, A.B], [px, py]], D.RED, 1.5, [4, 4]); D.dot(ctx, px, py, "#c8372d", 7); } V.end();
      ro.set(0, tx(Th)); ro.set(1, D.fx(V0 - v, 0) + " mL (" + D.fx(xb * 100, 0) + " % éth.)"); ro.set(2, D.fx(v, 0) + " mL"); ro.set(3, e1 == null ? "—" : pc(e1));
      nt(e1 == null ? "Mélange de départ : 200 mL à " + D.nz(+ph0.value, 0) + " % d'éthanol, soit " + D.nz(2 * ph0.value, 0) + " mL d'éthanol et " + D.nz(200 - 2 * ph0.value, 0) + " mL d'eau." : fin ? "Terminé " + (son ? "sans colonne" : "avec la colonne") + " : tube 1 à " + pc(e1) + " d'éthanol, tube 5 à " + pc(part(L, 4, 100)) + ". Température finale en tête : " + tx(Th) + "." : "Le tube " + (ti + 1) + " se remplit" + (act != null ? " : " + pc(act) + " d'éthanol pour l'instant" : "") + ". " + (Th < 82 ? "C'est surtout de l'éthanol qui passe." : Th > 97 ? "C'est surtout de l'eau qui passe." : "L'éthanol et l'eau passent ensemble."), fin ? "ok" : ""); }
    k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else { var cc = son ? 0 : 1; col += D.clamp(cc - col, -dt * 1.2, dt * 1.2); if (run && !drag){ if (w < 1) w = Math.min(1, w + dt / 1.5); else if (Math.abs(col - cc) < 0.01){ v = Math.min(100, v + 4 * dt * sp.value); if (v >= 100) run = false; } } } render(); }).play(); drive(0);
  }
});
})();
/* </v8 c3-c01-distillation> */
})();
