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
/* Chimie 4e · chapitre 9 · pH, acides et bases */
SFA.sim({
  id:"c4-c09-titrage", ch:"c09", tag:"Classique",
  titre:"Titrer un acide fort par la soude",
  resume:"Une vraie paillasse : burette de soude à 0,100 mol/L, bécher d'acide sur agitateur, pH-mètre et indicateur. Verse goutte à goutte, trace la courbe point par point, repère le saut de pH.",
  but:"Ouvre le robinet de la burette (maintiens le doigt dessus) ou utilise les boutons pour verser la soude. Chaque mesure du pH-mètre s'ajoute au graphe. Note V_eq au virage et calcule c_a. Défi « Acide inconnu » : détermine une concentration cachée à 2 % près.",
  aRetenir:"À l'équivalence, n(OH⁻ versés) = n(H₃O⁺ initiaux) : c_a · V_a = c_b · V_eq. Pour un acide fort et une base forte, pH = 7 à l'équivalence et le saut de pH est très raide ; l'indicateur doit virer dans ce saut. Près de l'équivalence, on verse goutte à goutte.",
  piege:"Le virage de l'indicateur n'est pas exactement le point d'équivalence, mais il doit tomber dans le saut de pH. Un indicateur qui vire loin de 7 (hélianthine, 3,1–4,4) se trouve encore dans la partie raide ici, mais pour un acide faible il donnerait un V_eq faux. Et verser trop vite fait dépasser l'équivalence.",
  build:function(k, S){
    var c = k.canvas(300), g = k.canvas(220), P = S.draw.palette, cb = 0.1, KW = 1e-14;
    var mode = k.seg("Mode", [["libre","Libre"],["inc","Défi : acide inconnu"]], "libre", function(v){ if (v === "inc"){ hid = 0.06 + 0.005 * Math.floor(Math.random() * 25); } reset(); ca.el.closest(".ctl").style.display = v === "inc" ? "none" : ""; });
    var ca = k.slider("c_a de l'acide (HCl)", 0.05, 0.20, 0.005, 0.1, "mol/L", function(){ reset(); });
    var va = k.slider("Volume d'acide V_a", 10, 20, 1, 20, "mL", function(){ reset(); });
    var IND = {bbt:["bleu de bromothymol", 6.0, 7.6, [235,200,40], [40,90,200]], php:["phénolphtaléine", 8.2, 10, [255,255,255], [225,40,140]], hel:["hélianthine", 3.1, 4.4, [225,50,50], [245,205,40]]};
    var ind = k.select("Indicateur", Object.keys(IND).map(function(x){ return [x, IND[x][0]]; }), "bbt");
    var vb = k.slider("Volume de soude versé V_b", 0, 50, 0.05, 0, "mL", function(){ rec(); });
    var th = k.toggle("Afficher la courbe théorique", false);
    var ro = k.readouts(["pH mesuré", "V_b versé", "V_eq noté", "c_a calculée"]);
    var nt = k.note("", "");
    var hid = 0.1, pts = [], veq = null, pour = 0, tt = 0, drops = [];
    function CA(){ return mode.value === "inc" ? hid : ca.value; }
    function pH(Vb){ var d = (CA() * va.value - cb * Vb) / (va.value + Vb); var h = (d + Math.sqrt(d * d + 4 * KW)) / 2; return -Math.log10(h); }
    function rec(){ var v = Math.round(vb.value * 100) / 100; if (!pts.some(function(p){ return Math.abs(p[0] - v) < 0.02; })) pts.push([v, pH(v)]); }
    function reset(){ pts = []; veq = null; vb.set(0); rec(); }
    function addV(dv){ var old = vb.value; vb.set(Math.min(50, Math.round((vb.value + dv) * 100) / 100)); if (vb.value > old){ drops.push({t:0}); } rec(); }
    k.button("Verser 1 mL", function(){ addV(1); }, true);
    k.button("Verser une goutte (0,05 mL)", function(){ addV(0.05); });
    k.button("Noter V_eq = V_b", function(){ veq = vb.value; });
    k.button("Recommencer (bécher neuf)", function(){ reset(); });
    var lp = k.loop(function(dt){ tt += dt; if (pour) { var acc = (pour.acc || 0) + dt * 1.2; var n = Math.floor(acc / 0.05); pour.acc = acc - n * 0.05; for (var i = 0; i < n; i++) addV(0.05); }
      drops.forEach(function(d){ d.t += dt; }); drops = drops.filter(function(d){ return d.t < 0.5; }); k.redraw(); });
    lp.play();
    var G = {};
    c.pointer(function(type, p){
      if (type === "down" && G.tap && Math.hypot(p.x - G.tap[0], p.y - G.tap[1]) < 30) pour = {acc:0};
      if (type === "up") pour = 0;
    });
    var gx = null;
    rec();
    k.draw(function(){
      var W = c.W, H = c.H, ctx = c.ctx, I = IND[ind.value], p = pH(vb.value), small = W < 420;
      C4.bg(c, H - 22);
      /* potence */
      var bx = small ? W * 0.36 : W * 0.32, top = 12, bh = H * 0.5, bwid = 16;
      ctx.fillStyle = "#8a95a3"; ctx.fillRect(bx - 70, H - 30, 20, 8); ctx.fillRect(bx - 63, top, 6, H - 34); ctx.fillRect(bx - 63, top + 30, 63 - bwid / 2, 5);
      /* burette (0 en haut, 50 mL en bas) */
      var fr = 1 - vb.value / 50;
      C4.vessel(c, function(cc){ cc.beginPath(); cc.rect(bx - bwid / 2, top, bwid, bh); }, {x:bx - bwid / 2, y:top + 6, w:bwid, h:bh - 6}, Math.max(0, fr), "#c7d8f0", {alpha:.8, shine:false});
      for (var t = 0; t <= 50; t += 5){ var yy = top + 6 + (bh - 6) * t / 50; S.draw.line(c, bx + bwid / 2 - (t % 10 ? 4 : 7), yy, bx + bwid / 2, yy, "#5f6b7a", 1); if (t % 10 === 0) S.draw.text(c, String(t), bx + bwid / 2 + 12, yy, {size:10.5, color:"#5f6b7a"}); }
      C4.tag(c, "burette : NaOH 0,100 mol/L", bx + 34, top + 12, "#2c3a4e", 11, "left");
      /* robinet */
      var tapY = top + bh + 10; G.tap = [bx, tapY];
      ctx.fillStyle = "#c7d8f0"; ctx.fillRect(bx - 3, top + bh, 6, 22);
      ctx.save(); ctx.translate(bx, tapY); ctx.rotate(pour ? 0 : Math.PI / 2); ctx.fillStyle = pour ? P.green : "#2c3a4e"; C4.rr(ctx, -13, -3.5, 26, 7, 3); ctx.fill(); ctx.restore();
      S.draw.glow(c, bx, tapY, 24, pour ? P.green : P.amber, 0.22);
      /* bécher sur agitateur magnétique */
      var bw = small ? 74 : 90, bht = small ? 58 : 70, bxx = bx - bw / 2, byy = H - 30 - 16 - bht;
      ctx.fillStyle = "#5f6b7a"; C4.rr(ctx, bx - bw / 2 - 14, H - 46, bw + 28, 18, 4); ctx.fill(); ctx.fillStyle = "#24775a"; ctx.beginPath(); ctx.arc(bx + bw / 2 + 2, H - 37, 3, 0, 7); ctx.fill();
      var tcol = Math.max(0, Math.min(1, (p - I[1]) / (I[2] - I[1]))), col = "#" + I[3].map(function(a, j){ var v = Math.round(a + (I[4][j] - a) * tcol); return ("0" + v.toString(16)).slice(-2); }).join("");
      var lvl = 0.45 + 0.4 * (va.value + vb.value) / 70;
      C4.beaker2(c, bxx, byy, bw, bht, lvl, col, {alpha:.75, ticks:3});
      var sa = tt * 9; ctx.save(); ctx.translate(bx, byy + bht - 6); ctx.scale(1, 0.35); ctx.rotate(sa); ctx.fillStyle = "#f4f4f4"; C4.rr(ctx, -12, -3, 24, 6, 3); ctx.fill(); ctx.restore();
      /* gouttes */
      drops.forEach(function(d){ var y = tapY + 14 + d.t / 0.5 * (byy + bht * (1 - lvl) - tapY - 14); ctx.fillStyle = "#9fbbe3"; ctx.beginPath(); ctx.ellipse(bx, y, 3, 4.5, 0, 0, 7); ctx.fill(); });
      if (pour){ ctx.fillStyle = "rgba(159,187,227,.8)"; ctx.fillRect(bx - 1.2, tapY + 12, 2.4, byy + bht * (1 - lvl) - tapY - 12); }
      /* pH-mètre */
      var mx = small ? W - 56 : W * 0.74, my = small ? H * 0.62 : H * 0.5;
      S.draw.display(c, p.toFixed(2).replace(".", ","), mx, my, {w:small ? 96 : 120, h:small ? 50 : 58, caption:"pH-MÈTRE"});
      ctx.strokeStyle = "#2c3a4e"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(mx - (small ? 48 : 60), my); ctx.bezierCurveTo(bx + bw * 0.3 + 40, my, bx + bw * 0.3, byy - 40, bx + bw * 0.3, byy + 6); ctx.stroke();
      ctx.fillStyle = "#e8ecf1"; ctx.strokeStyle = "#5f6b7a"; ctx.lineWidth = 1.2; C4.rr(ctx, bx + bw * 0.3 - 4, byy - 14, 8, bht * 0.75, 3); ctx.fill(); ctx.stroke();
      C4.tag(c, I[0], mx, my + (small ? 38 : 44), "#2c3a4e", 11, "center");
      C4.tag(c, small ? "← maintiens" : "← maintiens le robinet", bx + 20, top + bh + 12, "#5f6b7a", 11, "left");
      /* graphe pH(V_b) */
      g.clear();
      var Veq = CA() * va.value / cb;
      gx = S.draw.axes(g, {x0:0, x1:50, y0:0, y1:14, xl:"V_b (mL)", yl:"pH", stepX:10, stepY:2, l:36});
      g.ctx.fillStyle = "rgba(244,197,66,.25)"; g.ctx.fillRect(gx.X(0), gx.Y(I[2]), gx.X(50) - gx.X(0), gx.Y(I[1]) - gx.Y(I[2]));
      C4.tag(g, "virage de l'indicateur", gx.X(49), gx.Y((I[1] + I[2]) / 2), "#7a5d00", 11, "right");
      if (th.value) S.draw.fn(g, gx, pH, "#9bb0d8", 2, [5, 4]);
      pts.slice().sort(function(a, b){ return a[0] - b[0]; }).forEach(function(q){ S.draw.dot(g, gx.X(q[0]), gx.Y(q[1]), 3.2, P.acc); });
      S.draw.dot(g, gx.X(vb.value), gx.Y(p), 6.5, P.red);
      if (veq !== null){ S.draw.line(g, gx.X(veq), gx.Y(0), gx.X(veq), gx.Y(14), P.green, 2, [5, 4]); C4.tag(g, "V_eq = " + S.fmt(veq, 2) + " mL", gx.X(veq) + 4, 14, P.green, 11, "left"); }
      ro.set(0, S.fmt(p, 2)); ro.set(1, S.fmt(vb.value, 2) + " mL"); ro.set(2, veq === null ? "—" : S.fmt(veq, 2) + " mL"); ro.set(3, veq === null ? "—" : S.fmt(cb * veq / va.value, 4) + " mol/L");
      var found = veq === null ? null : cb * veq / va.value, okc = found !== null && Math.abs(found - CA()) / CA() <= 0.02;
      var state = vb.value < Veq - 0.05 ? "il reste de l'acide (pH < 7)" : vb.value > Veq + 0.05 ? "la soude est en excès (pH > 7)" : "on est à l'équivalence (pH ≈ 7)";
      if (mode.value === "inc") nt.set("<b>Défi : acide inconnu</b> (V_a = " + S.fmt(va.value, 0) + " mL). " + (veq === null ? "Verse jusqu'au virage, puis note V_eq. Ici, " + state + "." : "c_a = c_b · V_eq / V_a = " + S.fmt(cb, 3) + " × " + S.fmt(veq, 2) + " / " + S.fmt(va.value, 0) + " = " + S.fmt(found, 4) + " mol/L. " + (okc ? "✅ Bravo : valeur cachée " + S.fmt(CA(), 3) + " mol/L." : "❌ Trop loin de la valeur cachée (plus de 2 %) : recommence, plus doucement près du saut.")), okc ? "ok" : veq === null ? "" : "warn");
      else nt.set(veq === null ? "Verse la soude, de plus en plus doucement quand le pH commence à monter : " + state + ". Note V_eq au milieu du saut (V_eq théorique : " + S.fmt(Veq, 2) + " mL)." : "c_a = c_b · V_eq / V_a = " + S.fmt(cb, 3) + " × " + S.fmt(veq, 2) + " / " + S.fmt(va.value, 0) + " = " + S.fmt(found, 4) + " mol/L (réglée : " + S.fmt(CA(), 3) + ").", okc ? "ok" : "");
    });
  }
});

