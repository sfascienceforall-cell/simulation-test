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
/* Chimie 4e · chapitre 3 · Masse molaire et calculs de masse */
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
/* C4V : palette des éléments et entités dessinées (lot I, vague 6, 25/12/2026) ; même bloc dans sims-02, 03, 05 et 06, le premier chargé sert */
window.C4V = window.C4V || (function(){
  var X = {};
  /* une seule palette pour tout le lot : C anthracite, H gris clair, O rouge, N bleu, S ocre, Cu cuivre, métaux gris-bleu */
  X.COL = {H:"#d5dbe3", C:"#3b4656", N:"#2f56b3", O:"#d6392f", S:"#c9a227", Cu:"#c8743a", Ca:"#7f8fa6", Fe:"#7f8fa6", Al:"#7f8fa6", Mg:"#7f8fa6", Zn:"#7f8fa6", Pb:"#7f8fa6", Ba:"#7f8fa6", Na:"#8e5bd0", K:"#8e5bd0", Li:"#8e5bd0", Cl:"#3aa36b", F:"#3aa36b", Br:"#a0522d", I:"#6a3d9a", P:"#e08a1e", Au:"#d4a62a", Ag:"#b8c2cc", Mn:"#7f8fa6", Cr:"#7f8fa6"};
  /* réactif limitant : ambre foncé (le rouge reste à l'oxygène) */
  X.LIM = "#b45309";
  /* mode studio (fond nuit) : couleurs dessinées telles quelles, l'hydrogène reste clair et le carbone gris */
  X.NCOL = {H:"#dfe6ef", C:"#8a97aa", N:"#6f95e8", O:"#ff6b5e", Cl:"#5fd39a", S:"#f0cf55", Na:"#b48cf0", Ca:"#a9b8cc", Fe:"#a9b8cc", Al:"#a9b8cc", Mg:"#a9b8cc", Zn:"#a9b8cc", Cu:"#e59a62"};
  X.RAD = {H:0.62, C:0.9, N:0.9, O:0.9, Cl:1.08, S:1.05, Na:1.15, Mg:1.1, Ca:1.15, Fe:1.08, Al:1.05, Zn:1.05, Cu:1.05};
  var HEX = (function(){ var p = [], a = 1.75, i, j; for (i = -5; i <= 5; i++) for (j = -5; j <= 5; j++){ var x = a * (i + j / 2), y = a * j * Math.sqrt(3) / 2; p.push([x, y, Math.hypot(x, y), Math.atan2(y, x)]); } p.sort(function(u, v){ return u[2] - v[2] || u[3] - v[3]; }); return p; })();
  var HAND = {
    H2:[[-0.5, 0, "H"], [0.5, 0, "H"]], O2:[[-0.75, 0, "O"], [0.75, 0, "O"]], N2:[[-0.75, 0, "N"], [0.75, 0, "N"]], Cl2:[[-0.9, 0, "Cl"], [0.9, 0, "Cl"]],
    H2O:[[0, -0.15, "O"], [-0.8, 0.5, "H"], [0.8, 0.5, "H"]], CO2:[[-1.45, 0, "O"], [0, 0, "C"], [1.45, 0, "O"]], HCl:[[-0.45, 0, "Cl"], [0.85, 0, "H"]],
    NH3:[[0, -0.1, "N"], [-0.9, 0.55, "H"], [0.9, 0.55, "H"], [0, -1.05, "H"]], CH4:[[0, 0, "C"], [-0.95, -0.6, "H"], [0.95, -0.6, "H"], [-0.95, 0.6, "H"], [0.95, 0.6, "H"]],
    MgO:[[-0.8, 0, "Mg"], [0.95, 0, "O"]], CaO:[[-0.8, 0, "Ca"], [1, 0, "O"]], FeS:[[-0.85, 0, "Fe"], [1, 0, "S"]],
    C3H8:[[-1.55, 0.25, "C"], [0, -0.25, "C"], [1.55, 0.25, "C"], [-2.5, -0.35, "H"], [-1.9, 1.2, "H"], [-1.2, -0.7, "H"], [0, -1.3, "H"], [0.45, 0.65, "H"], [1.9, 1.2, "H"], [2.5, -0.35, "H"], [1.2, -0.7, "H"]]
  };
  /* liste d'atomes [dx, dy, élément] en unités du rayon de base */
  X.glyph = function(f){
    if (HAND[f]) return HAND[f];
    var c = C4.parse(f); if (!c) return [[0, 0, "C"]];
    var heavy = [], hs = [];
    Object.keys(c).forEach(function(e){ for (var i = 0; i < c[e]; i++) (e === "H" ? hs : heavy).push(e); });
    heavy.sort(function(a, b){ return (c[a] - c[b]) || (a < b ? -1 : 1); });
    return heavy.concat(hs).map(function(e, i){ var p = HEX[i]; return [p[0], p[1], e]; });
  };
  X.size = function(f){ var g = X.glyph(f), m = 0; g.forEach(function(a){ m = Math.max(m, Math.abs(a[0]) + (X.RAD[a[2]] || 1), Math.abs(a[1]) + (X.RAD[a[2]] || 1)); }); return m; };
  X.col = function(D, ctx, el){ var col = X.COL[el] || "#8a95a3"; return D.dk(ctx) ? X.NCOL[el] || col : col; };
  function balls(ctx, D, pts, r){
    var dk = D.dk(ctx);
    function one(p){ var rr = r * (X.RAD[p[2]] || 1) * (p[3] || 1); D.ball(ctx, p[0], p[1], rr, X.col(D, ctx, p[2])); if (p[2] === "H" && !dk){ ctx.strokeStyle = "rgba(19,35,58,.30)"; ctx.lineWidth = 0.8; ctx.beginPath(); ctx.arc(p[0], p[1], rr, 0, 6.2832); ctx.stroke(); } }
    if (dk) D.raw(ctx, function(){ pts.forEach(one); }); else pts.forEach(one);
  }
  X.draw = function(ctx, D, f, x, y, r, rot){
    var g = X.glyph(f), cs = Math.cos(rot || 0), sn = Math.sin(rot || 0);
    var pts = g.map(function(a){ return [x + (a[0] * cs - a[1] * sn) * r, y + (a[0] * sn + a[1] * cs) * r, a[2]]; });
    pts.sort(function(a, b){ return (a[2] === "H") - (b[2] === "H"); });
    balls(ctx, D, pts, r);
  };
  /* la même entité qui tourne en 3D autour d'un axe vertical (projection, profondeur) */
  X.draw3d = function(ctx, D, f, x, y, r, ang, tilt){
    var g = f === "NaCl" ? [[-0.95, 0, "Na", 0.62], [0.9, 0, "Cl", 1.18]] : X.glyph(f), ca = Math.cos(ang), sa = Math.sin(ang), ct = Math.cos(tilt || 0.35), st = Math.sin(tilt || 0.35), sz = X.size(f);
    var pts = g.map(function(a){ var px = a[0] * ca, pz = a[0] * sa, py = a[1]; var y2 = py * ct - pz * st, z2 = py * st + pz * ct; var k = (1 + 0.18 * z2 / sz) * (a[3] || 1); return [x + px * r * k / (a[3] || 1), y + y2 * r * k / (a[3] || 1), a[2], k, z2]; });
    pts.sort(function(a, b){ return a[4] - b[4]; });
    balls(ctx, D, pts, r);
  };
  /* formule pour LABC.T : indices en « _{n} » */
  X.f = function(t){ return String(t).replace(/[.•∙]/g, "·").replace(/([A-Za-z)])(\d+)/g, "$1_{$2}"); };
  X.term = function(co, f){ return (co > 1 ? co + " " : "") + X.f(f); };
  /* arrondi à n chiffres significatifs (pour calculer l'affichage à partir des valeurs affichées) */
  X.r3 = function(x, n){ return x === 0 ? 0 : Number(x.toPrecision(n || 3)); };
  X.rd = function(x, d){ var p = Math.pow(10, d); return Math.round(x * p + (x >= 0 ? 1e-9 : -1e-9)) / p; };
  X.fx = function(x, d){ return (x < 0 ? "−" : "") + Math.abs(x).toFixed(d).replace(".", ","); };
  X.grp = function(v){ return String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, " "); };
  return X;
})();
/* ---------- c4-c03-calculateur : on pèse l'échantillon, n = m / M (refonte lot I, vague 6, v2 du 25/12/2026) ---------- */
SFA.sim({
  id:"c4-c03-calculateur", ch:"c03", tag:"Classique",
  titre:"Le calculateur de masse molaire",
  resume:"Une spatule verse la substance sur la balance : la masse s'affiche, la masse molaire se calcule atome par atome à partir de la formule (même avec parenthèses ou hydrate), et n = m / M donne la quantité de matière pesée.",
  but:"Regarde la spatule verser la poudre dans la coupelle : la balance affiche m, la formule donne M (somme des masses molaires atomiques de tous les atomes), et n = m / M s'affiche en grand. À masse égale, compare les quantités de matière. Choisis un exemple ou tape ta formule (Ca(OH)2, Al2(SO4)3, CuSO4.5H2O…), règle la masse au curseur, glisse la coupelle vers le haut ou le bas pour ajouter ou retirer de la poudre, ou touche le pot pour une spatule de plus.",
  aRetenir:"M = somme des masses molaires atomiques de tous les atomes de la formule (en g/mol). Un indice multiplie l'atome ; un indice après une parenthèse multiplie tout le groupe. Puis n = m / M.",
  piege:"Dans Ca(OH)₂ il y a 2 O et 2 H : l'indice 2 s'applique au groupe entier. Dans un hydrate, le point « · » ajoute la masse de l'eau : CuSO₄·5H₂O.",
  build:function(k, S){
    var D = LABC, V = C4V, NA = 6.02e23, CAPA = 200, CM = "#1f7a4d", CMM = "#1a5fa8";
    var c = k.canvas(560, {studio:true}), G = {rows:3, brace:true};
    /* lignes d'éléments : 21 px, resserrées au-delà de 5 lignes pour rester sous 620 px */
    function rowPx(n){ return n <= 5 ? 21 : Math.max(14, 105 / n); }
    function layout(w){ return Math.round(90 + (w < 520 ? 270 : 266) + 10 + 58 + (G.brace ? 26 : 0) + 30 + G.rows * rowPx(G.rows) + 12 + 10); }
    /* texte sur plusieurs lignes s'il dépasse la largeur ; renvoie le nombre de lignes */
    function wrapT(ctx, t, x, y, w, lh, o){ var ls = [""], ws = t.split(" "); ws.forEach(function(q){ var a = ls[ls.length - 1], b = a ? a + " " + q : q; if (a && D.tw(ctx, b, o.s, o.w) > w) ls.push(q); else ls[ls.length - 1] = b; }); ls.forEach(function(l, j){ D.T(ctx, l, x, y + j * lh, o); }); return ls.length; }
    D.adapt(c, function(w){ return layout(w); });
    function stop(){ demo.stop(); }
    var EX = [["Ca(OH)2","Ca(OH)₂ — hydroxyde de calcium"],["Al2(SO4)3","Al₂(SO₄)₃ — sulfate d'aluminium"],["C6H12O6","C₆H₁₂O₆ — glucose"],["CuSO4.5H2O","CuSO₄·5H₂O — sulfate de cuivre(II) pentahydraté"],["(NH4)2SO4","(NH₄)₂SO₄ — sulfate d'ammonium"],["NaHCO3","NaHCO₃ — hydrogénocarbonate de sodium"],["Ca3(PO4)2","Ca₃(PO₄)₂ — phosphate de calcium"]];
    var ex = k.select("Exemples", EX, "Ca(OH)2", function(v){ stop(); st.trip = null; f.set(v); st.disp = m.value; });
    var f = k.input("Formule", "Ca(OH)2", function(){ stop(); st.disp = m.value; st.trip = null; });
    var m = k.slider("Masse de l'échantillon", 0, CAPA, 1, 37, "g", function(){ stop(); st.trip = null; st.disp = m.value; });
    var demo = D.demo(k, function(){ st.di = 0; st.trip = null; f.set(DEMO[0]); ex.set(DEMO[0]); m.set(37); st.disp = 37; st.cyc = 0; st.cmp = [DEMO[0]]; });
    var ro = k.readouts(["Masse molaire M", "n = m / M", "N entités"]);
    var nt = k.note("", "");
    var DEMO = ["Ca(OH)2", "C6H12O6", "CuSO4.5H2O", "NaHCO3"];
    /* à l'ouverture : 37 g de Ca(OH)₂ déjà pesés ; la démo verse ensuite la même masse des autres substances */
    var st = {disp:37, cyc:0, di:0, trip:null, T:0, drag:null, hint:true, cmp:["Ca(OH)2"]};
    function vals(fm, md){ var cmp = C4.parse(fm); if (!cmp) return null; var Mr = V.rd(C4.M(fm), 1), mr = V.rd(md, 2), n = mr / Mr; return {cmp:cmp, M:Mr, m:mr, n:n, N:n * NA}; }
    /* n avec 3 chiffres significatifs ; N se calcule avec n non arrondi */
    function sig3(x){ if (!(x > 0)) return "0"; if (x < 9.995e-4) return C4.sciU(x, 2); var e = Math.floor(Math.log10(Number(x.toPrecision(3)))); return V.fx(Number(x.toPrecision(3)), Math.max(0, 2 - e)); }
    function powder(fm){ var s = String(fm); return /Cu/.test(s) && /H2O/.test(s) ? ["#6db3ef", "#2f7fd1"] : /Cu/.test(s) ? ["#b9c7d4", "#7f93a5"] : /Fe/.test(s) ? ["#d39a68", "#94603a"] : ["#ffffff", "#d3d9e1"]; }
    function trip(from, to, dur){ st.trip = {u:0, from:from, to:to, dur:dur || 2.6}; }
    c.pointer(function(type, p){
      var onJar = G.jar && p.x > G.jar[0] && p.x < G.jar[0] + G.jar[2] && p.y > G.jar[1] && p.y < G.jar[1] + G.jar[3];
      var onPan = G.pan && Math.abs(p.x - G.pan[0]) < G.pan[2] && p.y > G.pan[1] - 80 && p.y < G.pan[1] + 30;
      if (type === "move"){ c.cv.style.cursor = st.drag ? "ns-resize" : onJar ? "pointer" : onPan ? "ns-resize" : "default"; return; }
      if (type === "down" && onJar){ stop(); st.hint = false; var to = Math.min(CAPA, m.value + 5); trip(st.disp, to, 2.2); m.set(to); return; }
      if (type === "down" && onPan){ stop(); st.hint = false; st.trip = null; st.drag = {y:p.y, m:m.value}; }
      if (type === "drag" && st.drag){ var v = Math.round(D.clamp(st.drag.m - (p.y - st.drag.y) * 0.6, 0, CAPA)); m.set(v); st.disp = v; k.redraw(); }
      if (type === "up") st.drag = null;
    });
    /* annotation du « à retenir » : accolade sous le groupe entre parenthèses ou sous l'eau d'hydratation */
    function groupNote(fm){
      var s = String(fm).replace(/[.•∙]/g, "·"), hy = s.indexOf("·");
      if (hy > 0){ var w = s.slice(hy + 1), mw = /^(\d*)(.*)$/.exec(w), kk = mw[1] ? +mw[1] : 1, Mw = C4.M(mw[2]);
        return {a:s.slice(0, hy), b:s, txt:"+ " + (kk > 1 ? kk + " " : "") + V.f(mw[2]) + " = + " + S.fmt(kk * Mw, 1) + " g/mol"}; }
      var g = /\(([^()]+)\)(\d+)/.exec(s); if (!g) return null;
      var inner = C4.parse(g[1]), nn = +g[2]; if (!inner) return null;
      var parts = Object.keys(inner).map(function(el){ return (inner[el] * nn) + " " + el; });
      return {a:s.slice(0, g.index), b:s.slice(0, g.index + g[0].length), txt:"× " + nn + " → " + (parts.length > 1 ? parts.slice(0, -1).join(", ") + " et " + parts[parts.length - 1] : parts[0])};
    }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 520, dk = D.dk(ctx), i;
      var v = vals(f.value, st.disp), md = st.disp, pouring = !!(st.trip && st.trip.u > 0.2 && st.trip.u < 0.85);
      var nEl = v ? Object.keys(v.cmp).length : 0, gn = v ? groupNote(f.value) : null, rows = Math.max(1, nEl > 4 && !mob ? Math.ceil(nEl / 2) : nEl);
      if (rows !== G.rows || !!gn !== G.brace){ G.rows = rows; G.brace = !!gn; c.resize(); return; }
      c.clear(); D.bg(ctx, W, H, 24);
      /* ---- carte du haut : n = m / M ---- */
      var hh = 70; D.card(ctx, 10, 10, W - 20, hh);
      if (!v){ var ht = "respecte les majuscules (Ca, pas CA) et les parenthèses", h2 = D.tw(ctx, ht, 13, 600) > W - 52; D.T(ctx, "formule non reconnue", 26, h2 ? 30 : 36, {s:mob ? 21 : 24, w:800, c:D.RED, a:"left"}); wrapT(ctx, ht, 26, h2 ? 52 : 62, W - 52, 16, {s:13, w:600, c:D.MUT, a:"left"}); }
      else if (md < 0.005){ D.T(ctx, "M = " + S.fmt(v.M, 1) + " g/mol", 26, 36, {s:mob ? 23 : 26, w:800, c:CMM, a:"left"}); D.T(ctx, "coupelle vide : on verse l'échantillon…", 26, 62, {s:13, w:600, c:D.MUT, a:"left"}); }
      else {
        D.T(ctx, "n = m / M = " + sig3(v.n) + " mol", 26, 36, {s:mob ? 23 : 26, w:800, c:D.INK, a:"left"});
        var x = 26; x += D.T(ctx, V.fx(v.m, 2) + " g", x, 62, {s:15, w:800, c:CM, a:"left"}); x += D.T(ctx, "  ÷  ", x, 62, {s:15, w:800, c:D.MUT, a:"left"}); x += D.T(ctx, S.fmt(v.M, 1) + " g/mol", x, 62, {s:15, w:800, c:CMM, a:"left"});
        var nTxt = "  ·  N = " + C4.sciU(v.N, 2); if (x + D.tw(ctx, nTxt, 13, 600) < W - 24) D.T(ctx, nTxt, x, 62, {s:13, w:600, c:D.MUT, a:"left"});
      }
      /* ---- scène : balance de précision ---- */
      var sy = 90, sh = mob ? 270 : 266; D.card(ctx, 10, sy, W - 20, sh, {fill:"rgba(255,255,255,.92)"});
      var bench = sy + sh - 18;
      ctx.fillStyle = dk ? "rgba(120,150,190,.10)" : D.lin(ctx, 0, bench, 0, sy + sh, [[0, "#e4e8ee"], [1, "#d5dbe3"]]); ctx.fillRect(11, bench, W - 22, sy + sh - bench - 1);
      D.line(ctx, [[11, bench], [W - 11, bench]], dk ? "rgba(160,190,230,.25)" : "#c3cbd6", 1.2);
      var jw = mob ? 62 : 70, jh = mob ? 88 : 96, bw = Math.min(372, W - 24 - jw - 34), bcx = W - 16 - bw / 2, bx = bcx - bw / 2, bh = 92, by = bench - bh;
      /* corps : dessus net, face avant légèrement bombée */
      D.shadow(ctx, bcx, bench + 2, bw * 0.55, 7, 0.28);
      ctx.fillStyle = D.lin(ctx, 0, by, 0, by + 18, [[0, "#f7f9fb"], [1, "#e1e6ec"]]); ctx.beginPath(); ctx.moveTo(bx + 14, by); ctx.lineTo(bx + bw - 14, by); ctx.lineTo(bx + bw, by + 18); ctx.lineTo(bx, by + 18); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "rgba(19,35,58,.12)"; ctx.lineWidth = 1; ctx.stroke();
      D.box(ctx, bx, by + 18, bw, bh - 18, "#e9edf2", 7);
      var lw = Math.min(172, bw * 0.52), lh = 38, lx = bcx - lw / 2 - bw * 0.1, ly = by + 18 + (bh - 18 - lh) / 2;
      D.lcd(ctx, lx, ly, lw, lh, V.fx(md, 2) + " g", mob ? 21 : 24);
      var btx = lx + lw + 12;
      [["TARE", D.BLUE], ["I/O", "#5f6b7a"]].forEach(function(b, j){ var bxx = btx + j * 46; if (bxx + 40 > bx + bw - 8) return; D.box(ctx, bxx, ly + 7, 40, 24, j ? "#cfd6df" : "#d9e6f5", 6); D.T(ctx, b[0], bxx + 20, ly + 19.5, {s:12, w:800, c:b[1]}); });
      /* plateau et nacelle (ouverture visible) */
      var pr = bw * 0.36, panY = by - 9;
      ctx.fillStyle = D.lin(ctx, bcx - 7, 0, bcx + 7, 0, [[0, "#8a95a3"], [0.5, "#dfe4ea"], [1, "#7d8796"]]); ctx.fillRect(bcx - 7, panY, 14, by - panY + 2);
      ctx.fillStyle = D.lin(ctx, bcx - pr, 0, bcx + pr, 0, [[0, "#9aa4b1"], [0.4, "#f2f4f7"], [1, "#8b95a2"]]); ctx.beginPath(); ctx.ellipse(bcx, panY, pr, 9, 0, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "rgba(19,35,58,.25)"; ctx.lineWidth = 1; ctx.stroke();
      var cw = pr * 1.3, ch = 24, cy0 = panY - 3, ctop = cy0 - ch; G.pan = [bcx, panY, pr + 10];
      ctx.fillStyle = dk ? "rgba(120,160,210,.55)" : D.lin(ctx, bcx - cw / 2, 0, bcx + cw / 2, 0, [[0, "#b9cde3"], [0.5, "#dce8f4"], [1, "#b3c7de"]]);
      ctx.beginPath(); ctx.moveTo(bcx - cw / 2, ctop); ctx.lineTo(bcx - cw * 0.38, cy0); ctx.lineTo(bcx + cw * 0.38, cy0); ctx.lineTo(bcx + cw / 2, ctop); ctx.closePath(); ctx.fill(); ctx.strokeStyle = "rgba(19,35,58,.3)"; ctx.stroke();
      ctx.fillStyle = dk ? "rgba(60,90,130,.6)" : "#a9bfd6"; ctx.beginPath(); ctx.ellipse(bcx, ctop, cw / 2, 6, 0, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "rgba(19,35,58,.3)"; ctx.stroke();
      /* tas de poudre : hauteur ∝ racine cubique de m */
      var pc = powder(f.value), hw = md > 0 ? cw * (0.2 + 0.62 * Math.cbrt(md / CAPA)) : 0, hhp = md > 0 ? 6 + 46 * Math.cbrt(md / CAPA) : 0;
      if (md > 0.05) D.raw(ctx, function(){
        ctx.save(); ctx.beginPath(); ctx.rect(bcx - cw, ctop - 80, cw * 2, 80 + 2); ctx.clip();
        ctx.fillStyle = D.lin(ctx, 0, ctop - hhp, 0, ctop + 3, [[0, pc[0]], [1, pc[1]]]);
        ctx.beginPath(); ctx.moveTo(bcx - hw / 2, ctop + 1); ctx.quadraticCurveTo(bcx - hw * 0.18, ctop - hhp * 1.2, bcx, ctop - hhp); ctx.quadraticCurveTo(bcx + hw * 0.2, ctop - hhp * 1.15, bcx + hw / 2, ctop + 1); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = "rgba(19,35,58,.2)"; ctx.lineWidth = 1; ctx.stroke();
        var rg = C4.rnd(5); ctx.fillStyle = "rgba(19,35,58,.13)"; for (var i2 = 0; i2 < 20; i2++){ var u = rg() * 2 - 1, gx = bcx + u * hw * 0.42, gy = ctop - rg() * hhp * (1 - Math.abs(u)) * 0.9; ctx.fillRect(gx, gy, 1.5, 1.5); }
        ctx.restore(); });
      /* pot : étiquette avec la formule, toujours */
      var jx = 20, jy = bench - jh; G.jar = [jx - 4, jy - 16, jw + 8, jh + 20];
      D.shadow(ctx, jx + jw / 2, bench + 1, jw * 0.6, 4, 0.22);
      ctx.save(); D.rr(ctx, jx, jy, jw, jh, 9); ctx.clip();
      ctx.fillStyle = dk ? "rgba(160,190,230,.08)" : "rgba(240,246,252,.75)"; ctx.fillRect(jx, jy, jw, jh);
      D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, 0, jy + jh * 0.38, 0, jy + jh, [[0, pc[0]], [1, pc[1]]]); ctx.fillRect(jx, jy + jh * 0.38, jw, jh * 0.62); });
      ctx.restore();
      ctx.strokeStyle = "#7d8da3"; ctx.lineWidth = 1.6; D.rr(ctx, jx, jy, jw, jh, 9); ctx.stroke();
      ctx.fillStyle = D.lin(ctx, 0, jy - 13, 0, jy, [[0, "#3b4a5e"], [1, "#24303f"]]); D.rr(ctx, jx - 2, jy - 13, jw + 4, 14, 4); ctx.fill();
      var raw = v ? String(f.value).replace(/[.•∙]/g, "·") : "?", one = V.f(raw), lines = [one], fsz = 12.5;
      while (fsz > 11 && D.tw(ctx, one, fsz, 800) > jw - 10) fsz -= 0.5;
      if (D.tw(ctx, one, fsz, 800) > jw - 10){ var pO = raw.indexOf("("), pE = /\)\d*/.exec(raw), cut = raw.indexOf("·") > 0 ? raw.indexOf("·") + 1 : pO > 0 ? pO : pE && pE.index + pE[0].length < raw.length ? pE.index + pE[0].length : Math.ceil(raw.length / 2); if (raw.indexOf("·") < 0 && pO < 0) while (cut < raw.length && /[a-z0-9)]/.test(raw[cut])) cut++; lines = [V.f(raw.slice(0, cut)), V.f(raw.slice(cut))]; fsz = 12; while (fsz > 11 && Math.max(D.tw(ctx, lines[0], fsz, 800), D.tw(ctx, lines[1], fsz, 800)) > jw - 10) fsz -= 0.5; }
      /* formule très longue : on coupe entre deux éléments, sur autant de lignes qu'il faut */
      if (lines.some(function(t){ return D.tw(ctx, t, fsz, 800) > jw - 8; })){ var tk = raw.match(/\([^()]*\)\d*|·?\d*[A-Z][a-z]?\d*|./g) || [raw]; lines = [""]; fsz = 11; tk.forEach(function(q){ var L0 = lines[lines.length - 1]; if (L0 && D.tw(ctx, V.f(L0 + q), fsz, 800) > jw - 10) lines.push(q); else lines[lines.length - 1] = L0 + q; }); lines = lines.map(V.f); }
      var lbH = lines.length * (fsz + 5) + 6, lbY = jy + jh * 0.5 - lbH / 2 + 6;
      ctx.fillStyle = dk ? "rgba(30,44,66,.95)" : "#ffffff"; D.rr(ctx, jx + 4, lbY, jw - 8, lbH, 3); ctx.fill(); ctx.strokeStyle = "rgba(19,35,58,.15)"; ctx.lineWidth = 1; ctx.stroke();
      lines.forEach(function(t, j){ D.T(ctx, t, jx + jw / 2, lbY + 3 + (fsz + 5) * (j + 0.5) + 1, {s:fsz, w:800, c:D.INK}); });
      /* même masse : carte en haut à gauche, au-dessus du pot ; les quantités sont recalculées pour la masse choisie */
      var names = st.cmp.slice(); if (v && md > 0.05 && names.indexOf(f.value) < 0) names.push(f.value);
      var cardOn = names.length >= 2, cfs = W < 430 ? 12 : 13, cx0 = 22, cy0 = sy + 12, cw0 = 0, ch0 = 0;
      if (cardOn){ var nmw = 0; names.forEach(function(q){ nmw = Math.max(nmw, D.tw(ctx, V.f(String(q).replace(/[.•∙]/g, "·")), cfs, 800)); });
        var nqw = 0; names.forEach(function(q){ nqw = Math.max(nqw, D.tw(ctx, sig3(m.value / C4.M(q)) + " mol", cfs, 800)); });
        cw0 = Math.max(D.tw(ctx, "même masse : " + S.fmt(m.value, 0) + " g", cfs, 800) + 20, nmw + nqw + 30); ch0 = 26 + names.length * 19; }
      /* spatule : manche à gauche, cuilleron à droite ; elle reste hors de la carte (au repos, en route et en versant) */
      var TR = -0.12, rest = [jx + jw + 30, jy - 30], dip = [jx + jw * 0.62, jy + jh * 0.3], pour = [Math.max(bcx - 6, cardOn ? cx0 + cw0 + 82 : 0), ctop - hhp - 34], sp = rest, tilt = TR, isPour = false;
      var ctl = [pour[0], Math.max(dip[1] - 30, cy0 + ch0 + 50)];
      if (st.trip){ var u2 = st.trip.u;
        if (u2 < 0.1) sp = [D.lerp(rest[0], dip[0], D.ease(u2 / 0.1)), D.lerp(rest[1], dip[1], D.ease(u2 / 0.1))];
        else if (u2 < 0.19){ var w2 = D.ease((u2 - 0.1) / 0.09); sp = C4.bez(dip, ctl, pour, w2); tilt = D.lerp(TR, 0.2, w2); }
        else if (u2 < 0.85){ sp = pour; tilt = 0.2 - 0.65 * D.ease((u2 - 0.19) / 0.08); isPour = true; }
        else { var w3 = D.ease((u2 - 0.85) / 0.15); sp = [D.lerp(pour[0], rest[0], w3), D.lerp(pour[1], rest[1], w3)]; tilt = D.lerp(-0.45, TR, w3); } }
      if (cardOn){
        D.card(ctx, cx0, cy0, cw0, ch0, {r:8});
        D.T(ctx, "même masse : " + S.fmt(m.value, 0) + " g", cx0 + 10, cy0 + 14, {s:cfs, w:800, c:D.MUT, a:"left"});
        names.forEach(function(q, j){ var yy = cy0 + 33 + j * 19, on = q === f.value, nq = m.value / C4.M(q), wait = on && md < m.value - 0.005;
          D.T(ctx, V.f(String(q).replace(/[.•∙]/g, "·")), cx0 + 10, yy, {s:cfs, w:on ? 800 : 700, c:on ? D.INK : D.MUT, a:"left"});
          D.T(ctx, wait ? "…" : sig3(nq) + " mol", cx0 + cw0 - 10, yy, {s:cfs, w:800, c:on ? D.INK : D.MUT, a:"right"}); });
      } else D.T(ctx, "balance de précision", 24, sy + 17, {s:13, w:800, c:D.MUT, a:"left"});
      ctx.save(); ctx.translate(sp[0], sp[1]); ctx.rotate(tilt);
      ctx.fillStyle = D.lin(ctx, 0, -2, 0, 2, [[0, "#e7ebf0"], [1, "#8a95a3"]]); D.rr(ctx, -80, -2.2, 74, 4.4, 2); ctx.fill();
      ctx.fillStyle = D.lin(ctx, 0, 0, 16, 0, [[0, "#eef1f5"], [1, "#9aa4b1"]]); ctx.beginPath(); ctx.ellipse(2, 0, 11, 5.5, 0, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "rgba(19,35,58,.35)"; ctx.lineWidth = 1; ctx.stroke();
      if (st.trip && st.trip.u > 0.08 && st.trip.u < 0.8){ D.raw(ctx, function(){ ctx.fillStyle = pc[1]; ctx.beginPath(); ctx.ellipse(2, -2, 8, 3.2, 0, 0, 6.2832); ctx.fill(); }); }
      ctx.restore();
      if (isPour){ var tipX = sp[0] + 12, tipY = sp[1] + 5, apY = ctop - hhp + 2;
        D.raw(ctx, function(){ for (var g2 = 0; g2 < 14; g2++){ var fr = (st.T * 2.2 + g2 / 14) % 1, gx2 = D.lerp(tipX, bcx, fr * fr) + Math.sin(g2 * 3.1) * 2.5, gy2 = tipY + fr * (apY - tipY); ctx.fillStyle = pc[1]; ctx.beginPath(); ctx.arc(gx2, gy2, 1.7, 0, 6.2832); ctx.fill(); } }); }
      if (st.hint && !demo.on) D.T(ctx, mob ? "↕ glisse la coupelle · touche le pot" : "↕ glisse la coupelle · touche le pot : + 5 g", bcx, bench + 10, {s:12, w:700, c:D.MUT});
      /* ---- carte du bas : M atome par atome ---- */
      var y3 = sy + sh + 10, h3 = H - y3 - 10; D.card(ctx, 10, y3, W - 20, h3);
      if (!v){ wrapT(ctx, "Éléments connus : H, C, N, O, Na, Mg, Al, P, S, Cl, K, Ca, Fe, Cu, Zn…", 24, y3 + 26, W - 48, 18, {s:13, w:700, c:D.MUT, a:"left"});
        ro.set(0, "—"); ro.set(1, "—"); ro.set(2, "—"); nt.set("Formule non reconnue. Respecte les majuscules (Ca, pas CA) et utilise des parenthèses ( ). Éléments connus : H, Li, C, N, O, F, Na, Mg, Al, P, S, Cl, K, Ca, Cr, Mn, Fe, Cu, Zn, Br, Ag, I, Ba, Au, Pb.", "warn"); return; }
      var els = Object.keys(v.cmp), x0 = 24, wbar = W - 48, fsF = mob ? 22 : 24; while (fsF > 14 && D.tw(ctx, V.f(raw), fsF, 800) + D.tw(ctx, "M = " + S.fmt(v.M, 1) + " g/mol", mob ? 18 : 20, 800) + 62 > W) fsF -= 0.5;
      D.T(ctx, V.f(raw), x0, y3 + 26, {s:fsF, w:800, c:D.INK, a:"left"});
      D.T(ctx, "M = " + S.fmt(v.M, 1) + " g/mol", W - 24, y3 + 26, {s:mob ? 18 : 20, w:800, c:CMM, a:"right"});
      var yb = y3 + 50;
      if (gn){
        var xa = x0 + D.tw(ctx, V.f(gn.a), fsF, 800), xb = x0 + D.tw(ctx, V.f(gn.b), fsF, 800), yy0 = y3 + 40;
        ctx.strokeStyle = "#a85f0a"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(xa + 1, yy0); ctx.quadraticCurveTo(xa + 1, yy0 + 5, xa + 6, yy0 + 5); ctx.lineTo((xa + xb) / 2 - 4, yy0 + 5); ctx.lineTo((xa + xb) / 2, yy0 + 9); ctx.lineTo((xa + xb) / 2 + 4, yy0 + 5); ctx.lineTo(xb - 6, yy0 + 5); ctx.quadraticCurveTo(xb - 1, yy0 + 5, xb - 1, yy0); ctx.stroke();
        var tw2 = D.tw(ctx, gn.txt, 13, 800), tx = D.clamp((xa + xb) / 2 - tw2 / 2, 24, W - 24 - tw2);
        D.T(ctx, gn.txt, tx, yy0 + 20, {s:13, w:800, c:"#a85f0a", a:"left"}); yb += 26;
      }
      var acc = 0;
      ctx.save(); D.rr(ctx, x0, yb, wbar, 20, 10); ctx.clip();
      els.forEach(function(e){ var fr = v.cmp[e] * C4.MM[e] / C4.M(f.value), col = V.col(D, ctx, e), light = e === "H"; D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, 0, yb, 0, yb + 20, [[0, D.shade(col, 0.12)], [1, D.shade(col, -0.08)]]); ctx.fillRect(x0 + acc * wbar, yb, fr * wbar + 0.5, 20); });
        if (fr * wbar > 30) D.raw(ctx, function(){ D.T(ctx, e, x0 + (acc + fr / 2) * wbar, yb + 10.5, {s:12, w:800, c:light || dk ? "#13233a" : "#ffffff"}); }); acc += fr; });
      ctx.restore(); ctx.strokeStyle = "rgba(19,35,58,.15)"; ctx.lineWidth = 1; D.rr(ctx, x0, yb, wbar, 20, 10); ctx.stroke();
      var two = els.length > 4 && !mob, colw = two ? (W - 48) / 2 : W - 48, rowH = rowPx(rows), fs = two ? 12.5 : rowH < 16 ? 12.5 : 14;
      els.forEach(function(e, j){ var col = two ? j % 2 : 0, row = two ? Math.floor(j / 2) : j, xx = x0 + col * colw, yy = yb + 36 + row * rowH, mm = v.cmp[e] * C4.MM[e];
        D.raw(ctx, function(){ ctx.fillStyle = V.col(D, ctx, e); D.rr(ctx, xx, yy - 7, 14, 14, 3); ctx.fill(); }); if (e === "H"){ ctx.strokeStyle = "rgba(19,35,58,.3)"; ctx.stroke(); }
        D.T(ctx, e + " : " + v.cmp[e] + " × " + S.fmt(C4.MM[e], 1) + " = " + S.fmt(mm, 1) + " g/mol", xx + 20, yy, {s:fs, w:700, c:D.INK, a:"left"});
        D.T(ctx, (100 * mm / C4.M(f.value)).toFixed(1).replace(".", ",") + " %", xx + colw - (two ? 10 : 0), yy, {s:fs, w:700, c:D.MUT, a:"right"}); });
      /* lectures */
      ro.set(0, S.fmt(v.M, 1) + " g/mol"); ro.set(1, sig3(v.n) + " mol"); ro.set(2, S.sci(v.N, 2));
      nt.set("n = m / M = " + V.fx(v.m, 2) + " g ÷ " + S.fmt(v.M, 1) + " g/mol = " + sig3(v.n) + " mol. Masses molaires atomiques arrondies, en g/mol (H 1 ; C 12 ; N 14 ; O 16 ; Na 23 ; S 32 ; Cl 35,5 ; Ca 40 ; Cu 63,5…).", "");
    }
    k.draw(render);
    var lp = k.loop(function(dt){
      st.T += dt;
      if (st.trip){ st.trip.u += dt / st.trip.dur; var u = st.trip.u; if (st.trip.nx != null && u >= 0.11){ st.di = st.trip.nx; st.trip.nx = null; if (st.di === 0) st.cmp = []; f.set(DEMO[st.di]); ex.set(DEMO[st.di]); st.disp = 0; }
        if (u > 0.19 && u < 0.82) st.disp = D.lerp(st.trip.from, st.trip.to, 1 - Math.pow(1 - (u - 0.19) / 0.63, 1.6)); else if (u >= 0.82) st.disp = st.trip.to;
        if (u >= 1){ st.trip = null; if (demo.on && C4.parse(f.value) && st.cmp.indexOf(f.value) < 0) st.cmp.push(f.value); } }
      else if (demo.on){
        st.cyc += dt;
        if (st.cyc > 2.3){ st.cyc = 0; trip(0, m.value, 2.6); st.trip.nx = (st.di + 1) % DEMO.length; }
      }
      else if (!st.drag) st.disp = m.value;
      render();
    });
    lp.play();
  }
});

