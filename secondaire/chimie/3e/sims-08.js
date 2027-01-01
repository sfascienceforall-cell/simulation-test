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
/* Chapitre 8 · Formules et nomenclature des corps minéraux */
(function(){
var D = SFA.draw, P = D.palette, T = D.text, F = SFA.fmt;
function rr(c,x,y,w,h,fill,stroke,lw,r){ var g=c.ctx; g.save(); g.beginPath(); if(g.roundRect) g.roundRect(x,y,w,h,r||6); else g.rect(x,y,w,h); if(fill){g.fillStyle=fill;g.fill();} if(stroke){g.strokeStyle=stroke;g.lineWidth=lw||1.5;g.stroke();} g.restore(); }
function circ(c,x,y,r,fill,stroke,lw){ var g=c.ctx; g.beginPath(); g.arc(x,y,r,0,6.2832); if(fill){g.fillStyle=fill;g.fill();} if(stroke){g.strokeStyle=stroke;g.lineWidth=lw||1;g.stroke();} }
var SUBD="₀₁₂₃₄₅₆₇₈₉", SUP={"+":"⁺","-":"⁻","2":"²","3":"³"};
function sub(n){ return String(n).split("").map(function(d){ return SUBD[+d]; }).join(""); }
function gcd(a,b){ return b?gcd(b,a%b):a; }
function chg(q){ var a=Math.abs(q); return (a>1?["","","²","³"][a]:"")+(q>0?"⁺":"⁻"); }

/* ions : clé → [formule, nom, charge, polyatomique, nom d'élément pour "de ..."] */
var CAT = {
  H:["H","hydrogène",1,false,"d'hydrogène"], Li:["Li","lithium",1,false,"de lithium"], Na:["Na","sodium",1,false,"de sodium"], K:["K","potassium",1,false,"de potassium"], Ag:["Ag","argent",1,false,"d'argent"], NH4:["NH₄","ammonium",1,true,"d'ammonium"],
  Mg:["Mg","magnésium",2,false,"de magnésium"], Ca:["Ca","calcium",2,false,"de calcium"], Zn:["Zn","zinc",2,false,"de zinc"], Cu:["Cu","cuivre(II)",2,false,"de cuivre(II)"], Fe2:["Fe","fer(II)",2,false,"de fer(II)"],
  Al:["Al","aluminium",3,false,"d'aluminium"], Fe3:["Fe","fer(III)",3,false,"de fer(III)"]
};
var AN = {
  F:["F","fluorure",-1,false], Cl:["Cl","chlorure",-1,false], Br:["Br","bromure",-1,false], OH:["OH","hydroxyde",-1,true], NO3:["NO₃","nitrate",-1,true], HCO3:["HCO₃","hydrogénocarbonate",-1,true],
  O:["O","oxyde",-2,false], S:["S","sulfure",-2,false], SO4:["SO₄","sulfate",-2,true], CO3:["CO₃","carbonate",-2,true], PO4:["PO₄","phosphate",-3,true]
};
var ACIDE = {Cl:["HCl","chlorure d'hydrogène (acide chlorhydrique en solution)"], Br:["HBr","bromure d'hydrogène (acide bromhydrique)"], F:["HF","fluorure d'hydrogène (acide fluorhydrique)"], S:["H₂S","sulfure d'hydrogène"],
  NO3:["HNO₃","acide nitrique"], SO4:["H₂SO₄","acide sulfurique"], CO3:["H₂CO₃","acide carbonique"], HCO3:["H₂CO₃","acide carbonique (H⁺ + HCO₃⁻)"], PO4:["H₃PO₄","acide phosphorique"], OH:["H₂O","eau"], O:["H₂O","eau (oxyde d'hydrogène)"]};
function build(ck,ak){
  var c=CAT[ck], a=AN[ak], q1=Math.abs(c[2]), q2=Math.abs(a[2]), g=gcd(q1,q2), n=q2/g, m=q1/g;
  var res={n:n,m:m,qc:q1,qa:q2};
  if(ck==="H"){ var A=ACIDE[ak]; res.f=A[0]; res.nom=A[1]; res.fam=(ak==="OH"||ak==="O")?"eau":(ak==="Cl"||ak==="Br"||ak==="F"||ak==="S"?"acide (binaire)":"acide"); return res; }
  var cs=c[0], as=a[0];
  var fc = n>1 ? (c[3]?"("+cs+")":cs)+sub(n) : cs, fa = m>1 ? (a[3]?"("+as+")":as)+sub(m) : as;
  res.f=fc+fa;
  res.nom=a[1]+" "+c[4];
  if(ck==="NH4"&&ak==="OH"){ res.f="NH₄OH"; res.nom="hydroxyde d'ammonium (ammoniaque en solution)"; }
  res.fam = ak==="O"?"oxyde":(ak==="OH"?"base (hydroxyde)":"sel");
  return res;
}
function opt(map){ return Object.keys(map).map(function(k){ var v=map[k]; return [k, v[0]+chg(v[2])+" · "+v[1]]; }); }

/* ---------- 1 · Boîte à ions ---------- */
/* <v8 c3-c08-ions> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : chaque charge + est un tenon, chaque charge − une encoche ; la formule s'écrit quand tout est emboîté */
var M = D.M, H = 600, MAXN = [0, 4, 3, 2];
SFA.sim({
  id:"c3-c08-ions", ch:"c08", tag:"Classique",
  titre:"Boîte à ions : associe un cation et un anion",
  resume:"Les charges + s'emboîtent dans les charges − : compte les ions jusqu'à ce que tout soit neutre, et la formule s'écrit.",
  but:"Choisis un cation et un anion. Les ions arrivent un par un, jusqu'à ce que chaque charge + soit face à une charge −. Ajoute un ion avec ⊕, retire-le en le touchant, et lis la formule et le nom.",
  aRetenir:"La formule d'un composé ionique est neutre : (nombre de cations × charge +) + (nombre d'anions × charge −) = 0. On écrit le cation d'abord. L'indice d'un ion est la valeur de la charge de l'autre (« croisement » des charges), puis on simplifie si possible. Un ion polyatomique (OH, SO₄, NO₃…) s'écrit entre parenthèses quand il y en a plus d'un. Le nom commence par l'anion : « chlorure de sodium ». La formule donne seulement les proportions : dans le solide, un très grand nombre d'ions sont empilés, il n'y a pas de molécule.",
  piege:"Les charges ne sont pas des indices dans la formule finale (Al³⁺ et O²⁻ donnent Al₂O₃, pas Al₃O₂). N'oublie pas les parenthèses : Ca(OH)₂ et non CaOH₂. Pour le fer et le cuivre, la charge est indiquée en chiffres romains dans le nom : fer(II) ou fer(III). L'ion hydroxyde se note HO⁻, mais on écrit OH dans les formules.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 25.5, T0 = 0, G = {}, wake = 5;
    function opts(m, an){ return Object.keys(m).map(function(q){ return [q, (an && q === "OH" ? "HO" : m[q][0]) + chg(m[q][2]) + " · " + m[q][1]]; }); }
    var ca = k.select("Cation (charge +)", opts(CAT), "Ca", choix), an = k.select("Anion (charge −)", opts(AN, 1), "OH", choix);
    k.button("Trouver la formule", function(){ resoudre(); }, true);
    var demo = D.demo(k, function(){ drive(0); }), ro = k.readouts(["Formule", "Nom", "Famille", "Bilan des charges"]), nt = D.note(k);
    [ca, an].forEach(function(s){ s.el.addEventListener("change", choix); });
    /* état : ions présents, avec l'instant de leur arrivée ; T = temps de la scène */
    var E = {ca:"Ca", an:"OH", C:[0], A:[]}, T = 0;
    function qc(){ return CAT[E.ca][2]; } function qa(){ return -AN[E.an][2]; }
    /* suite des arrivées : on ajoute toujours l'ion du signe qui manque */
    function suite(a, b, t0, pas){ var s = 0, C = [], A = [], t = t0, p = CAT[a][2], n = -AN[b][2]; do { if (s <= 0){ C.push(t); s += p; } else { A.push(t); s -= n; } t += pas; } while (s !== 0); return {ca:a, an:b, C:C, A:A}; }
    function resoudre(){ demo.stop(); E = suite(ca.value, an.value, 0.05, 0.8); T = 0; wake = 9; render(); }
    function choix(){ if (ca.value !== E.ca || an.value !== E.an || demo.on) resoudre(); }
    /* ---- démo : deux couples, tout l'état vient du temps ---- */
    var CAS = [[0, {ca:"Ca", an:"OH", C:[-2], A:[1.5, 5.1]}], [9.4, {ca:"Al", an:"O", C:[8.9, 14.3], A:[11, 13.3, 15.3]}]];
    function drive(t){ var q = CAS[0]; CAS.forEach(function(z){ if (t >= z[0]) q = z; }); E = q[1]; T = t; if (ca.value !== E.ca) ca.set(E.ca); if (an.value !== E.an) an.set(E.an); }
    var TI = [[0, [["Combien de "], ["HO^{−}", "OR"], [" pour un "], ["Ca^{2+}", "BL"], [" ?"]]],
      [3.2, [["Un seul "], ["HO^{−}", "OR"], [" : il reste "], ["+1", "RO"]]],
      [5.8, [["Il en faut deux : "], ["Ca", "BL"], ["(OH)_{2}", "OR"]], ["OH pris deux fois : parenthèses"]],
      [9.4, [["Et "], ["Al^{3+}", "BL"], [" avec "], ["O^{2−}", "OR"], [" ?"]]],
      [12, "Un de chaque ne suffit pas"],
      [16.1, [["Neutre : "], ["Al_{2}", "BL"], ["O_{3}", "OR"]], ["6 charges + et 6 charges −"]],
      [19.5, "On croise les charges", ["la charge de l'un est l'indice de l'autre"]]];
    /* ---- gestes : ⊕ ajoute un ion, toucher une pièce la retire ---- */
    c.pointer(function(type, q){ var p = V.pt(q), h = null; (G.h || []).forEach(function(z){ if (D.inBox(z[2], p)) h = z; }); if (type === "move"){ c.cv.style.cursor = h ? "pointer" : "default"; return; }
      if (type === "down" && !h && demo.on){ demo.stop(); E = {ca:E.ca, an:E.an, C:E.C.filter(function(t){ return t <= T; }), A:E.A.filter(function(t){ return t <= T; })}; wake = 4; render(); return; }
      if (type === "down" && h){ var C = E.C.filter(function(t){ return t <= T; }), A = E.A.filter(function(t){ return t <= T; }); demo.stop(); E = {ca:E.ca, an:E.an, C:C, A:A}; var L = h[1] === "c" ? C : A; if (h[0] === "+") L.push(T); else if (L.length > 1) L.splice(h[3], 1); wake = 4; render(); } });
    /* ---- écriture des formules ---- */
    function mk(s){ return s.replace(/[₀-₉]+/g, function(z){ return "_{" + z.split("").map(function(d){ return SUBD.indexOf(d); }).join("") + "}"; }); }
    function ion(q, cat){ var z = cat ? CAT[q] : AN[q], a = Math.abs(z[2]); return (q === "OH" && !cat ? "HO" : mk(z[0])) + "^{" + (a > 1 ? a : "") + (cat ? "+" : "−") + "}"; }
    function part(z, n){ return (n > 1 && z[3] ? "(" + mk(z[0]) + ")" : mk(z[0])) + (n > 1 ? "_{" + n + "}" : ""); }
    /* formule : morceaux colorés ; l'eau et l'acide carbonique s'écrivent d'un bloc */
    function formule(r){ if (E.ca === "H" && (E.an === "OH" || E.an === "HCO3") || r.f === "NH₄OH") return [[mk(r.f), "EN"]]; return [[part(CAT[E.ca], r.n), "BL"], [part(AN[E.an], r.m), "OR"]]; }
    function plat(n, m, s){ return n + " × (+" + qc() + ") + " + m + " × (−" + qa() + ") = " + (s > 0 ? "+" : s < 0 ? "−" : "") + Math.abs(s); }
    function signe(ctx, x, y, r, plus, col){ M.line(ctx, [[x - r, y], [x + r, y]], col, 2.4); if (plus) M.line(ctx, [[x, y - r], [x, y + r]], col, 2.4); }
    /* pièce : cation = rectangle à tenons (dessous) ; anion = rectangle à encoches (dessus) */
    function piece(ctx, x, y, w, h, q, r, cat, col){ var u = w / q, i, g = 1.2; function ch(z){ z.beginPath(); if (cat){ z.moveTo(x + g, y); z.lineTo(x + w - g, y); z.lineTo(x + w - g, y + h); for (i = q - 1; i >= 0; i--){ var m = x + (i + 0.5) * u; z.lineTo(m + r, y + h); z.arc(m, y + h, r, 0, Math.PI); } z.lineTo(x + g, y + h); } else { z.moveTo(x + g, y); for (i = 0; i < q; i++){ var n = x + (i + 0.5) * u; z.lineTo(n - r, y); z.arc(n, y, r, Math.PI, 0, true); } z.lineTo(x + w - g, y); z.lineTo(x + w - g, y + h); z.lineTo(x + g, y + h); } z.closePath(); }
      D.raw(ctx, function(){ ch(ctx); ctx.fillStyle = M.col(ctx, M.pale(ctx, col, 0.87)); ctx.fill(); ctx.strokeStyle = M.col(ctx, col); ctx.lineWidth = 2; ctx.lineJoin = "round"; ctx.stroke(); }); }
    function vu(t){ return D.ease(D.u(T, t, t + 0.65)); }
    /* ---- dessin ---- */
    var us = 0;
    function render(){ var ctx = c.ctx, W = V.begin(), on = demo.on, mob = W < 420, h = D.titre(demo.t, TI), q1 = qc(), q2 = qa(), pc = E.C.map(vu), pa = E.A.map(vu), cnt = function(L){ return L.filter(function(z){ return z > 0.8; }).length; }, n = cnt(pc), m = cnt(pa), s = n * q1 - m * q2, r = build(E.ca, E.an), ok = s === 0 && n > 0, K = ok ? n / r.n : 1, f = formule(r), nom = r.nom.split(" (")[0];
      M.page(ctx, W, H); G.h = [];
      if (on) M.head(ctx, W, h[1], h[2], h[0] ? D.u(demo.t, h[0], h[0] + 0.3) : 1);
      else if (ok) M.head(ctx, W, [["Neutre : "]].concat(f), K > 1 ? ["proportions simplifiées : on garde les plus petits nombres", "on garde les plus petits nombres"] : [nom + (r.n > 1 && CAT[E.ca][3] || r.m > 1 && AN[E.an][3] ? " ; ion répété : parenthèses" : ""), nom]);
      else M.head(ctx, W, [["Charge totale : "], [(s > 0 ? "+" : "−") + Math.abs(s), "RO"]], s > 0 ? ["une charge + est seule : ajoute un anion avec ⊕".replace("une charge + est seule", s > 1 ? s + " charges + sont seules" : "une charge + est seule"), "il manque des charges −"] : [(s < -1 ? -s + " charges − sont seules" : "une charge − est seule") + " : ajoute un cation avec ⊕", "il manque des charges +"]);
      /* équation de formation : les nombres suivent les ions présents */
      var co = function(z){ return z > 1 ? z + " " : ""; }, L = [[co(n) + ion(E.ca, 1), "BL"], [" + ", "EN"], [m ? co(m) + ion(E.an, 0) : "…", "OR"], [" → ", "EN"]].concat(ok ? (K > 1 ? [[K + " ", "EN"]] : []).concat(f) : [["?", "RO"]]), fs = mob ? 35 : 41, lw = function(){ return L.reduce(function(a, p){ return a + M.w(ctx, p[0], fs); }, 0); }, tw = lw(), ye = 132, X = [], x;
      while (tw > W - 40 && fs > 15){ fs -= 0.5; tw = lw(); } x = (W - tw) / 2; L.forEach(function(p){ X.push(x); x += M.T(ctx, p[0], x, ye, {s:fs, c:p[1]}); });
      /* croisement des charges */
      var cr = on ? D.u(demo.t, 19.8, 20.9) : 0;
      if (cr > 0 && ok && r.n > 1 && r.m > 1){ var bout = function(i){ return X[i] + M.w(ctx, L[i][0], fs); }, sA = X[0] + M.w(ctx, "2 Al", fs) + fs * 0.20, sO = X[2] + M.w(ctx, "3 O", fs) + fs * 0.20, iA = bout(4) - fs * 0.18, iO = bout(5) - fs * 0.16;
        [[sA, iO, "BL", 50], [sO, iA, "OR", 30]].forEach(function(z){ var P = [], i, N = 40, hh = z[3]; for (i = 0; i <= N * cr; i++){ var v = i / N, a = 1 - v, y0 = ye - fs * 0.68, y1 = ye - fs * 0.13; P.push([a * a * a * z[0] + 3 * a * a * v * (z[0] + 6) + 3 * a * v * v * z[1] + v * v * v * z[1], a * a * a * y0 + 3 * a * a * v * (y0 - hh * 0.62) + 3 * a * v * v * (y0 - hh * 0.62) + v * v * v * y1]); } if (P.length > 3){ M.line(ctx, P.slice(0, -1), z[2], 2); var e = P[P.length - 1], d = P[P.length - 3]; M.fl(ctx, d[0], d[1], e[0], e[1], z[2], 2, 10); } }); }
      if (ok) M.T(ctx, nom, W / 2, 174, {s:mob ? 19 : 22, st:"i", a:"center", mx:W - 40}); else M.T(ctx, "pas encore neutre", W / 2, 174, {s:mob ? 17 : 19, st:"i", a:"center", c:"GR"});
      /* pièces : cations en haut, anions dessous, chaque charge + face à une charge − */
      var U = Math.max(r.n * q1, E.C.length * q1, E.A.length * q2), cible = Math.min((W - 100) / U, 132); us = on || !us ? cible : us + (cible - us) * 0.2; if (Math.abs(us - cible) < 0.3) us = cible; else wake = Math.max(wake, 0.5);
      var u = us, xg = (W - U * u) / 2, yc = 240, hc = 84, ya = yc + hc, ha = 112, R = Math.min(u * 0.30, 22), lab = function(w){ return Math.min(32, w * 0.34); }, pul = 0.5 + 0.5 * Math.sin(T0 * 5), lc = 0, la = 0;
      /* place de l'ion attendu, en pointillé */
      if (s !== 0 && n){ var d0 = Math.min(n * q1, m * q2), d1 = Math.max(n * q1, m * q2), y0 = s > 0 ? ya + R + 6 : yc, y1 = s > 0 ? ya + ha : ya - 6, z0 = xg + d0 * u + 4, z1 = xg + d1 * u - 4; ctx.save(); ctx.globalAlpha *= on && D.ease(Math.max.apply(0, pa.concat(pc).filter(function(z){ return z < 1; }).concat(0))) > 0.05 ? 0.25 : 0.75; M.line(ctx, [[z0, y0], [z1, y0], [z1, y1], [z0, y1], [z0, y0]], M.pale(ctx, s > 0 ? "OR" : "BL", 0.35), 1.6, [6, 5]); if (on) M.T(ctx, "?", (z0 + z1) / 2, (y0 + y1) / 2, {s:30, c:s > 0 ? "OR" : "BL", a:"center"}); ctx.restore(); }
      pa.forEach(function(p, i){ if (p <= 0) return; var w = q2 * u, x0 = xg + i * w, y = ya + 54 * (1 - p), j; ctx.save(); ctx.globalAlpha *= p; piece(ctx, x0, y, w, ha, q2, R, 0, "OR"); M.T(ctx, ion(E.an, 0), x0 + w / 2, y + ha - 34, {s:Math.max(19, lab(w)), c:"OR", a:"center", mx:w - 10});
        for (j = 0; j < q2; j++){ var seul = i * q2 + j >= n * q1 && p > 0.8, xx = x0 + (j + 0.5) * u; if (seul){ ctx.save(); ctx.globalAlpha *= 0.35 + 0.65 * pul; M.cercle(ctx, xx, y + R + 13, 11, "RO", 2); ctx.restore(); } signe(ctx, xx, y + R + 13, 5.5, 0, seul ? "RO" : "OR"); } ctx.restore(); if (p > 0.8) la = (i + 1) * q2; if (!on && E.A.length > 1) G.h.push(["-", "a", [x0, y, x0 + w, y + ha], i]); });
      pc.forEach(function(p, i){ if (p <= 0) return; var w = q1 * u, x0 = xg + i * w, y = yc - 40 * (1 - p), j; ctx.save(); ctx.globalAlpha *= p; piece(ctx, x0, y, w, hc, q1, R, 1, "BL"); M.T(ctx, ion(E.ca, 1), x0 + w / 2, y + 36, {s:Math.max(19, lab(w)), c:"BL", a:"center", mx:w - 10});
        for (j = 0; j < q1; j++){ var seul = i * q1 + j >= m * q2 && p > 0.8, xx = x0 + (j + 0.5) * u; if (seul){ ctx.save(); ctx.globalAlpha *= 0.35 + 0.65 * pul; M.cercle(ctx, xx, y + hc + R * 0.28, Math.min(11, R * 0.66), "RO", 2); ctx.restore(); } signe(ctx, xx, y + hc + R * 0.28, Math.min(5.5, R * 0.36), 1, seul ? "RO" : "BL"); } ctx.restore(); if (p > 0.8) lc = (i + 1) * q1; if (!on && E.C.length > 1) G.h.push(["-", "c", [x0, y, x0 + w, y + hc], i]); });
      /* cotes : on compte les charges */
      function cote(nb, y, sg, col){ if (!nb) return; var t = nb + (nb > 1 ? " charges " : " charge ") + sg, x0 = xg, x1 = xg + nb * u; M.line(ctx, [[x0, y - 7], [x0, y + 7]], col, 1.2); M.line(ctx, [[x1, y - 7], [x1, y + 7]], col, 1.2); if (M.w(ctx, t, 17) + 44 < nb * u) M.cote(ctx, x0, y, x1, y, t, col, 17); else { M.fl(ctx, (x0 + x1) / 2, y, x0, y, col, 1.2, 7); M.fl(ctx, (x0 + x1) / 2, y, x1, y, col, 1.2, 7); M.T(ctx, t, x1 + 10, y, {s:17, c:col}); } }
      cote(lc, yc - 22, "+", "BL"); cote(la, ya + ha + 22, "−", "OR");
      /* ⊕ : ajouter un ion */
      if (!on) [["c", E.C.length, q1, yc + hc * 0.5, "BL"], ["a", E.A.length, q2, ya + ha * 0.56, "OR"]].forEach(function(z){ if (z[1] >= MAXN[z[2]]) return; var manq = s && (s > 0) === (z[0] === "a"), xx = xg + z[1] * z[2] * u + (manq ? Math.abs(s) * u / 2 : 27); M.poi(ctx, xx, z[3], z[4], 12, manq ? T0 : null); signe(ctx, xx, z[3], 5, 1, z[4]); G.h.push(["+", z[0], [xx - (manq ? Math.max(24, Math.abs(s) * u / 2) : 24), z[3] - (manq ? 46 : 26), xx + (manq ? Math.max(24, Math.abs(s) * u / 2) : 24), z[3] + (manq ? 46 : 26)]]); });
      /* bilan des charges */
      M.eq(ctx, [[n + " × (+" + q1 + ")", "BL"], [" + ", "EN"], [m + " × (−" + q2 + ")", "OR"], [" = ", "EN"], [ok || !s ? "0" : (s > 0 ? "+" : "−") + Math.abs(s), ok ? "VE" : "RO"]], W / 2, 510, {s:mob ? 27 : 31, mx:W - 40});
      M.leg(ctx, W, H - 32, [["cations : charges +", "BL"], ["anions : charges −", "OR"], ["neutre : total 0", "VE"]], mob ? 15 : 16.5); V.end();
      /* cases et note */
      ro.set(0, ok ? r.f : "?"); ro.set(1, ok ? r.nom : "?"); ro.set(2, ok ? r.fam : "?"); ro.set(3, plat(n, m, s)); var g = gcd(q1, q2), cl = CAT[E.ca][0] + chg(q1), al = (E.an === "OH" ? "HO" : AN[E.an][0]) + chg(-q2), par = (r.n > 1 && CAT[E.ca][3]) || (r.m > 1 && AN[E.an][3]);
      nt(!ok ? "Somme des charges : " + (s > 0 ? "+" : s < 0 ? "−" : "") + Math.abs(s) + ". Il manque des " + (s > 0 ? "anions (−)." : "cations (+).") : E.ca === "H" ? "L'ion H⁺ associé à un anion donne " + (r.fam === "eau" ? "de l'eau." : "un <b>acide</b>.") + " " + plat(n, m, s) + "." : "Croisement des charges : " + cl + " porte " + q1 + ", " + al + " porte " + q2 + " ; donc " + (g > 1 ? "indices " + q2 + " et " + q1 + ", simplifiés par " + g + " : " : "") + r.n + " cation" + (r.n > 1 ? "s" : "") + " pour " + r.m + " anion" + (r.m > 1 ? "s" : "") + "." + (par ? " L'ion polyatomique répété se met entre parenthèses." : ""), ok ? "ok" : ""); }
    k.draw(function(){ wake = Math.max(wake, 1); render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); render(); } else { T += dt; wake -= dt; var nn = E.C.length * qc() - E.A.length * qa(); if (wake > 0 || nn) render(); } }).play(); drive(0);
  }
});
})();
/* </v8 c3-c08-ions> */