SFA.sim({
  id:"c4-c09-dilution-infinie", ch:"c09", tag:"Original",
  titre:"Diluer indéfiniment un acide : le pH ne dépasse jamais 7",
  resume:"Dilue un acide fort ×10, encore ×10… L'indicateur universel tend vers le vert sans jamais passer au bleu : à la loupe, les ions de l'eau finissent par dominer ceux de l'acide.",
  but:"Dilue la solution (bouton ×10, curseur, ou point du graphe). L'indicateur universel montre le pH réel ; la loupe compare les ions H₃O⁺ apportés par l'acide (rouges) à ceux que fournit l'eau elle-même (orange), avec les OH⁻ (bleus). Défis : atteins les pH demandés.",
  aRetenir:"pH = −log [H₃O⁺]. Pour un acide fort, pH ≈ −log c tant que c ≫ 10⁻⁷ mol/L. Mais l'eau fournit elle-même des ions H₃O⁺ et OH⁻ (10⁻⁷ mol/L chacun dans l'eau pure à 25 °C) : quand l'acide devient plus rare que ces ions-là, le pH tend vers 7 sans jamais le dépasser. Même chose pour une base, par le haut.",
  piege:"Dire qu'une solution de HCl à 10⁻⁸ mol/L a pH = 8 est impossible : un acide, même très dilué, ne rend jamais une solution basique. Le pH réel vaut environ 6,98.",
  build:function(k, S){
    var c = k.canvas(260), g = k.canvas(200), P = S.draw.palette, KW = 1e-14;
    var md = k.seg("Soluté", [["a","Acide fort (HCl)"],["b","Base forte (NaOH)"]], "a");
    var pc = k.slider("pc = −log c (chaque unité = dilution ×10)", 0, 9, 0.1, 1, "");
    var ro = k.readouts(["c", "pH naïf (−log c)", "pH réel", "Part des H₃O⁺ venant de l'acide"]);
    var nt = k.note("", "");
    var DEF = [["a", "obtiens un pH réel de 6,0 avec l'acide", function(r){ return Math.abs(r.pr - 6) <= 0.02; }], ["a", "trouve le premier pc (au dixième) où le pH naïf se trompe de plus de 0,1", function(r){ return r.err >= 0.1 && r.err <= 0.13; }], ["b", "obtiens un pH réel de 7,5 avec la base", function(r){ return Math.abs(r.pr - 7.5) <= 0.05; }]], di = -1, won = [0, 0, 0];
    k.button("Diluer ×10", function(){ if (pc.value <= 8){ an = {t:0, from:pc.value}; lp.play(); } }, true);
    k.button("Défi suivant", function(){ di = (di + 1) % 3; md.set(DEF[di][0]); pc.set(1); an = null; });
    var an = null, tt = 0;
    var lp = k.loop(function(dt){ tt += dt; if (an){ an.t += dt / 1.6; if (an.t >= 1){ pc.set(Math.min(9, Math.round((an.from + 1) * 10) / 10)); an = null; } } k.redraw(); });
    lp.play();
    var gx = null;
    g.pointer(function(type, p){ if (!gx || (type !== "down" && type !== "drag")) return; pc.set(Math.round(Math.max(0, Math.min(9, gx.ix(p.x))) * 10) / 10); an = null; k.redraw(); });
    function real(pcv, acid){ var cc = Math.pow(10, -pcv), h = acid ? (cc + Math.sqrt(cc * cc + 4 * KW)) / 2 : 2 * KW / (cc + Math.sqrt(cc * cc + 4 * KW)); return -Math.log10(h); }
    function uni(pH){ var st = [[0, "#d7263d"], [2, "#e8562a"], [4, "#f2a53a"], [5.5, "#e9d84a"], [7, "#4caf50"], [8.5, "#2a9d8f"], [10, "#2f6fcf"], [12, "#4a3fb5"], [14, "#5b2a86"]];
      for (var i = 0; i < st.length - 1; i++) if (pH <= st[i + 1][0]){ var f = (pH - st[i][0]) / (st[i + 1][0] - st[i][0]); return C4.mix(st[i][1], st[i + 1][1], Math.max(0, Math.min(1, f))); } return st[st.length - 1][1]; }
    function seed(i){ var x = Math.sin(i * 78.233) * 43758.5453; return x - Math.floor(x); }
    k.draw(function(){
      var W = c.W, H = c.H, ctx = c.ctx, ac = md.value === "a", small = W < 420;
      var pcv = pc.value, cc = Math.pow(10, -pcv), pr = real(pcv, ac), pn = ac ? pcv : 14 - pcv, h = Math.pow(10, -pr), oh = KW / h;
      C4.bg(c, H - 18);
      /* bécher avec indicateur universel */
      var bw = small ? 86 : 110, bh = small ? 96 : 130, bx = small ? 18 : 40, by = H - 18 - bh;
      C4.beaker2(c, bx, by, bw, bh, 0.72, uni(pr), {alpha:.8, ticks:4});
      S.draw.display(c, pr.toFixed(2).replace(".", ","), bx + bw / 2, small ? 26 : 30, {w:small ? 84 : 100, h:small ? 40 : 46, caption:"pH RÉEL"});
      C4.t(c, (ac ? "HCl" : "NaOH") + " " + C4.sciU(cc, 1) + " mol/L", bx + bw / 2, by - 12, {size:11.5, color:"#2c3a4e"});
      /* animation de dilution : pipette 10 mL → fiole complétée à 100 mL */
      if (an){ var p = an.t, px = C4.lerp(bx + bw / 2, bx + bw + (small ? 60 : 90), C4.ph(p, 0.15, 0.55)), py = by - 30 + 30 * Math.sin(Math.PI * C4.ph(p, 0.15, 0.55));
        ctx.fillStyle = "rgba(235,243,250,.9)"; ctx.strokeStyle = "#5f6b7a"; ctx.lineWidth = 1.5; ctx.fillRect(px - 3, py - 50, 6, 60); ctx.strokeRect(px - 3, py - 50, 6, 60);
        ctx.fillStyle = uni(real(an.from, ac)); ctx.fillRect(px - 2, py - 10, 4, 18 * (1 - C4.ph(p, 0.55, 0.75)));
        C4.label(c, "×10", px, py - 62, P.violet, 12); }
      /* loupe */
      var lr = small ? 62 : Math.min(98, H * 0.42), lx = small ? W - lr - 10 : bx + bw + 60 + lr, ly = small ? H / 2 + 6 : H / 2;
      S.draw.line(c, bx + bw * 0.7, by + bh * 0.6, lx - lr * 0.8, ly + lr * 0.4, "rgba(15,27,45,.3)", 1.4, [4, 4]);
      ctx.save(); ctx.beginPath(); ctx.arc(lx, ly, lr, 0, 7); ctx.fillStyle = "#f2f8fd"; ctx.fill(); ctx.clip();
      /* 14 H₃O⁺ dessinés (ou 14 OH⁻ pour la base) ; on répartit selon l'origine */
      var N = 14, nA, nW, nOH;
      if (ac){ nA = Math.round(N * cc / h); nW = N - nA; nOH = Math.round(N * oh / h); }
      else { nOH = N; nW = Math.round(N * h / oh); nA = 0; }
      var list = [], i;
      for (i = 0; i < nA; i++) list.push(["#c0321d", "H₃O⁺"]);
      for (i = 0; i < nW; i++) list.push(["#f08c2a", "H₃O⁺ (eau)"]);
      for (i = 0; i < nOH; i++) list.push([ac ? "#2f64c8" : (i < Math.round(N * cc / oh) ? "#1f3f8f" : "#6fa0e8"), "OH⁻"]);
      list.forEach(function(q, j){ var x = lx + (seed(j + 1) - .5) * lr * 1.5 + Math.sin(tt * 1.3 + j) * 4, y = ly + (seed(j + 50) - .5) * lr * 1.5 + Math.cos(tt * 1.1 + j) * 4; C4.ion(c, x, y, small ? 6 : 7.5, q[0], "", {}); });
      ctx.restore(); ctx.strokeStyle = "#5f6b7a"; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.arc(lx, ly, lr, 0, 7); ctx.stroke();
      var lgd = ac ? [["#c0321d", "H₃O⁺ de l'acide"], ["#f08c2a", "H₃O⁺ de l'eau"], ["#2f64c8", "OH⁻"]] : [["#1f3f8f", "OH⁻ de la base"], ["#6fa0e8", "OH⁻ de l'eau"], ["#f08c2a", "H₃O⁺"]];
      lgd.forEach(function(q, j){ var yy = small ? 14 + j * 16 : ly - lr + 6 + j * 18, xx = small ? W - 128 : lx + lr + 14; if (!small && xx + 110 > W) xx = W - 118; C4.ion(c, xx, yy, 5.5, q[0], "", {}); S.draw.text(c, q[1], xx + 10, yy, {size:11, align:"left", color:"#2c3a4e"}); });
      C4.t(c, "loupe (proportions)", lx, Math.min(H - 8, ly + lr + 12), {size:11, color:"#5f6b7a", weight:600});
      /* graphe */
      g.clear();
      gx = S.draw.axes(g, {x0:0, x1:9, y0:0, y1:14, xl:"pc = −log c", yl:"pH", stepX:1, stepY:2, l:36});
      S.draw.fn(g, gx, function(x){ return ac ? x : 14 - x; }, "#b8c0cc", 2, [6, 4]);
      S.draw.fn(g, gx, function(x){ return real(x, ac); }, P.acc, 3);
      S.draw.line(g, gx.X(0), gx.Y(7), gx.X(9), gx.Y(7), P.green, 1.4, [4, 4]); C4.tag(g, "pH 7 (eau pure)", gx.X(9) - 4, gx.Y(7) + (ac ? -11 : 12), P.green, 11, "right");
      C4.tag(g, "gris : pH naïf · bleu : pH réel", gx.X(0.7), ac ? 14 : g.H - 48, "#2c3a4e", 11, "left");
      if (di === 0) S.draw.line(g, gx.X(0), gx.Y(6), gx.X(9), gx.Y(6), P.amber, 1.4, [3, 3]);
      if (di === 2) S.draw.line(g, gx.X(0), gx.Y(7.5), gx.X(9), gx.Y(7.5), P.amber, 1.4, [3, 3]);
      S.draw.dot(g, gx.X(pcv), gx.Y(pn), 5, "#8a95a3"); C4.ion(g, gx.X(pcv), gx.Y(pr), 7.5, uni(pr), "", {ring:"#13233a"});
      var err = Math.abs(pr - pn);
      ro.set(0, C4.sciU(cc, 2) + " mol/L"); ro.set(1, S.fmt(pn, 2)); ro.set(2, S.fmt(pr, 2));
      ro.set(3, ac ? S.fmt(100 * cc / h, cc / h < 0.1 ? 1 : 0) + " %" : "—");
      if (di >= 0){ var D = DEF[di], okk = md.value === D[0] && D[2]({pr:pr, err:err}); if (okk) won[di] = 1;
        nt.set("<b>Défi " + (di + 1) + "/3</b> : " + D[1] + ". " + (md.value !== D[0] ? "Change de soluté." : okk ? "✅ Réussi à pc = " + S.fmt(pcv, 1) + " (c = " + C4.sciU(cc, 2) + " mol/L) : pH réel " + S.fmt(pr, 2) + ", pH naïf " + S.fmt(pn, 2) + "." : "Ici pH réel = " + S.fmt(pr, 2) + " (écart avec le pH naïf : " + S.fmt(err, 2) + ").") + " · " + (won[0] + won[1] + won[2]) + "/3 réussis.", okk ? "ok" : "");
      } else nt.set(err > 0.1 ? "Le pH naïf (" + S.fmt(pn, 1) + ") est faux" + ((ac ? pn > 7 : pn < 7) ? " : il passerait de l'autre côté de 7, ce qui est impossible." : " : il s'écarte du pH réel.") + " Les ions de l'eau ne sont plus négligeables : pH réel = " + S.fmt(pr, 2) + ". Hypothèses : 25 °C, K<sub>w</sub> = 10<sup>−14</sup>." : "À cette concentration, la formule simple est très bonne (écart < 0,1) : presque tous les H₃O⁺ viennent " + (ac ? "de l'acide." : "de l'eau, mais les OH⁻ viennent de la base."), "");
    });
  }
});