SFA.sim({
  id:"c4-c03-balance", ch:"c03", tag:"Exploration",
  titre:"La balance et la droite m = n·M",
  resume:"Deux balances côte à côte : on verse la substance A dans le bécher (cuillère ou pissette) et, sur l'autre balance, le tas de B contient toujours la même quantité de matière. Chaque pesée place un point sur le graphique m(n) : les points dessinent une droite dont la pente est la masse molaire.",
  but:"Regarde la cuillère (ou la pissette, pour l'eau) verser la substance A dans le bécher de la balance de gauche : à chaque pesée, n = m / M place un point sur le tableau, et les points s'alignent sur la droite A, qui passe par l'origine. Sur la balance de droite, le tas de B grossit en même temps : il contient toujours la même quantité de matière n, et sa masse se lit sur la droite B. Clique sur le flacon (ou sur le bouton « + 1 cuillerée », « + 10 mL » pour l'eau) pour verser toi-même, règle la masse au curseur, ou fais glisser le point sur le graphique.",
  aRetenir:"n = m / M et m = n · M. Une même quantité de matière (donc le même nombre d'entités) de deux substances différentes n'a pas la même masse. Sur le graphique m(n), chaque substance donne une droite qui passe par l'origine, de pente M : sur des axes de même échelle, plus M est grand, plus la droite est raide.",
  piege:"Ne confonds pas g (masse), mol (quantité de matière) et g/mol (masse molaire). Vérifie l'unité : g ÷ (g/mol) = mol ; si tu as multiplié, tu obtiens des g²/mol. Et « 1 mol de fer » n'a pas la même masse que « 1 mol d'eau » : 56 g contre 18 g. Masses molaires arrondies : H 1, C 12, O 16, Na 23, S 32, Cl 35,5, Ca 40, Fe 56, Cu 63,5 g/mol.",
  build:function(k, S){
    var V3 = C4.v3, P = S.draw.palette;
    /* [formule, nom, état, couleur, masse volumique apparente (g/mL), masse d'une cuillerée (g)] */
    var L = [["H2O", "eau", "liq", "#8fc3ea", 1, 10], ["NaCl", "chlorure de sodium", "pow", "#f4f6f8", 1.2, 30], ["C6H12O6", "glucose", "pow", "#fbfaf2", .8, 25],
      ["CaCO3", "carbonate de calcium", "pow", "#ece6da", .9, 30], ["NaHCO3", "hydrogénocarbonate de sodium", "pow", "#f3f3ee", 1, 25], ["S", "soufre", "pow", "#f2d43c", 1.1, 20],
      ["Fe", "fer (limaille)", "pow", "#6f7680", 3, 40], ["Cu", "cuivre (grenaille)", "pow", "#c27a42", 5, 45], ["CuSO4.5H2O", "sulfate de cuivre(II) pentahydraté", "pow", "#2f7fc8", 1.1, 30]];
    var CAP = 250;   /* portée de la balance (g) */
    function info(f){ return L.filter(function(x){ return x[0] === f; })[0]; }
    function U(f){ return C4.uni(String(f).replace(".", "·")); }
    function Mof(f){ return C4.M(f); }
    var c = k.canvas(520); V3.safe(c.ctx);
    C4.adaptH(c, function(w){ return w < 460 ? 600 : 560; });
    var st = {auto:true, t:0, pts:[], pour:null, wait:.6, hold:0, disp:18, cardM:18, cnt:0, grabG:false, ax:null, spoon:null};
    function user(){ if (st.auto){ st.auto = false; autoT.set(false); } }
    var A = k.select("Substance A (dans le bécher)", L.map(function(x){ return [x[0], x[1] + " " + U(x[0])]; }), "H2O", function(){ user(); st.pour = null; mA.set(0); st.pts = []; });
    var B = k.select("Substance B (droite de comparaison)", L.map(function(x){ return [x[0], x[1] + " " + U(x[0])]; }), "CaCO3", function(){ user(); });
    var mA = k.slider("Masse de A dans le bécher", 0, CAP, .5, 18, "g", function(){ user(); st.pour = null; st.pts = st.pts.filter(function(m){ return m < mA.value - .01; }); });
    var bPour = k.button("+ 1 cuillerée", function(){ user(); pour(); }, true);
    k.button("Vider le bécher", function(){ user(); st.pour = null; mA.set(0); st.pts = []; });
    var autoT = k.toggle("Démonstration automatique", true, function(v){ st.auto = v; st.hold = 0; st.wait = .4; });
    var ro = k.readouts(["M(A)", "n(A) = m / M", "M(B)", "m(B) pour le même n"]);
    var nt = k.note("", "");
    st.pts = [18];
    function pour(){ if (st.pour) return; var inf = info(A.value), room = CAP - mA.value; if (room < .5) return; st.pour = {p:0, m0:mA.value, dm:Math.min(inf[5], room)}; }
    /* ---------- mise en page ---------- */
    function lay(){
      var W = c.W, H = c.H, mob = W < 460;
      var yB = mob ? H - 92 : H - 54;
      var board = mob ? {x:10, y:10, w:W - 20, h:226} : {x:W * .47, y:12, w:W * .53 - 12, h:280};
      var bal = mob ? {x:6, w:W * .4, top:yB - 62} : {x:12, w:W * .34, top:yB - 80};
      var balB = mob ? {x:W * .585, w:W * .4, top:yB - 62} : {x:W * .57, w:W * .41, top:yB - 80};
      var bk = {cx:bal.x + bal.w / 2, yb:bal.top - 10, w:mob ? 80 : 112, h:mob ? 96 : 140};
      var jar = {cx:mob ? W * .495 : W * .47, yb:yB, w:mob ? 46 : 70, h:mob ? 74 : 100};
      var card = mob ? {x:W * .44, y:244, w:W * .56 - 10, h:74} : {x:14, y:14, w:W * .45 - 4, h:96};
      return {W:W, H:H, mob:mob, yB:yB, board:board, bal:bal, balB:balB, bk:bk, jar:jar, card:card};
    }
    /* ---------- graphique m(n) sur le tableau ---------- */
    function nice(raw){ var m10 = Math.pow(10, Math.floor(Math.log10(raw))), cands = [1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10]; for (var j = 0; j < cands.length; j++) if (cands[j] * m10 >= raw - 1e-9) return cands[j] * m10; return 10 * m10; }
    /* pas de graduation « rond » pour un maximum donné (4 à 5 intervalles) */
    function step(mx){ var m10 = Math.pow(10, Math.floor(Math.log10(mx))), c2 = [.1, .2, .25, .5, 1, 2, 2.5, 5, 10]; for (var j = 0; j < c2.length; j++) if (mx / (c2[j] * m10) <= 5.0001) return c2[j] * m10; return 10 * m10; }
    /* n jusqu'à la fin de la démonstration (6 pesées) ; UN seul graphique, la même échelle de m pour A et B :
       la droite la plus raide est celle de la plus grande masse molaire */
    function gx(Lb){
      var b = Lb.board, MA = Mof(A.value), MB = Mof(B.value), nmax = nice(Math.max(mA.value / MA, Math.min(CAP, 6 * info(A.value)[5]) / MA));
      var x0 = b.x + (Lb.mob ? 46 : 52), x1 = b.x + b.w - 16, y0 = b.y + b.h - 40, y1 = b.y + 30, ym = nice(nmax * Math.max(MA, MB));
      return {x0:x0, x1:x1, y0:y0, y1:y1, nmax:nmax, ts:step(nmax), ymax:ym, ys:step(ym), X:function(n){ return x0 + n / nmax * (x1 - x0); }, iX:function(px){ return (px - x0) / (x1 - x0) * nmax; }, Y:function(m){ return y0 - m / ym * (y0 - y1); }};
    }
    c.pointer(function(type, p){
      var Lb = lay(), J = Lb.jar, onJar = Math.abs(p.x - J.cx) < J.w * .7 && p.y > J.yb - J.h - 60 && p.y < J.yb + 4;
      var G = st.ax, onG = G && p.x > G.x0 - 12 && p.x < G.x1 + 10 && p.y > G.y1 - 20 && p.y < G.y0 + 12;
      if (type === "move"){ c.cv.style.cursor = onJar ? "pointer" : onG ? "crosshair" : "default"; return; }
      if (type === "down"){ if (onJar){ user(); pour(); return; } if (onG){ user(); st.grabG = true; } }
      if ((type === "down" || type === "drag") && st.grabG && G){ st.pour = null; var n = Math.max(0, Math.min(G.nmax, G.iX(p.x))), m = Math.min(CAP, n * Mof(A.value)); mA.set(Math.round(m * 2) / 2); st.pts = st.pts.filter(function(q){ return q < mA.value - .01; }); }
      if (type === "up") st.grabG = false;
    });
    var lp = k.loop(function(dt){
      st.t += dt; var inf = info(A.value);
      if (st.pour){
        var pr = st.pour; pr.p = Math.min(1, pr.p + dt / 1.7);
        var f = C4.ph(pr.p, .58, .86); mA.set(Math.round((pr.m0 + pr.dm * f) * 100) / 100);
        if (pr.p >= 1){ mA.set(Math.round((pr.m0 + pr.dm) * 100) / 100); st.pts.push(mA.value); st.pour = null; st.wait = .55; }
      } else if (st.auto){
        if (mA.value + inf[5] <= CAP && st.pts.length < 6){ st.wait -= dt; if (st.wait <= 0) pour(); }
        else { st.hold += dt; if (st.hold > 2.8){ st.hold = 0; var i = L.indexOf(inf), nx = L[(i + 1) % L.length]; if (nx[0] === B.value) nx = L[(i + 2) % L.length]; A.set(nx[0]); mA.set(0); st.pts = []; st.wait = .8; } }
      }
      st.disp += (mA.value - st.disp) * Math.min(1, dt * 9); if (Math.abs(st.disp - mA.value) < .005) st.disp = mA.value;
      /* la fiche ne change qu'une fois les afficheurs stabilisés sur la valeur exacte */
      if (st.disp === mA.value && !st.pour) st.cardM = mA.value;
      k.redraw();
    });
    /* ---------- objets en volume ---------- */
    function balance(ctx, Lb, b, val, dec, cap){
      var y = b.top, x = b.x, w = b.w, yB = Lb.yB, ph = yB - y;
      V3.shadow(ctx, x + w / 2, yB + 2, w * .56, 8, .35);
      /* socle */
      var g = ctx.createLinearGradient(0, y, 0, yB); g.addColorStop(0, "#f1f4f7"); g.addColorStop(.5, "#d7dde5"); g.addColorStop(1, "#aeb7c3");
      ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x + 10, y); ctx.lineTo(x + w - 10, y); ctx.quadraticCurveTo(x + w, y, x + w, y + 10); ctx.lineTo(x + w + 4, yB - 4); ctx.lineTo(x - 4, yB - 4); ctx.lineTo(x, y + 10); ctx.quadraticCurveTo(x, y, x + 10, y); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "rgba(70,84,104,.55)"; ctx.lineWidth = 1.2; ctx.stroke();
      ctx.fillStyle = "#3a4352"; C4.rr(ctx, x - 4, yB - 6, w + 8, 6, 2); ctx.fill();
      /* afficheur */
      var dw = Math.min(w * .62, 150), dh = Math.min(ph * .5, 34), dx = x + w * .07, dy = y + ph * .34;
      ctx.fillStyle = "#26303d"; C4.rr(ctx, dx - 4, dy - 4, dw + 8, dh + 8, 6); ctx.fill();
      var gd = ctx.createLinearGradient(0, dy, 0, dy + dh); gd.addColorStop(0, "#0c2a1d"); gd.addColorStop(1, "#08190f"); ctx.fillStyle = gd; C4.rr(ctx, dx, dy, dw, dh, 4); ctx.fill();
      S.draw.text(c, val.toFixed(dec).replace(".", ","), dx + dw - 26, dy + dh / 2 + 1, {size:Math.min(22, dh * .66, dw / 5.2), color:"#7cf0a5", mono:true, weight:600, align:"right"});
      S.draw.text(c, "g", dx + dw - 10, dy + dh / 2 + 2, {size:13, color:"#7cf0a5", weight:800});
      /* touches */
      var kx = dx + dw + 14, kw = x + w - kx - 10;
      if (kw > 26){ [["TARE", "#2f6fb0"], ["ON", "#5d6a7c"]].forEach(function(t, i){ var yy = dy - 2 + i * (dh * .5 + 6); ctx.fillStyle = t[1]; C4.rr(ctx, kx, yy, kw, dh * .5, 5); ctx.fill(); S.draw.text(c, t[0], kx + kw / 2, yy + dh * .25 + .5, {size:11, color:"#fff", weight:800}); }); }
      /* plateau */
      var cx = x + w / 2, pr = Math.min(w * .36, 78);
      ctx.fillStyle = "#8a95a3"; ctx.fillRect(cx - 6, y - 8, 12, 8);
      var gp = ctx.createLinearGradient(cx - pr, 0, cx + pr, 0); gp.addColorStop(0, "#9aa5b4"); gp.addColorStop(.45, "#f4f7fa"); gp.addColorStop(1, "#8793a3");
      ctx.fillStyle = "#6e7a8b"; ctx.beginPath(); ctx.ellipse(cx, y - 7, pr, 9, 0, 0, 6.2832); ctx.fill();
      ctx.fillStyle = gp; ctx.beginPath(); ctx.ellipse(cx, y - 10, pr, 8, 0, 0, 6.2832); ctx.fill();
      S.draw.text(c, cap, cx, yB + 18, {size:12, color:"#e3e8ee", weight:700});
    }
    /* bécher en verre vu légèrement de dessus, avec son contenu */
    function beaker(ctx, Lb){
      var bk = Lb.bk, cx = bk.cx, yb = bk.yb, w = bk.w, h = bk.h, inf = info(A.value), m = mA.value, ry = w * .12;
      var vol = m / inf[4], frac = Math.min(.9, vol / 280), top = yb - h;
      V3.shadow(ctx, cx, yb, w * .55, 5, .3);
      ctx.save();
      ctx.fillStyle = "rgba(225,236,247,.45)"; ctx.beginPath(); ctx.moveTo(cx - w / 2, top); ctx.lineTo(cx - w / 2, yb - ry); ctx.ellipse(cx, yb - ry, w / 2, ry, 0, Math.PI, 0, true); ctx.lineTo(cx + w / 2, top); ctx.closePath(); ctx.fill();
      if (frac > 0.002){
        var hh = (h - ry) * frac, ys = yb - ry - hh, col = inf[3];
        ctx.save(); ctx.beginPath(); ctx.moveTo(cx - w / 2 + 2, top); ctx.lineTo(cx - w / 2 + 2, yb - ry); ctx.ellipse(cx, yb - ry, w / 2 - 2, ry - 1, 0, Math.PI, 0, true); ctx.lineTo(cx + w / 2 - 2, top); ctx.closePath(); ctx.clip();
        var gl = ctx.createLinearGradient(cx - w / 2, 0, cx + w / 2, 0); gl.addColorStop(0, V3.shade(col, -.22)); gl.addColorStop(.4, V3.shade(col, .18)); gl.addColorStop(1, V3.shade(col, -.3));
        ctx.globalAlpha = inf[2] === "liq" ? .8 : 1; ctx.fillStyle = gl; ctx.fillRect(cx - w / 2, ys, w, yb - ys + 2);
        if (inf[2] === "liq"){ ctx.fillStyle = V3.shade(col, .35); ctx.beginPath(); ctx.ellipse(cx, ys, w / 2 - 2, ry * .9, 0, 0, 6.2832); ctx.fill(); }
        else {
          var mound = Math.min(hh * .6 + 6, w * .22); ctx.fillStyle = V3.shade(col, .1); ctx.beginPath(); ctx.moveTo(cx - w / 2, ys); ctx.quadraticCurveTo(cx, ys - mound * 1.7, cx + w / 2, ys); ctx.ellipse(cx, ys, w / 2, ry * .9, 0, 0, Math.PI); ctx.fill();
          var rr = C4.rnd(7); ctx.fillStyle = V3.shade(col, -.35); for (var i = 0; i < 40; i++){ var u = rr() - .5, v = rr(); ctx.globalAlpha = .45; ctx.fillRect(cx + u * w * .9, ys - mound * .6 * (1 - Math.abs(u) * 1.8) + v * (yb - ys), 1.6, 1.6); }
          ctx.globalAlpha = 1; ctx.fillStyle = "rgba(255,255,255,.35)"; ctx.beginPath(); ctx.ellipse(cx - w * .12, ys - mound * .5, w * .16, mound * .2, -.2, 0, 6.2832); ctx.fill();
        }
        ctx.restore();
      }
      /* verre */
      ctx.strokeStyle = "rgba(70,86,108,.85)"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(cx - w / 2, top); ctx.lineTo(cx - w / 2, yb - ry); ctx.ellipse(cx, yb - ry, w / 2, ry, 0, Math.PI, 0, true); ctx.lineTo(cx + w / 2, top); ctx.stroke();
      ctx.lineWidth = 1.6; ctx.beginPath(); ctx.ellipse(cx, top, w / 2, ry, 0, 0, 6.2832); ctx.stroke();
      var gs = ctx.createLinearGradient(cx - w / 2 + 4, 0, cx - w / 2 + 16, 0); gs.addColorStop(0, "rgba(255,255,255,0)"); gs.addColorStop(.5, "rgba(255,255,255,.8)"); gs.addColorStop(1, "rgba(255,255,255,0)"); ctx.fillStyle = gs; ctx.fillRect(cx - w / 2 + 4, top + 10, 12, h - 30);
      ctx.strokeStyle = "rgba(70,86,108,.6)"; ctx.lineWidth = 1; for (var t2 = 1; t2 <= 4; t2++){ var yy = yb - ry - (h - ry) * t2 / 4.6; ctx.beginPath(); ctx.moveTo(cx + w / 2 - 12, yy); ctx.lineTo(cx + w / 2 - 2, yy); ctx.stroke(); }
      ctx.restore();
      S.draw.text(c, "A : " + U(A.value), cx, top - ry - 14, {size:13, color:"#1f4b9e", weight:800, bg:"rgba(255,255,255,.92)"});
    }
    /* B sur la balance de droite : tas de poudre sur une coupelle (ou eau dans un bécher) dont le volume suit la masse */
    function heapB(ctx, Lb, mB){
      var b = Lb.balB, inf = info(B.value), cx = b.x + b.w / 2, yb = b.top - 10, w = Math.min(b.w * .8, Lb.mob ? 120 : 170), vol = mB / inf[4];
      if (inf[2] === "liq"){
        var bw = Lb.mob ? 70 : 96, bh = Lb.mob ? 84 : 116, fr = Math.min(.9, vol / 280); C4.beaker2(c, cx - bw / 2, yb - bh, bw, bh, fr, inf[3], {alpha:.8, ticks:4});
        S.draw.text(c, "B : " + U(B.value), cx, yb - bh - 16, {size:13, color:"#a3271a", weight:800, bg:"rgba(255,255,255,.92)"}); return;
      }
      /* coupelle */
      V3.shadow(ctx, cx, yb + 1, w * .55, 4, .3);
      var gd = ctx.createLinearGradient(cx - w / 2, 0, cx + w / 2, 0); gd.addColorStop(0, "#9aa5b4"); gd.addColorStop(.45, "#eef2f6"); gd.addColorStop(1, "#8793a3");
      ctx.fillStyle = gd; ctx.beginPath(); ctx.moveTo(cx - w / 2, yb - 8); ctx.quadraticCurveTo(cx, yb + 6, cx + w / 2, yb - 8); ctx.lineTo(cx + w / 2 - 6, yb - 10); ctx.quadraticCurveTo(cx, yb, cx - w / 2 + 6, yb - 10); ctx.closePath(); ctx.fill();
      /* tas : hauteur ∝ racine cubique du volume */
      /* hauteur ∝ racine carrée du volume : le tas double de hauteur quand la masse est multipliée par 4 ; l'étiquette reste sous le tableau */
      var obst = Lb.mob ? Lb.card.y + Lb.card.h : Lb.board.y + Lb.board.h + 4, maxH = yb - 36 - obst - 8, hh = Math.min(maxH, (Lb.mob ? 3.2 : 3.6) * Math.sqrt(Math.max(0, vol))), ww = Math.min(w * .92, hh * 2.2 + 16);
      if (mB > .05){
        var col = inf[3], g = ctx.createRadialGradient(cx - ww * .15, yb - 9 - hh * .7, 2, cx, yb - 9 - hh * .3, ww * .6); g.addColorStop(0, V3.shade(col, .25)); g.addColorStop(.6, col); g.addColorStop(1, V3.shade(col, -.3));
        ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(cx - ww / 2, yb - 8); ctx.bezierCurveTo(cx - ww * .3, yb - 8 - hh * .9, cx - ww * .1, yb - 8 - hh * 1.1, cx, yb - 8 - hh); ctx.bezierCurveTo(cx + ww * .1, yb - 8 - hh * 1.1, cx + ww * .3, yb - 8 - hh * .9, cx + ww / 2, yb - 8); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = "rgba(15,27,45,.2)"; ctx.lineWidth = 1; ctx.stroke();
        var rr = C4.rnd(11); ctx.fillStyle = V3.shade(col, -.35); ctx.globalAlpha = .4; for (var i = 0; i < 30; i++){ var u = rr() - .5, v = rr(); ctx.fillRect(cx + u * ww * .85, yb - 9 - v * hh * (1 - Math.abs(u) * 1.6), 1.6, 1.6); } ctx.globalAlpha = 1;
      }
      S.draw.text(c, "B : " + U(B.value), cx, yb - 8 - Math.max(hh, 4) - 16, {size:13, color:"#a3271a", weight:800, bg:"rgba(255,255,255,.92)"});
    }
    /* flacon de réactif (ou pissette pour l'eau) */
    function jar(ctx, Lb){
      var J = Lb.jar, inf = info(A.value), cx = J.cx, yb = J.yb, w = J.w, h = J.h, top = yb - h;
      V3.shadow(ctx, cx, yb + 1, w * .6, 5, .32);
      if (inf[2] === "liq"){
        var g = ctx.createLinearGradient(cx - w / 2, 0, cx + w / 2, 0); g.addColorStop(0, "#d7e6f2"); g.addColorStop(.4, "#ffffff"); g.addColorStop(1, "#b9cbdb");
        ctx.fillStyle = g; C4.rr(ctx, cx - w * .38, top + h * .18, w * .76, h * .82, 12); ctx.fill(); ctx.strokeStyle = "rgba(70,86,108,.6)"; ctx.lineWidth = 1.4; ctx.stroke();
        ctx.fillStyle = "rgba(110,175,225,.45)"; C4.rr(ctx, cx - w * .36, top + h * .42, w * .72, h * .56, 10); ctx.fill();
        ctx.fillStyle = "#e7563f"; C4.rr(ctx, cx - w * .16, top + h * .08, w * .32, h * .12, 3); ctx.fill();
        ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(cx, top + h * .08); ctx.lineTo(cx, top - h * .1); ctx.quadraticCurveTo(cx, top - h * .22, cx - w * .3, top - h * .2);
        ctx.strokeStyle = "rgba(70,86,108,.7)"; ctx.lineWidth = 7; ctx.stroke(); ctx.strokeStyle = "#f4f7fa"; ctx.lineWidth = 4.5; ctx.stroke();
        S.draw.text(c, "eau", cx, top + h * .62, {size:13, color:"#1f4b9e", weight:800});
        return {x:cx - w * .3, y:top - h * .2};
      }
      var neck = w * .62, gb = ctx.createLinearGradient(cx - w / 2, 0, cx + w / 2, 0); gb.addColorStop(0, "rgba(150,170,190,.55)"); gb.addColorStop(.35, "rgba(255,255,255,.75)"); gb.addColorStop(1, "rgba(120,140,165,.6)");
      /* contenu visible à travers le verre */
      ctx.save(); C4.rr(ctx, cx - w / 2 + 3, top + h * .25, w - 6, h * .75 - 3, 10); ctx.clip(); var gc = ctx.createLinearGradient(cx - w / 2, 0, cx + w / 2, 0); gc.addColorStop(0, V3.shade(inf[3], -.25)); gc.addColorStop(.45, V3.shade(inf[3], .15)); gc.addColorStop(1, V3.shade(inf[3], -.3)); ctx.fillStyle = gc; ctx.fillRect(cx - w / 2, top + h * .45, w, h); ctx.restore();
      ctx.fillStyle = gb; C4.rr(ctx, cx - w / 2, top + h * .22, w, h * .78, 12); ctx.fill(); ctx.strokeStyle = "rgba(70,86,108,.7)"; ctx.lineWidth = 1.6; ctx.stroke();
      ctx.fillStyle = "rgba(225,236,247,.7)"; C4.rr(ctx, cx - neck / 2, top + h * .06, neck, h * .2, 5); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "rgba(255,255,255,.95)"; C4.rr(ctx, cx - w * .4, top + h * .5, w * .8, h * .3, 4); ctx.fill(); ctx.strokeStyle = "#1f4b9e"; ctx.lineWidth = 1.4; ctx.stroke();
      var fs = Math.min(15, w * .8 / Math.max(3, U(A.value).length) * 1.7);
      S.draw.text(c, U(A.value), cx, top + h * .65, {size:Math.max(12, fs), color:"#0f1b2d", weight:800});
      /* bouchon posé à côté */
      var bx = cx + w * .5 + 12; if (bx + 14 < Lb.W){ V3.shadow(ctx, bx, yb, 14, 3, .3); var gk = ctx.createLinearGradient(bx - 12, 0, bx + 12, 0); gk.addColorStop(0, "#1f3f6e"); gk.addColorStop(.4, "#3d6db0"); gk.addColorStop(1, "#173055"); ctx.fillStyle = gk; C4.rr(ctx, bx - 12, yb - 14, 24, 14, 3); ctx.fill(); }
      return {x:cx, y:top + h * .1};
    }
    /* cuillère : position et inclinaison selon la phase du versement */
    function spoonPose(Lb, mouth){
      var bk = Lb.bk, rest = {x:mouth.x + 4, y:mouth.y - 22, a:Lb.mob ? -1.25 : -.15}, inJar = {x:mouth.x, y:mouth.y + Lb.jar.h * .3, a:.05}, over = {x:bk.cx + bk.w * .18, y:bk.yb - bk.h - 26, a:-.1};
      var pr = st.pour; if (!pr) return {x:rest.x, y:rest.y + Math.sin(st.t * 2) * 2, a:rest.a, load:0};
      var p = pr.p, e;
      if (p < .2){ e = C4.ease(p / .2); return {x:C4.lerp(rest.x, inJar.x, e), y:C4.lerp(rest.y, inJar.y, e), a:C4.lerp(rest.a, inJar.a, e), load:e > .9 ? 1 : 0}; }
      if (p < .55){ e = C4.ease((p - .2) / .35); return {x:C4.lerp(inJar.x, over.x, e), y:C4.lerp(inJar.y, over.y, e) - Math.sin(e * Math.PI) * 50, a:C4.lerp(inJar.a, over.a, e), load:1}; }
      if (p < .88){ e = C4.ph(p, .55, .66); var unl = C4.ph(p, .58, .86); return {x:over.x, y:over.y, a:C4.lerp(over.a, -1.1, e), load:1 - unl, tip:true}; }
      e = C4.ease((p - .88) / .12); return {x:C4.lerp(over.x, rest.x, e), y:C4.lerp(over.y, rest.y, e) - Math.sin(e * Math.PI) * 30, a:C4.lerp(-1.1, rest.a, e), load:0};
    }
    function spoon(ctx, sp, Lb){
      var inf = info(A.value), len = Lb.mob ? 64 : 112;
      ctx.save(); ctx.translate(sp.x, sp.y); ctx.rotate(sp.a);
      var gh = ctx.createLinearGradient(0, -3, 0, 3); gh.addColorStop(0, "#f2f5f8"); gh.addColorStop(.5, "#a9b4c1"); gh.addColorStop(1, "#6f7b8b");
      ctx.fillStyle = gh; C4.rr(ctx, 6, -3, len, 6, 3); ctx.fill();
      var gs = ctx.createRadialGradient(-4, -4, 1, 0, 0, 16); gs.addColorStop(0, "#ffffff"); gs.addColorStop(.6, "#b8c2ce"); gs.addColorStop(1, "#6b7788");
      ctx.fillStyle = gs; ctx.beginPath(); ctx.ellipse(0, 0, 15, 9, 0, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "rgba(60,70,85,.5)"; ctx.lineWidth = 1; ctx.stroke();
      if (sp.load > .02 && inf[2] !== "liq"){ ctx.fillStyle = V3.shade(inf[3], .05); ctx.beginPath(); ctx.ellipse(0, -2, 12 * Math.sqrt(sp.load), 6 * sp.load + 1, 0, Math.PI, 0); ctx.fill(); ctx.strokeStyle = "rgba(0,0,0,.15)"; ctx.stroke(); }
      ctx.restore();
    }
    k.draw(function(){
      var Lb = lay(), ctx = c.ctx, W = Lb.W, H = Lb.H, inf = info(A.value), MA = Mof(A.value), MB = Mof(B.value), m = mA.value, n = m / MA, mB = n * MB, infB = info(B.value);
      c.clear();
      /* mur et paillasse */
      var gw = ctx.createLinearGradient(0, 0, 0, Lb.yB); gw.addColorStop(0, "#f3f6f9"); gw.addColorStop(1, "#dfe6ee"); ctx.fillStyle = gw; ctx.fillRect(0, 0, W, Lb.yB);
      ctx.strokeStyle = "rgba(120,140,165,.12)"; ctx.lineWidth = 1; for (var yy = 22; yy < Lb.yB; yy += 34){ ctx.beginPath(); ctx.moveTo(0, yy); ctx.lineTo(W, yy); ctx.stroke(); }
      var gB = ctx.createLinearGradient(0, Lb.yB, 0, H); gB.addColorStop(0, "#5b6778"); gB.addColorStop(.12, "#3f4a5b"); gB.addColorStop(1, "#262e3a"); ctx.fillStyle = gB; ctx.fillRect(0, Lb.yB, W, H - Lb.yB);
      ctx.fillStyle = "rgba(255,255,255,.2)"; ctx.fillRect(0, Lb.yB, W, 1.5);
      /* ---- tableau : graphique m(n) ---- */
      var b = Lb.board; ctx.save(); ctx.shadowColor = "rgba(0,0,0,.18)"; ctx.shadowBlur = 10; ctx.shadowOffsetY = 3; ctx.fillStyle = "#b9c2cd"; C4.rr(ctx, b.x - 4, b.y - 4, b.w + 8, b.h + 8, 8); ctx.fill(); ctx.restore();
      ctx.fillStyle = "#fdfdfb"; C4.rr(ctx, b.x, b.y, b.w, b.h, 5); ctx.fill();
      var G = gx(Lb); st.ax = G;
      var nCur = Math.min(n, G.nmax), dTs = G.ts < .1 ? 2 : G.ts < 1 ? 1 : 0;
      /* grille, axes et graduations (une seule échelle de m) */
      ctx.strokeStyle = "rgba(120,140,165,.2)"; ctx.lineWidth = 1;
      for (var k2 = 1; k2 * G.ys <= G.ymax + 1e-9; k2++){ ctx.beginPath(); ctx.moveTo(G.x0, G.Y(k2 * G.ys)); ctx.lineTo(G.x1, G.Y(k2 * G.ys)); ctx.stroke(); }
      for (k2 = 1; k2 * G.ts <= G.nmax + 1e-9; k2++){ ctx.beginPath(); ctx.moveTo(G.X(k2 * G.ts), G.y0); ctx.lineTo(G.X(k2 * G.ts), G.y1); ctx.stroke(); }
      S.draw.line(c, G.x0, G.y0, G.x1 + 6, G.y0, "#2c3a4e", 1.5); S.draw.line(c, G.x0, G.y0, G.x0, G.y1 - 6, "#2c3a4e", 1.5);
      for (k2 = 0; k2 * G.ys <= G.ymax + 1e-9; k2++) S.draw.text(c, S.fmt(k2 * G.ys, G.ys < 1 ? 1 : 0), G.x0 - 6, G.Y(k2 * G.ys), {size:12, color:"#2c3a4e", align:"right", weight:700});
      for (k2 = 0; k2 * G.ts <= G.nmax + 1e-9; k2++) S.draw.text(c, S.fmt(k2 * G.ts, dTs), G.X(k2 * G.ts), G.y0 + 13, {size:12, color:"#5f6b7a", weight:700});
      S.draw.text(c, "m (g)", b.x + 8, b.y + 13, {size:12, color:"#2c3a4e", weight:800, align:"left"});
      S.draw.text(c, "n (mol)", (G.x0 + G.x1) / 2, G.y0 + 29, {size:12, color:"#2c3a4e", weight:800});
      /* une droite m = n·M : trait pâle jusqu'au bord, trait plein jusqu'au n actuel, points des pesées, étiquette sur la droite */
      function line(M, col, colL, lab, pts, mCur){
        var ne = Math.min(G.nmax, G.ymax / M);
        S.draw.line(c, G.X(0), G.Y(0), G.X(ne), G.Y(ne * M), colL, 2.4);
        S.draw.line(c, G.X(0), G.Y(0), G.X(Math.min(nCur, ne)), G.Y(Math.min(nCur, ne) * M), col, 3.4);
        pts.forEach(function(q){ if (q / M <= G.nmax + 1e-9 && q <= G.ymax + 1e-9) V3.ball(ctx, G.X(q / M), G.Y(q), 4.5, col); });
        if (mCur > 0 && mCur <= G.ymax + 1e-9) V3.ball(ctx, G.X(nCur), G.Y(mCur), 7.5, col);
        var nl = ne * .62; S.draw.text(c, lab, G.X(nl) - 15, G.Y(nl * M) - 15, {size:14, color:col, weight:800, bg:"rgba(253,253,251,.9)"});
      }
      var ptsB = st.pts.map(function(q){ return q / MA * MB; });
      /* même n pour A et B : une seule verticale relie les deux points */
      if (m > 0) S.draw.line(c, G.X(nCur), G.y0, G.X(nCur), G.Y(Math.min(G.ymax, Math.max(m, mB))), "rgba(70,80,95,.5)", 1.2, [3, 3]);
      line(MA, "#1f4b9e", "rgba(31,75,158,.28)", "A", st.pts, m);
      line(MB, "#c0321d", "rgba(192,50,29,.28)", "B", ptsB, mB);
      /* légende : formule et masse molaire (= pente) */
      /* la légende reste dans le tableau : police réduite (11 px au moins), puis « M = » retiré si la formule est longue */
      var lgA = ["A : " + U(A.value) + " · M = " + S.fmt(MA, 1) + " g/mol", "B : " + U(B.value) + " · M = " + S.fmt(MB, 1) + " g/mol"], avail = G.x1 - G.x0 - 14;
      ctx.save(); ctx.font = "800 13px Mulish, system-ui, sans-serif"; var lgw = Math.max(ctx.measureText(lgA[0]).width, ctx.measureText(lgA[1]).width); ctx.restore();
      var lgs = Math.max(11, Math.min(13, Math.floor(13 * avail / lgw)));
      if (lgw * lgs / 13 > avail) lgA = lgA.map(function(t){ return t.replace(" · M = ", " · "); });
      S.draw.text(c, lgA[0], G.x0 + 10, G.y1 + 8, {size:lgs, color:"#1f4b9e", weight:800, align:"left", bg:"rgba(253,253,251,.92)"});
      S.draw.text(c, lgA[1], G.x0 + 10, G.y1 + 27, {size:lgs, color:"#c0321d", weight:800, align:"left", bg:"rgba(253,253,251,.92)"});
      /* fiche épinglée : n = m / M, en grand */
      var cd = Lb.card; ctx.save(); ctx.translate(cd.x + cd.w / 2, cd.y + cd.h / 2); ctx.rotate(-.012); ctx.shadowColor = "rgba(0,0,0,.18)"; ctx.shadowBlur = 8; ctx.shadowOffsetY = 3; ctx.fillStyle = "#fffaf0"; ctx.fillRect(-cd.w / 2, -cd.h / 2, cd.w, cd.h); ctx.restore();
      V3.ball(ctx, cd.x + cd.w / 2, cd.y + 5, 4.5, "#c0321d");
      S.draw.text(c, "n = m / M", cd.x + cd.w / 2, cd.y + 20, {size:Lb.mob ? 13 : 15, color:"#5f6b7a", weight:800});
      S.draw.text(c, st.cardM.toFixed(2).replace(".", ",") + " g ÷ " + S.fmt(MA, 1) + " g/mol", cd.x + cd.w / 2, cd.y + (Lb.mob ? 40 : 44), {size:Lb.mob ? 13 : 14, color:"#2c3a4e", weight:700});
      S.draw.text(c, "= " + S.fmt(st.cardM / MA, 3) + " mol", cd.x + cd.w / 2, cd.y + (Lb.mob ? 64 : 74), {size:Lb.mob ? 19 : 26, color:"#1f4b9e", weight:800});
      /* ---- paillasse : balance, bécher, flacon, cuillère ---- */
      balance(ctx, Lb, Lb.bal, st.disp, 2, Lb.mob ? "A · 0,01 g" : "A · portée 250 g · 0,01 g");
      balance(ctx, Lb, Lb.balB, st.disp * MB / MA, 1, Lb.mob ? "B · 0,1 g" : "B · portée 5 kg · 0,1 g");
      heapB(ctx, Lb, st.disp * MB / MA);
      var mouth = jar(ctx, Lb);
      beaker(ctx, Lb);
      bPour.innerHTML = inf[2] === "liq" ? "+ 10 mL" : "+ 1 cuillerée";
      var sp = spoonPose(Lb, mouth);
      if (inf[2] === "liq"){
        /* pissette : jet d'eau pendant le versement */
        if (st.pour && st.pour.p > .5 && st.pour.p < .9){ var bk = Lb.bk, ex = bk.cx + bk.w * .1, ey = bk.yb - bk.h * .3; ctx.save(); ctx.strokeStyle = "rgba(90,165,222,.85)"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(mouth.x, mouth.y); ctx.quadraticCurveTo((mouth.x + ex) / 2, Math.min(mouth.y, ey) - 60, ex, ey); ctx.stroke(); ctx.restore(); }
      } else {
        spoon(ctx, sp, Lb);
        if (sp.tip && sp.load < .98 && sp.load > .02){ var rr = C4.rnd(3); for (var i = 0; i < 16; i++){ var ph = (st.t * 2.2 + rr()) % 1, gx0 = sp.x - 13 + rr() * 8, gy0 = sp.y + 4; S.draw.dot(c, gx0 + (rr() - .5) * 6, gy0 + ph * (Lb.bk.yb - Lb.bk.h * .2 - gy0), 1.8, V3.shade(inf[3], -.25)); } }
      }
      /* ---- lectures ---- */
      ro.set(0, S.fmt(MA, 1) + " g/mol"); ro.set(1, S.fmt(n, 3) + " mol"); ro.set(2, S.fmt(MB, 1) + " g/mol"); ro.set(3, S.fmt(mB, 1) + " g");
      nt.set(m === 0 ? "Bécher vide : verse la substance A (clique sur le flacon)." :
        "A (" + inf[1] + ") : n = m / M = " + S.fmt(m, 2) + " / " + S.fmt(MA, 1) + " = <b>" + S.fmt(n, 3) + " mol</b>, soit N = n × 6,02·10²³ ≈ " + C4.sciU(n * 6.02e23, 2) + " entités. Pour le même n, B (" + infB[1] + ") pèse m = n × M = " + S.fmt(n, 3) + " × " + S.fmt(MB, 1) + " = <b>" + S.fmt(mB, 1) + " g</b> : " + (MB > MA ? "plus, car M(B) > M(A)." : MB < MA ? "moins, car M(B) < M(A)." : "autant, même masse molaire.") + " Les deux droites sont à la même échelle : la plus raide est celle de la plus grande masse molaire.", "");
    });
    lp.play();
  }
});