/* ---------- 2 · Du nom à la formule (quiz) ---------- */
function rnd(n){ return Math.floor(Math.random()*n); }
function shuffle(a){ for(var i=a.length-1;i>0;i--){ var j=rnd(i+1), t=a[i]; a[i]=a[j]; a[j]=t; } return a; }
var LV = {
  1:{cat:["Li","Na","K","Mg","Ca","Al","Zn","Ag"], an:["F","Cl","Br","O","S"]},
  2:{cat:["Li","Na","K","Mg","Ca","Al","Zn","Ag","NH4"], an:["Cl","O","S","OH","NO3","SO4","CO3","PO4"]},
  3:{cat:["Na","K","Mg","Ca","Al","Zn","Cu","Fe2","Fe3","NH4"], an:["Cl","O","S","OH","NO3","SO4","CO3","PO4","HCO3"]}
};
SFA.sim({
  id:"c3-c08-quiz", ch:"c08", tag:"Exploration",
  titre:"Du nom à la formule : entraînement progressif",
  resume:"Un flacon de la réserve et son étiquette : le nom se découpe en deux ions, les ions se posent en 3D sur le verre de montre jusqu'à ce que les charges s'annulent, puis la formule s'écrit sur l'étiquette. Trois niveaux, dans les deux sens.",
  but:"Choisis un niveau et un composé (ou laisse les flacons défiler). Suis les trois étapes affichées en haut : 1) le nom donne les deux ions et leurs charges, 2) on ajoute des ions jusqu'à ce que la somme des charges soit nulle, 3) la formule s'écrit sur l'étiquette. En sens « formule → nom », on part de la formule et on retrouve le nom. Fais tourner les ions à la souris.",
  aRetenir:"Méthode en 3 étapes : 1) écrire les ions avec leurs charges ; 2) trouver le plus petit nombre d'ions de chaque sorte qui rend la somme des charges nulle ; 3) écrire la formule (cation d'abord, parenthèses si un ion polyatomique est répété). Dans l'autre sens : lire l'anion (-ure, -ate, hydroxyde, oxyde), puis le cation.",
  piege:"Erreurs fréquentes : indices inversés, parenthèses oubliées (Ca(OH)₂ et non CaOH₂), charges non équilibrées (formule 1 pour 1 par réflexe). Chlorure ≠ chlorate : -ure = anion sans oxygène (Cl⁻), -ate = anion avec oxygène (NO₃⁻, SO₄²⁻). L'ion hydroxyde s'écrit HO⁻, mais OH dans les formules (NaOH).",
  build:function(k, S){
    var c = k.canvas(480); V3.safe(c.ctx);
    adaptH(c, function(w){ return w < 460 ? 600 : 490; });
    var st = {t:0, ph:0, auto:true, v:{a:0, b:.78, k:.05, bmin:.2, bmax:1, user:0}, hold:0, i:0, sc:20};
    function user(){ if (st.auto){ st.auto = false; autoT.set(false); } }
    /* composés qui n'existent pas (ou pas à l'état solide) : retirés des listes */
    var NONE = {"NH4+O":1, "NH4+OH":1, "Ag+OH":1, "Fe3+CO3":1, "Al+CO3":1, "Fe3+HCO3":1, "Al+HCO3":1};
    function list(){ var L = LV[lv.value], out = []; L.cat.forEach(function(ck){ L.an.forEach(function(ak){ if (!NONE[ck + "+" + ak]) out.push([ck, ak]); }); }); return out; }
    /* ordre de défilement : mélangé une fois pour toutes (graine fixe), pour varier cations et anions */
    var FIRST = {1:["Al", "O"], 2:["Ca", "OH"], 3:["Fe3", "SO4"]};
    function order(){ var l = list(), r = rnd3(7 + +lv.value * 3); for (var i = l.length - 1; i > 0; i--){ var j = Math.floor(r() * (i + 1)), t = l[i]; l[i] = l[j]; l[j] = t; }
      var f = FIRST[lv.value], at = 0; l.forEach(function(q, i){ if (q[0] === f[0] && q[1] === f[1]) at = i; }); return l.slice(at).concat(l.slice(0, at)); }
    var lv = k.seg("Type d'ions", [[1, "simples"], [2, "polyatomiques"], [3, "plusieurs charges (Fe, Cu)"]], 1, function(){ user(); fill(); replay(); });
    var sens = k.seg("Sens", [["f", "nom → formule"], ["n", "formule → nom"]], "f", function(){ user(); replay(); });
    var cmp = k.select("Composé", [["0", "…"]], "0", function(){ user(); st.i = +cmp.value; replay(); });
    k.button("Rejouer les étapes", function(){ user(); replay(); }, true);
    k.button("Composé suivant", function(){ user(); st.i = (st.i + 1) % st.ord.length; cmp.set(String(st.i)); replay(); });
    var autoT = k.toggle("Faire défiler les flacons", true, function(v){ st.auto = v; st.hold = 0; });
    var ro = k.readouts(["Ions", "Neutralité", "Formule", "Nom"]);
    var nt = k.note("", "");
    function fill(){ st.ord = order(); var el = cmp.el; el.innerHTML = ""; st.ord.forEach(function(p, i){ var o = document.createElement("option"); o.value = i; o.textContent = build(p[0], p[1]).nom; el.appendChild(o); }); st.i = 0; cmp.set("0"); }
    function replay(){ st.ph = 0; st.hold = 0; }
    fill();
    function sgn(q){ return q > 0 ? "+" + q : q < 0 ? "−" + (-q) : "0"; }
    function ionTxt(ak){ return ak === "OH" ? "HO⁻" : AN[ak][0] + chg(AN[ak][2]); }
    function catTxt(ck){ return CAT[ck][0] + chg(CAT[ck][2]); }
    function geo(ck, ak){ return [V3.ion({s:ck === "Fe2" || ck === "Fe3" ? "Fe" : ck}), V3.ion({s:ak})]; }
    /* chronologie : 0-1 lecture ; 1-2,2 étape 1 ; 2,2-… étape 2 (un ion toutes les 0,55 s) ; puis étape 3 */
    function times(r){ var extra = (r.n - 1) + (r.m - 1); var t2 = 1.9, t3 = t2 + .4 + extra * .55 + .5; return {t1:.15, t2:t2, t3:t3, end:t3 + 1.4, extra:extra}; }
    c.pointer(function(type, p){ if (type === "move"){ c.cv.style.cursor = "grab"; return; } V3.orbit(st.v, type, p); });
    var lp = k.loop(function(dt){
      st.t += dt; st.ph += dt;
      if (st.v.user > 0) st.v.user -= dt; else if (st.v.lx == null) st.v.a = .3 * Math.sin(st.t * .4);
      var p = st.ord[st.i], r = build(p[0], p[1]), T0 = times(r);
      if (st.ph > T0.end && st.auto){ st.hold += dt; if (st.hold > 3){ st.hold = 0; st.i = (st.i + 1) % st.ord.length; cmp.set(String(st.i)); st.ph = 0; } }
      k.redraw();
    });
    /* flacon et verre de montre forment un groupe centré dans le cadre, quelle que soit la largeur */
    function lay(){ var W = c.W, H = c.H, mob = W < 460, yB = mob ? H - 96 : H - 44;
      var bw = mob ? W * .4 : Math.min(210, W * .38), tw = mob ? W * .54 : Math.min(320, W * .54), gap = mob ? W * .02 : Math.max(16, W * .035), x0 = (W - bw - gap - tw) / 2, bh = 290;
      return {W:W, H:H, mob:mob, yB:yB, steps:{x:10, y:8, w:W - 20, h:mob ? 96 : 84}, bot:{x:x0, w:bw, h:bh}, capY:yB - bh - 22, tray:{cx:x0 + bw + gap + tw / 2, w:tw}}; }
    /* nombre d'ions visibles au temps ph */
    /* instants d'apparition de chaque ion : un de chaque à l'étape 1, puis on complète le côté le moins chargé */
    function births(r, T0){
      var b = [[0], [.25]], nc = 1, na = 1, e = 0;
      while (nc < r.n || na < r.m){ var tt = T0.t2 + .4 + e * .55; e++; if ((nc * r.qc <= na * r.qa && nc < r.n) || na >= r.m){ nc++; b[0].push(tt); } else { na++; b[1].push(tt); } }
      return b;
    }
    function shown(r, T0){ var b = births(r, T0); return [b[0].filter(function(t){ return st.ph >= t; }).length, b[1].filter(function(t){ return st.ph >= t; }).length]; }
    function bottle(ctx, L, r, p, T0){
      var b = L.bot, x = b.x, w = b.w, h = b.h, yb = L.yB, top = yb - h, cx = x + w / 2;
      V3.shadow(ctx, cx, yb + 2, w * .55, 7, .35);
      /* verre brun */
      var g = ctx.createLinearGradient(x, 0, x + w, 0); g.addColorStop(0, "#3b2210"); g.addColorStop(.28, "#8a5526"); g.addColorStop(.5, "#6b3d18"); g.addColorStop(1, "#2c180a");
      var sh = h * .2, neck = w * .36;
      ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(cx - neck / 2, top + 22); ctx.lineTo(cx - neck / 2, top + sh); ctx.quadraticCurveTo(x, top + sh + 6, x, top + sh + 40); ctx.lineTo(x, yb - 12); ctx.quadraticCurveTo(x, yb, x + 12, yb); ctx.lineTo(x + w - 12, yb); ctx.quadraticCurveTo(x + w, yb, x + w, yb - 12); ctx.lineTo(x + w, top + sh + 40); ctx.quadraticCurveTo(x + w, top + sh + 6, cx + neck / 2, top + sh); ctx.lineTo(cx + neck / 2, top + 22); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,.22)"; C4rr(ctx, x + w * .1, top + sh + 30, w * .07, h * .6, 6); ctx.fill();
      /* bouchon rodé */
      var gs = ctx.createLinearGradient(cx - neck / 2, 0, cx + neck / 2, 0); gs.addColorStop(0, "#b9c3cf"); gs.addColorStop(.45, "#f4f7fa"); gs.addColorStop(1, "#8f9aa8");
      ctx.fillStyle = gs; C4rr(ctx, cx - neck / 2 - 2, top + 8, neck + 4, 18, 4); ctx.fill(); ctx.beginPath(); ctx.ellipse(cx, top + 8, neck * .42, 9, 0, Math.PI, 0); ctx.fill();
      /* étiquette */
      var lx = x + 10, lw = w - 20, ly = top + sh + 46, lh = h - sh - 64;
      ctx.save(); ctx.shadowColor = "rgba(0,0,0,.25)"; ctx.shadowBlur = 4; ctx.fillStyle = "#fbf8f0"; C4rr(ctx, lx, ly, lw, lh, 6); ctx.fill(); ctx.restore();
      ctx.strokeStyle = "#c0321d"; ctx.lineWidth = 2; C4rr(ctx, lx + 4, ly + 4, lw - 8, lh - 8, 4); ctx.stroke();
      return {lx:lx, lw:lw, ly:ly, lh:lh, cx:cx};
    }
    /* texte sur plusieurs lignes, centré ; renvoie la hauteur */
    function wrapC(txt, x, y, maxW, size, col, wt){ var ctx = c.ctx; ctx.save(); ctx.font = (wt || 800) + " " + size + "px Mulish, system-ui, sans-serif"; var words = txt.split(" "), lines = [], cur = ""; words.forEach(function(wd){ var t = cur ? cur + " " + wd : wd; if (cur && ctx.measureText(t).width > maxW){ lines.push(cur); cur = wd; } else cur = t; }); if (cur) lines.push(cur); ctx.restore(); lines.forEach(function(l, i){ T(c, l, x, y + i * size * 1.25, {size:size, color:col, weight:wt || 800}); }); return lines.length * size * 1.25; }
    k.draw(function(){
      var L = lay(), ctx = c.ctx, W = L.W, H = L.H, p = st.ord[st.i], ck = p[0], ak = p[1], r = build(ck, ak), T0 = times(r), C = CAT[ck], A = AN[ak], dir = sens.value;
      var ns = shown(r, T0), step = st.ph < T0.t1 ? 0 : st.ph < T0.t2 ? 1 : st.ph < T0.t3 ? 2 : 3, G = geo(ck, ak);
      c.clear();
      /* réserve du labo : mur, étagère au fond, paillasse */
      var gw = ctx.createLinearGradient(0, 0, 0, L.yB); gw.addColorStop(0, "#f1f4f8"); gw.addColorStop(1, "#dbe3ec"); ctx.fillStyle = gw; ctx.fillRect(0, 0, W, L.yB);
      var shY = L.steps.y + L.steps.h + 64; var gsh = ctx.createLinearGradient(0, shY, 0, shY + 10); gsh.addColorStop(0, "#c9a57a"); gsh.addColorStop(1, "#8f6a43"); ctx.fillStyle = gsh; ctx.fillRect(0, shY, W, 10);
      var rr0 = rnd3(9); for (var fI = 0; fI < 9; fI++){ var fx = 20 + fI * (W - 40) / 8 + (rr0() - .5) * 10, fh = 34 + rr0() * 16, fw = 18 + rr0() * 8; ctx.fillStyle = fI % 3 ? "rgba(110,70,35,.32)" : "rgba(80,110,140,.28)"; C4rr(ctx, fx - fw / 2, shY - fh, fw, fh, 4); ctx.fill(); ctx.fillStyle = "rgba(255,255,255,.45)"; ctx.fillRect(fx - fw / 2 + 3, shY - fh * .6, fw - 6, fh * .3); }
      var gb = ctx.createLinearGradient(0, L.yB, 0, H); gb.addColorStop(0, "#5b6778"); gb.addColorStop(.12, "#3f4a5b"); gb.addColorStop(1, "#232b37"); ctx.fillStyle = gb; ctx.fillRect(0, L.yB, W, H - L.yB); ctx.fillStyle = "rgba(255,255,255,.2)"; ctx.fillRect(0, L.yB, W, 1.5);
      /* ---- les trois étapes ---- */
      var sp = L.steps; ctx.save(); ctx.shadowColor = "rgba(15,27,45,.25)"; ctx.shadowBlur = 8; ctx.shadowOffsetY = 2; ctx.fillStyle = "#26303f"; C4rr(ctx, sp.x, sp.y, sp.w, sp.h, 10); ctx.fill(); ctx.restore();
      var ionsL = catTxt(ck) + " et " + ionTxt(ak), neuL = r.n + " × (+" + r.qc + ") + " + r.m + " × (−" + r.qa + ") = 0", fL = dir === "f" ? "formule : " + r.f : "nom : " + r.nom;
      var lines = [["1", "les ions : " + ionsL], ["2", "neutralité : " + neuL], ["3", fL]], lh = (sp.h - 12) / 3;
      lines.forEach(function(l, i){ var y = sp.y + 6 + lh * (i + .5), on = step === i + 1 || (step === 0 && i === 0), past = step > i + 1, col = past ? "#c9d3df" : on ? "#ffd27a" : "#6f7d90";
        V3.ball(ctx, sp.x + 18, y, 9, on ? "#d18a1a" : "#4a5568"); T(c, l[0], sp.x + 18, y + .5, {size:12, color:"#fff", weight:800});
        var txt = past ? l[1] : on ? (i === 1 ? "neutralité : " + ns[0] + " × (+" + r.qc + ") + " + ns[1] + " × (−" + r.qa + ") = " + sgn(ns[0] * r.qc - ns[1] * r.qa) : l[1]) : l[1].split(" : ")[0] + " : …"; T(c, txt, sp.x + 34, y, {size:on ? (L.mob ? 14 : 16) : 13, color:col, weight:800, align:"left"}); });
      /* ---- flacon et étiquette ---- */
      var lb = bottle(ctx, L, r, p, T0), lcx = lb.cx, ly = lb.ly + 18, maxW = lb.lw - 24;
      var showF = dir === "n" || step >= 3, showN = dir === "f" || step >= 3, wr = st.ph >= T0.t3 ? Math.min(1, (st.ph - T0.t3) / .8) : 1;
      var nameSize = L.mob ? 15 : 17, hN = 0;
      if (showN){
        ctx.save(); if (dir === "n" && step >= 3) ctx.globalAlpha = wr;
        /* le nom, coupé en deux : l'anion (rouge) puis le cation (bleu) */
        var hl = step >= 1 && step < 3;
        hN = wrapC(A[1], lcx, ly + 6, maxW, nameSize, "#1f2733");
        hN += wrapC(C[4], lcx, ly + 6 + hN, maxW, nameSize, "#1f2733");
        ctx.restore();
      }
      var fy = showN ? ly + 6 + hN + (L.mob ? 30 : 40) : ly + lb.lh * .32;
      if (showF){
        var fs = Math.min(L.mob ? 34 : 42, maxW / Math.max(2.2, r.f.length * .55));
        ctx.save(); if (dir === "f") ctx.globalAlpha = wr; T(c, r.f, lcx, fy, {size:fs * .9, color:"#1f2733", weight:800}); ctx.restore();
      } else if (step >= 2) T(c, "?", lcx, fy, {size:L.mob ? 30 : 36, color:"#8a95a3", weight:800});
      if (dir === "n" && !showN && step >= 1){
        /* sens formule → nom : la formule se lit cation puis anion */
        T(c, "cation : " + C[1], lcx, fy + (L.mob ? 34 : 40), {size:13, color:"#3a4556", weight:700});
        T(c, "anion : " + A[1], lcx, fy + (L.mob ? 52 : 60), {size:13, color:"#3a4556", weight:700});
      }
      /* ---- verre de montre et ions en 3D ---- */
      var tr = L.tray, tyb = L.yB - 6, tcx = tr.cx, rx = tr.w / 2 - 6, ry = rx * .26;
      var n = r.n + r.m, items = [], maxR = Math.max(G[0].R, G[1].R), d = maxR * 2 + .6, BT = births(r, T0);
      /* deux rangées : les cations derrière, côte à côte ; les anions devant, en ligne (places de la formule finale) */
      var pos = [], dz = maxR * 2 + .5;
      for (var i0 = 0; i0 < r.n; i0++) pos.push({kind:0, j:i0, p:[(i0 - (r.n - 1) / 2) * d, 0, -dz / 2], i:i0});
      for (i0 = 0; i0 < r.m; i0++) pos.push({kind:1, j:i0, p:[(i0 - (r.m - 1) / 2) * d, 0, dz / 2], i:r.n + i0});
      var ext = (Math.max(r.n, r.m) - 1) * d / 2 + maxR + .2, sc0 = Math.min(34 / maxR, rx * .84 / ext, (L.mob ? 190 : 240) / (2 * ext)); /* un ion ne dépasse jamais ~35 px de rayon */
      st.sc += (sc0 - st.sc) * .15; var sc = st.sc, cyI = tyb - ry - 6;
      V3.shadow(ctx, tcx, tyb + 2, rx * 1.05, ry * .7, .3);
      var gG = ctx.createRadialGradient(tcx - rx * .3, tyb - ry, 2, tcx, tyb - ry * .4, rx); gG.addColorStop(0, "rgba(255,255,255,.85)"); gG.addColorStop(1, "rgba(200,215,230,.55)");
      ctx.fillStyle = gG; ctx.beginPath(); ctx.ellipse(tcx, tyb - ry * .6, rx, ry, 0, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "rgba(90,110,135,.6)"; ctx.lineWidth = 1.4; ctx.stroke();
      ctx.strokeStyle = "rgba(255,255,255,.8)"; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(tcx, tyb - ry * .6, rx * .8, ry * .7, 0, 3.6, 4.6); ctx.stroke();
      var v = st.v;
      pos.forEach(function(o){
        var g = G[o.kind], born = Math.min(1, Math.max(0, (st.ph - BT[o.kind][o.j]) / .35)), lift = (1 - ease(born)) * 3;
        var base = [o.p[0], g.R * .9 + lift, o.p[2]];
        var sq = V3.proj([o.p[0], 0, o.p[2]], v, sc, tcx, cyI); V3.shadow(ctx, sq.x, sq.y + 1, g.R * sc * .95, g.R * sc * .3, .22 * born); V3.shadow(ctx, sq.x, sq.y + 1, g.R * sc * .5, g.R * sc * .16, .5 * born); /* ombre de contact */
        var spin = [o.i * 1.7, o.i * .9];
        g.atoms.forEach(function(a, j){ var w = V3.spin(a.p, spin[0], spin[1]); items.push({p:V3.proj([base[0] + w[0], base[1] + w[1], base[2] + w[2]], v, sc, tcx, cyI), a:a, al:born}); });
        g.bonds.forEach(function(bd){ var wa = V3.spin(g.atoms[bd[0]].p, spin[0], spin[1]), wb = V3.spin(g.atoms[bd[1]].p, spin[0], spin[1]); var pa = V3.proj([base[0] + wa[0], base[1] + wa[1], base[2] + wa[2]], v, sc, tcx, cyI), pb = V3.proj([base[0] + wb[0], base[1] + wb[1], base[2] + wb[2]], v, sc, tcx, cyI); items.push({bond:[pa, pb], z:(pa.z + pb.z) / 2 - .05, al:born}); });
      });
      items.forEach(function(it){ if (!it.bond) it.z = it.p.z; });
      items.sort(function(a1, b1){ return a1.z - b1.z; }).forEach(function(it){ if (it.al < .02) return; if (it.bond){ ctx.save(); ctx.globalAlpha = it.al; V3.bond(ctx, it.bond[0], it.bond[1], Math.max(2, sc * .2), "#8d99aa"); ctx.restore(); } else V3.ball(ctx, it.p.x, it.p.y, it.a.r * sc * it.p.s, it.a.col, it.al); });
      /* compteur de charges au-dessus du verre de montre */
      if (step >= 1){
        var plus = ns[0] * r.qc, minus = ns[1] * r.qa, q = plus - minus, cy0 = Math.max(L.steps.y + L.steps.h + 22, L.mob ? L.capY + 34 : 0, cyI - dz / 2 * sc * Math.sin(v.b) - 2.3 * maxR * sc - (L.mob ? 50 : 56));
        T(c, ns[0] + " × " + catTxt(ck), tcx - 12, cy0, {size:L.mob ? 13 : 15, color:"#1f4b9e", weight:800, align:"right", bg:"rgba(255,255,255,.92)"});
        T(c, ns[1] + " × " + ionTxt(ak), tcx + 28, cy0, {size:L.mob ? 13 : 15, color:"#c0321d", weight:800, align:"left", bg:"rgba(255,255,255,.92)"});
        ctx.save(); ctx.font = "800 " + (L.mob ? 13 : 15) + "px Mulish, system-ui, sans-serif"; var wC = ctx.measureText(ns[0] + " × " + catTxt(ck)).width; ctx.restore();
        V3.ball(ctx, tcx - 12 - wC - 16, cy0, 7, G[0].atoms[0].col); V3.ball(ctx, tcx + 14, cy0, 7, G[1].atoms[0].col);
        T(c, "charges : +" + plus + " − " + minus + " = " + (q > 0 ? "+" + q : q < 0 ? "−" + (-q) : "0"), tcx, cy0 + (L.mob ? 26 : 30), {size:L.mob ? 15 : 18, color:q === 0 ? "#1d5e47" : "#8a5200", weight:800});
      }
      /* ---- étape en cours, répétée en grand au-dessus du flacon ---- */
      var capT = ["Étape 1 · " + (dir === "f" ? "le nom donne les ions" : "la formule donne les ions"), "Étape 1 · " + (dir === "f" ? "le nom donne les ions" : "la formule donne les ions"), "Étape 2 · on équilibre les charges", "Étape 3 · " + (dir === "f" ? "la formule s'écrit" : "le nom s'écrit")][step];
      ctx.save(); ctx.font = "800 " + (L.mob ? 14 : 15) + "px Mulish, system-ui, sans-serif"; var capW = ctx.measureText(capT).width + 26; ctx.restore();
      var capX = Math.max(8 + capW / 2, Math.min(W - 8 - capW / 2, L.bot.x + L.bot.w / 2));
      ctx.save(); ctx.shadowColor = "rgba(15,27,45,.25)"; ctx.shadowBlur = 6; ctx.shadowOffsetY = 2; ctx.fillStyle = step >= 3 ? "#1d5e47" : "#26303f"; C4rr(ctx, capX - capW / 2, L.capY - 14, capW, 28, 14); ctx.fill(); ctx.restore();
      T(c, capT, capX, L.capY, {size:L.mob ? 14 : 15, color:step >= 3 ? "#e6f6ec" : "#ffd27a", weight:800});
      /* ---- lectures ---- */
      ro.set(0, step >= 1 ? catTxt(ck) + " et " + ionTxt(ak) : "…"); ro.set(1, step >= 3 ? r.n + " × (+" + r.qc + ") + " + r.m + " × (−" + r.qa + ") = 0" : "…"); ro.set(2, dir === "n" || step >= 3 ? r.f : "…"); ro.set(3, dir === "f" || step >= 3 ? r.nom : "…");
      if (step < 3) nt.set(["Lis le nom (ou la formule) sur l'étiquette du flacon.", dir === "f" ? "Étape 1 : le nom donne les deux ions. Le premier mot désigne l'anion, la suite le cation." : "Étape 1 : la formule donne les deux ions. On lit d'abord le cation, puis l'anion.", "Étape 2 : on ajoute des ions du côté le moins chargé jusqu'à ce que la somme des charges soit nulle.", ""][step], "");
      else nt.set((dir === "f" ? "Dans « " + r.nom + " », le premier mot désigne l'anion " + ionTxt(ak) + ", la suite le cation " + catTxt(ck) + ". " : "Dans " + r.f + ", on lit d'abord le cation (" + catTxt(ck) + "), puis l'anion (" + ionTxt(ak) + "). ") +
        "Il faut " + r.n + " cation" + (r.n > 1 ? "s" : "") + " pour " + r.m + " anion" + (r.m > 1 ? "s" : "") + " : " + r.n + " × (+" + r.qc + ") + " + r.m + " × (−" + r.qa + ") = 0, d'où <b>" + r.f + "</b>." + ((r.n > 1 && C[3]) || (r.m > 1 && A[3]) ? " Les parenthèses montrent que l'ion polyatomique est répété." : ""), step >= 3 ? "ok" : "");
    });
    lp.play();
  }
});

