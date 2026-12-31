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
/* Chapitre 5 · Chaleur, température et effet thermique */
/* LABC : aides de dessin du style « labo épuré » et « schéma 2D » (décision du 12/12/2026) ; même bloc dans chaque fichier, le premier chargé sert */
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
C5.MAT = {
  eau: {n: "Eau (liquide)", c: 4.18, lim: 100, limTxt: "elle bout"}, eth: {n: "Éthanol", c: 2.44, lim: 78, limTxt: "il bout"},
  al: {n: "Aluminium", c: 0.90, lim: 660, limTxt: "il fond"}, fe: {n: "Fer", c: 0.45, lim: 1538, limTxt: "il fond"},
  cu: {n: "Cuivre", c: 0.385, lim: 1085, limTxt: "il fond"}, pb: {n: "Plomb", c: 0.129, lim: 327, limTxt: "il fond"}
};

/* ---------- Q = m·c·ΔT : on chauffe sur une plaque, le thermomètre monte, le graphe se trace (refonte lot J, 25/12/2026 : labo épuré) ---------- */
SFA.sim({
  id: "c5-c05-q-mc-dt", ch: "c05", tag: "Classique",
  titre: "Q = m · c · ΔT : combien d'énergie pour chauffer ?",
  resume: "Une plaque chauffante fournit l'énergie Q à de l'eau, de l'éthanol ou un bloc de métal : le thermomètre monte de ΔT = Q / (m·c), et la droite T(Q) se trace à côté de celles des autres matériaux.",
  but: "Regarde la plaque fournir l'énergie Q : le thermomètre monte et la droite T(Q) se trace. Change le matériau, la masse ou l'énergie, et compare les pentes : l'eau chauffe lentement, les métaux très vite. Glisse sur le graphe pour choisir Q, clique sur la plaque pour recommencer la chauffe.",
  aRetenir: "Q = m·c·ΔT (Q en J, m en g, c en J/(g·K), ΔT en K ou en °C : un écart de 1 K vaut un écart de 1 °C). Plus la capacité thermique massique c est grande, plus il faut d'énergie pour la même masse et le même ΔT : l'eau (4,18 J/(g·K)) chauffe lentement, les métaux (0,1 à 0,9 J/(g·K)) chauffent vite. Sur le graphe T(Q), la pente vaut 1/(m·c).",
  piege: "Chaleur et température sont deux grandeurs différentes : Q (en joules) est une énergie échangée, T (en °C) mesure l'agitation des particules. La formule ne vaut que tant qu'il n'y a pas de changement d'état : à l'ébullition ou à la fusion, la température reste constante pendant que l'énergie sert à changer d'état. On suppose que toute l'énergie de la plaque va dans l'échantillon (pas de pertes). c(eau) arrondie à 4,18 J/(g·K).",
  build: function(k, S){
    var D = LABC, MAT = C5.MAT, keys = Object.keys(MAT), c = k.canvas(620, {studio:true});
    D.adapt(c, function(w){ return w < 420 ? 610 : 620; });
    var RHO = {eau:1.00, eth:0.79, al:2.70, fe:7.87, cu:8.96, pb:11.3}, LIQ = {eau:1, eth:1};
    var MCOL = {al:"#b9c2cc", fe:"#7c7f86", cu:"#c8743a", pb:"#6f7682"};
    var mat = k.select("Matériau", keys.map(function(x){ return [x, MAT[x].n + " (c = " + S.fmt(MAT[x].c, 3) + " J/(g·K))"]; }), "eau", function(){ demo.stop(); heat(); });
    var m = k.slider("Masse m", 10, 1000, 10, 200, "g", function(){ demo.stop(); heat(); });
    var Q = k.slider("Énergie fournie Q", 0, 100, 0.5, 20, "kJ", function(){ demo.stop(); st.q = Math.min(Q.value, qLim(mat.value)); st.hold = 0; });
    var T0 = k.slider("Température initiale", 0, 40, 1, 20, "°C", function(){ demo.stop(); heat(); });
    var demo = D.demo(k, function(){ st.di = 0; mat.set(SEQ[0]); m.set(200); Q.set(20); T0.set(20); heat(); });
    var ro = k.readouts(["Capacité thermique m·c", "Échauffement ΔT", "Température finale"]);
    var nt = k.note("", "");
    var SEQ = ["eau", "eth", "al", "cu", "pb"], st = {q:0, hold:0, T:0, di:0, drag:false}, G = {};
    var rt = (function(){ var last = null; return function(){ var n = performance.now(), d = last === null ? 0.016 : Math.min(0.4, (n - last) / 1000); last = n; return d; }; })();
    function heat(){ st.q = 0; st.hold = 0; }
    function f1(v){ return (v < 0 ? "−" : "") + Math.abs(v).toFixed(1).replace(".", ","); }
    function th(v){ return S.fmt(v, 0).replace(/\B(?=(\d{3})+(?!\d))/g, " "); }
    /* fin de l'axe Q : fixe pendant un geste ; sinon elle ne change que si Q en sort ou devient trop petit */
    var QM = [10, 15, 20, 30, 50, 75, 100, 150];
    function axisQ(){ if (demo.on) st.qm = 30; else if (!st.drag && (!st.qm || Q.value > 0.8 * st.qm || Q.value < 0.25 * st.qm)){ st.qm = QM[QM.length - 1]; for (var a = 0; a < QM.length; a++) if (QM[a] >= Q.value * 1.45){ st.qm = QM[a]; break; } } return st.qm; }
    function nice(v){ var e = Math.pow(10, Math.floor(Math.log10(v))), f = v / e; return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10) * e; }
    /* énergie au début du changement d'état (ébullition ou fusion) : la chauffe s'arrête là */
    function qLim(key){ return Math.max(0, (MAT[key].lim - T0.value) * m.value * MAT[key].c / 1000); }
    function temp(key, q){ return Math.min(T0.value + q * 1000 / (m.value * MAT[key].c), MAT[key].lim); }
    c.pointer(function(type, p){
      var gr = G.gr, onG = gr && p.x > gr.l - 10 && p.x < gr.r + 10 && p.y > gr.t - 10 && p.y < gr.b + 12, onP = G.plate && p.x > G.plate.x && p.x < G.plate.x + G.plate.w && p.y > G.plate.y && p.y < G.plate.y + G.plate.h;
      if (type === "move"){ c.cv.style.cursor = onG || st.drag ? "ew-resize" : onP ? "pointer" : "default"; return; }
      if (type === "down" && onP){ demo.stop(); heat(); return; }
      if (type === "down" && onG){ st.qm = gr.qmax; demo.stop(); st.drag = true; }   /* l'axe Q reste figé pendant tout le geste */
      if ((type === "down" || type === "drag") && st.drag){ var v = D.clamp(gr.qx(p.x), 0, 100); v = Math.round(v * 2) / 2; Q.set(v); st.q = Math.min(v, qLim(mat.value)); st.hold = 0; render(); }
      if (type === "up") st.drag = false;
    });
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 420, dk = D.dk(ctx), key = mat.value, M = MAT[key], mc = m.value * M.c, i;
      var qL = qLim(key), capped = Q.value > qL + 1e-9, qEnd = Math.min(Q.value, qL), q = Math.min(st.q, qEnd), Tn = temp(key, q), heating = st.q < qEnd - 1e-9, atLim = capped && !heating;
      var dTn = Tn - T0.value, dTend = temp(key, qEnd) - T0.value;
      var nm = M.n.replace(" (liquide)", "").toLowerCase(), art = key === "eau" ? "d'eau" : key === "eth" ? "d'éthanol" : key === "al" ? "d'aluminium" : "de " + nm;
      var verb = key === "eau" ? "l'eau bout" : key === "eth" ? "l'éthanol bout" : (key === "al" ? "l'" : "le ") + nm + " fond";
      c.clear(); D.bg(ctx, W, H, 24);
      /* ---- en-tête : Q et ΔT montent avec la plaque et le thermomètre ---- */
      var hh = 72; D.card(ctx, 10, 10, W - 20, hh);
      var big = "Q = " + f1(q) + " kJ", bs = mob ? 25 : 29; D.T(ctx, big, 26, 10 + hh * 0.4, {s:bs, w:800, a:"left"});
      D.T(ctx, "ΔT = " + f1(dTn) + " °C", W - 26, 10 + hh * 0.4, {s:mob ? 18 : 21, w:800, a:"right", c:D.ORANGE});
      var small = atLim ? verb + " à " + M.lim + " °C : la formule ne s'applique plus" : m.value + " g " + art + " · ΔT = Q / (m·c) = " + th(q * 1000) + " / (" + m.value + " × " + S.fmt(M.c, 3) + ")";
      var ss = mob ? 12 : 13; while (ss > 11 && D.tw(ctx, small, ss, 600) > W - 50) ss -= 0.5; if (D.tw(ctx, small, ss, 600) > W - 50) small = atLim ? verb + " : formule non applicable" : m.value + " g " + art + " · c = " + S.fmt(M.c, 3) + " J/(g·K)";
      D.T(ctx, small, 26, 10 + hh * 0.77, {s:ss, w:600, a:"left", c:atLim ? D.RED : D.MUT});
      /* ---- montage ---- */
      var sy0 = 10 + hh + 10, sh = 320, cx0 = 10, cw = W - 20; D.card(ctx, cx0, sy0, cw, sh, {fill:"rgba(255,255,255,.9)"});
      var benchY = sy0 + sh - 20;
      ctx.fillStyle = dk ? "rgba(140,160,190,.12)" : D.lin(ctx, 0, benchY, 0, sy0 + sh, [[0, "#dfe4ea"], [1, "#eef1f5"]]); ctx.fillRect(cx0 + 1, benchY, cw - 2, sy0 + sh - benchY - 1);
      /* plaque chauffante : elle rougit quand elle chauffe */
      var pw = Math.min(220, cw * 0.56), ph = 60, px = cx0 + cw * 0.05, py = benchY - ph; G.plate = {x:px, y:py - 14, w:pw, h:ph + 14};
      D.shadow(ctx, px + pw / 2, benchY + 2, pw * 0.55, 5, 0.25);
      D.box(ctx, px, py, pw, ph, "#e9edf2", 8);
      var glow = heating ? 0.75 + 0.2 * Math.sin(st.T * 5) : Math.max(0, 0.75 - st.hold * 0.5);
      ctx.fillStyle = D.lin(ctx, 0, py - 11, 0, py, [[0, "#3a3f47"], [1, "#22262c"]]); D.rr(ctx, px + 10, py - 11, pw - 20, 13, 3); ctx.fill();
      if (glow > 0) D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha = glow; ctx.fillStyle = D.lin(ctx, px + 10, 0, px + pw - 10, 0, [[0, "rgba(200,40,20,.35)"], [0.5, "rgba(255,70,30,1)"], [1, "rgba(200,40,20,.35)"]]); D.rr(ctx, px + 12, py - 10, pw - 24, 10, 3); ctx.fill();
        ctx.shadowColor = "rgba(255,70,30,.8)"; ctx.shadowBlur = 12; ctx.fillStyle = "rgba(255,120,60,.5)"; ctx.fillRect(px + 20, py - 9, pw - 40, 3); ctx.restore(); });
      D.lcd(ctx, px + 12, py + 12, pw * 0.56, 26, "Q = " + f1(q) + " kJ", mob ? 12.5 : 14);
      var kx = px + pw - 26, ky = py + 25; D.ball(ctx, kx, ky, 12, "#cfd5dd"); ctx.save(); ctx.strokeStyle = "#3a3f47"; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(kx, ky); ctx.lineTo(kx + Math.cos(-2.2 + 2.6 * Q.value / 100) * 9, ky + Math.sin(-2.2 + 2.6 * Q.value / 100) * 9); ctx.stroke(); ctx.restore();
      D.ball(ctx, px + 18, py + ph - 12, 4, heating ? "#ff5a2a" : "#9aa3ae");
      D.T(ctx, heating ? "chauffe…" : atLim ? "chauffe coupée" : "clique : on rechauffe", px + 28, py + ph - 12, {s:11, w:700, a:"left", c:heating ? D.RED : D.MUT});
      /* échantillon */
      var sx = px + pw / 2, top, probeX, probeY;
      if (LIQ[key]){
        var vol = m.value / RHO[key], cap = vol <= 400 ? 400 : vol <= 1000 ? 1000 : 2000, bw2 = Math.min(176, pw * 0.82) - (mob && cap > 400 ? 14 : 0), bh2 = Math.min(206, sh - ph - 46), bx = sx - bw2 / 2, by = py - 11 - bh2, lvl = D.clamp(vol / cap, 0.03, 1) * 0.86, ly = by + bh2 - bh2 * lvl;
        var hot = D.clamp((Tn - 15) / 85, 0, 1), lc = key === "eau" ? "rgba(" + Math.round(165 + 60 * hot) + "," + Math.round(205 - 30 * hot) + "," + Math.round(240 - 70 * hot) + ",.55)" : "rgba(235,225,180,.55)";
        ctx.save(); D.rr(ctx, bx + 1, by, bw2 - 2, bh2 - 1, 6); ctx.clip(); ctx.fillStyle = dk ? "rgba(160,190,230,.06)" : "rgba(248,251,254,.6)"; ctx.fillRect(bx, by, bw2, bh2);
        ctx.fillStyle = lc; ctx.fillRect(bx, ly, bw2, by + bh2 - ly); ctx.fillStyle = "rgba(255,255,255,.6)"; ctx.fillRect(bx, ly - 0.5, bw2, 1.5);
        /* courants de convection : le liquide chaud monte au centre, redescend sur les bords */
        if (heating || glow > 0.05){ var lh = by + bh2 - ly, ca = Math.min(1, glow + 0.2);
          [-1, 1].forEach(function(sd){ var cx2 = sx + sd * bw2 * 0.22, rxx = bw2 * 0.17, ryy = Math.max(8, lh * 0.32), cy2 = ly + lh * 0.55;
            for (var pq = 0; pq < 3; pq++){ var aa = st.T * 1.6 * sd + pq * 2.094, axp = cx2 + Math.cos(aa) * rxx, ayp = cy2 + Math.sin(aa) * ryy; ctx.save(); ctx.globalAlpha = 0.85 * ca; D.ball(ctx, axp, ayp, 3, dk ? "#ffb38a" : "#e0602a"); ctx.restore(); } }); }
        if (atLim && key === "eau" || atLim && key === "eth") for (i = 0; i < 14; i++){ var bu = (st.T * 0.9 + i * 0.137) % 1, bxx = bx + 10 + ((i * 37) % 97) / 97 * (bw2 - 20), byy = by + bh2 - 6 - bu * (by + bh2 - ly - 8); ctx.strokeStyle = "rgba(255,255,255,.9)"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(bxx, byy, 2 + bu * 3, 0, 6.2832); ctx.stroke(); }
        ctx.restore();
        ctx.beginPath(); ctx.moveTo(bx - 5, by - 2); ctx.quadraticCurveTo(bx, by, bx, by + 6); ctx.lineTo(bx, by + bh2 - 7); ctx.quadraticCurveTo(bx, by + bh2, bx + 7, by + bh2); ctx.lineTo(bx + bw2 - 7, by + bh2); ctx.quadraticCurveTo(bx + bw2, by + bh2, bx + bw2, by + bh2 - 7); ctx.lineTo(bx + bw2, by); ctx.strokeStyle = "#5b6e86"; ctx.lineWidth = 2; ctx.stroke();
        D.line(ctx, [[bx + bw2 - 8, by + 10], [bx + bw2 - 8, by + bh2 - 14]], dk ? "rgba(220,235,255,.16)" : "rgba(255,255,255,.9)", 3);
        for (i = 1; i <= 4; i++){ var gy = by + bh2 - bh2 * 0.86 * i / 4; D.line(ctx, [[bx + 4, gy], [bx + (i % 4 ? 12 : 18), gy]], "rgba(91,110,134,.6)", 1); D.T(ctx, String(cap * i / 4), bx - 7, gy, {s:11, w:700, a:"right", c:D.MUT}); }
        D.T(ctx, "mL", bx - 7, by + bh2 - bh2 * 0.86 - 15, {s:11, w:700, a:"right", c:D.MUT});
        D.T(ctx, (key === "eau" ? "eau" : "éthanol") + " · " + S.fmt(vol, 0) + " mL", bx + 22, Math.min(by + bh2 - 12, ly + 15), {s:12, w:800, a:"left", c:D.INK});
        top = ly; probeX = sx + bw2 * 0.33; probeY = by + bh2 - 12;
      } else {
        var vol2 = m.value / RHO[key], side = D.clamp(Math.cbrt(vol2) * 21, 26, 140), bw3 = side * 1.25, bh3 = side, bx3 = sx - bw3 / 2, by3 = py - 11 - bh3, col = MCOL[key], melt = atLim ? 1 : 0;
        D.shadow(ctx, sx, py - 10, bw3 * 0.55, 4, 0.25);
        /* un métal ne rougeoie qu'au-dessus de ≈ 525 °C */
        if (Tn > 525 && !dk) D.glow(ctx, sx, by3 + bh3 / 2, side * 1.1, "#ff7a3a", D.clamp((Tn - 525) / 600, 0, 0.6));
        D.raw(ctx, function(){ var cn = dk ? D.nhex(col) : col; ctx.fillStyle = D.lin(ctx, bx3, 0, bx3 + bw3, 0, [[0, D.shade(cn, -0.25)], [0.4, D.shade(cn, 0.35)], [1, D.shade(cn, -0.35)]]); D.rr(ctx, bx3, by3 + melt * bh3 * 0.2, bw3, bh3 * (1 - melt * 0.2), 4); ctx.fill();
          ctx.fillStyle = D.shade(cn, 0.45); D.rr(ctx, bx3, by3 + melt * bh3 * 0.2, bw3, Math.min(8, bh3 * 0.2), 4); ctx.fill();
          if (melt){ ctx.fillStyle = D.lin(ctx, 0, py - 16, 0, py - 10, [[0, D.shade(cn, 0.2)], [1, D.shade(cn, -0.2)]]); ctx.beginPath(); ctx.ellipse(sx, py - 12, bw3 * 0.75, 5, 0, 0, 6.2832); ctx.fill(); } });
        ctx.strokeStyle = "rgba(19,35,58,.35)"; ctx.lineWidth = 1; D.rr(ctx, bx3, by3 + melt * bh3 * 0.2, bw3, bh3 * (1 - melt * 0.2), 4); ctx.stroke();
        top = by3 + melt * bh3 * 0.2; probeX = sx + bw3 * 0.15; probeY = top + Math.min(bh3 * 0.5, 30);
        var blab = "bloc " + art + " · " + S.fmt(vol2, 1) + " cm³";
        if (bx3 - 12 - D.tw(ctx, blab, 12, 800) > cx0 + 8) D.T(ctx, blab, bx3 - 10, by3 + bh3 * 0.45, {s:12, w:800, a:"right", c:D.MUT});
        else { D.T(ctx, "bloc " + art, probeX - 10, Math.max(sy0 + 40, by3 - 30), {s:12, w:800, a:"right", c:D.MUT}); D.T(ctx, S.fmt(vol2, 1) + " cm³", probeX - 10, Math.max(sy0 + 55, by3 - 15), {s:12, w:700, a:"right", c:D.MUT}); }
      }
      if (atLim) D.tag(ctx, verb + " : la formule ne s'applique plus", Math.min(Math.max(sx, cx0 + 14 + D.tagW(ctx, verb + " : la formule ne s'applique plus", {s:13}) / 2), cx0 + cw - 14 - D.tagW(ctx, verb + " : la formule ne s'applique plus", {s:13}) / 2), sy0 + 18, {s:13, c:D.RED});
      /* thermomètre numérique, à mi-hauteur, et sa sonde */
      var tw = mob ? 108 : 128, th2 = 74, tx = cx0 + cw - tw - 12, ty = sy0 + sh * 0.42 - th2 / 2;
      D.box(ctx, tx, ty, tw, th2, "#e9edf2", 10);
      D.lcd(ctx, tx + 10, ty + 10, tw - 20, 34, f1(Tn) + " °C", mob ? 17 : 20);
      D.T(ctx, "thermomètre", tx + tw / 2, ty + th2 - 13, {s:11, w:700, c:D.MUT});
      ctx.save(); ctx.strokeStyle = dk ? "#8a97aa" : "#3a3f47"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(tx, ty + th2 * 0.6); ctx.bezierCurveTo(tx - 40, ty + th2 * 0.6, probeX, Math.min(top - 46, ty + th2 * 0.6), probeX, top - 26); ctx.stroke(); ctx.restore();
      ctx.fillStyle = D.lin(ctx, probeX - 3, 0, probeX + 3, 0, [[0, "#7d8796"], [0.5, "#e2e6ec"], [1, "#6c7682"]]); ctx.fillRect(probeX - 2.5, top - 28, 5, probeY - top + 28); D.ball(ctx, probeX, probeY, 3.5, "#8a939e");
      /* ---- graphe T(Q) : une droite par matériau, nommée à son bout avec son ΔT ---- */
      var gy0 = sy0 + sh + 10, gh = H - gy0 - 10; D.card(ctx, cx0, gy0, cw, gh);
      var gl = cx0 + 46, gr2 = cx0 + cw - 14, gt = gy0 + 30, gb = gy0 + gh - 32;
      var ends = keys.map(function(k2){ var M2 = MAT[k2], q2 = Math.min(Q.value, (M2.lim - T0.value) * m.value * M2.c / 1000); return {k:k2, q:Math.max(0, q2), T:Math.min(M2.lim, T0.value + Math.max(0, q2) * 1000 / (m.value * M2.c)), lim:Q.value > q2 + 1e-9, n:M2.n.replace(" (liquide)", "")}; });
      var qmax = axisQ(), ymin = T0.value, ymax = demo.on ? 350 : Math.max(T0.value + 20, nice(Math.max.apply(null, ends.map(function(e2){ return e2.T; })) - ymin) + ymin);
      if (demo.on) ymin = 20;
      function X(v){ return gl + v / qmax * (gr2 - gl); } function Y(v){ return gb - (v - ymin) / (ymax - ymin) * (gb - gt); }
      G.gr = {l:gl, r:gr2, t:gt, b:gb, qmax:qmax, qx:function(px2){ return (px2 - gl) / (gr2 - gl) * qmax; }};
      D.T(ctx, "T (°C)", cx0 + 14, gy0 + 13, {s:11, w:800, a:"left", c:D.INK}); D.T(ctx, "Q (kJ)", gr2, gb + 24, {s:11, w:800, a:"right", c:D.INK});
      D.T(ctx, mob ? "↔ glisse pour choisir Q" : "↔ glisse sur le graphe pour choisir Q", cx0 + cw - 14, gy0 + 13, {s:11, w:700, a:"right", c:D.MUT});
      var stepY = nice((ymax - ymin) / 5), stepX = nice(qmax / 5); D.T(ctx, S.fmt(ymin, 0), gl - 6, Y(ymin), {s:11, w:700, a:"right", c:D.MUT});
      for (var v = Math.ceil((ymin + stepY * 0.5) / stepY) * stepY; v <= ymax + 1e-6; v += stepY){ D.line(ctx, [[gl, Y(v)], [gr2, Y(v)]], "rgba(19,35,58,.07)", 1); D.T(ctx, S.fmt(v, 0), gl - 6, Y(v), {s:11, w:700, a:"right", c:D.MUT}); }
      for (var v2 = 0; v2 <= qmax + 1e-6; v2 += stepX){ if (v2 < qmax - stepX * 0.4) D.T(ctx, S.fmt(v2, 0), X(v2), gb + 12, {s:11, w:700, c:D.MUT}); }
      D.line(ctx, [[gl, gt], [gl, gb], [gr2, gb]], "rgba(19,35,58,.35)", 1.2);
      ctx.save(); ctx.beginPath(); ctx.rect(gl, gt - 4, gr2 - gl, gb - gt + 4); ctx.clip();
      ends.forEach(function(e2){ var on = e2.k === key; ctx.save(); ctx.globalAlpha = on ? 0.3 : 0.55; D.line(ctx, [[X(0), Y(T0.value)], [X(e2.q), Y(e2.T)]], on ? D.RED : LIQ[e2.k] ? "#6f9bd0" : "#9aa3ae", on ? 3 : 1.6, on ? null : [5, 4]); ctx.restore(); });
      D.line(ctx, [[X(0), Y(T0.value)], [X(q), Y(Tn)]], D.RED, 3.2);
      ctx.restore();
      /* étiquettes au bout des droites, écartées pour ne pas se chevaucher */
      var labs = ends.map(function(e2){ return {k:e2.k, x:X(e2.q), y:Y(e2.T), t:e2.n + (e2.lim ? (LIQ[e2.k] ? " : ébullition à " : " : fusion à ") + MAT[e2.k].lim + " °C" : " : +" + S.fmt(e2.T - T0.value, 0) + " °C")}; }).sort(function(a2, b2){ return b2.y - a2.y; }), lastY = 1e9;
      labs.forEach(function(L2){ L2.ly = Math.min(L2.y, lastY - 13); lastY = L2.ly; });
      var over = labs.length ? gt - 6 - labs[labs.length - 1].ly : 0; if (over > 0) labs.forEach(function(L2){ L2.ly += over; });
      labs.forEach(function(L2){ var on = L2.k === key, w2 = D.tw(ctx, L2.t, on ? 12 : 11, 800), xl = Math.min(L2.x + 8, gr2 - w2); if (on && xl < L2.x + 8 && L2.x - 10 - w2 > gl + 4){ xl = L2.x - 10 - w2; L2.ly = L2.y - 2; }
        if (Math.abs(L2.ly - L2.y) > 2) D.line(ctx, [[L2.x + 2, L2.y], [xl - 2, L2.ly]], "rgba(95,107,122,.45)", 1);
        D.T(ctx, L2.t, xl, L2.ly, {s:on ? 12 : 11, w:800, a:"left", c:on ? D.RED : D.MUT, halo:dk ? null : "rgba(255,255,255,.92)"}); });
      D.ball(ctx, X(q), Y(Tn), 5.5, D.RED);
      /* lectures */
      ro.set(0, S.fmt(mc, 1) + " J/K"); ro.set(1, capped ? f1(dTend) + " K, puis " + (LIQ[key] ? "ébullition" : "fusion") : f1(dTend) + " K"); ro.set(2, capped ? M.lim + " °C (" + (LIQ[key] ? "ébullition" : "fusion") + ")" : f1(T0.value + dTend) + " °C");
      if (capped) nt.set(verb.charAt(0).toUpperCase() + verb.slice(1) + " à " + M.lim + " °C, atteint avec Q = " + f1(qL) + " kJ : la chauffe s'arrête là. Au-delà, l'énergie sert au changement d'état et la température reste constante : Q = m·c·ΔT ne s'applique plus.", "warn");
      else nt.set("ΔT = Q / (m·c) = " + th(Q.value * 1000) + " J / " + S.fmt(mc, 1) + " J/K = " + f1(dTend) + " K, donc T = " + S.fmt(T0.value, 0) + " + " + f1(dTend) + " = " + f1(T0.value + dTend) + " °C. Pour doubler l'échauffement, double Q ou divise m (ou c) par 2.", "");
    }
    k.draw(render);
    var lp = k.loop(function(){
      var dt = rt(); st.T += dt; var qe = Math.min(Q.value, qLim(mat.value));
      if (st.q < qe) st.q = Math.min(qe, st.q + Math.max(Q.value, 1) * dt / 3);
      else { st.hold += dt; if (demo.on && st.hold > 2.4){ st.di = (st.di + 1) % SEQ.length; mat.set(SEQ[st.di]); heat(); } }
      render();
    });
    heat(); lp.play();
  }
});

