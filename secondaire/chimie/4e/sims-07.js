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
/* Chimie 4e · chapitre 7 · Réactif limitant, excès, rendement */
SFA.sim({
  id:"c4-c07-burger", ch:"c07", tag:"Exploration",
  titre:"Le burger chimique",
  resume:"Sur le plan de travail, des piles de demi-pains, de steaks et de tranches de fromage : les burgers se montent un à un jusqu'à ce qu'un ingrédient manque. Lequel est le limitant, que reste-t-il ?",
  but:"Règle les quantités d'ingrédients (curseurs, ou boutons − et + sous chaque pile ; un clic sur une pile en ajoute ; les demi-pains et les tranches vont par 2). Les burgers se montent un à un suivant la recette 2 demi-pains + 1 steak + 2 tranches de fromage → 1 burger. Sous chaque pile, divise la quantité par le nombre demandé par la recette : le plus petit résultat donne le nombre de burgers et désigne l'ingrédient limitant. Ce qui reste sur le plan de travail est en excès.",
  aRetenir:"La recette joue le rôle de l'équation : 2 P + 1 S + 2 F → 1 B. Pour chaque réactif, on divise la quantité disponible par son coefficient : le plus petit quotient donne la quantité de produit formé, et le réactif correspondant est le réactif limitant. Les autres réactifs sont en excès : il en reste à la fin. Quand tous les quotients sont égaux, rien ne reste : les réactifs sont dans les proportions de la recette (proportions stœchiométriques).",
  piege:"Le réactif limitant n'est pas forcément celui dont on a le moins : avec 12 demi-pains et 7 steaks, ce sont les demi-pains qui limitent (12 ÷ 2 = 6 burgers), pas les steaks (7 ÷ 1 = 7). Et on ne compare jamais les quantités brutes : on les divise d'abord par les coefficients. Limite de l'analogie : un burger se compte en entiers, mais en chimie l'avancement maximal peut être non entier (par exemple 6,5 mol) ; le réactif limitant est alors entièrement consommé, sans reste.",
  build:function(k, S){
    var V3 = C4.v3, P = S.draw.palette;
    var c = k.canvas(480); V3.safe(c.ctx);
    C4.adaptH(c, function(w){ return w < 460 ? 580 : 520; });
    var NAME = ["demi-pains", "steaks", "fromage"], NEED = [2, 1, 2], PER = [10, 10, 15], NP = [3, 2, 2], MAX = [30, 20, 30];
    var st = {prog:0, hold:0, auto:true, t:0, pre:0, hits:[], pulse:[0, 0, 0]};
    function user(){ if (st.auto){ st.auto = false; autoT.set(false); } }
    var sl = [
      k.slider("Demi-pains", 0, 30, 2, 12, "", user),
      k.slider("Steaks", 0, 20, 1, 7, "", user),
      k.slider("Tranches de fromage", 0, 30, 2, 20, "", user)];
    var autoT = k.toggle("Démonstration automatique", true, function(v){ st.auto = v; st.hold = 0; if (v){ st.prog = 0; } });
    var ro = k.readouts(["Burgers possibles", "Limitant", "Reste"]);
    var nt = k.note("", "ok");
    /* réglages successifs de la démonstration : limitant différent à chaque fois */
    var PRE = [[12, 7, 20], [10, 8, 6], [16, 5, 30], [8, 4, 8], [14, 9, 14]];
    function art(n){ return n === "fromage" ? "le fromage" : "les " + n; }
    /* demi-pains et tranches vont par 2 (pas de 2) : chaque quotient est entier et le limitant est épuisé */
    function have(){ return sl.map(function(s, i){ return NEED[i] * Math.round(s.value / NEED[i]); }); }
    function quot(h){ return [h[0] / 2, h[1], h[2] / 2]; }
    function nB(h){ return Math.min(Math.floor(h[0] / 2), h[1], Math.floor(h[2] / 2)); }
    /* couches d'un burger, du bas vers le haut : pain du dessous, fromage, steak, fromage, pain du dessus */
    var LAY = [0, 2, 1, 2, 0];
    function lay(){
      var W = c.W, H = c.H, mob = W < 460, pad = 12, tot = 7, pw = (W - 2 * pad) / tot, z = [], x = pad, h = have();
      for (var r = 0; r < 3; r++){ z.push({x:x, w:NP[r] * pw}); x += NP[r] * pw; }
      var iw = Math.min(66, pw - (mob ? 10 : 12)), slH = mob ? 74 : 64;
      /* hauteur des piles : les ingrédients sont répartis également sur les assiettes, le décor suit la plus haute pile */
      var res = 2 * thick(0, iw); for (r = 0; r < 3; r++) res = Math.max(res, Math.ceil(h[r] / NP[r]) * thick(r, iw));
      st.res = st.res ? st.res + (res - st.res) * .15 : res; if (Math.abs(st.res - res) < .5) st.res = res;
      var yS = Math.round(8 + slH + 40 + st.res);
      var tg = mob ? 86 : 58, tray = {x:10, y:yS + tg, w:W - 20, h:(mob ? H - 84 : H - 26) - (yS + tg)};
      /* burgers : 2 rangées de 3 (plus s'il le faut), aussi grands que le plateau le permet */
      var nb = Math.max(6, nB(h)), rows = nb <= 8 ? 2 : 3, per = Math.ceil(nb / rows), rowH = (tray.h - 40) / rows;
      var bwt = Math.max(20, Math.min(mob ? 92 : 118, (tray.w - 20) / per - 20, rowH - 12));
      st.bw = st.bw ? st.bw + (bwt - st.bw) * .12 : bwt; if (Math.abs(st.bw - bwt) < .5) st.bw = bwt;
      return {W:W, H:H, mob:mob, z:z, pw:pw, iw:iw, yS:yS, tray:tray, per:per, rowH:rowH, bw:st.bw,
        slate:{x:10, y:8, w:W - 20, h:slH}};
    }
    function thick(r, w){ return r === 0 ? w * .3 : r === 1 ? w * .26 : w * .11; }
    /* position (centre bas) du k-ième ingrédient r : réparti à tour de rôle sur les assiettes */
    function pilePos(L, r, kI){ var pj = kI % NP[r], hg = Math.floor(kI / NP[r]), rr = C4.rnd(r * 97 + kI * 13 + 5); return {x:L.z[r].x + (pj + .5) * L.pw + (rr() - .5) * 3, y:L.yS - hg * thick(r, L.iw) - (r === 1 ? 3 : 0)}; }
    function slotPos(L, b){ var row = Math.floor(b / L.per), col = b % L.per, cw = (L.tray.w - 20) / L.per; return {x:L.tray.x + 10 + (col + .5) * cw, y:L.tray.y + 8 + (row + 1) * L.rowH - L.bw * .14 - 4}; }
    function layerY(L, i){ var w = L.bw, hs = [w * .24, w * .07, w * .22, w * .07, w * .42], y = 0; for (var j = 0; j < i; j++) y += hs[j] * (j === 1 || j === 3 ? .7 : .92); return y; }
    /* ---------- ingrédients en volume ---------- */
    function seeds(ctx, x, y, w, h, n){ var rr = C4.rnd(Math.round(w * 7) + n); ctx.fillStyle = "rgba(240,222,180,.75)"; for (var i = 0; i < n; i++){ var a = rr() * Math.PI, d = rr() * .8, sx = x + Math.cos(a) * w * .42 * d, sy = y - h * .25 - Math.sin(a) * h * .55 * (1 - d * .4); ctx.beginPath(); ctx.ellipse(sx, sy, Math.max(.8, w * .028), Math.max(.5, w * .016), rr() * 3, 0, 6.2832); ctx.fill(); } }
    function bunTop(ctx, x, y, w, h){
      var g = ctx.createRadialGradient(x - w * .15, y - h * .8, w * .05, x, y - h * .3, w * .62); g.addColorStop(0, "#e2b073"); g.addColorStop(.55, "#c48a45"); g.addColorStop(1, "#8f5a2a");
      ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x - w / 2, y); ctx.bezierCurveTo(x - w / 2, y - h * 1.25, x + w / 2, y - h * 1.25, x + w / 2, y); ctx.quadraticCurveTo(x, y + h * .12, x - w / 2, y); ctx.fill();
      ctx.strokeStyle = "rgba(90,45,12,.35)"; ctx.lineWidth = 1; ctx.stroke();
      if (w > 18) seeds(ctx, x, y, w, h, w > 34 ? 9 : 5);
    }
    function bunBottom(ctx, x, y, w, h){
      var g = ctx.createLinearGradient(0, y - h, 0, y); g.addColorStop(0, "#e0a458"); g.addColorStop(1, "#9a5b22");
      ctx.fillStyle = g; C4.rr(ctx, x - w / 2, y - h, w, h, Math.min(h * .45, w * .2)); ctx.fill();
      ctx.fillStyle = "#f3ddb0"; ctx.beginPath(); ctx.ellipse(x, y - h + 1, w * .46, Math.max(1, h * .2), 0, 0, 6.2832); ctx.fill();
      ctx.strokeStyle = "rgba(90,45,12,.3)"; ctx.lineWidth = 1; C4.rr(ctx, x - w / 2, y - h, w, h, Math.min(h * .45, w * .2)); ctx.stroke();
    }
    function steak(ctx, x, y, w, h){
      var g = ctx.createLinearGradient(0, y - h, 0, y); g.addColorStop(0, "#7b4527"); g.addColorStop(.5, "#5a2f17"); g.addColorStop(1, "#38190a");
      ctx.fillStyle = g; C4.rr(ctx, x - w * .52, y - h, w * 1.04, h, h * .5); ctx.fill();
      ctx.strokeStyle = "rgba(30,12,4,.55)"; ctx.lineWidth = Math.max(1, h * .12); ctx.beginPath();
      for (var i = -2; i <= 2; i++){ ctx.moveTo(x + i * w * .17 - w * .05, y - h * .85); ctx.lineTo(x + i * w * .17 + w * .05, y - h * .25); } ctx.stroke();
    }
    function cheese(ctx, x, y, w, h, melt){
      /* tranche jaune mat ; un liseré plus sombre sépare les tranches pour qu'on puisse les compter */
      var g = ctx.createLinearGradient(0, y - h, 0, y); g.addColorStop(0, "#f0c23a"); g.addColorStop(1, "#dca21c");
      ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x - w * .5, y - h); ctx.lineTo(x + w * .5, y - h); ctx.lineTo(x + w * .54, y); ctx.lineTo(x - w * .54, y); ctx.closePath(); ctx.fill();
      if (melt){ ctx.fillStyle = "#e5ad25"; ctx.beginPath(); ctx.moveTo(x - w * .5, y); ctx.quadraticCurveTo(x - w * .46, y + w * .1, x - w * .4, y); ctx.moveTo(x + w * .3, y); ctx.quadraticCurveTo(x + w * .38, y + w * .12, x + w * .46, y); ctx.fill(); }
      ctx.strokeStyle = "rgba(140,88,0,.7)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x - w * .54, y - .5); ctx.lineTo(x + w * .54, y - .5); ctx.stroke();
      ctx.strokeStyle = "rgba(140,88,0,.35)"; ctx.beginPath(); ctx.moveTo(x - w * .5, y - h); ctx.lineTo(x - w * .54, y); ctx.moveTo(x + w * .5, y - h); ctx.lineTo(x + w * .54, y); ctx.stroke();
    }
    function item(ctx, r, x, y, w, kI, layer){
      var h = thick(r, w);
      if (r === 0){ if (layer === 4 || layer == null) bunTop(ctx, x, y, w, w * .34); else bunBottom(ctx, x, y, w, w * .24); }
      else if (r === 1) steak(ctx, x, y, w, layer == null ? h : w * .22);
      else cheese(ctx, x, y, w, layer == null ? h : w * .07, layer != null);
    }
    function paper(ctx, x, y, w, k){ ctx.save(); ctx.translate(x, y - w * .05); ctx.rotate((k % 3 - 1) * .06); ctx.fillStyle = "#f4efe3"; ctx.fillRect(-w * .62, -w * .16, w * 1.24, w * .34); ctx.strokeStyle = "rgba(150,130,100,.35)"; ctx.lineWidth = 1; ctx.strokeRect(-w * .62, -w * .16, w * 1.24, w * .34); ctx.restore(); }
    function plate(ctx, x, y, r){ V3.shadow(ctx, x, y + 2, r * 1.05, 4, .22); var g = ctx.createRadialGradient(x - r * .2, y - 2, 1, x, y, r); g.addColorStop(0, "#ffffff"); g.addColorStop(1, "#d9dee4"); ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(x, y, r, r * .16 + 2, 0, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "rgba(90,100,115,.35)"; ctx.lineWidth = 1; ctx.stroke(); ctx.strokeStyle = "rgba(90,100,115,.18)"; ctx.beginPath(); ctx.ellipse(x, y, r * .62, r * .1 + 1, 0, 0, 6.2832); ctx.stroke(); }
    function burgerAt(ctx, L, b, upTo){ var p = slotPos(L, b), w = L.bw; paper(ctx, p.x, p.y, w, b); V3.shadow(ctx, p.x, p.y + 1, w * .5, 3, .25); for (var i = 0; i < upTo; i++) item(ctx, LAY[i], p.x, p.y - layerY(L, i), w, 0, i); }
    /* ---------- interaction : un clic sur une pile en ajoute, boutons − et + dessinés ---------- */
    c.pointer(function(type, p){
      if (type === "move"){ var on = st.hits.some(function(h){ return p.x > h.x && p.x < h.x + h.w && p.y > h.y && p.y < h.y + h.h; }); c.cv.style.cursor = on ? "pointer" : "default"; return; }
      if (type !== "down") return;
      st.hits.forEach(function(h){ if (p.x > h.x && p.x < h.x + h.w && p.y > h.y && p.y < h.y + h.h){ user(); var s = sl[h.r]; s.set(Math.max(0, Math.min(MAX[h.r], s.value + h.d * NEED[h.r]))); st.pulse[h.r] = 1; } });
      k.redraw();
    });
    var lp = k.loop(function(dt){
      st.t += dt; var h = have(), B = nB(h);
      st.pulse = st.pulse.map(function(v){ return Math.max(0, v - dt * 2.5); });
      if (st.prog > B) st.prog = B;
      if (st.prog < B){ st.prog = Math.min(B, st.prog + dt / (st.auto ? .85 : .5)); st.hold = 0; }
      else if (st.auto){ st.hold += dt; if (st.hold > 3.6){ st.hold = 0; st.pre = (st.pre + 1) % PRE.length; PRE[st.pre].forEach(function(v, i){ sl[i].set(v); }); st.prog = 0; } }
      k.redraw();
    });
    k.draw(function(){
      var L = lay(), ctx = c.ctx, W = L.W, H = L.H, h = have(), q = quot(h), B = nB(h), done = Math.floor(st.prog + 1e-9), f = Math.max(0, st.prog - done), fin = st.prog >= B - 1e-9;
      if (B === 0) fin = true;
      /* le compteur avance avec les burgers montés : la réponse n'apparaît qu'à la fin */
      var shownB = fin ? B : done;
      /* ingrédients déjà pris : burgers terminés + couches du burger en cours (vol commencé) */
      var started = done < B ? Math.min(5, Math.floor(f * 5 * 1.0001) + (f > 0 ? 1 : 0)) : 0, taken = [0, 0, 0];
      for (var r = 0; r < 3; r++) taken[r] = done * NEED[r];
      for (var i = 0; i < started; i++) taken[LAY[i]]++;
      c.clear();
      /* ---- cuisine : carrelage, plan de travail en bois ---- */
      var yC = L.yS + 8;
      var gw = ctx.createLinearGradient(0, 0, 0, yC); gw.addColorStop(0, "#f6f3ec"); gw.addColorStop(1, "#e7e1d5"); ctx.fillStyle = gw; ctx.fillRect(0, 0, W, yC);
      ctx.strokeStyle = "rgba(150,140,120,.22)"; ctx.lineWidth = 1;
      for (var ty = 0, row = 0; ty < yC; ty += 22, row++){ ctx.beginPath(); ctx.moveTo(0, ty); ctx.lineTo(W, ty); ctx.stroke(); for (var tx = (row % 2) * 22; tx < W; tx += 44){ ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(tx, Math.min(yC, ty + 22)); ctx.stroke(); } }
      var gt = ctx.createLinearGradient(0, yC, 0, H); gt.addColorStop(0, "#caa27a"); gt.addColorStop(.6, "#b88d63"); gt.addColorStop(1, "#a27852"); ctx.fillStyle = gt; ctx.fillRect(0, yC, W, H - yC);
      ctx.strokeStyle = "rgba(110,72,40,.18)"; ctx.lineWidth = 1.2; var rg = C4.rnd(41);
      for (var gI = 0; gI < 14; gI++){ var gy = yC + 8 + rg() * (H - yC - 40); ctx.beginPath(); ctx.moveTo(0, gy); ctx.bezierCurveTo(W * .3, gy + (rg() - .5) * 10, W * .6, gy + (rg() - .5) * 10, W, gy + (rg() - .5) * 6); ctx.stroke(); }
      ctx.fillStyle = "rgba(255,255,255,.35)"; ctx.fillRect(0, yC, W, 2);
      var fy = H - (L.mob ? 70 : 22); var gf = ctx.createLinearGradient(0, fy, 0, H); gf.addColorStop(0, "#8a6440"); gf.addColorStop(1, "#5e4128"); ctx.fillStyle = gf; ctx.fillRect(0, fy, W, H - fy);
      ctx.fillStyle = "rgba(255,255,255,.25)"; ctx.fillRect(0, fy, W, 1.5);
      if (L.mob){ /* façade du meuble sous le plan de travail : portes et poignées */
        var nd = 3, dw = (W - 16) / nd; for (var d = 0; d < nd; d++){ var dx = 8 + d * dw; var gd = ctx.createLinearGradient(dx, 0, dx + dw, 0); gd.addColorStop(0, "#7a5636"); gd.addColorStop(.5, "#8d6643"); gd.addColorStop(1, "#6e4c2f"); ctx.fillStyle = gd; C4.rr(ctx, dx + 3, fy + 10, dw - 6, H - fy - 12, 4); ctx.fill(); ctx.strokeStyle = "rgba(40,25,12,.45)"; ctx.lineWidth = 1; ctx.stroke();
          var hx = dx + dw / 2, gh = ctx.createLinearGradient(hx - 14, 0, hx + 14, 0); gh.addColorStop(0, "#9aa3ad"); gh.addColorStop(.5, "#eef1f4"); gh.addColorStop(1, "#8a939d"); ctx.fillStyle = gh; C4.rr(ctx, hx - 14, fy + 20, 28, 5, 2.5); ctx.fill(); } }
      /* ---- ardoise de la recette ---- */
      var sb = L.slate; ctx.save(); ctx.shadowColor = "rgba(0,0,0,.25)"; ctx.shadowBlur = 8; ctx.shadowOffsetY = 3; ctx.fillStyle = "#8a6440"; C4.rr(ctx, sb.x, sb.y, sb.w, sb.h, 6); ctx.fill(); ctx.restore();
      var gs = ctx.createLinearGradient(0, sb.y, 0, sb.y + sb.h); gs.addColorStop(0, "#36423d"); gs.addColorStop(1, "#27302c"); ctx.fillStyle = gs; C4.rr(ctx, sb.x + 5, sb.y + 5, sb.w - 10, sb.h - 10, 4); ctx.fill();
      var recipe = "recette : 2 demi-pains + 1 steak + 2 tranches de fromage → 1 burger", lbB = fin ? "burgers possibles : " + B : "burgers montés : " + done;
      if (L.mob){
        S.draw.text(c, "recette : 2 demi-pains + 1 steak + 2 fromages", sb.x + 14, sb.y + 22, {size:13, color:"#c9d3c8", align:"left", weight:700});
        S.draw.text(c, lbB, sb.x + 14, sb.y + 52, {size:20, color:"#f3f0e4", align:"left", weight:800});
      } else {
        /* à droite : « burgers montés » pendant le montage, « burgers possibles » à la fin, le nombre en grand dessous */
        ctx.save(); ctx.font = "700 13px Mulish, system-ui, sans-serif"; var rw = ctx.measureText(recipe).width, lw2 = ctx.measureText("burgers possibles").width; ctx.restore();
        S.draw.text(c, rw < sb.w - lw2 - 64 ? recipe : "recette : 2 demi-pains + 1 steak + 2 fromages", sb.x + 16, sb.y + 22, {size:13, color:"#c9d3c8", align:"left", weight:700});
        S.draw.text(c, "comme une équation : 2 P + S + 2 F → B", sb.x + 16, sb.y + 44, {size:12, color:"#9fb0a6", align:"left", weight:700});
        S.draw.text(c, fin ? "burgers possibles" : "burgers montés", sb.x + sb.w - 18, sb.y + 19, {size:13, color:"#c9d3c8", align:"right", weight:700});
        S.draw.text(c, String(fin ? B : done), sb.x + sb.w - 18, sb.y + 43, {size:26, color:"#f3f0e4", align:"right", weight:800});
      }
      /* étiquette centrée sur x, mais toujours entièrement dans le cadre */
      function tagIn(t, x, y, o){ ctx.save(); ctx.font = o.weight + " " + o.size + "px Mulish, system-ui, sans-serif"; var tw = ctx.measureText(t).width / 2 + 10; ctx.restore(); S.draw.text(c, t, Math.max(tw, Math.min(W - tw, x)), y, o); }
      /* ---- piles d'ingrédients ---- */
      st.hits = [];
      var minQ = Math.min(q[0], q[1], q[2]), limN = []; for (r = 0; r < 3; r++) if (Math.abs(q[r] - minQ) < 1e-9) limN.push(NAME[r]);
      for (r = 0; r < 3; r++){
        var z = L.z[r], rem = h[r] - taken[r], hI = r === 0 ? L.iw * .36 : thick(r, L.iw);
        for (var pj = 0; pj < NP[r]; pj++) plate(ctx, z.x + (pj + .5) * L.pw, L.yS + 1, L.iw * .7);
        for (var kI = 0; kI < rem; kI++){ var pp = pilePos(L, r, kI); item(ctx, r, pp.x, pp.y, L.iw * (1 + .06 * st.pulse[r] * (kI === rem - 1 ? 1 : 0)), kI, null); }
        /* à la fin : « reste n » juste au-dessus de la pile la plus haute, « limitant » au-dessus */
        var isLim = Math.abs(q[r] - minQ) < 1e-9, topY = rem > 0 ? pilePos(L, r, rem - 1 - ((rem - 1) % NP[r])).y - hI - 14 : L.yS - 20;
        if (fin && rem > 0) tagIn("reste " + rem, z.x + z.w / 2, topY, {size:13, color:"#6b4a1c", weight:800, bg:"rgba(255,248,232,.95)"});
        if (fin && isLim) tagIn(rem > 0 ? "limitant" : "limitant : épuisé", z.x + z.w / 2, rem > 0 ? topY - 24 : topY, {size:13, color:"#fff", weight:700, bg:"rgba(150,62,50,.92)"});
        /* étiquette : quantité ÷ coefficient */
        var cy0 = L.yS + 22, isMin = Math.abs(q[r] - minQ) < 1e-9;
        S.draw.text(c, NAME[r] + " : " + h[r], z.x + z.w / 2, cy0, {size:13, color:"#2b1d10", weight:800});
        var qs = h[r] + " ÷ " + NEED[r] + " = " + S.fmt(q[r], 1);
        S.draw.text(c, qs, z.x + z.w / 2, cy0 + 20, {size:13, color:isMin ? "#fff" : "#3d2b17", weight:800, bg:isMin ? "rgba(150,62,50,.92)" : "rgba(255,248,236,.85)"});
        /* boutons − et + */
        ctx.save(); ctx.font = "800 13px Mulish, system-ui, sans-serif"; var qw = ctx.measureText(qs).width; ctx.restore();
        var bpos = L.mob ? [[-1, z.x + z.w / 2 - 30, cy0 + 34], [1, z.x + z.w / 2 + 8, cy0 + 34]] : [[-1, z.x + z.w / 2 - qw / 2 - 34, cy0 + 9], [1, z.x + z.w / 2 + qw / 2 + 12, cy0 + 9]];
        bpos.forEach(function(bt){ var bx = bt[1], by = bt[2]; st.hits.push({r:r, d:bt[0], x:bx - 4, y:by - 4, w:30, h:30});
          ctx.save(); ctx.fillStyle = "rgba(255,255,255,.9)"; ctx.strokeStyle = "rgba(92,64,38,.55)"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(bx + 11, by + 11, 10, 0, 6.2832); ctx.fill(); ctx.stroke(); ctx.restore();
          S.draw.text(c, bt[0] < 0 ? "−" : "+", bx + 11, by + 11.5, {size:15, color:"#5c4026", weight:800}); });
        st.hits.push({r:r, d:1, x:z.x + 20, y:L.yS - Math.max(30, Math.ceil(Math.max(rem, 1) / NP[r]) * thick(r, L.iw)) - 10, w:z.w - 40, h:Math.max(30, Math.ceil(Math.max(rem, 1) / NP[r]) * thick(r, L.iw)) + 14});
      }
      /* ---- plateau de service ---- */
      var T = L.tray; V3.shadow(ctx, T.x + T.w / 2, T.y + T.h + 2, T.w * .52, 8, .3);
      var gtr = ctx.createLinearGradient(0, T.y, 0, T.y + T.h); gtr.addColorStop(0, "#5b5047"); gtr.addColorStop(1, "#3e3630"); ctx.fillStyle = gtr; C4.rr(ctx, T.x, T.y, T.w, T.h, 12); ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255,.18)"; ctx.lineWidth = 2; C4.rr(ctx, T.x + 4, T.y + 4, T.w - 8, T.h - 8, 9); ctx.stroke();
      for (var b = 0; b < Math.min(done, 15); b++) burgerAt(ctx, L, b, 5);
      /* burger en cours : couches posées + couche en vol */
      if (done < B){
        var cur = Math.max(0, Math.min(4.999, f * 5)), li = Math.floor(cur), tt = C4.ease(cur - li), ps = slotPos(L, done);
        V3.shadow(ctx, ps.x, ps.y + 1, L.bw * .55, 4, .3);
        for (i = 0; i < li; i++) item(ctx, LAY[i], ps.x, ps.y - layerY(L, i), L.bw, 0, i);
        var rr0 = LAY[li], src = pilePos(L, rr0, h[rr0] - taken[rr0]), dst = {x:ps.x, y:ps.y - layerY(L, li)};
        var mx = (src.x + dst.x) / 2, my = Math.min(src.y, dst.y) - 50, a = 1 - tt;
        var fx = a * a * src.x + 2 * a * tt * mx + tt * tt * dst.x, fyy = a * a * src.y + 2 * a * tt * my + tt * tt * dst.y;
        item(ctx, rr0, fx, fyy, C4.lerp(L.iw, L.bw, tt), 0, li);
      }
      if (B === 0) S.draw.text(c, "aucun burger possible : il manque " + (h[0] < 2 ? "des demi-pains" : h[1] < 1 ? "un steak" : "du fromage"), T.x + T.w / 2, T.y + T.h / 2, {size:13, color:"#f3f0e4", weight:800});
      /* légende du plateau */
      var leg = "burgers montés : " + (fin ? B : done), legL = leg + (fin && B > 0 ? " (limité par " + limN.map(art).join(" et ") + ")" : "");
      ctx.save(); ctx.font = "800 13px Mulish, system-ui, sans-serif"; if (ctx.measureText(legL).width < T.w - 30) leg = legL; ctx.restore();
      S.draw.text(c, leg, T.x + 14, T.y + T.h - 14, {size:13, color:"#dfe6ee", weight:800, align:"left"});
      /* ---- lectures ---- */
      var rest = [h[0] - 2 * B, h[1] - B, h[2] - 2 * B], lim2 = []; for (r = 0; r < 3; r++) if (Math.abs(q[r] - minQ) < 1e-9) lim2.push(NAME[r]);
      ro.set(0, fin ? String(B) : "…"); ro.set(1, fin ? lim2.join(" et ") : "…"); if (!fin){ ro.set(2, "…"); nt.set("Les burgers se montent un à un : 2 demi-pains, 1 steak et 2 tranches de fromage par burger. Burgers montés : " + done + ".", ""); return; } ro.set(2, rest[0] + " demi-pain" + (rest[0] > 1 ? "s" : "") + " · " + rest[1] + " steak" + (rest[1] > 1 ? "s" : "") + " · " + rest[2] + " tranche" + (rest[2] > 1 ? "s" : ""));
      var zero = rest[0] === 0 && rest[1] === 0 && rest[2] === 0, exc = [];
      /* seuls les réactifs dont il reste quelque chose sont « en excès » */
      if (rest[0] > 0) exc.push(rest[0] + " demi-pain" + (rest[0] > 1 ? "s" : "")); if (rest[1] > 0) exc.push(rest[1] + " steak" + (rest[1] > 1 ? "s" : "")); if (rest[2] > 0) exc.push(rest[2] + " tranche" + (rest[2] > 1 ? "s" : "") + " de fromage");
      nt.set(B === 0 ? "Impossible de monter un burger : il manque au moins un ingrédient." :
        "Quotients : " + h[0] + " ÷ 2 = " + S.fmt(q[0], 1) + " ; " + h[1] + " ÷ 1 = " + h[1] + " ; " + h[2] + " ÷ 2 = " + S.fmt(q[2], 1) + ". Le plus petit donne <b>" + B + " burger" + (B > 1 ? "s" : "") + "</b> : " + (lim2.length > 1 ? lim2.map(art).join(" et ") + " sont limitants" : art(lim2[0]) + (lim2[0] === "fromage" ? " est limitant" : " sont limitants")) + ". " +
        (zero ? "Il ne reste rien : les ingrédients sont dans les proportions de la recette." : "Reste en excès : " + exc.join(", ") + "."), zero ? "ok" : "");
    });
    lp.play();
  }
});