/* ---------- petite 3D faite main sur canevas 2D (refonte décembre 2026, même outil que le cours de Seconde) ---------- */
function rnd3(seed){ var s = seed || 1; return function(){ s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }
function adaptH(c, f){ Object.defineProperty(c, "ratio", {configurable:true, get:function(){ var w = Math.max(260, c.cv.parentNode ? c.cv.parentNode.clientWidth : 600); return f(w) / w; }}); c.resize(); }
function ease(t){ t = t < 0 ? 0 : t > 1 ? 1 : t; return t * t * (3 - 2 * t); }
var V3 = (function(){
  function rot(p, a, b){ var ca = Math.cos(a), sa = Math.sin(a), x = p[0] * ca + p[2] * sa, z = -p[0] * sa + p[2] * ca, y = p[1], cb = Math.cos(b), sb = Math.sin(b); return [x, y * cb - z * sb, y * sb + z * cb]; }
  function proj(p, v, sc, cx, cy){ var r = rot(p, v.a, v.b), s = 1 / (1 - r[2] * (v.k == null ? 0.05 : v.k)); return {x:cx + r[0] * sc * s, y:cy - r[1] * sc * s, z:r[2], s:s}; }
  function hex(h){ var n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; }
  function shade(h, f){ var c = hex(h); function q(v){ v = f < 0 ? v * (1 + f) : v + (255 - v) * f; return Math.max(0, Math.min(255, Math.round(v))); } return "rgb(" + q(c[0]) + "," + q(c[1]) + "," + q(c[2]) + ")"; }
  function rgba(h, a){ var c = hex(h); return "rgba(" + c[0] + "," + c[1] + "," + c[2] + "," + a + ")"; }
  /* sphère en volume : dégradé, bord sombre, reflet */
  function ball(ctx, x, y, r, col, alpha){
    if (!(r > 0.3)) return;
    ctx.save(); if (alpha != null) ctx.globalAlpha = alpha;
    var g = ctx.createRadialGradient(x - r * .38, y - r * .42, r * .06, x, y, r * 1.04);
    g.addColorStop(0, shade(col, .72)); g.addColorStop(.42, col); g.addColorStop(1, shade(col, -.5));
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,.55)"; ctx.beginPath(); ctx.ellipse(x - r * .36, y - r * .44, r * .2, r * .13, -0.6, 0, 6.2832); ctx.fill();
    ctx.restore();
  }
  /* liaison : petit cylindre (trait sombre + trait clair) */
  function bond(ctx, a, b, w, col){
    ctx.save(); ctx.lineCap = "round";
    ctx.strokeStyle = col || "#7d8a9c"; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
    ctx.strokeStyle = "rgba(255,255,255,.45)"; ctx.lineWidth = Math.max(1, w * .35); ctx.beginPath(); ctx.moveTo(a.x - w * .15, a.y - w * .15); ctx.lineTo(b.x - w * .15, b.y - w * .15); ctx.stroke();
    ctx.restore();
  }
  function shadow(ctx, x, y, rx, ry, a){
    ctx.save(); ctx.translate(x, y); ctx.scale(1, ry / rx);
    var g = ctx.createRadialGradient(0, 0, 0, 0, 0, rx); g.addColorStop(0, "rgba(15,27,45," + (a == null ? .28 : a) + ")"); g.addColorStop(1, "rgba(15,27,45,0)");
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, rx, 0, 6.2832); ctx.fill(); ctx.restore();
  }
  /* rotation de la vue à la souris : à appeler depuis c.pointer */
  function orbit(v, type, p){
    if (type === "down"){ v.lx = p.x; v.ly = p.y; }
    else if (type === "drag" && v.lx != null){ v.a += (p.x - v.lx) * .012; v.b = Math.max(v.bmin == null ? -1.2 : v.bmin, Math.min(v.bmax == null ? 1.2 : v.bmax, v.b + (p.y - v.ly) * .01)); v.lx = p.x; v.ly = p.y; v.user = 3; }
    else if (type === "up") v.lx = null;
  }
  var s3 = 1 / Math.sqrt(3);
  var TET = [[s3, s3, s3], [s3, -s3, -s3], [-s3, s3, -s3], [-s3, -s3, s3]];
  var TRI = [[0, 0, 1], [Math.sin(2.0944), 0, Math.cos(2.0944)], [Math.sin(4.1888), 0, Math.cos(4.1888)]];
  var PYR = [[0, -.33, .94], [.816, -.33, -.47], [-.816, -.33, -.47]];
  /* couleurs (proches des conventions CPK) et rayons d'affichage (Å, échelle du modèle) */
  var COL = {H:"#eef2f6", C:"#4a5568", N:"#3358cc", O:"#d6392f", S:"#e2b11a", P:"#e8862a", Cl:"#38a852", F:"#8fd16a", Br:"#9a2a1c",
    Na:"#8a4fd0", K:"#a061e0", Li:"#c08cf0", Ag:"#b9c0cb", Mg:"#5f9e3a", Ca:"#4f86b0", Zn:"#7d84b8", Ba:"#2fb8a8", Cu:"#c87a35", Fe:"#d0662f", Al:"#a3adbd", Pb:"#5d6270", NH4:"#3358cc"};
  var RION = {Na:.9, K:1.08, Li:.72, Ag:.98, H:.38, Mg:.74, Ca:.92, Zn:.74, Ba:1.1, Cu:.74, Fe:.72, Al:.64, Pb:1.02, Cl:1.15, O:.95, S:1.15, F:.9, Br:1.22};
  var RAT = {H:.3, C:.5, N:.52, O:.56, S:.6, P:.62, Cl:.66};
  function hAt(o, L){ var n = Math.sqrt(o[0] * o[0] + o[1] * o[1] + o[2] * o[2]), u = [o[0] / n, o[1] / n, o[2] / n], rf = Math.abs(u[1]) > .9 ? [1, 0, 0] : [0, 1, 0], dd = rf[0] * u[0] + rf[1] * u[1] + rf[2] * u[2], v = [rf[0] - dd * u[0], rf[1] - dd * u[1], rf[2] - dd * u[2]], m = Math.sqrt(v[0] * v[0] + v[1] * v[1] + v[2] * v[2]); v = [v[0] / m, v[1] / m, v[2] / m]; /* angle X–O–H = 105° */ var ca = .2588, sa = .9659; return [o[0] + (ca * u[0] + sa * v[0]) * L, o[1] + (ca * u[1] + sa * v[1]) * L, o[2] + (ca * u[2] + sa * v[2]) * L]; }
  function grp(center, dirs, out, d, hOn, dbl){
    var atoms = [{p:[0, 0, 0], el:center}], bonds = [];
    dirs.forEach(function(u, i){ atoms.push({p:[u[0] * d, u[1] * d, u[2] * d], el:out}); bonds.push([0, i + 1, (dbl || []).indexOf(i) >= 0 ? 2 : 1]); });
    (hOn || []).forEach(function(i){ atoms.push({p:hAt(atoms[i + 1].p, .95), el:"H"}); bonds.push([i + 1, atoms.length - 1]); });
    return {atoms:atoms, bonds:bonds};
  }
  /* un ion (entrée de C4.CAT ou C4.AN) → atomes et liaisons autour de son centre */
  function ion(it){
    var s = it.s, g;
    if (s === "SO4") g = grp("S", TET, "O", 1.3, null, [2, 3]);
    else if (s === "PO4") g = grp("P", TET, "O", 1.32, null, [3]);
    else if (s === "SO3") g = grp("S", PYR, "O", 1.3, null, [0]);
    else if (s === "NO3") g = grp("N", TRI, "O", 1.18, null, [0]);
    else if (s === "CO3") g = grp("C", TRI, "O", 1.2, null, [0]);
    else if (s === "HCO3") g = grp("C", TRI, "O", 1.2, [1], [0]);
    else if (s === "NH4") g = grp("N", TET, "H", .95);
    else if (s === "OH") g = {atoms:[{p:[0, 0, 0], el:"O"}, {p:[.55, .7, 0], el:"H"}], bonds:[[0, 1]]};
    else if (s === "S2") g = {atoms:[{p:[-.95, 0, 0], el:"S"}, {p:[.95, 0, 0], el:"S"}], bonds:[[0, 1]]};
    else if (s === "ClO") g = {atoms:[{p:[-.55, 0, 0], el:"Cl"}, {p:[.95, .2, 0], el:"O"}], bonds:[[0, 1]]};
    else if (it.mol) g = {atoms:it.mol.atoms.map(function(a){ return {p:a.p, el:a.el}; }), bonds:it.mol.bonds};
    else g = {atoms:[{p:[0, 0, 0], el:s, ion:true}], bonds:[]};
    var R = 0;
    g.atoms.forEach(function(a){ a.r = a.ion ? (RION[a.el] || .8) : (RAT[a.el] || .45); a.col = COL[a.el] || "#8a95a3"; R = Math.max(R, Math.sqrt(a.p[0] * a.p[0] + a.p[1] * a.p[1] + a.p[2] * a.p[2]) + a.r); });
    g.R = R; g.poly = g.atoms.length > 1; return g;
  }
  /* positions d'équilibre d'un petit amas d'ions : attraction / répulsion de Coulomb + contact dur */
  function relax(list, seed){
    var n = list.length, P = [], V = [], rnd = rnd3(seed || 11), i, j, it;
    if (n === 1) return [[0, 0, 0]];
    for (i = 0; i < n; i++){ P.push([(rnd() - .5) * 4, (rnd() - .5) * 4, (rnd() - .5) * 4]); V.push([0, 0, 0]); }
    for (it = 0; it < 700; it++){
      var F = P.map(function(p){ return [-.04 * p[0], -.04 * p[1], -.04 * p[2]]; });
      for (i = 0; i < n; i++) for (j = i + 1; j < n; j++){
        var d = [P[j][0] - P[i][0], P[j][1] - P[i][1], P[j][2] - P[i][2]], r = Math.sqrt(d[0] * d[0] + d[1] * d[1] + d[2] * d[2]) || .01;
        var r0 = list[i].R + list[j].R + .02, f = 3 * list[i].q * list[j].q / (r * r) + (r < r0 ? 40 * (r0 - r) : 0);
        for (var a = 0; a < 3; a++){ var u = d[a] / r * f; F[i][a] -= u; F[j][a] += u; }
      }
      for (i = 0; i < n; i++) for (var b = 0; b < 3; b++){ V[i][b] = (V[i][b] + F[i][b] * .02) * .86; P[i][b] += Math.max(-.2, Math.min(.2, V[i][b])); }
    }
    var cg = [0, 0, 0]; P.forEach(function(p){ cg[0] += p[0] / n; cg[1] += p[1] / n; cg[2] += p[2] / n; });
    return P.map(function(p){ return [p[0] - cg[0], p[1] - cg[1], p[2] - cg[2]]; });
  }
  /* rotation fixe (orientation propre de chaque ion polyatomique) */
  function spin(p, a, b){ return rot(p, a, b); }
  /* garde-fou : un rayon négatif (taille transitoire) ne doit jamais lever d'erreur */
  function safe(ctx){ if (ctx.__safeR) return ctx; ctx.__safeR = true;
    var a = ctx.arc, e = ctx.ellipse, t = ctx.arcTo;
    ctx.arc = function(x, y, r, s, f, ccw){ return a.call(ctx, x, y, Math.max(0, r || 0), s, f, ccw); };
    if (e) ctx.ellipse = function(x, y, rx, ry, rot, s, f, ccw){ return e.call(ctx, x, y, Math.max(0, rx || 0), Math.max(0, ry || 0), rot, s, f, ccw); };
    if (t) ctx.arcTo = function(x1, y1, x2, y2, r){ return t.call(ctx, x1, y1, x2, y2, Math.max(0, r || 0)); };
    return ctx; }
  return {safe:safe, hAt:hAt, rot:rot, proj:proj, shade:shade, rgba:rgba, ball:ball, bond:bond, shadow:shadow, orbit:orbit, ion:ion, relax:relax, spin:spin, COL:COL, RAT:RAT, RION:RION, TET:TET, TRI:TRI, PYR:PYR};
})();
/* ---------- 3 · Familles de composés : modèles 3D et arbre de décision ---------- */
function V3hAt(o, L){ return V3.hAt(o, L); }
function gm(center, dirs, d, hOn, dbl){ /* molécule centrée : atome central + O autour, H sur certains O, liaisons doubles sur les O de dbl */
  var atoms = [{p:[0, 0, 0], el:center}], bonds = [];
  dirs.forEach(function(u, i){ atoms.push({p:[u[0] * d, u[1] * d, u[2] * d], el:"O"}); bonds.push([0, i + 1, (dbl || []).indexOf(i) >= 0 ? 2 : 1]); });
  (hOn || []).forEach(function(i){ atoms.push({p:V3hAt(atoms[i + 1].p, .97), el:"H", role:"H"}); bonds.push([i + 1, atoms.length - 1]); });
  return {atoms:atoms, bonds:bonds};
}
var s3f = 1 / Math.sqrt(3), TETf = [[s3f, s3f, s3f], [s3f, -s3f, -s3f], [-s3f, s3f, -s3f], [-s3f, -s3f, s3f]], TRIf = [[0, 1, 0], [.866, -.5, 0], [-.866, -.5, 0]];
var MOLF = {
  CO2:{atoms:[{p:[0, 0, 0], el:"C"}, {p:[1.3, 0, 0], el:"O", role:"O"}, {p:[-1.3, 0, 0], el:"O", role:"O"}], bonds:[[0, 1, 2], [0, 2, 2]]},
  SO2:{atoms:[{p:[0, .3, 0], el:"S"}, {p:[1.2, -.45, 0], el:"O", role:"O"}, {p:[-1.2, -.45, 0], el:"O", role:"O"}], bonds:[[0, 1, 2], [0, 2, 2]]},
  HCl:{atoms:[{p:[-.8, 0, 0], el:"H", role:"H"}, {p:[.55, 0, 0], el:"Cl"}], bonds:[[0, 1]]},
  HNO3:gm("N", TRIf, 1.22, [2], [0]), H2SO4:gm("S", TETf, 1.4, [0, 1], [2, 3]), H3PO4:gm("P", TETf, 1.42, [0, 1, 2], [3]), H2CO3:gm("C", TRIf, 1.25, [1, 2], [0])
};
var FAM = [
 {f:"CaO", fp:["Ca", "O"], n:"oxyde de calcium", c:"Ca²⁺", a:"O²⁻", fam:"oxyde", ions:[["Ca", 2, 1], ["O", -2, 1]]},
 {f:"CO₂", fp:["C", "O₂"], n:"dioxyde de carbone", c:"C", a:"O (×2)", fam:"oxyde", mol:"CO2", ex:"Un non-métal associé à l'oxygène : c'est aussi un oxyde."},
 {f:"Fe₂O₃", fp:["Fe₂", "O₃"], n:"oxyde de fer (III)", c:"Fe³⁺", a:"O²⁻", fam:"oxyde", ions:[["Fe", 3, 2], ["O", -2, 3]]},
 {f:"MgO", fp:["Mg", "O"], n:"oxyde de magnésium", c:"Mg²⁺", a:"O²⁻", fam:"oxyde", ions:[["Mg", 2, 1], ["O", -2, 1]]},
 {f:"Al₂O₃", fp:["Al₂", "O₃"], n:"oxyde d'aluminium", c:"Al³⁺", a:"O²⁻", fam:"oxyde", ions:[["Al", 3, 2], ["O", -2, 3]]},
 {f:"SO₂", fp:["S", "O₂"], n:"dioxyde de soufre", c:"S", a:"O (×2)", fam:"oxyde", mol:"SO2", ex:"Un non-métal et l'oxygène seulement."},
 {f:"HCl", fp:["H", "Cl"], n:"chlorure d'hydrogène (acide chlorhydrique en solution)", c:"H⁺", a:"Cl⁻", fam:"acide", mol:"HCl"},
 {f:"HNO₃", fp:["H", "NO₃"], n:"acide nitrique", c:"H⁺", a:"NO₃⁻", fam:"acide", mol:"HNO3"},
 {f:"H₂SO₄", fp:["H₂", "SO₄"], n:"acide sulfurique", c:"H⁺ (×2)", a:"SO₄²⁻", fam:"acide", mol:"H2SO4"},
 {f:"H₃PO₄", fp:["H₃", "PO₄"], n:"acide phosphorique", c:"H⁺ (×3)", a:"PO₄³⁻", fam:"acide", mol:"H3PO4"},
 {f:"H₂CO₃", fp:["H₂", "CO₃"], n:"acide carbonique", c:"H⁺ (×2)", a:"CO₃²⁻", fam:"acide", mol:"H2CO3"},
 {f:"NaOH", fp:["Na", "OH"], n:"hydroxyde de sodium", c:"Na⁺", a:"HO⁻", fam:"base", ions:[["Na", 1, 1], ["OH", -1, 1]]},
 {f:"Ca(OH)₂", fp:["Ca", "(OH)₂"], n:"hydroxyde de calcium", c:"Ca²⁺", a:"HO⁻ (×2)", fam:"base", ions:[["Ca", 2, 1], ["OH", -1, 2]]},
 {f:"KOH", fp:["K", "OH"], n:"hydroxyde de potassium", c:"K⁺", a:"HO⁻", fam:"base", ions:[["K", 1, 1], ["OH", -1, 1]]},
 {f:"Mg(OH)₂", fp:["Mg", "(OH)₂"], n:"hydroxyde de magnésium", c:"Mg²⁺", a:"HO⁻ (×2)", fam:"base", ions:[["Mg", 2, 1], ["OH", -1, 2]]},
 {f:"Al(OH)₃", fp:["Al", "(OH)₃"], n:"hydroxyde d'aluminium", c:"Al³⁺", a:"HO⁻ (×3)", fam:"base", ions:[["Al", 3, 1], ["OH", -1, 3]]},
 {f:"NaCl", fp:["Na", "Cl"], n:"chlorure de sodium", c:"Na⁺", a:"Cl⁻", fam:"sel", ions:[["Na", 1, 1], ["Cl", -1, 1]]},
 {f:"CaCO₃", fp:["Ca", "CO₃"], n:"carbonate de calcium", c:"Ca²⁺", a:"CO₃²⁻", fam:"sel", ions:[["Ca", 2, 1], ["CO3", -2, 1]]},
 {f:"KNO₃", fp:["K", "NO₃"], n:"nitrate de potassium", c:"K⁺", a:"NO₃⁻", fam:"sel", ions:[["K", 1, 1], ["NO3", -1, 1]]},
 {f:"CuSO₄", fp:["Cu", "SO₄"], n:"sulfate de cuivre (II)", c:"Cu²⁺", a:"SO₄²⁻", fam:"sel", ions:[["Cu", 2, 1], ["SO4", -2, 1]]},
 {f:"MgCl₂", fp:["Mg", "Cl₂"], n:"chlorure de magnésium", c:"Mg²⁺", a:"Cl⁻ (×2)", fam:"sel", ions:[["Mg", 2, 1], ["Cl", -1, 2]]},
 {f:"Na₂SO₄", fp:["Na₂", "SO₄"], n:"sulfate de sodium", c:"Na⁺ (×2)", a:"SO₄²⁻", fam:"sel", ions:[["Na", 1, 2], ["SO4", -2, 1]]},
 {f:"AgCl", fp:["Ag", "Cl"], n:"chlorure d'argent", c:"Ag⁺", a:"Cl⁻", fam:"sel", ions:[["Ag", 1, 1], ["Cl", -1, 1]]},
 {f:"(NH₄)₂SO₄", fp:["(NH₄)₂", "SO₄"], n:"sulfate d'ammonium", c:"NH₄⁺ (×2)", a:"SO₄²⁻", fam:"sel", ions:[["NH4", 1, 2], ["SO4", -2, 1]]}
];
var FRULE = {
  oxyde:"<b>Oxyde</b> : deux éléments seulement, dont l'oxygène (ion O²⁻ avec un métal, ou molécule avec un non-métal).",
  acide:"<b>Acide</b> : la formule commence par H ; dans l'eau, ces H partent sous forme d'ions H⁺ et laissent un anion (ce n'est pas H₂O).",
  base:"<b>Base (hydroxyde)</b> : un cation métallique associé à un ou plusieurs ions hydroxyde HO⁻ (écrits OH dans la formule).",
  sel:"<b>Sel</b> : un cation (métal ou NH₄⁺) et un anion qui n'est ni O²⁻ ni HO⁻."
};
var FCOL = {oxyde:"#c0321d", acide:"#c26a0c", base:"#0e7f96", sel:"#24775a"};
var FQ = [["Commence par\u00a0H\u00a0?", "acide"], ["Contient\u00a0HO⁻\u00a0?", "base"], ["2\u00a0éléments, dont\u00a0O\u00a0?", "oxyde"]];
SFA.sim({
  id:"c3-c08-familles", ch:"c08", tag:"Classification",
  titre:"Oxyde, acide, base ou sel ? Reconnaître la famille d'une formule",
  resume:"Chaque composé apparaît en 3D (fais-le tourner) pendant qu'un jeton descend l'arbre des trois questions qui donnent sa famille.",
  but:"Choisis un composé ou laisse-les défiler. Fais tourner le modèle 3D à la souris : les atomes qui décident de la famille sont cerclés (H libérables, ions HO⁻, oxygène, ou le couple cation + anion). À droite, la question en cours s'allume et le pion suit la flèche « oui » ou « non » jusqu'à la famille.",
  aRetenir:"On pose trois questions dans l'ordre. 1) La formule commence par H (et ce n'est pas H₂O) ? Acide : H⁺ + anion. 2) Elle contient l'ion hydroxyde HO⁻ (écrit OH dans la formule, comme dans NaOH) ? Base : cation métallique + HO⁻. 3) Deux éléments seulement, dont l'oxygène ? Oxyde. Sinon, c'est un sel : un cation (métal ou NH₄⁺) + un anion qui n'est ni O²⁻ ni HO⁻.",
  piege:"NaOH est une base (ion HO⁻), pas un sel. H₂O n'est pas un acide. CO₂ est un oxyde même s'il n'y a pas de métal. Un sel n'est pas forcément du sel de cuisine : CaCO₃ (calcaire) et CuSO₄ sont des sels. L'ordre des questions compte : H₂SO₄ contient de l'oxygène, mais il commence par H, c'est un acide. L'arbre a ses limites : l'acide éthanoïque CH₃COOH est un acide alors que sa formule ne commence pas par H, et l'ammoniac NH₃ est une base sans ion HO⁻.",
  build:function(k, S){
    var c = k.canvas(440); V3.safe(c.ctx);
    adaptH(c, function(w){ return w < 460 ? 600 : 450; });
    var sel = k.select("Composé", FAM.map(function(q, i){ return [i, q.f + " — " + q.n.split(" (")[0]]; }), 0, function(){ go(+sel.value, true); });
    k.button("◀ Précédent", function(){ go((st.i + FAM.length - 1) % FAM.length, true); });
    k.button("Suivant ▶", function(){ go((st.i + 1) % FAM.length, true); });
    var autoT = k.toggle("Défilement automatique", true, function(v){ st.auto = v; st.tt = 0; });
    var ro = k.readouts(["Famille", "1re partie (cation)", "2e partie (anion)"]);
    var nt = k.note("", "ok");
    var st = {i:0, tt:0, t:0, auto:true, v:{a:.6, b:.3, k:.05, bmin:-.8, bmax:.9, user:0}, model:null, off:0};
    function go(i, user){ st.i = i; st.tt = 0; st.off = 0; sel.set(i); if (user && st.auto){ st.auto = false; autoT.set(false); } build(); }
    function build(){
      var q = FAM[st.i], items = []; st.cryst = false;
      if (q.mol){ items.push({g:V3.ion({s:"mol", mol:MOLF[q.mol]}), pos:[0, 0, 0], ang:[0, 0], role:null}); }
      else {
        var list = [], mono11 = q.ions.length === 2 && q.ions[0][2] === 1 && q.ions[1][2] === 1 && V3.ion({s:q.ions[0][0]}).atoms.length === 1 && V3.ion({s:q.ions[1][0]}).atoms.length === 1;
        if (mono11){ var gc = V3.ion({s:q.ions[0][0]}), ga = V3.ion({s:q.ions[1][0]}); gc.atoms[0].r = ga.atoms[0].r * ({"NaCl":.56, "MgO":.51, "CaO":.71, "AgCl":.64}[q.f] || .7); gc.R = gc.atoms[0].r; var d = (gc.R + ga.R) * 1.12; st.cryst = true;
          for (var x = 0; x < 2; x++) for (var y = 0; y < 2; y++) for (var z = 0; z < 2; z++){ var cat = (x + y + z) % 2 === 0; items.push({g:cat ? gc : ga, pos:[(x - .5) * d, (y - .5) * d, (z - .5) * d], ang:[0, 0], role:cat ? "cat" : "an"}); } }
        else {
          var units = q.ions.reduce(function(s, d2){ return s + d2[2]; }, 0) <= 2 ? 2 : 1;
          for (var u = 0; u < units; u++) q.ions.forEach(function(d2){ for (var j = 0; j < d2[2]; j++){ var g = V3.ion({s:d2[0]}); list.push({q:d2[1], R:g.R, g:g, role:d2[1] > 0 ? "cat" : "an"}); } });
          var Pp = V3.relax(list, 23 + st.i * 7);
          list.forEach(function(it, j){ items.push({g:it.g, pos:Pp[j], ang:[j * 1.9, j * .7], role:it.role}); });
        }
      }
      var ext = 1.4; items.forEach(function(it){ ext = Math.max(ext, Math.sqrt(it.pos[0] * it.pos[0] + it.pos[1] * it.pos[1] + it.pos[2] * it.pos[2]) + it.g.R); });
      st.model = {items:items, ext:ext};
    }
    function hot(q, it, a){
      if (q.fam === "acide") return a.el === "H" ? "#c26a0c" : null;
      if (q.fam === "base") return it.role === "an" ? "#0e7f96" : null;
      if (q.fam === "oxyde") return a.el === "O" ? "#c0321d" : null;
      return it.role === "cat" ? "#1f4b9e" : it.role === "an" ? "#24775a" : null;
    }
    c.pointer(function(type, p){ if (type === "move"){ c.cv.style.cursor = "grab"; return; } V3.orbit(st.v, type, p); });
    build();
    var lp = k.loop(function(dt){ st.t += dt; st.tt += dt; if (st.v.user > 0) st.v.user -= dt; else if (st.v.lx == null) st.v.a += dt * .45; if (st.auto && st.tt > 6.5) go((st.i + 1) % FAM.length, false); k.redraw(); });
    k.draw(function(){
      if (!st.model) return;
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 460, q = FAM[st.i], fc = FCOL[q.fam];
      var vw = mob ? W : W * .56, vh = mob ? 350 : H, cx = vw / 2;
      c.clear();
      var gb = ctx.createLinearGradient(0, 0, 0, H); gb.addColorStop(0, "#f5f8fc"); gb.addColorStop(1, "#e4ebf3"); ctx.fillStyle = gb; ctx.fillRect(0, 0, W, H);
      /* paillasse floue au fond */
      var R = mob ? Math.min(vw * .4, 116) : Math.min(vw * .4, vh * .3), py = (mob ? vh - 58 : H - 82);
      var gbench = ctx.createLinearGradient(0, py - 30, 0, py + 40); gbench.addColorStop(0, "rgba(120,135,155,0)"); gbench.addColorStop(.5, "rgba(120,135,155,.18)"); gbench.addColorStop(1, "rgba(120,135,155,.28)"); ctx.fillStyle = gbench; ctx.fillRect(0, py - 30, vw, (mob ? vh : H) - py + 30);
      ctx.save(); ctx.filter = "blur(4px)"; var gbk = ctx.createLinearGradient(0, py - R * .9, 0, py - R * .9 + 26); gbk.addColorStop(0, "#c9d2dd"); gbk.addColorStop(1, "#aeb9c7"); ctx.fillStyle = gbk; ctx.fillRect(-10, py - R * .9, vw + 20, 26); ctx.fillStyle = "rgba(255,255,255,.6)"; ctx.fillRect(-10, py - R * .9, vw + 20, 3);
      ctx.fillStyle = "rgba(150,165,185,.35)"; ctx.fillRect(vw * .08, py - R * .9 - 60, 18, 60); ctx.fillRect(vw * .85, py - R * .9 - 44, 26, 44); ctx.restore();
      var sc = R / st.model.ext, cy = py - R - 6 + st.off;
      /* socle */
      V3.shadow(ctx, cx, py + 6, R * .95, R * .14, .35);
      var gp = ctx.createLinearGradient(cx - R, 0, cx + R, 0); gp.addColorStop(0, "#8a96a8"); gp.addColorStop(.45, "#eef2f7"); gp.addColorStop(1, "#7a8698");
      ctx.fillStyle = "#5d6a7e"; ctx.beginPath(); ctx.ellipse(cx, py + 5, R * .8, R * .11, 0, 0, Math.PI); ctx.fill(); ctx.fillRect(cx - R * .8, py, R * 1.6, 5);
      ctx.fillStyle = gp; ctx.beginPath(); ctx.ellipse(cx, py, R * .8, R * .11, 0, 0, 6.2832); ctx.fill();
      /* modèle 3D trié en profondeur ; il repose sur le socle */
      var list = [], bottom = -1e9;
      st.model.items.forEach(function(it){ var pts = it.g.atoms.map(function(a){ var w = V3.spin(a.p, it.ang[0], it.ang[1]); return V3.proj([it.pos[0] + w[0], it.pos[1] + w[1], it.pos[2] + w[2]], st.v, sc, cx, cy); });
        it.g.bonds.forEach(function(b){ list.push({z:(pts[b[0]].z + pts[b[1]].z) / 2 - .05, b:[pts[b[0]], pts[b[1]]], o:b[2] || 1}); });
        it.g.atoms.forEach(function(a, j){ list.push({z:pts[j].z, p:pts[j], a:a, it:it}); bottom = Math.max(bottom, pts[j].y + a.r * sc * pts[j].s); }); });
      st.off += ((py - 3) - bottom) * .15;
      V3.shadow(ctx, cx, py - 1, R * .55, R * .07, .45);
      list.sort(function(x, y){ return x.z - y.z; }).forEach(function(o){
        if (o.b){ var w = Math.max(2, sc * .2); if (o.o === 2){ var dx = o.b[1].x - o.b[0].x, dy = o.b[1].y - o.b[0].y, L = Math.hypot(dx, dy) || 1, ox = -dy / L * w * .7, oy = dx / L * w * .7;
            V3.bond(ctx, {x:o.b[0].x + ox, y:o.b[0].y + oy}, {x:o.b[1].x + ox, y:o.b[1].y + oy}, w * .7, "#94a0b1"); V3.bond(ctx, {x:o.b[0].x - ox, y:o.b[0].y - oy}, {x:o.b[1].x - ox, y:o.b[1].y - oy}, w * .7, "#94a0b1"); }
          else V3.bond(ctx, o.b[0], o.b[1], w, "#94a0b1"); return; }
        var r = o.a.r * sc * o.p.s, h = hot(q, o.it, o.a);
        V3.ball(ctx, o.p.x, o.p.y, r, o.a.col);
        if (h){ ctx.save(); ctx.strokeStyle = h; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.arc(o.p.x, o.p.y, r + 2.5, 0, 6.2832); ctx.stroke(); ctx.restore(); }
      });
      /* formule (police du site), en deux parties colorées */
      var c1 = q.fam === "acide" ? "#c26a0c" : "#1f4b9e", c2 = q.fam === "base" ? "#0e7f96" : q.fam === "oxyde" ? "#c0321d" : "#24775a", fs = mob ? 28 : 32;
      ctx.save(); ctx.font = "800 " + fs + "px Mulish, system-ui, sans-serif"; var w1 = ctx.measureText(q.fp[0]).width, w2 = ctx.measureText(q.fp[1]).width; ctx.restore();
      var fx = cx - (w1 + w2) / 2, fy = mob ? 24 : 32;
      T(c, q.fp[0], fx, fy, {size:fs, color:c1, align:"left", weight:800}); T(c, q.fp[1], fx + w1, fy, {size:fs, color:c2, align:"left", weight:800});
      T(c, q.n.split(" (")[0] + (q.mol ? "" : " · extrait d'un cristal"), cx, fy + 25, {size:12.5, color:"#5f6b7a"});
      /* légende sur deux lignes, adaptée au composé */
      var els = q.f.match(/[A-Z][a-z]?/g), l1, l2;
      if (q.fam === "acide"){ l1 = "La formule commence par H"; l2 = "→ acide : " + q.c + " + " + q.a + " dans l'eau"; }
      else if (q.fam === "base"){ l1 = "Ions HO⁻ avec le métal " + els[0]; l2 = "→ base : " + q.c + " + " + q.a; }
      else if (q.fam === "oxyde"){ l1 = "2 éléments : " + els[0] + " et O"; l2 = "→ oxyde"; }
      else { l1 = "Cation " + q.c + " + anion " + q.a; l2 = "→ sel"; }
      T(c, l1, cx, py + R * .11 + 22, {size:12.5, color:"#2c3a4e", bg:"rgba(255,255,255,.9)"});
      var stopF = q.fam === "acide" ? 0 : q.fam === "base" ? 1 : q.fam === "oxyde" ? 2 : 3;
      if (st.tt / 1.1 > stopF + .5) T(c, l2, cx, py + R * .11 + 44, {size:13, color:fc, bg:"rgba(255,255,255,.9)", weight:800});
      /* arbre de décision : la question en cours s'allume, puis la flèche choisie */
      var px0 = mob ? 6 : W * .58, tx0 = px0 + 24, tx1 = W - 10, ty0 = mob ? vh + 30 : 28, rowH = mob ? (H - 80 - ty0 - 16) / 3.52 : (H - 60) / 3.6, qW = (tx1 - tx0) * .6, fW = (tx1 - tx0) - qW - 26;
      var stop = q.fam === "acide" ? 0 : q.fam === "base" ? 1 : q.fam === "oxyde" ? 2 : 3, prog = Math.min(stop + 1, st.tt / 1.1), curQ = Math.min(stop, Math.floor(prog));
      if (!mob){ D.panel(c, px0 - 6, ty0 - 16, tx1 - px0 + 12, H - ty0, {shadow:false, fill:"rgba(255,255,255,.6)"}); }
      T(c, "Trois questions, dans l'ordre", (tx0 + tx1) / 2, ty0 - 2, {size:12, color:"#5f6b7a"});
      var nodes = [];
      FQ.forEach(function(Q, i){
        var y = ty0 + 16 + i * rowH, done = prog > i + .5, yes = done && stop === i, no = done && stop > i, asking = i === curQ && !done && i < 3;
        nodes.push([tx0 + qW / 2, y + rowH * .32]);
        ctx.save(); ctx.fillStyle = asking ? "#fff1d2" : yes ? V3.rgba(FCOL[Q[1]], .14) : "#fff"; C4rr(ctx, tx0, y, qW, rowH * .64, 10); ctx.fill(); ctx.strokeStyle = asking ? "#c26a0c" : yes ? FCOL[Q[1]] : no ? "#b8c2ce" : "#8a95a3"; ctx.lineWidth = asking || yes ? 2.4 : 1.2; ctx.stroke(); ctx.restore();
        wrapT(Q[0], tx0 + qW / 2, y + rowH * .32, qW - 14, no ? "#8a95a3" : "#0f1b2d");
        var bx = tx1 - fW;
        ctx.save(); ctx.fillStyle = yes ? FCOL[Q[1]] : V3.rgba(FCOL[Q[1]], .1); C4rr(ctx, bx, y + rowH * .06, fW, rowH * .52, 8); ctx.fill(); ctx.restore();
        T(c, Q[1].toUpperCase(), bx + fW / 2, y + rowH * .32, {size:mob ? 12.5 : 12, color:yes ? "#fff" : FCOL[Q[1]], weight:800});
        D.arrow(c, tx0 + qW + 3, y + rowH * .32, bx - 3, y + rowH * .32, yes ? FCOL[Q[1]] : "#c9d1db", yes ? 2.6 : 1.4);
        T(c, "oui", (tx0 + qW + bx) / 2, y + rowH * .32 - (mob ? 11 : 22), {size:12, color:yes ? FCOL[Q[1]] : "#a3adba", weight:yes ? 800 : 700});
        D.arrow(c, tx0 + qW / 2, y + rowH * .64 + 2, tx0 + qW / 2, y + rowH - 2, no ? "#2c3a4e" : "#c9d1db", no ? 2.6 : 1.4);
        T(c, "non", tx0 + qW / 2 + 12, y + rowH * .82, {size:12, color:no ? "#2c3a4e" : "#a3adba", align:"left", weight:no ? 800 : 700});
      });
      var ys = ty0 + 16 + 3 * rowH, sOn = stop === 3 && prog > 3.5;
      ctx.save(); ctx.fillStyle = sOn ? FCOL.sel : V3.rgba(FCOL.sel, .1); C4rr(ctx, tx0, ys, qW, rowH * .52, 8); ctx.fill(); ctx.restore();
      T(c, "sinon : SEL", tx0 + qW / 2, ys + rowH * .26, {size:12.5, color:sOn ? "#fff" : FCOL.sel, weight:800});
      nodes.push([tx0 + qW / 2, ys + rowH * .26]);
      /* pion : descend le long des questions, puis file vers la famille */
      var jx = px0 + 11, jy;
      if (prog < stop + .5){ var pi = Math.min(stop, Math.floor(prog)), fr = ease(Math.max(0, (prog - pi - .5) * 2)); jy = pi < 3 && pi < stop ? C4lerp(nodes[pi][1], nodes[pi + 1][1], prog - pi > .5 ? fr : 0) : nodes[pi][1]; }
      else { jy = nodes[stop][1]; }
      V3.ball(ctx, jx, jy, 10, fc);
      ro.set(0, q.fam);
      var sm = ro.el.querySelectorAll("small"), molec = !!q.mol;
      if (sm[1]) sm[1].textContent = q.fam === "acide" ? "Dans l'eau : cation" : molec ? "Élément 1" : "Cation";
      if (sm[2]) sm[2].textContent = q.fam === "acide" ? "Dans l'eau : anion" : molec ? "Élément 2" : "Anion";
      ro.set(1, q.c); ro.set(2, q.a);
      nt.set(FRULE[q.fam] + (q.ex ? " " + q.ex : "") + (molec && q.fam === "oxyde" ? " Ici : une molécule faite de " + q.c + " et " + q.a + "." : " Ici : " + q.c + " + " + q.a + "."), "ok");
      function wrapT(s, x, y, maxW, col){ ctx.save(); ctx.font = "700 12px Mulish, system-ui, sans-serif"; var words = s.split(" "), lines = [], cur = ""; words.forEach(function(w){ var t = cur ? cur + " " + w : w; if (cur && ctx.measureText(t).width > maxW){ lines.push(cur); cur = w; } else cur = t; }); lines.push(cur); ctx.restore(); lines.forEach(function(l, i){ T(c, l, x, y + (i - (lines.length - 1) / 2) * 14, {size:12, color:col}); }); }
    });
    lp.play();
  }
});
function C4rr(ctx, x, y, w, h, r){ ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(x, y, w, h, r); else ctx.rect(x, y, w, h); }
function C4lerp(a, b, t){ return a + (b - a) * t; }