/* <v8 c5-c05-diagramme> */
(function(){
var D = SFA.LX8;
/* refonte vague 8 (31/12/2026) : les molécules se cassent et se recombinent (3D qu'on tourne) pendant qu'une bille monte puis descend la colline d'énergie ; le milieu se réchauffe ou se refroidit */
var EL = {H:["#f1f4f8", 0.27, "#13233a"], C:["#3c4652", 0.40, "#ffffff"], O:["#d63a2f", 0.385, "#ffffff"], N:["#2f5fd0", 0.39, "#ffffff"], Ca:["#5f9e63", 0.66, "#ffffff"], A:["#7a4fc9", 0.44, "#ffffff"], B:["#e08a1e", 0.44, "#ffffff"]};
/* un atome : [élément, position avant (Å), position après (Å)] ; une liaison : [i, j, ordre] ; ax = molécules vues le long de leur axe commun */
function tour(r, x, a){ a *= Math.PI / 180; return [x, -r * Math.cos(a), r * Math.sin(a)]; }
function eau(o, d1, d2){ return [[o[0] + d1[0], o[1] + d1[1], o[2] + d1[2]], [o[0] + d2[0], o[1] + d2[1], o[2] + d2[2]]]; }
var RX = {
  nh3:{nom:"N₂ + 3 H₂ → 2 NH₃", r:"N₂ + 3 H₂", p:"2 NH₃", d:-92, e:230, l:"N–H", an:20, at:[["N", [-0.55, 0, 0], [-1.7, 0, 0]], ["N", [0.55, 0, 0], [1.7, 0, 0]]].concat([12, 132, 252].reduce(function(L, a){ L.push(["H", tour(1.55, -0.37, a), tour(0.94, -1.32, a)], ["H", tour(1.55, 0.37, a), tour(0.94, 1.32, a)]); return L; }, [])), a:[[0, 1, 3], [2, 3, 1], [4, 5, 1], [6, 7, 1]], b:[[0, 2, 1], [0, 4, 1], [0, 6, 1], [1, 3, 1], [1, 5, 1], [1, 7, 1]]},
  ch4:{nom:"CH₄ + 2 O₂ → CO₂ + 2 H₂O", r:"CH₄ + 2 O₂", p:"CO₂ + 2 H₂O", d:-890, e:150, l:"C=O et O–H", an:14, at:[["C", [0, 0, 0], [0, 0, 0]], ["O", [-2.3, 0, 0], [-1.16, 0, 0]], ["O", [-3.5, 0, 0], [-3.45, 0, 0]], ["O", [2.3, 0, 0], [1.16, 0, 0]], ["O", [3.5, 0, 0], [3.45, 0, 0]], ["H", [-0.63, -0.89, 0], [-2.86, -0.76, 0]], ["H", [-0.63, 0.89, 0], [-2.86, 0.76, 0]], ["H", [0.63, 0, -0.89], [2.86, 0, -0.76]], ["H", [0.63, 0, 0.89], [2.86, 0, 0.76]]], a:[[0, 5, 1], [0, 6, 1], [0, 7, 1], [0, 8, 1], [1, 2, 2], [3, 4, 2]], b:[[0, 1, 2], [0, 3, 2], [2, 5, 1], [2, 6, 1], [4, 7, 1], [4, 8, 1]]},
  neu:{nom:"H₃O⁺ + HO⁻ → 2 H₂O", r:"H₃O⁺ + HO⁻", p:"2 H₂O", d:-57, e:15, l:"O–H", an:0, at:[["O", [-1.75, 0, 0], [-1.6, 0, 0]], ["H", [-2.1, 0.46, -0.79], [-1.98, 0.46, -0.77]], ["H", [-2.1, 0.46, 0.79], [-1.98, 0.46, 0.77]], ["H", [-0.78, 0, 0], [0.64, 0, 0]], ["O", [1.75, 0, 0], [1.6, 0, 0]], ["H", [1.99, -0.93, 0], [1.84, -0.93, 0]]], a:[[0, 1, 1], [0, 2, 1], [0, 3, 1], [4, 5, 1]], b:[[0, 1, 1], [0, 2, 1], [4, 3, 1], [4, 5, 1]]},
  no:{nom:"N₂ + O₂ → 2 NO", r:"N₂ + O₂", p:"2 NO", d:180, e:320, l:"N=O", an:0, at:[["N", [-0.55, -1.25, 0], [-1.75, -0.58, 0]], ["N", [0.55, -1.25, 0], [1.75, -0.58, 0]], ["O", [-0.605, 1.25, 0], [-1.75, 0.58, 0]], ["O", [0.605, 1.25, 0], [1.75, 0.58, 0]]], a:[[0, 1, 3], [2, 3, 2]], b:[[0, 2, 2], [1, 3, 2]]},
  caco3:{nom:"CaCO₃ → CaO + CO₂", r:"CaCO₃", p:"CaO + CO₂", d:178, e:200, l:"C=O", an:0, at:[["Ca", [-2.1, 0, 0], [-2.7, 0, 0]], ["O", [-0.25, 0, 0], [-0.85, 0, 0]], ["C", [1.03, 0, 0], [2.1, 0, 0]], ["O", [1.67, -1.11, 0], [2.1, -1.16, 0]], ["O", [1.67, 1.11, 0], [2.1, 1.16, 0]]], a:[[2, 1, 1.5], [2, 3, 1.5], [2, 4, 1.5]], b:[[2, 3, 2], [2, 4, 2]]},
  nh4:{nom:"Dissolution de NH₄NO₃ dans l'eau", r:"NH₄NO₃(s)", p:"NH₄⁺ + NO₃⁻", d:26, e:40, l:"", an:0, ion:1, at:[["N", [-1.5, 0, 0], [-2.5, 0, 0]]].concat([[0.58, 0.58, 0.58], [-0.58, -0.58, 0.58], [0.58, -0.58, -0.58], [-0.58, 0.58, -0.58]].map(function(q){ return ["H", [q[0] - 1.5, q[1], q[2]], [q[0] - 2.5, q[1], q[2]]]; }), [["N", [1.45, 0, 0], [2.5, 0, 0]], ["O", [0.21, 0, 0], [1.26, 0, 0]], ["O", [2.07, -1.07, 0], [3.12, -1.07, 0]], ["O", [2.07, 1.07, 0], [3.12, 1.07, 0]]],
      /* deux molécules d'eau viennent s'intercaler */
      [["O", [-0.5, -2.3, 0], [-0.55, -0.9, 0]], ["H", [-0.9, -3.17, 0], [0.33, -1.25, 0]], ["H", [0.45, -2.45, 0], [-1.1, -1.68, 0]], ["O", [-0.5, 2.3, 0], [-0.55, 0.9, 0]], ["H", [-0.9, 3.17, 0], [0.33, 1.25, 0]], ["H", [0.45, 2.45, 0], [-1.1, 1.68, 0]]]), a:[[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1], [5, 6, 1.5], [5, 7, 1.5], [5, 8, 1.5], [9, 10, 1], [9, 11, 1], [12, 13, 1], [12, 14, 1]]},
  man:{nom:"Réglage manuel : A₂ + B₂ → 2 AB", r:"A₂ + B₂", p:"2 AB", d:-120, e:150, l:"A–B", an:0, at:[["A", [-0.65, -1.3, 0], [-1.8, -0.66, 0]], ["A", [0.65, -1.3, 0], [1.8, -0.66, 0]], ["B", [-0.65, 1.3, 0], [-1.8, 0.66, 0]], ["B", [0.65, 1.3, 0], [1.8, 0.66, 0]]], a:[[0, 1, 1], [2, 3, 1]], b:[[0, 2, 1], [1, 3, 1]]}
};
RX.nh4.b = RX.nh4.a;
/* abscisses du diagramme : palier, sommet, palier */
var XA = 0.15, XS = 0.40, XB = 0.66, X0 = 0.06, X1 = 0.80;
function Ener(x, d, e){ return x < XS ? e * D.ease((x - XA) / (XS - XA)) : d + (e - d) * (1 - D.ease((x - XS) / (XB - XS))); }
function coord(x){ return x < XS ? 0.5 * D.u(x, XA, XS) : 0.5 + 0.5 * D.u(x, XS, XB); }
SFA.sim({
  id: "c5-c05-diagramme", ch: "c05", tag: "Graphe",
  titre: "Diagramme énergétique\u00a0: exothermique ou endothermique\u00a0?",
  resume: "Les molécules se cassent et se recombinent pendant que l'énergie monte puis redescend une colline : énergie d'activation Eₐ, signe de ΔH, milieu qui se réchauffe ou se refroidit.",
  but: "Attrape la bille et fais-la passer la colline : les liaisons se rompent, puis d'autres se forment. Choisis une réaction, ou tire les deux poignées pour régler toi-même le sommet et l'arrivée. Tourne les molécules à la souris ou au doigt.",
  aRetenir: "ΔH = H(produits) − H(réactifs) : c'est l'énergie molaire de réaction (notée E<sub>r</sub> en Première), mesurée à pression constante. ΔH < 0 : réaction exothermique, elle libère de l'énergie et le milieu se réchauffe. ΔH > 0 : réaction endothermique, elle en absorbe et le milieu se refroidit. Pour la réaction inverse, Eₐ(inverse) = Eₐ(directe) − ΔH.",
  piege: "Rompre une liaison COÛTE de l'énergie, en former une en LIBÈRE : le signe de ΔH est le bilan des deux. Exothermique ne veut pas dire « rapide » : c'est Eₐ qui freine le départ. Les ΔH affichés sont des valeurs de tables arrondies ; les Eₐ et le chemin en une seule étape sont des exemples simplifiés.",
  build: function(k, S){
    var c = k.canvas(620, {studio: true}), V = D.view(c, 620), tick = D.clock(), G = {}, TF = 29;
    var st = {x:X0, run:0, T:0, yaw:0.12, tilt:0.24, vy:0, drag:null, px:0, py:0, lib:1, sc:0};
    var KEYS = ["nh3", "ch4", "neu", "no", "caco3", "nh4", "man"];
    var pre = k.select("Réaction", KEYS.map(function(x){ return [x, RX[x].nom]; }), "nh3", function(v){ stop(); charge(v); lance(); });
    var dH = k.slider("Énergie de réaction ΔH", -900, 900, 1, -92, "kJ/mol", function(){ stop(); pre.set("man"); borne(1); st.x = X1; });
    var Ea = k.slider("Énergie d'activation Eₐ", 10, 1000, 1, 230, "kJ/mol", function(){ stop(); pre.set("man"); borne(0); st.x = X1; });
    var inv = k.toggle("Montrer Eₐ de la réaction inverse", false, function(){ var r = st.run || demo.on; stop(); st.run = r ? 1 : 0; });
    k.button("Lancer la réaction", function(){ stop(); lance(); }, true);
    var demo = D.demo(k, start), ro = k.readouts(["ΔH", "Nature de la réaction", "Eₐ directe", "Eₐ inverse", "Le milieu"]), nt = D.note(k);
    function stop(){ if (demo.on && demo.t > 0) st.lib = 1; demo.stop(); st.lib = 1; st.run = 0; }
    function lance(){ st.x = X0; st.run = 1; }
    function charge(v){ dH.set(RX[v].d); Ea.set(RX[v].e); }
    /* le sommet reste au-dessus des deux paliers : on déplace l'autre curseur s'il le faut */
    function borne(w){ var m = Math.max(0, dH.value) + 10; if (Ea.value < m){ if (w) Ea.set(m); else dH.set(Ea.value - 10); } }
    function start(){ pre.set("nh3"); charge("nh3"); inv.set(false); drive(0); }
    /* ---- démo : tout se déduit de t ---- */
    function drive(t){ var b = t >= 14.6, u = b ? t - 14.6 : t, v = b ? "no" : "nh3"; if (pre.value !== v || dH.value !== RX[v].d || Ea.value !== RX[v].e){ pre.set(v); charge(v); }
      st.x = u < 1.2 ? D.lerp(X0, XA, D.ease(u / 1.2)) : u < 5 ? D.lerp(XA, XS, D.u(u, 1.2, 4.6)) : u < 6.8 ? XS : u < 9.8 ? D.lerp(XS, XB, D.u(u, 6.8, 9.4)) : XB; if (u > 9.4) st.x = D.lerp(XB, X1, D.ease(D.u(u, 9.4, 10.2))); st.lib = b ? 1 : D.u(u, 10, 10.4); }
    function titre(t){ return D.titre(t, [[0, "Ça chauffe ou ça refroidit ?", ["N₂ + 3 H₂ → 2 NH₃ : on suit l'énergie, pas à pas", "N₂ + 3 H₂ → 2 NH₃ : on suit l'énergie"]],
        [1.5, [["Il faut d'abord monter", D.VI]], ["rompre des liaisons coûte de l'énergie"]],
        [4.7, [["Au sommet : Eₐ = 230 kJ/mol", D.VI]], ["liaisons à moitié rompues, à moitié formées (Eₐ : exemple)", "liaisons à moitié rompues (Eₐ : exemple)"]],
        [6.8, [["Puis l'énergie redescend", D.OTX]], ["former des liaisons N–H libère de l'énergie"]],
        [10, [["Exothermique : ΔH = −92 kJ/mol", D.RED]], ["arrivée plus basse que le départ : le milieu se réchauffe", "arrivée plus basse : le milieu se réchauffe"]],
        [14.6, "Et si l'arrivée est plus haute ?", ["N₂ + O₂ → 2 NO : même montée, autre fin", "N₂ + O₂ → 2 NO : autre fin"]],
        [16.2, [["Il faut encore monter", D.VI]], ["rompre N≡N et O=O coûte de l'énergie"]],
        [19.3, [["Au sommet : Eₐ = 320 kJ/mol", D.VI]], ["liaisons à moitié rompues, à moitié formées (Eₐ : exemple)", "liaisons à moitié rompues (Eₐ : exemple)"]],
        [21.4, [["L'énergie redescend, mais peu", D.OTX]], ["former deux NO libère moins que ce qu'on a payé", "former 2 NO libère moins que ce qu'on a payé"]],
        [24.4, [["Endothermique : ΔH = +180 kJ/mol", D.BLUE]], ["arrivée plus haute que le départ : le milieu se refroidit", "arrivée plus haute : le milieu se refroidit"]]]); }
    function sg(v, d){ return (v > 0 ? "+" : "") + D.fx(v, d || 0); }
    /* ---- gestes ---- */
    function vise(p){ var g = G.a; if (!g) return ""; var b = Math.hypot(p.x - G.bille[0], p.y - G.bille[1]), e = Math.hypot(p.x - g.X(XS), p.y - g.Y(Ea.value)), d = Math.hypot(p.x - G.px, p.y - g.Y(dH.value));
      if (b < 17) return "bille"; if (Math.min(e, d) < 22) return e < d ? "Ea" : "dH"; if (b < 26) return "bille"; if (p.y > G.dia[1] && p.y < G.dia[3] && p.x > g.L && p.x < g.R && Math.abs(p.y - g.Y(Ener(g.ix(p.x), dH.value, Ea.value))) < 16) return "bille"; return D.inBox(G.mol, p) ? "mol" : ""; }
    c.pointer(function(type, q){ var p = V.pt(q), g = G.a, h; if (!g) return;
      if (type === "move"){ h = vise(p); c.cv.style.cursor = h === "bille" || h === "mol" ? "grab" : h ? "ns-resize" : "default"; return; }
      if (type === "down"){ h = vise(p); if (!h) return; st.drag = h; st.px = p.x; st.py = p.y; if (h !== "mol") stop(); if (h === "Ea" || h === "dH"){ st.gel = [g.lo, g.hi]; pre.set("man"); st.x = X1; } }
      if (type === "down" || type === "drag"){
        if (st.drag === "bille"){ st.run = 0; st.x = D.clamp(g.ix(p.x), X0, 0.86); render(); }
        else if (st.drag === "Ea"){ Ea.set(Math.round(D.clamp(g.iy(p.y), Math.max(0, dH.value) + 10, 1000))); render(); }
        else if (st.drag === "dH"){ dH.set(Math.round(D.clamp(g.iy(p.y), -900, Math.min(900, Ea.value - 10)))); render(); }
        else if (st.drag === "mol" && type === "drag"){ st.yaw += (p.x - st.px) * 0.011; st.tilt = D.clamp(st.tilt + (p.y - st.py) * 0.009, -1.3, 1.3); st.px = p.x; st.py = p.y; render(); } }
      if (type === "up"){ st.drag = null; st.gel = null; } });
    /* ---- molécules en 3D ---- */
    function molecules(ctx, R, q, Rm, col){ var u = D.ease(q), cx = (R[0] + R[2]) / 2, cy = (R[1] + R[3]) / 2, M = R[4], sc, ext = 0, exy = 0, w = (R[2] - R[0]) / 2, h = (R[3] - R[1]) / 2;
      Rm.at.forEach(function(a){ [1, 2].forEach(function(j){ ext = Math.max(ext, Math.abs(a[j][0]) + EL[a[0]][1], 0); exy = Math.max(exy, Math.hypot(a[j][1], a[j][2]) + EL[a[0]][1]); }); }); sc = Math.min(w / (ext + 0.15), h / (exy * 0.98 + 0.1), 62);
      var ya = Rm.an * Math.PI / 180 + st.yaw * 1.0, cyw = Math.cos(ya), syw = Math.sin(ya), ct = Math.cos(st.tilt), stt = Math.sin(st.tilt), vib = 0.05 + 0.10 * Math.exp(-Math.pow((q - 0.5) / 0.2, 2));
      var P = Rm.at.map(function(a, i){ var x = D.lerp(a[1][0], a[2][0], u) + vib * Math.sin(st.T * 5.1 + i * 2.1), y = D.lerp(a[1][1], a[2][1], u) + vib * Math.cos(st.T * 4.3 + i * 1.7), z = D.lerp(a[1][2], a[2][2], u) + vib * Math.sin(st.T * 4.7 + i * 0.9), X = x * cyw + z * syw, Z = z * cyw - x * syw, Y = y * ct - Z * stt, Z2 = Z * ct + y * stt, pr = 1 + Z2 * 0.035; return {e:a[0], X:X, Y:Y, x:cx + X * sc * pr, y:cy + Y * sc * pr, z:Z2, r0:EL[a[0]][1], r:EL[a[0]][1] * sc * pr}; });
      var O = P.map(function(p){ return {z:p.z, p:p}; }), stat = Rm.a === Rm.b;
      function lia(L, al, etat){ if (al <= 0.02) return; L.forEach(function(b){ O.push({z:(P[b[0]].z + P[b[1]].z) / 2 - 0.02, b:b, al:al, et:etat}); }); }
      if (stat) lia(Rm.a, 1, 0); else { var ra = 1 - D.u(q, 0.42, 0.72), rb = D.u(q, 0.28, 0.6); lia(Rm.a, ra, q > 0.12 ? 1 : 0); lia(Rm.b, rb, q < 0.88 ? 2 : 0); }
      O.sort(function(a, b){ return a.z - b.z; });
      O.forEach(function(o){ if (o.b){ var pa = P[o.b[0]], pb = P[o.b[1]], n = o.b[2], L3 = Math.max(0.2, Math.hypot(pa.X - pb.X, pa.Y - pb.Y, pa.z - pb.z)), fa = Math.min(0.48, pa.r0 * 0.86 / L3), fb = Math.min(0.48, pb.r0 * 0.86 / L3), a = {x:D.lerp(pa.x, pb.x, fa), y:D.lerp(pa.y, pb.y, fa)}, b = {x:D.lerp(pb.x, pa.x, fb), y:D.lerp(pb.y, pa.y, fb)}, dx = b.x - a.x, dy = b.y - a.y, L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L, tr = n >= 2 ? Math.round(n) : n > 1 ? 2 : 1, ep = Math.max(2.6, sc * (tr === 1 ? 0.17 : 0.10)), es = sc * 0.19; ctx.save(); ctx.globalAlpha *= o.al;
          for (var j = 0; j < tr; j++){ var of = (j - (tr - 1) / 2) * es, cl = o.et === 1 ? D.VI : o.et === 2 ? D.OTX : "#8b95a3"; D.line(ctx, [[a.x + nx * of, a.y + ny * of], [b.x + nx * of, b.y + ny * of]], cl, ep, o.et || n === 1.5 && j ? [ep * 1.2, ep * 0.8] : null); } ctx.restore(); }
        else { var p = o.p, E = EL[p.e], hc = E[0]; D.raw(ctx, function(){ ctx.save(); ctx.shadowColor = "rgba(10,20,40,.28)"; ctx.shadowBlur = 5; ctx.shadowOffsetY = 2; ctx.fillStyle = D.rad(ctx, p.x - p.r * 0.35, p.y - p.r * 0.4, p.r * 0.05, p.r * 1.1, [[0, D.shade(hc, 0.55)], [0.45, hc], [1, D.shade(hc, p.e === "H" ? -0.22 : -0.4)]]); ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.2832); ctx.fill(); ctx.restore(); ctx.strokeStyle = "rgba(19,35,58,.3)"; ctx.lineWidth = 0.8; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.2832); ctx.stroke(); });
          if (p.r > 8.5) D.raw(ctx, function(){ var s = D.clamp(p.r * 0.95, 12.2, 19); ctx.font = D.font(s, 800); ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillStyle = E[2]; ctx.fillText(p.e, p.x, p.y + 0.5); }); } }); }
    /* ---- dessin ---- */
    function render(){
      var ctx = c.ctx, W = V.begin(), dk = D.dk(ctx), mob = W < 420, on = demo.on, t = demo.t, key = pre.value, Rm = RX[key], d = dH.value, e = Ea.value, x = st.x, q = coord(x), En = Ener(x, d, e), i, fin = q >= 0.999, cw = W - 20, lib = on ? st.lib : 1, cn = d < 0 ? D.RED : d > 0 ? D.BLUE : D.MUT;
      /* ---- bandeau ---- */
      var A, nat = d < 0 ? "Exothermique" : d > 0 ? "Endothermique" : "Ni l'un ni l'autre";
      if (on) A = titre(t);
      else if (fin || st.drag === "Ea" || st.drag === "dH") A = [0, [[nat + " : ΔH = " + sg(d) + " kJ/mol", cn]], d < 0 ? ["arrivée plus basse que le départ : le milieu se réchauffe", "arrivée plus basse : le milieu se réchauffe"] : d > 0 ? ["arrivée plus haute que le départ : le milieu se refroidit", "arrivée plus haute : le milieu se refroidit"] : ["départ et arrivée à la même hauteur : pas de bilan", "départ et arrivée à la même hauteur"]];
      else if (q <= 0.001) A = [0, "Départ : " + Rm.r, ["pousse la bille par-dessus la colline"]];
      else if (Math.abs(q - 0.5) < 0.035) A = [0, [["Au sommet : Eₐ = " + D.fx(e, 0) + " kJ/mol", D.VI]], Rm.ion ? ["les ions se détachent du solide", "les ions se détachent"] : ["liaisons à moitié rompues, à moitié formées", "liaisons à moitié rompues"]];
      else if (q < 0.5) A = [0, [["On monte : " + sg(Math.round(En)) + " kJ/mol", D.VI]], Rm.ion ? ["séparer les ions du solide coûte de l'énergie"] : ["rompre des liaisons coûte de l'énergie"]];
      else A = [0, [["On redescend : " + sg(Math.round(En)) + " kJ/mol", D.OTX]], Rm.ion ? ["l'eau entoure les ions : cela libère de l'énergie", "l'eau entoure les ions : énergie libérée"] : ["former des liaisons " + Rm.l + " libère de l'énergie", "former des liaisons libère de l'énergie"]];
      D.head(ctx, W, A[1], A[2], null, 1);
      /* ---- molécules et milieu ---- */
      var sy = 90, sh = mob ? 218 : 236, tx = W - (mob ? 44 : 56); D.card(ctx, 10, sy, cw, sh);
      /* thermomètre du milieu : il perd ce que le système gagne, et l'inverse (sans échelle) */
      var ref = Math.max(e, Math.abs(d), e - Math.min(0, d) > 0 ? 0 : 1), nv = D.clamp(0.5 - 0.40 * En / ref, 0.06, 0.94), t0 = sy + 34, t1 = sy + sh - 44, tw = mob ? 13 : 15, tl = D.lerp(t1, t0, nv), tm = (t0 + t1) / 2, tc = nv > 0.505 ? D.RED : nv < 0.495 ? D.BLUE : D.MUT;
      D.raw(ctx, function(){ var cN = D.nt(ctx, tc); D.rr(ctx, tx - tw / 2, t0 - 8, tw, t1 - t0 + 18, tw / 2); ctx.fillStyle = dk ? "#111a29" : "#f4f6f9"; ctx.fill(); ctx.strokeStyle = dk ? "rgba(150,180,230,.45)" : "rgba(91,110,134,.55)"; ctx.lineWidth = 1.4; ctx.stroke(); D.disc(ctx, tx, t1 + 13, tw * 0.86, cN); ctx.fillStyle = cN; D.rr(ctx, tx - tw / 2 + 4, tl, tw - 8, t1 + 10 - tl, 2); ctx.fill(); D.disc(ctx, tx - tw * 0.25, t1 + 10, tw * 0.2, "rgba(255,255,255,.55)"); });
      D.line(ctx, [[tx - tw / 2 - 7, tm], [tx - tw / 2 - 1, tm]], D.MUT, 2); D.line(ctx, [[tx + tw / 2 + 1, tm], [tx + tw / 2 + 7, tm]], D.MUT, 2);
      D.T(ctx, "milieu", tx, sy + 15, {s:mob ? 12.6 : 13.5, w:800, c:tc});
      var mL = 18, mR = tx - (mob ? 36 : 56), mT = sy + (mob ? 30 : 26), mB = sy + sh - 28; G.mol = [mL, sy + 4, mR + 6, sy + sh - 4];
      molecules(ctx, [mL, mT, mR, mB], q, Rm);
      /* énergie échangée avec le milieu : vers les molécules à la montée, vers le milieu à la descente */
      var sens = q > 0.02 && q < 0.49 ? -1 : q > 0.51 && q < 0.98 ? 1 : 0, fx0 = mR + 2, fx1 = tx - tw / 2 - 6; if (sens) for (i = 0; i < 3; i++){ var v = (st.T * 0.9 + i / 3) % 1, yy = tm - 24 + 24 * i, xa = sens < 0 ? D.lerp(fx1, fx0 - 8, v) : D.lerp(fx0 - 8, fx1, v); ctx.save(); ctx.globalAlpha = Math.sin(Math.PI * v) * 0.95; D.arrow(ctx, xa - sens * 11, yy, xa + sens * 10, yy, sens < 0 ? D.VI : D.OTX, 3.8, 12); ctx.restore(); }
      var lm = q <= 0.001 ? Rm.r : fin ? Rm.p : sens < 0 ? (Rm.ion ? "énergie reçue" : "liaisons qui se rompent") : sens > 0 ? (Rm.ion ? "énergie libérée" : "liaisons qui se forment") : "état de transition", ec = q <= 0.001 || fin ? D.INK : sens < 0 ? D.VI : sens > 0 ? D.OTX : D.INK;
      D.fit(ctx, [lm], (mL + mR) / 2, sy + sh - 16, mR - mL, {s:mob ? 14 : 15.5, w:800, c:ec}); D.fit(ctx, [Rm.nom.replace("Réglage manuel : ", ""), Rm.r], 24, sy + 15, tx - 60, {s:mob ? 12.6 : 13.5, w:800, c:D.MUT, a:"left"});
      /* ---- colline d'énergie ---- */
      var gy = sy + sh + 8, gh = 610 - gy; D.card(ctx, 10, gy, cw, gh); G.dia = [10, gy, W - 10, gy + gh];
      var lo = Math.min(0, d), hi = e; if (st.gel){ lo = Math.min(st.gel[0], lo); hi = Math.max(st.gel[1], hi); }
      var gL = mob ? 55 : 60, gR = W - 22, gT = gy + 44, gB = gy + gh - 50, a = G.a = {L:gL, R:gR, lo:lo, hi:hi}; a.X = function(z){ return gL + z * (gR - gL); }; a.ix = function(p){ return (p - gL) / (gR - gL); }; a.Y = function(z){ return gB - (z - lo) / (hi - lo) * (gB - gT); }; a.iy = function(p){ return lo + (gB - p) / (gB - gT) * (hi - lo); };
      var C = [], fond = gy + gh - 12; for (i = 0; i <= 120; i++) C.push([a.X(i / 120), a.Y(Ener(i / 120, d, e))]);
      ctx.save(); ctx.beginPath(); ctx.moveTo(gL, fond); C.forEach(function(z){ ctx.lineTo(z[0], z[1]); }); ctx.lineTo(gR, fond); ctx.closePath(); ctx.fillStyle = D.lin(ctx, 0, gT, 0, fond, [[0, D.rgba("#1a5fa8", 0.20)], [1, D.rgba("#1a5fa8", 0.05)]]); ctx.fill(); ctx.restore();
      D.raw(ctx, function(){ var ax = dk ? "#8a97aa" : "#5f6b7a"; D.line(ctx, [[gL, gy + 32], [gL, fond]], ax, 1.4); ctx.fillStyle = ax; ctx.beginPath(); ctx.moveTo(gL, gy + 25); ctx.lineTo(gL - 4.5, gy + 34); ctx.lineTo(gL + 4.5, gy + 34); ctx.closePath(); ctx.fill(); });
      D.T(ctx, "énergie (kJ/mol)", 22, gy + 15, {s:13, w:800, a:"left"});
      /* niveaux : départ, sommet, arrivée */
      var y0 = a.Y(0), ye = a.Y(e), yd = a.Y(d), xd = a.X(0.945); G.px = a.X(0.885); D.line(ctx, [[gL, y0], [gR, y0]], D.MUT, 1.5, [5, 4]); D.line(ctx, [[gL, ye], [inv.value ? gR : a.X(XS), ye]], D.VI, 1.5, [5, 4]);
      D.line(ctx, C, D.INK, 3.4);
      D.T(ctx, "0", gL - 7, Math.max(y0, ye + 14), {s:13, w:800, c:D.MUT, a:"right"}); var peak = !on || (t > 4.6 && t < 14.6) || t > 19.2; D.T(ctx, peak ? D.fx(e, 0) : "?", gL - 7, ye, {s:13, w:800, c:D.VI, a:"right"});
      /* flèche Eₐ, dans la colline */
      var gap = Math.abs(yd - y0), yL, bille = x > 0.68 ? 26 : 0; if (d < 0) yL = gap > 24 + bille + 12 && !inv.value ? D.lerp(y0, yd - bille, 0.5) : yd + 36; else yL = gap > 58 ? (yd + 24 + y0) / 2 + 4 : y0 + 16 + (gap < 14 ? 16 : 0);
      var hE = [0.36, 0.2, 0.52].filter(function(z){ return d <= 0 || Math.abs(D.lerp(y0, ye, z) - yL) > 21; })[0] || 0.36;
      var xs = a.X(XS); if (peak){ D.arrow(ctx, xs, y0, xs, ye + 9, D.VI, 2.8, 10); if (y0 - ye > 72) D.T(ctx, "Eₐ", xs + 8, D.lerp(y0, ye, hE), {s:mob ? 16 : 18, w:800, c:D.VI, a:"left", halo:true}); else D.T(ctx, "Eₐ", xs, y0 + 15, {s:16, w:800, c:D.VI, halo:true}); }
      /* espèces */
      var es = {s:mob ? 13 : 14.5, w:800, c:D.INK, halo:true}; D.fit(ctx, [Rm.r], a.X(0.012), y0 + 15, a.X(0.33) - a.X(0), {s:es.s, w:800, a:"left"}); var bout = fin;
      if (bout) D.fit(ctx, [Rm.p], a.X(0.655), yd + 19, a.X(0.93) - a.X(0.655), {s:es.s, w:800, a:"left"});
      /* flèche ΔH, entre le départ et l'arrivée */
      if (lib > 0 && bout){ ctx.save(); ctx.globalAlpha = on && t >= 14.6 ? D.u(t, 24.4, 24.8) : lib; if (gap > 5) D.arrow(ctx, xd, y0, xd, yd - (yd > y0 ? 2 : -2), cn, 3.2, Math.min(11, gap * 0.7));
        var L = ["ΔH = " + sg(d) + " kJ/mol", "ΔH = " + sg(d), "ΔH"], sL = mob ? 14 : 17;
        var xl = d < 0 && yL > yd ? gR - 2 : xd - 9, lib0 = a.X(0.42); for (i = 48; i < 84; i++) if (a.Y(Ener(i / 100, d, e)) < yL - 14) lib0 = d < 0 && yL > y0 && yL < yd ? a.X(i / 100) + 8 : lib0; D.fit(ctx, L, xl, yL, xl - lib0 - 4, {s:sL, w:800, c:cn, a:"right", halo:true}); ctx.restore(); }
      /* Eₐ de la réaction inverse */
      if (inv.value){ var xi = a.X(0.76); D.arrow(ctx, xi, yd, xi, ye + 1, D.GREEN, 2.6, 10); if (yd - ye > 62){ D.fit(ctx, ["Eₐ inverse", "Eₐ inv."], xi + 8, ye + 13, gR - xi - 10, {s:13, w:800, c:D.GREEN, a:"left", halo:true}); D.T(ctx, fin ? D.fx(e - d, 0) : "?", xi + 8, ye + 29, {s:13, w:800, c:D.GREEN, a:"left", halo:true}); } else D.T(ctx, "Eₐ inverse : " + (fin ? D.fx(e - d, 0) : "?"), a.X(0.73), gy + 16, {s:13, w:800, c:D.GREEN, a:"right"}); }
      /* poignées et bille */
      D.dot(ctx, xs, ye, D.VI, 6); D.dot(ctx, G.px, yd, cn, 6); if (!on && !st.drag){ D.appel(ctx, xs, ye, 7, D.VI, st.T); D.appel(ctx, G.px, yd, 7, cn, st.T + 0.4); }
      var pe = (a.Y(Ener(x + 0.004, d, e)) - a.Y(Ener(x - 0.004, d, e))) / (a.X(0.008) - a.X(0)), nn = Math.hypot(1, pe), rb = mob ? 11 : 12.5, bx = a.X(x) + pe / nn * (rb + 1), byy = a.Y(En) - 1 / nn * (rb + 1); G.bille = [bx, byy];
      D.raw(ctx, function(){ ctx.save(); ctx.shadowColor = "rgba(10,20,40,.35)"; ctx.shadowBlur = 6; ctx.shadowOffsetY = 2; ctx.fillStyle = D.rad(ctx, bx - rb * 0.35, byy - rb * 0.4, 1, rb * 1.1, [[0, "#ffe2ae"], [0.45, "#f0a63a"], [1, "#b8660a"]]); ctx.beginPath(); ctx.arc(bx, byy, rb, 0, 6.2832); ctx.fill(); ctx.restore(); });
      if (!on && !st.run && st.drag !== "bille") D.appel(ctx, bx, byy, rb + 1, D.ORANGE, st.T);
      V.end();
      /* ---- cases et note ---- */
      var c1 = on ? t < 10 || t >= 14.6 && t < 24.4 : !fin, c2 = on && !peak;
      ro.set(0, c1 ? "?" : sg(d) + " kJ/mol"); ro.set(1, c1 ? "?" : nat.toLowerCase()); ro.set(2, c2 ? "?" : D.fx(e, 0) + " kJ/mol"); ro.set(3, c1 ? "?" : D.fx(e - d, 0) + " kJ/mol"); ro.set(4, c1 ? "?" : d < 0 ? "se réchauffe" : d > 0 ? "se refroidit" : "ne change pas");
      var ex = key === "man" ? " Réaction imaginaire : tu choisis les deux valeurs." : key === "ch4" ? " Pour 1 mol de CH₄, eau liquide." : key === "caco3" ? " Un seul motif du solide est dessiné ; les ions Ca²⁺ et O²⁻ se touchent, sans liaison dessinée." : key === "nh4" ? " Une seule paire d'ions et deux molécules d'eau sont dessinées." : key === "no" ? " Pour 2 mol de NO formées." : key === "nh3" ? " Pour 2 mol de NH₃ formées." : " Pour 1 mol de H₃O⁺, en solution aqueuse.", val = key === "man" ? "" : " ΔH : valeur de table arrondie ; Eₐ : valeur d'exemple, chemin simplifié en une étape.";
      if (c1) nt((q <= 0.001 ? "Pousse la bille : les molécules réagissent en même temps qu'elle avance." : Math.abs(q - 0.5) < 0.035 ? (Rm.ion ? "Au sommet, les ions sont détachés du solide." : "Au sommet, les anciennes liaisons (violet) sont à moitié rompues et les nouvelles (orange) à moitié formées.") : q < 0.5 ? (Rm.ion ? "Séparer les ions du solide coûte de l'énergie." : "Violet : liaisons qui se rompent, il faut fournir de l'énergie.") : Rm.ion ? "L'eau entoure les ions : de l'énergie est libérée." : "Orange : liaisons qui se forment, de l'énergie est libérée.") + " Thermomètre du milieu : sans échelle." + ex + val);
      else if (d < 0) nt("Les produits sont plus bas que les réactifs : former les liaisons libère " + D.fx(-d, 0) + " kJ/mol de plus que ce qu'a coûté la montée. Réaction inverse : Eₐ = " + D.fx(e, 0) + " + " + D.fx(-d, 0) + " = " + D.fx(e - d, 0) + " kJ/mol." + ex + val);
      else if (d > 0) nt("Les produits sont plus hauts que les réactifs : la descente ne rembourse que " + D.fx(e - d, 0) + " des " + D.fx(e, 0) + " kJ/mol dépensés à la montée ; le milieu fournit les " + D.fx(d, 0) + " kJ/mol qui manquent." + ex + val);
      else nt("ΔH = 0 : la descente rend exactement ce qu'a coûté la montée, le milieu ne se réchauffe pas et ne se refroidit pas." + ex);
    }
    start(); k.draw(render);
    k.loop(function(){ var dt = tick(); st.T += dt; if (st.drag !== "mol") st.yaw += dt * 0.16 * Math.cos(st.T * 0.5);
      if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); }
      else if (st.run){ var v = st.x < XA ? 0.12 : Math.abs(st.x - XS) < 0.008 ? 0.02 : st.x < XS ? 0.09 : 0.13; st.x = Math.min(X1, st.x + v * dt); if (st.x >= X1) st.run = 0; }
      render(); }).play();
  }
});
})();
/* </v8 c5-c05-diagramme> */

