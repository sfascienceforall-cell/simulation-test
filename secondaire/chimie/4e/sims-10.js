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
/* Chimie 4e · chapitre 10 · Précipitation et oxydoréduction */
(function(){
/* règles de solubilité utilisées (cations en nitrates, anions en sels de sodium) : [statut, couleur, remarque] ; P précipité, S soluble, L peu soluble */
var CATS = [["Ag",1,"nitrate d'argent"],["Pb",2,"nitrate de plomb (II)"],["Ba",2,"nitrate de baryum"],["Ca",2,"nitrate de calcium"],["Cu",2,"nitrate de cuivre (II)"],["Zn",2,"nitrate de zinc"],["Mg",2,"nitrate de magnésium"],["Fe",3,"nitrate de fer (III)"]];
var ANS = [["Cl","chlorure de sodium","NaCl"],["SO4","sulfate de sodium","Na₂SO₄"],["CO3","carbonate de sodium","Na₂CO₃"],["OH","hydroxyde de sodium","NaOH"]];
var T = {
  Ag:{Cl:["P","#f4f4f4","blanc"],SO4:["L","#f4f4f4","blanc, peu soluble"],CO3:["P","#e8e2a8","jaune pâle"],OH:["P","#8b5a3c","brun (en réalité Ag₂O)"]},
  Pb:{Cl:["L","#f4f4f4","blanc, peu soluble (seulement avec des solutions assez concentrées ; se redissout à chaud)"],SO4:["P","#f4f4f4","blanc"],CO3:["P","#f4f4f4","blanc"],OH:["P","#f4f4f4","blanc (se redissout dans un excès de soude)"]},
  Ba:{Cl:["S"],SO4:["P","#f4f4f4","blanc"],CO3:["P","#f4f4f4","blanc"],OH:["S"]},
  Ca:{Cl:["S"],SO4:["L","#f4f4f4","blanc, peu soluble"],CO3:["P","#f4f4f4","blanc"],OH:["L","#f4f4f4","blanc, peu soluble"]},
  Cu:{Cl:["S"],SO4:["S"],CO3:["P","#5fb7a8","bleu-vert (carbonate basique)"],OH:["P","#6fa8dc","bleu pâle"]},
  Zn:{Cl:["S"],SO4:["S"],CO3:["P","#f4f4f4","blanc"],OH:["P","#f4f4f4","blanc (se redissout dans un excès de soude)"]},
  Mg:{Cl:["S"],SO4:["S"],CO3:["P","#f4f4f4","blanc"],OH:["P","#f4f4f4","blanc"]},
  Fe:{Cl:["S"],SO4:["S"],CO3:["X","#a0522d","Fe(OH)₃ brun + CO₂"],OH:["P","#a0522d","brun-rouille"]}
};
var CATCOL = {Ag:"#f4f4f4",Pb:"#f4f4f4",Ba:"#f4f4f4",Ca:"#f4f4f4",Cu:"#9ecbe8",Zn:"#f4f4f4",Mg:"#f4f4f4",Fe:"#f1c76a"};
function ionObj(s, q){ return C4.CAT.filter(function(i){ return i.s === s && i.q === q; })[0]; }
function anObj(s){ return C4.AN.filter(function(i){ return i.s === s; })[0]; }
/* <v8 c4-c10-melange> */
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
/* refonte vague 8 (31/12/2026) : deux béchers versés dans un troisième ; les ions se rencontrent, le précipité tombe, on compte ce qui est dans le solide et ce qui reste dissous */
var SUQ = ["", "⁺", "²⁺", "³⁺"], KC = {Ag:"#73849a", Pb:"#5d6d80", Ba:"#1f8f80", Ca:"#3a8c9a", Cu:"#1f78c4", Zn:"#6b7f98", Mg:"#4a6cb0", Fe:"#c2620c"}, KA = {Cl:"#23854f", SO4:"#b08a00", CO3:"#7d5a36", OH:"#c0362a"}, KN = "#bd7398", KS = "#8f74c2";
/* tas de grains au fond : f = fraction du tas plein, hm = hauteur du tas plein */
function depot(ctx, xa, xb, yb, hm, f, col, sd){ if (f <= 0.01) return; var h = hm * Math.pow(f, 0.8), w = xb - xa, i; function top(u){ var q = Math.abs(2 * u - 1); return yb - h * (1 - 0.6 * Math.pow(q, 2.4)) * (0.93 + 0.07 * Math.sin(u * 21 + sd) + 0.05 * Math.sin(u * 47 + 2 * sd)); }
  D.raw(ctx, function(){ ctx.save(); ctx.beginPath(); ctx.moveTo(xa, yb); for (i = 0; i <= 40; i++) ctx.lineTo(xa + w * i / 40, top(i / 40)); ctx.lineTo(xb, yb); ctx.closePath(); ctx.fillStyle = D.lin(ctx, 0, yb - hm, 0, yb, [[0, D.shade(col, 0.2)], [0.6, col], [1, D.shade(col, -0.16)]]); ctx.fill(); ctx.strokeStyle = D.shade(col, -0.32); ctx.lineWidth = 1; ctx.stroke(); ctx.clip(); var n = Math.round(w * hm / 34); for (i = 0; i < n; i++){ ctx.fillStyle = D.shade(col, i % 3 ? 0.5 : -0.22); ctx.globalAlpha = i % 3 ? 0.8 : 0.45; ctx.beginPath(); ctx.arc(xa + V.hs(i, sd + 1) * w, yb - V.hs(i, sd + 2) * hm * 1.05, 1.3 + 1.4 * V.hs(i, sd + 3), 0, 6.2832); ctx.fill(); } ctx.restore(); }); }
var FILE = [[0, 0], [0, 1], [1, 1], [0, 2], [1, 2], [2, 2], [2, 1], [1, 0], [3, 2]];   /* places [colonne, rangée] dans le bécher incliné, du bec vers le fond */
SFA.sim({
  id:"c4-c10-melange", ch:"c10", tag:"Classique",
  titre:"Mélanger deux solutions : précipité ou pas ?",
  resume:"Deux béchers se vident dans un troisième : les ions se rencontrent. Certains s'assemblent en un solide qui tombe au fond, les autres restent dissous. On les compte, et l'équation s'écrit toute seule.",
  but:"Attrape un petit bécher et tire-le vers le milieu : les deux solutions se versent. Regarde quels ions s'assemblent, puis compte : ce qui est dans le solide va dans l'équation, ce qui reste dissous est spectateur. Change les deux solutions et prévois le résultat avant de verser.",
  aRetenir:"Règles (table simplifiée, pour des solutions d'environ 0,1 mol/L) : les nitrates et les sels de sodium sont solubles. Les chlorures sont solubles sauf AgCl (et PbCl₂, seulement peu soluble) ; les sulfates sauf BaSO₄ et PbSO₄ (CaSO₄ et Ag₂SO₄ sont peu solubles : léger trouble) ; les carbonates et hydroxydes sont peu solubles sauf avec Na⁺ (et quelques autres). Dans l'équation de la réaction (équation ionique nette), on garde seulement les ions qui forment le solide.",
  piege:"Un précipité n'est pas n'importe quel trouble : c'est un solide formé à partir d'ions dissous. Les ions spectateurs (Na⁺, NO₃⁻) restent en solution et ne figurent pas dans l'équation. Et les charges se compensent dans le solide : il faut 2 OH⁻ pour 1 Cu²⁺.",
  build:function(k, S){
    var c = k.canvas(616, {studio:true}), VW = D.view(c, 616), tick = D.clock(), G = {}, TF = 29.4, RF = 6.8;
    var st = {r:0, T:0, play:false, drag:null, co:1, eq:1, sp:0, wake:6};
    var ca = k.select("Solution 1 (cations)", CATS.map(function(x, i){ return [i, x[2] + " (" + x[0] + SUQ[x[1]] + ")"]; }), 0, change);
    var an = k.select("Solution 2 (anions)", ANS.map(function(x, i){ return [i, x[1] + " (" + x[2] + ")"]; }), 0, change);
    k.button("Verser", function(){ libre(); st.r = 0; st.play = true; }, true); k.button("Séparer", function(){ libre(); st.r = 0; st.play = false; });
    var demo = D.demo(k, start), ro = k.readouts(["Ions versés", "Dans le solide", "Encore dissous"]), nt = D.note(k);
    function change(){ libre(); st.r = 0; st.play = true; }
    function libre(){ if (demo.on && st.r > 0 && st.r < RF) st.play = true; demo.stop(); st.co = st.eq = 1; st.sp = 0; st.wake = 6; }
    function start(){ st.play = false; st.drag = null; drive(0); }
    /* ---- chimie : bilan du mélange, d'après la table T ---- */
    function bilan(){ var cc = CATS[+ca.value], aa = ANS[+an.value], info = T[cc[0]][aa[0]], cat = ionObj(cc[0], cc[1]), ani = anObj(aa[0]), s = C4.salt(cat, ani), x = s.x, y = s.y, qa = ani.q, qc = cc[1], U = x === 1 && y === 1 ? (qc === 1 ? 4 : 2) : x + y === 3 ? 2 : 1, B = {cc:cc, aa:aa, stt:info[0], x:x, y:y, U:U, nc:U * x, na:U * y, nn:U * x * qc, ns:U * y * qa, col:info[1] || "#f4f4f4", rem:info[2] || "", lc:C4.uni(cc[0]) + SUQ[qc], la:C4.ionUni(ani, 0), f:C4.uni(s.f)};
      B.ag2o = cc[0] === "Ag" && aa[0] === "OH"; if (B.ag2o) B.f = "Ag₂O"; if (B.stt === "X") B.f = "Fe(OH)₃"; B.b = B.stt === "S" ? 0 : B.stt === "L" ? 1 : U; B.bc = B.b * x; B.ba = B.b * y; B.tot = B.nc + B.na + B.nn + B.ns; B.teinte = B.stt === "X" ? "brun" : B.rem.split(/[(,]/)[0].replace("carbonate basique", "").trim();
      B.sel1 = cc[1] === 1 ? cc[0] + "NO₃" : cc[0] + "(NO₃)" + "₀₁₂₃"[cc[1]];
      B.sol = B.b ? B.ag2o ? [[B.lc, KC.Ag, 4], ["O²⁻", KA.OH, 2]] : B.stt === "X" ? [[B.lc, KC.Fe, 2], ["OH⁻", KA.OH, 6]] : [[B.lc, KC[cc[0]], B.bc], [B.la, KA[aa[0]], B.ba]] : [];
      B.dis = [["NO₃⁻", KN, B.nn], ["Na⁺", KS, B.ns]]; if (B.nc > B.bc) B.dis.push([B.lc, KC[cc[0]], B.nc - B.bc]); if (B.na > B.ba) B.dis.push([B.la, KA[aa[0]], B.na - B.ba]);
      B.nsol = B.sol.reduce(function(z, q){ return z + q[2]; }, 0); B.ndis = B.dis.reduce(function(z, q){ return z + q[2]; }, 0);
      var n = function(v){ return v > 1 ? v + " " : ""; }; B.eq = !B.b ? "" : B.ag2o ? "2 Ag⁺ + 2 OH⁻ → Ag₂O + H₂O" : B.stt === "X" ? "2 Fe³⁺ + 3 CO₃²⁻ + 3 H₂O → 2 Fe(OH)₃ + 3 CO₂" : n(x) + B.lc + " + " + n(y) + B.la + " → " + B.f; return B; }
    /* ---- démo : trois mélanges à la suite ---- */
    function drive(t){ var q = t < 15 ? 0 : t < 22.7 ? 1 : 2, w = [[0, 0], [4, 3], [4, 0]][q]; if (+ca.value !== w[0]) ca.set(w[0]); if (+an.value !== w[1]) an.set(w[1]);
      st.r = q === 0 ? D.clamp(t - 1.5, 0, RF + 1) : q === 1 ? D.clamp((t - 15.7) * 1.7, 0, RF + 1) : D.clamp((t - 23) * 2, 0, RF + 1);
      st.co = q === 0 ? D.u(t, 8.6, 9.2) : q === 1 ? D.u(t, 19.6, 20) : D.u(t, 26.4, 26.8); st.eq = q === 0 ? D.u(t, 9.9, 10.3) : st.co; st.sp = q === 0 ? D.u(t, 12.1, 12.5) : 0; }
    function titre(t){ return D.titre(t, [[0, "Deux liquides limpides : et après ?", ["nitrate d'argent d'un côté, chlorure de sodium de l'autre", "AgNO₃ d'un côté, NaCl de l'autre"]],
        [2.1, "On verse les deux", ["quatre sortes d'ions se rencontrent"]],
        [4.7, "Ag⁺ et Cl⁻ s'assemblent", ["la charge + et la charge − se compensent"]],
        [6.6, [["Précipité blanc : AgCl", D.GREEN]], ["un solide se forme et tombe au fond"]],
        [8.6, "On compte : 4 Ag⁺ et 4 Cl⁻", ["1 pour 1, donc Ag⁺ + Cl⁻ → AgCl"]],
        [12, "Na⁺ et NO₃⁻ : spectateurs", ["toujours dissous : absents de l'équation"]],
        [15, "Et Cu²⁺ avec OH⁻ ?", ["nitrate de cuivre et hydroxyde de sodium", "Cu(NO₃)₂ et NaOH"]],
        [19.4, [["Précipité bleu : Cu(OH)₂", D.BLUE]], ["il faut 2 OH⁻ pour compenser 1 Cu²⁺"]],
        [22.7, "Et Cu²⁺ avec Cl⁻ ?", ["nitrate de cuivre et chlorure de sodium", "Cu(NO₃)₂ et NaCl"]],
        [26.3, "Aucun précipité", ["les quatre sortes d'ions restent dissoutes", "tous les ions restent dissous"]]]); }
    /* ---- gestes : on tire un petit bécher vers le milieu ---- */
    c.pointer(function(type, q){ if (type !== "move") st.wake = 6; var p = VW.pt(q), W = VW.W, g = D.inBox(G.b1, p, 6) ? 1 : D.inBox(G.b2, p, 6) ? -1 : 0;
      if (type === "move"){ c.cv.style.cursor = st.drag ? "grabbing" : g ? "grab" : "default"; return; }
      if (type === "down" && g){ libre(); st.play = false; if (st.r >= 0.9) st.r = 0; st.drag = {x:p.x, y:p.y, g:g, r:st.r}; }
      if (type === "drag" && st.drag){ var d = Math.max((p.x - st.drag.x) * st.drag.g, Math.abs(p.y - st.drag.y) * 0.6); st.r = D.clamp(st.drag.r + d / 55, 0, 3.1); }
      if (type === "up" && st.drag){ st.play = st.r > 0.35; if (!st.play) st.r = 0; st.drag = null; }
      k.redraw(); });
    function boule(ctx, x, y, r, col, lab, al, fs){ if (al <= 0.02) return; ctx.save(); ctx.globalAlpha *= al; V.ball(ctx, x, y, r, col); D.raw(ctx, function(){ ctx.strokeStyle = "rgba(19,35,58,.35)"; ctx.lineWidth = 0.9; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.stroke(); if (lab) D.T(ctx, lab, x, y + 0.5, {s:fs || (lab.length > 3 ? 11.2 : 12.4), w:800, c:"#ffffff"}); }); ctx.restore(); }
    function rayon(l){ return l.length > 3 ? 15.5 : 13; }
    /* petit bécher tenu par son bec : (lx, ly) bec, s = 1 (bec à droite) ou −1, th inclinaison, f remplissage ; coul = il coule */
    function bec(ctx, lx, ly, s, th, w, h, f, col, coul){ var dk = D.dk(ctx), a = s * th, ca2 = Math.cos(a), sa = Math.sin(a); function path(){ var x0 = -s * w; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, h - 9); ctx.quadraticCurveTo(0, h, -s * 9, h); ctx.lineTo(x0 + s * 9, h); ctx.quadraticCurveTo(x0, h, x0, h - 9); ctx.lineTo(x0, 0); }
      var ny = coul ? 1 : -w / 2 * Math.sin(th) + h * (1 - f) * Math.cos(th);
      D.raw(ctx, function(){ ctx.save(); ctx.translate(lx, ly); ctx.rotate(a); path(); ctx.closePath(); ctx.fillStyle = dk ? "rgba(160,190,230,.10)" : "rgba(236,243,250,.7)"; ctx.fill(); if (f > 0.002){ ctx.save(); ctx.clip(); ctx.rotate(-a); ctx.fillStyle = col; ctx.fillRect(-220, ny, 440, 300); ctx.fillStyle = "rgba(255,255,255,.8)"; ctx.fillRect(-220, ny - 0.6, 440, 1.6); ctx.restore(); }
        ctx.beginPath(); ctx.moveTo(s * 5, -3); ctx.quadraticCurveTo(0, -1, 0, 6); ctx.lineTo(0, h - 9); ctx.quadraticCurveTo(0, h, -s * 9, h); ctx.lineTo(-s * (w - 9), h); ctx.quadraticCurveTo(-s * w, h, -s * w, h - 9); ctx.lineTo(-s * w, 0); ctx.strokeStyle = dk ? "#9fb0c8" : "#5b6e86"; ctx.lineWidth = 2; ctx.lineJoin = "round"; ctx.stroke(); ctx.restore(); });
      return function(x, y){ return [lx + x * ca2 - y * sa, ly + x * sa + y * ca2]; }; }   /* point du bécher → écran */
    function angle(f, w, h){ return f >= 0.5 ? Math.atan(2 * h * (1 - f) / w) : Math.min(1.5, Math.atan(h / (2 * Math.max(0.004, f) * w))); }
    function render(){
      var ctx = c.ctx, W = VW.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, dt = demo.t, B = bilan(), r = st.r, i, fini = r >= RF - 0.3, v = D.u(r, 0.9, 3.1), bi = D.u(r, 3.3, 5), ch = D.ease(D.u(r, 5, 6.5)), LIQ = dk ? "rgba(96,146,205,.42)" : "rgba(190,217,241,.75)", c1 = CATCOL[B.cc[0]] === "#f4f4f4" ? null : CATCOL[B.cc[0]];
      /* ---- bandeau ---- */
      if (on){ var hh = titre(dt); D.head(ctx, W, hh[1], hh[2]); }
      else if (r < 0.3) D.head(ctx, W, B.lc + " et " + B.la + " : précipité ou pas ?", ["tire un petit bécher vers le milieu pour verser", "tire un bécher vers le milieu"]);
      else if (r < 3.3) D.head(ctx, W, "On verse les deux", ["quatre sortes d'ions se rencontrent"]);
      else if (!fini) D.head(ctx, W, B.stt === "S" ? "Rien ne s'assemble" : B.stt === "X" ? "Fe³⁺ et l'eau réagissent aussi" : B.lc + " et " + B.la + " s'assemblent", [B.stt === "S" ? "les ions se croisent, sans plus" : B.stt === "L" ? "mais une partie seulement" : B.stt === "X" ? "des bulles de CO₂ se dégagent" : "la charge + et la charge − se compensent"]);
      else if (B.stt === "S") D.head(ctx, W, "Aucun précipité", ["les quatre sortes d'ions restent dissoutes", "tous les ions restent dissous"]);
      else if (B.stt === "L") D.head(ctx, W, [["Léger trouble : " + B.f, D.OTX]], ["peu soluble : une partie des ions reste dissoute", "peu soluble : un peu de solide"]);
      else if (B.stt === "X") D.head(ctx, W, [["Précipité brun : Fe(OH)₃", D.GREEN]], ["et du CO₂ se dégage : ce n'est pas un carbonate", "et du CO₂ se dégage"]);
      else D.head(ctx, W, [["Précipité " + B.teinte + " : " + B.f, D.GREEN]], [B.ag2o ? "avec Ag⁺, l'hydroxyde donne un oxyde et de l'eau" : B.x === 1 && B.y === 1 ? "1 " + B.lc + " pour 1 " + B.la : B.x + " " + B.lc + " pour " + B.y + " " + B.la + " : les charges se compensent", B.x + " " + B.lc + " pour " + B.y + " " + B.la]);
      /* ---- paillasse, étagères ---- */
      var y0 = 90, h0 = 350, bench = y0 + h0 - 16; D.card(ctx, 10, y0, W - 20, h0); V.paillasse(ctx, W, bench, y0 + h0);
      var sw = mob ? 108 : 126, sh = 92, ye = 214, bw = mob ? W - 104 : 300, bh = 190, cx = W / 2, x0 = cx - bw / 2, x1 = cx + bw / 2, yh = bench - bh, lr = [24 + sw, W - 24 - sw];
      D.raw(ctx, function(){ [[18, sw + 14], [W - 18 - sw - 14, sw + 14]].forEach(function(q){ D.rr(ctx, q[0], ye + 1, q[1], 7, 3); ctx.fillStyle = D.lin(ctx, 0, ye, 0, ye + 8, dk ? [[0, "#71829c"], [1, "#3a4960"]] : [[0, "#e9edf2"], [1, "#b4bfcc"]]); ctx.fill(); ctx.strokeStyle = "rgba(19,35,58,.25)"; ctx.lineWidth = 1; ctx.stroke(); }); });
      /* ---- grand bécher ---- */
      var lv = 0.8 * v, ys = bench - 3 - (bh - 10) * lv, yb = bench - 4, solide = B.b > 0, tb = solide ? (B.stt === "L" ? 0.35 : 1) * D.u(v, 0.25, 1) * (1 - 0.93 * ch) : 0, mixc = c1 ? D.mix(c1, "#c4dcf1", 0.35 + (B.stt === "P" || B.stt === "X" ? 0.65 * bi : 0)) : null;
      V.shadow(ctx, cx, bench + 3, bw * 0.55, 6, 0.24);
      function verre(){ ctx.beginPath(); ctx.moveTo(x0, yh); ctx.lineTo(x0, yb - 10); ctx.quadraticCurveTo(x0, yb + 2, x0 + 12, yb + 2); ctx.lineTo(x1 - 12, yb + 2); ctx.quadraticCurveTo(x1, yb + 2, x1, yb - 10); ctx.lineTo(x1, yh); }
      D.raw(ctx, function(){ ctx.save(); verre(); ctx.closePath(); ctx.fillStyle = dk ? "rgba(160,190,230,.08)" : "rgba(238,244,251,.75)"; ctx.fill(); ctx.clip(); if (v > 0){ ctx.fillStyle = mixc ? D.rgba(mixc, dk ? 0.5 : 0.8) : LIQ; ctx.fillRect(x0, ys, bw, yb - ys + 4); if (tb > 0){ ctx.fillStyle = D.rgba(B.col === "#f4f4f4" ? "#ffffff" : B.col, (dk ? 0.3 : 0.62) * tb); ctx.fillRect(x0, ys, bw, yb - ys + 4); } ctx.fillStyle = "rgba(255,255,255,.8)"; ctx.fillRect(x0, ys - 0.7, bw, 1.8); }
        /* neige de solide pendant la chute */
        if (tb > 0.05) for (i = 0; i < 46; i++){ var fz = (st.T * 0.3 + V.hs(i, 21)) % 1; ctx.globalAlpha = Math.min(1, tb * 1.4) * 0.9; ctx.fillStyle = D.shade(B.col, B.col === "#f4f4f4" ? -0.16 : -0.1); ctx.beginPath(); ctx.arc(x0 + 10 + V.hs(i, 22) * (bw - 20) + Math.sin(st.T * 2 + i) * 3, ys + 5 + fz * (yb - ys - 8), 1.4 + 1.4 * V.hs(i, 23), 0, 6.2832); ctx.fill(); } ctx.globalAlpha = 1; ctx.restore(); });
      if (solide) depot(ctx, x0 + 4, x1 - 4, yb, B.stt === "L" ? 13 : 30, D.u(r, 4.4, 6.6), B.col === "#f4f4f4" ? "#e9edf2" : B.col, 7);
      /* ---- petits béchers ---- */
      var lev = D.ease(D.u(r, 0, 0.9)), ren = D.ease(D.u(r, 3.3, 4.1)), f0 = 0.7, fr = f0 * (1 - v), av = lev * (1 - ren), th = r <= 0.9 ? angle(f0, sw, sh) * lev : r <= 3.1 ? angle(fr, sw, sh) : 1.5 * (1 - D.ease(D.u(r, 3.1, 3.5))), tr = [];
      [1, -1].forEach(function(s, j){ var lx = D.lerp(lr[j], cx - s * (mob ? 26 : 34), av), ly = D.lerp(ye - sh, yh + 12 - sh * Math.cos(th), av); tr[j] = bec(ctx, lx, ly, s, th, sw, sh, fr, j ? LIQ : c1 ? D.rgba(c1, dk ? 0.62 : 0.9) : LIQ, r > 0.9 && r < 3.1); tr[j].l = [lx, ly];
        if (v > 0.001 && v < 0.999) D.raw(ctx, function(){ ctx.strokeStyle = j || !c1 ? (dk ? "rgba(130,175,230,.75)" : "rgba(160,198,232,.95)") : c1; ctx.lineWidth = 5.5; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(lx, ly + 2); ctx.quadraticCurveTo(lx + s * 9, ly + 6, lx + s * 10, ly + 26); ctx.lineTo(lx + s * 10, ys + 2); ctx.stroke(); });
        var bx = s > 0 ? [lx - sw - 6, ly - 8, lx + 8, ly + sh + 6] : [lx - 8, ly - 8, lx + sw + 6, ly + sh + 6]; if (j) G.b2 = bx; else G.b1 = bx; });
      D.fit(ctx, [B.sel1], 24, y0 + 17, sw + 6, {s:15, w:800, c:KC[B.cc[0]] && !dk ? D.shade(KC[B.cc[0]], -0.25) : D.INK, a:"left", halo:true}); D.fit(ctx, [B.aa[2]], W - 24, y0 + 17, sw + 6, {s:15, w:800, c:dk ? D.INK : D.shade(KA[B.aa[0]], -0.2), a:"right", halo:true});
      /* ---- ions ---- */
      var L = []; function ajoute(t, n, j, lab, col, bound){ for (var z = 0; z < n; z++) L.push({t:t, i:z, j:j, lab:lab, col:col, b:z < bound, ra:rayon(lab)}); }
      ajoute("c", B.nc, 0, B.lc, KC[B.cc[0]], B.bc); ajoute("n", B.nn, 0, "NO₃⁻", KN, 0); ajoute("a", B.na, 1, B.la, KA[B.aa[0]], B.ba); ajoute("s", B.ns, 1, "Na⁺", KS, 0);
      /* places dans le mélange : une grille mélangée ; les ions spectateurs dans les rangées du haut, au-dessus du solide */
      var nc = Math.max(5, Math.floor((bw - 16) / 38)), nr = 4, ysF = bench - 3 - (bh - 10) * 0.8, haut = [], bas = []; for (i = 0; i < nc * nr; i++) (!B.b || Math.floor(i / nc) < (B.nn + B.ns <= 2 * nc ? 2 : 3) ? haut : bas).push(i); function melee(A, sd){ return A.map(function(q){ return [V.hs(q, sd), q]; }).sort(function(p, q){ return p[0] - q[0]; }).map(function(q){ return q[1]; }); } haut = melee(haut, 3); bas = melee(bas, 5);
      function place(q){ return [x0 + 8 + (bw - 16) * ((q % nc) + 0.5) / nc + (Math.floor(q / nc) % 2 ? 5 : -5), ysF + 20 + (yb - ysF - 38) * Math.floor(q / nc) / (nr - 1)]; }
      /* solide : damier pour 1 pour 1, motifs côte à côte sinon */
      var N0 = B.ag2o ? 2 : B.stt === "X" ? 2 : B.b, rc = rayon(B.lc), RA = B.stt === "X" || B.ag2o ? 13 : rayon(B.la);
      function reseau(t, z){ var dd = rc + RA + 0.5, yy = yb - 3; if (B.ag2o || B.x === 2 && B.y === 1){ var u = Math.floor(t === "c" ? z / 2 : z), xu = cx + (u - (N0 - 1) / 2) * (4 * rc + 2 * RA + 3); return t === "c" ? [xu + (z % 2 ? dd : -dd), yy - rc] : [xu, yy - RA]; }
        if (B.x === 1 && B.y === 1){ var N = B.b, col = z, row = t === "c" ? z % 2 : (z + 1) % 2; if (N === 1) return [cx + (t === "c" ? -dd / 2 : dd / 2), yy - (t === "c" ? rc : RA)]; return [cx + (col - (N - 1) / 2) * dd, yy - RA - row * (rc + RA)]; }
        var y = B.stt === "X" ? 3 : B.y, u2 = Math.floor(t === "c" ? z : z / y), xu2 = cx + (u2 - (N0 - 1) / 2) * (4 * RA + 2 * rc + 3); if (t === "c") return [xu2, yy - rc]; var m = z % y; return m === 2 ? [xu2, yy - rc * 2 - RA + 1] : [xu2 + (m ? dd : -dd), yy - RA]; }
      var kh = 0, kb = 0, ordre = {0:0, 1:0}, nb = [B.nc + B.nn, B.na + B.ns], OX = [];
      /* ordre de sortie : on alterne les deux sortes d'ions */
      L.forEach(function(q){ var n1 = q.t === "c" ? B.nc : q.t === "n" ? B.nn : q.t === "a" ? B.na : B.ns; q.o = (q.i + (q.t === "c" || q.t === "a" ? 0.35 : 0.7)) / n1; }); [0, 1].forEach(function(j){ L.filter(function(q){ return q.j === j; }).sort(function(p, q){ return p.o - q.o; }).forEach(function(q, z){ q.k = z; }); });
      L.forEach(function(q){ var reac = (q.t === "c" || q.t === "a") && (q.b || B.stt === "X"), sl = reac && kb < bas.length ? bas[kb++] : kh < haut.length ? haut[kh++] : bas[kb++]; q.p = place(sl == null ? 0 : sl); q.reac = reac; });
      L.sort(function(p, q){ return (p.reac ? 1 : 0) - (q.reac ? 1 : 0); });
      L.forEach(function(q, ii){ var s = q.j ? -1 : 1, n = nb[q.j], w0 = Math.max(4, Math.min(4, n)), rel = 0.9 + 2.1 * (q.k + 0.5) / n, x, y, al = 1, sc = mob ? 0.84 : 0.9, sc0 = sc, col = q.k % w0, row = Math.floor(q.k / w0), wob = 1.6;
        /* dans le petit bécher : rangé au fond, puis glissé vers le bec quand on incline */
        var inl = Math.min(w0, n - row * w0), lx0 = -s * (sw / 2) + (col - (inl - 1) / 2) * Math.min(29, (sw - 31 * sc) / (w0 - 1)), ly0 = sh - 16 - row * (mob ? 24 : 26), rg = D.clamp(q.k + 0.5 - n * D.u(r, 0.9, 3), 0, 8), g0 = FILE[Math.floor(rg)], g1 = FILE[Math.min(8, Math.floor(rg) + 1)], uf = rg - Math.floor(rg), pc = mob ? 24 : 27, lx1 = -s * (15 + pc * D.lerp(g0[0], g1[0], uf)), ly1 = 22 + (mob ? 25 : 26.5) * D.lerp(g0[1], g1[1], uf), g = D.ease(D.u(r, 0.3, 1.1)), sor = D.ease(D.u(r, rel - 0.3, rel)), P = tr[q.j](D.lerp(D.lerp(lx0, lx1, g), -s * 6, sor), D.lerp(D.lerp(ly0, ly1, g), 4, sor));
        x = P[0]; y = P[1];
        if (r > rel){ var u = D.u(r, rel, rel + 0.28), lp = tr[q.j].l, xs = lp[0] + s * 10, w = D.ease(D.u(r, rel + 0.28, rel + 1.1)), yt = yb - 18 - (yb - 18 - q.p[1]) * D.clamp(v / 0.95, 0.12, 1); x = D.lerp(xs, q.p[0], w); y = u < 1 ? D.lerp(P[1], ys + 14, u * u) : D.lerp(ys + 14, yt, w); sc = sc0 + (1 - sc0) * w; wob = 3.2; if (u < 1) x = D.lerp(P[0], xs, D.ease(u * 1.5)); }
        x += Math.sin(st.T * 1.5 + ii * 2.3) * wob; y += Math.cos(st.T * 1.3 + ii * 1.7) * wob * 0.7;
        /* assemblage, puis chute */
        if (q.t === "a" && B.stt === "X"){ if (bi > 0){ var ug = D.ease(D.u(bi, 0.2, 0.6)), mo = D.u(r, 4.3 + q.i * 0.35, 6.2 + q.i * 0.35), yy2 = D.lerp(y, yh - 6, mo * mo); al = 1 - ug; if (ug > 0 && mo < 1){ ctx.save(); ctx.globalAlpha = ug * (1 - D.u(mo, 0.85, 1)); [[-1.35, "#d23b30"], [1.35, "#d23b30"], [0, "#46525f"]].forEach(function(z){ V.ball(ctx, x + z[0] * 8, yy2, z[0] ? 7.4 : 8, z[1]); }); ctx.restore(); } } }
        else if (q.b && bi > 0){ var ide = q.t === "a" && B.ag2o ? (q.i % 2 ? -1 : q.i / 2) : q.i; if (ide < 0){ al = 1 - D.ease(D.u(bi, 0.3, 0.9)); } else { var F = reseau(q.t, ide), e1 = D.ease(D.u(bi, 0.03 * q.i, 0.72 + 0.03 * q.i)), gy = F[1] - (yb - ysF) * 0.17; x = D.lerp(x, F[0], e1); y = D.lerp(D.lerp(y, gy, e1), F[1], ch); if (q.t === "a" && B.ag2o && bi > 0.5) q.lab = "O²⁻"; } }
        boule(ctx, x, y, q.ra * sc, q.col, q.lab, al); q.x = x; q.y = y; if (st.sp > 0 && (q.t === "n" || q.t === "s")){ ctx.save(); ctx.strokeStyle = D.rgba(D.ORANGE, 0.95 * st.sp); ctx.lineWidth = 2.6; ctx.beginPath(); ctx.arc(x, y, q.ra + 3, 0, 6.2832); ctx.stroke(); ctx.restore(); } });
      /* Fe(OH)₃ : les OH⁻ viennent de l'eau */
      if (B.stt === "X" && bi > 0.2) for (i = 0; i < 6; i++){ var F3 = reseau("a", i); boule(ctx, F3[0], F3[1] - (1 - ch) * (yb - ysF) * 0.17, 13, KA.OH, "OH⁻", D.u(bi, 0.45, 0.95)); }
      D.raw(ctx, function(){ verre(); ctx.strokeStyle = dk ? "#9fb0c8" : "#5b6e86"; ctx.lineWidth = 2.4; ctx.lineJoin = "round"; ctx.stroke(); ctx.beginPath(); ctx.moveTo(x0 - 7, yh - 3); ctx.quadraticCurveTo(x0, yh - 1, x0, yh + 7); ctx.moveTo(x1 + 7, yh - 3); ctx.quadraticCurveTo(x1, yh - 1, x1, yh + 7); ctx.stroke(); });
      if (!on && r === 0 && !st.drag){ var ax = lr[0] - sw / 2; D.appel(ctx, ax, ye - sh / 2 - 6, 26, D.ORANGE, st.T); D.arrow(ctx, lr[0] + 8, ye - sh / 2 - 8, lr[0] + (mob ? 26 : 40), ye - sh / 2 - 8, D.OTX, 3, 10); D.arrow(ctx, lr[1] - 8, ye - sh / 2 - 8, lr[1] - (mob ? 26 : 40), ye - sh / 2 - 8, D.OTX, 3, 10); }
      /* ---- on compte ---- */
      var y1 = y0 + h0 + 8, h1 = 616 - y1 - 10, co = fini ? st.co : 0, wc = (W - 20 - 30) / 2; D.card(ctx, 10, y1, W - 20, h1);
      [["dans le solide", D.GREEN, B.sol, 20], ["encore dissous", D.OTX, B.dis, 30 + wc]].forEach(function(q, j){ var xx = q[3]; D.raw(ctx, function(){ D.rr(ctx, xx, y1 + 9, wc, 104, 9); ctx.fillStyle = dk ? "rgba(130,165,220,.10)" : j ? "#fbf4e9" : "#edf7f2"; ctx.fill(); });
        D.T(ctx, q[0], xx + 11, y1 + 24, {s:14, w:800, c:q[1], a:"left"}); if (co <= 0){ D.T(ctx, "?", xx + wc / 2, y1 + 72, {s:32, w:800, c:D.rgba(q[1], 0.35)}); return; }
        ctx.save(); ctx.globalAlpha = co; if (!q[2].length) D.fit(ctx, ["aucun ion"], xx + wc / 2, y1 + 68, wc - 16, {s:15, w:800, c:D.MUT}); var colw = Math.min(84, (wc - 14) / 2), x9 = xx + (wc - 2 * colw) / 2; q[2].forEach(function(z, m){ var seul = q[2].length <= 2, xb = x9 + (m % 2) * colw + 17, yb2 = y1 + (seul ? 69 : 53 + Math.floor(m / 2) * 37); boule(ctx, xb, yb2, 15.5, z[1], z[0], 1); D.T(ctx, "× " + z[2], xb + 20, yb2 + 0.5, {s:mob ? 15 : 17, w:800, a:"left"}); }); ctx.restore(); });
      if (co <= 0 || st.eq <= 0) D.fit(ctx, [r < 3.3 ? "verse, puis compte les ions" : "équation : on compte d'abord"], W / 2, y1 + 132, W - 50, {s:15, w:700, c:D.MUT}); else { ctx.save(); ctx.globalAlpha = st.eq; D.fit(ctx, B.b ? [B.eq] : ["pas de réaction : rien à écrire", "pas de réaction"], W / 2, y1 + 132, W - 44, {s:B.eq.length > 34 ? 16 : 20, w:800, c:B.b ? D.INK : D.MUT}); ctx.restore(); }
      VW.end();
      /* ---- cases et note ---- */
      var vu = fini && st.co >= 1; ro.set(0, String(B.tot)); ro.set(1, vu ? String(B.nsol) : "?"); ro.set(2, vu ? String(B.ndis) : "?");
      var fin = " Chaque boule représente un très grand nombre d'ions ; l'eau n'est pas dessinée.";
      if (!vu) nt("Chaque solution est limpide : ses ions sont dissous et dispersés. Verse, et regarde lesquels s'assemblent." + fin);
      else if (B.stt === "S") nt("Aucune réaction : " + B.lc + ", NO₃⁻, Na⁺ et " + B.la + " restent dissous. Ils sont tous spectateurs." + fin);
      else nt("Équation de la réaction (sans les ions spectateurs) : " + B.eq + ". Solide : " + B.rem + "." + (B.stt === "L" ? " Ce solide est peu soluble : léger trouble si les solutions sont assez concentrées, rien si elles sont diluées." : B.stt === "X" ? " Le carbonate de fer (III) n'existe pas dans l'eau : on obtient l'hydroxyde. Les OH⁻ viennent de l'eau, les CO₃²⁻ sont partis en CO₂." : B.ag2o ? " Il se forme aussi 2 molécules d'eau." : "") + " Ions spectateurs : NO₃⁻ et Na⁺, toujours dissous." + fin, "ok");
    }
    start(); k.draw(function(){ st.wake = 6; render(); });
    k.loop(function(){ var dt = tick(); st.T += dt;
      if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); }
      else if (st.play && !st.drag){ st.r += dt; st.wake = 6; if (st.r >= RF + 0.5) st.play = false; }
      if (demo.on || (st.wake -= dt) > 0) render(); }).play();
  }
});
})();
/* </v8 c4-c10-melange> */