/* ---------- 4 · Produits ménagers et mélanges dangereux ---------- */
var PROD = {
  javel:{n:"Eau de Javel", f:"NaClO (hypochlorite de sodium) dans l'eau", fam:"sel en solution, basique", ph:"≈ 12", col:"#e8e08a", pic:["corrosif","irritant","environnement"], tag:"jav"},
  vin:{n:"Vinaigre blanc", f:"CH₃COOH (acide éthanoïque) ≈ 5-8 %", fam:"acide faible", ph:"≈ 2,5", col:"#f4efe0", pic:[], tag:"acid"},
  wc:{n:"Détartrant WC", f:"HCl (acide chlorhydrique) en solution", fam:"acide fort", ph:"< 1", col:"#bfe3c9", pic:["corrosif","irritant"], tag:"acid"},
  soude:{n:"Déboucheur (soude)", f:"NaOH (hydroxyde de sodium)", fam:"base forte", ph:"≈ 14", col:"#cfd8f0", pic:["corrosif"], tag:"base"},
  nh3:{n:"Ammoniaque ménagère", f:"NH₃ dans l'eau (NH₄OH)", fam:"base", ph:"≈ 11,5", col:"#d9e8f5", pic:["corrosif","irritant","environnement"], tag:"nh3"},
  bic:{n:"Bicarbonate de soude", f:"NaHCO₃ (hydrogénocarbonate de sodium)", fam:"sel (basique faible)", ph:"≈ 8,3", col:"#f5f5f5", pic:[], tag:"bic"},
  sel:{n:"Sel de cuisine", f:"NaCl (chlorure de sodium)", fam:"sel", ph:"7", col:"#fafafa", pic:[], tag:"sel"},
  h2o2:{n:"Eau oxygénée (3 %)", f:"H₂O₂ (peroxyde d'hydrogène)", fam:"oxydant", ph:"≈ 4", col:"#e6f2fb", pic:["irritant"], tag:"ox"}
};
var PICL = {corrosif:"CORROSIF", irritant:"IRRITANT", environnement:"MILIEU AQUATIQUE"};
function mix(a,b){
  var A=PROD[a], B=PROD[b], t=[A.tag,B.tag].sort().join("+");
  if(a===b) return ["ok","Même produit : rien ne se passe."];
  if(t==="acid+jav") return ["bad","DANGER : avec l'acide chlorhydrique, NaClO + 2 HCl → Cl₂ + NaCl + H₂O ; avec le vinaigre (acide plus faible), le dégagement est plus lent mais possible aussi. L'acide libère du dichlore, un gaz jaune-vert toxique. Ne mélange jamais l'eau de Javel avec un détartrant ou un acide."];
  if(t==="jav+nh3") return ["bad","DANGER : l'eau de Javel et l'ammoniaque forment des chloramines, des gaz toxiques et irritants pour les poumons."];
  if(t==="jav+ox") return ["bad","DANGER : réaction vive avec dégagement de dioxygène et risque de projections (mousse corrosive)."];
  if(t==="acid+ox" && (a==="wc"||b==="wc")) return ["warn","L'eau oxygénée peut oxyder l'acide chlorhydrique en dichlore Cl₂ (gaz toxique) : H₂O₂ + 2 HCl → Cl₂ + 2 H₂O. À éviter."];
  if(t==="acid+ox") return ["warn","L'eau oxygénée et le vinaigre forment de l'acide peracétique, corrosif et irritant. À éviter."];
  if(t==="acid+base") return ["warn","Neutralisation : H⁺ + OH⁻ → H₂O, très exothermique avec une base ou un acide forts : chaleur et projections possibles. Jamais dans un flacon fermé."];
  if(t==="acid+bic") return ["ok","Effervescence : le CO₂ se dégage (HCO₃⁻ + H⁺ → H₂O + CO₂). Pas dangereux, mais les deux produits s'annulent : on perd leurs effets nettoyants."];
  if(t==="base+jav") return ["warn","Aucune réaction dangereuse (deux solutions basiques), mais le mélange est très corrosif pour la peau et les yeux."];
  if(t==="base+nh3") return ["warn","Aucune réaction notable, mais deux bases corrosives : le mélange irrite fortement. Inutile et risqué."];
  if(t==="base+ox") return ["warn","L'eau oxygénée se décompose plus vite en milieu basique (dégagement de O₂). À éviter."];
  if(t==="acid+nh3") return ["warn","Neutralisation : NH₃ + H⁺ → NH₄⁺. Dégagement de chaleur et, avec un acide concentré, fumées irritantes de sel d'ammonium. À éviter."];
  if(t==="bic+jav"||t==="bic+nh3") return ["ok","Aucune réaction dangereuse connue à ce niveau."];
  return ["ok","Aucune réaction dangereuse connue à ce niveau pour ce mélange. (On ne mélange tout de même jamais des produits ménagers sans connaître leur composition.)"];
}
SFA.sim({
  id:"c3-c08-menage", ch:"c08", tag:"Vie courante",
  titre:"Étiquettes de la maison : noms usuels, formules et mélanges à ne jamais faire",
  resume:"Associe un nom usuel à sa formule et sa famille, puis teste ce qui se passe si on mélange deux produits.",
  but:"Choisis deux produits ménagers. Lis leur formule, leur famille, leur pH et leurs pictogrammes. Le simulateur annonce si leur mélange est sans danger, déconseillé ou dangereux.",
  aRetenir:"Les noms usuels (soude, javel, vinaigre) correspondent à des formules précises : NaOH, NaClO, CH₃COOH. Connaître la famille (acide, base, sel, oxydant) permet de prévoir les risques. Règle d'or : on ne mélange jamais deux produits ménagers, surtout l'eau de Javel avec un acide ou de l'ammoniaque.",
  piege:"« Naturel » ne veut pas dire sans danger : le vinaigre est un acide, le bicarbonate un sel basique. Et « acide » ne veut pas dire « dangereux » : le vinaigre se mange. La dangerosité dépend de la substance et de sa concentration. Les valeurs de pH sont des ordres de grandeur.",
  build:function(k,S){
    var c = k.canvas(300);
    var lp = k.loop(function(){ k.redraw(); });
    var A = k.select("Produit A", Object.keys(PROD).map(function(i){return [i,PROD[i].n];}), "javel");
    var B = k.select("Produit B", Object.keys(PROD).map(function(i){return [i,PROD[i].n];}), "vin");
    var ro = k.readouts(["Produit A","Produit B","Verdict"]);
    var nt = k.note("","");
    function bottle(x,y,w,h,col,name,pics){
      var g=c.ctx; g.save(); var gr=g.createLinearGradient(x,0,x+w,0); gr.addColorStop(0,CH.lite(col,.35)); gr.addColorStop(.5,col); gr.addColorStop(1,CH.lite(col,.15)); g.fillStyle=gr; g.strokeStyle="#6b7a90"; g.lineWidth=2.5; g.lineJoin="round"; g.beginPath(); g.moveTo(x+w*0.3,y); g.lineTo(x+w*0.7,y); g.lineTo(x+w*0.7,y+h*0.18); g.lineTo(x+w,y+h*0.3); g.lineTo(x+w,y+h); g.lineTo(x,y+h); g.lineTo(x,y+h*0.3); g.lineTo(x+w*0.3,y+h*0.18); g.closePath(); g.fill(); g.stroke(); g.restore();
      pics.forEach(function(p,i){ var cx=x+w/2, cy=y+h*0.52+i*22, g2=c.ctx; g2.save(); g2.translate(cx,cy); g2.rotate(Math.PI/4); g2.strokeStyle=P.red; g2.lineWidth=2; g2.fillStyle="#fff"; g2.fillRect(-9,-9,18,18); g2.strokeRect(-9,-9,18,18); g2.restore(); T(c,p==="corrosif"?"C":(p==="irritant"?"!":"~"),cx,cy,{size:12,color:P.red}); });
    }
    k.draw(function(){
      c.clear(); CH.bg(c); var tt=Date.now()/1000, W=c.W,H=c.H, a=PROD[A.value], b=PROD[B.value], v=mix(A.value,B.value), colV=v[0]==="bad"?P.red:(v[0]==="warn"?P.amber:P.green);
      var bw=Math.min(80,W*0.22), bh=H*0.58, by=34;
      bottle(W*0.1,by,bw,bh,a.col,a.n,a.pic); bottle(W*0.9-bw,by,bw,bh,b.col,b.n,b.pic);
      T(c,a.n,W*0.1+bw/2,by-14,{size:12,color:P.ink}); T(c,b.n,W*0.9-bw/2,by-14,{size:12,color:P.ink});
      T(c,"+",W/2,by+bh*0.62,{size:30,color:P.grey});
      if(A.value!==B.value){ var cloud=v[0]==="bad"?"rgba(190,200,60,":(v[0]==="warn"?"rgba(240,150,40,":null);
        if(cloud) for(var q=0;q<9;q++){ var ph=((tt*0.45+q/9)%1); var cx2=W/2+Math.sin(q*2.3+tt)*18*ph+((q%3)-1)*8, cy2=by+bh*0.4-ph*bh*0.7; var rad=8+ph*16; var gg=c.ctx.createRadialGradient(cx2,cy2,0,cx2,cy2,rad); gg.addColorStop(0,cloud+(0.55*(1-ph)).toFixed(2)+")"); gg.addColorStop(1,cloud+"0)"); c.ctx.fillStyle=gg; c.ctx.beginPath(); c.ctx.arc(cx2,cy2,rad,0,6.3); c.ctx.fill(); }
        if(v[0]==="bad") D.label(c,"gaz toxique",W/2,by+bh*0.62-26,{size:10.5,color:P.red}); }
      rr(c,12,H-74,W-24,60,v[0]==="bad"?"#fdecea":(v[0]==="warn"?"#fff4e0":"#e8f6ee"),colV,2,10);
      T(c,v[0]==="bad"?"DANGER : ne jamais mélanger":(v[0]==="warn"?"À éviter":"Pas de danger notable"),W/2,H-44,{size:15,color:colV});
      ro.set(0,a.f.split(" (")[0]); ro.set(1,b.f.split(" (")[0]); ro.set(2,v[0]==="bad"?"dangereux":(v[0]==="warn"?"déconseillé":"sans danger notable"));
      function card(p){ return "<b>"+p.n+"</b> : "+p.f+" · "+p.fam+" · pH "+p.ph+" · pictogrammes : "+(p.pic.length?p.pic.map(function(x){return PICL[x];}).join(", "):"aucun"); }
      nt.set(card(a)+"<br>"+card(b)+"<br><b>Mélange :</b> "+v[1], v[0]==="bad"?"bad":(v[0]==="warn"?"warn":"ok"));
    });
    lp.play();
  }
});
})();