/* <v8 c5-c05-melange> */
(function(){
var D = SFA.LX8;
/* refonte vague 8 (31/12/2026) : on verse l'eau chaude (ou on plonge un bloc de métal) dans l'eau froide d'un calorimètre ; les deux températures se rejoignent, et les deux rectangles (m·c × ΔT) montrent la même énergie */
var CE = 4.18, MCOL = {al:"#b9c2cc", fe:"#7c7f86", cu:"#c8743a", pb:"#6f7682", x:"#8d94a0"}, RHO = {al:2.70, fe:7.87, cu:8.96, pb:11.3},
  DE = {eau:"d'eau", al:"d'aluminium", fe:"de fer", cu:"de cuivre", pb:"de plomb"}, SEUL = {al:"aluminium", fe:"fer", cu:"cuivre", pb:"plomb"}, ART = {al:"de l'aluminium", fe:"du fer", cu:"du cuivre", pb:"du plomb"}, INC = ["fe", "pb", "al", "cu"];
/* étapes de l'expérience (s réelles) : on soulève, on verse, on repose, fin ; et temps affiché sur le graphe */
var P0 = 1.0, P1 = 1.8, P2 = 3.0, P3 = 4.0, TE = 8.0, TAU = 9, S0 = 12;
function chrono(te){ return te < P0 ? 8 * te / P0 : te < P1 ? 8 + 3 * (te - P0) / (P1 - P0) : te < P2 ? 11 + 4 * (te - P1) / (P2 - P1) : 15 + 45 * D.u(te, P2, TE); }
function avance(s){ return s <= S0 ? 0 : Math.min(1, (1 - Math.exp(-(s - S0) / TAU)) / (1 - Math.exp(-(60 - S0) / TAU))); }
function tcol(T){ var L = [[0, "#1a62c4"], [34, "#5f62c8"], [60, "#bd4f86"], [100, "#d8321f"]], i = 0; while (i < 2 && T > L[i + 1][0]) i++; return D.mix(L[i][1], L[i + 1][1], (T - L[i][0]) / (L[i + 1][0] - L[i][0])); }
/* polygones : partie sous l'horizontale y = v, et aire */
function sous(P, v){ var o = []; P.forEach(function(a, i){ var b = P[(i + 1) % P.length], ia = a[1] >= v, ib = b[1] >= v; if (ia) o.push(a); if (ia !== ib){ var u = (v - a[1]) / (b[1] - a[1]); o.push([a[0] + (b[0] - a[0]) * u, v]); } }); return o; }
function aire(P){ var s = 0; P.forEach(function(a, i){ var b = P[(i + 1) % P.length]; s += a[0] * b[1] - b[0] * a[1]; }); return Math.abs(s) / 2; }
function boite(sx, sy, th, w, h){ var c = Math.cos(th), s = Math.sin(th); return [[0, 0], [w, 0], [w, h], [0, h]].map(function(q){ return [sx + q[0] * c + q[1] * s, sy - q[0] * s + q[1] * c]; }); }
function trace(ctx, P){ ctx.beginPath(); P.forEach(function(q, i){ if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.closePath(); }
SFA.sim({
  id: "c5-c05-melange", ch: "c05", tag: "Expérience virtuelle",
  titre: "Eau chaude dans l'eau froide\u00a0: quelle température finale\u00a0?",
  resume: "On verse de l'eau chaude (ou on plonge un bloc de métal) dans un calorimètre : les deux températures se rejoignent, l'énergie cédée est égale à l'énergie reçue. Retrouve aussi la capacité thermique d'un métal inconnu.",
  but: "Regarde les deux températures se rejoindre. Change les masses, attrape les deux points du graphe pour régler les températures de départ, clique sur le bécher ou sur le bloc pour recommencer. Avec le métal inconnu, retrouve sa capacité thermique massique c.",
  aRetenir: "Dans un calorimètre qui isole bien, l'énergie cédée par le corps chaud est égale à l'énergie reçue par le corps froid : m₁c₁(T₁ − T<sub>f</sub>) = m₂c₂(T<sub>f</sub> − T₂). On en tire T<sub>f</sub> = (m₁c₁T₁ + m₂c₂T₂) / (m₁c₁ + m₂c₂), ou c₁ si on mesure T<sub>f</sub>. Entre deux masses d'eau, c'est la moyenne des températures pondérée par les masses.",
  piege: "T<sub>f</sub> n'est pas la moyenne simple de T₁ et T₂, sauf si m₁c₁ = m₂c₂. Le calorimètre chauffe lui aussi : il reçoit C(T<sub>f</sub> − T₂), et l'oublier fausse c₁. Modèle sans pertes vers l'extérieur ; capacités thermiques massiques arrondies, en J/(g·K).",
  build: function(k, S){
    var MAT = C5.MAT, c = k.canvas(620, {studio: true}), V = D.view(c, 620), tick = D.clock(), G = {}, TF = 30;
    var st = {te:0, en:1, moy:1, T:0, ph:0, pc:0, drag:0, inc:0, vu:false, wake:9};
    var hot = k.select("Corps chaud", [["eau", "Eau chaude (c = 4,18 J/(g·K))"]].concat(["al", "fe", "cu", "pb"].map(function(x){ return [x, "Bloc " + DE[x] + " (c = " + D.nz(MAT[x].c, 3) + " J/(g·K))"]; })).concat([["x", "Bloc d'un métal inconnu"]]), "eau", function(){ stop(); st.vu = false; st.te = 0; });
    var m1 = k.slider("Masse du corps chaud", 20, 400, 10, 100, "g", fin), T1 = k.slider("Température du corps chaud", 50, 100, 1, 80, "°C", fin);
    var m2 = k.slider("Masse d'eau froide", 50, 400, 10, 200, "g", fin), T2 = k.slider("Température de l'eau froide", 5, 40, 1, 20, "°C", fin);
    var cal = k.toggle("Compter le calorimètre (C = 50 J/K)", false, fin);
    k.button("Refaire l'expérience", function(){ stop(); st.te = 0; }, true);
    var b1 = k.button("Montrer le calcul de c", function(){ stop(); hot.set("x"); st.te = TE; st.vu = true; }), b2 = k.button("Changer de métal inconnu", function(){ stop(); hot.set("x"); st.inc = (st.inc + 1) % INC.length; st.vu = false; st.te = 0; });
    var demo = D.demo(k, start), ro = k.readouts(["Température finale", "c du corps chaud", "Énergie cédée", "Énergie reçue"]), nt = D.note(k);
    function stop(){ demo.stop(); st.en = 1; st.moy = 1; st.wake = 9; }
    function fin(){ stop(); st.te = TE; }
    function start(){ hot.set("eau"); m1.set(100); T1.set(80); m2.set(200); T2.set(20); cal.set(false); st.vu = false; drive(0); }
    /* ---- démo : tout se déduit de t ---- */
    function drive(t){ var b = t >= 18.6; hot.set(b ? "cu" : "eau"); st.te = b ? D.clamp((t - 18.8) * TE / 6.6, 0, TE) : D.clamp(t - 0.4, 0, TE); st.en = b ? D.u(t, 25.4, 25.8) : D.u(t, 13.2, 13.7); st.moy = b ? 0 : Math.min(D.u(t, 8.4, 8.9), 1 - D.u(t, 13, 13.4)); }
    function modele(){ var key = hot.value === "x" ? INC[st.inc] : hot.value, c1 = MAT[key].c, C = cal.value ? 50 : 0, a = m1.value * c1, b = m2.value * CE + C, Tf = (a * T1.value + b * T2.value) / (a + b); if (hot.value === "x") Tf = +Tf.toFixed(2);   /* métal inconnu : on calcule avec la température lue au centième */ return {key:key, x:hot.value === "x", eau:hot.value === "eau", c1:c1, C:C, a:a, b:b, Tf:Tf, Q:b * (Tf - T2.value), moy:(T1.value + T2.value) / 2}; }
    function nm(M){ return M.eau ? "eau chaude" : "bloc"; }
    function titre(t, M){ var f1 = function(v){ return D.fx(v, 1); };
      return D.titre(t, [[0, "80 °C et 20 °C : ça donne quoi ?", ["100 g d'eau chaude dans 200 g d'eau froide", "100 g chaude, 200 g froide"]],
        [1.5, "On verse l'eau chaude", ["le calorimètre l'isole de l'extérieur", "le calorimètre isole"]],
        [3.7, "L'une baisse, l'autre monte", ["l'eau chaude cède de l'énergie à l'eau froide", "la chaude cède de l'énergie à la froide"]],
        [8.4, [["Mélange : 40 °C, pas 50 °C", D.GREEN]], ["l'eau froide pèse deux fois plus : elle compte double", "l'eau froide, deux fois plus lourde, compte double"]],
        [13.2, "Énergie cédée = énergie reçue", ["100 g perdent 40 °C, 200 g gagnent 20 °C : 16 720 J", "100 g : −40 °C ; 200 g : +20 °C ; 16 720 J"]],
        [18.6, "Et avec 100 g de cuivre à 80 °C ?", ["même masse, même température de départ", "même masse, même température"]],
        [20.6, "On plonge le bloc", ["dans 200 g d'eau à 20 °C, comme avant", "dans 200 g d'eau à 20 °C"]],
        [25.4, [["Cuivre : 22,6 °C seulement", D.GREEN]], ["c = 0,385 J/(g·K), onze fois moins que l'eau", "c est onze fois plus petit que pour l'eau"]]]); }
    /* ---- gestes ---- */
    c.pointer(function(type, q){ var p = V.pt(q), g = G.a; st.wake = 9; if (!g) return;
      var d1 = Math.hypot(p.x - g.X(0), p.y - g.Y(T1.value)), d2 = Math.hypot(p.x - g.X(0), p.y - g.Y(T2.value)), h = Math.min(d1, d2) < 24 ? (d1 < d2 ? 1 : 2) : 0, o = D.inBox(G.obj, p, 6) || D.inBox(G.cal, p);
      if (type === "move"){ c.cv.style.cursor = h ? "ns-resize" : o ? "pointer" : "default"; return; }
      if (type === "down"){ if (h){ fin(); st.drag = h; } else if (o){ stop(); st.te = 0; } }
      if ((type === "down" || type === "drag") && st.drag){ var v = Math.round(g.iy(p.y)); (st.drag === 1 ? T1 : T2).set(v); render(); }
      if (type === "up") st.drag = 0; });
    /* ---- dessin ---- */
    function vase(ctx, dx, dy, dw, dh, w){ var dk = D.dk(ctx); D.raw(ctx, function(){
        ctx.save(); ctx.fillStyle = D.rad(ctx, 0, 0, 0, 1, [[0, dk ? "rgba(0,0,0,.45)" : "rgba(15,20,30,.22)"], [1, "rgba(15,20,30,0)"]]); ctx.translate(dx + dw / 2, dy + dh + 1); ctx.scale(dw * 0.58, 7); ctx.beginPath(); ctx.arc(0, 0, 1, 0, 6.2832); ctx.fill(); ctx.restore();
        D.rr(ctx, dx, dy, dw, dh, 15); ctx.fillStyle = D.lin(ctx, dx, 0, dx + dw, 0, dk ? [[0, "#33415a"], [0.4, "#455672"], [1, "#263248"]] : [[0, "#c3cbd5"], [0.42, "#f1f4f7"], [1, "#b0b9c5"]]); ctx.fill(); ctx.strokeStyle = dk ? "rgba(160,190,235,.35)" : "rgba(19,35,58,.32)"; ctx.lineWidth = 1.2; ctx.stroke();
        D.rr(ctx, dx + w - 5, dy + 3, dw - 2 * w + 10, dh - w + 2, 11); ctx.fillStyle = dk ? "#111a29" : "#ffffff"; ctx.fill(); ctx.strokeStyle = dk ? "rgba(150,180,230,.25)" : "rgba(91,110,134,.35)"; ctx.lineWidth = 1; ctx.stroke(); }); }
    function verre(ctx, P, col){ ctx.save(); ctx.strokeStyle = "#7d93ad"; ctx.lineWidth = 2.4; ctx.lineJoin = "round"; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(P[0][0], P[0][1]); ctx.lineTo(P[3][0], P[3][1]); ctx.lineTo(P[2][0], P[2][1]); ctx.lineTo(P[1][0], P[1][1]); ctx.stroke(); var f = function(a, b, u){ return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]; }; ctx.lineWidth = 1.4; for (var i = 1; i < 6; i++){ var g0 = f(P[3], P[0], i * 0.145), g1 = f(P[2], P[1], i * 0.145), g2 = f(g0, g1, i % 2 ? 0.16 : 0.26); ctx.beginPath(); ctx.moveTo(g0[0], g0[1]); ctx.lineTo(g2[0], g2[1]); ctx.stroke(); } ctx.globalAlpha *= 0.5; var a0 = f(P[1], P[0], 0.14), a1 = f(P[2], P[3], 0.14); ctx.strokeStyle = "rgba(255,255,255,.95)"; ctx.lineWidth = 3; ctx.beginPath(); var q0 = f(a0, a1, 0.12), q1 = f(a0, a1, 0.8); ctx.moveTo(q0[0], q0[1]); ctx.lineTo(q1[0], q1[1]); ctx.stroke(); ctx.restore(); }
    function bloc(ctx, x, y, s, col, T){ var d = s * 0.26, h = 0.62 * D.clamp((T - 20) / 80, 0, 1), F = [[[x - s / 2, y], [x + s / 2, y], [x + s / 2, y + s], [x - s / 2, y + s]], [[x - s / 2, y], [x - s / 2 + d, y - d], [x + s / 2 + d, y - d], [x + s / 2, y]], [[x + s / 2, y], [x + s / 2 + d, y - d], [x + s / 2 + d, y + s - d], [x + s / 2, y + s]]], m = D.mix(col, "#e0381c", h);
      D.raw(ctx, function(){ F.forEach(function(P, i){ trace(ctx, P); ctx.fillStyle = i === 0 ? D.lin(ctx, x - s / 2, y, x + s / 2, y + s, [[0, D.shade(m, 0.28)], [0.5, m], [1, D.shade(m, -0.2)]]) : D.shade(m, i === 1 ? 0.42 : -0.34); ctx.fill(); ctx.strokeStyle = "rgba(19,35,58,.28)"; ctx.lineWidth = 0.8; ctx.stroke(); }); }); }
    function point(ctx, x, y, r, col){ D.disc(ctx, x, y, r, col); }
    function render(){
      var ctx = c.ctx, W = V.begin(), dk = D.dk(ctx), mob = W < 420, M = modele(), on = demo.on, t = demo.t, te = st.te, s = chrono(te), f = avance(s), fini = te >= TE - 1e-6, Th = T1.value + (M.Tf - T1.value) * f, Tc = T2.value + (M.Tf - T2.value) * f, i, dT = (Th - Tc) / (T1.value - T2.value), dc = M.x ? 2 : 1;
      var hc = tcol(Th), cc = tcol(Tc), ft = function(v){ return D.fx(v, dc) + " °C"; };
      /* ---- bandeau ---- */
      var A, sgn = D.sg(M.Tf, dc), Tr = +M.Tf.toFixed(2), Q2 = M.b * (Tr - T2.value), cx1 = Q2 / (m1.value * (T1.value - Tr)), flou = Tr - T2.value < 0.3;
      if (on) A = titre(t, M);
      else if (!fini) A = [0, [["chaud " + ft(Th), D.RED], ["   "], ["froid " + ft(Tc), D.BLUE]], [(M.eau ? "l'eau chaude" : "le bloc") + " cède de l'énergie à l'eau froide", "le chaud cède de l'énergie au froid"]];
      else if (M.x && st.vu) A = flou ? [0, "Écart trop petit pour conclure", ["l'eau gagne moins de 0,3 °C : prends plus de métal", "prends plus de métal, moins d'eau"]] : [0, [["c ≈ " + D.fx(cx1, 2) + " J/(g·K) : " + ART[M.key], D.GREEN]], ["c = " + D.fx(Q2, 0) + " J / (" + m1.value + " g × " + D.fx(T1.value - Tr, 2) + " °C)", D.fx(Q2, 0) + " / (" + m1.value + " × " + D.fx(T1.value - Tr, 2) + ")"]];
      else if (M.x) A = [0, "Température finale" + sgn + ft(M.Tf), ["énergie cédée = énergie reçue : tires-en c, puis le métal", "énergie cédée = énergie reçue : que vaut c ?"]];
      else A = [0, [["Température finale" + sgn + ft(M.Tf), D.GREEN]], M.eau && !M.C ? ["(" + m1.value + " × " + T1.value + " + " + m2.value + " × " + T2.value + ") / " + (m1.value + m2.value) + sgn + D.fx(M.Tf, 1)] : ["m·c : " + D.nz(M.a, 1) + " J/K pour le chaud, " + D.fx(M.b, 0) + " J/K pour le froid", "m·c : " + D.nz(M.a, 1) + " contre " + D.fx(M.b, 0) + " J/K"]];
      D.head(ctx, W, A[1], A[2], null, 1, A[3]);
      /* ---- montage ---- */
      var sy = 90, sh = 290, cw = W - 20, by = sy + sh - 22; D.card(ctx, 10, sy, cw, sh);
      D.raw(ctx, function(){ ctx.fillStyle = dk ? "rgba(140,160,190,.10)" : D.lin(ctx, 0, by, 0, sy + sh, [[0, "#e3e8ee"], [1, "#f3f5f8"]]); D.rr(ctx, 11, by, cw - 2, sy + sh - by - 1, 11); ctx.fill(); ctx.fillRect(11, by, cw - 2, 10); });
      var dw = D.clamp(cw * (mob ? 0.47 : 0.52), 146, 286), dh = 168, dx = 10 + (mob ? 13 : cw * 0.05), dy = by - dh, wl = mob ? 14 : 18, ly = dy - 13, ix = dx + wl, iw = dw - 2 * wl, iy = dy + 6, ih = dh - wl - 8, ib = iy + ih; G.cal = [dx, ly - 10, dx + dw, by];
      var pcm = mob ? 12.5 : 14.5, cote = M.eau ? 0 : D.clamp(Math.pow(m1.value / RHO[M.key], 1 / 3) * pcm, 16, 72), ox = dx + dw * 0.42, ow = Math.max(mob ? 44 : 54, cote * 1.26 + 12);
      var bw = mob ? 66 : 76, bh = mob ? 90 : 96, rx = mob ? W - 24 - bw - 14 : 10 + cw * 0.8 - bw / 2, lv1 = 0.72 * m1.value / Math.max(150, m1.value), V0 = lv1 * bw * bh;
      /* volume dans le vase : l'eau froide, puis l'eau versée ou le bloc immergé */
      var tot = m2.value + (M.eau ? m1.value : m1.value / RHO[M.key]), cap = Math.max(420, tot) / 0.84, verse = 0, B = null, sp = null, niv, zb = 0;
      vase(ctx, dx, dy, dw, dh, wl);
      if (M.eau){ var th0 = 0, z1 = 1.55, z0 = 0, z; for (i = 0; i < 18; i++){ z = (z0 + z1) / 2; if (aire(sous(boite(0, 0, z, bw, bh), 0)) > V0) z0 = z; else z1 = z; } th0 = Math.max(0, z0 - 0.03);
        var u1 = D.ease(D.u(te, P0, P1)), u2 = D.u(te, P1, P2), u3 = D.ease(D.u(te, P2 + 0.12, P3)), hy = ly - 46, ry = by - bh, sx, syy, th;
        if (te <= P1){ sx = D.lerp(rx, ox + 4, u1); syy = D.lerp(ry, hy, D.ease(Math.min(1, u1 * 1.3))); th = th0 * u1 * u1; } else if (te <= P2){ sx = ox + 4; syy = D.lerp(hy, ly - 14, u2); th = D.lerp(th0, 1.62, u2); } else { sx = D.lerp(ox + 4, rx, u3); syy = D.lerp(ly - 14, ry, u3 * u3) - 12 * Math.sin(Math.PI * u3); th = 1.62 * (1 - D.ease(Math.min(1, u3 * 1.25))); }
        /* en vol, le bécher reste dans la carte et passe sous les étiquettes de température */
        if (te > P0 && te < P3){ var tgl = W - 32 - D.tagW(ctx, mob ? "chaude : 88,8 °C" : "eau froide : 88,8 °C", mob ? 14 : 17), xr = sx + bw * Math.cos(th) + bh * Math.sin(th); syy = Math.max(syy, 97 + 66 * (1 - D.ease((tgl + 60 - xr) / 55)) + bw * Math.sin(th)); }
        B = boite(sx, syy, th, bw, bh); var rem = te <= P1 ? V0 : te >= P2 ? 0 : Math.min(V0, aire(sous(B, syy + 0.5))); verse = 1 - rem / V0; sp = [sx, syy]; G.obj = [rx, ry, rx + bw, by]; }
      else verse = D.u(te, P1 + 0.5, P1 + 0.95);
      var vol = m2.value + (M.eau ? m1.value : m1.value / RHO[M.key]) * verse; niv = ib - ih * vol / cap;
      ctx.save(); D.rr(ctx, ix, iy, iw, ih, 9); ctx.clip(); ctx.fillStyle = D.rgba(cc, dk ? 0.34 : 0.24); ctx.fillRect(ix, niv, iw, ib - niv);
      /* zone chaude : elle s'étale et s'efface quand les températures se rejoignent */
      var ey = M.eau ? D.lerp(niv + 14, (niv + ib) / 2, D.u(te, P1, P2 + 1)) : ib - 12 - cote / 2, hot0 = M.eau ? D.u(te, P1 + 0.15, P1 + 0.7) : D.u(te, P1 + 0.6, P1 + 1.1), rh = M.eau ? D.lerp(26, iw * 0.7, D.u(te, P1, P2 + 2)) : cote * 0.7 + iw * 0.3;
      if (hot0 > 0 && dT > 0.01){ ctx.save(); ctx.beginPath(); ctx.rect(ix, niv, iw, ib - niv); ctx.clip(); ctx.fillStyle = D.rad(ctx, ox, ey, 0, rh, [[0, D.rgba(hc, 0.62 * hot0 * dT)], [1, D.rgba(hc, 0)]]); ctx.fillRect(ix, niv, iw, ib - niv); ctx.restore(); }
      ctx.fillStyle = D.rgba(cc, 0.65); ctx.fillRect(ix, niv - 0.8, iw, 1.8);
      /* un point = 10 g d'eau, coloré selon sa température */
      var n2 = Math.round(m2.value / 10), n1 = M.eau ? Math.round(m1.value / 10) : 0, mxd = (niv + ib) / 2, rxd = iw / 2 - 7, ryd = Math.max(2, (ib - niv) / 2 - 7), Wd = mob ? 2.9 : 3.4;
      for (i = 0; i < n2; i++) point(ctx, ix + iw / 2 + rxd * Math.sin(i * 2.399 + st.pc * (0.5 + (i % 4) * 0.13)), mxd + ryd * Math.sin(i * 1.71 + 0.6 + st.pc * (0.43 + (i % 5) * 0.11)), Wd, cc);
      var fall = [];
      for (i = 0; i < n1; i++){ var tj = P1 + 0.04 + (i + 0.5) / n1 * (P2 - P1) * 0.9, z2 = te - tj; if (z2 < 0) continue; if (z2 < 0.22){ fall.push(z2 / 0.22); continue; } var g = D.ease(D.u(z2, 0.22, 1.3)), hx = ix + iw / 2 + rxd * Math.sin(i * 2.399 + 1.1 + st.ph * (0.5 + (i % 4) * 0.13)), hy2 = mxd + ryd * Math.sin(i * 1.71 + 2.2 + st.ph * (0.43 + (i % 5) * 0.11)); point(ctx, D.lerp(ox + 5 * Math.sin(i * 3), hx, g), D.lerp(niv + 6, hy2, g), Wd, hc); }
      /* barreau aimanté */
      var bl = (mob ? 15 : 19) * Math.abs(Math.cos(st.T * 7)) + 4; ctx.fillStyle = "#5b6e86"; D.rr(ctx, ix + iw / 2 - bl, ib - 7, 2 * bl, 6, 3); ctx.fill(); ctx.restore();
      ctx.strokeStyle = "#7d93ad"; ctx.lineWidth = 1.8; D.rr(ctx, ix, iy, iw, ih, 9); ctx.stroke();
      /* sonde */
      var px = dx + dw * 0.82; ctx.fillStyle = D.lin(ctx, px - 3, 0, px + 3, 0, [[0, "#7d8796"], [0.5, "#dfe4ea"], [1, "#6c7682"]]); ctx.fillRect(px - 2.2, ly - 4, 4.4, ib - 22 - ly); D.disc(ctx, px, ib - 26, 3.4, "#5b6e86");
      /* filet d'eau chaude, bloc au bout de son fil : dans l'ouverture du couvercle */
      if (M.eau && te > P1 && te < P2 + 0.2){ var h0 = D.lerp(sp[1], niv, D.u(te, P1, P1 + 0.2)), h1 = D.lerp(sp[1], niv, D.u(te, P2, P2 + 0.2)); ctx.save(); ctx.lineCap = "round"; ctx.strokeStyle = D.rgba(tcol(T1.value), 0.8); ctx.lineWidth = 5.5; ctx.beginPath(); ctx.moveTo(Math.min(sp[0], ox + 4) - 2, h1); ctx.quadraticCurveTo(ox, h1 + 6, ox, Math.max(h0, h1 + 1)); ctx.stroke(); ctx.restore(); fall.forEach(function(q){ point(ctx, ox, D.lerp(sp[1], niv, q), Wd, hc); }); }
      if (!M.eau){ var w1 = D.ease(D.u(te, P0, P1)), w2 = D.ease(D.u(te, P1, P1 + 1.1)), Rx = rx + bw / 2, Ry = by - cote - 7, bx = D.lerp(Rx, ox - cote * 0.13, w1), hb = Math.max(98 + cote * 0.27, ly - 18 - cote), byy = te <= P1 ? D.lerp(Ry, hb, D.ease(Math.min(1, w1 * 1.35))) : D.lerp(hb, ib - 12 - cote, w2); zb = byy;
        G.obj = [Rx - cote * 0.6, Ry - cote * 0.3, Rx + cote * 0.8, by]; if (te > P0){ D.raw(ctx, function(){ D.rr(ctx, Rx - 30, by - 7, 60, 7, 3); ctx.fillStyle = dk ? "#3a475a" : "#c9d1dc"; ctx.fill(); }); }
        else D.raw(ctx, function(){ D.rr(ctx, Rx - Math.max(30, cote * 0.7), by - 7, Math.max(60, cote * 1.4), 7, 3); ctx.fillStyle = dk ? "#3a475a" : "#c9d1dc"; ctx.fill(); });
        var ay = Math.min(byy - cote * 0.13 - 30, ly - 24); if (te <= P0) ay = byy - cote * 0.13 - 30; ay = Math.max(ay, 99);
        D.line(ctx, [[bx + cote * 0.13, byy - cote * 0.13], [bx + cote * 0.13, ay + 5]], "#5f6b7a", 1.6); ctx.strokeStyle = "#5f6b7a"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(bx + cote * 0.13, ay, 5, 0, 6.2832); ctx.stroke();
        bloc(ctx, bx, byy, cote, MCOL[M.x && !st.vu ? "x" : M.key], Th);
        /* énergie qui part vers l'eau */
        if (hot0 > 0 && dT > 0.03 && te < TE) for (i = 0; i < 3; i++){ var v = (st.T * 0.9 + i / 3) % 1; ctx.save(); D.rr(ctx, ix, niv, iw, ib - niv, 6); ctx.clip(); ctx.strokeStyle = D.rgba(D.ORANGE, 0.75 * (1 - v) * hot0 * Math.min(1, dT * 2.5)); ctx.lineWidth = 2.2; D.rr(ctx, bx - cote / 2 - 5 - 16 * v, byy - cote * 0.26 - 5 - 16 * v, cote * 1.26 + 10 + 32 * v, cote * 1.26 + 10 + 32 * v, 7 + 8 * v); ctx.stroke(); ctx.restore(); } }
      /* couvercle isolant, puis bouchon qui ferme l'ouverture */
      var pl = D.ease(D.u(te, P2 + 0.1, P3 - 0.2)), xa = dx - 5, xb = dx + dw + 5;
      D.raw(ctx, function(){ [[xa, ox - ow / 2], [ox + ow / 2, xb]].forEach(function(q){ D.rr(ctx, q[0], ly, q[1] - q[0], 15, 5); ctx.fillStyle = D.lin(ctx, 0, ly, 0, ly + 15, dk ? [[0, "#5a6b86"], [1, "#35435a"]] : [[0, "#ffffff"], [1, "#d5dce4"]]); ctx.fill(); ctx.strokeStyle = dk ? "rgba(160,190,235,.4)" : "rgba(19,35,58,.3)"; ctx.lineWidth = 1; ctx.stroke(); });
        var bxx = D.lerp(xa - 2, ox - ow / 2 - 4, pl); D.rr(ctx, bxx, ly - 8, ow + 8, 8, 3); ctx.fillStyle = dk ? "#7b6a4e" : "#d9c3a0"; ctx.fill(); ctx.strokeStyle = dk ? "rgba(255,235,200,.3)" : "rgba(90,70,40,.4)"; ctx.stroke(); });
      D.raw(ctx, function(){ D.rr(ctx, px - 6, ly - 12, 12, 13, 3); ctx.fillStyle = dk ? "#8a97aa" : "#43516a"; ctx.fill(); });
      /* bécher d'eau chaude */
      if (M.eau){ var liq = null; if (verse < 0.995){ var l0 = Math.min(B[0][1], B[1][1]) - 2, l1 = Math.max(B[2][1], B[3][1]) + 2, lm; for (i = 0; i < 20; i++){ lm = (l0 + l1) / 2; if (aire(sous(B, lm)) > (1 - verse) * V0) l0 = lm; else l1 = lm; } liq = sous(B, l1);
          if (liq.length > 2){ ctx.fillStyle = dk ? "rgba(17,26,41,.5)" : "rgba(255,255,255,.6)"; trace(ctx, B); ctx.fill(); ctx.save(); trace(ctx, liq); ctx.fillStyle = D.rgba(hc, dk ? 0.42 : 0.3); ctx.fill(); ctx.clip(); var gx = 0, gy = 0, ex = 0, eyy = 0; liq.forEach(function(q){ gx += q[0] / liq.length; gy += q[1] / liq.length; }); liq.forEach(function(q){ ex = Math.max(ex, Math.abs(q[0] - gx)); eyy = Math.max(eyy, Math.abs(q[1] - gy)); });
            for (i = 0; i < n1; i++) if (te < P1 + 0.04 + (i + 0.5) / n1 * (P2 - P1) * 0.9) point(ctx, gx + (ex - 5) * Math.sin(i * 2.399 + 1.1 + st.ph * 0.7), gy + Math.max(1, eyy - 5) * Math.sin(i * 1.71 + 2.2 + st.ph * 0.6), Wd, hc); ctx.restore(); } }
        verre(ctx, B);
        if (te < P0) for (i = 0; i < 3; i++){ var vy = (st.T * 0.3 + i / 3) % 1, X0 = rx + bw * (0.26 + 0.24 * i), Y0 = by - bh * 0.62 - 44 * vy; ctx.save(); ctx.globalAlpha = 0.5 * Math.sin(Math.PI * vy) * D.clamp((T1.value - 45) / 35, 0, 1); ctx.strokeStyle = "#8a97aa"; ctx.lineWidth = 2; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(X0, Y0 + 24); ctx.bezierCurveTo(X0 + 7, Y0 + 16, X0 - 7, Y0 + 8, X0, Y0); ctx.stroke(); ctx.restore(); } }
      /* températures : elles se rejoignent, puis ne font qu'une */
      var tr = W - 24, fs = mob ? 14 : 17, mxw = mob ? (fini ? 200 : W - 24 - (ox + 4 + bh + 6)) : 215;
      if (fini) D.tag(ctx, D.pick(ctx, ["équilibre : " + ft(M.Tf), ft(M.Tf)], fs, 800, mxw - 16), tr, 110, {s:fs, a:"right", c:D.GREEN});
      else { D.tag(ctx, D.pick(ctx, [nm(M) + " : " + ft(Th), (M.eau ? "chaude" : "bloc") + " : " + ft(Th), ft(Th)], fs, 800, mxw - 16), tr, 110, {s:fs, a:"right", c:D.RED}); D.tag(ctx, D.pick(ctx, ["eau froide : " + ft(Tc), "froide : " + ft(Tc), ft(Tc)], fs, 800, mxw - 16), tr, 110 + fs + 15, {s:fs, a:"right", c:D.BLUE}); }
      /* le calcul des deux énergies, une fois l'équilibre atteint */
      if (fini && st.en > 0){ var d1 = T1.value - M.Tf, d2 = M.Tf - T2.value, ex = Math.abs(d1 - +d1.toFixed(1)) < 1e-9 && Math.abs(d2 - +d2.toFixed(1)) < 1e-9, nd = function(v){ return D.nz(v, v >= 1 ? 2 : v >= 0.1 ? 3 : 4); }, eg = (ex ? "= " : "≈ ") + D.fx(M.Q, 0) + " J", xl = mob ? dx + dw + 19 : dx + dw + 30, ml = W - 22 - xl, sc = mob ? 13.5 : 16, c1t = M.x ? "c" : D.nz(M.c1, 3), m2t = M.C ? "(" + m2.value + " × 4,18 + 50)" : m2.value + " × 4,18";
        ctx.save(); ctx.globalAlpha = st.en; [["énergie cédée", [m1.value + " × " + c1t + " × " + nd(d1)], D.RED, 148], ["énergie reçue", [m2t + " × " + nd(d2), D.fx(M.b, 0) + " × " + nd(d2)], D.BLUE, 206]].forEach(function(q){ D.raw(ctx, function(){ ctx.fillStyle = D.nt(ctx, q[2]); ctx.globalAlpha *= 0.9; D.rr(ctx, xl - 9, q[3] - 9, 3.5, 47, 2); ctx.fill(); ctx.globalAlpha = st.en; }); D.T(ctx, q[0], xl, q[3], {s:mob ? 12.5 : 13.5, w:800, c:q[2], a:"left"}); D.fit(ctx, q[1], xl, q[3] + 17, ml, {s:sc, w:800, a:"left"}); D.T(ctx, eg, xl, q[3] + 34, {s:sc, w:800, a:"left"}); }); ctx.restore(); }
      var bas = by + 11.5, xo = mob ? rx + bw / 2 - 6 : rx + bw / 2;
      D.fit(ctx, te > P2 ? [M.eau ? "mélange : " + (m1.value + m2.value) + " g" : "eau et bloc", "calorimètre"] : ["eau froide : " + m2.value + " g"], dx + dw / 2, bas, dw, {s:13.5, w:800, c:te > P2 ? D.INK : D.BLUE});
      D.fit(ctx, M.eau ? (te > P2 ? ["bécher vidé"] : ["eau chaude : " + m1.value + " g"]) : M.x && !st.vu ? ["métal inconnu : " + m1.value + " g", "métal : " + m1.value + " g"] : ["bloc " + DE[M.key] + " : " + m1.value + " g", SEUL[M.key] + " : " + m1.value + " g"], xo, bas, mob ? 128 : 190, {s:13.5, w:800, c:M.eau && te > P2 ? D.MUT : D.RED});
      /* ---- graphe et rectangles d'énergie, même échelle de température ---- */
      var gy0 = 388, gh = 222; D.card(ctx, 10, gy0, cw, gh); var gL = 52, gR = Math.round(10 + cw * (mob ? 0.55 : 0.58)), gT = gy0 + 46, gB = gy0 + gh - 26, a = G.a = D.plot(ctx, {L:gL, R:gR, T:gT, B:gB, x0:0, x1:60, y0:0, y1:100, xt:[[0, "0"], [20, "20"], [40, "40"], [60, "60"]], yt:[[0, "0"], [20, "20"], [40, "40"], [60, "60"], [80, "80"], [100, "100"]]});
      D.fit(ctx, ["température (°C) selon le temps (s)", "T (°C) selon le temps (s)", "T (°C) selon t (s)"], 24, gy0 + 18, gR - 30, {s:13, w:800, a:"left"});
      var Ph = [], Pc = []; for (i = 0; i <= 60; i++){ var si = Math.min(s, i); var fi = avance(si); Ph.push([a.X(si), a.Y(T1.value + (M.Tf - T1.value) * fi)]); Pc.push([a.X(si), a.Y(T2.value + (M.Tf - T2.value) * fi)]); if (i > s) break; }
      var rL = gR + (mob ? 16 : 34), rR = W - 24, gap = 3, wt = rR - rL - gap, wh = M.x && !st.vu ? 0 : Math.max(3, wt * M.a / (M.a + M.b)), xc = rL + (M.x && !st.vu ? wt * 0.12 : wh) + gap, hi = st.en;
      /* moyenne simple, pour comparer */
      var ecart = Math.abs(M.moy - M.Tf); if (st.moy > 0 && fini && ecart >= 8 && !(M.x && !st.vu)){ ctx.save(); ctx.globalAlpha = st.moy; D.line(ctx, [[gL, a.Y(M.moy)], [gR, a.Y(M.moy)]], D.MUT, 1.5, [3, 4]); ctx.restore(); }
      if (fini) D.line(ctx, [[gL, a.Y(M.Tf)], [rR, a.Y(M.Tf)]], D.GREEN, 1.6, [6, 4]);
      D.line(ctx, Ph, D.RED, 3); D.line(ctx, Pc, D.BLUE, 3);
      if (!fini){ D.disc(ctx, a.X(s), a.Y(Th), 5, D.RED); D.disc(ctx, a.X(s), a.Y(Tc), 5, D.BLUE); }
      if (st.moy > 0 && fini && ecart >= 8 && !(M.x && !st.vu)){ ctx.save(); ctx.globalAlpha = st.moy; D.T(ctx, D.pick(ctx, ["moyenne simple : " + D.nz(M.moy, 1) + " °C", "moyenne : " + D.nz(M.moy, 1) + " °C"], 12.4, 700, (gR - gL) * 0.62), gR - 2, a.Y(M.moy) + (M.moy > M.Tf ? -9 : 10), {s:12.4, w:700, c:D.MUT, a:"right", halo:true}); ctx.restore(); }
      if (fini){ var up = M.moy < M.Tf || M.Tf < 16 || ecart < 8 && M.Tf < 80; D.T(ctx, ft(M.Tf), gR - 2, a.Y(M.Tf) + (up ? -12 : 13), {s:15, w:800, c:D.GREEN, a:"right", halo:true}); }
      if (!on && !st.drag){ D.appel(ctx, a.X(0), a.Y(T1.value), 6, D.RED, st.T); D.appel(ctx, a.X(0), a.Y(T2.value), 6, D.BLUE, st.T); }
      D.dot(ctx, a.X(0), a.Y(T1.value), D.RED, 6); D.dot(ctx, a.X(0), a.Y(T2.value), D.BLUE, 6);
      /* rectangles : largeur m·c, hauteur ΔT, aire = énergie */
      D.line(ctx, [[rL, gB], [rR, gB]], D.MUT, 1.4);
      function rect(x0, w, ya, yb, col){ ctx.fillStyle = D.rgba(col, 0.22 + 0.16 * hi); ctx.fillRect(x0, ya, w, Math.max(0, yb - ya)); ctx.strokeStyle = col; ctx.lineWidth = 1.8; if (yb - ya > 0.6) ctx.strokeRect(x0 + 0.9, ya, Math.max(1, w - 1.8), yb - ya); }
      if (wh) rect(rL, wh, a.Y(T1.value), a.Y(Th), D.RED); else D.T(ctx, "?", rL + wt * 0.06, a.Y((T1.value + M.Tf) / 2), {s:22, w:800, c:D.RED});
      rect(xc, rR - xc, a.Y(Tc), a.Y(T2.value), D.BLUE);
      var qv = fini && hi > 0.5, qt = qv ? D.fx(M.Q, 0) + " J" : "?", mr = rR - rL;
      D.fit(ctx, ["énergie cédée : " + qt, "cédée : " + qt, "− " + qt], rR, gy0 + 18, mr, {s:mob ? 12.8 : 14, w:800, c:D.RED, a:"right"}); D.fit(ctx, ["énergie reçue : " + qt, "reçue : " + qt, "+ " + qt], rR, gy0 + 35, mr, {s:mob ? 12.8 : 14, w:800, c:D.BLUE, a:"right"});
      var la = (wh ? D.nz(M.a, 1) : "?") + (mob ? "" : " J/K"), lb = D.fx(M.b, 0) + " J/K", wa = D.tw(ctx, la, 12.4, 800), wb = D.tw(ctx, lb, 12.4, 800), xA = D.clamp(rL + (wh || wt * 0.12) / 2, rL + wa / 2 - 4, rR), xB = D.clamp((xc + rR) / 2, xA + wa / 2 + 8 + wb / 2, rR - wb / 2);
      D.T(ctx, la, xA, gB + 11, {s:12.4, w:800, c:D.RED}); D.T(ctx, lb, xB, gB + 11, {s:12.4, w:800, c:D.BLUE});
      V.end();
      /* ---- cases et note ---- */
      var cq = on && t < 18.6 && t < 8.4 || on && t >= 18.6 && t < 25.4 || !fini, eq = cq || on && t < 13.2;
      ro.set(0, cq ? "?" : ft(M.Tf)); ro.set(1, M.x ? (st.vu && fini && !flou ? "≈ " + D.fx(cx1, 2) + " J/(g·K)" : "?") : D.nz(M.c1, 3) + " J/(g·K)"); ro.set(2, eq ? "?" : D.fx(M.Q, 0) + " J"); ro.set(3, eq ? "?" : D.fx(M.Q, 0) + " J");
      b1.style.display = b2.style.display = M.x ? "" : "none";
      var fond = " Un point = 10 g d'eau. Modèle sans pertes ; la durée du mélange est une valeur d'exemple.";
      if (cq) nt("L'énergie passe du corps chaud au corps froid jusqu'à ce que les deux températures soient égales." + fond);
      else if (M.x && !st.vu) nt("Le métal cède autant d'énergie que l'eau en reçoit : m₁·c·(T₁ − T<sub>f</sub>) = " + (M.C ? "(m₂·c<sub>eau</sub> + C)" : "m₂·c<sub>eau</sub>") + "·(T<sub>f</sub> − T₂). Isole c, puis compare : aluminium 0,90 ; fer 0,45 ; cuivre 0,385 ; plomb 0,129 J/(g·K).");
      else if (M.x && flou) nt("L'eau s'est réchauffée de moins de 0,3 °C : une petite erreur de lecture change complètement c. Augmente la masse de métal ou diminue la masse d'eau.", "warn");
      else if (M.x) nt("Énergie reçue par l'eau" + (M.C ? " et le calorimètre" : "") + " : " + D.fx(M.b, 0) + " × " + D.fx(Tr - T2.value, 2) + " ≈ " + D.fx(Q2, 0) + " J. Le métal la cède en perdant " + D.fx(T1.value - Tr, 2) + " °C : c ≈ " + D.fx(cx1, 2) + " J/(g·K), proche de la valeur " + DE[M.key].replace(/^d'/, "de l'").replace(/^de (?!l')/, "du ") + " (" + D.nz(M.c1, 3) + ").", "ok");
      else if (eq) nt("La moyenne simple des deux températures donne " + D.nz(M.moy, 1) + " °C : elle ne serait juste que si m₁·c₁ = m₂·c₂." + fond);
      else nt("Rectangles : largeur m·c, hauteur variation de température. Les deux aires sont égales : c'est l'énergie échangée, " + D.fx(M.Q, 0) + " J." + (M.C ? " Le calorimètre en reçoit une partie : " + D.fx(M.C * (M.Tf - T2.value), 0) + " J." : "") + fond, "ok");
    }
    start(); k.draw(render);
    k.loop(function(){ var dt = tick(), M; st.T += dt;
      if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); } else if (st.te < TE){ st.te = Math.min(TE, st.te + dt); st.wake = 9; }
      M = modele(); var f = avance(chrono(st.te)); st.ph += dt * (0.5 + (T1.value + (M.Tf - T1.value) * f) / 45); st.pc += dt * (0.5 + (T2.value + (M.Tf - T2.value) * f) / 45); render(); }).play();
  }
});
})();
/* </v8 c5-c05-melange> */

/* canevas dont la hauteur est une fonction de la largeur (scène + graphe) */
C5.cvF = C5.cvF || function(k, fn){
  var c = k.canvas(0, {ratio: 0.6});
  Object.defineProperty(c, "ratio", {get: function(){ var w = Math.max(260, c.cv.parentNode ? c.cv.parentNode.clientWidth : 600); return fn(w) / w; }, configurable: true});
  c.resize(); return c;
};

SFA.sim({
  id: "c5-c05-plage-mer", ch: "c05", tag: "Pour aller plus loin",
  titre: "Pourquoi la plage brûle et la mer reste fraîche",
  resume: "Même soleil, même énergie : le sable (c = 0,80) chauffe bien plus vite que l'eau (c = 4,18).",
  but: "Lance l'exposition au soleil : les deux thermomètres montent, mais pas à la même vitesse. Fais varier la puissance reçue et la durée, compare 1 kg de sable et 1 kg d'eau, puis 1 L de chaque. Trouve combien de fois le sable chauffe plus vite.",
  aRetenir: "À énergie égale, ΔT = Q/(m·c) : plus c est grand, moins ça chauffe. L'eau (c = 4,18 J/(g·K)) a une grande capacité thermique : elle stocke beaucoup d'énergie pour peu d'élévation de température. C'est ce qui rend la mer plus fraîche le jour et plus chaude la nuit que la plage.",
  piege: "Ne confonds pas « même masse » et « même volume » : 1 L de sable sec pèse 1,6 kg (masse volumique 1,6 kg/L), donc le rapport change (≈ 3,3 au lieu de ≈ 5,2). Modèle simplifié : pas de mélange de l'eau, pas d'évaporation, pas de pertes (c'est pourquoi le sable peut monter très haut). Les réactions du baigneur sont illustratives.",
  build: function(k, S){
    var pal = S.draw.palette, CS = 0.80, CW = 4.18, RS = 1.6, GH = 230;
    var c = C5.cvF(k, function(w){ return w >= 760 ? Math.round(w * 0.52) : Math.round(w * (w < 460 ? 1.08 : 0.8)) + GH; });
    var an = {on: false}, tm = 0;
    var comp = k.seg("Comparer", [["m", "Même masse (1 kg)"], ["v", "Même volume (1 L)"]], "m");
    var P = k.slider("Puissance reçue par chaque échantillon", 5, 60, 1, 30, "W");
    var t = k.slider("Durée d'exposition", 0, 60, 1, 30, "min", function(){ an.on = false; });
    k.button("▶ Exposer au soleil (0 → 60 min)", function(){ t.set(0); an.on = true; }, true);
    k.button("❚❚ Pause", function(){ an.on = false; });
    var ro = k.readouts(["Énergie reçue", "ΔT du sable", "ΔT de l'eau", "Rapport ΔT sable / ΔT eau"]);
    var nt = k.note("", "");
    /* grains de sable (tirés une fois) */
    var rnd = (function(s){ return function(){ s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; })(17), grains = [];
    for (var i = 0; i < 190; i++) grains.push([rnd(), rnd(), 0.5 + rnd() * 1.3, rnd() < 0.5]);
    t.set(0); an.on = true;   /* l'exposition démarre à l'ouverture */
    k.loop(function(dt, tt){ tm = tt; if (an.on){ var v = Math.min(60, t.value + dt * 6); t.set(v); if (v >= 60) an.on = false; } k.redraw(); }).play();

    function lin(x0, y0, x1, y1, st){ var g = c.ctx.createLinearGradient(x0, y0, x1, y1); st.forEach(function(q){ g.addColorStop(q[0], q[1]); }); return g; }
    function cloud(x, y, s, a){ var ctx = c.ctx; ctx.save(); ctx.fillStyle = "rgba(255,255,255," + a + ")"; [[0, 0, 14], [14, -7, 17], [32, 0, 13], [16, 4, 14]].forEach(function(q){ ctx.beginPath(); ctx.arc(x + q[0] * s, y + q[1] * s, q[2] * s, 0, 6.2832); ctx.fill(); }); ctx.restore(); }
    function bubble(txt, x, y, col, size){
      var ctx = c.ctx; ctx.save(); ctx.font = "800 " + size + "px Mulish, system-ui, sans-serif"; var w = ctx.measureText(txt).width + 16, h = size + 12;
      ctx.fillStyle = "rgba(255,255,255,.96)"; ctx.strokeStyle = col; ctx.lineWidth = 1.6; S.draw.rrect(c, x - w / 2, y - h, w, h, 9); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x - 6, y - 1); ctx.lineTo(x + 2, y + 9); ctx.lineTo(x + 6, y - 1); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.moveTo(x - 6, y); ctx.lineTo(x + 2, y + 9); ctx.lineTo(x + 6, y); ctx.stroke();
      ctx.fillStyle = col; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(txt, x, y - h / 2); ctx.restore();
    }
    /* enfant de profil (pieds en (x, y)), qui sautille quand le sable brûle */
    function kid(x, y, hh, mood){
      var ctx = c.ctx, u = hh / 100, hop = mood === 2, ph = tm * 11;
      var l0 = hop ? Math.max(0, Math.sin(ph)) * 11 * u : 0, l1 = hop ? Math.max(0, Math.sin(ph + Math.PI)) * 11 * u : 0, bob = hop ? -Math.abs(Math.sin(ph)) * 3 * u : 0;
      var skin = "#e7b08a", skD = "#c98a63";
      ctx.save(); ctx.translate(x, y); ctx.lineCap = "round"; ctx.lineJoin = "round";
      ctx.fillStyle = "rgba(90,60,20,.22)"; ctx.beginPath(); ctx.ellipse(2 * u, 1.5 * u, 20 * u, 4.5 * u, 0, 0, 6.2832); ctx.fill();
      [[-3, l1, skD], [3, l0, skin]].forEach(function(L){
        ctx.strokeStyle = L[2]; ctx.lineWidth = 9 * u; ctx.beginPath(); ctx.moveTo(L[0] * u, -44 * u + bob); ctx.lineTo((L[0] + 1) * u, -6 * u - L[1]); ctx.stroke();
        ctx.fillStyle = L[2]; ctx.beginPath(); ctx.ellipse((L[0] + 6) * u, -3 * u - L[1], 9 * u, 3.6 * u, 0, 0, 6.2832); ctx.fill();
        ctx.strokeStyle = "rgba(120,70,40,.5)"; ctx.lineWidth = 1; ctx.stroke();
      });
      ctx.translate(0, bob);
      ctx.fillStyle = "#1f8fbf"; S.draw.rrect(c, -11 * u, -56 * u, 22 * u, 16 * u, 5 * u); ctx.fill();
      ctx.fillStyle = "#f4c542"; ctx.fillRect(-11 * u, -50 * u, 22 * u, 2.4 * u);
      var arm = hop ? Math.sin(ph * 0.5) : 0;
      ctx.strokeStyle = skD; ctx.lineWidth = 6.5 * u; ctx.beginPath(); ctx.moveTo(-2 * u, -80 * u); ctx.lineTo((-12 - 4 * arm) * u, (hop ? -98 : -58) * u); ctx.stroke();
      ctx.fillStyle = lin(0, -86 * u, 0, -54 * u, [[0, "#f07a63"], [1, "#d65a45"]]); S.draw.rrect(c, -11 * u, -86 * u, 22 * u, 33 * u, 8 * u); ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,.85)"; ctx.font = "800 " + Math.round(9 * u) + "px Mulish, sans-serif"; ctx.textAlign = "center"; ctx.fillText("SFA", 0, -66 * u);
      ctx.strokeStyle = skin; ctx.lineWidth = 6.5 * u; ctx.beginPath(); ctx.moveTo(3 * u, -80 * u); ctx.lineTo((14 + 4 * arm) * u, (hop ? -100 : -58) * u); ctx.stroke();
      ctx.fillStyle = skin; ctx.beginPath(); ctx.arc(3 * u, -97 * u, 11.5 * u, 0, 6.2832); ctx.fill();
      ctx.fillStyle = "#5a3a22"; ctx.beginPath(); ctx.arc(1 * u, -100 * u, 11.8 * u, Math.PI * 0.95, Math.PI * 2.05); ctx.fill();
      ctx.fillStyle = "#f4c542"; ctx.beginPath(); ctx.ellipse(2 * u, -108 * u, 15 * u, 3.5 * u, 0, 0, 6.2832); ctx.fill(); ctx.beginPath(); ctx.arc(2 * u, -108 * u, 9 * u, Math.PI, 0); ctx.fill();
      ctx.fillStyle = "#1d2433"; ctx.beginPath(); ctx.arc(9 * u, -98 * u, 1.5 * u, 0, 6.2832); ctx.fill();
      ctx.strokeStyle = "#8a3b2a"; ctx.lineWidth = 1.6 * u; ctx.beginPath();
      if (mood === 2){ ctx.fillStyle = "#8a3b2a"; ctx.ellipse(10 * u, -91 * u, 2 * u, 2.6 * u, 0, 0, 6.2832); ctx.fill(); } else if (mood === 1){ ctx.moveTo(7 * u, -91 * u); ctx.lineTo(12 * u, -91 * u); ctx.stroke(); } else { ctx.arc(9 * u, -93 * u, 3.4 * u, 0.3, 1.9); ctx.stroke(); }
      ctx.restore();
    }
    /* thermomètre planté : xT, yG = niveau du sol (0 °C), L = longueur visible */
    function thermo(xT, yG, L, T, ymax, step, buried){
      var ctx = c.ctx, tw = Math.max(11, L * 0.07), yTop = yG - L, yBulb = yG + tw * 1.4, f = Math.max(0, Math.min(1.02, T / ymax));
      ctx.save(); ctx.beginPath(); ctx.rect(xT - L, yTop - 30, 2 * L, yG - yTop + 32); ctx.clip();
      ctx.shadowColor = "rgba(15,27,45,.25)"; ctx.shadowBlur = 6; ctx.shadowOffsetX = 2;
      ctx.fillStyle = lin(xT - tw / 2, 0, xT + tw / 2, 0, [[0, "#dfe8f2"], [0.45, "#ffffff"], [1, "#c5d2e0"]]);
      S.draw.rrect(c, xT - tw / 2, yTop - 4, tw, yBulb - yTop + 4, tw / 2); ctx.fill(); ctx.shadowColor = "transparent";
      ctx.strokeStyle = "#7d8ea3"; ctx.lineWidth = 1.2; ctx.stroke();
      ctx.beginPath(); ctx.arc(xT, yBulb, tw * 0.95, 0, 6.2832); ctx.fillStyle = "#fff"; ctx.fill(); ctx.stroke();
      ctx.fillStyle = lin(xT - tw, 0, xT + tw, 0, [[0, "#b8261a"], [0.4, "#ef5a43"], [1, "#a01e14"]]);
      ctx.beginPath(); ctx.arc(xT, yBulb, tw * 0.68, 0, 6.2832); ctx.fill();
      var yl = yG - f * (L - 8); ctx.fillRect(xT - tw * 0.2, yl, tw * 0.4, yBulb - yl);
      ctx.fillStyle = "rgba(255,255,255,.7)"; ctx.fillRect(xT - tw * 0.32, yTop + 2, tw * 0.12, yBulb - yTop - 6);
      ctx.strokeStyle = "#51627a"; ctx.lineWidth = 1; ctx.font = "700 9.5px Mulish, sans-serif"; ctx.fillStyle = "#2c3a4e"; ctx.textAlign = "right"; ctx.textBaseline = "middle";
      for (var v = 0; v <= ymax + 1e-9; v += step / 2){ var yy = yG - v / ymax * (L - 8), big = Math.abs(v / step - Math.round(v / step)) < 1e-6; ctx.beginPath(); ctx.moveTo(xT + tw / 2, yy); ctx.lineTo(xT + tw / 2 + (big ? 6 : 3), yy); ctx.stroke(); if (big && v > 0) ctx.fillText(String(v), xT - tw / 2 - 3, yy); }
      ctx.restore();
      buried(yG, yBulb + tw);
      return yTop;
    }
    k.draw(function(){
      var W = c.W, H = c.H, wide = W >= 760, ctx = c.ctx, PW = P.value;
      var ms = comp.value === "m" ? 1000 : 1000 * RS, mw = 1000, T0 = 20;
      function Ts(tt){ return T0 + PW * tt * 60 / (ms * CS); } function Tw(tt){ return T0 + PW * tt * 60 / (mw * CW); }
      var tv = t.value, ts = Ts(tv), tw = Tw(tv);
      var ymax = Math.max(60, Math.ceil(Math.max(Ts(60), Tw(60)) / 20) * 20), step = ymax > 200 ? 50 : 20;
      var sw = wide ? Math.round(W * 0.6) : W, sh = wide ? H : H - GH, x0 = 0, y0 = 0, us = Math.min(sw / 540, sh / 430);
      c.clear();
      /* ---------- scène ---------- */
      ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, sw, sh); ctx.clip();
      var yH = y0 + sh * 0.36, yS = yH + sh * 0.07, yB = y0 + sh;
      ctx.fillStyle = lin(0, y0, 0, yH, [[0, "#4ea7e4"], [1, "#cdebf9"]]); ctx.fillRect(x0, y0, sw, yH - y0 + 1);
      var sx = x0 + sw * 0.5, sy = y0 + sh * 0.12, rs = (13 + PW * 0.3) * us;
      S.draw.glow(c, sx, sy, rs * 3.6, "#ffd34d", 0.35 + PW / 200);
      ctx.save(); ctx.translate(sx, sy); ctx.rotate(tm * 0.25); ctx.strokeStyle = "rgba(255,200,60,.75)"; ctx.lineWidth = 2.5 * us; ctx.lineCap = "round";
      for (var r = 0; r < 12; r++){ ctx.rotate(Math.PI / 6); ctx.beginPath(); ctx.moveTo(rs * 1.25, 0); ctx.lineTo(rs * (1.55 + 0.12 * Math.sin(tm * 3 + r)), 0); ctx.stroke(); }
      ctx.restore();
      var sg = ctx.createRadialGradient(sx - rs * 0.3, sy - rs * 0.3, rs * 0.1, sx, sy, rs); sg.addColorStop(0, "#fffbe0"); sg.addColorStop(0.6, "#ffd84a"); sg.addColorStop(1, "#f9b51f");
      ctx.fillStyle = sg; ctx.beginPath(); ctx.arc(sx, sy, rs, 0, 6.2832); ctx.fill();
      cloud(x0 + ((tm * 9 + 40) % (sw + 160)) - 80, y0 + sh * 0.09, 0.9 * us, 0.85); cloud(x0 + ((tm * 6 + sw * 0.7) % (sw + 160)) - 80, y0 + sh * 0.2, 0.65 * us, 0.75);
      /* mer */
      ctx.fillStyle = lin(0, yH, 0, yB, [[0, "#2f86c4"], [0.25, "#3ea6d4"], [1, "#56c6d3"]]); ctx.fillRect(x0, yH, sw, yB - yH);
      ctx.fillStyle = "rgba(255,255,255,.55)"; ctx.fillRect(x0, yH, sw, 1.5);
      var wash = Math.sin(tm * 1.3) * sw * 0.012;
      function shore(y, e){ return x0 + sw * (0.30 + 0.27 * (y - yS) / (yB - yS)) + (e || 0) + Math.sin(y * 0.07 + tm * 1.1) * 3 * us; }
      ctx.save(); ctx.strokeStyle = "rgba(255,255,255,.4)"; ctx.lineWidth = 1.4;
      for (var wv = 0; wv < 9; wv++){ var wy = yH + 8 + wv * (yB - yH) / 9, amp = 1.5 + wv * 0.35; ctx.beginPath(); for (var wx = shore(wy, 24) ; wx < x0 + sw; wx += 6){ var yy = wy + Math.sin(wx * 0.045 + tm * 1.6 + wv) * amp; wx <= shore(wy, 24) ? ctx.moveTo(wx, yy) : ctx.lineTo(wx, yy); } ctx.stroke(); }
      ctx.restore();
      /* sable : sable mouillé puis sable sec, avec écume */
      function sandPath(e){ ctx.beginPath(); ctx.moveTo(x0, yS); for (var y = yS; y <= yB + 2; y += 6) ctx.lineTo(shore(y, e), y); ctx.lineTo(x0, yB + 2); ctx.closePath(); }
      sandPath(wash + 14 * us); ctx.fillStyle = "rgba(255,255,255,.75)"; ctx.fill();
      sandPath(wash + 8 * us); ctx.fillStyle = "#c9a56a"; ctx.fill();
      sandPath(-4 * us); ctx.fillStyle = lin(0, yS, 0, yB, [[0, "#f3dca6"], [1, "#e2bf7c"]]); ctx.fill();
      ctx.save(); sandPath(-4 * us); ctx.clip();
      grains.forEach(function(g){ ctx.fillStyle = g[3] ? "rgba(150,110,50,.35)" : "rgba(255,255,255,.55)"; ctx.fillRect(x0 + g[0] * sw * 0.6, yS + g[1] * (yB - yS), g[2] * us, g[2] * us); });
      var hot = Math.max(0, Math.min(1, (ts - 22) / 120)); ctx.fillStyle = "rgba(255,95,30," + (0.32 * hot) + ")"; ctx.fillRect(x0, yS, sw, yB - yS);
      ctx.restore();
      /* parasol et serviette */
      var px = x0 + sw * 0.07, py = y0 + sh * 0.70;
      ctx.save(); ctx.fillStyle = "rgba(90,60,20,.18)"; ctx.beginPath(); ctx.ellipse(px + 14 * us, py + 4 * us, 46 * us, 9 * us, 0, 0, 6.2832); ctx.fill();
      ctx.fillStyle = "#2f7fd1"; ctx.beginPath(); ctx.moveTo(px - 10 * us, py + 14 * us); ctx.lineTo(px + 52 * us, py + 14 * us); ctx.lineTo(px + 40 * us, py - 2 * us); ctx.lineTo(px - 18 * us, py - 2 * us); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#fff"; for (var st2 = 0; st2 < 3; st2++){ ctx.beginPath(); var a1 = st2 * 0.33 + 0.08; ctx.moveTo(px - 10 * us + 62 * us * a1, py + 14 * us); ctx.lineTo(px - 10 * us + 62 * us * (a1 + 0.12), py + 14 * us); ctx.lineTo(px - 18 * us + 58 * us * (a1 + 0.12), py - 2 * us); ctx.lineTo(px - 18 * us + 58 * us * a1, py - 2 * us); ctx.closePath(); ctx.fill(); }
      ctx.strokeStyle = "#6b5a48"; ctx.lineWidth = 3 * us; ctx.beginPath(); ctx.moveTo(px, py + 6 * us); ctx.lineTo(px + 6 * us, py - 92 * us); ctx.stroke();
      ctx.translate(px + 6 * us, py - 92 * us); ctx.rotate(0.12);
      for (var sgm = 0; sgm < 6; sgm++){ ctx.beginPath(); ctx.moveTo(0, -4 * us); var aa = Math.PI + sgm * Math.PI / 6, bb = aa + Math.PI / 6; ctx.arc(0, 4 * us, 44 * us, aa, bb); ctx.closePath(); ctx.fillStyle = sgm % 2 ? "#ffffff" : "#e8513e"; ctx.fill(); }
      ctx.restore();
      /* empreintes de pas vers la mer */
      ctx.save(); ctx.fillStyle = "rgba(150,105,45,.35)";
      for (var fp = 0; fp < 5; fp++){ var fx = x0 + sw * (0.43 + fp * 0.022), fy = y0 + sh * (0.93 - fp * 0.012) + (fp % 2 ? 5 : -2) * us; ctx.beginPath(); ctx.ellipse(fx, fy, 5 * us, 2 * us, -0.15, 0, 6.2832); ctx.fill(); }
      ctx.restore();
      /* rayons du soleil : même énergie vers les deux échantillons */
      var xs = x0 + sw * 0.22, ysg = y0 + sh * 0.84, xw = x0 + sw * 0.86, ywg = y0 + sh * 0.80, Lt = sh * 0.42;
      ctx.save(); ctx.strokeStyle = "rgba(255,186,30,.9)"; ctx.lineWidth = 2.2 * us; ctx.setLineDash([9, 7]); ctx.lineDashOffset = -tm * 34;
      [[xs, ysg], [xw, ywg]].forEach(function(q){ for (var j = -1; j <= 1; j++){ ctx.beginPath(); ctx.moveTo(sx + j * rs * 0.5, sy + rs * 0.9); ctx.lineTo(q[0] + j * 26 * us + (q[0] < sx ? 22 : -22) * us, q[1] - 6 * us); ctx.stroke(); } });
      ctx.restore();
      S.draw.label(c, "même soleil : " + PW + " W pour chacun", sx, sy + rs * 1.9 + 8, {color: pal.amber, size: Math.max(10.5, 12 * us)});
      /* chaleur qui ondule au-dessus du sable brûlant */
      var shim = Math.max(0, Math.min(1, (ts - 35) / 40));
      if (shim > 0){ ctx.save(); ctx.strokeStyle = "rgba(255,255,255," + (0.5 * shim) + ")"; ctx.lineWidth = 1.6;
        for (var hs = 0; hs < 7; hs++){ var hx = x0 + sw * (0.03 + hs * 0.06), base = y0 + sh * (0.62 + (hs % 3) * 0.08), ph2 = (tm * 0.6 + hs * 0.37) % 1; ctx.globalAlpha = Math.sin(ph2 * Math.PI);
          ctx.beginPath(); for (var q2 = 0; q2 <= 30; q2 += 3){ var yy2 = base - ph2 * 22 * us - q2 * us; q2 ? ctx.lineTo(hx + Math.sin(q2 * 0.35 + tm * 6 + hs) * 3 * us, yy2) : ctx.moveTo(hx, yy2); } ctx.stroke(); }
        ctx.restore(); }
      /* baigneur dans la mer */
      var bx = x0 + sw * 0.70, by = y0 + sh * 0.60 + Math.sin(tm * 2) * 2 * us, ur = us;
      ctx.save(); ctx.strokeStyle = "rgba(255,255,255,.8)"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.ellipse(bx, by + 9 * ur, 22 * ur, 4 * ur, 0, 0, 6.2832); ctx.stroke();
      ctx.strokeStyle = "#e7b08a"; ctx.lineWidth = 5 * ur; ctx.lineCap = "round"; var sa = tm * 2.4;
      ctx.beginPath(); ctx.moveTo(bx - 8 * ur, by + 6 * ur); ctx.lineTo(bx - 8 * ur - Math.cos(sa) * 16 * ur, by + 6 * ur - Math.abs(Math.sin(sa)) * 14 * ur); ctx.stroke();
      ctx.fillStyle = "#e7b08a"; ctx.beginPath(); ctx.arc(bx, by, 9 * ur, 0, 6.2832); ctx.fill();
      ctx.fillStyle = "#e8513e"; ctx.beginPath(); ctx.arc(bx, by - 1 * ur, 9.4 * ur, Math.PI, 0); ctx.fill();
      ctx.fillStyle = "#1d2433"; ctx.fillRect(bx + 1 * ur, by + 0.5 * ur, 7 * ur, 2.6 * ur);
      ctx.fillStyle = "rgba(62,166,212,.85)"; ctx.fillRect(bx - 14 * ur, by + 6 * ur, 28 * ur, 6 * ur); ctx.restore();
      /* thermomètres */
      /* partie enfouie : petit monticule de sable ; partie immergée : vue à travers l'eau */
      var sandBury = function(yG){ ctx.save(); ctx.fillStyle = "rgba(150,105,45,.25)"; ctx.beginPath(); ctx.ellipse(xs + 4, yG + 4, 30 * us, 6 * us, 0, 0, 6.2832); ctx.fill();
        ctx.fillStyle = lin(0, yG - 9 * us, 0, yG + 5, [[0, "#f6e2b4"], [1, "#d8b471"]]); ctx.beginPath(); ctx.moveTo(xs - 26 * us, yG + 4); ctx.quadraticCurveTo(xs - 10 * us, yG - 12 * us, xs, yG - 9 * us); ctx.quadraticCurveTo(xs + 12 * us, yG - 12 * us, xs + 26 * us, yG + 4); ctx.closePath(); ctx.fill(); ctx.restore(); };
      var seaBury = function(yG, yEnd){ ctx.save(); ctx.globalAlpha = 0.45; ctx.fillStyle = "#c9e4f2"; S.draw.rrect(c, xw - 6 * us, yG, 12 * us, yEnd - yG - 10 * us, 5); ctx.fill(); ctx.fillStyle = "#d8402e"; ctx.beginPath(); ctx.arc(xw + 3, yEnd - 8 * us, 7 * us, 0, 6.2832); ctx.fill(); ctx.restore();
        ctx.save(); ctx.strokeStyle = "rgba(255,255,255,.85)"; ctx.lineWidth = 1.5; for (var rr = 0; rr < 2; rr++){ var ph3 = (tm * 0.5 + rr * 0.5) % 1; ctx.globalAlpha = 1 - ph3; ctx.beginPath(); ctx.ellipse(xw, yG, (10 + ph3 * 22) * us, (2.5 + ph3 * 4) * us, 0, 0, 6.2832); ctx.stroke(); } ctx.restore(); };
      var ys = thermo(xs, ysg, Lt, ts, ymax, step, sandBury), yw = thermo(xw, ywg, Lt, tw, ymax, step, seaBury);
      var dw = Math.max(72, 86 * us), dh = Math.max(36, 42 * us);
      S.draw.display(c, S.fmt(ts, 0) + " °C", xs, ys - dh / 2 - 8, {w: dw, h: dh, caption: "SABLE", size: Math.round(dh * 0.42), screen: ts > 45 ? "#ffe1d2" : "#e8f3ec", color: ts > 45 ? "#b0261a" : "#13233a"});
      S.draw.display(c, S.fmt(tw, 0) + " °C", xw, yw - dh / 2 - 8, {w: dw, h: dh, caption: "MER", size: Math.round(dh * 0.42), screen: "#dff0fb"});
      var lab1 = comp.value === "m" ? "1 kg de sable · c = 0,80" : "1 L de sable (1,6 kg) · c = 0,80", lab2 = comp.value === "m" ? "1 kg d'eau · c = 4,18" : "1 L d'eau (1 kg) · c = 4,18";
      S.draw.label(c, lab1, Math.max(x0 + 70 * us + 20, xs), yB - 12 * us - 4, {color: "#8a5a12", size: Math.max(10, 11.5 * us)});
      S.draw.label(c, lab2, Math.min(x0 + sw - 64 * us - 18, xw - 10), yB - 12 * us - 4, {color: pal.acc, size: Math.max(10, 11.5 * us)});
      /* l'enfant sur le sable */
      var mood = ts >= 45 ? 2 : ts >= 35 ? 1 : 0, kx = x0 + sw * 0.41, ky = y0 + sh * 0.91;
      kid(kx, ky, sh * 0.3, mood);
      if (mood === 2) bubble("Aïe ! Ça brûle !", kx + 4, ky - sh * 0.3 - 22 * us, pal.red, Math.max(11, 13 * us));
      else if (mood === 1) bubble("C'est chaud…", kx + 4, ky - sh * 0.3 - 22 * us, pal.amber, Math.max(11, 13 * us));
      if (mood === 2 && tw < 30) bubble("Ici, c'est frais !", bx, by - 16 * us, pal.acc, Math.max(10, 12 * us));
      S.draw.display(c, S.fmt(tv, 0) + " min", x0 + 50 * Math.max(0.8, us), y0 + 30 * Math.max(0.8, us), {w: Math.max(80, 92 * us), h: Math.max(36, 42 * us), caption: "AU SOLEIL", size: Math.round(Math.max(36, 42 * us) * 0.4)});
      ctx.restore();
      /* ---------- graphe ---------- */
      var gx = wide ? sw : 0, gy = wide ? 0 : sh, gw = wide ? W - sw : W, gh = wide ? H : GH;
      ctx.save(); ctx.fillStyle = "#ffffff"; ctx.fillRect(gx, gy, gw, gh); ctx.fillStyle = "#e3e7ed"; if (wide) ctx.fillRect(gx, gy, 1, gh); else ctx.fillRect(gx, gy, gw, 1); ctx.restore();
      S.draw.text(c, "Température des deux échantillons", gx + 12, gy + 14, {size: 12, align: "left", color: pal.grey});
      var ax = S.draw.axes(c, {x0: 0, x1: 60, y0: 0, y1: ymax, xl: "durée (min)", yl: "T (°C)", stepX: 10, stepY: step, l: gx + 50, r: W - gx - gw + 14, t: gy + 30, b: H - gy - gh + 34});
      S.draw.fn(c, ax, Ts, S.draw.tint(pal.amber, 0.3), 2); S.draw.fn(c, ax, Tw, S.draw.tint(pal.acc, 0.3), 2);
      S.draw.fn(c, ax, function(x){ return x <= tv + 1e-9 ? Ts(x) : NaN; }, pal.amber, 3.2); S.draw.fn(c, ax, function(x){ return x <= tv + 1e-9 ? Tw(x) : NaN; }, pal.acc, 3.2);
      S.draw.text(c, "sable", ax.X(60) - 6, ax.Y(Ts(60)) + 12, {size: 12, color: pal.amber, align: "right"}); S.draw.text(c, "eau", ax.X(60) - 6, ax.Y(Tw(60)) - 12, {size: 12, color: pal.acc, align: "right"});
      S.draw.line(c, ax.X(tv), ax.T, ax.X(tv), ax.B, pal.grey, 1.2, [4, 4]);
      S.draw.dot(c, ax.X(tv), ax.Y(ts), 6, pal.amber); S.draw.dot(c, ax.X(tv), ax.Y(tw), 6, pal.acc);
      if (ymax >= 100) S.draw.line(c, ax.X(0), ax.Y(100), ax.X(60), ax.Y(100), pal.red, 1, [3, 4]);
      var ds = ts - T0, dw2 = tw - T0, E = PW * tv * 60;
      ro.set(0, S.fmt(E / 1000, 1) + " kJ"); ro.set(1, S.fmt(ds, 1) + " K → " + S.fmt(ts, 0) + " °C"); ro.set(2, S.fmt(dw2, 1) + " K → " + S.fmt(tw, 0) + " °C"); ro.set(3, dw2 > 1e-9 ? S.fmt(ds / dw2, 1) : "—");
      var ratioTheo = comp.value === "m" ? CW / CS : CW / (CS * RS);
      nt.set(tw > 100 ? "L'eau dépasserait 100 °C : elle bouillirait, le modèle n'est plus valable. (Rapport théorique " + S.fmt(ratioTheo, 1) + ".)" : "Rapport théorique = c(eau)/c(sable)" + (comp.value === "v" ? " ÷ 1,6 (masse volumique du sable)" : "") + " = " + S.fmt(ratioTheo, 1) + " : il ne dépend ni de P ni de t.", tw > 100 ? "warn" : "");
    });
  }
});