/* <v8 c4-c07-melange> */
(function(){
var D = SFA.LX8;
/* refonte vague 8 (31/12/2026) : trois balances (ce qu'on pèse) et deux files de « paquets de l'équation » (ce qui compte) ; la longueur d'une file vaut n ÷ coefficient, les paquets réagissent face à face */
var EL = {O: ["#d2453a", 1], H: ["#eef2f7", 0.62], C: ["#39424f", 0.95], N: ["#4a74c4", 0.98], S: ["#dcb91f", 1.12], Cl: ["#3f9e5c", 1.18], Mg: ["#7ea457", 1.2], Fe: ["#a85f38", 1.2], Al: ["#97a5b8", 1.2], Zn: ["#6f84a0", 1.2], Ca: ["#5c9696", 1.3]};
/* motifs : [élément, x, y], en rayons d'oxygène */
var MO = {Mg: [["Mg", 0, 0]], Fe: [["Fe", 0, 0]], Al: [["Al", 0, 0]], Zn: [["Zn", 0, 0]], S: [["S", 0, 0]], O2: [["O", -0.74, 0], ["O", 0.74, 0]], N2: [["N", -0.68, 0], ["N", 0.68, 0]], H2: [["H", -0.44, 0], ["H", 0.44, 0]],
  CH4: [["H", -0.95, -0.72], ["H", 0.95, -0.72], ["C", 0, 0], ["H", -0.72, 0.95], ["H", 0.78, 0.9]], HCl: [["Cl", 0.35, 0], ["H", -1.62, 0]], CaCO3: [["Ca", -1.75, 0], ["O", 0.6, -0.95], ["O", 0.6, 0.95], ["C", 1, 0], ["O", 2.1, 0]],
  MgO: [["Mg", -1, 0], ["O", 1.1, 0]], H2O: [["H", -0.86, 0.66], ["H", 0.86, 0.66], ["O", 0, 0]], NH3: [["H", -1, 0.55], ["H", 1, 0.55], ["N", 0, 0], ["H", 0, 0.98]], CO2: [["O", -1.42, 0], ["O", 1.42, 0], ["C", 0, 0]],
  Fe2O3: [["O", -2.1, 0.55], ["Fe", -1.05, -0.5], ["O", 0, 0.55], ["Fe", 1.05, -0.5], ["O", 2.1, 0.55]], Al2O3: [["O", -2.1, 0.55], ["Al", -1.05, -0.5], ["O", 0, 0.55], ["Al", 1.05, -0.5], ["O", 2.1, 0.55]], FeS: [["Fe", -1.1, 0], ["S", 1.1, 0]],
  ZnCl2: [["Cl", -2.4, 0], ["Zn", 0, 0], ["Cl", 2.4, 0]], MgCl2: [["Cl", -2.4, 0], ["Mg", 0, 0], ["Cl", 2.4, 0]], CaCl2: [["Cl", -2.5, 0], ["Ca", 0, 0], ["Cl", 2.5, 0]]};
/* aspect sur la balance : s = poudre, g = gaz dans un ballon bouché, l = solution dans un bécher */
var ASP = {Mg: ["s", "#9aa6a0"], Fe: ["s", "#6b727c"], Al: ["s", "#b7c0ca"], Zn: ["s", "#8c99aa"], S: ["s", "#e0bf2a"], CaCO3: ["s", "#dfe3e8"], MgO: ["s", "#e4e8ec"], Fe2O3: ["s", "#a84e2c"], Al2O3: ["s", "#e0e4ea"], FeS: ["s", "#4a4644"], HCl: ["l", "#bcd9ee"], H2O: ["l", "#a9d2f2"], ZnCl2: ["l", "#c3dcec"], MgCl2: ["l", "#c3dcec"], CaCl2: ["l", "#c3dcec"]};
var KEYS = ["mgo", "eau", "nh3", "ch4", "fe", "al", "fes", "zn", "mghcl", "acid"], EPS = 1e-9;
function boite(f){ var b = [9, 9, -9, -9]; MO[f].forEach(function(p){ var r = EL[p[0]][1]; b = [Math.min(b[0], p[1] - r), Math.min(b[1], p[2] - r), Math.max(b[2], p[1] + r), Math.max(b[3], p[2] + r)]; }); return b; }
function motif(ctx, f, x, y, r, a, sy){ var dk = D.dk(ctx); D.raw(ctx, function(){ ctx.save(); ctx.translate(x, y); ctx.rotate(a || 0); MO[f].forEach(function(p){ var e = EL[p[0]], q = r * e[1], px = p[1] * r, py = p[2] * r, col = dk && p[0] === "C" ? "#5d6b80" : e[0];
      ctx.fillStyle = q < 2.6 ? col : D.rad(ctx, px - q * 0.35, py - q * 0.4, 0, q * 1.5, [[0, D.shade(col, 0.55)], [0.45, col], [1, D.shade(col, -0.32)]]); ctx.beginPath(); ctx.arc(px, py, q, 0, 6.2832); ctx.fill(); ctx.strokeStyle = dk ? "rgba(8,14,26,.55)" : "rgba(19,35,58,.4)"; ctx.lineWidth = 0.8; ctx.stroke(); });
    if (sy && MO[f].length === 1 && r * EL[f][1] >= 10.5) D.T(ctx, f, 0, 0.5, {s: 12.4, w: 800, c: "#ffffff"}); ctx.restore(); }); }
/* un paquet : tous ses motifs rangés dans la case, aussi grands que possible */
var LC = {};
function hal(i, b){ var f = 1, r = 0; while (i > 0){ f /= b; r += f * (i % b); i = Math.floor(i / b); } return r; }
function ranger(L, w, h){ var key = L.map(function(z){ return z.join("*"); }).join("+") + Math.round(w) + "x" + Math.round(h); if (LC[key]) return LC[key]; var fs = [], best = null, cw = 0, ch = 0; L.forEach(function(z){ for (var i = 0; i < z[0]; i++) fs.push(z[1]); var b = boite(z[1]); cw = Math.max(cw, b[2] - b[0]); ch = Math.max(ch, b[3] - b[1]); }); cw += 0.5; ch += 0.5;
  for (var n = 1; n <= fs.length; n++){ var m = Math.ceil(fs.length / n), r = Math.min(w / (m * cw), h / (n * ch), 11.5); if (!best || r > best.r + 0.01) best = {r: r, n: n, m: m}; }
  best.P = fs.map(function(f, i){ var li = Math.floor(i / best.m), nl = Math.min(best.m, fs.length - li * best.m), b = boite(f); return [f, ((i % best.m) - (nl - 1) / 2) * cw * best.r - (b[0] + b[2]) / 2 * best.r, (li - (best.n - 1) / 2) * ch * best.r - (b[1] + b[3]) / 2 * best.r]; }); return (LC[key] = best); }
SFA.sim({
  id: "c4-c07-melange", ch: "c07", tag: "Original",
  titre: "Mélange de réactifs : qui est limitant ?",
  resume: "Deux masses de réactifs, une équation : on range la matière en paquets de l'équation, la file la plus courte désigne le réactif limitant.",
  but: "Les balances donnent des grammes, l'équation compte des moles. Range chaque réactif en paquets de l'équation : la longueur de sa file vaut n ÷ coefficient. Tire le bout d'une file, ou règle les masses, puis regarde les paquets réagir face à face. Quel réactif est épuisé, que reste-t-il de l'autre ? Change ensuite de réaction.",
  aRetenir: "Pour chaque réactif : n = m ÷ M, puis n ÷ coefficient. Le plus petit quotient désigne le réactif limitant et donne l'avancement maximal. Il reste de l'autre réactif, en excès : n restant = n initial − coefficient × avancement maximal.",
  piege: "Avec 10 g de magnésium et 8 g de dioxygène (2 Mg + O₂ → 2 MgO), c'est le magnésium qui limite, alors qu'on en a pesé plus. On ne compare jamais des grammes : on compare les quotients n ÷ coefficient.",
  build: function(k, S){
    var H = 620, c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), G = {}, TF = 31;
    var st = {m: [10, 8], p: 0, app: 0, lab: 0, al: 1, T: 0, att: 0, drag: -1, u: 0.05, wake: 8};
    var rx = k.select("Réaction", KEYS.map(function(x){ return [x, C4.REAC[x].nom]; }), "mgo", function(){ stop(); pose(0, st.m[0]); });
    var sl = [k.slider("Masse du réactif 1", 0.5, 100, 0.5, 10, "g", function(v){ stop(); pose(0, v); }), k.slider("Masse du réactif 2", 0.5, 100, 0.5, 8, "g", function(v){ stop(); pose(1, v); })];
    k.button("Refaire réagir", function(){ stop(); pose(0, st.m[0]); st.att = 0.3; }, true);
    var demo = D.demo(k, function(){ rx.set("mgo"); drive(0); }), ro = k.readouts(["Réactif limitant", "Avancement maximal", "Produit formé", "Reste en excès"]), nt = D.note(k);
    function stop(){ if (demo.on){ demo.stop(); st.m[0] = Math.round(st.m[0] * 2) / 2; sl[0].set(st.m[0]); } st.app = 1; st.lab = 1; st.al = 1; st.wake = 8; }
    function pose(i, v){ st.m[i] = v; st.p = 0; st.att = 0.9; }
    function calc(){ var e = C4.REAC[rx.value], M = e.r.map(function(t){ return C4.M(t[1]); }), n = [st.m[0] / M[0], st.m[1] / M[1]], q = [n[0] / e.r[0][0], n[1] / e.r[1][0]], eq = Math.abs(q[0] - q[1]) < EPS, li = q[0] <= q[1] ? 0 : 1; return {e: e, M: M, n: n, q: q, x: Math.min(q[0], q[1]), li: li, ex: 1 - li, eq: eq}; }
    function pas(mx){ var z = mx / 6 * 0.99999, d = Math.pow(10, Math.floor(Math.log10(z))), m = z / d; return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 2.5 ? 2.5 : m <= 5 ? 5 : 10) * d; }
    /* ---- démo : tout se déduit de t ---- */
    function drive(t){ var d2 = t >= 20.4; st.u = 0.05; st.m = [d2 ? 10 + 4 * D.ease(D.u(t, 21, 22.4)) : 10, 8]; st.app = D.u(t, 0.7, 3.3); st.lab = D.u(t, 4.2, 4.6); st.al = d2 ? D.u(t, 20.4, 20.8) : 1; st.p = d2 ? D.u(t, 23.4, 26.8) : D.u(t, 6.6, 10.4); sl[0].set(Math.round(st.m[0] * 2) / 2); sl[1].set(8); }
    function titre(t){ return D.titre(t, [[0, "Lequel s'épuise le premier ?", ["on pèse 10 g de magnésium et 8 g de dioxygène", "10 g de magnésium, 8 g de dioxygène"]],
        [1.6, "On fait des paquets", ["un paquet de l'équation : 2 Mg face à 1 O₂"]],
        [4.2, "On compare n ÷ coefficient", ["c'est la longueur de chaque file de paquets", "c'est la longueur de chaque file"]],
        [6.6, "Les paquets réagissent", ["2 Mg + O₂ donnent 2 MgO, paquet par paquet", "2 Mg + O₂ donnent 2 MgO"]],
        [10.4, [["Mg épuisé : il est limitant", D.RED]], ["il a le plus petit quotient : 0,208 < 0,25", "le plus petit quotient : 0,208 < 0,25"]],
        [13.6, [["Il reste 1,3 g de O₂", D.GREEN]], ["en excès ; et 16,7 g de MgO se sont formés", "en excès ; il s'est formé 16,7 g de MgO"]],
        [17, "Pourtant, 10 g > 8 g", ["on avait pesé plus de magnésium que de dioxygène", "on avait pesé plus de magnésium"]],
        [20.4, "Et avec 14 g de magnésium ?", ["sa file s'allonge, celle du dioxygène ne change pas", "sa file s'allonge, pas celle de O₂"]],
        [23.4, "Les paquets réagissent", ["quelle file sera épuisée la première ?"]],
        [26.8, [["O₂ épuisé : il est limitant", D.RED]], ["0,25 < 0,292 : cette fois, il reste 2 g de magnésium", "0,25 < 0,292 : il reste 2 g de Mg"]]]); }
    /* ---- gestes ---- */
    c.pointer(function(type, q){ var p = V.pt(q), h = -1; if (type !== "move") st.wake = 8; (G.bout || []).forEach(function(b, i){ if (Math.abs(p.x - b[0]) < 22 && Math.abs(p.y - b[1]) < 30) h = i; }); var b = -1; (G.bal || []).forEach(function(z, i){ if (i < 2 && D.inBox(z, p)) b = i; });
      if (type === "move"){ c.cv.style.cursor = h >= 0 ? "ew-resize" : b >= 0 ? "pointer" : "default"; return; }
      if (type === "down"){ if (h >= 0){ stop(); st.drag = h; st.off = G.bout[h][0] - p.x; pose(h, st.m[h]); } else if (b >= 0){ stop(); pose(b, Math.min(100, st.m[b] + 1)); sl[b].set(st.m[b]); } }
      if (type === "drag" && st.drag >= 0){ var d = calc(), i = st.drag, cf = d.e.r[i][0] * d.M[i], r = D.clamp((p.x + st.off - G.x0) / G.pw, 0, 6.1) * st.u, v = D.clamp(Math.round(r * cf * 2) / 2, 0.5, 100); if (v !== st.m[i]){ pose(i, v); sl[i].set(v); } }
      if (type === "up" && st.drag >= 0){ st.drag = -1; st.att = 0.7; } k.redraw(); });
    /* ---- dessin ---- */
    function poudre(ctx, x, y, m, col, wm){ var e = Math.pow(D.clamp(m, 0, 100) / 100, 1 / 3), w = wm * (0.2 + 0.8 * e), h = 58 * e; if (m < 0.02) return; var dk = D.dk(ctx); D.raw(ctx, function(){ ctx.beginPath(); ctx.moveTo(x - w / 2, y); ctx.bezierCurveTo(x - w * 0.3, y - h * 0.2, x - w * 0.18, y - h, x, y - h); ctx.bezierCurveTo(x + w * 0.18, y - h, x + w * 0.3, y - h * 0.2, x + w / 2, y); ctx.closePath(); ctx.fillStyle = D.lin(ctx, x - w / 2, 0, x + w / 2, 0, [[0, D.shade(col, 0.12)], [0.42, D.shade(col, 0.35)], [1, D.shade(col, -0.28)]]); ctx.fill(); ctx.strokeStyle = dk ? "rgba(8,14,26,.4)" : D.shade(col, -0.35); ctx.lineWidth = 1; ctx.stroke(); ctx.save(); ctx.clip(); var rr = C4.rnd(77); for (var i = 0; i < 46; i++){ var gx = x + (rr() - 0.5) * w, gy = y - rr() * h; ctx.fillStyle = i % 2 ? D.shade(col, -0.3) : D.shade(col, 0.6); ctx.beginPath(); ctx.arc(gx, gy, 0.9, 0, 6.2832); ctx.fill(); } ctx.restore(); }); }
    function coupe(ctx, x, y, w){ var dk = D.dk(ctx); D.raw(ctx, function(){ ctx.beginPath(); ctx.moveTo(x - w / 2, y - 7); ctx.quadraticCurveTo(x - w * 0.4, y + 1, x - w * 0.24, y + 1); ctx.lineTo(x + w * 0.24, y + 1); ctx.quadraticCurveTo(x + w * 0.4, y + 1, x + w / 2, y - 7); ctx.strokeStyle = dk ? "#8fa9d2" : "#7f97b5"; ctx.lineWidth = 2; ctx.fillStyle = dk ? "rgba(143,169,210,.14)" : "rgba(214,228,243,.6)"; ctx.fill(); ctx.stroke(); }); }
    function ballon(ctx, x, y, fs, w){ var dk = D.dk(ctx), R = Math.min(35, w * 0.385), cy = y - R + 1; D.raw(ctx, function(){ function tr(){ ctx.beginPath(); ctx.moveTo(x - 6, cy - R - 9); ctx.lineTo(x - 6, cy - R * 0.96); ctx.arc(x, cy, R, -Math.PI / 2 - 0.22, -Math.PI / 2 + 0.22, true); ctx.lineTo(x + 6, cy - R - 9); } tr(); ctx.closePath(); ctx.fillStyle = dk ? "rgba(143,169,210,.13)" : D.rad(ctx, x - R * 0.3, cy - R * 0.3, 0, R * 1.4, [[0, "rgba(244,249,254,.9)"], [1, "rgba(196,215,236,.75)"]]); ctx.fill(); tr(); ctx.strokeStyle = dk ? "#8fa9d2" : "#7f97b5"; ctx.lineWidth = 2; ctx.stroke(); D.rr(ctx, x - 7.5, cy - R - 15, 15, 9, 2.5); ctx.fillStyle = dk ? "#b98a5b" : "#c2915e"; ctx.fill(); });
      fs.forEach(function(z, i){ if (z[1] <= 0.03) return; var a = 6.2832 * hal(i + 1, 3) + st.T * 0.16 * (i % 2 ? 1 : -1), d = (R - 8) * Math.sqrt(0.08 + 0.92 * hal(i + 1, 2)) - 1.5 + 1.5 * Math.sin(st.T * 1.3 + i); ctx.save(); ctx.globalAlpha *= Math.min(1, z[1]); motif(ctx, z[0], x + Math.cos(a) * d, cy + Math.sin(a) * d, 3.2, a * 2 + st.T * 0.4); ctx.restore(); });
      D.raw(ctx, function(){ ctx.strokeStyle = "rgba(255,255,255," + (dk ? 0.25 : 0.9) + ")"; ctx.lineWidth = 2.6; ctx.lineCap = "round"; ctx.beginPath(); ctx.arc(x, cy, R - 5, Math.PI * 0.95, Math.PI * 1.22); ctx.stroke(); }); }
    function becher(ctx, x, y, m, col, w, bul){ var dk = D.dk(ctx), bw = w * 0.58, bh = 62, h = m < 0.02 ? 0 : 5 + 44 * Math.pow(D.clamp(m, 0, 200) / 200, 0.6); D.raw(ctx, function(){ ctx.fillStyle = dk ? "rgba(143,169,210,.10)" : "rgba(226,236,247,.65)"; ctx.fillRect(x - bw / 2, y - bh, bw, bh); if (h){ ctx.fillStyle = D.lin(ctx, 0, y - h, 0, y, [[0, dk ? "rgba(110,165,225,.55)" : D.shade(col, 0.1)], [1, dk ? "rgba(80,130,195,.65)" : D.shade(col, -0.12)]]); ctx.fillRect(x - bw / 2, y - h, bw, h); ctx.fillStyle = "rgba(255,255,255,.7)"; ctx.fillRect(x - bw / 2, y - h, bw, 1.6); if (bul) for (var i = 0; i < 9; i++){ var u = (st.T * (0.5 + (i % 3) * 0.17) + i * 0.37) % 1; ctx.strokeStyle = "rgba(255,255,255,.95)"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(x + ((i * 0.618) % 1 - 0.5) * (bw - 10), y - 3 - u * (h - 4), 1.8, 0, 6.2832); ctx.stroke(); } } ctx.strokeStyle = dk ? "#8fa9d2" : "#7f97b5"; ctx.lineWidth = 2; ctx.lineJoin = "round"; ctx.beginPath(); ctx.moveTo(x - bw / 2 - 4, y - bh - 3); ctx.lineTo(x - bw / 2, y - bh); ctx.lineTo(x - bw / 2, y); ctx.lineTo(x + bw / 2, y); ctx.lineTo(x + bw / 2, y - bh); ctx.lineTo(x + bw / 2 + 3, y - bh - 2); ctx.stroke(); }); }
    function balance(ctx, x, y, w, t, col){ var dk = D.dk(ctx); D.raw(ctx, function(){ ctx.save(); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.22)"; ctx.shadowBlur = 8; ctx.shadowOffsetY = 3; } ctx.beginPath(); ctx.moveTo(x - w * 0.43, y); ctx.lineTo(x + w * 0.43, y); ctx.lineTo(x + w / 2, y + 31); ctx.lineTo(x - w / 2, y + 31); ctx.closePath(); ctx.lineJoin = "round"; ctx.fillStyle = D.lin(ctx, 0, y, 0, y + 31, dk ? [[0, "#566884"], [1, "#34435e"]] : [[0, "#f3f5f8"], [1, "#c9d1db"]]); ctx.fill(); ctx.restore(); ctx.strokeStyle = dk ? "#7f93b5" : "#9aa7b7"; ctx.lineWidth = 1; ctx.stroke();
        D.rr(ctx, x - w * 0.46, y - 5, w * 0.92, 6, 3); ctx.fillStyle = D.lin(ctx, 0, y - 5, 0, y + 1, dk ? [[0, "#c5d2e6"], [1, "#73859f"]] : [[0, "#ffffff"], [1, "#a7b3c1"]]); ctx.fill(); ctx.stroke(); D.rr(ctx, x - w * 0.34, y + 6, w * 0.68, 20, 4); ctx.fillStyle = dk ? "#0e1a2c" : "#22303f"; ctx.fill(); D.T(ctx, t, x, y + 16.5, {s: 14, w: 800, c: col || "#d9f2e2"}); }); }
    function q3(v){ return D.nz(v, 3); }
    function g1(v){ return D.nz(v, 1); }
    function ag(v){ return (Math.abs(v * 10 - Math.round(v * 10)) < 1e-6 ? "" : "≈ ") + g1(v) + " g"; }
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), d = calc(), e = d.e, on = demo.on, t = demo.t, i, j, fin = st.p >= 1 - EPS, F = [C4.uni(e.r[0][1]), C4.uni(e.r[1][1])], xp = d.x * st.p, reste = [0, 1].map(function(z){ return Math.max(0, (d.n[z] - e.r[z][0] * xp) * d.M[z]); }), mPT = e.p.reduce(function(a, z){ return a + z[0] * C4.M(z[1]); }, 0), lf = F[d.li], xf = F[d.ex], rs = reste[d.ex];
      if (!on && st.drag < 0) st.u = pas(Math.max(d.q[0], d.q[1])); var u = st.u;
      if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2]); }
      else if (fin) D.head(ctx, W, d.eq ? [["Aucun réactif en excès", D.GREEN]] : [["Limitant : " + lf, D.RED], [", épuisé", D.INK]], d.eq ? ["les deux quotients sont égaux : tout est consommé", "les deux quotients sont égaux"] : ["il reste " + ag(rs).replace("≈ ", "") + " de " + xf + ", en excès"]);
      else D.head(ctx, W, st.p > 0 ? "Les paquets réagissent" : "Quelle file est la plus courte ?", st.p > 0 ? ["un paquet de " + F[0] + " face à un paquet de " + F[1]] : ["sa longueur vaut n ÷ coefficient"]);
      /* ---- balances ---- */
      var y0 = 92, hB = 196, cw = (W - 20) / 3, yb = 220, bw = Math.min(118, cw - (mob ? 14 : 26)); D.card(ctx, 10, y0, W - 20, hB); D.fit(ctx, [C4.eqU(rx.value)], 22, y0 + 19, W - 44, {s: mob ? 15 : 16, w: 800, a: "left"}); G.bal = [];
      function objet(f, x, m, n, bul){ var a = ASP[f]; if (!a){ var L = []; for (var z = 0; z < Math.min(19, n); z++) L.push([f, Math.min(1, n - z)]); ballon(ctx, x, yb - 5, L, bw); } else if (a[0] === "s"){ poudre(ctx, x, yb - 5, m, a[1], bw * 0.78); coupe(ctx, x, yb - 6, bw * 0.9); } else becher(ctx, x, yb - 6, m, a[1], bw, bul); }
      for (i = 0; i < 2; i++){ var xb = 10 + cw * (i + 0.5); balance(ctx, xb, yb, bw, D.fx(reste[i], 1) + " g"); objet(e.r[i][1], xb, reste[i], d.n[i] / u - e.r[i][0] * xp / u, false); G.bal.push([xb - bw / 2, y0 + 34, xb + bw / 2, yb + 32]); D.T(ctx, F[i], xb, yb + 48, {s: 15, w: 800, c: fin && !d.eq ? (i === d.li ? D.RED : D.GREEN) : D.INK}); }
      var xc = 10 + cw * 2.5, mp = mPT * xp, p0 = e.p[0], ap = ASP[p0[1]]; balance(ctx, xc, yb, bw, D.fx(mp, 1) + " g"); if (ap || xp <= 0) objet(p0[1], xc, mp, p0[0] * xp / u, e.p.length > 1 && st.p > 0 && !fin); else { var L2 = []; e.p.forEach(function(z){ for (j = 0; j < z[0] * xp / u; j++) L2.push([z[1], Math.min(1, z[0] * xp / u - j)]); }); ballon(ctx, xc, yb - 5, L2.slice(0, 19), bw); }
      D.fit(ctx, e.p.length > 1 ? ["produits"] : [C4.uni(p0[1])], xc, yb + 48, cw - 6, {s: 15, w: 800}); D.T(ctx, "+", 10 + cw, yb - 24, {s: 22, w: 800, c: D.MUT}); D.arrow(ctx, 10 + cw * 2 - 10, yb - 24, 10 + cw * 2 + 10, yb - 24, D.MUT, 2.6, 9);
      /* ---- files de paquets ---- */
      var y1 = y0 + hB + 8, x0 = 24, pw = (W - 48) / 6.2, ph = 57, Y = [y1 + 51, y1 + 51 + 2 * (ph + 5)], Ym = Y[0] + ph + 5, X = function(v){ return x0 + v * pw; }, Kk = d.x / u, Q = [d.q[0] / u, d.q[1] / u], TI = ["#2d6fb8", "#d98a26"], TP = "#1b8a68", nK = Math.max(1, Math.ceil(Kk - EPS)); G.x0 = x0; G.pw = pw; D.card(ctx, 10, y1, W - 20, 610 - y1);
      D.fit(ctx, ["rangés en paquets de l'équation", "en paquets de l'équation"], 22, y1 + 17, W * 0.56, {s: 13.5, w: 800, a: "left", c: D.INK}); D.T(ctx, "1 motif = " + D.nz(u, 4) + " mol", W - 22, y1 + 17, {s: 12.8, w: 700, c: D.MUT, a: "right"});
      function caseP(a, b, y, L, col, al, fan, mv){ if (b - a < 0.004 || al <= 0.01) return; var ka = Math.floor(a + EPS), xa = X(ka) + 1.5, w = pw - 3; ctx.save(); ctx.globalAlpha *= al; ctx.beginPath(); ctx.rect(X(a), y - 2, (b - a) * pw, ph + 4); ctx.clip();
        D.raw(ctx, function(){ D.rr(ctx, xa, y, w, ph, 8); if (!fan){ ctx.fillStyle = dk ? D.rgba(col, 0.2) : D.lin(ctx, 0, y, 0, y + ph, [[0, D.rgba(col, 0.09)], [1, D.rgba(col, 0.2)]]); ctx.fill(); } ctx.strokeStyle = D.rgba(col, fan ? 0.4 : dk ? 0.9 : 0.65); ctx.lineWidth = fan ? 1.2 : 1.5; if (fan) ctx.setLineDash([4, 4]); ctx.stroke(); });
        if (!fan){ var g = ranger(L, w - 6, ph - 6); g.P.forEach(function(z){ motif(ctx, z[0], xa + w / 2 + z[1], y + ph / 2 + z[2], g.r, 0, !mv && b - a > 0.97); }); } ctx.restore(); }
      ctx.save(); ctx.globalAlpha = st.al;
      function loc(z){ return D.clamp((st.p * (nK + 1.2) - z) / 2.2, 0, 1); }
      for (i = 0; i < 2; i++) for (j = 0; j < Math.ceil(Q[i] - EPS); j++){ var fi = Math.min(j + 1, Q[i]), mi = D.clamp(Kk, j, fi), v = loc(j), ar = D.clamp(st.app * 7.4 - j, 0, 1.4) / 1.4, dy = -26 * (1 - D.ease(ar)); if (v > 0 && Kk > j) caseP(j, mi, Y[i], null, TI[i], 1, true); if (mi < fi) caseP(mi, fi, Y[i] + dy, [e.r[i]], TI[i], ar); if (fi < j + 1 - 0.01 && fi - mi > 0.004 && ar >= 1) D.line(ctx, [[X(fi), Y[i] + 1], [X(fi), Y[i] + ph - 1]], TI[i], 1.6); }
      for (j = 0; j < nK; j++){ var b1 = Math.min(j + 1, Kk), v2 = loc(j), go = D.ease(D.u(v2, 0, 0.55)), dis = 1 - D.u(v2, 0.48, 0.62); for (i = 0; i < 2; i++){ var ar2 = D.clamp(st.app * 7.4 - j, 0, 1.4) / 1.4; caseP(j, b1, D.lerp(Y[i], Ym, go * 0.8) - 26 * (1 - D.ease(ar2)), [e.r[i]], TI[i], dis * ar2, false, go > 0.02); } caseP(j, b1, Ym, e.p, TP, D.u(v2, 0.5, 0.68));
        var fl = 1 - Math.abs(v2 - 0.56) / 0.26; if (fl > 0) D.raw(ctx, function(){ var xm = (X(j) + X(b1)) / 2, R = Math.max(14, (b1 - j) * pw * 0.95); ctx.save(); ctx.fillStyle = D.rad(ctx, xm, Ym + ph / 2, 0, R, [[0, "rgba(255,214,120," + 0.9 * fl + ")"], [0.5, "rgba(255,170,60," + 0.45 * fl + ")"], [1, "rgba(255,170,60,0)"]]); ctx.beginPath(); ctx.arc(xm, Ym + ph / 2, R, 0, 6.2832); ctx.fill(); ctx.restore(); }); }
      ctx.restore();
      if (st.p <= 0) D.T(ctx, st.app < 1 ? "produits : rien pour l'instant" : "produits : ici, après la réaction", 24, Ym + ph / 2, {s: 13, w: 700, c: D.MUT, a: "left"});
      /* règle : n ÷ coefficient */
      var yr = Y[1] + ph + 34; D.line(ctx, [[x0, yr], [X(6.1), yr]], D.MUT, 1.5); for (i = 0; i <= 6; i++){ D.line(ctx, [[X(i), yr - 4], [X(i), yr + 4]], D.MUT, 1.5); D.T(ctx, D.nz(i * u, 4), X(i), yr + 14, {s: 12.4, w: 700, c: D.MUT}); } D.T(ctx, "n ÷ coefficient (mol)", W - 22, yr + 31, {s: 13, w: 800, c: D.MUT, a: "right"});
      if (st.lab > 0){ ctx.save(); ctx.globalAlpha = st.lab; if (fin){ D.line(ctx, [[X(Kk), Y[0] - 3], [X(Kk), Y[1] + ph + 3]], D.RED, 2, [5, 4]); ctx.fillStyle = D.RED; ctx.beginPath(); ctx.moveTo(X(Kk), yr); ctx.lineTo(X(Kk) - 6, yr - 9); ctx.lineTo(X(Kk) + 6, yr - 9); ctx.closePath(); ctx.fill(); }
        for (i = 0; i < 2; i++){ var yl = i ? Y[1] + ph + 13 : Y[0] - 13, isL = d.eq || i === d.li, tg = !fin ? "" : isL ? "épuisé" : "reste " + g1(reste[i]) + " g", wt = tg ? D.tagW(ctx, tg, 13) + 8 : 0; D.fit(ctx, [F[i] + " : " + q3(d.n[i]) + " mol ÷ " + e.r[i][0] + D.sg(d.q[i], 3) + q3(d.q[i]) + " mol", F[i] + " : " + q3(d.n[i]) + " ÷ " + e.r[i][0] + D.sg(d.q[i], 3) + q3(d.q[i]) + " mol"], 24, yl, W - 48 - wt, {s: 14, w: 800, a: "left", c: fin ? (isL ? D.RED : D.GREEN) : D.INK, halo: true}); if (tg) D.tag(ctx, tg, W - 22, yl, {s: 13, a: "right", c: isL ? D.RED : D.GREEN}); }
        ctx.restore(); }
      G.bout = [0, 1].map(function(z){ return [X(Math.min(6.12, Q[z])), Y[z] + ph / 2]; }); if (st.app >= 1) G.bout.forEach(function(b, z){ D.dot(ctx, b[0], b[1], TI[z], 6); D.line(ctx, [[b[0] - 2.4, b[1]], [b[0] + 2.4, b[1]]], TI[z], 1.8); if (!on && st.drag < 0) D.appel(ctx, b[0], b[1], 9, TI[z], st.T); });
      V.end();
      ro.set(0, fin ? (d.eq ? "aucun, tout est consommé" : C4.sub(e.r[d.li][1])) : "?"); ro.set(1, fin ? D.sg(d.x, 3).replace(" = ", "") + q3(d.x) + " mol" : "?"); ro.set(2, fin ? C4.sub(p0[1]) + " : " + ag(p0[0] * d.x * C4.M(p0[1])) : "?"); ro.set(3, fin ? (d.eq ? "rien" : C4.sub(e.r[d.ex][1]) + " : " + ag(rs)) : "?");
      var aq = e.r[1][1] === "HCl" ? " HCl est dissous (ions H⁺ et Cl⁻) : la balance donne la masse de HCl, sans celle de l'eau." : "", tar = " Les récipients sont tarés.";
      if (!fin) nt("n = m ÷ M : " + g1(st.m[0]) + " g ÷ " + g1(d.M[0]) + " g/mol pour " + F[0] + ", " + g1(st.m[1]) + " g ÷ " + g1(d.M[1]) + " g/mol pour " + F[1] + ". Un paquet contient " + e.r[0][0] + " " + F[0] + " ou " + e.r[1][0] + " " + F[1] + ", comme l'équation." + aq + tar);
      else if (d.eq) nt("Les deux réactifs sont dans les proportions de l'équation (proportions stœchiométriques) : ils sont épuisés ensemble." + aq + tar, "ok");
      else { var pl = st.m[d.li] < st.m[d.ex], eg = st.m[0] === st.m[1]; nt(lf + " a le plus petit quotient : il est épuisé, la réaction s'arrête. " + (eg ? "Les deux masses étaient pourtant égales : comparer les grammes ne suffit pas." : pl ? "Ici, c'est aussi la plus petite masse, mais ce n'est pas une règle." : "On en avait pourtant pesé plus : comparer les grammes ne suffit pas.") + " La masse totale ne change pas : " + g1(st.m[0] + st.m[1]) + " g avant et après." + aq + tar); }
    }
    drive(0); k.draw(function(){ render(); });
    k.loop(function(){ var dt = tick(); st.T += dt;
      if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); }
      else if (st.drag < 0){ if (st.att > 0) st.att -= dt; else if (st.p < 1) st.p = Math.min(1, st.p + dt / 3.4); }
      render(); }).play();
  }
});
})();
/* </v8 c4-c07-melange> */