SFA.sim({
  id:"c4-c10-flacons", ch:"c10", tag:"Enquête",
  titre:"Les trois flacons sans étiquette",
  resume:"NaCl, Na₂SO₄ ou Na₂CO₃ ? Verse du nitrate de baryum ou de l'acide chlorhydrique dans les tubes, observe à l'œil et à la loupe, puis identifie les trois flacons.",
  but:"Glisse un flacon compte-gouttes (Ba(NO₃)₂ ou HCl) sur un tube, ou touche un tube puis utilise les boutons. La loupe montre les ions du tube choisi : précipité, bulles de CO₂… Propose une identification. Défi : y arriver en 3 tests au plus.",
  aRetenir:"Ba²⁺ forme un précipité blanc avec SO₄²⁻ (BaSO₄) et avec CO₃²⁻ (BaCO₃), mais pas avec Cl⁻. L'acide détruit les ions carbonate : CO₃²⁻ + 2 H₃O⁺ → CO₂ + 3 H₂O (effervescence), ce qui redissout BaCO₃ ; BaSO₄, lui, reste. Deux réactifs bien choisis suffisent.",
  piege:"Si tu ajoutes l'acide AVANT le baryum, le carbonate est déjà parti en CO₂ : plus de précipité BaCO₃, et le tube ressemble à celui du chlorure. L'ordre des tests compte. Les ions Na⁺ et NO₃⁻ ne réagissent jamais : ce sont des ions spectateurs.",
  build:function(k, S){
    var c = k.canvas(430), P = S.draw.palette;
    var NAMES = {Cl:"NaCl", SO4:"Na₂SO₄", CO3:"Na₂CO₃"}, st = {};
    function fresh(sol){ return {sol:sol, ba:0, hcl:0, carb:sol === "CO3" ? 1 : 0, pre:null, tp:0, td:0, tc:0, te:0, kind:""}; }
    function newGame(){ var a = ["Cl", "SO4", "CO3"].map(function(x){ return [Math.random(), x]; }).sort(function(p, q){ return p[0] - q[0]; }).map(function(z){ return z[1]; });
      st = {sol:a, tube:a.map(fresh), log:[[], [], []], tests:0, res:null, sel:0, t:0}; }
    newGame();
    var opt = [["Cl","NaCl"],["SO4","Na₂SO₄"],["CO3","Na₂CO₃"]];
    var gs = [k.select("Je pense que A est", opt, "Cl"), k.select("Je pense que B est", opt, "SO4"), k.select("Je pense que C est", opt, "CO3")];
    var ro = k.readouts(["Tube choisi", "Tests effectués"]);
    var out = k.note("", "");
    function add(r, i){
      var u = st.tube[i], now = st.t; st.tests++; st.sel = i; u.te = now; u.kind = r; st.res = null;
      if (r === "ba"){
        if (u.ba){ st.log[i].push("+ Ba(NO₃)₂ : rien de nouveau"); return; }
        u.ba = 1;
        if (u.sol === "SO4"){ u.pre = "BaSO4"; u.tp = now; st.log[i].push("+ Ba(NO₃)₂ : précipité blanc"); }
        else if (u.sol === "CO3" && u.carb){ u.pre = "BaCO3"; u.tp = now; st.log[i].push("+ Ba(NO₃)₂ : précipité blanc"); }
        else st.log[i].push("+ Ba(NO₃)₂ : rien" + (u.sol === "CO3" ? " (le carbonate est déjà parti avec l'acide)" : ""));
      } else {
        u.hcl = 1;
        if (u.carb){ u.carb = 0; u.tc = now; var had = u.pre === "BaCO3"; if (had){ u.pre = null; u.td = now; }
          st.log[i].push("+ HCl : effervescence (bulles)" + (had ? ", le précipité disparaît" : "")); }
        else st.log[i].push("+ HCl : " + (u.pre === "BaSO4" ? "le précipité reste" : "rien d'observable"));
      }
    }
    k.button("+ Ba(NO₃)₂ dans le tube choisi", function(){ add("ba", st.sel); }, true);
    k.button("+ HCl dilué dans le tube choisi", function(){ add("hcl", st.sel); });
    k.button("Nouvel échantillon (vider le tube)", function(){ var i = st.sel; st.tube[i] = fresh(st.sol[i]); st.log[i].push("— nouvel échantillon —"); });
    k.button("Vérifier mes réponses", function(){ var okk = gs.every(function(x, i){ return x.value === st.sol[i]; }); st.res = okk ? "ok" : "ko"; });
    k.button("Nouveau jeu", function(){ newGame(); });
    var lp = k.loop(function(dt){ st.t += dt; k.redraw(); }); lp.play();
    var L = {}, drag = null;
    c.pointer(function(type, p){
      if (!L.tubes) return;
      if (type === "down"){
        drag = null;
        L.bot.forEach(function(b){ if (Math.abs(p.x - b.x) < 30 && Math.abs(p.y - b.y) < 40) drag = {r:b.r, x:p.x, y:p.y}; });
        if (!drag) L.tubes.forEach(function(t, i){ if (Math.abs(p.x - t.x) < t.w && p.y > t.y - 20 && p.y < t.y + t.h + 20) st.sel = i; });
      } else if (type === "drag" && drag){ drag.x = p.x; drag.y = p.y; }
      else if (type === "up" && drag){ L.tubes.forEach(function(t, i){ if (Math.abs(drag.x - t.x) < t.w && drag.y > t.y - 70 && drag.y < t.y + t.h) add(drag.r, i); }); drag = null; }
    });
    function dropper(x, y, r, lab, col, ghost){
      var ctx = c.ctx; ctx.save(); if (ghost) ctx.globalAlpha = 0.35;
      ctx.fillStyle = "#7a4a1f"; C4.rr(ctx, x - 15, y - 6, 30, 38, 6); ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,.85)"; ctx.fillRect(x - 12, y + 6, 24, 14);
      ctx.fillStyle = "#2c3a4e"; ctx.fillRect(x - 5, y - 18, 10, 12); ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(x, y - 24, 7, 9, 0, 0, 7); ctx.fill();
      ctx.restore();
      if (!ghost) C4.t(c, lab, x, y + 46, {size:11.5, color:"#2c3a4e"});
    }
    /* types d'ions dans la loupe */
    var ION = {Na:["#9b6fd6", "Na⁺", 6], Cl:["#3aa35b", "Cl⁻", 7], SO4:["#e0a020", "SO₄²⁻", 9], CO3:["#4b5563", "CO₃²⁻", 9], Ba:["#2f64c8", "Ba²⁺", 8.5], NO3:["#c9b7e8", "NO₃⁻", 6.5], H:["#e2453c", "H₃O⁺", 6.5], CO2:["#9aa5b4", "CO₂", 8]};
    function seed(i){ var x = Math.sin(i * 12.9898) * 43758.5453; return x - Math.floor(x); }
    k.draw(function(){
      var W = c.W, H = c.H, ctx = c.ctx, wide = W >= 480, t = st.t;
      C4.bg(c);
      var zone = wide ? W * 0.58 : W, ty = wide ? 120 : 110, th = wide ? 170 : 120, tw = Math.min(40, zone / 3 * 0.42);
      L.tubes = []; L.bot = [{r:"ba", x:zone * 0.3, y:34}, {r:"hcl", x:zone * 0.7, y:34}];
      dropper(L.bot[0].x, L.bot[0].y, "ba", "Ba(NO₃)₂", "#2f64c8", drag && drag.r === "ba");
      dropper(L.bot[1].x, L.bot[1].y, "hcl", "HCl dilué", "#e2453c", drag && drag.r === "hcl");
      /* portoir et tubes */
      ctx.fillStyle = "#c9a77c"; C4.rr(ctx, 8, ty + th * 0.55, zone - 16, 12, 4); ctx.fill();
      for (var i = 0; i < 3; i++){
        var u = st.tube[i], tx = zone * (2 * i + 1) / 6, sel = st.sel === i, dt = t - u.te;
        L.tubes.push({x:tx, y:ty, w:tw, h:th});
        if (sel){ ctx.save(); ctx.fillStyle = "rgba(31,75,158,.08)"; C4.rr(ctx, tx - zone / 6 + 4, ty - 26, zone / 3 - 8, th + 58, 10); ctx.fill(); ctx.strokeStyle = P.acc; ctx.lineWidth = 2; ctx.stroke(); ctx.restore(); }
        C4.tube(c, tx - tw / 2, ty, tw, th, 0.6, "#9cc7e8", {alpha:.45});
        var ly = ty + th * 0.4;
        /* trouble puis dépôt du précipité */
        if (u.pre){ var age = t - u.tp, sett = Math.min(1, Math.max(0, (age - 0.4) / 2.2));
          ctx.save(); ctx.beginPath(); ctx.rect(tx - tw / 2 + 2, ly, tw - 4, th - (ly - ty) - 1); ctx.clip();
          ctx.fillStyle = "rgba(255,255,255," + (0.8 * (1 - sett)).toFixed(2) + ")"; ctx.fillRect(tx - tw / 2, ly, tw, th);
          ctx.fillStyle = "#fbfbfb"; ctx.strokeStyle = "#aab4c3"; ctx.lineWidth = 1; ctx.beginPath(); ctx.ellipse(tx, ty + th - tw * 0.32, tw * 0.4, tw * 0.3 * sett + 2, 0, 0, 7); ctx.fill(); ctx.stroke(); ctx.restore(); }
        /* précipité qui se redissout */
        if (!u.pre && u.td && t - u.td < 1.5){ ctx.fillStyle = "rgba(255,255,255," + (0.7 * (1 - (t - u.td) / 1.5)).toFixed(2) + ")"; ctx.beginPath(); ctx.ellipse(tx, ty + th - tw * 0.32, tw * 0.4, tw * 0.25, 0, 0, 7); ctx.fill(); }
        /* bulles de CO₂ */
        if (u.tc && t - u.tc < 3.5) for (var b = 0; b < 10; b++){ var by = ty + th - 12 - (((t - u.tc) * 70 + b * 23) % (th - th * 0.4 - 10)); if (by > ly) S.draw.dot(c, tx - tw / 2 + 7 + (b * 13 % (tw - 14)) + Math.sin(t * 6 + b) * 2, by, 2.2 + (b % 3) * 0.6, "rgba(255,255,255,.95)"); }
        /* goutte qui tombe */
        if (u.kind && dt < 0.6){ var gy2 = ty - 30 + dt / 0.6 * (ly - ty + 30); ctx.fillStyle = u.kind === "ba" ? "#7fb4de" : "#f08f87"; ctx.beginPath(); ctx.ellipse(tx, gy2, 4, 6, 0, 0, 7); ctx.fill(); }
        S.draw.text(c, "Tube " + "ABC"[i], tx, ty - 12, {size:13, color:sel ? P.acc : P.ink});
        if (st.res) S.draw.label(c, NAMES[st.sol[i]], tx, ty + th + 18, {color:gs[i].value === st.sol[i] ? P.green : P.red, size:12});
        else S.draw.text(c, "?", tx, ty + th + 18, {size:17, color:"#b8c0cc"});
      }
      if (drag) dropper(drag.x, drag.y, drag.r, "", drag.r === "ba" ? "#2f64c8" : "#e2453c", false);
      /* loupe : ions du tube choisi */
      var lr = wide ? Math.min(W * 0.19, 100) : 62, lx = wide ? zone + (W - zone) / 2 : W / 2, lyy = wide ? ty + th / 2 + 6 : ty + th + 30 + lr;
      var tt = L.tubes[st.sel];
      S.draw.line(c, tt.x + tw / 2, ty + th * 0.7, lx - lr * 0.7, lyy - lr * 0.7, "rgba(15,27,45,.3)", 1.4, [4, 4]);
      ctx.save(); ctx.beginPath(); ctx.arc(lx, lyy, lr, 0, 7); ctx.fillStyle = "#eaf4fb"; ctx.fill(); ctx.clip();
      var u2 = st.tube[st.sel], list = [], n;
      for (n = 0; n < 6; n++) list.push(["Na", n]);
      if (u2.sol === "Cl") for (n = 0; n < 6; n++) list.push(["Cl", 10 + n]);
      if (u2.sol === "SO4") for (n = 0; n < 3; n++) list.push(["SO4", 20 + n, "pair", n]);
      if (u2.sol === "CO3") for (n = 0; n < 3; n++) list.push([u2.carb ? "CO3" : "CO2", 30 + n, "pair", n]);
      if (u2.ba){ for (n = 0; n < 3; n++) list.push(["Ba", 40 + n, "pair", n]); for (n = 0; n < 6; n++) list.push(["NO3", 50 + n]); }
      if (u2.hcl){ var nh = u2.tc ? 1 : 4; for (n = 0; n < nh; n++) list.push(["H", 60 + n]); for (n = 0; n < 4; n++) list.push(["Cl", 70 + n]); }
      var solid = u2.pre ? Math.min(1, (t - u2.tp) / 1.6) : (u2.td && t - u2.td < 1.6 ? 1 - (t - u2.td) / 1.6 : 0);
      list.forEach(function(p){
        var s1 = seed(p[1] + 1), s2 = seed(p[1] + 101), hx = lx + (s1 - 0.5) * lr * 1.5, hy = lyy + (s2 - 0.5) * lr * 1.4;
        var x = hx + Math.sin(t * (0.8 + s1) + p[1]) * 6, y = hy + Math.cos(t * (0.7 + s2) + p[1]) * 6, info = ION[p[0]];
        if (p[2] === "pair" && solid > 0 && (p[0] === "Ba" || p[0] === "SO4" || p[0] === "CO3" || (p[0] === "CO2" && u2.td))){
          var isBa = p[0] === "Ba", sp = lr * 0.42, sx = lx + (p[3] - 1) * sp + (isBa ? -sp * 0.27 : sp * 0.27), sy = lyy + lr * 0.6;
          x = C4.lerp(x, sx, C4.ease(solid)); y = C4.lerp(y, sy, C4.ease(solid));
        }
        if (p[0] === "CO2"){ var age = t - u2.tc; if (age > 2.6) return; y = C4.lerp(hy, lyy - lr - 10, Math.min(1, age / 2.4)); ctx.globalAlpha = Math.max(0, 1 - age / 2.6); }
        C4.ion(c, x, y, info[2] * Math.max(0.85, lr / 85), info[0], "", {}); ctx.globalAlpha = 1;
      });
      if (solid > 0.9 && u2.pre){ ctx.fillStyle = "rgba(255,255,255,.35)"; C4.rr(ctx, lx - 52, lyy + lr * 0.62 - 14, 104, 28, 8); ctx.fill(); }
      ctx.restore();
      ctx.save(); ctx.strokeStyle = "#5f6b7a"; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(lx, lyy, lr, 0, 7); ctx.stroke(); ctx.restore();
      if (u2.pre && solid > 0.9) S.draw.label(c, "précipité " + (u2.pre === "BaSO4" ? "BaSO₄" : "BaCO₃"), lx, lyy + lr * 0.62 - 26, {color:P.ink, size:11});
      C4.t(c, "loupe : tube " + "ABC"[st.sel], lx, lyy - lr - 12, {size:12, color:P.acc});
      /* légende des ions présents */
      var seen = {}; list.forEach(function(p){ seen[p[0]] = 1; }); if (!u2.tc || t - u2.tc > 2.6) delete seen.CO2;
      var keys = Object.keys(seen), cols = wide ? 2 : 4, lw = wide ? (W - zone) / 2 - 6 : (W - 20) / 4;
      keys.forEach(function(key, j){ var ex = (wide ? zone + 8 : 10) + (j % cols) * lw, ey = lyy + lr + 18 + Math.floor(j / cols) * 17; C4.ion(c, ex + 6, ey, 5.5, ION[key][0], "", {}); S.draw.text(c, ION[key][1], ex + 15, ey, {size:11.5, align:"left", color:"#2c3a4e"}); });
      ro.set(0, "ABC"[st.sel]); ro.set(1, st.tests);
      var stars = st.tests <= 3 ? 3 : st.tests <= 5 ? 2 : 1;
      var h = "<b>Observations</b><br>" + [0, 1, 2].map(function(i){ return "<b>" + "ABC"[i] + " :</b> " + (st.log[i].length ? st.log[i].join(" ; ") : "aucun test"); }).join("<br>");
      if (st.res === "ok") h += "<br>✅ Identification correcte en " + st.tests + " test(s) : " + C4.stars(stars) + (stars < 3 ? " (défi : 3 tests au plus)" : " défi réussi !") + " Le précipité qui reste avec l'acide désigne le sulfate, celui qui disparaît en moussant le carbonate, l'absence de précipité le chlorure.";
      if (st.res === "ko") h += "<br>Pas encore : revois tes observations. Un précipité avec Ba²⁺ exclut le chlorure ; l'acide départage sulfate et carbonate.";
      out.set(h, st.res === "ok" ? "ok" : st.res === "ko" ? "warn" : "");
    });
  }
});