/* <v8 c4-c09-echelle> */
(function(){
var D = SFA.LX8;
/* verrerie et pH-mètre (dessins repris du labo épuré SFA, vagues 6 et 7) */
function ombre(ctx, x, y, rx, ry, a){ D.raw(ctx, function(){ a = D.dk(ctx) ? Math.min(0.6, a * 2.2) : a; ctx.save(); ctx.translate(x, y); ctx.scale(1, ry / rx); ctx.fillStyle = D.rad(ctx, 0, 0, 0, rx, [[0, "rgba(15,20,30," + a + ")"], [1, "rgba(15,20,30,0)"]]); ctx.beginPath(); ctx.arc(0, 0, rx, 0, 6.2832); ctx.fill(); ctx.restore(); }); }
function vInt(ctx, x, y, w, h){ ctx.beginPath(); ctx.moveTo(x + 2, y); ctx.lineTo(x + 2, y + h - 9); ctx.quadraticCurveTo(x + 2, y + h - 2, x + 9, y + h - 2); ctx.lineTo(x + w - 9, y + h - 2); ctx.quadraticCurveTo(x + w - 2, y + h - 2, x + w - 2, y + h - 9); ctx.lineTo(x + w - 2, y); ctx.closePath(); }
/* bécher en volume : (x, y) = coin haut gauche ; lvl = part remplie ; dedans(ly) se dessine dans le liquide, sous le verre */
function becher(ctx, x, y, w, h, lvl, fill, dedans, ticks){ var ly = y + h - (h - 4) * lvl, dk = D.dk(ctx); ombre(ctx, x + w / 2, y + h + 3, w * 0.6, 6, 0.24);
  D.raw(ctx, function(){ vInt(ctx, x, y, w, h); ctx.fillStyle = D.lin(ctx, x, 0, x + w, 0, dk ? [[0, "rgba(160,190,230,.12)"], [0.5, "rgba(160,190,230,.04)"], [1, "rgba(160,190,230,.12)"]] : [[0, "rgba(206,220,236,.55)"], [0.5, "rgba(250,252,255,.30)"], [1, "rgba(206,220,236,.55)"]]); ctx.fill();
    ctx.save(); vInt(ctx, x, y, w, h); ctx.clip(); ctx.fillStyle = fill; ctx.fillRect(x, ly, w, y + h - ly); ctx.fillStyle = D.lin(ctx, 0, ly, 0, y + h, dk ? [[0, "rgba(255,255,255,.10)"], [0.25, "rgba(255,255,255,0)"], [1, "rgba(0,0,0,.18)"]] : [[0, "rgba(255,255,255,.35)"], [0.25, "rgba(255,255,255,0)"], [1, "rgba(10,40,80,.12)"]]); ctx.fillRect(x, ly, w, y + h - ly); ctx.fillStyle = dk ? "rgba(230,240,255,.35)" : "rgba(255,255,255,.85)"; ctx.fillRect(x, ly - 0.5, w, 1.6); ctx.fillStyle = dk ? "rgba(0,0,0,.15)" : "rgba(10,40,80,.07)"; ctx.fillRect(x, ly + 1.1, w, 1.4); ctx.restore(); });
  if (dedans){ ctx.save(); vInt(ctx, x, y, w, h); ctx.clip(); dedans(ly); ctx.restore(); }
  D.raw(ctx, function(){ ctx.save(); vInt(ctx, x, y, w, h); ctx.clip(); ctx.fillStyle = dk ? "rgba(160,190,230,.14)" : "rgba(120,145,175,.16)"; ctx.fillRect(x, y + h - 6, w, 6); ctx.restore();
    ctx.strokeStyle = dk ? "rgba(220,235,255,.14)" : "rgba(255,255,255,.75)"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(x + 4, y + 9); ctx.lineTo(x + 4, y + h - 11); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x - 5, y - 3); ctx.quadraticCurveTo(x, y - 1, x, y + 6); ctx.lineTo(x, y + h - 9); ctx.quadraticCurveTo(x, y + h, x + 9, y + h); ctx.lineTo(x + w - 9, y + h); ctx.quadraticCurveTo(x + w, y + h, x + w, y + h - 9); ctx.lineTo(x + w, y - 1); ctx.strokeStyle = dk ? "#8a97aa" : "#5b6e86"; ctx.lineWidth = 2; ctx.lineJoin = "round"; ctx.stroke();
    if (ticks) for (var i = 1; i <= 4; i++){ var gy = y + h - i * (h - 8) / 5.2; ctx.strokeStyle = dk ? "rgba(200,215,235,.4)" : "rgba(19,35,58,.34)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x + w - 7, gy); ctx.lineTo(x + w - (i % 2 ? 13 : 18), gy); ctx.stroke(); } });
  return ly; }
/* sonde de pH-mètre : du capuchon y0 au bulbe y1 ; e = échelle de largeur */
function sonde(ctx, x, y0, y1, e){ var dk = D.dk(ctx); D.raw(ctx, function(){ ctx.save(); ctx.translate(x, 0); ctx.scale(e, 1); var yc = y0 + 15;
  ctx.fillStyle = D.lin(ctx, -9, 0, 9, 0, dk ? [[0, "rgba(190,215,245,.5)"], [0.4, "rgba(230,240,255,.25)"], [1, "rgba(190,215,245,.5)"]] : [[0, "rgba(176,200,226,.95)"], [0.4, "rgba(246,250,254,.95)"], [1, "rgba(176,200,226,.95)"]]); D.rr(ctx, -8.5, yc - 2, 17, y1 - yc - 8, 3); ctx.fill(); ctx.strokeStyle = dk ? "#9fb0c8" : "#5b6e86"; ctx.lineWidth = 1.4; ctx.stroke();
  ctx.fillStyle = "rgba(90,150,215,.42)"; ctx.fillRect(-7.2, yc + 10, 14.4, y1 - yc - 22); ctx.strokeStyle = "#7b8794"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, yc); ctx.lineTo(0, y1 - 10); ctx.stroke();
  ctx.fillStyle = D.rad(ctx, -4, y1 - 12, 1, 12, [[0, "#ffffff"], [0.5, "rgba(190,220,248,.97)"], [1, "rgba(120,165,212,.97)"]]); ctx.beginPath(); ctx.arc(0, y1 - 9, 9.5, 0, 6.2832); ctx.fill(); ctx.strokeStyle = dk ? "#c5d6ee" : "#44607f"; ctx.lineWidth = 1.4; ctx.stroke();
  ctx.fillStyle = D.lin(ctx, -11, 0, 11, 0, [[0, "#1f3f6d"], [0.45, "#5d8bc4"], [1, "#19335a"]]); D.rr(ctx, -11, y0, 22, 20, 5); ctx.fill(); ctx.fillStyle = "rgba(255,255,255,.35)"; ctx.fillRect(-11, y0 + 13, 22, 1.5); ctx.restore(); }); }
/* boîtier du pH-mètre, écran vert pâle ; v = texte affiché, vif = mesure stable */
function boitier(ctx, x, y, w, h, v, vif, s){ var dk = D.dk(ctx); D.raw(ctx, function(){ ctx.save(); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.28)"; ctx.shadowBlur = 8; ctx.shadowOffsetY = 3; } D.rr(ctx, x, y, w, h, 9); ctx.fillStyle = D.lin(ctx, 0, y, 0, y + h, dk ? [[0, "#4b5e7e"], [1, "#2c3b56"]] : [[0, "#f6f8fb"], [1, "#cdd6e1"]]); ctx.fill(); ctx.restore(); ctx.strokeStyle = dk ? "#6d80a0" : "#9aa8ba"; ctx.lineWidth = 1; D.rr(ctx, x + 0.5, y + 0.5, w - 1, h - 1, 9); ctx.stroke();
  D.rr(ctx, x + 6, y + 6, w - 12, h - 12, 5); ctx.fillStyle = D.lin(ctx, 0, y + 6, 0, y + h - 6, dk ? [[0, "#0d2a24"], [1, "#123a31"]] : [[0, "#c6dccb"], [1, "#dcecdc"]]); ctx.fill(); ctx.strokeStyle = dk ? "#0a1f1b" : "#7f9486"; ctx.stroke();
  var ink = dk ? "#8df0c4" : "#12352a"; D.T(ctx, "pH", x + 13, y + h / 2, {s:Math.max(12.2, s * 0.58), w:800, c:ink, a:"left"}); D.T(ctx, v, x + w - 13, y + h / 2, {s:s, w:800, c:ink, a:"right"}); }); }
function cable(ctx, x0, y0, x1, y1, m){ D.raw(ctx, function(){ ctx.strokeStyle = D.dk(ctx) ? "#8a97aa" : "#2b333d"; ctx.lineWidth = 2.6; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.bezierCurveTo(x0, y0 + m, x1, y1 - m, x1, y1); ctx.stroke(); }); }
/* dessins des produits (repris de l'échelle de pH SFA, vague 7) : base au milieu en (x, yb), hauteur ≈ 110·s */
function produit(ctx, p, x, yb, s, mini){ D.raw(ctx, function(){ ctx.save(); ctx.translate(x, yb); ctx.scale(s, s); ctx.lineJoin = "round"; ctx.lineCap = "round"; var L = function(x0, x1, a, b, c){ return D.lin(ctx, x0, 0, x1, 0, [[0, a], [0.45, b], [1, c]]); }, ol = "rgba(40,55,80,.55)", lw = mini ? 2.6 : 1.4, K = p.d; ctx.strokeStyle = ol; ctx.lineWidth = lw;
  if (!mini){ ctx.save(); ctx.scale(1, 0.16); ctx.fillStyle = D.rad(ctx, 0, 0, 0, 52, [[0, "rgba(15,20,30,.28)"], [1, "rgba(15,20,30,0)"]]); ctx.beginPath(); ctx.arc(0, 0, 52, 0, 6.2832); ctx.fill(); ctx.restore(); }
  function lab(t, y, w, h, bg, fg, sz){ D.rr(ctx, -w / 2, y - h / 2, w, h, 3); ctx.fillStyle = bg || "#ffffff"; ctx.fill(); ctx.strokeStyle = "rgba(40,55,80,.25)"; ctx.lineWidth = 1; ctx.stroke(); if (!mini) D.T(ctx, t, 0, y, {s:Math.max(sz || 12, 11.2 / s), w:800, c:fg || "#13233a"}); ctx.strokeStyle = ol; ctx.lineWidth = lw; }
  function FS(f){ ctx.fillStyle = f; ctx.fill(); ctx.stroke(); }
  if (K === "citron"){ ctx.beginPath(); ctx.moveTo(-50, -40); ctx.bezierCurveTo(-44, -46, -36, -78, 0, -78); ctx.bezierCurveTo(30, -78, 38, -58, 44, -48); ctx.bezierCurveTo(52, -44, 52, -32, 44, -30); ctx.bezierCurveTo(36, -14, 24, -2, 0, -2); ctx.bezierCurveTo(-34, -2, -44, -32, -50, -40); ctx.closePath(); FS(D.rad(ctx, -12, -54, 4, 62, [[0, "#fff3a0"], [0.5, "#f7d93c"], [1, "#d9a916"]])); ctx.beginPath(); ctx.arc(26, -20, 21, 0, 6.2832); FS("#f4d02f"); ctx.beginPath(); ctx.arc(26, -20, 17.5, 0, 6.2832); ctx.fillStyle = "#fffbe0"; ctx.fill(); for (var i = 0; i < 8; i++){ var a = i * 0.7854; ctx.beginPath(); ctx.moveTo(26 + Math.cos(a + 0.39) * 3, -20 + Math.sin(a + 0.39) * 3); ctx.arc(26, -20, 15.5, a + 0.08, a + 0.70); ctx.closePath(); ctx.fillStyle = "#f7e06a"; ctx.fill(); } }
  else if (K === "cafe"){ ctx.beginPath(); ctx.ellipse(0, -5, 50, 8, 0, 0, 6.2832); FS(D.lin(ctx, 0, -13, 0, 3, [[0, "#ffffff"], [1, "#cfd6df"]])); ctx.beginPath(); ctx.arc(33, -40, 13, 0, 6.2832); ctx.lineWidth = 7; ctx.strokeStyle = "#8d9aab"; ctx.stroke(); ctx.lineWidth = 4.6; ctx.strokeStyle = "#f2f5f8"; ctx.stroke(); ctx.strokeStyle = ol; ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(-34, -62); ctx.bezierCurveTo(-34, -28, -24, -10, 0, -10); ctx.bezierCurveTo(24, -10, 34, -28, 34, -62); ctx.closePath(); FS(L(-34, 34, "#dfe5ec", "#ffffff", "#bfc8d3")); ctx.beginPath(); ctx.ellipse(0, -62, 34, 8.5, 0, 0, 6.2832); FS("#f2f5f8"); ctx.beginPath(); ctx.ellipse(0, -61, 29, 6.2, 0, 0, 6.2832); ctx.fillStyle = "#4a2a18"; ctx.fill(); if (!mini){ ctx.strokeStyle = "rgba(140,155,175,.55)"; ctx.lineWidth = 2.4; [-10, 8].forEach(function(q){ ctx.beginPath(); ctx.moveTo(q, -76); ctx.bezierCurveTo(q - 7, -86, q + 7, -92, q, -104); ctx.stroke(); }); } }
  else if (K === "savon"){ D.rr(ctx, -46, -44, 92, 44, 15); FS(D.lin(ctx, 0, -44, 0, 0, [[0, "#f7c9d6"], [1, "#d98aa4"]])); D.rr(ctx, -34, -36, 68, 24, 9); ctx.strokeStyle = "rgba(160,70,100,.45)"; ctx.stroke(); if (!mini) D.T(ctx, "savon", 0, -24, {s:14, w:800, c:"#9a3f5f"}); [[-24, -60, 11], [4, -72, 15], [28, -58, 8]].forEach(function(q){ ctx.beginPath(); ctx.arc(q[0], q[1], q[2], 0, 6.2832); ctx.fillStyle = "rgba(205,228,247,.65)"; ctx.fill(); ctx.strokeStyle = "rgba(90,140,190,.7)"; ctx.stroke(); }); }
  else if (K === "javel"){ ctx.beginPath(); ctx.moveTo(-8, -98); ctx.lineTo(-8, -88); ctx.quadraticCurveTo(-34, -80, -34, -58); ctx.lineTo(-34, -6); ctx.quadraticCurveTo(-34, 0, -28, 0); ctx.lineTo(28, 0); ctx.quadraticCurveTo(34, 0, 34, -6); ctx.lineTo(34, -58); ctx.quadraticCurveTo(34, -84, 10, -88); ctx.lineTo(10, -98); ctx.closePath(); ctx.moveTo(14, -74); ctx.quadraticCurveTo(26, -72, 26, -58); ctx.lineTo(26, -52); ctx.lineTo(18, -52); ctx.lineTo(18, -60); ctx.quadraticCurveTo(18, -66, 12, -67); ctx.closePath(); ctx.fillStyle = L(-34, 34, "#d8d98a", "#f6f6c0", "#bfc06c"); ctx.fill("evenodd"); ctx.stroke(); D.rr(ctx, -12, -114, 26, 18, 4); FS("#1a5fa8"); lab("Javel", -28, 54, 30, "#1a5fa8", "#ffffff", 16); }
  else if (K === "verre"){ var dc = p.dc || p.c; ctx.beginPath(); ctx.moveTo(-28, -84); ctx.lineTo(-21, -4); ctx.quadraticCurveTo(-20, 0, -16, 0); ctx.lineTo(16, 0); ctx.quadraticCurveTo(20, 0, 21, -4); ctx.lineTo(28, -84); ctx.closePath(); ctx.fillStyle = "rgba(225,236,246,.7)"; ctx.fill(); ctx.save(); ctx.clip(); ctx.fillStyle = L(-28, 28, D.shade(dc, -0.1), D.shade(dc, 0.22), D.shade(dc, -0.16)); ctx.fillRect(-30, -68, 60, 64); ctx.fillStyle = "rgba(255,255,255,.6)"; ctx.fillRect(-30, -69, 60, 2); ctx.restore(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-19, -74); ctx.lineTo(-14, -12); ctx.strokeStyle = "rgba(255,255,255,.7)"; ctx.lineWidth = 3; ctx.stroke(); }
  ctx.restore(); }); }
/* pH des échantillons (exemples), H₃O⁺ comparés par puissances de dix */
var PR = [
  {n:"Jus de citron", s:"citron", l:"jus de citron", de:"le jus de citron", dc:"le citron", ph:2, c:"#f6ec9a", d:"citron"},
  {n:"Café", s:"café", de:"le café", dc:"le café", ph:5, c:"#5b3a26", d:"cafe"},
  {n:"Eau pure", s:"eau pure", de:"l'eau pure", dc:"l'eau", ph:7, c:"#cde3f5", d:"verre", dcl:"#bcdcf4"},
  {n:"Eau savonneuse", s:"savon", l:"eau + savon", de:"l'eau savonneuse", dc:"le savon", ph:10, c:"#dfe3ee", d:"savon"},
  {n:"Eau de Javel", s:"Javel", l:"eau de Javel", de:"l'eau de Javel", dc:"la Javel", ph:12.5, c:"#e8edb4", d:"javel"}
];
SFA.sim({
  id:"c4-c09-echelle", ch:"c09", tag:"Échelle",
  titre:"L'échelle logarithmique du pH",
  resume:"Le pH-mètre plonge dans du citron, du café, du savon : chaque produit se range sur l'échelle, et chaque unité de pH vaut un facteur 10 sur les ions H₃O⁺.",
  but:"Attrape la sonde et plonge-la dans un bécher : le produit se range sur l'échelle de pH. Glisse ensuite A et B sur l'échelle, et compare le nombre d'ions H₃O⁺ dans un même volume des deux solutions.",
  aRetenir:"[H₃O⁺] = 10<sup>−pH</sup> mol/L. Une unité de pH en moins : 10 fois plus d'ions H₃O⁺ ; deux unités : 100 fois ; trois unités : 1\u202f000 fois. À 25 °C : solution acide si pH < 7, neutre si pH = 7, basique si pH > 7, et [H₃O⁺] × [HO⁻] = 10<sup>−14</sup> (HO⁻ s'écrit aussi OH⁻).",
  piege:"pH 3 n'est pas « un peu plus acide » que pH 4 : c'est 10 fois plus de H₃O⁺. Et le pH n'est pas limité à 0–14 : un acide concentré peut avoir un pH négatif.",
  build:function(k, S){
    var c = k.canvas(620, {studio:true}), V = D.view(c, 620), tick = D.clock(), G = {}, TF = 25, N = PR.length, BL = "#2456a6", LO = -1, HI = 15;
    var st = {T:0, x:0, dep:0, lcd:null, fly:[0, 0, 0, 0, 0], pas:1, pts:1, drag:null, sx:0, et:0, wake:7};
    var pa = k.slider("pH de A (dans le bécher de la sonde)", LO, HI, 0.1, 5, "", function(){ stop(); }), pb = k.slider("pH de B (pour comparer)", LO, HI, 0.1, 2, "", function(){ stop(); });
    var demo = D.demo(k, function(){ drive(0); });
    var ro = k.readouts(["[H₃O⁺] de A", "[H₃O⁺] de B", "[HO⁻] de A", "Rapport des [H₃O⁺]"]), nt = D.note(k);
    function stop(){ if (demo.on){ var i = D.clamp(Math.round(st.x), 0, N - 1); if (demo.t < 1.7 || st.dep < 0.5) pa.set(PR[i].ph); } demo.stop(); st.wake = 7; for (var j = 0; j < N; j++) st.fly[j] = Math.max(st.fly[j], 0.001); st.pas = 1; st.pts = 1; }
    function idx(v){ for (var i = 0; i < N; i++) if (Math.abs(PR[i].ph - v) < 0.05) return i; return -1; }
    /* démo : visites [bécher, sonde posée, départ], tout l'état vient de t */
    var VI = [[0, 1.15, 3.2], [1, 4, 12.1], [2, 12.9, 15.1], [3, 15.9, 18], [4, 18.8, 99]], LU = [1.7, 4.3, 13.2, 16.2, 19.1];
    function drive(t){ var i = 0, v, w, u; while (i < VI.length - 1 && t >= VI[i][2]) i++; v = VI[i]; w = i ? VI[i - 1] : null;
      if (!w){ st.x = 0; st.dep = D.ease(D.u(t, 0.25, v[1])); } else { u = D.u(t, w[2], v[1]); st.x = D.lerp(w[0], v[0], D.ease((u - 0.26) / 0.48)); st.dep = u < 0.26 ? 1 - D.ease(u / 0.26) : D.ease((u - 0.74) / 0.26); }
      st.et = i; st.lcd = st.dep > 0.9 ? PR[i].ph + (i ? 1 : 1.6) * Math.exp(-Math.max(0, t - v[1]) / 0.11) : null; if (st.lcd != null && Math.abs(st.lcd - PR[i].ph) < 0.05) st.lcd = PR[i].ph;
      for (var j = 0; j < N; j++) st.fly[j] = D.u(t, LU[j] + 0.15, LU[j] + 0.95);
      var vu = -1; for (j = 0; j < N; j++) if (t >= LU[j]) vu = j; if (vu >= 0 && pa.value !== PR[vu].ph) pa.set(PR[vu].ph); if (vu < 0 && pa.value !== 7) pa.set(7); if (pb.value !== 2) pb.set(2);
      st.pas = t < 5.9 ? 0 : t < 12.1 ? D.u(t, 6, 7.5) : t < LU[2] + 1 ? 0 : t < 15.1 ? D.u(t, LU[2] + 1, LU[2] + 1.5) : t < LU[3] + 1 ? 0 : t < 18 ? D.u(t, LU[3] + 1, LU[3] + 1.5) : D.u(t, LU[4] + 1, LU[4] + 1.5);
      st.pts = t < 7.8 ? 0 : t < 12.1 ? D.u(t, 7.8, 8.7) : t < LU[2] ? 0 : t > 15.1 && t < LU[3] || t > 18 && t < LU[4] ? 0 : 1; }
    function titre(t){ return D.titre(t, [[0, [["Citron ou café : quel écart ?"]], ["combien de fois plus d'ions H₃O⁺ ?"]],
        [1.7, [["Jus de citron : ", D.INK], ["pH 2,0", D.RED]], ["acide : il se range à gauche de l'échelle", "acide : à gauche de l'échelle"]],
        [4.3, [["Café : ", D.INK], ["pH 5,0", D.RED]], ["acide lui aussi, plus près du milieu"]],
        [5.9, [["3 unités de pH d'écart"]], ["une unité de moins : 10 fois plus d'ions H₃O⁺", "une unité : 10 fois plus de H₃O⁺"]],
        [7.8, [["1\u202f000 fois plus de H₃O⁺", D.RED]], ["dans le citron que dans le café : 10 × 10 × 10"]],
        [12.1, [["Et les autres produits ?"]], ["la sonde continue, B reste le citron"]],
        [13.2, [["Eau pure : ", D.INK], ["pH 7,0, neutre", D.GREEN]], ["100\u202f000 fois moins de H₃O⁺ que le citron"]],
        [16.2, [["Eau savonneuse : ", D.INK], ["pH 10,0", BL]], ["basique : 10^{8} fois moins de H₃O⁺ que le citron"]],
        [19.1, [["Eau de Javel : ", D.INK], ["pH 12,5", BL]], ["basique : ≈ 3·10^{10} fois moins que le citron"]],
        [21.6, [["1 unité de pH = un facteur 10"]], ["l'échelle compte les puissances de dix"]]]); }
    /* ---- gestes : sonde, béchers, poignées A et B ---- */
    c.pointer(function(type, q){ st.wake = 7; var p = V.pt(q), h = null, i, v;
      if (G.b){ if (Math.abs(p.x - G.sx) < 20 && p.y > G.rail - 8 && p.y < G.by) h = "sonde"; else if (p.y > G.rail && p.y < G.by + 26){ for (i = 0; i < N; i++) if (Math.abs(p.x - G.b[i]) < G.pas / 2) h = i; }
        else if (p.y > G.bar - 46 && p.y < G.bar + 34) h = Math.abs(p.x - G.xa) <= Math.abs(p.x - G.xb) ? "A" : "B"; }
      if (type === "move"){ c.cv.style.cursor = h === "sonde" ? "grab" : h === "A" || h === "B" ? "ew-resize" : h != null ? "pointer" : "default"; return; }
      if (type === "down" && h != null){ stop(); if (typeof h === "number") pa.set(PR[h].ph); else { st.drag = h; if (h === "sonde") st.sx = p.x; } }
      if ((type === "drag" || type === "down") && (st.drag === "A" || st.drag === "B")){ v = D.clamp(Math.round(G.ix(p.x) * 10) / 10, LO, HI); for (i = 0; i < N; i++) if (Math.abs(PR[i].ph - v) < 0.26) v = PR[i].ph; (st.drag === "A" ? pa : pb).set(v); }
      if (type === "drag" && st.drag === "sonde") st.sx = p.x;
      if (type === "up"){ if (st.drag === "sonde"){ i = D.clamp(Math.round((st.sx - G.b[0]) / G.pas), 0, N - 1); pa.set(PR[i].ph); } st.drag = null; }
      k.redraw(); });
    /* ---- nombres ---- */
    function sci(v){ var e = Math.floor(Math.log10(v) + 1e-9), m = v / Math.pow(10, e); if (+m.toFixed(1) >= 10){ m /= 10; e++; } if (e === 0 || e === 1) return D.fx(v, 1); return D.fx(m, 1) + "·10<sup>" + String(e).replace("-", "−") + "</sup>"; }
    function fois(d){ var f = Math.pow(10, d), e = Math.floor(d + 1e-9), it = Math.abs(d - Math.round(d)) < 1e-6; if (it) return d <= 5.01 ? D.fx(f, 0) : "10^{" + Math.round(d) + "}"; if (d < 1) return "≈ " + D.fx(f, 1); if (d < 5){ var p = Math.pow(10, e - 1); return "≈ " + D.fx(Math.round(f / p) * p, 0); } return "≈ " + D.fx(f / Math.pow(10, e), 1) + "·10^{" + e + "}"; }
    function html(s){ return s.replace(/\^\{([^}]*)\}/g, "<sup>$1</sup>"); }
    function p1(v){ return D.fx(v, 1); }
    function coul(v){ return Math.abs(v - 7) < 0.05 ? D.GREEN : v < 7 ? D.RED : BL; }
    function nat(v){ return Math.abs(v - 7) < 0.05 ? "neutre" : v < 7 ? "acide" : "basique"; }
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, A = Math.round(pa.value * 10) / 10, B = Math.round(pb.value * 10) / 10, ia = idx(A), ib = idx(B), i, d = Math.abs(A - B), eg = d < 0.05;
      function nm(v, j, L, z){ return j >= 0 ? PR[j][z || "de"] : (L === "A" ? "A" : "B") + " (pH " + p1(v) + ")"; }
      var acA = A <= B, hi = {v:acA ? A : B, i:acA ? ia : ib, L:acA ? "A" : "B"}, lo = {v:acA ? B : A, i:acA ? ib : ia, L:acA ? "B" : "A"};
      /* ---- bandeau ---- */
      if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2]); }
      else if (eg) D.head(ctx, W, [["Même pH, autant de H₃O⁺"]], ["plonge la sonde dans un autre bécher"]);
      else { var un = D.nz(d, 1) + (d < 1.95 ? " unité" : " unités"); D.head(ctx, W, [[fois(d) + " fois plus de H₃O⁺", D.RED]], ["dans " + nm(hi.v, hi.i, hi.L) + " que dans " + nm(lo.v, lo.i, lo.L) + " : " + un + " d'écart", "dans " + nm(hi.v, hi.i, hi.L) + " que dans " + nm(lo.v, lo.i, lo.L), "dans " + nm(hi.v, hi.i, hi.L, "dc") + " que dans " + nm(lo.v, lo.i, lo.L, "dc")]); }
      /* ---- scène : pH-mètre, rail, cinq béchers ---- */
      var sy = 90, sh = 268, by = sy + 234, bh = 96, byt = by - bh, rail = sy + 64, pas = (W - 32) / N, bw = Math.min(82, pas - (mob ? 11 : 18)), xb = function(j){ return 16 + pas * (j + 0.5); }; D.card(ctx, 10, sy, W - 20, sh);
      G.b = []; for (i = 0; i < N; i++) G.b.push(xb(i)); G.pas = pas; G.rail = rail; G.by = by;
      var sx = st.drag === "sonde" ? D.clamp(st.sx, xb(0), xb(N - 1)) : 16 + pas * (st.x + 0.5), cap = D.lerp(rail + 6, byt + 12, st.dep), tip = cap + 70, ici = st.dep > 0.02 && st.drag !== "sonde" ? D.clamp(Math.round(st.x), 0, N - 1) : -1, se = mob ? 0.86 : 1.05; G.sx = sx;
      var bxw = mob ? 128 : 164, mes = st.lcd != null, stab = mes && ici >= 0 && Math.abs(st.lcd - PR[ici].ph) < 0.01, tx = 22 + bxw + 14;
      /* rail et paillasse */
      D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, 0, rail - 3, 0, rail + 3, dk ? [[0, "#7f8ca1"], [1, "#46536a"]] : [[0, "#e3e8ee"], [0.5, "#aab5c3"], [1, "#7d8a9b"]]); D.rr(ctx, 20, rail - 3, W - 40, 6, 3); ctx.fill(); D.line(ctx, [[20, by + 1.5], [W - 20, by + 1.5]], dk ? "#3a4c6b" : "#b9c6d6", 2.4); });
      if (sx > 0) cable(ctx, 22 + bxw * 0.72, sy + 8 + 44, sx, cap + 2, 34);
      boitier(ctx, 22, sy + 8, bxw, 46, mes ? p1(st.lcd) : "–,–", stab, mob ? 25 : 28);
      if (stab){ var q = PR[ici]; D.fit(ctx, [q.n, q.s], tx, sy + 22, W - 24 - tx, {s:mob ? 15 : 17, w:800, a:"left"}); D.T(ctx, nat(q.ph), tx, sy + 43, {s:mob ? 14 : 15.5, w:800, a:"left", c:coul(q.ph)}); }
      else { D.fit(ctx, on ? ["la sonde mesure…"] : ia >= 0 || st.drag === "sonde" ? ["la sonde se déplace"] : ["aucun bécher à pH " + p1(A), "pH " + p1(A) + " : pas de bécher"], tx, sy + 22, W - 24 - tx, {s:mob ? 13.5 : 15, w:700, a:"left", c:D.MUT}); if (!on && ia < 0) D.fit(ctx, ["choisis un produit, ou garde ce pH", "choisis un produit"], tx, sy + 42, W - 24 - tx, {s:13, w:600, a:"left", c:D.MUT}); }
      /* béchers */
      for (i = 0; i < N; i++) (function(j){ var p = PR[j], x = xb(j) - bw / 2, foc = ici === j, ly;
        if (p.d === "cafe") D.raw(ctx, function(){ ctx.strokeStyle = dk ? "rgba(200,212,230,.35)" : "rgba(130,145,165,.45)"; ctx.lineWidth = 2; ctx.lineCap = "round"; [-0.24, 0.26].forEach(function(z, q){ var xx = xb(j) + z * bw, s = Math.sin(st.T * 1.6 + q * 2) * 3; ctx.beginPath(); ctx.moveTo(xx, byt + 24); ctx.bezierCurveTo(xx - 5 + s, byt + 14, xx + 5 - s, byt + 8, xx + s, byt - 4); ctx.stroke(); }); });
        ly = becher(ctx, x, byt, bw, bh, 0.68, D.rgba(p.c, dk ? 0.86 : 0.93), function(yl){
          if (p.d === "citron") D.raw(ctx, function(){ ctx.fillStyle = "rgba(255,255,240,.75)"; for (var q = 0; q < 7; q++){ ctx.beginPath(); ctx.ellipse(x + 8 + (q * 0.618 % 1) * (bw - 16), yl + 10 + (q * 0.37 % 1) * 36 + Math.sin(st.T + q) * 1.5, 3.2, 1.3, q, 0, 6.2832); ctx.fill(); } });
          if (foc) sonde(ctx, sx, cap, tip, se);
          if (p.d === "savon") D.raw(ctx, function(){ for (var q = 0; q < 13; q++){ var r = 3 + (q * 0.71 % 1) * 3.6, xx = x + 5 + q * (bw - 10) / 12, yy = yl - 2 - (q % 3) * 3.4 + Math.sin(st.T * 0.9 + q * 1.7) * 0.7; if (foc && Math.abs(xx - sx) < 10 * se + r) continue; ctx.beginPath(); ctx.arc(xx, yy, r, 0, 6.2832); ctx.fillStyle = dk ? "rgba(214,230,247,.5)" : "rgba(255,255,255,.88)"; ctx.fill(); ctx.strokeStyle = "rgba(105,140,180,.6)"; ctx.lineWidth = 0.9; ctx.stroke(); } });
        }, true);
        if (foc){ ctx.save(); ctx.beginPath(); ctx.rect(0, rail, W, ly - rail); ctx.clip(); sonde(ctx, sx, cap, tip, se); ctx.restore(); }
        var act = stab && foc; D.fit(ctx, mob ? [p.s] : [p.l || p.s], xb(j), by + 18, pas - 4, {s:mob ? 13 : 14, w:800, c:act ? coul(p.ph) : D.INK}); })(i);
      if (ici < 0) sonde(ctx, sx, cap, tip, se);
      D.raw(ctx, function(){ ctx.strokeStyle = dk ? "#8a97aa" : "#8793a4"; ctx.lineWidth = 3.4; D.line(ctx, [[sx, rail], [sx, cap + 1]], dk ? "#8a97aa" : "#8793a4", 3.4); ctx.fillStyle = D.lin(ctx, 0, rail - 7, 0, rail + 7, [[0, "#5d8bc4"], [1, "#1f3f6d"]]); D.rr(ctx, sx - 12, rail - 7, 24, 14, 4); ctx.fill(); });
      if (!on && st.drag !== "sonde") D.appel(ctx, sx, cap + 10, 14, D.ORANGE, st.T);
      /* ---- échelle ---- */
      var ey = 364, eh = 126, L = mob ? 24 : 32, R = W - L, bar = ey + 93, X = function(v){ return L + (v - LO) / (HI - LO) * (R - L); }, u1 = X(1) - X(0); G.bar = bar; G.ix = function(x){ return LO + (x - L) / (R - L) * (HI - LO); }; D.card(ctx, 10, ey, W - 20, eh);
      D.raw(ctx, function(){ var g = [[0, "#b3261e"], [0.25, "#e07a55"], [0.42, "#f0d6ae"], [0.5, "#dcebdc"], [0.58, "#b5d8e0"], [0.75, "#5b97cf"], [1, "#2b3f8f"]]; ctx.save(); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.2)"; ctx.shadowBlur = 5; ctx.shadowOffsetY = 2; } D.rr(ctx, L, bar - 7, R - L, 14, 7); ctx.fillStyle = D.lin(ctx, X(0), 0, X(14), 0, g); ctx.fill(); ctx.restore(); for (i = 0; i <= 14; i++) D.line(ctx, [[X(i), bar + 8], [X(i), bar + (i === 7 ? 14 : 12)]], dk ? "#8a97aa" : "#5f6b7a", i === 7 ? 2 : 1); });
      for (i = 0; i <= 14; i++) D.T(ctx, i, X(i), bar + 23, {s:12.4, w:i === 7 ? 800 : 600, c:i === 7 ? D.GREEN : D.MUT});
      var np = Math.floor(d + 1e-6), rs = d - np, ps = st.pas, tot = np + (rs > 0.04 ? 1 : 0), leg = eg || ps <= 0 ? null : ps < 1 ? "une unité : × 10" : np && rs < 0.04 ? np + " fois × 10 = × " + fois(d) : "écart " + D.nz(d, 1) + " : × " + fois(d).replace("≈ ", "") ;
      if (!leg) D.fit(ctx, [on && t < 1.7 ? "échelle de pH, à 25 °C" : "échelle de pH, à 25 °C : chaque produit à sa place", "échelle de pH, à 25 °C"], L - 2, ey + 15, W - 60, {s:13.5, w:800, a:"left"});
      else { var wl = D.T(ctx, leg, W - L + 2, ey + 15, {s:mob ? 13.5 : 14.5, w:800, a:"right", c:D.OTX}); D.fit(ctx, ["échelle de pH, à 25 °C", "échelle de pH", "pH"], L - 2, ey + 15, W - 2 * L - wl - 14, {s:13.5, w:800, a:"left"}); }
      /* pas de × 10 : du moins acide vers le plus acide */
      if (!eg && ps > 0) for (i = 0; i < tot; i++){ var e = D.u(ps * tot, i, i + 1); if (e <= 0) continue; var x0 = X(lo.v - i), x1 = X(i < np ? lo.v - i - 1 : hi.v), ya = ey + 46, hh = 11, z, P = []; for (z = 0; z <= 12; z++){ var uu = e * z / 12; P.push([D.lerp(x0, x1, uu), ya - 4 * hh * uu * (1 - uu)]); } D.line(ctx, P, D.OTX, 2.2); if (e >= 1){ ctx.fillStyle = D.OTX; ctx.beginPath(); ctx.moveTo(x1, ya + 2); ctx.lineTo(x1 + 1.2, ya - 6.5); ctx.lineTo(x1 + 7.2, ya - 3); ctx.closePath(); ctx.fill(); if (!mob && i < np && u1 > 26) D.T(ctx, "×10", (x0 + x1) / 2, ya - hh - 8, {s:12.2, w:800, c:D.OTX}); } }
      /* produits sur l'échelle : chacun quitte son bécher et se pose à son pH */
      for (i = 0; i < N; i++){ var f = st.fly[i]; if (f <= 0) continue; var ee = D.ease(f), xx = D.lerp(xb(i), X(PR[i].ph), ee), yy = bar - 11 - 7 * Math.sin(Math.PI * ee), sc = 0.285 * (mob ? 0.92 : 1); ctx.save(); ctx.globalAlpha = Math.min(1, f * 5); produit(ctx, PR[i].d === "verre" ? {d:"verre", c:PR[i].c, dc:PR[i].dcl} : PR[i], xx, yy, sc, true); ctx.restore(); }
      /* poignées A et B */
      var xa = X(A), xbb = X(B), dx = 21 - Math.abs(xa - xbb); if (dx > 0){ var sg = acA ? -1 : 1; if (eg) sg = 1; xa += sg * dx / 2; xbb -= sg * dx / 2; } G.xa = xa; G.xb = xbb; var voirA = !on || t >= 5.9 && (t < 12.1 || t > LU[2] + 1), voirB = !on || t >= 5.9;
      function poignee(x, l, v){ D.raw(ctx, function(){ ctx.save(); ctx.shadowColor = "rgba(15,27,45,.35)"; ctx.shadowBlur = 5; ctx.shadowOffsetY = 1.5; D.disc(ctx, x, bar, 10, "#ffffff"); ctx.restore(); ctx.strokeStyle = D.nt(ctx, v); ctx.lineWidth = 2.8; ctx.beginPath(); ctx.arc(x, bar, 10, 0, 6.2832); ctx.stroke(); D.T(ctx, l, x, bar + 0.5, {s:13, w:800, c:"#13233a"}); }); }
      if (voirB) poignee(xbb, "B", coul(B)); if (voirA) poignee(xa, "A", coul(A)); if (!on && !st.drag) D.appel(ctx, xa, bar, 11, D.ORANGE, st.T + 0.5);
      /* ---- même volume, ions H₃O⁺ ---- */
      var cy = 496, ch = 114, fw = (W - 20 - 36) / 2, fy = cy + 27, fh = 56, xg = 22, xd = W - 22 - fw; D.card(ctx, 10, cy, W - 20, ch);
      D.fit(ctx, ["ions H₃O⁺ dans un même volume de chaque solution", "ions H₃O⁺ dans un même volume"], 22, cy + 14, W - 44, {s:13.5, w:800, a:"left"});
      var f10 = Math.pow(10, d), base = f10 < 9.99 ? 10 : 1, nh = Math.round(base * f10), nl = base, vis = on ? st.pts : 1, r = mob ? 1.25 : 1.6;
      [[xg, hi, nh, 0], [xd, lo, nl, 1]].forEach(function(q){ var x = q[0], n = q[2], o = q[1], m = Math.min(1000, n), a = q[3] ? (vis > 0 ? 1 : 0) : vis;
        D.raw(ctx, function(){ D.rr(ctx, x, fy, fw, fh, 9); ctx.fillStyle = D.lin(ctx, 0, fy, 0, fy + fh, dk ? [[0, "#22395a"], [1, "#1a2c48"]] : [[0, "#f0f6fc"], [1, "#dbe8f5"]]); ctx.fill(); ctx.strokeStyle = dk ? "#4b628a" : "#a9bed6"; ctx.lineWidth = 1.4; ctx.stroke(); });
        if (vis <= 0){ D.T(ctx, "?", x + fw / 2, fy + fh / 2 + 1, {s:24, w:800, c:D.MUT}); D.fit(ctx, on && t < 12.1 ? [q[3] ? "café" : "citron"] : [q[3] ? "…" : "citron"], x + fw / 2, fy + fh + 15, fw, {s:13.5, w:800, c:D.MUT}); return; }
        var col = D.nt(ctx, D.RED); D.raw(ctx, function(){ ctx.fillStyle = col; ctx.beginPath(); var mm = Math.round(m * a), z, rr = n <= 13 ? r * 1.9 : n <= 120 ? r * 1.5 : r;
          for (z = 0; z < mm; z++){ var px, py; if (m >= 1000){ px = x + 6 + ((z + 1) * 0.7548776662 % 1) * (fw - 12) + Math.sin(st.T * 1.3 + z * 1.7) * 0.6; py = fy + 6 + ((z + 1) * 0.5698402910 % 1) * (fh - 12) + Math.cos(st.T * 1.1 + z * 2.3) * 0.6; } else { px = x + 9 + ((z + 1) * 0.754878 % 1) * (fw - 18) + Math.sin(st.T * 1.3 + z * 1.7) * 1.6; py = fy + 9 + ((z + 1) * 0.569840 % 1) * (fh - 18) + Math.cos(st.T * 1.1 + z * 2.3) * 1.6; if (n === 1){ px = x + fw / 2 + Math.sin(st.T * 0.9) * 6; py = fy + fh / 2 + Math.cos(st.T * 0.7) * 4; } } ctx.moveTo(px + rr, py); ctx.arc(px, py, rr, 0, 6.2832); } ctx.fill(); });
        if (n === 1){ ctx.strokeStyle = D.rgba(D.RED, 0.45); ctx.lineWidth = 1.4; ctx.beginPath(); ctx.arc(x + fw / 2 + Math.sin(st.T * 0.9) * 6, fy + fh / 2 + Math.cos(st.T * 0.7) * 4, 9, 0, 6.2832); ctx.stroke(); }
        if (n > 1000){ var cd = d - 3, tc = Math.abs(cd - Math.round(cd)) < 1e-6 && cd <= 5.01 ? D.fx(Math.pow(10, cd), 0) : fois(cd); D.tag(ctx, D.pick(ctx, ["il faudrait " + tc + " cadres pleins", tc + " cadres pleins", tc + " cadres"], 13.8, 800, fw - 30), x + fw / 2, fy + fh / 2, {s:13.8, c:D.RED}); }
        var no = o.i >= 0 ? PR[o.i].s : o.L + ", pH " + p1(o.v), tn = n === 1 ? "1 ion" : Math.abs(f10 * base - n) < 1e-3 * n && d < 5.01 ? D.fx(n, 0) + " ions" : (d < 5 ? "≈ " + D.fx(+n.toPrecision(2), 0) : fois(d)) + " ions"; if (q[3] && base === 10) tn = "10 ions";
        D.fit(ctx, [(o.i >= 0 ? PR[o.i].n : no) + " : " + tn, no + " : " + tn, tn], x + fw / 2, fy + fh + 15, fw + 8, {s:mob ? 13.5 : 14.5, w:800, c:q[3] ? D.INK : D.RED}); });
      V.end();
      /* ---- cases et note ---- */
      var kA = !on || t >= 1.7, kB = !on || t >= 5.9, kR = !on || t >= 7.8 && (t < 12.1 || t >= 13.2);
      ro.set(0, kA ? sci(Math.pow(10, -A)) + " mol/L" : "?"); ro.set(1, kB ? sci(Math.pow(10, -B)) + " mol/L" : "?"); ro.set(2, kA ? sci(Math.pow(10, A - 14)) + " mol/L" : "?"); ro.set(3, kR ? eg ? "1" : html(fois(d)) : "?");
      var ex = " <i>Échantillons d'exemple, à 25 °C : le pH d'un vrai produit varie un peu. On rince la sonde entre deux béchers (non montré).</i>";
      if (on) nt(t < 7.8 ? "La sonde plonge dans chaque produit, puis le produit se range à son pH." + ex : t < 12.1 ? "Un seul ion H₃O⁺ à droite, 1\u202f000 à gauche, pour le même volume : c'est ce que disent trois unités de pH." + ex : "Attention : ne mélange jamais l'eau de Javel avec un acide (citron, vinaigre, détartrant), il se dégage du dichlore, un gaz toxique." + ex);
      else if (Math.min(A, B) < 0 || Math.max(A, B) > 14) nt("pH hors de 0–14 : possible pour un acide ou une base très concentrés (plus de 1 mol/L)." + ex, "warn");
      else nt("A est " + (nat(A) === "neutre" ? "neutre : [H₃O⁺] = [HO⁻] = 10<sup>−7</sup> mol/L. Neutre ne veut pas dire « sans ions »." : nat(A) === "acide" ? "acide (pH < 7) : [H₃O⁺] > [HO⁻]." : "basique (pH > 7) : [HO⁻] > [H₃O⁺].") + (ia === 4 || ib === 4 ? " Ne mélange jamais l'eau de Javel avec un acide : il se dégage du dichlore, un gaz toxique." : "") + ex, "ok");
    }
    drive(0); k.draw(function(){ st.wake = 7; render(); });
    k.loop(function(){ var dt = Math.min(tick(), 0.4), j; st.T += dt;
      if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); }
      else { var ia = idx(pa.value), dx; for (j = 0; j < N; j++) st.fly[j] = Math.min(1, st.fly[j] + dt * 1.8);
        if (st.drag === "sonde"){ st.dep = Math.max(0, st.dep - dt * 6); st.x = D.clamp((st.sx - G.b[0]) / G.pas, 0, N - 1); st.lcd = null; }
        else if (ia < 0){ st.dep = Math.max(0, st.dep - dt * 4); st.lcd = null; }
        else { dx = ia - st.x; if (Math.abs(dx) > 0.02){ st.dep = Math.max(0, st.dep - dt * 5); if (st.dep <= 0) st.x += D.clamp(dx, -dt * 5, dt * 5); st.lcd = null; } else { st.x = ia; st.dep = Math.min(1, st.dep + dt * 3.4); if (st.dep > 0.9){ if (st.lcd == null) st.lcd = PR[ia].ph + 1; st.lcd = PR[ia].ph + (st.lcd - PR[ia].ph) * Math.exp(-dt / 0.12); if (Math.abs(st.lcd - PR[ia].ph) < 0.05) st.lcd = PR[ia].ph; } } } }
      render(); }).play();
  }
});
})();
/* </v8 c4-c09-echelle> */