SFA.sim({
  id:"c4-c07-rendement", ch:"c07", tag:"Rendement",
  titre:"Rendement d'une synthèse d'aspirine",
  resume:"Chauffage à reflux, cristallisation dans la glace, filtration sur Büchner, pesée : on suit la synthèse et on compare les cristaux obtenus au maximum possible.",
  but:"Règle les quantités d'acide salicylique et d'anhydride acétique : le réactif limitant fixe la masse maximale d'aspirine. Les quatre étapes de la synthèse défilent (clique sur une étape pour t'y arrêter, fais glisser le montage pour le faire tourner). Règle enfin la masse d'aspirine réellement pesée : le rendement compare le tas obtenu au tas théorique.",
  aRetenir:"Rendement = masse (ou quantité) obtenue / masse (ou quantité) théorique × 100. La masse théorique se calcule avec le réactif limitant, comme si la réaction était totale : ici m(théorique) = n(limitant) × M(aspirine) = n × 180 g/mol, car l'équation est 1 : 1 → 1.",
  piege:"Un rendement supérieur à 100 % est impossible : il signale un produit encore humide ou impur, mal séché avant la pesée. Et un rendement de 70 % ne veut pas dire que 30 % de la masse a disparu : les atomes sont ailleurs (cristaux restés dans le filtrat ou sur la verrerie, réaction incomplète, produits secondaires).",
  build:function(k, S){
    var V3 = C4.v3, P = S.draw.palette;
    var c = k.canvas(480); C4.v3.safe(c.ctx);
    C4.adaptH(c, function(w){ return w < 460 ? 600 : 530; });
    var ms = k.slider("Acide salicylique C₇H₆O₃", 1, 5, 0.1, 2, "g");
    var va = k.slider("Anhydride acétique C₄H₆O₃", 0.5, 8, 0.5, 5, "mL");
    var mo = k.slider("Aspirine réellement obtenue (pesée)", 0, 5, 0.05, 1.85, "g", function(){ st.ph = 3; st.pt = 1.3; });
    var autoT = k.toggle("Enchaîner les étapes", true, function(v){ st.auto = v; });
    var ro = k.readouts(["Limitant", "Masse théorique", "Rendement"]);
    var nt = k.note("", "");
    k.note("Données : M(acide salicylique) = 138 g/mol ; M(anhydride acétique) = 102 g/mol ; M(aspirine) = 180 g/mol ; masse volumique de l'anhydride 1,08 g/mL. Dans le ballon, on ajoute quelques gouttes d'acide sulfurique (catalyseur) et de la pierre ponce (ébullition régulière). Équation : C₇H₆O₃ + C₄H₆O₃ → C₉H₈O₄ + C₂H₄O₂.", "");
    var PH = ["Reflux", "Glace", "Büchner", "Pesée"], PHL = ["chauffage à reflux : la réaction a lieu", "dans la glace : les cristaux apparaissent", "filtration sur Büchner : on garde les cristaux", "séchage puis pesée"];
    var st = {ph:0, pt:0, auto:true, t:0, a:.5, user:0, chips:[]}, DUR = [2.5, 2.5, 2.5, 3.5];
    function stopAuto(){ if (st.auto){ st.auto = false; autoT.set(false); } }
    c.pointer(function(type, p){
      if (type === "move"){ var on = st.chips.some(function(r){ return CH(r, p); }); c.cv.style.cursor = on ? "pointer" : "ew-resize"; return; }
      if (type === "down"){ for (var i = 0; i < st.chips.length; i++) if (CH(st.chips[i], p)){ stopAuto(); st.ph = i; st.pt = 0; k.redraw(); return; } st.lx = p.x; }
      if (type === "drag" && st.lx != null){ st.a += (p.x - st.lx) * .012; st.lx = p.x; st.user = 3; }
      if (type === "up") st.lx = null;
    });
    function CH(r, p){ return p.x > r.x && p.x < r.x + r.w && p.y > r.y && p.y < r.y + r.h; }
    var lp = k.loop(function(dt){ st.t += dt; st.pt += dt; if (st.auto && st.pt > DUR[st.ph]){ st.ph = (st.ph + 1) % 4; st.pt = 0; } if (st.user > 0) st.user -= dt; else if (st.lx == null) st.a = .5 + .45 * Math.sin(st.t * .35); k.redraw(); });
    /* ---------- verrerie ---------- */
    function glassStroke(ctx){ ctx.strokeStyle = "rgba(70,86,108,.9)"; ctx.lineWidth = 2; ctx.stroke(); }
    function flask(ctx, x, y, R, lvl, liq, crystals, boil){
      /* ballon : centre (x, y), rayon R ; col vers le haut */
      var nw = R * .32;
      ctx.save(); ctx.beginPath(); ctx.arc(x, y, R, 0, 6.2832); ctx.fillStyle = "rgba(226,238,248,.45)"; ctx.fill();
      ctx.clip(); var ly = y + R - 2 * R * lvl; var gl = ctx.createLinearGradient(0, ly, 0, y + R); gl.addColorStop(0, V3.rgba(liq, .55)); gl.addColorStop(1, V3.rgba(liq, .85)); ctx.fillStyle = gl; ctx.fillRect(x - R, ly, 2 * R, 2 * R);
      ctx.fillStyle = "rgba(255,255,255,.5)"; ctx.fillRect(x - R, ly, 2 * R, 1.5);
      if (boil){ var rp = C4.rnd(11); for (var pi = 0; pi < 4; pi++){ var px = x + (pi - 1.5) * R * .2 + (rp() - .5) * 4, py = y + R * .26 - rp() * 3, pr = R * .055 + rp() * 2; ctx.fillStyle = "#8f8a80"; ctx.beginPath(); ctx.ellipse(px, py, pr * 1.3, pr, rp(), 0, 6.2832); ctx.fill(); ctx.fillStyle = "rgba(255,255,255,.35)"; ctx.beginPath(); ctx.arc(px - pr * .4, py - pr * .3, pr * .35, 0, 6.2832); ctx.fill(); } }
      if (boil) for (var i = 0; i < 12; i++){ var ph = (st.t * 1.3 + i / 12) % 1, bx = x + Math.sin(i * 2.4) * R * .6, by = y + R * .85 - ph * (y + R * .85 - ly); ctx.strokeStyle = "rgba(255,255,255,.85)"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(bx, by, 1.5 + ph * 2.5, 0, 6.2832); ctx.stroke(); }
      if (crystals > 0){ var r = C4.rnd(3), n = Math.round(40 * crystals); for (var j = 0; j < n; j++){ var cx = x + (r() - .5) * R * 1.4, cy = y + R * (.35 + .55 * r()), an = r() * 3.14, L = R * (.08 + .1 * r()); ctx.strokeStyle = "rgba(255,255,255,.98)"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(cx - Math.cos(an) * L, cy - Math.sin(an) * L); ctx.lineTo(cx + Math.cos(an) * L, cy + Math.sin(an) * L); ctx.stroke(); ctx.strokeStyle = "rgba(110,125,145,.9)"; ctx.lineWidth = .9; ctx.stroke(); } }
      ctx.restore();
      ctx.save(); ctx.fillStyle = "rgba(226,238,248,.5)"; ctx.fillRect(x - nw / 2, y - R * 1.75, nw, R * .85);
      ctx.beginPath(); var a0 = Math.asin(nw / 2 / R); ctx.moveTo(x - nw / 2, y - R * 1.75); ctx.lineTo(x - nw / 2, y - Math.cos(a0) * R); ctx.arc(x, y, R, -Math.PI / 2 - a0, -Math.PI / 2 + a0, true); ctx.lineTo(x + nw / 2, y - R * 1.75); glassStroke(ctx);
      ctx.strokeStyle = "rgba(255,255,255,.8)"; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y, R * .78, 3.5, 4.3); ctx.stroke(); ctx.restore();
      return y - R * 1.75;
    }
    function rod(ctx, x, yTop, yBot){ var g = ctx.createLinearGradient(x - 4, 0, x + 4, 0); g.addColorStop(0, "#6c7685"); g.addColorStop(.5, "#eef2f6"); g.addColorStop(1, "#5a6473"); ctx.fillStyle = g; ctx.fillRect(x - 3.5, yTop, 7, yBot - yTop); }
    /* pince de laboratoire : noix sur la tige, bras, mâchoires métalliques */
    function clamp(ctx, x0, x1, y, jaw){
      ctx.save(); var dir = x1 > x0 ? 1 : -1;
      var ga = ctx.createLinearGradient(0, y - 3, 0, y + 3); ga.addColorStop(0, "#c9d0da"); ga.addColorStop(1, "#6f7a8a"); ctx.fillStyle = ga; ctx.fillRect(Math.min(x0, x1 - dir * jaw), y - 3, Math.abs(x1 - dir * jaw - x0), 6);
      var gb = ctx.createLinearGradient(x0 - 8, y - 8, x0 + 8, y + 8); gb.addColorStop(0, "#d8dee6"); gb.addColorStop(1, "#5f6a7a"); ctx.fillStyle = gb; C4.rr(ctx, x0 - 8, y - 8, 16, 16, 3); ctx.fill();
      ctx.fillStyle = "#4a5464"; ctx.beginPath(); ctx.arc(x0 - dir * 11, y, 3.5, 0, 6.2832); ctx.fill(); ctx.fillRect(x0 - dir * 14 - 2, y - 1.5, 4, 3);
      ctx.strokeStyle = "#7d8898"; ctx.lineWidth = 3; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x1 - dir * jaw, y - 5); ctx.quadraticCurveTo(x1, y - 9, x1 + dir * jaw * .9, y - 4); ctx.moveTo(x1 - dir * jaw, y + 5); ctx.quadraticCurveTo(x1, y + 9, x1 + dir * jaw * .9, y + 4); ctx.stroke();
      ctx.restore();
    }
    function hose(ctx, pts, col){ ctx.save(); ctx.strokeStyle = col || "#7fb3d9"; ctx.lineWidth = 6; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(pts[0], pts[1]); ctx.bezierCurveTo(pts[2], pts[3], pts[4], pts[5], pts[6], pts[7]); ctx.stroke(); ctx.strokeStyle = "rgba(255,255,255,.35)"; ctx.lineWidth = 2; ctx.stroke(); ctx.restore(); }
    function ice(ctx, x, y, s, rot){ ctx.save(); ctx.translate(x, y); ctx.rotate(rot); var g = ctx.createLinearGradient(-s, -s, s, s); g.addColorStop(0, "rgba(255,255,255,.85)"); g.addColorStop(1, "rgba(170,205,235,.55)"); ctx.fillStyle = g; C4.rr(ctx, -s, -s, 2 * s, 2 * s, s * .45); ctx.fill(); ctx.strokeStyle = "rgba(120,160,200,.7)"; ctx.lineWidth = 1; ctx.stroke(); ctx.fillStyle = "rgba(255,255,255,.8)"; ctx.fillRect(-s * .5, -s * .6, s * .5, s * .18); ctx.restore(); }
    function heap(ctx, x, yb, w, h, ghost, wet){
      ctx.save();
      if (ghost){ ctx.setLineDash([5, 4]); ctx.strokeStyle = "rgba(31,75,158,.8)"; ctx.lineWidth = 1.6; ctx.fillStyle = "rgba(31,75,158,.08)"; }
      else { var g = ctx.createLinearGradient(0, yb - h, 0, yb); g.addColorStop(0, wet ? "#eaf3fb" : "#ffffff"); g.addColorStop(1, wet ? "#a9c6e0" : "#cfd6df"); ctx.fillStyle = g; ctx.strokeStyle = "rgba(90,105,125,.6)"; ctx.lineWidth = 1; }
      ctx.beginPath(); ctx.moveTo(x - w / 2, yb); ctx.bezierCurveTo(x - w * .3, yb - h * .9, x - w * .12, yb - h, x, yb - h); ctx.bezierCurveTo(x + w * .12, yb - h, x + w * .3, yb - h * .9, x + w / 2, yb); ctx.closePath(); ctx.fill(); ctx.stroke();
      if (!ghost){ var r = C4.rnd(7); ctx.fillStyle = "rgba(160,172,190,.7)"; for (var i = 0; i < Math.min(30, w * h / 60); i++){ var px = x + (r() - .5) * w * .7, py = yb - r() * h * .8 * (1 - Math.abs(px - x) / (w * .5)); ctx.fillRect(px, py, 2, 1.2); } if (wet){ ctx.fillStyle = "rgba(59,143,208,.7)"; for (var j = 0; j < 5; j++){ ctx.beginPath(); ctx.arc(x + (j - 2) * w * .14, yb - h * .3 - (j % 2) * 5, 2.2, 0, 6.2832); ctx.fill(); } } }
      ctx.restore();
    }
    function watchGlass(ctx, x, y, w){ V3.shadow(ctx, x, y + w * .08, w * .5, w * .05, .3); var g = ctx.createLinearGradient(0, y - 6, 0, y + 6); g.addColorStop(0, "rgba(230,240,250,.7)"); g.addColorStop(1, "rgba(150,170,190,.8)"); ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(x, y, w / 2, w * .09, 0, 0, Math.PI); ctx.ellipse(x, y, w / 2, w * .04, 0, Math.PI, 0); ctx.fill(); ctx.strokeStyle = "rgba(70,86,108,.7)"; ctx.lineWidth = 1.2; ctx.stroke(); }
    function gauge(cx, cy, gr, frac, txt, col){
      var ctx = c.ctx; ctx.save(); ctx.lineCap = "round"; ctx.lineWidth = Math.max(8, gr * .2); ctx.strokeStyle = "#e3e8ef"; ctx.beginPath(); ctx.arc(cx, cy, gr, Math.PI * .75, Math.PI * 2.25); ctx.stroke();
      if (frac > 0){ ctx.strokeStyle = col; ctx.beginPath(); ctx.arc(cx, cy, gr, Math.PI * .75, Math.PI * .75 + Math.PI * 1.5 * Math.min(1, frac)); ctx.stroke(); } ctx.restore();
      S.draw.text(c, txt, cx, cy - 2, {size:Math.max(16, gr * .44), color:"#0f1b2d", weight:800});
      S.draw.text(c, "rendement", cx, gr > 45 ? cy + gr * .62 : cy + gr + 8, {size:12, color:"#5f6b7a"});
    }
    k.draw(function(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 460;
      var ns = ms.value / 138, na = va.value * 1.08 / 102, li = ns <= na ? "acide salicylique" : "anhydride acétique", xm = Math.min(ns, na), th = xm * 180, mob2 = mo.value, rd = mob2 / th * 100, wet = rd > 100.5;
      var ph = st.ph, pt = st.pt, sx0 = 0, sx1 = mob ? W : W * .64, top = mob ? 196 : 68, yb = H - (mob ? 30 : 34), sW = sx1 - sx0, cx = (sx0 + sx1) / 2;
      c.clear();
      var gw = ctx.createLinearGradient(0, 0, 0, yb); gw.addColorStop(0, "#f2f6fa"); gw.addColorStop(1, "#dbe4ee"); ctx.fillStyle = gw; ctx.fillRect(0, 0, W, yb);
      ctx.fillStyle = "rgba(120,140,165,.09)"; for (var ty = 20; ty < yb; ty += 34) ctx.fillRect(0, ty, W, 1);
      var gB = ctx.createLinearGradient(0, yb, 0, yb + 10); gB.addColorStop(0, "#56627a"); gB.addColorStop(1, "#3b4659"); ctx.fillStyle = gB; ctx.fillRect(0, yb, W, 10);
      var gF = ctx.createLinearGradient(0, yb + 10, 0, H); gF.addColorStop(0, "#2b3545"); gF.addColorStop(1, "#1c2431"); ctx.fillStyle = gF; ctx.fillRect(0, yb + 10, W, H - yb - 10);
      /* étapes */
      var cw = Math.min(118, (W - 20) / 4 - 6); st.chips = [];
      PH.forEach(function(s, i){ var x = W / 2 - 2 * (cw + 6) + 3 + i * (cw + 6), on = i === ph; st.chips.push({x:x, y:8, w:cw, h:30});
        ctx.save(); ctx.fillStyle = on ? "#1e3f8f" : "rgba(255,255,255,.92)"; C4.rr(ctx, x, 8, cw, 30, 15); ctx.fill(); ctx.strokeStyle = on ? "#1e3f8f" : "#c5cfdb"; ctx.lineWidth = 1.2; ctx.stroke();
        if (on && st.auto){ ctx.fillStyle = "rgba(255,255,255,.25)"; C4.rr(ctx, x, 8, cw * Math.min(1, pt / DUR[i]), 30, 15); ctx.fill(); } ctx.restore();
        S.draw.text(c, (i + 1) + " · " + s, x + cw / 2, 23.5, {size:12.5, color:on ? "#fff" : "#2c3a4e"}); });
      S.draw.text(c, PHL[ph], mob ? W / 2 : cx, mob ? 168 : 54, {size:12.5, color:"#1e3f8f", bg:"rgba(255,255,255,.9)"});
      /* ---------- bilan (à droite sur ordinateur, en haut sur téléphone) ---------- */
      var showW = ph === 3 ? C4.ease(Math.min(1, pt / 1.3)) : 0, shownM = mob2 * showW, ref = Math.max(th, mob2, .01), gcol = wet ? "#c0321d" : "#24775a";
      if (mob){
        S.draw.panel(c, 8, 44, W - 16, 106, {fill:"rgba(255,255,255,.95)"});
        var wM = Math.min(70, W * .18), gY = 108, hx1 = W * .17, hx2 = W * .45;
        watchGlass(ctx, hx1, gY, wM * 1.15); watchGlass(ctx, hx2, gY, wM * 1.15);
        var wT = Math.sqrt(th / ref) * wM, wO = Math.sqrt(shownM / ref) * wM; heap(ctx, hx1, gY, wT, wT * .42, true, false); if (shownM > 0) heap(ctx, hx2, gY, wO, wO * .42, false, wet);
        S.draw.text(c, "théorique " + S.fmt(th, 2) + " g", hx1, gY + 22, {size:12, color:"#1f4b9e"}); S.draw.text(c, "obtenu " + (ph === 3 ? S.fmt(shownM, 2) : "?") + " g", hx2, gY + 22, {size:12, color:"#24775a"});
        gauge(W * .8, 86, 32, ph === 3 ? showW * rd / 100 : 0, ph === 3 ? S.fmt(rd * showW, 1) + " %" : "0 %", gcol);
      } else {
        var px0 = sx1 + 6, pw = W - px0 - 8, pcx = px0 + pw / 2;
        S.draw.panel(c, px0, 46, pw, yb - 54, {fill:"rgba(255,255,255,.95)"});
        S.draw.text(c, "bilan de la synthèse", pcx, 62, {size:12, color:"#5f6b7a"});
        gauge(pcx, 132, Math.min(54, pw * .3), ph === 3 ? showW * rd / 100 : 0, ph === 3 ? S.fmt(rd * showW, 1) + " %" : "0 %", gcol);
        var wM2 = Math.min(104, pw * .55), gy1 = 270, gy2 = 390;
        watchGlass(ctx, pcx, gy1, wM2 * 1.15); var wT2 = Math.sqrt(th / ref) * wM2; heap(ctx, pcx, gy1, wT2, wT2 * .42, true, false);
        S.draw.text(c, "théorique : " + S.fmt(th, 2) + " g", pcx, gy1 + 24, {size:13, color:"#1f4b9e"});
        watchGlass(ctx, pcx, gy2, wM2 * 1.15); var wO2 = Math.sqrt(shownM / ref) * wM2; if (shownM > 0) heap(ctx, pcx, gy2, wO2, wO2 * .42, false, wet);
        S.draw.text(c, "obtenu : " + (ph === 3 ? S.fmt(shownM, 2) : "?") + " g", pcx, gy2 + 24, {size:13, color:"#24775a"});
      }
      /* ---------- montage de l'étape ---------- */
      var sceneH = yb - top, R = Math.min(60, (sceneH - 10) / 7.1, sW * .16), ca = Math.cos(st.a), sa = Math.sin(st.a);
      function off(x, z){ return {x:x * ca + z * sa, d:-x * sa + z * ca}; }
      var tapX = sx1 - 20;
      if (ph === 0 || ph === 1){
        if (ph === 1) R = Math.min((sceneH - 30) / 2.9, (sW / 2 - 8) / 1.5, 125);
        var fy = yb - (ph === 0 ? R * 1.9 : R * 1.15), rodO = off(-2.2 * R * (ph === 1 ? .8 : 1), -.4 * R), rx = cx + rodO.x, neckTop, rodTop = ph === 0 ? top + 2 : fy - R * 2.4;
        if (ph === 0 && rodO.d < 0) rod(ctx, rx, rodTop, yb);
        if (ph === 0){ V3.shadow(ctx, cx + rodO.x, yb, 34, 4, .35); ctx.fillStyle = "#3b4656"; ctx.fillRect(cx + rodO.x - 26, yb - 6, 52, 6); }
        if (ph === 0){
          var jw = R * 2.2; V3.shadow(ctx, cx, yb, jw * .6, 5, .35); ctx.fillStyle = "#7b8798"; ctx.fillRect(cx - jw / 2, yb - R * .45, jw, R * .45); ctx.strokeStyle = "#596577"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(cx - jw * .4, yb - R * .4); ctx.lineTo(cx + jw * .4, yb - 4); ctx.moveTo(cx + jw * .4, yb - R * .4); ctx.lineTo(cx - jw * .4, yb - 4); ctx.stroke();
          var my = yb - R * .45, mw = R * 1.18, ymt = fy + R * .38;
          ctx.fillStyle = "#1d232c"; ctx.beginPath(); ctx.ellipse(cx, ymt, mw, R * .2, 0, 0, 6.2832); ctx.fill();
          S.draw.glow(c, cx, fy + R * .5, R * 1.25, "#ff7a2a", .3 + .12 * Math.sin(st.t * 4));
          neckTop = flask(ctx, cx, fy, R, .5, "#efe2bd", 0, true);
          var gm = ctx.createLinearGradient(cx - mw, 0, cx + mw, 0); gm.addColorStop(0, "#232a34"); gm.addColorStop(.4, "#5f6a7b"); gm.addColorStop(1, "#1e252e");
          ctx.fillStyle = gm; ctx.beginPath(); ctx.moveTo(cx - mw, ymt); ctx.quadraticCurveTo(cx - mw, my, cx - mw * .55, my); ctx.lineTo(cx + mw * .55, my); ctx.quadraticCurveTo(cx + mw, my, cx + mw, ymt); ctx.ellipse(cx, ymt, mw, R * .2, 0, 0, Math.PI); ctx.closePath(); ctx.fill();
          ctx.strokeStyle = "rgba(255,140,60,.55)"; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(cx, ymt, mw, R * .2, 0, 0, Math.PI); ctx.stroke();
          V3.ball(ctx, cx - mw * .7, ymt + R * .32, 5.5, "#9aa5b4");
          S.draw.text(c, "chauffe-ballon", cx + mw * .1, (ymt + my) / 2 + 10, {size:12, color:"#fff"});
          /* réfrigérant à boules : eau froide entrant en bas, sortant en haut */
          var jBot = neckTop - 4, jTop = Math.max(top + 4, jBot - R * 3.4), jr = R * .27, nb = 5, bh = (jBot - jTop - 24) / nb;
          ctx.fillStyle = "rgba(180,215,240,.45)"; ctx.fillRect(cx - jr, jTop + 8, 2 * jr, jBot - jTop - 16);
          ctx.strokeStyle = "rgba(70,86,108,.9)"; ctx.lineWidth = 2; ctx.strokeRect(cx - jr, jTop + 8, 2 * jr, jBot - jTop - 16);
          for (var b = 0; b < nb; b++){ ctx.beginPath(); ctx.ellipse(cx, jTop + 14 + bh * (b + .5), jr * .62, bh * .45, 0, 0, 6.2832); ctx.fillStyle = "rgba(240,248,255,.6)"; ctx.fill(); ctx.strokeStyle = "rgba(70,86,108,.7)"; ctx.lineWidth = 1.2; ctx.stroke(); }
          ctx.fillStyle = "rgba(226,238,248,.7)"; ctx.fillRect(cx - jr * .3, jTop, jr * .6, 10); ctx.strokeStyle = "rgba(70,86,108,.9)"; ctx.lineWidth = 1.5; ctx.strokeRect(cx - jr * .3, jTop, jr * .6, 10); ctx.fillRect(cx - jr * .3, jBot - 8, jr * .6, 12);
          var nIn = jBot - 18, nOut = jTop + 20; ctx.fillStyle = "rgba(200,220,236,.9)"; ctx.fillRect(cx + jr, nIn - 3, 10, 6); ctx.fillRect(cx + jr, nOut - 3, 10, 6);
          for (var dI = 0; dI < 3; dI++){ var dp = (st.t * .7 + dI / 3) % 1; ctx.fillStyle = "rgba(59,143,208,.85)"; ctx.beginPath(); ctx.arc(cx + (dI - 1) * 3, jTop + 20 + dp * (fy - jTop - 20 - R * .3), 2.2, 0, 6.2832); ctx.fill(); }
          /* robinet au bord de la paillasse et évier */
          var tapTop = yb - R * 2.4; var gt = ctx.createLinearGradient(tapX - 5, 0, tapX + 5, 0); gt.addColorStop(0, "#6c7685"); gt.addColorStop(.5, "#e6ebf1"); gt.addColorStop(1, "#5a6473"); ctx.fillStyle = gt; ctx.fillRect(tapX - 5, tapTop, 10, yb - tapTop);
          ctx.strokeStyle = "#8b96a6"; ctx.lineWidth = 7; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(tapX, tapTop + 4); ctx.quadraticCurveTo(tapX, tapTop - 12, tapX - 16, tapTop - 8); ctx.stroke();
          ctx.fillStyle = "#2f6fd0"; C4.rr(ctx, tapX - 10, tapTop + 14, 20, 7, 3); ctx.fill();
          ctx.fillStyle = "#1d2532"; ctx.beginPath(); ctx.ellipse(tapX - 30, yb + 1, 14, 3.5, 0, 0, 6.2832); ctx.fill();
          hose(ctx, [tapX - 16, tapTop - 6, tapX - 40, tapTop + 40, cx + jr + 60, nIn + 10, cx + jr + 10, nIn]);
          hose(ctx, [cx + jr + 10, nOut, cx + jr + 70, nOut - 10, tapX - 30, yb - 60, tapX - 30, yb - 2]);
          clamp(ctx, rx, cx, neckTop + 8, R * .22); clamp(ctx, rx, cx, (jTop + jBot) / 2, jr + 3);
          if (rodO.d >= 0) rod(ctx, rx, rodTop, yb);
          S.draw.text(c, "eau froide", (cx + tapX) / 2 + 6, nIn + 26, {size:12, color:"#1f6fa8", bg:"rgba(255,255,255,.85)"});
          S.draw.text(c, "dans le ballon : pierre ponce", mob ? W / 2 : cx, mob ? 184 : 74, {size:11, color:"#4a4034", bg:"rgba(255,255,255,.88)"});
          S.draw.text(c, "+ quelques gouttes d'acide (catalyseur)", mob ? W / 2 : cx, mob ? 199 : 89, {size:11, color:"#4a4034", bg:"rgba(255,255,255,.88)"});
        } else {
          /* cristallisoir de glace : statif derrière le bain, glaçons seulement autour du ballon */
          var bw = R * 2.9, bh2 = R * 1.3, bx = cx - bw / 2, byy = yb - bh2, rx1 = cx - R * 1.22, iceS = R * .13;
          neckTop = fy - R * 1.75;
          rod(ctx, rx1, neckTop - 24, yb); ctx.fillStyle = "#3b4656"; ctx.fillRect(rx1 - 24, yb - 6, 48, 6);
          V3.shadow(ctx, cx, yb, bw * .55, 6, .35);
          ctx.fillStyle = "rgba(170,210,240,.35)"; ctx.fillRect(bx, byy + bh2 * .22, bw, bh2 * .78);
          function icePos(k, row){ var span = bw / 2 - R - iceS * 2.2, side = k % 2 ? 1 : -1, j = Math.floor(k / 2); return [cx + side * (R + iceS * 1.3 + (j * .36 + .12) * span), byy + bh2 * (row ? .72 : .38 + .12 * (j % 2))]; }
          for (var q = 0; q < 6; q++){ var ip = icePos(q, 0); ice(ctx, ip[0], ip[1], iceS, q * .9); }
          var cr = Math.min(1, pt / 2.2);
          flask(ctx, cx, fy, R, .42, "#e6d6a6", Math.max(.08, cr), false);
          ctx.fillStyle = "rgba(170,210,240,.25)"; ctx.fillRect(bx, byy + bh2 * .22, cx - R - bx, bh2 * .78); ctx.fillRect(cx + R, byy + bh2 * .22, bx + bw - cx - R, bh2 * .78);
          for (var q2 = 0; q2 < 4; q2++){ var ip2 = icePos(q2, 1); ice(ctx, ip2[0], ip2[1], iceS * .95, q2 * .7 + .4); }
          ctx.strokeStyle = "rgba(70,86,108,.95)"; ctx.lineWidth = 3; ctx.lineJoin = "round"; ctx.beginPath(); ctx.moveTo(bx - 5, byy); ctx.lineTo(bx, byy + 2); ctx.lineTo(bx, yb); ctx.lineTo(bx + bw, yb); ctx.lineTo(bx + bw, byy + 2); ctx.lineTo(bx + bw + 5, byy); ctx.stroke();
          ctx.strokeStyle = "rgba(255,255,255,.75)"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(bx + 6, byy + 8); ctx.lineTo(bx + 6, yb - 8); ctx.stroke();
          clamp(ctx, rx1, cx, neckTop + 8, R * .22);
          S.draw.text(c, "eau + glace", Math.max(48, bx + (cx - R - bx) / 2), byy - 12, {size:12, color:"#1f6fa8", bg:"rgba(255,255,255,.88)"});
        }
      } else if (ph === 2){
        /* filtration sous vide : fiole à vide, cône de caoutchouc, Büchner en porcelaine */
        var Rb = Math.min((sceneH - 34) / 3.69, sW * .32), fw = Rb * 2.9, fh = Rb * 2.4, fTop = yb - fh;
        var nwF = fw * .32, armY = fTop + fh * .2, armX0 = cx + nwF / 2, armX1 = cx + nwF / 2 + Rb * .32, hoseX = Math.min(sx1 - 14, armX1 + Rb * .55);
        V3.shadow(ctx, cx, yb, fw * .55, 6, .4);
        C4.flask2({ctx:ctx}, cx, fTop, nwF, fw, fh, .18 + .1 * Math.min(1, pt / 2.2), "#f2ead2", {ticks:3, shine:false});
        /* reflet le long de la paroi gauche, dans le verre */
        var wx0 = cx - nwF / 2, wy0 = fTop + fh * .38, wx1 = cx - fw / 2 + 6, wy1 = fTop + fh - 8;
        ctx.save(); ctx.strokeStyle = "rgba(255,255,255,.85)"; ctx.lineWidth = 3; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(C4.lerp(wx0, wx1, .25) + 9, C4.lerp(wy0, wy1, .25)); ctx.lineTo(C4.lerp(wx0, wx1, .65) + 9, C4.lerp(wy0, wy1, .65)); ctx.stroke(); ctx.restore();
        /* tubulure latérale et tuyau vers la trompe */
        var ga = ctx.createLinearGradient(0, armY - 4, 0, armY + 4); ga.addColorStop(0, "rgba(235,243,250,.9)"); ga.addColorStop(1, "rgba(150,170,190,.9)"); ctx.fillStyle = ga; ctx.fillRect(armX0, armY - 4, armX1 - armX0, 8); ctx.strokeStyle = "rgba(70,86,108,.8)"; ctx.lineWidth = 1.2; ctx.strokeRect(armX0, armY - 4, armX1 - armX0, 8);
        hose(ctx, [armX1 - 2, armY, hoseX, armY, hoseX, armY + 20, hoseX, yb - 2], "#3b4656");
        /* cône de caoutchouc */
        ctx.fillStyle = "#5d4a3a"; ctx.beginPath(); ctx.moveTo(cx - nwF * .62, fTop - 2); ctx.lineTo(cx + nwF * .62, fTop - 2); ctx.lineTo(cx + nwF * .44, fTop + 16); ctx.lineTo(cx - nwF * .44, fTop + 16); ctx.closePath(); ctx.fill();
        /* Büchner : cylindre de porcelaine à paroi fine, plaque perforée visible */
        var bw3 = Rb * 2.1, rimY = fTop - Rb * .95, bodyH = Rb * .45, ry = bw3 * .16, gp = ctx.createLinearGradient(cx - bw3 / 2, 0, cx + bw3 / 2, 0); gp.addColorStop(0, "#c9ced6"); gp.addColorStop(.35, "#ffffff"); gp.addColorStop(1, "#aeb6c1");
        ctx.fillStyle = gp; ctx.beginPath(); ctx.moveTo(cx - bw3 / 2, rimY); ctx.lineTo(cx - bw3 / 2, rimY + bodyH); ctx.quadraticCurveTo(cx - bw3 / 2, rimY + bodyH + Rb * .2, cx - Rb * .12, rimY + bodyH + Rb * .25); ctx.lineTo(cx - Rb * .08, fTop + 12); ctx.lineTo(cx + Rb * .08, fTop + 12); ctx.lineTo(cx + Rb * .12, rimY + bodyH + Rb * .25); ctx.quadraticCurveTo(cx + bw3 / 2, rimY + bodyH + Rb * .2, cx + bw3 / 2, rimY + bodyH); ctx.lineTo(cx + bw3 / 2, rimY); ctx.closePath(); ctx.fill(); ctx.strokeStyle = "rgba(90,105,125,.6)"; ctx.lineWidth = 1.2; ctx.stroke();
        ctx.fillStyle = "#f6f7f9"; ctx.beginPath(); ctx.ellipse(cx, rimY, bw3 / 2, ry, 0, 0, 6.2832); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#d9dee5"; ctx.beginPath(); ctx.ellipse(cx, rimY + 2, Math.max(0, bw3 / 2 - 4), Math.max(0, ry - 3), 0, 0, 6.2832); ctx.fill();
        ctx.fillStyle = "#7d8796"; for (var hx = -4; hx <= 4; hx++) for (var hy = -1; hy <= 1; hy++){ var px2 = cx + hx * bw3 * .095 + (hy % 2 ? bw3 * .047 : 0), py2 = rimY + 2 + hy * ry * .5; if (Math.pow((px2 - cx) / (bw3 / 2 - 8), 2) + Math.pow((py2 - rimY - 2) / (ry - 5), 2) < 1){ ctx.beginPath(); ctx.arc(px2, py2, 1.5, 0, 6.2832); ctx.fill(); } }
        ctx.fillStyle = "rgba(255,255,255,.95)"; ctx.beginPath(); ctx.ellipse(cx, rimY + 2, Math.max(0, (bw3 / 2 - 8) * .66), Math.max(0, (ry - 5) * .66), 0, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "rgba(140,150,165,.7)"; ctx.lineWidth = 1; ctx.stroke();
        var cake = Math.min(1, pt / 2.2); heap(ctx, cx, rimY + 4, bw3 * .5, Rb * .3 * (.3 + .7 * cake), false, false);
        var dp2 = (st.t * 2) % 1; ctx.fillStyle = "rgba(230,215,170,.9)"; ctx.beginPath(); ctx.arc(cx, fTop + 18 + dp2 * fh * .45, 2.4, 0, 6.2832); ctx.fill();
        var lx3 = Math.min(sx1 - 46, armX1 + 34), ly3 = armY - 40;
        S.draw.text(c, "vers la", lx3, ly3, {size:12, color:"#2c3a4e", bg:"rgba(255,255,255,.88)"}); S.draw.text(c, "trompe à eau", lx3, ly3 + 15, {size:12, color:"#2c3a4e", bg:"rgba(255,255,255,.88)"});
        S.draw.arrow(c, lx3 - 6, ly3 + 24, armX1 + 4, armY - 6, "#2c3a4e", 1.5);
        S.draw.text(c, "plaque perforée", cx - bw3 / 2 - 6, rimY - ry - 12, {size:12, color:"#2c3a4e", bg:"rgba(255,255,255,.88)", align:"left"});
        S.draw.text(c, "papier filtre", cx + bw3 / 2 + 6, rimY - ry - 12, {size:12, color:"#2c3a4e", bg:"rgba(255,255,255,.88)", align:"right"});
        S.draw.text(c, "filtrat", cx, yb - fh * .12, {size:12, color:"#5f4a1c", bg:"rgba(255,255,255,.8)"});
      } else {
        var bw4 = Math.min(sW * .94, 360), bx4 = cx - bw4 / 2, bh4 = Math.min(sceneH * .3, bw4 * .45), by4 = yb - bh4;
        V3.shadow(ctx, cx, yb, bw4 * .55, 8, .4);
        var g4 = ctx.createLinearGradient(0, by4, 0, yb); g4.addColorStop(0, "#f3f5f8"); g4.addColorStop(1, "#b9c2cd"); ctx.fillStyle = g4; C4.rr(ctx, bx4, by4, bw4, bh4, 10); ctx.fill(); ctx.strokeStyle = "rgba(70,86,108,.5)"; ctx.lineWidth = 1; ctx.stroke();
        ctx.fillStyle = "#0b1f17"; C4.rr(ctx, cx - bw4 * .32, by4 + bh4 * .28, bw4 * .64, bh4 * .46, 5); ctx.fill();
        S.draw.text(c, S.fmt(shownM, 2) + " g", cx, by4 + bh4 * .52, {size:Math.min(26, bh4 * .34), color:"#7cf0a5", mono:true, weight:600});
        var pw2 = bw4 * .86, pY = by4 - 10; ctx.fillStyle = "#9aa5b4"; ctx.fillRect(cx - 4, pY, 8, 10); var gpl = ctx.createLinearGradient(0, pY - 6, 0, pY); gpl.addColorStop(0, "#eef2f6"); gpl.addColorStop(1, "#8b97a7"); ctx.fillStyle = gpl; ctx.beginPath(); ctx.ellipse(cx, pY - 2, pw2 / 2, 6, 0, 0, 6.2832); ctx.fill();
        watchGlass(ctx, cx, pY - 10, pw2 * .8);
        var hw = Math.sqrt(shownM / Math.max(th, mob2, .01)) * pw2 * .7;
        if (shownM > 0) heap(ctx, cx, pY - 10, hw, hw * .42, false, wet);
        S.draw.text(c, wet ? "produit encore humide !" : "cristaux d'aspirine séchés", cx, pY - 10 - Math.max(hw, pw2 * .5) * .42 - 22, {size:12.5, color:wet ? "#c0321d" : "#2c3a4e", bg:"rgba(255,255,255,.85)"});
      }
      ro.set(0, li); ro.set(1, S.fmt(th, 2) + " g"); ro.set(2, S.fmt(rd, 1) + " %");
      var msg = "n(acide salicylique) = " + ms.value.toFixed(1).replace(".", ",") + " g / 138 g/mol = " + S.fmt(ns * 1000, 1) + " mmol ; n(anhydride) = " + va.value.toFixed(1).replace(".", ",") + " mL × 1,08 g/mL / 102 g/mol = " + S.fmt(na * 1000, 1) + " mmol. Limitant : <b>" + li + "</b>. m(théorique) = " + S.fmt(xm * 1000, 1) + " mmol × 180 g/mol = <b>" + S.fmt(th, 2) + " g</b>. Rendement = " + S.fmt(mob2, 2) + " / " + S.fmt(th, 2) + " = <b>" + S.fmt(rd, 1) + " %</b>. ";
      nt.set(msg + (wet ? "Rendement > 100 % : impossible. Le produit pesé est encore humide ou impur : il faut le sécher." : rd > 85 ? "Très bon rendement pour une synthèse au laboratoire." : "Les pertes viennent des transferts, des cristaux restés dans le filtrat, d'une réaction incomplète."), wet ? "warn" : "");
    });
    lp.play();
  }
});