SFA.sim({
  id:"c4-c10-zinc", ch:"c10", tag:"Redox",
  titre:"Une lame de zinc dans le sulfate de cuivre",
  resume:"Le zinc cède des électrons aux ions cuivre : le cuivre se dépose, la solution bleue pâlit.",
  but:"Choisis la solution de CuSO₄ et la masse de zinc, puis laisse la réaction avancer. Compare ce qui s'épuise en premier.",
  aRetenir:"Zn → Zn²⁺ + 2 e⁻ (oxydation : Zn est le réducteur) ; Cu²⁺ + 2 e⁻ → Cu (réduction : Cu²⁺ est l'oxydant). Équation : Zn + Cu²⁺ → Zn²⁺ + Cu. La couleur bleue est due aux ions Cu²⁺ : elle pâlit quand ils disparaissent.",
  piege:"Oxydation ne veut pas dire « gain d'oxygène » : c'est une perte d'électrons. Ici, aucun oxygène n'intervient dans l'équation.",
  build:function(k, S){
    var c = k.canvas(270), g = k.canvas(190), P = S.draw.palette;
    var cc = k.slider("c(CuSO₄)", 0.05, 0.50, 0.05, 0.2, "mol/L");
    var vv = k.slider("Volume de solution", 50, 200, 10, 100, "mL");
    var mz = k.slider("Masse de la lame de zinc", 0.2, 5, 0.1, 2, "g");
    var t = k.slider("Temps", 0, 60, 1, 0, "min");
    var ro = k.readouts(["ξ (mol)", "Cu déposé", "Zn consommé", "c(Cu²⁺) restante"]);
    var nt = k.note("", "");
    var lp = k.loop(function(dt){ t.set(Math.min(60, t.value + dt * 8)); if (t.value >= 60) lp.pause(); k.redraw(); });
    k.button("▶ Plonger la lame", function(){ if (t.value >= 60) t.set(0); lp.play(); }, true); k.button("❚❚ Pause", function(){ lp.pause(); }); k.button("↺ Départ", function(){ lp.pause(); t.set(0); });
    var rd = C4.rnd(17), J = []; for (var i = 0; i < 120; i++) J.push([rd(), rd()]);
    var anim = k.loop(function(){ k.redraw(); }); anim.play();
    k.note("<b>Demi-équations.</b> Oxydation : Zn → Zn<sup>2+</sup> + 2 e<sup>−</sup> (Zn est le réducteur). Réduction : Cu<sup>2+</sup> + 2 e<sup>−</sup> → Cu (Cu<sup>2+</sup> est l'oxydant). Bilan : Zn + Cu<sup>2+</sup> → Zn<sup>2+</sup> + Cu.", "ok");
    k.note("Cinétique simplifiée : ξ(t) = ξ<sub>max</sub>·(1 − e<sup>−t/12</sup>) ; M(Zn) = 65, M(Cu) = 63,5 g/mol. Un point = 4 mmol d'ions (schéma qualitatif).", "");
    function xi(tt, nCu, nZn){ return Math.min(nCu, nZn) * (1 - Math.exp(-tt / 12)); }
    k.draw(function(){
      var nCu = cc.value * vv.value / 1000, nZn = mz.value / 65, xm = Math.min(nCu, nZn), x = xi(t.value, nCu, nZn), cR = (nCu - x) / (vv.value / 1000), W = c.W, ctx = c.ctx;
      c.clear(); C4.bg(c); g.clear(); C4.bg(c, 250);
      var bw = Math.min(190, W * .52), bx = W / 2 - bw / 2, by = 92, bh = 150, run = lp.running;
      var inten = Math.min(.8, .05 + cR * 1.5);
      C4.beaker2(c, bx, by, bw, bh, .74, "#2f86c9", {alpha:inten + .02});
      /* lame de zinc, recouverte de cuivre */
      var zw = 20, zx = W / 2 - zw / 2, zt = 24, zb = by + bh - 14, cover = Math.min(1, x / Math.max(1e-9, xm)) * (nCu <= nZn ? 1 : nZn / nCu * 0 + 1);
      var zg = ctx.createLinearGradient(zx, 0, zx + zw, 0); zg.addColorStop(0, "#c4cdd8"); zg.addColorStop(.5, "#e2e8ef"); zg.addColorStop(1, "#aab4c1");
      ctx.fillStyle = zg; S.draw.rrect(c, zx, zt, zw, zb - zt, 3); ctx.fill();
      var cuTop = by + bh * .26, depth = (zb - cuTop) * Math.min(1, cover * 1.0);
      if (cover > .01){ ctx.save(); ctx.beginPath(); ctx.rect(zx - 8, zb - depth, zw + 16, depth); ctx.clip();
        ctx.fillStyle = "#b86a2e"; S.draw.rrect(c, zx - 2, cuTop, zw + 4, zb - cuTop, 3); ctx.globalAlpha = .55 + .45 * Math.min(1, cover); ctx.fill(); ctx.globalAlpha = 1;
        ctx.fillStyle = "#d98a4a"; for (var q = 0; q < 26; q++){ var yy = cuTop + J[q][0] * (zb - cuTop), xx = zx - 4 + J[q][1] * (zw + 8) , sz = 2 + cover * 3.5; ctx.beginPath(); ctx.moveTo(xx - sz, yy); ctx.lineTo(xx, yy - sz * 1.8); ctx.lineTo(xx + sz, yy); ctx.fill(); }
        ctx.restore(); }
      S.draw.text(c, "lame de zinc", W / 2, 12, {size:12.5, color:P.grey});
      /* ions */
      var dCu = Math.min(40, Math.round((nCu - x) * 1000 / 4)), dZn = Math.min(40, Math.round(x * 1000 / 4)), r = 10;
      for (var i = 0; i < dCu; i++){ var j = J[i + 30], px = bx + 14 + j[0] * (bw / 2 - 40) + (j[0] > 0 ? 0 : 0), side = i % 2 ? 1 : -1; px = side < 0 ? bx + 14 + j[0] * (bw / 2 - 34) : W / 2 + zw / 2 + 12 + j[0] * (bw / 2 - 34); var py = by + bh * .32 + j[1] * (bh * .6); C4.ion(c, px + Math.sin(Date.now() / 600 + i) * 2, py + Math.cos(Date.now() / 700 + i) * 2, r, P.blue, "Cu²⁺", {size:8}); }
      for (i = 0; i < dZn; i++){ j = J[i + 75]; side = i % 2 ? 1 : -1; px = side < 0 ? bx + 14 + j[0] * (bw / 2 - 34) : W / 2 + zw / 2 + 12 + j[0] * (bw / 2 - 34); py = by + bh * .32 + j[1] * (bh * .6); C4.ion(c, px + Math.sin(Date.now() / 650 + i) * 2, py + Math.cos(Date.now() / 720 + i) * 2, r, "#a9b4c2", "Zn²⁺", {size:8, tcolor:"#2c3a4e"}); }
      if (run && x < xm * .995) for (i = 0; i < 4; i++){ var ey = zt + 10 + ((Date.now() / 18 + i * 60) % (by - zt - 6)); S.draw.dot(c, W / 2, ey, 3.2, P.red); }
      if (run) C4.t(c, "e⁻", W / 2 + 18, by - 14, {size:12.5, color:P.red});
      S.draw.text(c, S.fmt(t.value, 0) + " min", W - 12, 18, {size:13, color:P.ink, align:"right"});
      C4.t(c, "Cu²⁺ (bleu) · Zn²⁺ (gris)", 12, 18, {size:12, color:P.grey, align:"left"});
      /* graphique des quantités */
      var top = Math.max(nCu, nZn) * 1000 * 1.08, ax = S.draw.axes(g, {x0:0, x1:60, y0:0, y1:Math.max(1, top), xl:"t (min)", yl:"n (mmol)", l:44});
      S.draw.fn(g, ax, function(tt){ return (nCu - xi(tt, nCu, nZn)) * 1000; }, P.blue, 3);
      S.draw.fn(g, ax, function(tt){ return xi(tt, nCu, nZn) * 1000; }, P.grey, 3);
      S.draw.line(g, ax.X(t.value), ax.Y(0), ax.X(t.value), ax.T, "rgba(15,27,45,.25)", 1.5, [4, 4]);
      S.draw.dot(g, ax.X(t.value), ax.Y((nCu - x) * 1000), 6, P.blue); S.draw.dot(g, ax.X(t.value), ax.Y(x * 1000), 6, "#6b7889");
      S.draw.label(g, "n(Cu²⁺)", ax.X(2), ax.Y(nCu * 1000) - 14, {align:"left", color:P.blue, size:12}); S.draw.label(g, "n(Zn²⁺) = ξ", ax.X(34), ax.Y(Math.max(1, xm * 1000)) + 18, {align:"left", color:"#4a5568", size:12});
      ro.set(0, S.fmt(x * 1000, 2) + " mmol"); ro.set(1, S.fmt(x * 63.5, 2) + " g"); ro.set(2, S.fmt(x * 65, 2) + " g"); ro.set(3, S.fmt(cR, 3) + " mol/L");
      nt.set(nCu < nZn ? "Les ions Cu²⁺ sont limitants (" + S.fmt(nCu * 1000, 1) + " mmol contre " + S.fmt(nZn * 1000, 1) + " mmol de Zn) : la solution finit par se décolorer, il reste du zinc. Masse de la lame à la fin : " + S.fmt(mz.value - xm * 65 + xm * 63.5, 2) + " g (le cuivre déposé pèse un peu moins que le zinc dissous)." : "Le zinc est limitant : il disparaît avant la fin, la solution reste bleue (il reste " + S.fmt((nCu - nZn) * 1000, 1) + " mmol de Cu²⁺).", "");
    });
  }
});