SFA.sim({
  id:"c4-c09-fort-faible", ch:"c09", tag:"Comparaison",
  titre:"Acide fort ou acide faible : même concentration, pH différent",
  resume:"HCl est entièrement ionisé ; l'acide éthanoïque ne l'est que très partiellement.",
  but:"Choisis une concentration. Compare les deux béchers : nombre d'ions, pH et conductivité (proportionnelle au nombre d'ions).",
  aRetenir:"Acide fort : toutes les molécules réagissent avec l'eau, [H₃O⁺] = c. Acide faible : seule une petite fraction réagit, [H₃O⁺] ≪ c. À même concentration, un acide faible a un pH plus élevé.",
  piege:"« Acide fort » ne veut pas dire « acide concentré ». Fort/faible concerne l'ionisation, concentré/dilué concerne la quantité dissoute. Un acide faible se dissocie davantage quand on le dilue.",
  build:function(k, S){
    var c = k.canvas(300), KA = 1.8e-5;
    var lg = k.slider("log₁₀ c (c = 10 puissance …)", -3, 0, 0.1, -1, "");
    var ro = k.readouts(["c", "pH de HCl", "pH de CH₃COOH", "[H₃O⁺] fort / faible"]);
    var nt = k.note("", "");
    k.draw(function(){
      var cc = Math.pow(10, lg.value), hS = cc, hW = (-KA + Math.sqrt(KA * KA + 4 * KA * cc)) / 2, al = hW / cc;
      c.clear(); C4.bg(c); var W = c.W, ctx = c.ctx, bw = (W - 40) / 2, cell = Math.min(15, (bw - 10) / 10);
      [[10, "HCl (fort)", 1, hS], [20 + bw, "CH₃COOH (faible)", al, hW]].forEach(function(b, bi){
        var x0 = b[0], n = Math.round(b[2] * 100);
        ctx.strokeStyle = "#5f6b7a"; ctx.lineWidth = 3; ctx.strokeRect(x0, 30, bw, cell * 10 + 12);
        for (var i = 0; i < 100; i++){ var cx = x0 + 8 + (i % 10) * cell + cell / 2, cy = 36 + Math.floor(i / 10) * cell + cell / 2;
          if (i < n){ S.draw.dot(c, cx - 3, cy, cell * 0.2, "#c0321d"); S.draw.dot(c, cx + 3, cy, cell * 0.2, "#24775a"); } else { S.draw.dot(c, cx, cy, cell * 0.3, "#8a95a3"); } }
        C4.label(c, b[1], x0 + bw / 2, 20, "#0f1b2d", 13);
        C4.label(c, S.fmt(-Math.log10(b[3]), 2), x0 + bw / 2, 30 + cell * 10 + 34, "#1f4b9e", 22); C4.label(c, "pH", x0 + bw / 2, 30 + cell * 10 + 56, "#5f6b7a", 12);
        C4.bar(c, x0, 30 + cell * 10 + 72, bw, 10, b[3] / cc * (bi ? 1 : 1) * Math.min(1, 1), bi ? "#8a95a3" : "#24775a");
        C4.label(c, "ions : " + S.fmt(b[3] * 1000, b[3] * 1000 < 1 ? 3 : 1) + " mmol/L", x0 + bw / 2, 30 + cell * 10 + 96, "#2c3a4e", 12);
      });
      C4.label(c, "gris : HA · rouge : H₃O⁺ · vert : anion", W / 2, 290, "#5f6b7a", 11);
      ro.set(0, S.sci(cc, 2) + " mol/L"); ro.set(1, S.fmt(-Math.log10(hS), 2)); ro.set(2, S.fmt(-Math.log10(hW), 2)); ro.set(3, S.fmt(hS / hW, 0) + " ×");
      nt.set("Acide éthanoïque : " + S.fmt(al * 100, al < 0.1 ? 1 : 0) + " % des molécules sont ionisées. HCl : 100 %. L'acide faible est d'autant plus ionisé qu'il est dilué.", "");
    });
    k.note("Pour calculer le pH de l'acide éthanoïque, on utilise la constante K<sub>a</sub> = 1,8·10<sup>−5</sup> (donnée hors programme, juste pour le calcul de la simulation).", "");
  }
});