/* <v8 c4-c07-cloche> */
(function(){
var D = SFA.LX8;
/* refonte vague 8 (31/12/2026) : une cloche de verre, un brûleur alimenté par une seringue de méthane ; quand la flamme s'éteint, on voit ce qui reste. 1 molécule dessinée = 15 mL de gaz */
var AIR = 210, VM = 24, DOT = 15, VMAX = 2, FMAX = 300;   /* mL d'O2 par litre d'air ; volume molaire en mL/mmol à 20 °C */
var RED = D.RED, CH = "#33435a", f2 = function(v){ return D.fx(v, 2); }, z1 = function(v){ return D.nz(v, 1); }, apx = function(v){ return (Math.abs(v * 100 - Math.round(v * 100)) < 1e-6 ? "" : "≈ ") + f2(v); };
function calc(V, F){ var o = AIR * V, q = o / 2, x = Math.min(q, F), e = Math.abs(q - F) < 1e-6; return {o: o, no: o / VM, nc: F / VM, qo: q / VM, xm: x / VM, vx: x, lim: e ? "=" : q < F ? "O" : "C", ro: o - 2 * x, rc: F - x}; }
/* molécules : [élément, x, y] en rayons d'oxygène */
var EL = {O: ["#d2453a", 1], C: ["#39424f", 0.98], H: ["#eef2f7", 0.62], N: ["#7f9fd0", 0.96]};
var MOL = {O2: [["O", -0.72, 0], ["O", 0.72, 0]], N2: [["N", -0.66, 0], ["N", 0.66, 0]], CO2: [["O", -1.45, 0], ["O", 1.45, 0], ["C", 0, 0]], H2O: [["H", -0.86, 0.66], ["H", 0.86, 0.66], ["O", 0, 0]], CH4: [["H", -0.95, -0.72], ["H", 0.95, -0.72], ["C", 0, 0], ["H", -0.72, 0.95], ["H", 0.78, 0.9]]};
function mol(ctx, f, x, y, r, a, al){ if (al <= 0.01) return; var dk = D.dk(ctx); D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha *= al == null ? 1 : al; ctx.translate(x, y); ctx.rotate(a || 0); MOL[f].forEach(function(p){ var e = EL[p[0]], q = r * e[1], px = p[1] * r, py = p[2] * r, col = dk && p[0] === "C" ? "#5d6b80" : e[0];
      ctx.fillStyle = q < 3.4 ? col : D.rad(ctx, px - q * 0.35, py - q * 0.4, 0, q * 1.5, [[0, D.shade(col, 0.55)], [0.45, col], [1, D.shade(col, -0.35)]]); ctx.beginPath(); ctx.arc(px, py, q, 0, 6.2832); ctx.fill(); if (q >= 3 || p[0] === "H"){ ctx.strokeStyle = dk ? "rgba(8,14,26,.55)" : "rgba(19,35,58,.38)"; ctx.lineWidth = 0.8; ctx.stroke(); } }); ctx.restore(); }); }