SFA.sim({
  id:"c4-c10-durete", ch:"c10", tag:"Niche",
  titre:"Dureté de l'eau : quand le savon forme un précipité",
  resume:"Dans une eau calcaire, le savon précipite avec Ca²⁺ avant de mousser : plus l'eau est dure, plus il faut de savon.",
  but:"Ajoute du savon goutte à goutte (boutons, ou touche le flacon) : chaque Ca²⁺ capte 2 savons avant que la mousse apparaisse. Défi : devine la dureté d'une eau inconnue en comptant les gouttes.",
  aRetenir:"Ca²⁺ + 2 savon⁻ → (savon)₂Ca (précipité, « écume »). La mousse n'apparaît qu'une fois tous les ions Ca²⁺ précipités. Dureté en degrés français : 1 °f = 0,1 mmol/L d'ions Ca²⁺ (équivalent), soit 10 mg/L de CaCO₃.",
  piege:"Le précipité d'écume n'est pas de la saleté : c'est le savon qui a réagi avec le calcaire. L'eau dure consomme du savon sans nettoyer.",
  build:function(k, S){
    var c = k.canvas(330), P = S.draw.palette;
    var st = {defi:false, hid:30, dropT:0, score:0, n:0, res:null};
    var h = k.slider("Dureté de l'eau", 0, 60, 1, 30, "°f");
    var v = k.slider("Volume d'eau", 50, 200, 10, 100, "mL");
    var d = k.slider("Gouttes de savon ajoutées (0,05 mmol chacune)", 0, 60, 1, 0, "");
    var df = k.toggle("Eau inconnue (défi)", false, function(on){ st.defi = on; st.res = null; if (on){ st.hid = 8 + Math.floor(Math.random() * 45); st.n++; d.set(0); } vis(); });
    var est = k.slider("Mon estimation de la dureté", 0, 60, 1, 25, "°f");
    var chk = k.button("✔ Vérifier mon estimation", function(){ st.res = Math.abs(est.value - st.hid) <= 3 ? "ok" : "ko"; if (st.res === "ok") st.score++; }, true);
    k.button("+1 goutte", function(){ d.set(d.value + 1); st.dropT = Date.now(); });
    k.button("+5 gouttes", function(){ d.set(d.value + 5); st.dropT = Date.now(); });
    k.button("Vider le bécher", function(){ d.set(0); st.res = null; });
    var ro = k.readouts(["n(Ca²⁺)", "Savon nécessaire", "Gouttes nécessaires", "Mousse ?", "Classe (indicative)"]);
    var nt = k.note("", "");
    function vis(){ est.el.parentNode.style.display = st.defi ? "" : "none"; chk.style.display = st.defi ? "" : "none"; h.el.parentNode.style.display = st.defi ? "none" : ""; }
    vis();
    var rd = C4.rnd(4), J = []; for (var i = 0; i < 160; i++) J.push([rd(), rd()]);
    c.pointer(function(type, pt){ if (type === "down" && pt.x > c.W * .62 && pt.y < 150){ d.set(d.value + 1); st.dropT = Date.now(); k.redraw(); } });
    var lp = k.loop(function(){ k.redraw(); }); lp.play();
    k.draw(function(){
      var hh = st.defi ? st.hid : h.value, nCa = hh * 0.1 * v.value / 1000, soap = d.value * 0.05, need = 2 * nCa, ppt = Math.min(soap / 2, nCa), excess = Math.max(0, soap - need), dn = need / 0.05, W = c.W, ctx = c.ctx, now = Date.now();
      C4.bg(c, 296);
      var bw = 120 + (v.value - 50) / 150 * 50, bh = 150, bx = W * .36 - bw / 2, by = 112, lvl = .42 + v.value / 200 * .34, surf = by + bh * (1 - lvl);
      C4.beaker2(c, bx, by, bw, bh, lvl, "#6fb4e8", {alpha:.4});
      /* ions Ca2+ libres, flocons, savon en excès */
      var nFree = Math.round((nCa - ppt) / 0.05), nPpt = Math.round(ppt / 0.05), nEx = Math.round(excess / 0.05);
      for (var i = 0; i < nFree; i++){ var j = J[i]; C4.ion(c, bx + 12 + j[0] * (bw - 24) + Math.sin(now / 700 + i) * 2, surf + 12 + j[1] * (by + bh - surf - 28) + Math.cos(now / 800 + i) * 2, 9, "#4d8f7a", "Ca²⁺", {size:7.5}); }
      for (i = 0; i < nPpt; i++){ j = J[i + 40]; var fy = by + bh - 10 - (i % 5) * 5 - j[1] * 6, fx = bx + 14 + ((i * 29) % (bw - 28)); ctx.save(); ctx.fillStyle = "rgba(250,250,244,.98)"; ctx.strokeStyle = "#8a95a3"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(fx - 7, fy); ctx.lineTo(fx - 3, fy - 7); ctx.lineTo(fx + 4, fy - 6); ctx.lineTo(fx + 8, fy); ctx.lineTo(fx + 2, fy + 4); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); }
      for (i = 0; i < Math.min(30, nEx * 2); i++){ j = J[i + 90]; C4.ion(c, bx + 10 + j[0] * (bw - 20) + Math.sin(now / 500 + i) * 2, surf + 8 + j[1] * (by + bh - surf - 24), 4, P.orange); }
      /* mousse */
      if (excess > 1e-9){ var nb = Math.min(34, 6 + Math.round(excess / 0.05 * 3)); ctx.save(); for (i = 0; i < nb; i++){ j = J[i + 120]; var r = 5 + j[1] * 5, bxx = bx + 4 + (i / nb) * (bw - 8) + (j[0] - .5) * 10, byy = surf - 3 - j[0] * 9 + (i % 2) * 3; ctx.fillStyle = "rgba(255,255,255,.96)"; ctx.strokeStyle = "#b8c0cc"; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(bxx, byy, r, 0, 7); ctx.fill(); ctx.stroke(); } ctx.restore(); }
      /* flacon de savon */
      var kx = W * .8, ky = 36, tilt = Math.min(1, (now - st.dropT) / 150); 
      ctx.save(); ctx.translate(kx, ky); ctx.rotate(.18); ctx.fillStyle = P.teal; S.draw.rrect(c, -22, -10, 44, 68, 10); ctx.fill(); ctx.fillStyle = "#e6f3f6"; ctx.fillRect(-14, 14, 28, 26); ctx.fillStyle = P.teal; ctx.beginPath(); ctx.moveTo(-8, 58); ctx.lineTo(0, 76); ctx.lineTo(8, 58); ctx.closePath(); ctx.fill(); ctx.restore();
      S.draw.text(c, "savon", kx + 3, ky + 28, {size:12, color:P.teal}); C4.t(c, "touche pour verser", kx, ky + 92, {size:11.5, color:P.grey, weight:600});
      var dt = now - st.dropT; if (dt < 600){ var dx = kx - 8 + (bx + bw * .62 - kx + 8) * Math.min(1, dt / 600) * .0, dy = ky + 72 + (surf - ky - 72) * Math.min(1, dt / 600); ctx.fillStyle = P.teal; ctx.beginPath(); ctx.ellipse(kx - 8 + (bx + bw * .7 - (kx - 8)) * Math.min(1, dt / 600), dy, 4.5, 6.5, 0, 0, 7); ctx.fill(); }
      S.draw.text(c, "Ca²⁺ + 2 savon⁻ → (savon)₂Ca ↓", W * .36, 18, {size:W < 480 ? 13 : 15, color:P.ink, math:true});
      C4.t(c, S.fmt(v.value, 0) + " mL d'eau" + (st.defi ? " (dureté inconnue)" : " à " + S.fmt(hh, 0) + " °f"), bx + bw / 2, by + bh + 16, {size:12.5, color:P.ink});
      C4.t(c, d.value + " goutte" + (d.value > 1 ? "s" : "") + " versée" + (d.value > 1 ? "s" : ""), bx + bw / 2, by + bh + 36, {size:13, color:P.teal});
      var hid = st.defi && st.res == null, cls = hh < 7 ? "très douce" : hh < 15 ? "douce" : hh < 25 ? "moyennement dure" : hh < 32 ? "assez dure" : hh < 42 ? "dure" : "très dure";
      ro.set(0, hid ? "?" : S.fmt(nCa, 3) + " mmol"); ro.set(1, hid ? "?" : S.fmt(need, 2) + " mmol"); ro.set(2, hid ? "?" : S.fmt(dn, 1)); ro.set(3, excess > 1e-9 ? "oui" : "non"); ro.set(4, hid ? "?" : cls);
      if (st.defi){
        if (st.res === "ok") nt.set("✅ Dureté ≈ " + S.fmt(st.hid, 0) + " °f : tu es à ±3 °f. Il fallait " + S.fmt(dn, 1) + " gouttes pour tout précipiter (" + S.fmt(d.value, 0) + " versées). Réussites : " + st.score + " / " + st.n + ".", "ok");
        else if (st.res === "ko") nt.set("Pas tout à fait : la dureté réelle est " + S.fmt(st.hid, 0) + " °f. Rappelle-toi : n(savon) à la première mousse = 2 × n(Ca²⁺), et 1 °f = 0,1 mmol/L.", "warn");
        else nt.set("🎯 Défi : ajoute du savon jusqu'à ce que la mousse apparaisse (compte les gouttes), puis déduis n(Ca²⁺) = n(savon)/2, divise par le volume et convertis en °f (1 °f = 0,1 mmol/L). Règle ton estimation et vérifie.", "");
      } else nt.set(hh === 0 ? "Eau sans calcaire : la mousse apparaît dès la première goutte." : excess > 1e-9 ? "Mousse : tous les ions Ca²⁺ ont précipité, le savon en excès mousse. Dureté retrouvée : " + S.fmt(d.value * 0.05 / 2 / (v.value / 1000) / 0.1, 0) + " °f (au nombre entier de gouttes près)." : "Pas de mousse : le savon est consommé par le calcaire (précipité d'écume). " + (dn - d.value < 1e-9 ? "Tous les Ca²⁺ viennent de précipiter : la prochaine goutte fera mousser." : "Il faut encore " + S.fmt(Math.max(0, dn - d.value), 1) + " goutte(s) pour que tous les Ca²⁺ précipitent."), excess > 1e-9 ? "ok" : "");
    });
    k.note("Modèle simplifié : seul Ca²⁺ cause la dureté (en réalité aussi Mg²⁺) ; chaque goutte apporte 0,05 mmol de savon (anion carboxylate). Un disque = 0,05 mmol.", "");
  }
});
})();