/* <v8 c4-c03-hydrate> */
(function(){
var D = SFA.LX8;
/* V : matériel du labo épuré (lot C2, 31/12/2026) : ombre, bille, boîtier, afficheur, balance, molécule d'eau */
var V = (function(){
  var X = {};
  X.hs = function(i, s){ var x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x); };
  X.shadow = function(ctx, x, y, rx, ry, a){ var dk = D.dk(ctx); a = (a == null ? 0.25 : a) * (dk ? 2 : 1); D.raw(ctx, function(){ ctx.save(); ctx.translate(x, y); ctx.scale(1, ry / rx); ctx.fillStyle = D.rad(ctx, 0, 0, 0, rx, [[0, "rgba(10,16,28," + Math.min(0.6, a) + ")"], [1, "rgba(10,16,28,0)"]]); ctx.beginPath(); ctx.arc(0, 0, rx, 0, 6.2832); ctx.fill(); ctx.restore(); }); };
  X.ball = function(ctx, x, y, r, col){ if (r <= 0.3) return; D.raw(ctx, function(){ ctx.fillStyle = D.rad(ctx, x - r * 0.35, y - r * 0.4, r * 0.05, r * 1.12, [[0, D.shade(col, 0.55)], [0.42, col], [1, D.shade(col, -0.4)]]); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); }); };
  X.box = function(ctx, x, y, w, h, r, dkc, lic){ var dk = D.dk(ctx); D.raw(ctx, function(){ ctx.save(); ctx.shadowColor = dk ? "rgba(0,0,0,.45)" : "rgba(15,27,45,.2)"; ctx.shadowBlur = 9; ctx.shadowOffsetY = 4; D.rr(ctx, x, y, w, h, r); ctx.fillStyle = D.lin(ctx, 0, y, 0, y + h, dk ? dkc || [[0, "#33425a"], [1, "#1d293b"]] : lic || [[0, "#f6f8fa"], [1, "#d3dae3"]]); ctx.fill(); ctx.restore(); D.rr(ctx, x + 0.5, y + 0.5, w - 1, h - 1, r); ctx.strokeStyle = dk ? "rgba(150,180,230,.28)" : "rgba(15,27,45,.2)"; ctx.lineWidth = 1; ctx.stroke(); }); };
  X.lcd = function(ctx, x, y, w, h, txt, s, col){ D.raw(ctx, function(){ D.rr(ctx, x, y, w, h, 5); ctx.fillStyle = D.lin(ctx, 0, y, 0, y + h, [[0, "#12201a"], [1, "#1f2f27"]]); ctx.fill(); ctx.strokeStyle = "rgba(160,190,230,.25)"; ctx.lineWidth = 1; ctx.stroke(); D.T(ctx, txt, x + w - 9, y + h / 2 + 1, {s:s, w:800, c:col || "#9ff0b8", a:"right"}); }); };
  X.metal = function(ctx, x0, x1){ return D.lin(ctx, x0, 0, x1, 0, D.dk(ctx) ? [[0, "#56657c"], [0.4, "#a9b6c8"], [1, "#46546a"]] : [[0, "#9aa5b3"], [0.4, "#f1f4f7"], [1, "#8893a2"]]); };
  /* balance : (cx, yb) milieu du pied, w et h du boîtier, rp demi-largeur du plateau ; renvoie la hauteur du plateau */
  X.balance = function(ctx, cx, yb, w, h, rp){ var by = yb - h, yp = by - 9; X.shadow(ctx, cx, yb + 2, w * 0.56, 7, 0.28); X.box(ctx, cx - w / 2, by, w, h, 8);
    D.raw(ctx, function(){ ctx.fillStyle = X.metal(ctx, cx - 9, cx + 9); ctx.fillRect(cx - 9, yp, 18, by - yp + 1); ctx.fillStyle = D.dk(ctx) ? "#2b384c" : "#7c8898"; ctx.beginPath(); ctx.ellipse(cx, yp + 3, rp, rp * 0.085, 0, 0, 6.2832); ctx.fill(); ctx.fillStyle = X.metal(ctx, cx - rp, cx + rp); ctx.beginPath(); ctx.ellipse(cx, yp, rp, rp * 0.085, 0, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "rgba(19,35,58,.3)"; ctx.lineWidth = 1; ctx.stroke(); }); return yp; };
  X.eau = function(ctx, x, y, r, a, al){ ctx.save(); if (al != null) ctx.globalAlpha *= al; [-1, 1].forEach(function(s){ X.ball(ctx, x + Math.cos(a + s * 0.91) * r * 0.98, y + Math.sin(a + s * 0.91) * r * 0.98, r * 0.62, "#e4eaf2"); }); X.ball(ctx, x, y, r, "#d23b30"); ctx.restore(); };
  X.paillasse = function(ctx, W, y, y1){ var dk = D.dk(ctx); D.raw(ctx, function(){ ctx.save(); D.rr(ctx, 11, y - 20, W - 22, y1 - y + 19, 11); ctx.clip(); ctx.fillStyle = dk ? "rgba(120,150,190,.12)" : D.lin(ctx, 0, y, 0, y1, [[0, "#e6eaf0"], [1, "#d6dde6"]]); ctx.fillRect(11, y, W - 22, y1 - y); ctx.restore(); D.line(ctx, [[11, y], [W - 11, y]], dk ? "rgba(160,190,230,.28)" : "#c0c9d5", 1.2); }); };
  /* nombre avec n chiffres significatifs */
  X.sig = function(v, n){ if (!(v > 0)) return "0"; var r = +v.toPrecision(n), e = Math.floor(Math.log10(r) + 1e-12); return D.fx(r, Math.max(0, n - 1 - e)); };
  return X;
})();
/* refonte vague 8 (31/12/2026) : un creuset de cristaux sous une lampe infrarouge, posé sur une balance ; l'eau part, le bleu blanchit, la masse d'eau perdue donne x */
var SELS = [["CuSO4", 5, "sulfate de cuivre", "#1f6fd0", "#eef1f4", "#2f7fd6", "#d9b426"], ["MgSO4", 7, "sulfate de magnésium", "#dfe7ef", "#f4f5f2", "#5f8f3a", "#d9b426"], ["Na2CO3", 10, "carbonate de sodium", "#dbe6f0", "#f5f5f1", "#7b3fb0", "#5b6675"], ["CaCl2", 2, "chlorure de calcium", "#e3eaf1", "#f5f6f3", "#4f8a8a", "#2e8b57"]];
SFA.sim({
  id:"c4-c03-hydrate", ch:"c03", tag:"Expérience",
  titre:"Chauffer un sel hydraté : trouver x",
  resume:"Des cristaux bleus chauffés sur une balance : l'eau part en vapeur, le bleu devient blanc, et la masse perdue donne x, le nombre de molécules d'eau de la formule.",
  but:"Clique sur la lampe pour chauffer les cristaux posés sur la balance. La masse baisse tant que l'eau s'en va, puis ne bouge plus : c'est la masse constante. L'eau partie et le sel resté donnent alors x. Glisse le point de la courbe pour arrêter le chauffage trop tôt, et regarde ce que devient x.",
  aRetenir:"x = n(eau) / n(sel anhydre), avec n(eau) = (m avant − m après) / 18 et n(sel anhydre) = m après / M(sel anhydre). Il faut chauffer jusqu'à masse constante. Exemple : 12,50 g de CuSO₄·xH₂O laissent 7,99 g de sel blanc : 0,251 mol d'eau pour 0,0501 mol de CuSO₄, donc x = 5.",
  piege:"Si tu arrêtes trop tôt, il reste de l'eau dans le sel : la masse baisse encore et le x calculé est trop petit. Et divise toujours des quantités de matière (en mol), jamais des masses (en g).",
  build:function(k, S){
    var c = k.canvas(616, {studio:true}), VW = D.view(c, 616), tick = D.clock(), G = {}, TF = 25.6, TS = 8, TM = 10;
    var st = {t:0, T:0, run:false, drag:false, tab:null, cal:0, a:1, b:1, x:1, mol:1, wake:6};
    var h = k.select("Sel hydraté", SELS.map(function(q, i){ return [i, q[2] + " " + C4.uni(q[0]) + "·xH₂O"]; }), 0, function(){ libre(); st.t = 0; st.tab = null; st.run = true; });
    var m0 = k.slider("Masse de départ", 5, 25, 0.5, 12.5, "g", function(){ libre(); });
    var tt = k.slider("Durée de chauffage", 0, TM, 0.5, 0, "min", function(v){ libre(); st.run = false; st.t = v; st.tab = null; });
    k.button("Chauffer / arrêter la lampe", lampe, true);
    var demo = D.demo(k, start), ro = k.readouts(["Masse lue", "Eau perdue", "x calculé"]), nt = D.note(k);
    function libre(){ if (demo.on){ st.t = Math.round(st.t * 2) / 2; tt.set(st.t); st.run = false; } demo.stop(); st.a = st.b = st.x = st.mol = 1; st.wake = 6; }
    function lampe(){ libre(); if (st.run) { st.run = false; st.t = Math.round(st.t * 2) / 2; tt.set(st.t); } else { if (st.t >= TM - 0.01) st.t = 0; st.tab = null; st.run = true; } }
    function start(){ h.set(0); m0.set(12.5); st.run = false; st.drag = false; st.tab = null; drive(0); }
    function frac(z){ return D.ease(z / TS); }
    function calc(z){ var q = SELS[+h.value], Man = C4.M(q[0]), Mh = Man + 18 * q[1], mi = m0.value, mw = mi * 18 * q[1] / Mh, f = frac(z), pe = f * mw, mn = mi - pe; return {q:q, Man:Man, mi:mi, mw:mw, mf:mi - mw, f:f, pe:pe, mn:mn, ne:pe / 18, ns:mn / Man, x:(pe / 18) / (mn / Man)}; }
    /* ---- démo : tout l'état se déduit du temps t ---- */
    function drive(t){
      st.t = t < 18.7 ? D.lerp(0, TS, D.u(t, 1.9, 8.1)) + 2 * D.u(t, 8.1, 9.3) : 4 * D.u(t, 19, 21); tt.set(Math.round(st.t * 2) / 2);
      st.lum = t < 18.7 ? t > 1.7 && t < 9.4 : t > 18.9 && t < 21;
      st.cal = Math.min(D.u(t, 9.5, 9.9), 1 - D.u(t, 18.3, 18.6)); st.a = D.u(t, 9.8, 10.2); st.b = D.u(t, 10.5, 10.9); st.x = D.u(t, 11.3, 11.6); st.mol = D.u(t, 14.6, 17); }
    function titre(t){ return D.titre(t, [[0, "Combien d'eau dans ce sel ?", ["CuSO₄·xH₂O : on chauffe, on pèse, on cherche x", "on chauffe, on pèse, on cherche x"]],
        [1.8, "On chauffe 12,50 g de cristaux", ["l'eau du sel part en vapeur"]],
        [4.3, "La masse baisse, le bleu pâlit", ["les cristaux perdent leur eau"]],
        [8.1, "Masse constante : 7,99 g", ["toute l'eau est partie, le sel est blanc"]],
        [9.7, [["Eau partie : 4,51 g", D.BLUE]], ["12,50 g − 7,99 g = 4,51 g"]],
        [11.3, [["x = 5", D.GREEN]], ["0,251 mol d'eau ÷ 0,0501 mol de sel ≈ 5"]],
        [14.6, [["CuSO₄·5H₂O", D.GREEN]], ["5 molécules d'eau pour 1 CuSO₄"]],
        [18.4, "Et si on s'arrête trop tôt ?", ["même sel, mais 4 min de chauffage", "4 min de chauffage seulement"]],
        [21.1, [["x ≈ 1,9 : trop petit", D.RED]], ["il reste de l'eau : attends la masse constante", "il reste de l'eau dans le sel"]]]); }
    /* ---- gestes ---- */
    c.pointer(function(type, q){ if (type !== "move") st.wake = 6; var p = VW.pt(q), on = D.inBox(G.lampe, p, 4) || D.inBox(G.bou, p, 4), pt = G.pt && Math.hypot(p.x - G.pt[0], p.y - G.pt[1]) < 22, ta = D.inBox(G.t0, p, 3) ? 0 : D.inBox(G.t1, p, 3) ? 1 : -1;
      if (type === "move"){ c.cv.style.cursor = on || ta >= 0 ? "pointer" : pt ? "ew-resize" : "default"; return; }
      if (type === "down"){ if (ta >= 0){ libre(); st.tab = ta; } else if (pt){ libre(); st.run = false; st.drag = true; st.tab = 0; } else if (on) lampe(); }
      if (type === "drag" && st.drag){ st.t = D.clamp(Math.round(G.ix(p.x) * 2) / 2, 0, TM); tt.set(st.t); }
      if (type === "up" && st.drag){ st.drag = false; }
      k.redraw(); });
    /* ---- cristaux : positions dans un tas de demi-largeur 1 et de hauteur 1 ; ceux de la surface sèchent d'abord ---- */
    var CR = []; (function(){ for (var r = 0; r < 7; r++){ var y = r / 7, hw = Math.sqrt(1 - y) * 1.02, n = Math.max(2, Math.round(13 * hw)); for (var i = 0; i < n; i++){ var x = n > 1 ? -hw + 2 * hw * i / (n - 1) : 0, z = r * 20 + i; CR.push({x:x * 0.96 + (V.hs(z, 1) - 0.5) * 0.09, y:y + (V.hs(z, 2) - 0.5) * 0.09, a:V.hs(z, 3) * 3.1, s:0.85 + 0.4 * V.hs(z, 4), l:V.hs(z, 5) * 0.24 - 0.1, d:0.12 + 0.62 * D.clamp(1 - Math.max(y, Math.abs(x)) + 0.3 * (V.hs(z, 6) - 0.5), 0, 1), o:V.hs(z, 7)}); } } CR.sort(function(a, b){ return a.y - b.y + (a.o - b.o) * 0.12; }); })();
    function cristal(ctx, x, y, s, a, col){ var ca = Math.cos(a), sa = Math.sin(a); function P(u, v){ return [x + u * ca - v * sa, y + u * sa + v * ca]; } var A = P(-s, -s * 0.25), B = P(-s * 0.2, -s * 0.72), C = P(s, -s * 0.3), E = P(s * 0.85, s * 0.45), F = P(0, s * 0.75), H = P(-s * 0.9, s * 0.35), M = P(s * 0.05, s * 0.02);
      function po(L, f){ ctx.fillStyle = D.shade(col, f); ctx.beginPath(); L.forEach(function(q, i){ if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.closePath(); ctx.fill(); }
      po([A, B, C, M], 0.3); po([A, M, F, H], 0); po([M, C, E, F], -0.17); ctx.strokeStyle = D.shade(col, -0.34); ctx.lineWidth = 0.7; ctx.beginPath(); [A, B, C, E, F, H].forEach(function(q, i){ if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.closePath(); ctx.stroke(); }
    function ong(ctx, txt, x, y, on){ var w = D.tagW(ctx, txt, 12.5); D.raw(ctx, function(){ D.rr(ctx, x - w, y - 11, w, 22, 11); ctx.fillStyle = on ? (D.dk(ctx) ? "#2d466d" : "#13233a") : D.dk(ctx) ? "rgba(150,180,230,.12)" : "#e9eef5"; ctx.fill(); D.T(ctx, txt, x - w / 2, y + 0.5, {s:12.5, w:800, c:on ? "#ffffff" : D.dk(ctx) ? "#b9c8de" : "#4b5a6e"}); }); return [x - w, y - 11, x, y + 11]; }
    function render(){
      var ctx = c.ctx, W = VW.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, dt = demo.t, R = calc(st.t), fini = st.t >= TS - 1e-6, lum = on ? st.lum : st.run, i, nom = C4.uni(R.q[0]), fx = D.fx;
      /* ---- bandeau ---- */
      if (on){ var hh = titre(dt); D.head(ctx, W, hh[1], hh[2]); }
      else if (st.t <= 0) D.head(ctx, W, fx(R.mi, 2) + " g de sel hydraté", ["clique sur la lampe pour chauffer"]);
      else if (st.run && !fini) D.head(ctx, W, fx(R.mn, 2) + " g : la masse baisse", ["l'eau du sel part en vapeur"]);
      else if (!fini) D.head(ctx, W, [["x ≈ " + fx(R.x, 1) + " : trop petit", D.RED]], ["arrêt à " + D.nz(st.t, 1) + " min : il reste de l'eau, la masse n'est pas constante", "arrêt à " + D.nz(st.t, 1) + " min : il reste de l'eau"]);
      else D.head(ctx, W, [["x = " + R.q[1], D.GREEN], [" : " + nom + "·" + R.q[1] + "H₂O", D.INK]], ["masse constante : " + fx(R.pe, 2) + " g d'eau partie, " + fx(R.mn, 2) + " g de sel resté", fx(R.pe, 2) + " g d'eau pour " + fx(R.mn, 2) + " g de sel"]);
      /* ---- balance, creuset et lampe ---- */
      var y0 = 90, h0 = 306, bench = y0 + h0 - 15, bw = Math.min(380, W - 40), bh = 62, cx = W / 2 - (mob ? 14 : 20), bcx = W / 2, by = bench - bh; D.card(ctx, 10, y0, W - 20, h0); V.paillasse(ctx, W, bench, y0 + h0);
      var colX = bcx + bw / 2 - 20, yL = y0 + 44, rl = mob ? 78 : 88;
      /* colonne et bras de la lampe, derrière */
      D.raw(ctx, function(){ ctx.fillStyle = V.metal(ctx, colX - 5, colX + 5); D.rr(ctx, colX - 5, yL - 24, 10, by - yL + 30, 5); ctx.fill(); ctx.fillStyle = D.lin(ctx, 0, yL - 24, 0, yL - 14, dk ? [[0, "#a9b6c8"], [1, "#46546a"]] : [[0, "#f1f4f7"], [1, "#8893a2"]]); D.rr(ctx, cx, yL - 24, colX - cx + 5, 10, 5); ctx.fill(); });
      V.shadow(ctx, bcx, bench + 2, bw * 0.55, 7, 0.28); var yp = V.balance(ctx, bcx, bench, bw, bh, 0.1) , rp = mob ? 92 : 104;
      D.raw(ctx, function(){ ctx.fillStyle = V.metal(ctx, cx - 9, cx + 9); ctx.fillRect(cx - 9, yp, 18, by - yp + 1); ctx.fillStyle = dk ? "#2b384c" : "#7c8898"; ctx.beginPath(); ctx.ellipse(cx, yp + 3, rp, 8, 0, 0, 6.2832); ctx.fill(); ctx.fillStyle = V.metal(ctx, cx - rp, cx + rp); ctx.beginPath(); ctx.ellipse(cx, yp, rp, 8, 0, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "rgba(19,35,58,.3)"; ctx.lineWidth = 1; ctx.stroke(); });
      var lw = mob ? 128 : 150, lx = bcx - bw / 2 + 14; V.lcd(ctx, lx, by + 12, lw, 38, fx(R.mn, 2) + " g", mob ? 23 : 26);
      var bx = lx + lw + 14, bl = bcx + bw / 2 - 12 - bx; G.bou = [bx, by + 14, bx + bl, by + 48]; D.raw(ctx, function(){ D.rr(ctx, bx, by + 14, bl, 34, 8); ctx.fillStyle = lum ? D.lin(ctx, 0, by + 14, 0, by + 48, [[0, "#e26a3c"], [1, "#c14a1f"]]) : dk ? "#2a3950" : "#e3e9f1"; ctx.fill(); ctx.strokeStyle = "rgba(19,35,58,.2)"; ctx.lineWidth = 1; ctx.stroke(); D.T(ctx, D.pick(ctx, lum ? ["lampe allumée", "lampe : oui"] : ["allumer la lampe", "allumer"], 13.5, 800, bl - 12), bx + bl / 2, by + 31.5, {s:13.5, w:800, c:lum ? "#ffffff" : dk ? "#d6e1f2" : "#24344c"}); });
      /* creuset en porcelaine : fond, cristaux, paroi avant */
      var yb = yp - 3, ch = 66, yr = yb - ch, rt = mob ? 84 : 92, rb = 46, ry = 13, sc = Math.cbrt(R.mi / 12.5), hw = Math.min(rt - 9, 64 * sc * (mob ? 1 : 1.07)), hp = 44 * sc, top = yr + 4 - hp;
      V.shadow(ctx, cx, yb + 2, rb * 1.4, 5, 0.3);
      D.raw(ctx, function(){ ctx.fillStyle = dk ? "#5d6b80" : "#c3ccd7"; ctx.beginPath(); ctx.ellipse(cx, yr, rt, ry, 0, 0, 6.2832); ctx.fill(); ctx.fillStyle = dk ? "#3d4a5e" : "#a4b0bf"; ctx.beginPath(); ctx.ellipse(cx, yr + 2, rt - 6, ry - 3, 0, 0, 6.2832); ctx.fill();
        /* halo de la lampe */
        if (lum){ ctx.save(); var g = D.lin(ctx, 0, yL + 14, 0, yr + 8, [[0, "rgba(255,120,50,.42)"], [1, "rgba(255,120,50,.05)"]]); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(cx - rl * 0.72, yL + 14); ctx.lineTo(cx + rl * 0.72, yL + 14); ctx.lineTo(cx + rt * 0.96, yr); ctx.lineTo(cx - rt * 0.96, yr); ctx.closePath(); ctx.fill(); ctx.restore(); }
        CR.forEach(function(q){ var u = D.u(R.f, q.d, q.d + 0.26), bas = D.mix(R.q[3], R.q[4], u), col = D.shade(bas, q.l * (u > 0.5 ? 0.5 : 1)); cristal(ctx, cx + q.x * hw, yr + 6 - q.y * hp, 8.6 * q.s * Math.sqrt(sc), q.a, col); });
        /* paroi avant */
        ctx.save(); ctx.shadowColor = "rgba(10,20,35,.2)"; ctx.shadowBlur = 6; ctx.shadowOffsetY = 2; ctx.beginPath(); ctx.moveTo(cx - rt, yr); ctx.bezierCurveTo(cx - rt + 4, yr + ch * 0.6, cx - rb - 8, yb, cx - rb, yb); ctx.lineTo(cx + rb, yb); ctx.bezierCurveTo(cx + rb + 8, yb, cx + rt - 4, yr + ch * 0.6, cx + rt, yr); ctx.ellipse(cx, yr, rt, ry, 0, 0, Math.PI); ctx.closePath(); ctx.fillStyle = D.lin(ctx, cx - rt, 0, cx + rt, 0, dk ? [[0, "#8291a8"], [0.3, "#d5deea"], [0.7, "#9fadc2"], [1, "#66758c"]] : [[0, "#d3dbe5"], [0.3, "#ffffff"], [0.7, "#e6ebf1"], [1, "#b9c4d1"]]); ctx.fill(); ctx.restore();
        ctx.strokeStyle = dk ? "#dbe4f0" : "#ffffff"; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(cx, yr, rt - 1, ry, 0, 0.02, Math.PI - 0.02); ctx.stroke(); ctx.strokeStyle = "rgba(19,35,58,.28)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.ellipse(cx, yr, rt, ry, 0, 0, Math.PI); ctx.stroke(); ctx.beginPath(); ctx.moveTo(cx - rt, yr); ctx.bezierCurveTo(cx - rt + 4, yr + ch * 0.6, cx - rb - 8, yb, cx - rb, yb); ctx.lineTo(cx + rb, yb); ctx.bezierCurveTo(cx + rb + 8, yb, cx + rt - 4, yr + ch * 0.6, cx + rt, yr); ctx.stroke(); });
      /* vapeur : volutes et molécules d'eau, d'autant plus que la masse baisse vite */
      var vit = lum && !fini ? 6 * (st.t / TS) * (1 - st.t / TS) / 1.5 : 0; st.vap = st.vap == null ? 0 : st.vap; var va = vit;
      if (va > 0.03) D.raw(ctx, function(){ for (i = 0; i < 22; i++){ var ph = (st.T * 0.34 + V.hs(i, 11)) % 1, sd = i % 2 ? 1 : -1, xx = cx + sd * (12 + V.hs(i, 12) * hw * 0.8 + ph * ph * (mob ? 62 : 104)) + Math.sin(st.T * 1.7 + i) * 5, yy = D.lerp(top + 14, y0 + (sd > 0 ? 40 : 26), ph), al = va * Math.sin(Math.PI * ph); if (xx > colX - 16 || xx < 24) continue;
          if (i % 3){ var r = 9 + 15 * ph; ctx.fillStyle = D.rad(ctx, xx, yy, 0, r, [[0, dk ? "rgba(200,220,245," + 0.34 * al + ")" : "rgba(120,150,190," + 0.34 * al + ")"], [1, "rgba(150,175,210,0)"]]); ctx.beginPath(); ctx.arc(xx, yy, r, 0, 6.2832); ctx.fill(); } } });
      if (va > 0.03) for (i = 0; i < 14; i++){ var pm = (st.T * 0.3 + V.hs(i, 21)) % 1, s2 = i % 2 ? 1 : -1, xm = cx + s2 * (rl * 0.5 + V.hs(i, 22) * 26 + pm * (mob ? 36 : 62)), ym = D.lerp(top + 26, y0 + 58, pm); if (xm > colX - 14 || xm < 26) continue; V.eau(ctx, xm, ym, mob ? 5.4 : 6.2, st.T * 1.4 + i, Math.min(1, va * 1.5) * Math.min(1, 4 * pm, 5 * (1 - pm))); }
      /* lampe infrarouge */
      G.lampe = [cx - rl, yL - 30, cx + rl, yL + 22];
      D.raw(ctx, function(){ ctx.save(); ctx.shadowColor = "rgba(10,20,35,.25)"; ctx.shadowBlur = 8; ctx.shadowOffsetY = 3; ctx.beginPath(); ctx.moveTo(cx - rl, yL + 14); ctx.bezierCurveTo(cx - rl, yL - 16, cx - rl * 0.5, yL - 26, cx, yL - 26); ctx.bezierCurveTo(cx + rl * 0.5, yL - 26, cx + rl, yL - 16, cx + rl, yL + 14); ctx.closePath(); ctx.fillStyle = D.lin(ctx, cx - rl, 0, cx + rl, 0, dk ? [[0, "#33425a"], [0.35, "#71829c"], [1, "#2a374b"]] : [[0, "#5a687b"], [0.35, "#aab6c4"], [1, "#4b586a"]]); ctx.fill(); ctx.restore();
        var gl = lum ? 0.85 + 0.15 * Math.sin(st.T * 9) : 0; if (gl){ ctx.fillStyle = D.rad(ctx, cx, yL + 14, 2, rl * 1.1, [[0, "rgba(255,150,70," + 0.75 * gl + ")"], [1, "rgba(255,120,50,0)"]]); ctx.beginPath(); ctx.ellipse(cx, yL + 15, rl * 1.1, 15, 0, 0, 6.2832); ctx.fill(); }
        D.rr(ctx, cx - rl * 0.78, yL + 9, rl * 1.56, 9, 4.5); ctx.fillStyle = lum ? D.lin(ctx, 0, yL + 9, 0, yL + 18, [[0, "#ffd9a0"], [0.5, "#ff7b32"], [1, "#d8431a"]]) : dk ? "#8494ab" : "#d5dce5"; ctx.fill(); ctx.strokeStyle = "rgba(19,35,58,.3)"; ctx.lineWidth = 1; ctx.stroke();
        D.T(ctx, D.pick(ctx, ["lampe infrarouge"], 13, 800, rl * 1.7), cx, yL - 6, {s:13, w:800, c:"#ffffff"}); });
      if (!on && !st.run && st.t <= 0){ var ap = (st.T * 0.8) % 1; ctx.save(); ctx.strokeStyle = D.rgba(D.ORANGE, 0.75 * (1 - ap)); ctx.lineWidth = 2.6; D.rr(ctx, bx - 1 - 5 * ap, by + 13 - 5 * ap, bl + 2 + 10 * ap, 36 + 10 * ap, 9 + 4 * ap); ctx.stroke(); ctx.restore(); }
      /* ---- carte du bas : la courbe, puis le calcul ---- */
      var y1 = y0 + h0 + 8, h1 = 616 - y1 - 10; D.card(ctx, 10, y1, W - 20, h1);
      if (!on){ var cible = st.tab != null ? st.tab : fini && !st.drag ? 1 : 0; st.cal += (cible - st.cal) * Math.min(1, (st.dt || 0) * 9); if (Math.abs(cible - st.cal) < 0.01) st.cal = cible; }
      var tx = W - 22; G.t1 = ong(ctx, "calcul", tx, y1 + 20, st.cal > 0.5); G.t0 = ong(ctx, "courbe", G.t1[0] - 6, y1 + 20, st.cal <= 0.5);
      if (st.cal < 0.5){ ctx.save(); ctx.globalAlpha = 1 - 2 * st.cal; var ym1 = Math.ceil(R.mi / 5) * 5, pas = ym1 > 15 ? 10 : 5, yt = [], xt = []; for (i = 0; i <= ym1; i += pas) yt.push([i, String(i)]); for (i = 0; i <= TM; i += 2) xt.push([i, String(i)]);
        D.T(ctx, "masse lue (g)", 24, y1 + 20, {s:13.5, w:800, a:"left"});
        var a = D.plot(ctx, {L:50, R:W - (mob ? 82 : 96), T:y1 + 44, B:y1 + h1 - 24, x0:0, x1:TM, y0:0, y1:ym1, xt:xt, yt:yt}), P = [], u; for (u = 0; u < st.t; u += 0.1) P.push([a.X(u), a.Y(calc(u).mn)]); P.push([a.X(st.t), a.Y(R.mn)]);
        D.T(ctx, "t (min)", a.R + 10, a.B, {s:13, w:700, c:D.MUT, a:"left"}); D.line(ctx, [[a.L, a.Y(R.mi)], [a.R, a.Y(R.mi)]], D.MUT, 1.2, [4, 4]);
        if (P.length > 1) D.line(ctx, P, D.BLUE, 3); if (st.cal < 0.5){ G.pt = [a.X(st.t), a.Y(R.mn)]; G.ix = a.ix; } else G.pt = null;
        /* l'écart avec le départ : l'eau partie */
        if (R.pe > 0.02 && a.Y(R.mn) - a.Y(R.mi) > 9){ var xf = a.R + 9; D.arrow(ctx, xf, a.Y(R.mi), xf, a.Y(R.mn), D.OTX, 2.4, 8); D.line(ctx, [[a.X(st.t) + 8, a.Y(R.mn)], [xf + 5, a.Y(R.mn)]], D.OTX, 1.2, [3, 3]); D.T(ctx, "eau", xf + 9, (a.Y(R.mi) + a.Y(R.mn)) / 2 - 7, {s:13.5, w:800, c:D.OTX, a:"left"}); D.T(ctx, on && dt < 9.7 ? "partie" : "− " + fx(R.pe, 2) + (mob ? "" : " g"), xf + 9, (a.Y(R.mi) + a.Y(R.mn)) / 2 + 8, {s:13.5, w:800, c:D.OTX, a:"left"}); }
        D.dot(ctx, a.X(st.t), a.Y(R.mn), D.BLUE, 7); if (!on && !st.drag && !st.run && st.t > 0) D.appel(ctx, a.X(st.t), a.Y(R.mn), 9, D.ORANGE, st.T); ctx.restore(); } else G.pt = null;
      if (st.cal > 0.5){ ctx.save(); var al0 = 2 * st.cal - 1; ctx.globalAlpha = al0; var xi = 40, xe = 62, rA = y1 + 55, rB = y1 + 98, rC = y1 + 142, rD = y1 + 181, s0 = mob ? 15 : 16.5, ok = R.pe > 0.004, col = fini ? D.GREEN : D.RED;
        D.T(ctx, "n = m / M", 24, y1 + 20, {s:13.5, w:800, a:"left"}); ctx.globalAlpha = al0 * st.a; V.eau(ctx, xi - 3, rA, 9, 0.6); D.eq(ctx, ["eau : ", {f:[[[fx(R.pe, 2) + " g", D.BLUE]], ["18 g/mol"]]}, ok ? " ≈ " : " = ", [V.sig(R.ne, 3) + " mol", D.BLUE]], xe, rA, {s:s0, a:"left", mx:W - xe - 24});
        ctx.globalAlpha = al0 * st.b; D.raw(ctx, function(){ [[-8, 3], [4, 4], [-2, -4]].forEach(function(q, j){ cristal(ctx, xi - 3 + q[0], rB + q[1], 8, j * 1.1 + 0.3, fini ? "#e6eaee" : D.mix(R.q[3], "#e6eaee", R.f)); }); }); D.eq(ctx, ["sel : ", {f:[[[fx(R.mn, 2) + " g", D.OTX]], [D.nz(R.Man, 1) + " g/mol"]]}, " ≈ ", [V.sig(R.ns, 3) + " mol", D.OTX]], xe, rB, {s:s0, a:"left", mx:W - xe - 24});
        ctx.globalAlpha = al0 * st.x; D.eq(ctx, ok ? [["x", col], " = ", {f:[[[V.sig(R.ne, 3), D.BLUE]], [[V.sig(R.ns, 3), D.OTX]]]}, " ≈ ", [fx(R.x, fini ? 0 : 1), col], fini ? "" : ["  trop petit", col]] : ["pas encore d'eau partie"], 24, rC, {s:s0 + 2, a:"left", c:D.INK, mx:W - 50});
        /* la formule en molécules */
        if (fini && st.mol > 0){ var nx = R.q[1], px = 24, rr = nx > 7 ? (mob ? 6.4 : 8) : 8.6, stp = Math.min(rr * 3.1, (W - 48 - 136 - (nx > 9 ? 62 : 48)) / nx); ctx.globalAlpha = al0 * D.u(st.mol, 0, 0.12); px += D.T(ctx, "1 " + nom, px, rD, {s:14.5, w:800, a:"left"}) + 14; V.ball(ctx, px, rD, 10, R.q[5]); V.ball(ctx, px + 16, rD, 10.5, R.q[6]); px += 34; px += D.T(ctx, "+", px, rD, {s:16, w:800, a:"left"}) + rr * 2.1;
          for (i = 0; i < nx; i++){ var e = D.ease(D.u(st.mol, 0.12 + 0.75 * i / nx, 0.2 + 0.75 * (i + 1) / nx)); ctx.globalAlpha = al0 * e; V.eau(ctx, px + i * stp, rD + (1 - e) * -26, rr, 1.57); } ctx.globalAlpha = al0 * D.u(st.mol, 0.9, 1); D.T(ctx, nx + " H₂O", px + (nx - 1) * stp + rr * 1.7 + 4, rD, {s:14.5, w:800, a:"left", c:D.GREEN}); }
        else if (!fini && ok) D.fit(ctx, ["le sel n'est pas sec : chauffe jusqu'à masse constante", "chauffe jusqu'à masse constante"], 24, rD, W - 48, {s:14, w:800, c:D.RED, a:"left"});
        ctx.restore(); }
      VW.end();
      /* ---- cases et note ---- */
      var q1 = on && dt < 9.7, q2 = on && (dt < 11.3 || dt > 18.4 && dt < 21.1);
      ro.set(0, fx(R.mn, 2) + " g"); ro.set(1, q1 ? "?" : fx(R.pe, 2) + " g"); ro.set(2, q2 ? "?" : R.pe < 0.004 ? "—" : fini ? String(R.q[1]) : st.run ? "…" : fx(R.x, 1) + " (trop petit)");
      var bas = " Creuset taré : la balance affiche la masse du contenu. Durées de chauffage : valeurs d'exemple. Pour le sulfate de cuivre, la dernière molécule d'eau ne part que vers 200 °C. Masses molaires : eau 18 g/mol, " + nom + " " + D.nz(R.Man, 1) + " g/mol.";
      if (on && dt < 11.3) nt("Le sel hydraté enferme de l'eau dans ses cristaux. On chauffe : tant que la masse baisse, l'eau s'en va." + bas);
      else if (on && dt < 18.4 || !on && fini) nt("Masse constante : le sel est sec. Pour 1 " + nom + ", " + R.q[1] + " molécules d'eau étaient parties en vapeur : la formule est " + nom + "·" + R.q[1] + "H₂O." + (R.q[0] === "CuSO4" ? " Une goutte d'eau sur ce solide blanc le ferait redevenir bleu : c'est le test de l'eau." : " Ce sel reste blanc : seule la balance dit que c'est fini.") + bas, "ok");
      else if (on || st.t > 0 && !st.run) nt("Chauffage arrêté trop tôt : une partie de l'eau est encore dans le sel" + (on && dt < 21.1 ? "." : ", donc le x calculé est trop petit.") + " Continue jusqu'à ce que la masse ne bouge plus." + bas, "warn");
      else nt((st.run ? "La masse baisse encore : attends qu'elle ne bouge plus." : "Les cristaux sont pesés. Clique sur la lampe pour chasser l'eau.") + bas);
    }
    start(); k.draw(function(){ st.wake = 6; render(); });
    k.loop(function(){ var dt = tick(); st.T += dt; st.dt = dt;
      if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); }
      else if (st.run){ st.t = Math.min(TM, st.t + dt * 1.35); tt.set(Math.round(st.t * 2) / 2); st.wake = 6; if (st.t >= TM) st.run = false; }
      if (demo.on || (st.wake -= dt) > 0) render(); }).play();
  }
});
})();
/* </v8 c4-c03-hydrate> */

SFA.sim({
  id:"c4-c03-centesimale", ch:"c03", tag:"Niche",
  titre:"Quel engrais, quel minerai est le plus riche ?",
  resume:"Pose un sac d'engrais ou une caisse de minerai sur la balance : la loupe fait tourner l'entité chimique en 3D (molécule ou ions du solide) et montre la part de la masse qui revient à l'élément.",
  but:"Choisis une famille, puis clique sur un produit de l'étagère : il se pose sur la balance. Dans la loupe, l'entité (molécule, ou ions du solide ionique) pivote (fais-la tourner à la souris) et les atomes de l'élément sont cerclés d'or ; la barre des masses donne à chaque atome une largeur proportionnelle à sa masse molaire. Règle la masse du sac pour lire la masse d'élément qu'il contient.",
  aRetenir:"Pourcentage massique d'un élément = (nombre d'atomes de l'élément × M(élément)) / M(composé) × 100. Masse d'élément dans un échantillon = masse de l'échantillon × pourcentage / 100. Le composé le plus riche n'est pas celui qui a le plus d'atomes de l'élément, mais celui où l'élément pèse le plus dans la masse totale : NH₃ (82 % d'azote) est plus riche que (NH₄)₂SO₄ (21 %), qui en contient pourtant deux.",
  piege:"Un engrais « 46 % d'azote » ne contient pas 46 % de diazote N₂ : 46 % de sa masse est due à l'élément azote, lié dans la molécule d'urée. Et compter les atomes ne suffit pas : une mole d'atomes H (1 g) pèse 14 fois moins qu'une mole d'atomes N (14 g). Masses molaires arrondies : H 1, C 12, N 14, O 16, Na 23, Mg 24, S 32, Cl 35,5, K 39, Ca 40, Fe 56 g/mol.",
  build:function(k, S){
    var V3 = C4.v3, P = S.draw.palette;
    var MOL = {
      uree:{atoms:[{p:[0, .15, 0], el:"C"}, {p:[0, 1.4, 0], el:"O"}, {p:[-1.15, -.55, 0], el:"N"}, {p:[1.15, -.55, 0], el:"N"}, {p:[-2.1, -.1, 0], el:"H"}, {p:[-1.2, -1.55, 0], el:"H"}, {p:[2.1, -.1, 0], el:"H"}, {p:[1.2, -1.55, 0], el:"H"}], bonds:[[0, 1, 2], [0, 2], [0, 3], [2, 4], [2, 5], [3, 6], [3, 7]]},
      nh3:{atoms:[{p:[0, .3, 0], el:"N"}, {p:[.98, -.1, 0], el:"H"}, {p:[-.49, -.1, .85], el:"H"}, {p:[-.49, -.1, -.85], el:"H"}], bonds:[[0, 1], [0, 2], [0, 3]]},
      hcl:{atoms:[{p:[-.7, 0, 0], el:"H"}, {p:[.6, 0, 0], el:"Cl"}], bonds:[[0, 1]]}
    };
    var G = {
      N:{nom:"Azote (N) dans des engrais", el:"N", l:[
        {f:"CO(NH2)2", nom:"urée", mol:"uree", pk:"sac", col:"#eef1f5"},
        {f:"NH4NO3", nom:"nitrate d'ammonium", ions:[["NH4", 1, 1], ["NO3", -1, 1]], pk:"sac", col:"#dfe8f3"},
        {f:"(NH4)2SO4", nom:"sulfate d'ammonium", ions:[["NH4", 1, 2], ["SO4", -2, 1]], pk:"sac", col:"#efe4cc"},
        {f:"NaNO3", nom:"nitrate de sodium", ions:[["Na", 1, 1], ["NO3", -1, 1]], pk:"sac", col:"#e9e3d3"},
        {f:"KNO3", nom:"nitrate de potassium", ions:[["K", 1, 1], ["NO3", -1, 1]], pk:"sac", col:"#f1e8de"},
        {f:"NH3", nom:"ammoniac liquéfié", mol:"nh3", pk:"citerne", col:"#f4f6f8"}]},
      Fe:{nom:"Fer (Fe) dans des minerais", el:"Fe", l:[
        {f:"FeO", nom:"wüstite", ions:[["Fe", 2, 1], ["O", -2, 1]], pk:"caisse", col:"#40454d"},
        {f:"Fe3O4", nom:"magnétite", ions:[["Fe", 2, 1], ["Fe", 3, 2], ["O", -2, 4]], pk:"caisse", col:"#25282d"},
        {f:"Fe2O3", nom:"hématite", ions:[["Fe", 3, 2], ["O", -2, 3]], pk:"caisse", col:"#8e3b2a"},
        {f:"FeCO3", nom:"sidérite", ions:[["Fe", 2, 1], ["CO3", -2, 1]], pk:"caisse", col:"#a8865a"},
        {f:"FeS2", nom:"pyrite", ions:[["Fe", 2, 1], ["S2", -2, 1]], pk:"caisse", col:"#c9a83a"}]},
      Ca:{nom:"Calcium (Ca) dans des composés", el:"Ca", l:[
        {f:"CaO", nom:"chaux vive", ions:[["Ca", 2, 1], ["O", -2, 1]], pk:"sac", col:"#f2f1ec"},
        {f:"Ca(OH)2", nom:"chaux éteinte", ions:[["Ca", 2, 1], ["OH", -1, 2]], pk:"sac", col:"#e7ecef"},
        {f:"CaCl2", nom:"chlorure de calcium", ions:[["Ca", 2, 1], ["Cl", -1, 2]], pk:"sac", col:"#dde9f0"},
        {f:"CaCO3", nom:"calcaire", ions:[["Ca", 2, 1], ["CO3", -2, 1]], pk:"caisse", col:"#d9d2bf"},
        {f:"CaSO4", nom:"sulfate de calcium", ions:[["Ca", 2, 1], ["SO4", -2, 1]], pk:"sac", col:"#efe9dc"}]},
      Cl:{nom:"Chlore (Cl) dans des composés", el:"Cl", l:[
        {f:"HCl", nom:"chlorure d'hydrogène", mol:"hcl", pk:"bouteille", col:"#9fb0c4"},
        {f:"MgCl2", nom:"chlorure de magnésium", ions:[["Mg", 2, 1], ["Cl", -1, 2]], pk:"sac", col:"#e4edf2"},
        {f:"CaCl2", nom:"chlorure de calcium", ions:[["Ca", 2, 1], ["Cl", -1, 2]], pk:"sac", col:"#dde9f0"},
        {f:"NaCl", nom:"chlorure de sodium", ions:[["Na", 1, 1], ["Cl", -1, 1]], pk:"sac", col:"#f3f4f6"},
        {f:"KCl", nom:"chlorure de potassium", ions:[["K", 1, 1], ["Cl", -1, 1]], pk:"sac", col:"#ecc9bb"}]}
    };
    var c = k.canvas(480); C4.v3.safe(c.ctx);
    C4.adaptH(c, function(w){ return w < 460 ? 600 : 540; });
    var g = k.select("Famille", Object.keys(G).map(function(x){ return [x, G[x].nom]; }), "N", function(){ st.sel = 0; st.fly = null; st.land = 1; build(); });
    var m = k.slider("Masse du sac (ou de la caisse)", 1, 100, 1, 50, "kg");
    var autoT = k.toggle("Défilement automatique des produits", true, function(v){ st.auto = v; st.tt = 0; });
    var ro = k.readouts(["Sur la balance", "% massique", "Masse d'élément", "Le plus riche"]);
    var nt = k.note("", "");
    var st = {sel:0, v:{a:0, b:.12, k:.06, bmin:-.35, bmax:.35, user:0}, t:0, fly:null, land:0, cnt:0, slots:[], unit:null, auto:true, tt:0};
    function goTo(i, from){ st.fromP = st.dispP; st.fromK = st.dispK; st.fly = {from:from, t:0}; st.sel = i; st.land = 0; st.cnt = 0; build(); }
    function fam(){ return G[g.value]; }
    function pct(pr, el){ var cmp = C4.parse(pr.f); return 100 * cmp[el] * C4.MM[el] / C4.M(pr.f); }
    /* entité en 3D : ions placés par l'équilibre des charges, ou molécule */
    function build(){
      var pr = fam().l[st.sel], groups = [];
      if (pr.mol){ var gm = V3.ion({s:"mol", mol:MOL[pr.mol]}); groups.push({g:gm, pos:[0, 0, 0], ang:[0, 0]}); }
      else {
        var list = [];
        pr.ions.forEach(function(d){ for (var i = 0; i < d[2]; i++){ var gi = V3.ion({s:d[0]}); list.push({q:d[1], R:gi.R, g:gi}); } });
        var Pp;
        if (list.length === 2){ var dd = (list[0].R + list[1].R) / 2 + .45; Pp = [[-dd, 0, 0], [dd, 0, 0]]; }
        else Pp = V3.relax(list, 17 + list.length * 7).map(function(p){ return [p[0] * 1.18, p[1] * 1.18, p[2] * 1.18]; });
        list.forEach(function(it, i){ groups.push({g:it.g, pos:Pp[i], ang:[i * 1.7, i * .9]}); });
      }
      var ext = 1.5; groups.forEach(function(q){ ext = Math.max(ext, Math.sqrt(q.pos[0] * q.pos[0] + q.pos[1] * q.pos[1] + q.pos[2] * q.pos[2]) + q.g.R); });
      st.unit = {groups:groups, ext:ext};
    }
    function lay(){
      var W = c.W, H = c.H, mob = W < 460, n = fam().l.length, cols = mob ? 3 : n, rows = Math.ceil(n / cols), rowH = mob ? 112 : 116, yS = 4 + rows * rowH, yf = H - 24;
      var lx = W * .75, R = Math.min(W * .21, (yf - yS) * (mob ? .24 : .25)), ly = yS + 40 + R;
      return {mob:mob, cols:cols, rowH:rowH, yS:yS, yf:yf, sw:W / cols, lx:lx, ly:ly, R:R, bx0:W * .5 + 6, bx1:W - 10, by:ly + R + 34, half:W * .5};
    }
    function slotRect(i, L){ var col = i % L.cols, row = Math.floor(i / L.cols), w = Math.min(L.sw - 18, 78), h = L.rowH - 52; return {x:col * L.sw + (L.sw - w) / 2, y:4 + row * L.rowH + 8, w:w, h:h, row:row}; }
    function bigRect(L){ var w = Math.min(L.half * (L.mob ? .72 : .56), 150), h = Math.min(w * 1.25, (L.yf - L.yS) * .52); return {x:L.half * .58 - w / 2, y:L.yf - 16 - h, w:w, h:h}; }
    c.pointer(function(type, p){
      var L = lay();
      if (type === "move"){ var over = p.y < L.yS ? "pointer" : (Math.hypot(p.x - L.lx, p.y - L.ly) < L.R ? "grab" : "default"); c.cv.style.cursor = over; return; }
      if (type === "down" && p.y < L.yS){ var n = fam().l.length; for (var i = 0; i < n; i++){ var r = slotRect(i, L); if (p.x > r.x - 8 && p.x < r.x + r.w + 8 && p.y > r.y - 6 && p.y < r.y + r.h + 30 && i !== st.sel){ if (st.auto){ st.auto = false; autoT.set(false); } goTo(i, r); k.redraw(); return; } } return; }
      V3.orbit(st.v, type, p); st.v.a = Math.max(-.6, Math.min(.6, st.v.a));
    });
    build();
    var lp = k.loop(function(dt){ st.t += dt; if (st.v.user > 0) st.v.user -= dt; else if (st.v.lx == null) st.v.a = .6 * Math.sin(st.t * .55);
      if (st.fly){ st.fly.t += dt * 1.4; if (st.fly.t >= 1){ st.fly = null; st.land = 0; st.cnt = 0; } }
      else { if (st.land < 1) st.land = Math.min(1, st.land + dt * 1.5); if (st.land > .5) st.cnt = Math.min(1, st.cnt + dt / 1.3); }
      if (st.auto && !st.fly){ st.tt += dt; if (st.tt > 5.5){ st.tt = 0; var L = lay(), n = fam().l.length, nx = (st.sel + 1) % n; goTo(nx, slotRect(nx, L)); } }
      k.redraw(); });
    /* caillou irrégulier en volume */
    function rock(ctx, x, y, r, col, rnd){
      var n = 7, pts = []; for (var i = 0; i < n; i++){ var a = i / n * 6.2832 + rnd() * .5, rr = r * (.75 + .35 * rnd()); pts.push([x + Math.cos(a) * rr, y + Math.sin(a) * rr * .8]); }
      var g = ctx.createRadialGradient(x - r * .4, y - r * .45, r * .1, x, y, r * 1.1); g.addColorStop(0, V3.shade(col, .55)); g.addColorStop(.5, col); g.addColorStop(1, V3.shade(col, -.5));
      ctx.fillStyle = g; ctx.beginPath(); pts.forEach(function(p, i){ if (i) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "rgba(0,0,0,.25)"; ctx.lineWidth = .8; ctx.stroke();
    }
    /* ---------- dessin des emballages ---------- */
    function pack(ctx, pr, x, y, w, h, big, ghost){
      ctx.save(); if (ghost) ctx.globalAlpha = .22;
      var col = pr.col;
      if (pr.pk === "sac"){
        var gr = ctx.createLinearGradient(x, 0, x + w, 0); gr.addColorStop(0, V3.shade(col, -.28)); gr.addColorStop(.35, V3.shade(col, .25)); gr.addColorStop(.7, col); gr.addColorStop(1, V3.shade(col, -.35));
        ctx.fillStyle = gr; ctx.beginPath(); var t = y + h * .12;
        ctx.moveTo(x + w * .14, t); ctx.quadraticCurveTo(x + w * .5, t + h * .05, x + w * .86, t); ctx.quadraticCurveTo(x + w * 1.04, y + h * .55, x + w * .95, y + h * .94); ctx.quadraticCurveTo(x + w * .5, y + h * 1.03, x + w * .05, y + h * .94); ctx.quadraticCurveTo(x - w * .04, y + h * .55, x + w * .14, t); ctx.fill();
        ctx.strokeStyle = "rgba(60,70,85,.35)"; ctx.lineWidth = 1; ctx.stroke();
        ctx.fillStyle = V3.shade(col, -.12); ctx.beginPath(); ctx.moveTo(x + w * .2, t + 1); ctx.lineTo(x + w * .32, y); ctx.lineTo(x + w * .68, y); ctx.lineTo(x + w * .8, t + 1); ctx.closePath(); ctx.fill();
        ctx.setLineDash([3, 3]); ctx.strokeStyle = "rgba(60,70,85,.45)"; ctx.beginPath(); ctx.moveTo(x + w * .2, t + 3); ctx.quadraticCurveTo(x + w * .5, t + h * .05 + 3, x + w * .8, t + 3); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = "rgba(255,255,255,.93)"; C4.rr(ctx, x + w * (big ? .14 : .07), y + h * .34, w * (big ? .72 : .86), h * .4, 4); ctx.fill(); ctx.strokeStyle = "#1f4b9e"; ctx.lineWidth = big ? 2 : 1.2; ctx.stroke();
      } else if (pr.pk === "caisse"){
        var yb = y + h * .3, gw = ctx.createLinearGradient(0, yb, 0, y + h); gw.addColorStop(0, "#b98a52"); gw.addColorStop(1, "#80592f"); ctx.fillStyle = gw; ctx.fillRect(x, yb, w, h * .7);
        ctx.strokeStyle = "rgba(60,35,15,.5)"; ctx.lineWidth = 1; for (var i = 1; i < 4; i++){ ctx.beginPath(); ctx.moveTo(x, yb + h * .7 * i / 4); ctx.lineTo(x + w, yb + h * .7 * i / 4); ctx.stroke(); }
        ctx.fillStyle = "#6b4626"; ctx.fillRect(x, yb, w * .08, h * .7); ctx.fillRect(x + w * .92, yb, w * .08, h * .7);
        var r = C4.rnd(pr.f.length * 13 + 5);
        for (var j = 0; j < 9; j++){ var rx = x + w * (.12 + .76 * r()), ry = yb - h * .02 - h * .2 * r() * (1 - Math.abs(rx - x - w / 2) / w), rr = w * (.08 + .06 * r()); rock(ctx, rx, ry, rr, col, r); if (pr.f === "FeS2"){ ctx.fillStyle = "rgba(255,250,200," + (.4 + .4 * Math.sin(st.t * 3 + j)) + ")"; ctx.fillRect(rx - rr * .3, ry - rr * .5, 2, 2); } }
        ctx.fillStyle = "rgba(255,255,255,.92)"; C4.rr(ctx, x + w * .14, y + h * .5, w * .72, h * .3, 4); ctx.fill(); ctx.strokeStyle = "#5b3a1c"; ctx.lineWidth = big ? 2 : 1.2; ctx.stroke();
      } else if (pr.pk === "citerne"){
        var cy = y + h * .45, rh = h * .26, gc = ctx.createLinearGradient(0, cy - rh, 0, cy + rh); gc.addColorStop(0, "#ffffff"); gc.addColorStop(.4, "#e9edf2"); gc.addColorStop(1, "#a6b1bf");
        ctx.fillStyle = "#6b7788"; ctx.fillRect(x + w * .2, cy + rh * .6, w * .06, h * .55 - rh * .6); ctx.fillRect(x + w * .74, cy + rh * .6, w * .06, h * .55 - rh * .6);
        ctx.fillStyle = gc; ctx.beginPath(); ctx.moveTo(x + rh * .6, cy - rh); ctx.lineTo(x + w - rh * .6, cy - rh); ctx.ellipse(x + w - rh * .6, cy, rh * .6, rh, 0, -Math.PI / 2, Math.PI / 2); ctx.lineTo(x + rh * .6, cy + rh); ctx.ellipse(x + rh * .6, cy, rh * .6, rh, 0, Math.PI / 2, 3 * Math.PI / 2); ctx.fill();
        ctx.fillStyle = "#6b7788"; ctx.fillRect(x + w * .46, cy - rh - 6, w * .08, 6);
        ctx.fillStyle = "rgba(255,255,255,.95)"; C4.rr(ctx, x + w * .16, cy - rh * .62, w * .68, rh * 1.24, 4); ctx.fill(); ctx.strokeStyle = "#1f4b9e"; ctx.lineWidth = big ? 2 : 1.2; ctx.stroke();
      } else {
        var bw = w * .5, bx = x + (w - bw) / 2, gb = ctx.createLinearGradient(bx, 0, bx + bw, 0); gb.addColorStop(0, V3.shade(col, -.35)); gb.addColorStop(.35, V3.shade(col, .4)); gb.addColorStop(1, V3.shade(col, -.45));
        ctx.fillStyle = gb; ctx.beginPath(); ctx.moveTo(bx, y + h); ctx.lineTo(bx, y + h * .22); ctx.quadraticCurveTo(bx + bw / 2, y + h * .04, bx + bw, y + h * .22); ctx.lineTo(bx + bw, y + h); ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#5d6a7c"; ctx.fillRect(bx + bw * .38, y, bw * .24, h * .1);
        ctx.fillStyle = "rgba(255,255,255,.93)"; C4.rr(ctx, x + w * .1, y + h * .4, w * .8, h * .32, 4); ctx.fill(); ctx.strokeStyle = "#1f4b9e"; ctx.lineWidth = big ? 2 : 1.2; ctx.stroke();
      }
      ctx.restore();
      if (ghost) return;
      var ly = pr.pk === "caisse" ? y + h * .65 : pr.pk === "citerne" ? y + h * .45 : pr.pk === "sac" ? y + h * .54 : y + h * .56;
      var fs = big ? Math.max(12, Math.min(20, w * (pr.f.length > 6 ? .14 : .2))) : 13; if (!big){ ctx.save(); ctx.font = "800 13px Mulish, system-ui, sans-serif"; var tw = ctx.measureText(C4.uni(pr.f)).width; ctx.restore(); fs = Math.max(11, Math.min(13, 13 * w * .76 / tw)); }
      S.draw.text(c, C4.uni(pr.f), x + w / 2, ly - (big ? h * .05 : 0), {size:fs, color:"#0f1b2d", weight:800});
      if (big){ ctx.save(); ctx.font = "700 12px Mulish, system-ui, sans-serif"; var nw = ctx.measureText(pr.nom).width; ctx.restore(); var lw = w * (pr.pk === "bouteille" ? .8 : .7); if (nw <= lw) S.draw.text(c, pr.nom, x + w / 2, ly + h * .08, {size:12, color:"#5f6b7a", weight:700}); else if (nw * 11 / 12 <= lw) S.draw.text(c, pr.nom, x + w / 2, ly + h * .08, {size:11, color:"#5f6b7a", weight:700}); }
    }
    k.draw(function(){
      if (!st.unit) return;
      var ctx = c.ctx, W = c.W, H = c.H, L = lay(), F = fam(), el = F.el, n = F.l.length, pr = F.l[st.sel], p0 = pct(pr, el), mm = m.value;
      var best = 0; F.l.forEach(function(q, i){ if (pct(q, el) > pct(F.l[best], el)) best = i; });
      c.clear();
      /* entrepôt : mur de planches, sol */
      var gw = ctx.createLinearGradient(0, 0, 0, L.yf); gw.addColorStop(0, "#f3ede3"); gw.addColorStop(1, "#e2d6c2"); ctx.fillStyle = gw; ctx.fillRect(0, 0, W, L.yf);
      ctx.strokeStyle = "rgba(120,90,55,.13)"; ctx.lineWidth = 1; for (var px = 0; px < W; px += 46){ ctx.beginPath(); ctx.moveTo(px, 0); ctx.lineTo(px, L.yf); ctx.stroke(); }
      var gf = ctx.createLinearGradient(0, L.yf, 0, H); gf.addColorStop(0, "#9aa3ad"); gf.addColorStop(1, "#6f7883"); ctx.fillStyle = gf; ctx.fillRect(0, L.yf, W, H - L.yf);
      /* étagère */
      for (var rI = 0; rI * L.cols < n; rI++){ var sy = 4 + (rI + 1) * L.rowH - 44; var gs = ctx.createLinearGradient(0, sy, 0, sy + 10); gs.addColorStop(0, "#a67a48"); gs.addColorStop(1, "#7a5631"); ctx.fillStyle = gs; ctx.fillRect(6, sy, W - 12, 10); ctx.fillStyle = "rgba(0,0,0,.12)"; ctx.fillRect(6, sy + 10, W - 12, 4); }
      F.l.forEach(function(q, i){
        var r = slotRect(i, L), on = i === st.sel, pc = pct(q, el), sy = 4 + (r.row + 1) * L.rowH - 44;
        V3.shadow(ctx, r.x + r.w / 2, sy, r.w * .5, 4, .25);
        pack(ctx, q, r.x, r.y, r.w, r.h, false, on);
        /* jauge du % sous chaque produit : on compare d'un coup d'œil */
        var gw2 = Math.min(L.sw - 12, 84), gx2 = r.x + r.w / 2 - gw2 / 2, gy2 = sy + 13;
        ctx.fillStyle = "rgba(255,255,255,.75)"; C4.rr(ctx, gx2, gy2, gw2, 7, 3); ctx.fill();
        ctx.fillStyle = i === best ? "#24775a" : on ? "#1f4b9e" : "#8d99aa"; C4.rr(ctx, gx2, gy2, Math.max(3, gw2 * pc / 100), 7, 3); ctx.fill();
        S.draw.text(c, S.fmt(pc, 1).replace(" ", "") + "\u00a0%", r.x + r.w / 2, sy + 31, {size:i === best ? 15 : 13, color:i === best ? "#1d5e47" : on ? "#1f4b9e" : "#2c3a4e", weight:800});
      });
      /* balance au sol */
      var b = bigRect(L), drop = st.land < 1 ? Math.sin(st.land * Math.PI) * 6 * (1 - st.land) : 0, px0 = L.half * .1, px1 = L.half * .96, py = L.yf - 14;
      V3.shadow(ctx, (px0 + px1) / 2, L.yf + 2, (px1 - px0) * .55, 7, .35);
      var gp = ctx.createLinearGradient(0, py, 0, py + 14); gp.addColorStop(0, "#d6dce4"); gp.addColorStop(.3, "#8d98a7"); gp.addColorStop(1, "#4f5a69"); ctx.fillStyle = gp; C4.rr(ctx, px0, py + drop * .3, px1 - px0, 14, 3); ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255,.5)"; ctx.lineWidth = 1; for (var q2 = px0 + 10; q2 < px1 - 6; q2 += 9){ ctx.beginPath(); ctx.moveTo(q2, py + 2 + drop * .3); ctx.lineTo(q2 + 4, py + 2 + drop * .3); ctx.stroke(); }
      var dw = Math.min(118, L.half * .5), dx = 10, dy = L.yS + 12;
      ctx.fillStyle = "#5d6a7c"; ctx.fillRect(dx + 14, dy + 58, 6, py - dy - 58);
      ctx.save(); ctx.shadowColor = "rgba(0,0,0,.25)"; ctx.shadowBlur = 8; ctx.shadowOffsetY = 3; ctx.fillStyle = "#1c2735"; C4.rr(ctx, dx, dy, dw, 62, 8); ctx.fill(); ctx.restore();
      ctx.fillStyle = "#0b1f17"; C4.rr(ctx, dx + 6, dy + 6, dw - 12, 30, 4); ctx.fill();
      var shown = st.fly ? null : mm * (st.land < 1 ? 1 + .04 * Math.sin(st.land * 14) * (1 - st.land) : 1), cntE = C4.ease(st.cnt);
      var fP = st.fromP == null ? p0 : st.fromP, fK = st.fromK == null ? mm * p0 / 100 : st.fromK, dP = st.fly ? fP : C4.lerp(fP, p0, cntE), dK = st.fly ? fK : C4.lerp(fK, mm * p0 / 100, cntE);
      if (!st.fly && cntE >= 1){ dP = p0; dK = mm * p0 / 100; } st.dispP = dP; st.dispK = dK;
      S.draw.text(c, shown == null ? "– – – kg" : S.fmt(shown, 1) + " kg", dx + dw / 2, dy + 22, {size:Math.min(18, dw / 6), color:"#7cf0a5", mono:true, weight:600});
      S.draw.text(c, (L.mob ? "" : "dont ") + el + " : " + (st.fly ? "– – –" : S.fmt(dK, 1) + " kg"), dx + dw / 2, dy + 49, {size:12.5, color:"#ffd27a"});
      if (st.fly){ var e = C4.ease(st.fly.t), fr = st.fly.from; pack(ctx, pr, C4.lerp(fr.x, b.x, e), C4.lerp(fr.y, b.y, e) - Math.sin(e * Math.PI) * 30, C4.lerp(fr.w, b.w, e), C4.lerp(fr.h, b.h, e), e > .6, false); }
      else { V3.shadow(ctx, b.x + b.w / 2, py + 1, b.w * .5, 5, .35); pack(ctx, pr, b.x, b.y + drop, b.w, b.h, true, false); }
      /* loupe : entité en 3D */
      var lx = L.lx, ly = L.ly, R = L.R, sc = R * 1.02 / st.unit.ext;
      ctx.save(); ctx.strokeStyle = "#4f5a69"; ctx.lineWidth = Math.max(8, R * .1); ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(lx - R * .72, ly + R * .72); ctx.lineTo(lx - R * 1.12, ly + R * 1.12); ctx.stroke();
      var gl = ctx.createRadialGradient(lx - R * .3, ly - R * .35, R * .1, lx, ly, R); gl.addColorStop(0, "#ffffff"); gl.addColorStop(1, "#dfe8f2"); ctx.fillStyle = gl; ctx.beginPath(); ctx.arc(lx, ly, R, 0, 6.2832); ctx.fill(); ctx.restore();
      ctx.save(); ctx.beginPath(); ctx.arc(lx, ly, Math.max(0, R - 2), 0, 6.2832); ctx.clip();
      var items = [];
      st.unit.groups.forEach(function(q){ var pts = q.g.atoms.map(function(a){ var w = V3.spin(a.p, q.ang[0], q.ang[1]); return V3.proj([q.pos[0] + w[0], q.pos[1] + w[1], q.pos[2] + w[2]], st.v, sc, lx, ly); });
        q.g.bonds.forEach(function(bd){ items.push({z:(pts[bd[0]].z + pts[bd[1]].z) / 2 - .05, bond:[pts[bd[0]], pts[bd[1]]], n:bd[2]}); });
        q.g.atoms.forEach(function(a, j){ items.push({z:pts[j].z, p:pts[j], a:a}); }); });
      items.sort(function(x, y){ return x.z - y.z; }).forEach(function(it){
        if (it.bond){ V3.bondN(ctx, it.bond[0], it.bond[1], Math.max(2, sc * .2), "#9aa5b4", it.n); return; }
        var r = it.a.r * sc * it.p.s, hot = it.a.el === el;
        V3.ball(ctx, it.p.x, it.p.y, r, it.a.col);
        if (hot){ ctx.save(); ctx.strokeStyle = "rgba(224,168,0," + (.75 + .25 * Math.sin(st.t * 4)) + ")"; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(it.p.x, it.p.y, r + 3, 0, 6.2832); ctx.stroke(); ctx.restore(); }
      });
      ctx.restore();
      ctx.save(); var gr2 = ctx.createLinearGradient(lx - R, ly - R, lx + R, ly + R); gr2.addColorStop(0, "#c6ced8"); gr2.addColorStop(.5, "#6c788a"); gr2.addColorStop(1, "#2f3946"); ctx.strokeStyle = gr2; ctx.lineWidth = Math.max(6, R * .08); ctx.beginPath(); ctx.arc(lx, ly, R, 0, 6.2832); ctx.stroke();
      ctx.strokeStyle = "rgba(255,255,255,.6)"; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(lx, ly, R * .82, 3.6, 4.4); ctx.stroke(); ctx.restore();
      S.draw.text(c, "% " + el + " = " + (st.fly ? "…" : S.fmt(dP, 1) + "\u00a0%"), lx, ly - R - 18, {size:L.mob ? 18 : 22, color:"#1f4b9e", weight:800, bg:"rgba(255,255,255,.9)"});
      /* légende des couleurs (CPK) */
      var cmp0 = C4.parse(pr.f), keys = Object.keys(cmp0), lgx = lx - (keys.length - 1) * 21, lgy = ly + R + 12;
      keys.forEach(function(e3, i){ var xx3 = lgx + i * 42; V3.ball(ctx, xx3 - 9, lgy, 6, V3.COL[e3] || "#888"); if (e3 === el){ ctx.strokeStyle = "#e0a800"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(xx3 - 9, lgy, 8.5, 0, 6.2832); ctx.stroke(); } S.draw.text(c, e3, xx3 + 1, lgy + .5, {size:12, color:"#2c3a4e", align:"left", weight:800}); });
      /* barre des masses : largeur de chaque atome ∝ sa masse molaire (les H sont regroupés) */
      var cmp = C4.parse(pr.f), M = C4.M(pr.f), x0 = L.bx0, x1 = L.bx1, by = L.by + 14, bh = 22, xx = x0, nEl = cmp[el], parts = [];
      Object.keys(cmp).forEach(function(e2){ var nn = e2 === "H" ? 1 : cmp[e2], mult = e2 === "H" ? cmp[e2] : 1; for (var i = 0; i < nn; i++) parts.push([e2, C4.MM[e2] * mult, mult]); });
      parts.forEach(function(pt){ var e2 = pt[0], wE = pt[1] / M * (x1 - x0), hot = e2 === el, cl = e2 === "H" ? "#cfd7e1" : (V3.COL[e2] || "#8a95a3");
        var fillW = hot ? wE * cntE : wE;
        var gg = ctx.createLinearGradient(0, by, 0, by + bh); gg.addColorStop(0, V3.shade(cl, .3)); gg.addColorStop(1, V3.shade(cl, -.15));
        if (hot){ ctx.fillStyle = V3.rgba(cl, .2); ctx.fillRect(xx, by, Math.max(.8, wE - 1), bh); ctx.fillStyle = gg; ctx.fillRect(xx, by, Math.max(.8, fillW - 1), bh); ctx.strokeStyle = "#e0a800"; ctx.lineWidth = 2.5; ctx.strokeRect(xx + 1, by - 1, Math.max(.8, wE - 3), bh + 2); }
        else { ctx.fillStyle = gg; ctx.fillRect(xx, by, Math.max(.8, wE - 1), bh); }
        ctx.strokeStyle = "rgba(15,27,45,.45)"; ctx.lineWidth = 1; ctx.strokeRect(xx + .5, by + .5, Math.max(.8, wE - 2), bh - 1);
        if (wE <= 18 && e2 === "H") S.draw.text(c, "H", xx + wE / 2, by + bh + 9, {size:11, color:"#2c3a4e", weight:800});
        if (wE > 18) S.draw.text(c, pt[2] > 1 ? e2 + "×" + pt[2] : e2, xx + wE / 2, by + bh / 2 + 1, {size:12, color:hot || e2 === "C" || e2 === "N" || e2 === "O" || e2 === "Fe" || e2 === "K" || e2 === "Na" ? "#fff" : "#2c3a4e", weight:800}); xx += wE; });
      ctx.strokeStyle = "rgba(15,27,45,.35)"; ctx.lineWidth = 1; ctx.strokeRect(x0, by, x1 - x0, bh);
      S.draw.text(c, L.mob ? "masse de chaque atome" : "masse de chaque atome dans " + C4.uni(pr.f), (x0 + x1) / 2, by - 11, {size:12, color:"#5f6b7a"});
      var shares = Object.keys(cmp).map(function(e2){ var one = C4.MM[e2] / M * 100; return e2 + "\u00a0" + (cmp[e2] > 1 ? cmp[e2] + "\u00a0×\u00a0" : "") + S.fmt(one, 1) + "\u00a0%"; }).join(" · ");
      var hh2 = 0;
      S.draw.text(c, el + " : " + (nEl > 1 ? nEl + " × " + S.fmt(C4.MM[el], 1) + " = " : "") + S.fmt(nEl * C4.MM[el], 1) + " sur " + S.fmt(M, 1) + " g/mol", (x0 + x1) / 2, by + bh + 26, {size:12.5, color:"#2c3a4e", weight:800});
      ro.set(0, C4.sub(pr.f)); ro.set(1, S.fmt(p0, 1) + "\u00a0%"); var smalls = ro.el.querySelectorAll("small"); if (smalls[1]) smalls[1].textContent = "% massique de " + el; if (smalls[2]) smalls[2].textContent = "Masse de " + el + " dans le sac"; ro.set(2, S.fmt(mm * p0 / 100, 1) + "\u00a0kg"); ro.set(3, C4.sub(F.l[best].f) + "\u00a0: " + S.fmt(pct(F.l[best], el), 1) + "\u00a0%");
      nt.set("Dans " + S.fmt(mm, 0) + " kg " + (/^[aeiouyéèh]/i.test(pr.nom) ? "d'" : "de ") + pr.nom + " (" + C4.sub(pr.f) + ") : " + S.fmt(mm, 0) + " × " + S.fmt(p0, 1) + " / 100 = <b>" + S.fmt(mm * p0 / 100, 1) + " kg</b> d'élément " + el + ". " + (st.sel === best ? "C'est le produit le plus riche de l'étagère." : "Le plus riche de l'étagère est " + C4.sub(F.l[best].f) + " (" + S.fmt(pct(F.l[best], el), 1) + " %) : à masse égale, il apporte " + S.fmt(mm * pct(F.l[best], el) / 100, 1) + " kg de " + el + "."), "");
    });
    lp.play();
  }
});