/* tirages fixes, répartis : suite de Halton */
function hal(i, b){ var f = 1, r = 0; while (i > 0){ f /= b; r += f * (i % b); i = Math.floor(i / b); } return r; }
SFA.sim({
  id: "c4-c07-cloche", ch: "c07", tag: "Animation",
  titre: "La flamme sous la cloche",
  resume: "Une flamme de méthane brûle sous une cloche fermée, puis s'éteint : dioxygène épuisé, ou méthane épuisé ? La seringue et la cloche montrent ce qui reste.",
  but: "Le brûleur est alimenté par une seringue de méthane ; la cloche enferme un volume d'air. Glisse la poignée de la seringue ou celle de la cloche, puis regarde la flamme : elle s'éteint dès qu'un réactif est épuisé. Lequel, et que reste-t-il de l'autre ? Cherche le réglage où il ne reste rien.",
  aRetenir: "La réaction s'arrête quand un réactif est épuisé : c'est le réactif limitant. Pour le trouver, on compare n ÷ coefficient : ici n(O₂) ÷ 2 et n(CH₄) ÷ 1, car CH₄ + 2 O₂ → CO₂ + 2 H₂O. Le plus petit quotient désigne le limitant ; il reste de l'autre, qui est en excès.",
  piege: "8,75 mmol de O₂, c'est plus que 6,25 mmol de CH₄, et pourtant c'est O₂ qui manque : il en faut 2 pour 1 CH₄. Modèle idéalisé : une vraie flamme s'éteint déjà quand l'air ne contient plus que 15 % de O₂ environ, bien avant l'épuisement total. Ne fais pas cette expérience chez toi : un mélange d'air et de méthane peut exploser.",
  build: function(k, S){
    var H = 620, c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), G = {}, TF = 28, RATE = 0.95;
    var st = {V: 1, F: 150, x: 0, fl: 0, ext: 9, al: 1, T: 0, att: 0, drag: "", wake: 8};
    var sV = k.slider("Volume d'air sous la cloche", 0.5, VMAX, 0.1, 1, "L", function(v){ stop(); pose(v, st.F); });
    var sF = k.slider("Méthane dans la seringue (à 20 °C)", 20, FMAX, 5, 150, "mL", function(v){ stop(); pose(st.V, v); });
    k.button("Rallumer la flamme", function(){ stop(); pose(st.V, st.F); st.att = 0.1; }, true);
    var demo = D.demo(k, function(){ drive(0); }), ro = k.readouts(["n(O₂) au départ", "n(CH₄) au départ", "Réactif limitant", "CO₂ formé"]), nt = D.note(k);
    function stop(){ if (demo.on){ demo.stop(); st.V = Math.round(st.V * 10) / 10; st.al = 1; sV.set(st.V); sF.set(st.F); if (!fini() && st.x > 0) st.fl = 1; } st.wake = 8; }
    function pose(v, f){ st.V = v; st.F = f; st.x = 0; st.fl = 0; st.ext = 9; st.att = 0.9; }
    function fini(){ return st.x >= calc(st.V, st.F).xm - 1e-9; }
    /* ---- démo : tout se déduit de t ; même débit de méthane dans les deux essais ---- */
    var A1 = 1.9, B1 = A1 + calc(1, 150).xm / RATE, A2 = 16.1, B2 = A2 + calc(2, 150).xm / RATE;
    function drive(t){ var deux = t >= 14.4, a = deux ? A2 : A1, b = deux ? B2 : B1; st.F = 150; st.V = deux ? 1 + D.ease(D.u(t, 14.5, 15.5)) : 1; st.x = calc(st.V, 150).xm * D.u(t, a, b); if (t < a) st.x = 0;
      st.fl = D.ease(D.u(t, a - 0.4, a)) * (1 - D.u(t, b - 0.12, b + 0.12)); st.ext = t > b ? t - b : 9; st.al = deux ? D.u(t, 14.4, 14.8) : 1; sV.set(Math.round(st.V * 10) / 10); sF.set(150); }
    function titre(t){ return D.titre(t, [[0, "Qui éteint la flamme ?", ["1 L d'air sous la cloche, 150 mL de méthane", "1 L d'air, 150 mL de méthane"]],
        [1.6, "Le méthane brûle", ["il faut 2 O₂ pour chaque CH₄", "il faut 2 O₂ pour chaque CH₄"]],
        [B1, [["Flamme éteinte : O₂ épuisé", RED]], ["la seringue contient encore 45 mL de méthane, en excès", "il reste 45 mL de méthane, en excès"]],
        [B1 + 3.8, [["O₂ est le réactif limitant", RED]], ["n ÷ coefficient : 8,75 ÷ 2 ≈ 4,38 < 6,25 ÷ 1", "8,75 ÷ 2 ≈ 4,38 < 6,25 ÷ 1 = 6,25", "8,75 ÷ 2 ≈ 4,38 < 6,25"]],
        [14.4, "Et avec 2 L d'air ?", ["deux fois plus de O₂, toujours 150 mL de méthane", "2 fois plus de O₂, même seringue"]],
        [16.1, "Qui manque, cette fois ?", ["la seringue se vide, il y a encore du dioxygène", "la seringue se vide peu à peu"]],
        [B2, [["Flamme éteinte : CH₄ épuisé", RED]], ["il reste 120 mL de O₂ : cette fois, c'est lui qui est en excès", "il reste 120 mL de O₂, en excès"]],
        [B2 + 2.7, "Le réactif limitant a changé", ["avec 1 L d'air : O₂ ; avec 2 L d'air : CH₄", "1 L d'air : O₂ ; 2 L : CH₄"]]]); }
    /* ---- gestes ---- */
    c.pointer(function(type, q){ var p = V.pt(q), hs = G.ser && Math.hypot(p.x - G.ser[0], p.y - G.ser[1]) < 30, hc = G.clo && Math.hypot(p.x - G.clo[0], p.y - G.clo[1]) < 26, hb = G.bru && D.inBox(G.bru, p); if (type !== "move") st.wake = 8;
      if (type === "move"){ c.cv.style.cursor = hs || hc ? "ns-resize" : hb ? "pointer" : "default"; return; }
      if (type === "down"){ if (hs){ stop(); st.drag = "s"; st.off = G.ser[1] - p.y; } else if (hc){ stop(); st.drag = "c"; st.off = G.clo[1] - p.y; } else if (hb){ stop(); pose(st.V, st.F); st.att = 0.1; } }
      if (type === "drag" && st.drag){ var y = p.y + st.off; if (st.drag === "s"){ var f = D.clamp(Math.round((G.fy0 - y) / G.fk / 5) * 5, 20, FMAX); if (f !== st.F || st.x > 0){ pose(st.V, f); sF.set(f); } } else { var v = D.clamp(Math.round(Math.pow(Math.max(0, G.cy0 - y) / G.ch, 3) * VMAX * 10) / 10, 0.5, VMAX); if (v !== st.V || st.x > 0){ pose(v, st.F); sV.set(v); } } st.att = 9; }
      if (type === "up" && st.drag){ st.drag = ""; st.att = 0.6; } k.redraw(); });
    /* ---- dessin ---- */
    function clochePath(ctx, x, yb, w, h){ var r = w / 2, d = Math.min(h * 0.46, r * 0.98); ctx.beginPath(); ctx.moveTo(x - r, yb); ctx.lineTo(x - r, yb - h + d); ctx.bezierCurveTo(x - r, yb - h + d * 0.36, x - r * 0.6, yb - h, x, yb - h); ctx.bezierCurveTo(x + r * 0.6, yb - h, x + r, yb - h + d * 0.36, x + r, yb - h + d); ctx.lineTo(x + r, yb); ctx.closePath(); }
    /* demi-largeur intérieure à la hauteur v (0 en bas, 1 en haut) */
    function demi(v, w, h){ var r = w / 2, d = Math.min(h * 0.46, r * 0.98) / h; return v < 1 - d ? r : r * Math.sqrt(Math.max(0, 1 - Math.pow((v - 1 + d) / d, 2.3))); }
    function metal(ctx, x, y, w, h, r){ var dk = D.dk(ctx); D.rr(ctx, x, y, w, h, r); ctx.fillStyle = D.lin(ctx, 0, y, 0, y + h, dk ? [[0, "#6d7f9c"], [0.4, "#4b5c79"], [1, "#31405a"]] : [[0, "#dfe5ec"], [0.35, "#b7c1cd"], [1, "#8895a6"]]); ctx.fill(); }
    function flamme(ctx, x, y, h, lack){ if (h < 1) return; var T = st.T, w = h * 0.3, s = Math.sin(T * 13) * 1.4 + Math.sin(T * 21) * 0.9, hh = h * (1 + 0.05 * Math.sin(T * 17));
      function goutte(kx, ky, dx){ ctx.beginPath(); ctx.moveTo(x - w * kx, y - hh * 0.06); ctx.bezierCurveTo(x - w * kx * 1.7, y - hh * ky * 0.42, x - w * 0.1 * kx + dx, y - hh * ky * 0.75, x + dx, y - hh * ky); ctx.bezierCurveTo(x + w * 0.1 * kx + dx, y - hh * ky * 0.75, x + w * kx * 1.7, y - hh * ky * 0.42, x + w * kx, y - hh * 0.06); ctx.closePath(); }
      D.raw(ctx, function(){ var o = D.clamp(lack, 0, 1); ctx.save(); ctx.fillStyle = D.rad(ctx, x, y - hh * 0.45, 0, hh * 1.25, [[0, "rgba(255,190,90," + (0.28 + 0.12 * o) + ")"], [1, "rgba(255,190,90,0)"]]); ctx.beginPath(); ctx.arc(x, y - hh * 0.45, hh * 1.25, 0, 6.2832); ctx.fill();
        goutte(1, 1, s); ctx.fillStyle = D.lin(ctx, 0, y, 0, y - hh, [[0, "rgba(58,120,230,.95)"], [0.3 - 0.18 * o, "rgba(92,150,245,.85)"], [0.62 - 0.25 * o, D.mix("#8fb4f6", "#ffb23e", 0.35 + 0.65 * o)], [1, "rgba(255,160,50,.55)"]]); ctx.fill();
        goutte(0.55, 0.52, s * 0.5); ctx.fillStyle = D.lin(ctx, 0, y, 0, y - hh * 0.52, [[0, "rgba(220,238,255,.95)"], [1, o > 0.5 ? "rgba(255,226,140,.9)" : "rgba(150,200,255,.75)"]]); ctx.fill(); ctx.restore(); }); }
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 440, dk = D.dk(ctx), q = calc(st.V, st.F), on = demo.on, t = demo.t, i, xm = q.xm, x = Math.min(st.x, xm), fin = x >= xm - 1e-9, vO = q.o - 2 * x * VM, vC = st.F - x * VM, lim = q.lim === "O" ? "O₂" : q.lim === "C" ? "CH₄" : "aucun", T = st.T, su = fin ? 1 : 0;
      var rst = q.lim === "O" ? z1(q.rc) + " mL de CH₄" : z1(q.ro) + " mL de O₂";
      if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2]); }
      else if (fin) D.head(ctx, W, q.lim === "=" ? [["Il ne reste ni O₂ ni CH₄", D.GREEN]] : [["Limitant : " + lim, RED], [", épuisé", D.INK]], q.lim === "=" ? ["quotients égaux : " + f2(q.no) + " ÷ 2 et " + f2(q.nc) + " ÷ 1", "les deux quotients sont égaux"] : ["la flamme s'éteint ; il reste " + rst + ", en excès", "il reste " + rst + ", en excès"]);
      else D.head(ctx, W, st.x > 0 ? "Le méthane brûle" : "Qui sera épuisé le premier ?", st.x > 0 ? ["il faut 2 O₂ pour chaque CH₄"] : ["O₂ : " + z1(q.o) + " mL ; CH₄ : " + z1(st.F) + " mL"]);
      /* ---- montage ---- */
      var y0 = 92, hS = 356, yT = 384; D.card(ctx, 10, y0, W - 20, hS);
      D.T(ctx, "CH₄ + 2 O₂ → CO₂ + 2 H₂O", 22, y0 + 19, {s: mob ? 14 : 16, w: 800, a: "left"});
      var Hm = 232, lg0 = W >= 540, Wm = lg0 ? 214 : 196, e = Math.pow(st.V / VMAX, 1 / 3), bw = Wm * e, bh = Hm * e, bx = (lg0 ? 34 : 24) + Wm / 2, sx = W - (lg0 ? 84 : 63), yB = 364, bl = 126, fk = bl / FMAX, sw = mob ? 17 : 20;
      G.cy0 = yT - 15; G.ch = Hm; G.clo = [bx, yT - bh - 15]; G.fk = fk;
      /* socle, tuyau */
      D.raw(ctx, function(){ ctx.fillStyle = D.rad(ctx, 0, 0, 0, 1, [[0, dk ? "rgba(0,0,0,.5)" : "rgba(15,27,45,.20)"], [1, "rgba(15,27,45,0)"]]); ctx.save(); ctx.translate(bx, yT + 16); ctx.scale(Wm / 2 + 18, 6); ctx.beginPath(); ctx.arc(0, 0, 1, 0, 6.2832); ctx.fill(); ctx.restore(); metal(ctx, bx - Wm / 2 - 10, yT, Wm + 20, 14, 4);
        ctx.lineJoin = "round"; ctx.lineCap = "round"; [[7, dk ? "#7e93b5" : "#6f7f93"], [4.4, dk ? "#24344f" : "#eef3f8"]].forEach(function(z){ ctx.strokeStyle = z[1]; ctx.lineWidth = z[0]; ctx.beginPath(); ctx.moveTo(sx, yB + 6); ctx.lineTo(sx, yT + 1); ctx.quadraticCurveTo(sx, yT + 7, sx - 6, yT + 7); ctx.lineTo(bx + 6, yT + 7); ctx.quadraticCurveTo(bx, yT + 7, bx, yT + 1); ctx.stroke(); });
        if (st.fl > 0.2 && vC > 0.5){ var L = sx - bx; for (i = 0; i < Math.floor(L / 26); i++){ var u = (i * 26 + T * 42) % L; D.disc(ctx, sx - u, yT + 7, 1.7, dk ? "#c7d3e6" : "#39424f"); } } });
      /* intérieur de la cloche */
      D.raw(ctx, function(){ clochePath(ctx, bx, yT, bw, bh); ctx.fillStyle = dk ? D.lin(ctx, bx - bw / 2, 0, bx + bw / 2, 0, [[0, "rgba(120,160,220,.20)"], [0.5, "rgba(120,160,220,.07)"], [1, "rgba(120,160,220,.18)"]]) : D.lin(ctx, bx - bw / 2, 0, bx + bw / 2, 0, [[0, "rgba(190,212,235,.62)"], [0.3, "rgba(232,241,250,.55)"], [0.7, "rgba(232,241,250,.55)"], [1, "rgba(180,204,230,.62)"]]); ctx.fill(); });
      /* brûleur */
      var yF = yT - 46; G.bru = [bx - 26, yF - 60, bx + 26, yT]; D.raw(ctx, function(){ metal(ctx, bx - 17, yT - 8, 34, 9, 3); ctx.fillStyle = D.lin(ctx, bx - 6, 0, bx + 6, 0, dk ? [[0, "#4b5c79"], [0.4, "#93a5c2"], [1, "#3a4a66"]] : [[0, "#8592a3"], [0.38, "#e8edf3"], [1, "#76849a"]]); ctx.fillRect(bx - 5.5, yF + 3, 11, yT - 10 - yF); D.rr(ctx, bx - 8, yF - 2, 16, 7, 2); ctx.fill(); });
      /* gaz : N2, O2, CO2 ; chaque O2 consommé va dans la flamme */
      var nO0 = q.o / DOT, used = 2 * x * VM / DOT, nCO = x * VM / DOT, nN = 790 * st.V / DOT, r = mob ? 3.3 : 3.7;
      function place(j, b){ var v = 0.06 + 0.88 * hal(j * 1 + 7, 2), uu = 2 * hal(j + 7, b) - 1, s0 = j * 2.4, vv = v + 0.028 * Math.sin(T * (0.8 + (j % 5) * 0.13) + s0), w = Math.max(6, demi(vv, bw, bh) - 11), xx = uu * w + 7 * Math.sin(T * (0.9 + (j % 7) * 0.1) + s0 * 1.7); xx = D.clamp(xx, -w, w); var Y = yT - vv * bh; if (Y > yF - 62 && Math.abs(xx) < 24) xx = (xx < 0 ? -1 : 1) * (24 + Math.abs(xx) * 0.35); return [bx + xx, Y, T * (0.4 + (j % 4) * 0.2) * (j % 2 ? 1 : -1) + j]; }
      ctx.save(); ctx.globalAlpha = st.al;
      for (i = 0; i < nN; i++){ var P = place(i, 3); mol(ctx, "N2", P[0], P[1], r * 0.86, P[2], (dk ? 0.42 : 0.4) * Math.min(1, nN - i)); }
      for (i = 0; i < nO0; i++){ var z = used - (i + Math.min(1, nO0 - i) - 1), P2 = place(i * 3 + 131, 5), a = Math.min(1, nO0 - i); if (z >= 1) continue; if (z > 0 && !fin){ var g = D.ease(z); P2[0] = D.lerp(P2[0], bx, g); P2[1] = D.lerp(P2[1], yF - 16, g); a *= 1 - D.u(z, 0.85, 1); } else if (z > 0) a *= 1 - z; mol(ctx, "O2", P2[0], P2[1], r, P2[2], a); }
      for (i = 0; i < nCO; i++){ var P3 = place(i * 5 + 402, 7), z3 = D.clamp(nCO - i, 0, 1), g3 = fin ? 1 : D.ease(z3); mol(ctx, "CO2", D.lerp(bx, P3[0], g3), D.lerp(yF - 34, P3[1], g3), r, P3[2], fin ? z3 : Math.min(1, z3 * 2.5)); }
      ctx.restore();
      var lack = q.lim === "O" ? D.u(x / xm, 0.55, 1) : 0; flamme(ctx, bx, yF, 54 * st.fl * (1 - 0.42 * lack), lack);
      if (st.ext < 2.2) D.raw(ctx, function(){ for (i = 0; i < 5; i++){ var a = st.ext - i * 0.16; if (a <= 0 || a > 1.6) continue; ctx.fillStyle = "rgba(" + (dk ? "190,200,215," : "95,107,122,") + 0.28 * (1 - a / 1.6) + ")"; ctx.beginPath(); ctx.arc(bx + Math.sin(a * 5 + i) * 5, yF - 6 - a * 44, 3 + a * 6, 0, 6.2832); ctx.fill(); } });
      /* buée : eau formée, sur la paroi */
      D.raw(ctx, function(){ var nb = Math.min(46, x * 5.5); for (i = 0; i < nb; i++){ var v = 0.1 + 0.72 * hal(i + 3, 2), sd = i % 2 ? 1 : -1, w = demi(v, bw, bh) - 3 - 6 * hal(i + 5, 3), rr = (1.1 + 1.5 * hal(i + 2, 5)) * Math.min(1, nb - i); D.disc(ctx, bx + sd * w, yT - v * bh, rr, dk ? "rgba(150,195,245,.75)" : "rgba(70,130,200,.55)"); D.disc(ctx, bx + sd * w - rr * 0.3, yT - v * bh - rr * 0.3, rr * 0.35, "rgba(255,255,255,.9)"); } });
      /* verre : contour, reflets, bouton */
      D.raw(ctx, function(){ clochePath(ctx, bx, yT, bw, bh); ctx.strokeStyle = dk ? "#8fa9d2" : "#7f97b5"; ctx.lineWidth = 2.6; ctx.stroke(); ctx.save(); clochePath(ctx, bx, yT, bw, bh); ctx.clip(); ctx.strokeStyle = "rgba(255,255,255," + (dk ? 0.16 : 0.75) + ")"; ctx.lineWidth = 5; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(bx - bw / 2 + 11, yT - bh * 0.14); ctx.lineTo(bx - bw / 2 + 11, yT - bh * 0.56); ctx.stroke(); ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(bx + bw / 2 - 9, yT - bh * 0.3); ctx.lineTo(bx + bw / 2 - 9, yT - bh * 0.54); ctx.stroke(); ctx.restore();
        D.rr(ctx, bx - bw / 2 - 5, yT - 5, bw + 10, 6, 3); ctx.fillStyle = dk ? "rgba(143,169,210,.75)" : "rgba(127,151,181,.8)"; ctx.fill();
        ctx.fillStyle = dk ? "#8fa9d2" : "#9db1ca"; ctx.fillRect(bx - 3.5, yT - bh - 8, 7, 8); ctx.fillStyle = D.rad(ctx, bx - 3, yT - bh - 18, 0, 13, [[0, "#ffffff"], [0.5, dk ? "#a9c0e4" : "#c3d3e6"], [1, dk ? "#6c86b0" : "#7f97b5"]]); ctx.beginPath(); ctx.arc(bx, yT - bh - 15, 9.5, 0, 6.2832); ctx.fill(); ctx.strokeStyle = dk ? "#dbe6f7" : "#5d7694"; ctx.lineWidth = 1.2; ctx.stroke(); });
      /* seringue de méthane */
      var yP = yB - vC * fk, yH = yP - bl - 8; G.ser = [sx, yH]; G.fy0 = yB - bl - 8;
      D.raw(ctx, function(){ ctx.fillStyle = dk ? "rgba(143,169,210,.12)" : "rgba(214,228,243,.6)"; ctx.fillRect(sx - sw, yB - bl - 6, sw * 2, bl + 6); ctx.fillStyle = dk ? "rgba(159,178,205,.30)" : "rgba(57,66,79,.13)"; ctx.fillRect(sx - sw, yP, sw * 2, yB - yP); });
      ctx.save(); D.raw(ctx, function(){ ctx.beginPath(); ctx.rect(sx - sw, yP, sw * 2, Math.max(0, yB - yP)); ctx.clip(); }); var nM = Math.ceil(FMAX / DOT); for (i = 0; i < st.F / DOT; i++){ var dep = (i + 0.5) * DOT * fk, ym = yB - st.F * fk + x * VM * fk + dep; if (ym < yB + 5) mol(ctx, "CH4", sx + (hal(i + 1, 3) * 2 - 1) * (sw - 7) + Math.sin(T * 1.2 + i * 2) * 1.6, ym + Math.sin(T * 1.5 + i) * 1.2, mob ? 3 : 3.3, T * 0.5 + i, Math.min(1, st.F / DOT - i)); } ctx.restore();
      D.raw(ctx, function(){ var gl = dk ? "#8fa9d2" : "#7f97b5"; ctx.strokeStyle = gl; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(sx - sw, yB - bl - 8); ctx.lineTo(sx - sw, yB); ctx.lineTo(sx - 4, yB + 5); ctx.lineTo(sx - 4, yB + 11); ctx.moveTo(sx + 4, yB + 11); ctx.lineTo(sx + 4, yB + 5); ctx.lineTo(sx + sw, yB); ctx.lineTo(sx + sw, yB - bl - 8); ctx.stroke(); D.rr(ctx, sx - sw - 8, yB - bl - 11, sw * 2 + 16, 5, 2.5); ctx.fillStyle = gl; ctx.fill();
        ctx.fillStyle = D.lin(ctx, sx - 5, 0, sx + 5, 0, dk ? [[0, "#5a6c8b"], [0.4, "#a9bad6"], [1, "#475876"]] : [[0, "#a3b0c0"], [0.4, "#f3f6f9"], [1, "#94a2b4"]]); ctx.fillRect(sx - 5, yH + 5, 10, yP - 9 - yH - 5); D.rr(ctx, sx - sw + 1.5, yP - 10, sw * 2 - 3, 10, 2); ctx.fillStyle = D.lin(ctx, 0, yP - 10, 0, yP, [[0, dk ? "#8a99b2" : "#56647a"], [1, dk ? "#57657e" : "#2b384b"]]); ctx.fill(); metal(ctx, sx - sw - 3, yH - 5, sw * 2 + 6, 11, 5); ctx.strokeStyle = dk ? "#dbe6f7" : "#5d7694"; ctx.lineWidth = 1.2; D.rr(ctx, sx - sw - 3, yH - 5, sw * 2 + 6, 11, 5); ctx.stroke(); });
      for (i = 0; i <= FMAX; i += 50) D.line(ctx, [[sx + sw, yB - i * fk], [sx + sw - (i % 100 ? 5 : 9), yB - i * fk]], D.MUT, 1.2); for (i = 0; i <= FMAX; i += 100) D.T(ctx, i, sx + sw + 6, yB - i * fk, {s: 12.4, w: 700, c: D.MUT, a: "left"});
      if (!on && !st.drag && st.wake > 0){ D.appel(ctx, sx, yH, sw + 3, D.BLUE, T); D.appel(ctx, bx, yT - bh - 15, 13, D.BLUE, T); }
      /* loupe : la flamme à l'échelle des molécules (écran large) */
      if (W >= 450){ var lx = (bx + Wm / 2 + sx - sw - 8) / 2 + 2, ly = 236, R = Math.min(70, (sx - sw - bx - Wm / 2) / 2 - 12), rm = R * 0.115, u = (x / 0.62) % 1, ac = !fin && x > 0;
        D.raw(ctx, function(){ ctx.strokeStyle = dk ? "rgba(143,169,210,.5)" : "rgba(93,118,148,.45)"; ctx.lineWidth = 1.2; ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.moveTo(bx + 14, yF - 34); ctx.lineTo(lx - R * 0.62, ly - R * 0.78); ctx.moveTo(bx + 14, yF - 8); ctx.lineTo(lx - R * 0.5, ly + R * 0.86); ctx.stroke(); ctx.setLineDash([]); ctx.save(); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.18)"; ctx.shadowBlur = 10; ctx.shadowOffsetY = 3; } D.disc(ctx, lx, ly, R, dk ? "#1b2b45" : "#ffffff"); ctx.restore(); if (ac) D.disc(ctx, lx, ly, R, D.rad(ctx, lx, ly, 0, R, [[0, "rgba(255,190,90," + (0.18 + 0.3 * Math.max(0, 1 - Math.abs(u - 0.5) * 5)) + ")"], [1, "rgba(255,190,90,.04)"]])); ctx.strokeStyle = dk ? "#8fa9d2" : "#7f97b5"; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(lx, ly, R, 0, 6.2832); ctx.stroke(); });
        var avant = 1 - D.u(u, 0.44, 0.52), apres = D.u(u, 0.46, 0.54), ap = D.ease(D.u(u, 0, 0.46)), sr = D.ease(D.u(u, 0.5, 0.86)), out = 1 - D.u(u, 0.9, 1), ent = ac ? D.u(u, 0, 0.1) : 1;
        if (!fin){ mol(ctx, "CH4", lx - R * 0.52 * (1 - ap * 0.75), ly, rm * 1.25, 0.2 + ap, avant * ent); mol(ctx, "O2", lx + R * 0.5 * (1 - ap * 0.7), ly - R * 0.42 * (1 - ap * 0.4), rm * 1.25, 0.5 - ap, avant * ent); mol(ctx, "O2", lx + R * 0.5 * (1 - ap * 0.7), ly + R * 0.42 * (1 - ap * 0.4), rm * 1.25, -0.4 + ap, avant * ent); if (ac){ mol(ctx, "CO2", lx - R * 0.44 * sr, ly, rm * 1.2, 0.3 * sr, apres * out); mol(ctx, "H2O", lx + R * 0.46 * sr, ly - R * 0.42 * sr - 3, rm * 1.25, 0.4, apres * out); mol(ctx, "H2O", lx + R * 0.46 * sr, ly + R * 0.42 * sr + 3, rm * 1.25, -0.3, apres * out); } }
        else { var ff = q.lim === "O" ? ["CH4", "CH4", "CO2"] : q.lim === "C" ? ["O2", "O2", "CO2"] : ["CO2", "H2O", "H2O"]; ff.forEach(function(f, j){ var an = j * 2.1 + T * 0.25; mol(ctx, f, lx + Math.cos(an) * R * 0.48, ly + Math.sin(an) * R * 0.48, rm * 1.25, T * 0.5 + j, 1); }); }
        D.T(ctx, fin ? (q.lim === "=" ? "plus aucun réactif" : lim + " épuisé") : ac ? "1 CH₄ + 2 O₂" : "avant la flamme", lx, ly + R + 17, {s: 14, w: 800, c: fin && q.lim !== "=" ? RED : D.INK}); D.T(ctx, fin ? "rien ne brûle plus" : ac ? "→ 1 CO₂ + 2 H₂O" : "1 CH₄, 2 O₂", lx, ly + R + 36, {s: 14, w: 800, c: fin ? D.MUT : D.INK}); }
      /* lectures sous le montage */
      var yL = yT + 31, hl = function(o){ return fin && q.lim === o ? RED : fin && q.lim !== "=" ? D.GREEN : D.INK; };
      D.fit(ctx, [(mob ? "" : "cloche : ") + D.fx(st.V, 1) + " L d'air · O₂ : " + (fin ? z1(vO) : Math.round(vO)) + " mL"], 22, yL, W - 150, {s: 14, w: 800, c: hl("O"), a: "left"});
      D.T(ctx, "CH₄ : " + (fin ? z1(vC) : Math.round(vC)) + " mL", W - 22, yL, {s: 14, w: 800, c: hl("C"), a: "right"});
      var lg = [["N2", "N₂"], ["O2", "O₂"], ["CO2", "CO₂"]], xl = 24; lg.forEach(function(z){ mol(ctx, z[0], xl + (z[0] === "CO2" ? 9 : 6), yL + 21, 3.6, 0, z[0] === "N2" ? 0.6 : 1); xl += z[0] === "CO2" ? 20 : 16; xl += D.T(ctx, z[1], xl, yL + 21, {s: 12.6, w: 700, c: D.MUT, a: "left"}) + 10; }); D.fit(ctx, ["une molécule dessinée = " + DOT + " mL de gaz", "1 dessin = " + DOT + " mL de gaz", "1 dessin = " + DOT + " mL"], W - 22, yL + 21, W - 40 - xl, {s: 13.2, w: 700, c: D.MUT, a: "right"});
      /* ---- graphe : ce qui reste, en fonction de l'avancement ---- */
      var yG = y0 + hS + 8; D.card(ctx, 10, yG, W - 20, 610 - yG); var ym2 = Math.max(q.no, q.nc) * 1.14, xm2 = Math.max(q.qo, q.nc) * 1.1, py = D.nice(ym2 / 5.5), px = D.nice(xm2 / (mob ? 5 : 8)), xt = [], yt = [], L0 = 52, R0 = W - 24; for (i = 0; i * px <= xm2; i++) xt.push([i * px, L0 + i * px / xm2 * (R0 - L0) < R0 - 128 ? D.nz(i * px, 1) : null]); for (i = 0; i * py <= ym2; i++) yt.push([i * py, D.nz(i * py, 1)]);
      var pl = D.plot(ctx, {L: L0, R: R0, T: yG + 30, B: 610 - 26, x0: 0, x1: xm2, y0: 0, y1: ym2, xt: xt, yt: yt}); D.T(ctx, "reste (mmol)", 22, yG + 14, {s: 12.8, w: 800, c: D.MUT, a: "left"}); D.T(ctx, "avancement (mmol)", R0, pl.B + 11, {s: 12.4, w: 800, c: D.MUT, a: "right"});
      var rO = q.no - 2 * x, rC = q.nc - x; if (fin){ if (q.lim === "O") D.line(ctx, [[pl.X(x), pl.Y(rC)], [pl.X(q.nc), pl.B]], D.rgba(D.nt(ctx, CH), 0.55), 2, [5, 4]); if (q.lim === "C") D.line(ctx, [[pl.X(x), pl.Y(rO)], [pl.X(q.qo), pl.B]], D.rgba(D.nt(ctx, RED), 0.55), 2, [5, 4]); D.line(ctx, [[pl.X(xm), pl.T + 34], [pl.X(xm), pl.B]], D.MUT, 1.3, [3, 3]); }
      D.line(ctx, [[pl.X(0), pl.Y(q.nc)], [pl.X(x), pl.Y(rC)]], CH, 3.4); D.line(ctx, [[pl.X(0), pl.Y(q.no)], [pl.X(x), pl.Y(rO)]], RED, 3.4); D.dot(ctx, pl.X(x), pl.Y(rC), CH, 4.6); D.dot(ctx, pl.X(x), pl.Y(rO), RED, 4.6);
      var tO = fin ? "O₂ : " + f2(q.no) + " ÷ 2" + D.sg(q.qo, 2) + f2(q.qo) : "O₂ : " + f2(rO) + " mmol", tC = fin ? "CH₄ : " + f2(q.nc) + " ÷ 1" + D.sg(q.nc, 2) + f2(q.nc) : "CH₄ : " + f2(rC) + " mmol";
      D.T(ctx, tO, R0, yG + 15, {s: 14, w: 800, c: RED, a: "right", halo: true}); D.T(ctx, tC, R0, yG + 34, {s: 14, w: 800, c: CH, a: "right", halo: true}); if (fin && q.lim !== "=") D.T(ctx, "le plus petit : " + lim + ", limitant", R0, yG + 53, {s: 13, w: 800, c: D.INK, a: "right", halo: true});
      V.end();
      ro.set(0, apx(q.no) + " mmol"); ro.set(1, apx(q.nc) + " mmol"); ro.set(2, fin ? (q.lim === "=" ? "aucun, il ne reste rien" : lim) : "?"); ro.set(3, fin ? apx(xm) + " mmol (" + z1(q.vx) + " mL)" : "?");
      var mod = " Modèle : la flamme brûle jusqu'au bout ; en vrai, elle s'éteint vers 15 % de O₂.";
      if (!fin) nt("À 20 °C, 24 mL de gaz contiennent 1 mmol : " + z1(q.o) + " mL de O₂ (21 % de l'air) et " + z1(st.F) + " mL de CH₄. Pendant la combustion, le dioxygène baisse deux fois plus vite que le méthane." + mod);
      else if (q.lim === "=") nt("Les quotients sont égaux : " + f2(q.no) + " ÷ 2 et " + f2(q.nc) + " ÷ 1. Les deux réactifs sont épuisés ensemble : proportions stœchiométriques." + mod, "ok");
      else nt((q.lim === "O" ? "O₂ est limitant : " : "CH₄ est limitant : ") + "son quotient n ÷ coefficient est le plus petit (" + apx(xm) + " mmol). Il reste " + (q.lim === "O" ? z1(q.rc) + " mL de CH₄, soit " + apx(q.rc / VM) : z1(q.ro) + " mL de O₂, soit " + apx(q.ro / VM)) + " mmol en excès. L'eau formée se dépose en buée sur le verre." + mod);
    }
    drive(0); k.draw(function(){ render(); });
    k.loop(function(){ var dt = tick(); st.T += dt; st.wake = Math.max(st.wake, 0.5);
      if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); }
      else if (!st.drag){ var xm = calc(st.V, st.F).xm; if (st.att > 0) st.att -= dt; else if (st.x < xm){ st.fl = Math.min(1, st.fl + dt * 3); if (st.fl >= 1) st.x = Math.min(xm, st.x + dt * 1.35); st.ext = 0; } else { st.fl = Math.max(0, st.fl - dt * 5); st.ext = Math.min(9, st.ext + dt); } }
      render(); }).play();
  }
});
})();
/* </v8 c4-c07-cloche> */
