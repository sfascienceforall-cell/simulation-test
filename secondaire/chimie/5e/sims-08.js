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
/* Chapitre 8 · Équilibres chimiques et constante K */
SFA.sim({
  id: "c5-c08-boite", ch: "c08", tag: "Animation",
  titre: "Une boîte de particules : A ⇌ B qui ne s'arrête jamais",
  resume: "Chaque particule change de forme au hasard : les courbes se stabilisent, pas les particules.",
  but: "Choisis les vitesses des deux sens et lance la simulation. Observe les nombres de A et de B converger vers des valeurs stables, alors que des particules continuent à passer d'un état à l'autre.",
  aRetenir: "À l'équilibre, les quantités de A et de B ne varient plus, mais la réaction continue : la vitesse de A → B est égale à celle de B → A. C'est un équilibre DYNAMIQUE. Le rapport final B/A est égal à K = k₁/k₂ (ici k₁ : A → B ; k₂ : B → A).",
  piege: "Équilibre ne veut pas dire « moitié-moitié » : B/A = K. Si k₁ = 3·k₂, on a 3 B pour 1 A. Et les petites fluctuations (hasard) sont normales avec peu de particules : plus il y a de particules, plus la courbe est lisse.",
  build: function(k, S){
    var pal = S.draw.palette;
    var c = k.canvas(200), g = k.canvas(190);
    var N = k.slider("Nombre de particules", 20, 300, 10, 100, "", function(){ init(); });
    var k1 = k.slider("k₁ (A → B)", 0.05, 1, 0.05, 0.4, "/s"), k2 = k.slider("k₂ (B → A)", 0.05, 1, 0.05, 0.2, "/s");
    var start = k.seg("Départ", [["A", "tout en A"], ["B", "tout en B"]], "A", function(){ init(); });
    k.button("Relancer", function(){ init(); }, true);
    var ro = k.readouts(["Particules A", "Particules B", "K = k₁/k₂", "B/A mesuré", "A→B (par s)", "B→A (par s)"]);
    var nt = k.note("", "");
    var ps = [], hist = [], tt = 0, ev = [];
    function init(){ ps = []; hist = []; ev = []; tt = 0; for (var i = 0; i < N.value; i++) ps.push({x: Math.random(), y: Math.random(), vx: (Math.random() - 0.5) * 0.3, vy: (Math.random() - 0.5) * 0.3, s: start.value === "A" ? "A" : "B"}); }
    var lp = k.loop(function(dt){
      var h = Math.min(dt, 0.05), a1 = 1 - Math.exp(-k1.value * h), a2 = 1 - Math.exp(-k2.value * h);
      ps.forEach(function(p){
        p.x += p.vx * h; p.y += p.vy * h; if (p.x < 0 || p.x > 1) p.vx *= -1; if (p.y < 0 || p.y > 1) p.vy *= -1; p.x = Math.max(0, Math.min(1, p.x)); p.y = Math.max(0, Math.min(1, p.y));
        p.vx += (Math.random() - 0.5) * 0.4 * h; p.vy += (Math.random() - 0.5) * 0.4 * h;
        if (p.s === "A"){ if (Math.random() < a1){ p.s = "B"; ev.push({t: tt, d: 1}); } } else { if (Math.random() < a2){ p.s = "A"; ev.push({t: tt, d: -1}); } }
      });
      tt += h; while (ev.length && ev[0].t < tt - 4) ev.shift();
      if (!hist.length || tt - hist[hist.length - 1][0] >= 0.25){ var nA = ps.filter(function(p){ return p.s === "A"; }).length; hist.push([tt, nA]); if (hist.length > 400) hist.shift(); }
      k.redraw();
    });
    lp.play();
    k.draw(function(){
      c.clear(); g.clear();
      c.ctx.strokeStyle = pal.grey; c.ctx.lineWidth = 2; c.ctx.strokeRect(1, 1, c.W - 2, c.H - 2);
      var nA = 0; ps.forEach(function(p){ if (p.s === "A") nA++; C5.atom(c, 10 + p.x * (c.W - 20), 10 + p.y * (c.H - 20), 5, p.s === "A" ? "#9db8ee" : "#f2a3a3", ""); });
      var nB = ps.length - nA, K = k1.value / k2.value, tot = ps.length, Aeq = tot / (1 + K);
      var tmax = Math.max(40, hist.length ? hist[hist.length - 1][0] * 1.05 : 40), t0 = Math.max(0, tmax - 120);
      var ax = S.draw.axes(g, {x0: t0, x1: Math.max(t0 + 40, tmax), y0: 0, y1: tot, xl: "t (s)", l: 40, t: 20});
      S.draw.text(g, "nombre de particules (A bleu, B rouge)", 46, 10, {size: 12, align: "left", color: pal.grey});
      S.draw.line(g, ax.X(t0), ax.Y(Aeq), ax.X(ax.x1), ax.Y(Aeq), pal.acc, 1.2, [5, 4]); S.draw.line(g, ax.X(t0), ax.Y(tot - Aeq), ax.X(ax.x1), ax.Y(tot - Aeq), pal.red, 1.2, [5, 4]);
      for (var i = 1; i < hist.length; i++){ S.draw.line(g, ax.X(hist[i - 1][0]), ax.Y(hist[i - 1][1]), ax.X(hist[i][0]), ax.Y(hist[i][1]), pal.acc, 2.2); S.draw.line(g, ax.X(hist[i - 1][0]), ax.Y(tot - hist[i - 1][1]), ax.X(hist[i][0]), ax.Y(tot - hist[i][1]), pal.red, 2.2); }
      var win = Math.min(4, Math.max(tt, 0.2)), d1 = ev.filter(function(e){ return e.d === 1; }).length / win, d2 = ev.filter(function(e){ return e.d === -1; }).length / win;
      ro.set(0, nA); ro.set(1, nB); ro.set(2, S.fmt(K, 2)); ro.set(3, nA ? S.fmt(nB / nA, 2) : "—"); ro.set(4, S.fmt(d1, 1)); ro.set(5, S.fmt(d2, 1));
      nt.set("Les pointillés indiquent les valeurs d'équilibre attendues (A : " + S.fmt(Aeq, 0) + ", B : " + S.fmt(tot - Aeq, 0) + "). Regarde les deux dernières cases : à l'équilibre, A → B et B → A ont lieu à la même vitesse, en moyenne.", "");
    });
    init();
  }
});

/* <v8 c5-c08-constante-k> */
(function(){
var D = SFA.LX8;
/* refonte vague 8 (31/12/2026) : deux récipients scellés, deux départs différents ; les molécules réagissent dans les deux sens, le rapport final est le même */
var KQ = 50, NM = 20, KD = 3;   /* K à 450 °C environ ; une molécule dessinée = 1/20 = 0,05 mol/L ; vitesse arbitraire */
var CE = ["#a85a00", "#7a3fb5", "#1a5fa8"], NOM = ["H_{2}", "I_{2}", "HI"];
/* équilibre exact : (c + 2x)² = K (a − x)(b − x), racine du second degré comprise entre −c/2 et min(a, b) */
function eqHI(a, b, c){ if (a + b + c <= 0 || (c <= 0 && (a <= 0 || b <= 0))) return 0; var A = KQ - 4, B = -(KQ * (a + b) + 4 * c), C = KQ * a * b - c * c, d = Math.sqrt(Math.max(0, B * B - 4 * A * C)), x = (-B - d) / (2 * A); return D.clamp(x, -c / 2, Math.min(a, b)); }
/* avancement en fonction du temps, calculé une fois par pas de 0,02 s */
function cine(a, b, c, T){ var X = [0], x = 0, h = 0.004, i, j, xe = eqHI(a, b, c); for (i = 1; i <= T * 50; i++){ for (j = 0; j < 5; j++) x += h * KD * ((a - x) * (b - x) - (c + 2 * x) * (c + 2 * x) / KQ); X.push(x); } return {a: a, b: b, c: c, xe: xe, T: T, at: function(t){ if (t <= 0) return 0; var q = t * 50, n = Math.floor(q); if (n >= X.length - 1) return xe; return X[n] + (X[n + 1] - X[n]) * (q - n); }, conc: function(t){ var x = this.at(t); return [this.a - x, this.b - x, this.c + 2 * x]; }}; }
function sg3(v){ return v >= 0.9995 ? D.fx(v, 2) : v >= 0.09995 ? D.fx(v, 3) : v >= 0.009995 ? D.fx(v, 4) : v > 5e-6 ? D.fx(v, 5) : "0"; }
/* ---- gaz dessiné : molécules de deux atomes ; positions dans un carré unité ---- */
function Gaz(graine){ var s = graine, G = {m: [], ev: [], net: 0, gap: 0, dyn: 0, sens: 1}, R0; function al(){ s = (s * 16807) % 2147483647; return s / 2147483647; }
  G.init = function(a, b, c){ var i, L = []; s = graine; for (i = 0; i < Math.round(a * NM); i++) L.push(0); for (i = 0; i < Math.round(b * NM); i++) L.push(1); for (i = 0; i < Math.round(c * NM); i++) L.push(2); for (i = L.length - 1; i > 0; i--){ var j = Math.floor(al() * (i + 1)), z = L[i]; L[i] = L[j]; L[j] = z; }
    var n = L.length, nc = Math.max(1, Math.ceil(Math.sqrt(n * 0.85))), nl = Math.max(1, Math.ceil(n / nc)); G.m = L.map(function(q, i){ var an = al() * 6.283, v = 0.13 + 0.09 * al(); return {s: q, x: (i % nc + 0.5 + 0.5 * (al() - 0.5)) / nc, y: (Math.floor(i / nc) + 0.5 + 0.5 * (al() - 0.5)) / nl, vx: Math.cos(an) * v, vy: Math.sin(an) * v, a: al() * 6.283, w: (al() - 0.5) * 3, e: q === 0 ? [0, 0] : q === 1 ? [1, 1] : [0, 1], z: al(), ev: null}; }); G.ev = []; G.net = 0; G.gap = 0; G.dyn = 0; G.sens = 1; };
  /* sens : +1, H₂ + I₂ → 2 HI ; −1, 2 HI → H₂ + I₂ ; on prend les deux molécules libres les plus proches */
  G.lance = function(sens, asp){ var i, j, best = null, bd = 9; for (i = 0; i < G.m.length; i++){ var p = G.m[i]; if (p.ev || p.s !== (sens > 0 ? 0 : 2)) continue; for (j = 0; j < G.m.length; j++){ var q = G.m[j]; if (q.ev || j === i || q.s !== (sens > 0 ? 1 : 2) || sens < 0 && j < i) continue; var d = Math.hypot(p.x - q.x, (p.y - q.y) * asp); if (d < bd){ bd = d; best = [p, q]; } } }
    if (!best) return false; var e = {p: best[0], q: best[1], s: sens, t: 0, mx: D.clamp((best[0].x + best[1].x) / 2, 0.14, 0.86), my: D.clamp((best[0].y + best[1].y) / 2, 0.12, 0.88), an: al() * 0.8 - 0.4, P: null}; best[0].ev = best[1].ev = e; G.ev.push(e); G.net += sens; return true; };
  /* cible = nombre net de réactions voulu ; stable : à l'équilibre, un aller puis un retour, sans fin */
  G.pas = function(dt, cible, stable, asp){ G.gap -= dt; if (G.gap <= 0 && cible !== G.net){ G.lance(cible > G.net ? 1 : -1, asp); G.gap = 0.1; } else if (stable && cible === G.net && !G.ev.length && G.m.length){ G.dyn -= dt; if (G.dyn <= 0){ G.lance(G.sens, asp) || G.lance(-G.sens, asp); G.sens = -G.sens; G.dyn = 0.7; } } else if (stable && cible !== G.net) G.gap = Math.min(G.gap, 0);
    G.m.forEach(function(m){ if (m.ev) return; m.x += m.vx * dt; m.y += m.vy * dt / asp; m.a += m.w * dt; if (m.x < 0){ m.x = 0; m.vx = Math.abs(m.vx); } if (m.x > 1){ m.x = 1; m.vx = -Math.abs(m.vx); } if (m.y < 0){ m.y = 0; m.vy = Math.abs(m.vy); } if (m.y > 1){ m.y = 1; m.vy = -Math.abs(m.vy); } });
    G.ev.forEach(function(e){ e.t += dt; if (e.t >= 0.95){ e.fini = true; } }); };
  return G; }
SFA.sim({
  id: "c5-c08-constante-k", ch: "c08", tag: "Classique",
  titre: "Deux départs différents, la même constante K",
  resume: "H₂ + I₂ ⇌ 2 HI dans deux récipients : les molécules réagissent dans les deux sens, les quantités finales diffèrent, pas K.",
  but: "À gauche, on part des réactifs. À droite, c'est toi qui choisis : fais glisser les trois poignées du graphe de droite (ou les curseurs) pour changer les concentrations de départ. Attends l'équilibre, puis compare les deux rapports [HI]²/([H₂]·[I₂]).",
  aRetenir: "K = [HI]² / ([H₂]·[I₂]) à l'équilibre (concentrations en mol/L, à température donnée). K ne dépend pas des concentrations de départ : il ne dépend que de la réaction et de la température. Ici K ≈ 50 à environ 450 °C. L'équilibre chimique est au programme de Terminale.",
  piege: "K n'est pas une concentration et ne se lit pas sur les mélanges de départ : on utilise les concentrations à l'ÉQUILIBRE. K > 1 ne veut pas dire « réaction complète » : ici, même en partant de 1,0 mol/L de chaque réactif, il reste 0,22 mol/L de chacun. Les corps solides et le solvant ne figurent pas dans K.",
  build: function(k, S){
    var c = k.canvas(612, {studio: true}), V = D.view(c, 612), tick = D.clock(), U = {}, TF = 27.5, TX = 6, T2 = 15.2;
    var st = {T: 0, tg: 0, td: 0, d: [0, 0, 1], drag: -1, on2: false}, A = cine(1, 1, 0, TX + 3), B = cine(0, 0, 1, TX + 3), gA = Gaz(4711), gB = Gaz(90210);
    var s0 = k.slider("À droite, [H₂] de départ", 0, 1, 0.05, 0, "mol/L", function(v){ regle(0, v); }), s1 = k.slider("À droite, [I₂] de départ", 0, 1, 0.05, 0, "mol/L", function(v){ regle(1, v); }), s2 = k.slider("À droite, [HI] de départ", 0, 1, 0.05, 1, "mol/L", function(v){ regle(2, v); }), SL = [s0, s1, s2];
    k.button("1,0 HI seul", function(){ stop(); droite([0, 0, 1]); }); k.button("0,2 H₂ + 1,0 I₂", function(){ stop(); droite([0.2, 1, 0]); }); k.button("0,5 de chaque", function(){ stop(); droite([0.5, 0.5, 0.5]); });
    var demo = D.demo(k, start);
    var ro = k.readouts(["À droite, [H₂]", "À droite, [I₂]", "À droite, [HI]", "Sens de l'évolution à droite", "K, récipient de gauche", "K, récipient de droite"]), nt = D.note(k);
    function regle(i, v){ stop(); var d = st.d.slice(); d[i] = Math.round(v * 20) / 20; droite(d); }
    function droite(d){ st.d = d; SL.forEach(function(q, i){ q.set(d[i]); }); B = cine(d[0], d[1], d[2], TX + 3); gB.init(d[0], d[1], d[2]); st.td = 0; }
    function gauche(){ gA.init(1, 1, 0); st.tg = 0; }
    function stop(){ demo.stop(); }
    function start(){ st.drag = -1; st.on2 = false; gauche(); droite([0, 0, 1]); }
    function titre(t){ return D.titre(t, [[0, "Deux départs : même équilibre ?", ["H_{2} + I_{2} ⇌ 2 HI, vers 450 °C, récipients fermés", "H_{2} + I_{2} ⇌ 2 HI, vers 450 °C"]],
        [1.6, "Les réactifs, ou le produit", ["à gauche H_{2} et I_{2}, à droite HI seul"]],
        [3.4, "Ça réagit dans les deux sens", ["H_{2} + I_{2} donne 2 HI, et 2 HI redonne H_{2} + I_{2}", "aller : 2 HI ; retour : H_{2} + I_{2}"]],
        [6.9, "Équilibre : les courbes sont plates", ["les molécules réagissent encore, autant dans un sens que dans l'autre", "aller et retour se compensent"]],
        [8.8, "Les quantités sont différentes", ["[HI] = 1,56 mol/L à gauche, 0,780 mol/L à droite", "[HI] : 1,56 à gauche, 0,780 à droite"]],
        [11, [["K ≈ 50 des deux côtés", D.GREEN]], ["le même rapport [HI]^{2} / ([H_{2}]·[I_{2}])"]],
        [15, "Un autre départ, à droite", ["0,20 mol/L de H_{2} et 1,0 mol/L de I_{2}"]],
        [21.2, [["Encore K ≈ 50", D.GREEN]], ["il ne reste presque plus de H_{2}, mais le rapport est le même", "presque plus de H_{2}, mais même rapport"]],
        [24, "K ne dépend pas du départ", ["il ne dépend que de la réaction et de la température", "seulement de la réaction et de T"]]]); }
    /* ---- gestes : poignées des concentrations de départ, à droite ---- */
    c.pointer(function(type, q){ var p = V.pt(q), i, bd = 1e9, h = -1; if (!U.ax) return;
      if (type === "down" || type === "move") for (i = 0; i < 3; i++){ var d = Math.abs(p.x - U.px[i]) + Math.abs(p.y - U.ax.Y(st.d[i])) * 0.6; if (Math.abs(p.x - U.px[i]) < 13 && p.y > U.ax.T - 16 && p.y < U.ax.B + 14 && d < bd){ bd = d; h = i; } }
      if (type === "down" && h >= 0){ stop(); st.drag = h; pose(p); } else if (type === "drag" && st.drag >= 0) pose(p); else if (type === "up") st.drag = -1; else if (type === "move") c.cv.style.cursor = h >= 0 ? "ns-resize" : ""; });
    function pose(p){ var v = D.clamp(Math.round(U.ax.iy(p.y) * 20) / 20, 0, 1); if (v !== st.d[st.drag] || st.td > 0.3){ var d = st.d.slice(); d[st.drag] = v; droite(d); } }
    /* ---- dessin ---- */
    /* atomes en volume, dessinés une fois puis recopiés (fluide sur téléphone) */
    var IM = {}; function atome(ctx, x, y, r, e){ var key = e + "|" + r.toFixed(2), m = IM[key], n = 4, R = r + 1.5; if (!m){ m = IM[key] = document.createElement("canvas"); m.width = m.height = Math.ceil(2 * R * n); var g = m.getContext("2d"), o = m.width / 2; g.fillStyle = D.rad(g, o - r * n * 0.35, o - r * n * 0.4, r * n * 0.05, r * n * 1.1, e ? [[0, "#d9b8f5"], [0.4, "#8a4cc7"], [1, "#4c2380"]] : [[0, "#ffffff"], [0.5, "#dfe7f1"], [1, "#8796ab"]]); g.beginPath(); g.arc(o, o, r * n, 0, 6.2832); g.fill(); g.strokeStyle = e ? "rgba(50,20,90,.5)" : "rgba(50,70,100,.55)"; g.lineWidth = 0.8 * n; g.stroke(); } var w = m.width / n; ctx.drawImage(m, x - w / 2, y - w / 2, w, w); }
    function gaz(ctx, g, R, q){ var w = R[2] - R[0], h = R[3] - R[1], rH = 4.5 * q, rI = 7 * q, RA = [rH, rI], LL = [7.4 * q, 12.4 * q, 10.6 * q], O = [];
      function at(m){ var L = LL[m.s] / 2, X = R[0] + m.x * w, Y = R[1] + m.y * h, cx = Math.cos(m.a) * L, sy = Math.sin(m.a) * L, f = m.s === 2 ? 0.75 : 1; return [[X - cx * (m.s === 2 ? 1.25 : 1), Y - sy * (m.s === 2 ? 1.25 : 1)], [X + cx * f, Y + sy * f]]; }
      g.m.forEach(function(m){ if (!m.ev) O.push([m.z, function(){ var p = at(m); atome(ctx, p[0][0], p[0][1], RA[m.e[0]], m.e[0]); atome(ctx, p[1][0], p[1][1], RA[m.e[1]], m.e[1]); }]); });
      g.ev.forEach(function(e){ /* trapèze H H (à gauche) et I I (à droite) : les liaisons verticales deviennent horizontales, ou l'inverse */
        var X = R[0] + e.mx * w, Y = R[1] + e.my * h, hH = LL[0] / 2, hI = LL[1] / 2, dx = Math.sqrt(LL[2] * LL[2] - (hI - hH) * (hI - hH)) / 2 * 1.12, C = [[-dx, -hH, 0], [-dx, hH, 0], [dx, -hI, 1], [dx, hI, 1]].map(function(z){ return [X + z[0] * Math.cos(e.an) - z[1] * Math.sin(e.an), Y + z[0] * Math.sin(e.an) + z[1] * Math.cos(e.an), z[2]]; });
        if (!e.P){ var a = at(e.p), b = at(e.q); if (e.s > 0){ if (a[0][1] > a[1][1]) a.reverse(); if (b[0][1] > b[1][1]) b.reverse(); e.P = [a[0], a[1], b[0], b[1]]; } else { if (a[0][1] + a[1][1] > b[0][1] + b[1][1]){ var z = a; a = b; b = z; z = e.p; e.p = e.q; e.q = z; } e.P = [a[0], b[0], a[1], b[1]]; } }
        var u = D.ease(D.u(e.t, 0, 0.5)), Q = C.map(function(z, i){ return [D.lerp(e.P[i][0], z[0], u), D.lerp(e.P[i][1], z[1], u), z[2]]; });
        if (e.fini){ /* deux nouvelles molécules, là où sont leurs atomes */ var P1 = e.s > 0 ? [Q[0], Q[2]] : [Q[0], Q[1]], P2 = e.s > 0 ? [Q[1], Q[3]] : [Q[2], Q[3]]; [[e.p, P1, e.s > 0 ? 2 : 0, -1], [e.q, P2, e.s > 0 ? 2 : 1, 1]].forEach(function(z){ var m = z[0], a = z[1][0], b = z[1][1], f = z[2] === 2 ? 0.375 : 0.5, v = Math.hypot(m.vx, m.vy), n = e.an + (e.s > 0 ? z[3] * Math.PI / 2 : z[3] < 0 ? Math.PI : 0); m.s = z[2]; m.e = [a[2], b[2]]; m.a = Math.atan2(b[1] - a[1], b[0] - a[0]); m.x = (a[0] + (b[0] - a[0]) * (z[2] === 2 ? 0.625 : 0.5) - R[0]) / w; m.y = (a[1] + (b[1] - a[1]) * (z[2] === 2 ? 0.625 : 0.5) - R[1]) / h; m.vx = Math.cos(n) * v; m.vy = Math.sin(n) * v; m.ev = null; }); }
        O.push([2, function(){ var gl = Math.min(D.u(e.t, 0.3, 0.55), 1 - D.u(e.t, 0.7, 0.95)); if (gl > 0){ ctx.fillStyle = D.rad(ctx, X, Y, 0, 24 * q, [[0, "rgba(244,170,60," + (0.6 * gl).toFixed(3) + ")"], [1, "rgba(244,170,60,0)"]]); ctx.beginPath(); ctx.arc(X, Y, 24 * q, 0, 6.2832); ctx.fill(); } Q.forEach(function(z){ atome(ctx, z[0], z[1], RA[z[2]], z[2]); }); }]); });
      g.ev = g.ev.filter(function(e){ return !e.fini; }); O.sort(function(a, b){ return a[0] - b[0]; }); O.forEach(function(z){ z[1](); }); }
    /* récipient en verre scellé, posé sur une plaque chauffante ; teinte violette = diiode */
    function vase(ctx, x, y, w, h, ci){ var dk = D.dk(ctx), xm = x + w / 2; D.raw(ctx, function(){
        D.rr(ctx, x + 4, y + h + 3, w - 8, 11, 4); ctx.fillStyle = D.lin(ctx, 0, y + h + 3, 0, y + h + 14, dk ? [[0, "#5b6b85"], [1, "#38465e"]] : [[0, "#8d99a9"], [1, "#5f6b7a"]]); ctx.fill(); D.rr(ctx, x + 14, y + h + 1.5, w - 28, 4, 2); ctx.fillStyle = "#f08a3c"; ctx.fill();
        function forme(){ D.rr(ctx, x, y, w, h, 26); }
        ctx.save(); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.16)"; ctx.shadowBlur = 12; ctx.shadowOffsetY = 4; } forme(); ctx.fillStyle = dk ? "#1b2b45" : "#f8fbfe"; ctx.fill(); ctx.restore();
        forme(); ctx.fillStyle = "rgba(140,70,200," + (0.30 * Math.min(1, ci)).toFixed(3) + ")"; ctx.fill();
        D.rr(ctx, xm - 9, y - 13, 18, 15, 6); ctx.fillStyle = dk ? "#2a3d5e" : "#dfe9f4"; ctx.fill(); ctx.strokeStyle = dk ? "#8fb0dc" : "#8ba6c4"; ctx.lineWidth = 1.6; ctx.stroke(); }); }
    function reflet(ctx, x, y, w, h){ var dk = D.dk(ctx); D.raw(ctx, function(){ D.rr(ctx, x, y, w, h, 26); ctx.strokeStyle = dk ? "#8fb0dc" : "#8ba6c4"; ctx.lineWidth = 2.4; ctx.stroke(); D.line(ctx, [[x + 8, y + 32], [x + 8, y + h * 0.62]], dk ? "rgba(255,255,255,.22)" : "rgba(255,255,255,.95)", 3.4); }); }
    function rap(q){ return q[0] * q[1] > 1e-12 ? q[2] * q[2] / (q[0] * q[1]) : NaN; }
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, w2 = (W - 30) / 2, xg = [10, 20 + w2], tps = [st.tg, st.td], CI = [A, B], qs = [A.conc(tps[0]), B.conc(tps[1])], rr = qs.map(rap), fin = [tps[0] >= TX, tps[1] >= TX], i, vide = st.d[0] + st.d[1] + st.d[2] <= 0, bloque = !vide && st.d[2] <= 0 && (st.d[0] <= 0 || st.d[1] <= 0);
      var rev = [!on ? fin[0] : t >= 11, !on ? fin[1] : t >= 11 && t < 15.4 || t >= 21.2];
      if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2], null, 1, h[3]); }
      else if (vide) D.head(ctx, W, "Récipient de droite vide", ["remonte une des trois poignées pour y mettre du gaz", "remonte une des trois poignées"]);
      else if (bloque) D.head(ctx, W, "À droite, rien ne réagit", [(st.d[0] <= 0 ? "il manque H_{2}" : "il manque I_{2}") + " : sans lui, pas de réaction possible"]);
      else if (rev[0] && rev[1]) D.head(ctx, W, [["K ≈ 50 des deux côtés", D.GREEN]], ["départs différents, même rapport [HI]^{2} / ([H_{2}]·[I_{2}])", "départs différents, même rapport"]);
      else D.head(ctx, W, "En route vers l'équilibre", [B.xe > 0 ? "à droite, il se forme plus de HI qu'il n'en disparaît" : B.xe < 0 ? "à droite, il disparaît plus de HI qu'il ne s'en forme" : "à droite, le mélange est déjà à l'équilibre"]);
      /* ---- les deux récipients ---- */
      for (i = 0; i < 2; i++){ var x = xg[i], g = i ? gB : gA, dd = i ? st.d : [1, 1, 0]; D.card(ctx, x, 90, w2, 224); var dep = dd.map(function(v, j){ return v > 0 ? D.fx(v, Math.abs(v * 10 - Math.round(v * 10)) < 1e-6 ? 1 : 2) + " " + NOM[j] : ""; }).filter(function(z){ return z; }).join(" + ") || "vide";
        D.T(ctx, "départ (mol/L)", x + 12, 105, {s: 12.6, w: 700, c: D.MUT, a: "left"}); D.fit(ctx, [dep, dep.replace(/ /g, "\u2009")], x + 12, 122, w2 - 22, {s: mob ? 14 : 16, w: 800, a: "left"});
        var vx = x + (mob ? 9 : 14), vw = w2 - (mob ? 18 : 28), vy = 148, vh = 146; vase(ctx, vx, vy, vw, vh, qs[i][1]); var q = (mob ? 0.86 : 1.12) * (g.m.length > 46 ? 0.88 : 1), mr = 13 * q; D.raw(ctx, function(){ gaz(ctx, g, [vx + mr, vy + mr, vx + vw - mr, vy + vh - mr], q); }); reflet(ctx, vx, vy, vw, vh); }
      /* ---- concentrations au cours du temps ---- */
      var ym = Math.max(2, Math.ceil((Math.max(qs[1][2], B.c + 2 * B.xe, 1.6) + 0.1) * 2) / 2), Tt = 338, Bb = 470;
      for (i = 0; i < 2; i++){ x = xg[i]; D.card(ctx, x, 322, w2, 176); var gu = i ? (mob ? 58 : 74) : (mob ? 32 : 40), L = x + gu, Rr = x + w2 - (mob ? 34 : 44), yt = []; for (var v = 0; v <= ym + 1e-9; v += ym > 2.5 ? 1 : 0.5) yt.push([v, i ? null : D.nz(v, 1)]);
        var ax = D.plot(ctx, {L: L, R: Rr, T: Tt, B: Bb, x0: 0, x1: TX, y0: 0, y1: ym, xt: [], yt: yt}); D.T(ctx, "temps", Rr + (mob ? 28 : 34), Bb + 13, {s: 12.4, w: 700, c: D.MUT, a: "right"}); D.T(ctx, "mol/L", L + 6, Tt - 4, {s: 12.4, w: 700, c: D.MUT, a: "left"});
        var C = CI[i], te = Math.min(TX, tps[i]), Yl = [];
        [0, 1, 2].forEach(function(j){ if (i && vide) return; var P = [], n = Math.max(1, Math.round(te * 14)), z; for (z = 0; z <= n; z++) P.push([ax.X(te * z / n), ax.Y(C.conc(te * z / n)[j])]); D.line(ctx, P, CE[j], j === 1 ? 2.6 : 3, j === 1 && Math.abs(C.a - C.b) < 0.02 ? [7, 6] : null); D.disc(ctx, P[n][0], P[n][1], 3.6, CE[j]); Yl.push([j, P[n][1]]); });
        /* noms au bout des courbes, écartés si besoin */
        Yl.sort(function(a, b){ return a[1] - b[1]; }); for (var z = 0; z < 3; z++) for (var n = 1; n < Yl.length; n++) if (Yl[n][1] - Yl[n - 1][1] < 15){ var m = (Yl[n][1] + Yl[n - 1][1]) / 2; Yl[n - 1][1] = m - 7.6; Yl[n][1] = m + 7.6; } var ds = Yl.length ? Math.max(0, Yl[Yl.length - 1][1] - (Bb - 10)) : 0;
        Yl.forEach(function(q){ D.T(ctx, NOM[q[0]], ax.X(te) + 8, q[1] - ds, {s: 13.5, w: 800, c: CE[q[0]], a: "left", halo: true}); });
        if (i){ U.ax = ax; U.px = [0, 1, 2].map(function(j){ return L - (mob ? 47 : 59) + j * (mob ? 17 : 21); }); U.px.forEach(function(px, j){ D.raw(ctx, function(){ D.line(ctx, [[px, ax.Y(0)], [px, ax.Y(1)]], dk ? "rgba(150,180,230,.25)" : "rgba(19,35,58,.13)", 4); }); D.line(ctx, [[px, ax.Y(0)], [px, ax.Y(st.d[j])]], CE[j], 4); D.dot(ctx, px, ax.Y(st.d[j]), CE[j], mob ? 6 : 7); if (!on && st.drag < 0) D.appel(ctx, px, ax.Y(st.d[j]), 8, CE[j], st.T + j * 0.3); }); D.T(ctx, "départ", U.px[1], Bb + 18, {s: 12.4, w: 700, c: D.MUT}); } }
      /* ---- le rapport ---- */
      for (i = 0; i < 2; i++){ x = xg[i]; D.card(ctx, x, 506, w2, 96); var Q = qs[i], ok = !isNaN(rr[i]) && !(i && (vide || bloque)), rv = rev[i] && ok; D.eq(ctx, ["[HI]^{2} / ([H_{2}]·[I_{2}])"], x + w2 / 2, 524, {s: mob ? 13 : 15, a: "center", c: D.MUT, mx: w2 - 8});
        if (!ok){ if (i && (vide || bloque)) D.T(ctx, "pas défini", x + w2 / 2, 562, {s: 14.5, w: 800, c: D.MUT}); else { var qui = Q[0] <= 1e-9 && Q[1] <= 1e-9 ? "HI seul" : Q[0] <= 1e-9 ? "pas de H_{2}" : "pas de I_{2}"; D.T(ctx, qui + " :", x + w2 / 2, 553, {s: 14.5, w: 800, c: D.MUT}); D.fit(ctx, ["pas encore calculable"], x + w2 / 2, 573, w2 - 16, {s: 14.5, w: 800, c: D.MUT}); } continue; }
        var res = rv ? " ≈ 50" : on ? " = ?" : rr[i] > 995 ? " ≫ 50" : " ≈ " + (rr[i] < 99.5 ? D.fx(rr[i], rr[i] < 9.95 ? 1 : 0) : D.fx(Math.round(rr[i] / 10) * 10, 0)); D.eq(ctx, [{f: [[[sg3(Q[2]) + "^{2}", CE[2]]], [[sg3(Q[0]), CE[0]], " × ", [sg3(Q[1]), CE[1]]]]}, [res, rv ? D.GREEN : D.INK]], x + w2 / 2, 566, {s: mob ? 16 : 20, a: "center", mx: w2 - 14}); }
      V.end();
      /* ---- cases et note ---- */
      var u = " mol/L"; [0, 1, 2].forEach(function(j){ ro.set(j, sg3(qs[1][j]) + u); }); ro.set(3, vide || bloque ? "aucune évolution" : fin[1] || Math.abs(B.xe) < 1e-9 ? "équilibre" : B.xe > 0 ? "sens direct (HI se forme)" : "sens inverse (HI disparaît)"); ro.set(4, rev[0] ? "≈ 50" : "?"); ro.set(5, vide || bloque ? "pas défini" : rev[1] ? "≈ 50" : "?");
      if (on) nt(t < 11 ? "Une molécule dessinée vaut 0,05 mol/L. Halo orange : deux molécules se rencontrent et échangent un atome. La teinte violette est celle du diiode I₂. Durées arbitraires." : t < 15 ? "Les concentrations finales ne sont pas les mêmes, mais [HI]²/([H₂]·[I₂]) l'est : c'est la constante d'équilibre K." : t < 21.2 ? "On vide le récipient de droite et on recommence avec d'autres quantités. Que va devenir le rapport ?" : "Trois départs, trois équilibres différents, une seule valeur de K à cette température.", t >= 11 && t < 15 || t >= 21.2 ? "ok" : "");
      else if (vide) nt("Le récipient de droite est vide : choisis des concentrations de départ.", "warn"); else if (bloque) nt("Il manque un réactif et il n'y a pas de HI : aucune réaction n'est possible et le rapport n'est pas défini. Ajoute un peu de l'espèce manquante.", "warn");
      else if (rev[1]) nt("À droite : " + sg3(qs[1][2]) + "² / (" + sg3(qs[1][0]) + " × " + sg3(qs[1][1]) + ") ≈ 50. Change le départ : l'équilibre change, pas K. Les molécules réagissent encore, autant dans un sens que dans l'autre.", "ok");
      else nt("Le rapport se calcule à chaque instant ; il ne vaut K qu'une fois l'équilibre atteint. Une molécule dessinée vaut 0,05 mol/L ; durées arbitraires."); }
    function avance(dt){ var asp = 146 / Math.max(120, (V.W - 30) / 2 - 20), h = dt, d; while (h > 0){ d = Math.min(h, 0.05); h -= d; st.tg += d; st.td += d; gA.pas(d, Math.round(A.at(st.tg) * NM), st.tg > 5, asp); gB.pas(d, Math.round(B.at(st.td) * NM), st.td > 5, asp); } }
    start(); k.draw(render);
    k.loop(function(){ var dt = tick(); st.T += dt;
      if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else if (demo.t >= T2 && !st.on2){ st.on2 = true; droite([0.2, 1, 0]); } }
      avance(st.drag >= 0 ? Math.min(dt, 0.02) : dt); if (demo.on && demo.t < 0.9){ st.tg = st.td = 0; } render(); }).play();
  }
});
})();
/* </v8 c5-c08-constante-k> */

/* <v8 c5-c08-quotient> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : le quotient Q calculé en grand, puis son point qui marche sur l'axe jusqu'à K ; le sens de la marche est le sens de la réaction */
var M = D.M, H = 620, K = 50, KF = 0.5, KR = 0.01, NP = 12;
SFA.sim({
  id:"c5-c08-quotient", ch:"c08", tag:"Méthode",
  titre:"Q ou K ? Dans quel sens évolue le système",
  resume:"On calcule Q avec les concentrations du moment, on le place à côté de K : Q marche toujours vers K, et cela donne le sens de la réaction.",
  but:"Attrape le point rouge Q et tire-le où tu veux (ou règle les trois concentrations de départ). Prévois le sens, puis regarde le mélange évoluer jusqu'à Q = K = 50.",
  aRetenir:"Q a la même forme que K mais avec les concentrations du moment. Q < K : le système évolue vers la droite (plus de produits). Q > K : vers la gauche. Q = K : équilibre. Au cours de l'évolution, Q s'approche de K et l'atteint. En Terminale, ce quotient de réaction se note aussi Qᵣ.",
  piege:"Q et K ne sont égaux qu'à l'équilibre. Q > K ne veut pas dire que la réaction a « fini » : il y a trop de produits par rapport à l'équilibre, et la réaction inverse prend le dessus. K dépend de la température : ici, 50 est la valeur vers 450 °C. Les vitesses de la simulation sont arbitraires (seul le résultat final compte).",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 27.5, T0 = 0, G = {}, drag = false;
    var a = k.slider("[H₂] au départ", 0, 1.5, 0.05, 0.5, "mol/L", chg), b = k.slider("[I₂] au départ", 0, 1.5, 0.05, 0.5, "mol/L", chg), d = k.slider("[HI] au départ", 0, 2.5, 0.05, 1.5, "mol/L", chg);
    var st = {a:0.5, b:0.5, c:1.5, x:0}, run = 0, hold = 1e9;      /* run = temps d'évolution écoulé ; hold = attente avant le départ */
    k.button("Laisser évoluer", function(){ demo.stop(); init(); hold = 0; }, true); k.button("Revenir au départ", function(){ demo.stop(); init(); hold = 1e9; });
    var demo = D.demo(k, function(){ drive(0); }), ro = k.readouts(["Q = [HI]² / ([H₂][I₂])", "K", "Comparaison", "Le système évolue…"]), nt = D.note(k);
    function chg(){ demo.stop(); init(); hold = 2.2; }
    function init(){ st = {a:+a.value, b:+b.value, c:+d.value, x:0}; run = 0; }
    /* évolution exacte : dx/dt = kf (a − x)(b − x) − kr (c + 2x)², solution par les deux racines ; l'échelle de temps est adaptée au mélange */
    function racines(s){ var A = KF - 4 * KR, B = -KF * (s.a + s.b) - 4 * KR * s.c, C = KF * s.a * s.b - KR * s.c * s.c, q = Math.sqrt(Math.max(0, B * B - 4 * A * C)); return [(-B - q) / (2 * A), (-B + q) / (2 * A)]; }
    function xde(s, t){ var r = racines(s), e; if (r[1] - r[0] < 1e-9) return 0; e = r[0] / r[1] * Math.exp(-t * 0.95); return (r[0] - e * r[1]) / (1 - e); }
    function mix(s, x){ var A = Math.max(0, s.a - x), B = Math.max(0, s.b - x), C = Math.max(0, s.c + 2 * x), nul = C < 1e-9 && (A < 1e-9 || B < 1e-9), inf = !nul && A * B < 1e-9; return {a:A, b:B, c:C, nul:nul, inf:inf, Q:nul ? 1 : inf ? 1e9 : C * C / (A * B)}; }
    /* ---- démo : deux mélanges faits avec les mêmes atomes ---- */
    function drive(t){ var s2 = t >= 11.8, u = (s2 ? t - 18.8 : t - 7.6) * 1.3, s = s2 ? [0.1, 0.1, 2.3] : [0.5, 0.5, 1.5]; if (+a.value !== s[0] || +d.value !== s[2] || +b.value !== s[1]){ a.set(s[0]); b.set(s[1]); d.set(s[2]); } st = {a:s[0], b:s[1], c:s[2], x:0}; st.x = u > 0 ? xde(st, u) : 0; if (u > 4.7) st.x = racines(st)[0]; }
    var TI = [[0, "Dans quel sens ça réagit ?"],
      [3.2, [["*Q* = 9 < 50", "RO"], [" : vers la droite"]], ["*K* = 50 : la valeur à l'équilibre"]],
      [7.6, [["*Q* grandit", "RO"], [" et rejoint *K*"]]],
      [11.8, "Autre mélange : trop de HI"],
      [14.4, [["*Q* = 529 > 50", "RO"], [" : vers la gauche"]], ["trop de HI : il se défait en H_{2} et I_{2}", "trop de HI : il se défait"]],
      [18.8, [["*Q* diminue", "RO"], [" et rejoint *K*"]]],
      [22.9, [["*Q* marche toujours vers *K*", "RO"]], ["venu de gauche ou de droite, il s'arrête à 50"]]];
    function fq(q){ return D.nz(q, q < 10 ? 2 : q < 100 ? 1 : 0); }
    /* ---- gestes : tirer Q change le mélange sans changer les atomes ---- */
    c.pointer(function(type, q){ var p = V.pt(q), A = G.ax; if (!A) return; var sur = Math.hypot(p.x - G.qx, p.y - A.y) < 26, amp = D.inBox(G.amp, p);
      if (type === "move"){ c.cv.style.cursor = sur ? "grab" : amp ? "pointer" : "default"; return; }
      if (type === "down"){ if (sur){ demo.stop(); var m = mix(st, st.x); drag = true; cale(m); } else if (amp){ demo.stop(); init(); hold = 0; } }
      if (type === "drag" && drag){ var lq = A.ix(p.x), best = null, bd = 1e9, n; for (n = -30; n <= 30; n++){ var z = {a:+(st.a - 0.05 * n).toFixed(2), b:+(st.b - 0.05 * n).toFixed(2), c:+(st.c + 0.1 * n).toFixed(2)}; if (z.a < -1e-9 || z.b < -1e-9 || z.c < -1e-9 || z.a > 1.5 || z.b > 1.5 || z.c > 2.5) continue; var w = mix(z, 0), l = w.nul ? 0 : D.clamp(Math.log(Math.max(w.Q, 1e-9) / K) / Math.LN10, -A.d, A.d), e = Math.abs(l - lq); if (e < bd){ bd = e; best = z; } } if (best){ a.set(best.a); b.set(best.b); d.set(best.c); init(); hold = 1e9; } }
      if (type === "up" && drag){ drag = false; hold = 1.1; } });
    /* recale le mélange courant sur les pas des curseurs */
    function cale(m){ var n = Math.round((m.c - st.c) / 0.1), z = {a:+(st.a - 0.05 * n).toFixed(2), b:+(st.b - 0.05 * n).toFixed(2), c:+(st.c + 0.1 * n).toFixed(2)}; if (z.a >= 0 && z.b >= 0 && z.c >= 0 && z.a <= 1.5 && z.b <= 1.5 && z.c <= 2.5){ a.set(z.a); b.set(z.b); d.set(z.c); } init(); hold = 1e9; }
    /* ---- molécules : des rencontres H₂ + I₂ → 2 HI et l'inverse, en nombre toujours conforme aux concentrations ---- */
    var P = [], EV = [], cle = "", navette = 0, sd = 7; function rnd(){ sd = (sd * 16807) % 2147483647; return sd / 2147483647; }
    function neuf(tp, x, y){ var g = rnd() * 6.283; return {t:tp, x:x == null ? 0.04 + 0.92 * rnd() : x, y:y == null ? 0.1 + 0.8 * rnd() : y, vx:Math.cos(g), vy:Math.sin(g), r:rnd() * 6.28, w:(rnd() - 0.5) * 2.4, e:0}; }
    function peuple(n){ EV = []; [0, 1, 2].forEach(function(tp){ var L = P.filter(function(m){ return m.t === tp; }), i; L.forEach(function(m){ m.e = 0; }); for (i = L.length; i < n[tp]; i++) L.push(neuf(tp)); L.length = n[tp]; P = P.filter(function(m){ return m.t !== tp; }).concat(L); }); }
    function paire(tp, tq, asp){ var A = P.filter(function(m){ return m.t === tp && !m.e; }), B = P.filter(function(m){ return m.t === tq && !m.e; }), bd = 9, r = null; A.forEach(function(m){ B.forEach(function(n){ if (m === n) return; var e = Math.hypot((m.x - n.x) * asp, m.y - n.y); if (e < bd){ bd = e; r = [m, n]; } }); }); return r; }
    function lance(dir, asp){ var r = dir > 0 ? paire(0, 1, asp) : paire(2, 2, asp); if (!r) return; r[0].e = r[1].e = 1; EV.push({d:dir, m:r, u:0, x:(r[0].x + r[1].x) / 2, y:D.clamp((r[0].y + r[1].y) / 2, 0.16, 0.84)}); }
    /* les molécules se repoussent un peu : elles ne se recouvrent presque jamais */
    function ecarte(dt, asp){ for (var i = 0; i < P.length; i++) for (var j = 0; j < i; j++){ var A = P[i], B = P[j]; if (A.e || B.e) continue; var ex = (A.x - B.x) * asp, ey = A.y - B.y, ed = Math.hypot(ex, ey), s0 = (A.t && B.t ? 0.040 : 0.032) * (G.ms || 7); if (ed < s0 && ed > 1e-4){ var z = (s0 - ed) / ed * Math.min(0.5, dt * 5); A.x += ex * z / asp; B.x -= ex * z / asp; A.y += ey * z; B.y -= ey * z; } } P.forEach(function(m){ m.x = D.clamp(m.x, 0.02, 0.98); m.y = D.clamp(m.y, 0.05, 0.95); }); }
    function bouge(dt, asp, dyn){ var n0 = [Math.round(st.a * NP), Math.round(st.b * NP), Math.round(st.c * NP)], kk = n0.join() + "|" + [st.a, st.b, st.c].join(); if (kk !== cle){ cle = kk; peuple(n0); for (var g = 0; g < 80; g++) ecarte(0.1, asp); }
      var but = D.clamp(Math.round(st.x * NP), -Math.floor(n0[2] / 2), Math.min(n0[0], n0[1])), fait = n0[0] - P.filter(function(m){ return m.t === 0; }).length, att = EV.reduce(function(s, e){ return s + e.d; }, 0);
      if (but > fait + att) lance(1, asp); else if (but < fait + att) lance(-1, asp); else if (dyn && !EV.length && (navette -= dt) < 0){ navette = 0.5; lance(1, asp); lance(-1, asp); }
      P.forEach(function(m){ m.r += m.w * dt; if (m.e) return; var v = 0.085; m.x += m.vx * v * dt / asp * 2; m.y += m.vy * v * dt * 2; if (m.x < 0.035){ m.x = 0.035; m.vx = Math.abs(m.vx); } if (m.x > 0.965){ m.x = 0.965; m.vx = -Math.abs(m.vx); } if (m.y < 0.09){ m.y = 0.09; m.vy = Math.abs(m.vy); } if (m.y > 0.91){ m.y = 0.91; m.vy = -Math.abs(m.vy); } });
      ecarte(dt, asp);
      EV = EV.filter(function(e){ e.u += dt / 0.55; var q = Math.min(1, dt * 7); e.m.forEach(function(m, i){ m.x += (e.x + (i ? 0.03 : -0.03) / asp * 2 - m.x) * q; m.y += (e.y - m.y) * q; }); if (e.u < 1) return true;
        P = P.filter(function(m){ return e.m.indexOf(m) < 0; }); var g = rnd() * 6.28, tp = e.d > 0 ? [2, 2] : [0, 1]; tp.forEach(function(z, i){ var m = neuf(z, e.x + (i ? 0.045 : -0.045) / asp * 2, e.y); m.vx = Math.cos(g + i * 3.14); m.vy = Math.sin(g + i * 3.14); P.push(m); }); return false; }); }
    var ESP = ["BL", "VE", "OR"];
    function mol(ctx, m, x, y, s){ var co = Math.cos(m.r), si = Math.sin(m.r), L = m.t === 0 ? [[-0.72, 0.85], [0.72, 0.85]] : m.t === 1 ? [[-1.28, 1.5], [1.28, 1.5]] : [[-1.28, 0.85], [0.62, 1.5]], f = M.pale(ctx, ESP[m.t], 0.72); L.forEach(function(q){ M.cercle(ctx, x + co * q[0] * s, y + si * q[0] * s, q[1] * s, ESP[m.t], 1.5, f); }); }
    /* ---- dessin ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), on = demo.on, t = demo.t, h = D.titre(t, TI), mob = W < 420, m = mix(st, st.x), lr = m.nul ? 0 : m.inf ? 9 : Math.log(Math.max(m.Q, 1e-9) / K), eq = !m.nul && !m.inf && Math.abs(lr) < 0.012, q = eq ? K : m.Q, su = on && (t < 3.2 || t >= 11.8 && t < 14.4), dr = !su && !m.nul && !eq && lr < 0, ga = !su && !m.nul && !eq && lr > 0, L = 20, R = W - 20;
      M.page(ctx, W, H); G.eq = eq;
      if (on) M.head(ctx, W, h[1], h[2], h[0] ? D.u(t, h[0], h[0] + 0.3) : 1); else M.head(ctx, W, m.nul ? "Rien ne peut réagir" : eq ? [["*Q* = *K*", "RO"], [" : équilibre"]] : [[m.inf ? "*Q* infini" : "*Q* " + (dr ? "<" : ">") + " *K*", "RO"], [dr ? " : vers la droite" : " : vers la gauche"]], m.nul ? "il faut du HI, ou bien H_{2} et I_{2} ensemble" : eq ? ["les deux réactions se compensent exactement", "les deux réactions se compensent"] : dr ? ["il manque du HI : H_{2} et I_{2} réagissent", "il manque du HI"] : ["trop de HI : il se défait en H_{2} et I_{2}", "trop de HI : il se défait"]);
      /* 1. le quotient, avec les nombres du moment */
      var dc = st.x ? 3 : 2, n3 = function(v){ return st.x ? D.fx(v, 3) : D.nz(v, 2); }, qs = function(n){ return [["*Q*", "RO"], " = ", {f:[[["[HI]^{2}", "OR"]], [["[H_{2}]", "BL"], " ", ["[I_{2}]", "VE"]]]}, " = ", {f:[[[n[2] + "^{2}", "OR"]], [[n[0], "BL"], " × ", [n[1], "VE"]]]}]; }, tp = qs(["0,000", "0,000", "0,000"]), es = 38, mx = W - 32, qt = " ≈ " + (m.inf || m.nul || q < 1000 ? "00,0" : "0 000"), wt = M.eqb(ctx, tp, es).w + M.w(ctx, qt, es); if (wt > mx) es *= mx / wt;
      /* la formule entière est centrée dès le début, avec « ? » tant que Q n'est pas calculé */
      var ye = 126, dq = q < 10 ? 2 : q < 100 ? 1 : 0, fin = su ? [" = ", ["?", "RO"]] : m.nul ? [[" : indéfini", "RO"]] : m.inf ? [[" → ∞", "RO"]] : [(st.x || Math.abs(q - +q.toFixed(dq)) > 1e-9 ? " ≈ " : " = "), [fq(q), "RO"]], e1 = qs([n3(m.a), n3(m.b), n3(m.c)]).concat(fin), e0 = (W - M.eqb(ctx, e1, es).w) / 2; G.e0 = G.e0 == null || Math.abs(G.e0 - e0) > 60 || G.W !== W ? e0 : G.e0 + (e0 - G.e0) * 0.12; G.W = W; G.e0 = Math.max(14, Math.min(G.e0, W - 16 - M.eqb(ctx, e1, es).w));
      M.eq(ctx, e1, G.e0, ye, {s:es, a:"left", mx:mx});
      /* 2. l'ampoule scellée où les molécules se rencontrent */
      var y0 = 182, y1 = 338, x0 = L, x1 = R - 26, r = (y1 - y0) / 2 * 0.62, ym = (y0 + y1) / 2; G.amp = [x0, y0, x1, y1]; G.asp = (x1 - x0) / (y1 - y0);
      D.raw(ctx, function(){ ctx.save(); ctx.strokeStyle = M.col(ctx, "EN"); ctx.lineWidth = 2; ctx.lineJoin = "round"; ctx.beginPath(); ctx.moveTo(x0 + r, y0); ctx.lineTo(x1 - r, y0); ctx.bezierCurveTo(x1 - r * 0.2, y0, x1, ym - 26, x1 + 3, ym - 5); ctx.lineTo(x1 + 24, ym - 2); ctx.quadraticCurveTo(x1 + 27, ym, x1 + 24, ym + 2); ctx.lineTo(x1 + 3, ym + 5); ctx.bezierCurveTo(x1, ym + 26, x1 - r * 0.2, y1, x1 - r, y1); ctx.lineTo(x0 + r, y1); ctx.arcTo(x0, y1, x0, y1 - r, r); ctx.lineTo(x0, y0 + r); ctx.arcTo(x0, y0, x0 + r, y0, r); ctx.closePath(); ctx.stroke(); ctx.restore(); });
      var ms = G.ms = mob ? 5.6 : 7, mg = ms * 2.9; function MX(u, v){ var z = Math.abs(v - 0.5) * 2, rt = r * 0.75 * z * z * z; return x0 + mg + rt + u * (x1 - x0 - 2 * mg - 2 * rt); } function MY(v){ return y0 + mg * 0.72 + v * (y1 - y0 - 1.44 * mg); }
      P.forEach(function(p){ mol(ctx, p, MX(p.x, p.y), MY(p.y), ms); });
      EV.forEach(function(e){ var u = D.clamp(e.u, 0, 1); ctx.save(); ctx.globalAlpha *= 0.75 * Math.sin(Math.PI * u); M.cercle(ctx, MX(e.x, e.y), MY(e.y), ms * (2.4 + 1.6 * u), e.d > 0 ? "OR" : "BL", 1.6); ctx.restore(); });
      /* 3. l'équation de la réaction : la flèche du sens qui l'emporte grandit */
      var yr = 378, sr = mob ? 27 : 31, lg = mob ? 64 : 84, LL = [["H_{2}", "BL"], " + ", ["I_{2}", "VE"]], wl = M.eqb(ctx, LL, sr).w, wr = M.w(ctx, "2 HI", sr), xr = (W - wl - wr - lg - 32) / 2, xa = xr + wl + 16, f = m.nul ? 0 : D.clamp(Math.abs(lr) / 1.2, 0, 1); M.eq(ctx, LL, xr, yr, {s:sr, a:"left"}); M.T(ctx, "2 HI", xa + lg + 16, yr, {s:sr, c:"OR"});
      M.fl(ctx, xa, yr - 6, xa + lg, yr - 6, dr ? "RO" : ga ? M.pale(ctx, "EN", 0.55) : m.nul ? "CL" : "EN", dr ? 2 + 2.6 * f : 1.7, dr ? 11 + 6 * f : 9); M.fl(ctx, xa + lg, yr + 7, xa, yr + 7, ga ? "RO" : dr ? M.pale(ctx, "EN", 0.55) : m.nul ? "CL" : "EN", ga ? 2 + 2.6 * f : 1.7, ga ? 11 + 6 * f : 9);
      /* 4. l'axe de Q (échelle logarithmique) : Q marche vers K */
      var ya = 478, dd = 2.3, xm = W / 2, hw = (R - L) / 2 - 14, X = function(l){ return xm + D.clamp(l, -dd, dd) / dd * hw; }; G.ax = {y:ya, d:dd, ix:function(x){ return (x - xm) / hw * dd; }}; var lx = m.nul ? 0 : lr / Math.LN10, qx = G.qx = X(lx);
      M.zone(ctx, function(z){ z.rect(L + 2, ya - 17, xm - L - 2, 34); }, "BL", 0.10); M.zone(ctx, function(z){ z.rect(xm, ya - 17, R - xm - 2, 34); }, "OR", 0.13);
      M.fl(ctx, L - 2, ya, R + 4, ya, "EN", 1.5, 9); [-2, -1, 1, 2].forEach(function(z){ M.line(ctx, [[X(z), ya - 4], [X(z), ya + 4]], "EN", 1.2); M.T(ctx, ["0,5", "5", "", "500", "5 000"][z + 2], X(z), ya + 30, {s:15, c:"GR", a:"center"}); });
      M.line(ctx, [[xm, ya - 25], [xm, ya + 20]], "EN", 2.4); M.T(ctx, "*K* = 50", xm, ya + 34, {s:20, a:"center"});
      if (!su){ ctx.save(); ctx.globalAlpha *= on ? (t > 11.8 ? D.u(t, 14.4, 14.7) : D.u(t, 3.2, 3.5)) : 1; M.T(ctx, mob ? "pas assez de HI" : "*Q* < *K* : pas assez de HI", L + 2, ya - 66, {s:mob ? 15 : 16.5, c:"BL", mx:W / 2 - 30}); M.T(ctx, mob ? "trop de HI" : "*Q* > *K* : trop de HI", R - 2, ya - 66, {s:mob ? 15 : 16.5, c:"OR", a:"right", mx:W / 2 - 30});
        if (!m.nul){ var dx = X(0) - qx, s1 = dx > 0 ? 1 : -1; if (!su && Math.abs(dx) > 26) M.fl(ctx, qx + s1 * 12, ya, xm - s1 * 5, ya, "RO", 4, 15); var ql = (m.inf ? "*Q* → ∞" : "*Q* = " + fq(q)); if (!m.inf && (st.x || Math.abs(q - +q.toFixed(q < 10 ? 2 : q < 100 ? 1 : 0)) > 1e-9)) ql = ql.replace("=", "≈"); if (eq) ql = "*Q* = *K*"; var wq = M.w(ctx, ql, 21) / 2; M.T(ctx, ql, D.clamp(qx, L + wq + 2, R - wq - 2), ya - 41, {s:21, c:"RO", a:"center"}); if (on) M.pt(ctx, qx, ya, "RO", 9); else M.poi(ctx, qx, ya, "RO", 10, drag ? null : T0); } ctx.restore(); }
      /* ce que fait le mélange, en une ligne */
      var ph = m.nul ? "aucune réaction possible" : eq ? "les flèches sont égales : plus rien ne change en apparence" : dr ? "*Q* va vers la droite, la réaction aussi" : "*Q* va vers la gauche, la réaction aussi"; if (!su) M.T(ctx, M.pick(ctx, eq ? [ph, "deux sens égaux : plus rien ne change", "les deux sens sont égaux"] : ph, 17, "i", W - 40), W / 2, ya + 70, {s:17, st:"i", c:"GR", a:"center"});
      M.leg(ctx, W, H - 28, [["H_{2} : dihydrogène", "BL"], ["I_{2} : diiode", "VE"], ["HI : iodure d'hydrogène", "OR"]], mob ? 14.5 : 16); V.end();
      /* cases */
      ro.set(0, su ? "?" : m.nul ? "indéfini" : m.inf ? "→ ∞ (un réactif absent)" : fq(q)); ro.set(1, "50"); ro.set(2, su ? "?" : m.nul ? "sans objet" : eq ? "Q = K" : dr ? "Q < K" : "Q > K"); ro.set(3, su ? "?" : m.nul ? "aucune réaction" : eq ? "reste à l'équilibre" : dr ? "vers la droite" : "vers la gauche");
      nt(su ? "Prévois : calcule Q, compare-le à K = 50, puis regarde de quel côté de K il se trouve." : m.nul ? "Sans HI et sans l'un des réactifs, rien ne peut se produire." : eq ? "À l'équilibre : [H₂] ≈ " + D.fx(m.a, 2) + ", [I₂] ≈ " + D.fx(m.b, 2) + " et [HI] ≈ " + D.fx(m.c, 2) + " mol/L. Les molécules réagissent encore, autant dans un sens que dans l'autre." : dr ? "Q < K : H₂ + I₂ → 2 HI l'emporte, [HI] augmente et Q avec lui, jusqu'à K." : "Q > K : 2 HI → H₂ + I₂ l'emporte, [HI] diminue et Q avec lui, jusqu'à K."); }
    k.draw(render);
    k.loop(function(){ var dt = Math.min(tick(), 0.4); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else if (!drag){ if (hold > 0) hold -= dt; else if (run < 30){ run += dt; st.x = xde(st, run); if (run > 5.4) st.x = racines(st)[0]; } } bouge(Math.min(dt, 0.1), G.asp || 2.5, G.eq); render(); }).play(); drive(0);
  }
});
})();
/* </v8 c5-c08-quotient> */

SFA.sim({
  id: "c5-c08-no2", ch: "c08", tag: "Pour aller plus loin",
  titre: "N₂O₄ ⇌ 2 NO₂ : la couleur d'un équilibre",
  resume: "Le gaz brun NO₂ et le gaz incolore N₂O₄ : température et pression changent la couleur.",
  but: "Monte la température : le mélange brunit. Puis change la pression et observe la couleur et la valeur de K. Quelle grandeur modifie K ?",
  aRetenir: "N₂O₄ (incolore) ⇌ 2 NO₂ (brun) est endothermique (ΔH ≈ +57 kJ/mol) : plus chaud → plus de NO₂, K augmente. Une pression plus grande favorise le côté qui a le moins de molécules de gaz (N₂O₄), mais K ne change pas : seule la température modifie K.",
  piege: "Pression et température n'agissent pas pareil : la pression déplace l'équilibre sans changer K ; la température change K lui-même. Modèle simplifié : gaz parfaits, ΔH constant, départ de N₂O₄ pur ; K_p(25 °C) ≈ 0,15 (en bar).",
  build: function(k, S){
    var pal = S.draw.palette, R = 8.31, DH = 57200, K298 = 0.148;
    var c = k.canvas(230), g = k.canvas(170);
    var T = k.slider("Température", 0, 100, 1, 25, "°C");
    var P = k.slider("Pression totale", 0.2, 5, 0.1, 1, "bar");
    var ro = k.readouts(["K_p à cette température", "Taux de dissociation α", "Fraction de NO₂ dans le gaz", "Couleur"]);
    var nt = k.note("", "");
    function Kp(t){ return K298 * Math.exp(DH / R * (1 / 298 - 1 / (t + 273))); }
    function alpha(t, p){ var kp = Kp(t); return Math.sqrt(kp / (kp + 4 * p)); }
    var tm = 0, lp = k.loop(function(dt, t){ tm = t; k.redraw(); }); lp.play();
    var rnd = C5.rng(11), seeds = []; for (var i = 0; i < 24; i++) seeds.push([rnd(), rnd(), rnd() * 6.28, rnd()]);
    k.draw(function(){
      c.clear(); g.clear();
      var al = alpha(T.value, P.value), xn = 2 * al / (1 + al), kp = Kp(T.value), ctx = c.ctx;
      var br = Math.round(255 - xn * 120), gg = Math.round(255 - xn * 175), bl = Math.round(255 - xn * 245);
      ctx.fillStyle = "rgb(" + br + "," + gg + "," + bl + ")"; ctx.fillRect(10, 10, c.W - 20, c.H - 20); ctx.strokeStyle = pal.ink; ctx.lineWidth = 2.5; ctx.strokeRect(10, 10, c.W - 20, c.H - 20);
      var nN2O4 = Math.round(12 * (1 - al)), nNO2 = Math.round(24 * al), idx = 0;
      for (var a = 0; a < nN2O4; a++, idx++){ var s = seeds[idx % 24], x = 30 + ((s[0] + Math.sin(tm * 0.6 + s[2]) * 0.05 + 1) % 1) * (c.W - 60), y = 30 + ((s[1] + Math.cos(tm * 0.5 + s[2]) * 0.05 + 1) % 1) * (c.H - 60);
        S.draw.line(c, x - 6, y, x + 6, y, pal.ink, 3); C5.atom(c, x - 8, y, 6, "#d6dde8", ""); C5.atom(c, x + 8, y, 6, "#d6dde8", ""); }
      for (var b = 0; b < nNO2; b++, idx++){ var s2 = seeds[(idx + 7) % 24], x2 = 30 + ((s2[0] + 0.37 * b / 24 + Math.sin(tm * 0.7 + s2[2]) * 0.06 + 2) % 1) * (c.W - 60), y2 = 30 + ((s2[1] + 0.21 * b / 24 + Math.cos(tm * 0.6 + s2[2]) * 0.06 + 2) % 1) * (c.H - 60); C5.atom(c, x2, y2, 6.5, "#b5651d", ""); }
      S.draw.text(c, "▬ N₂O₄ (incolore)    ● NO₂ (brun)", c.W / 2, c.H - 4 - 8, {size: 12, color: pal.ink, bg: "rgba(255,255,255,.7)"});
      var ax = S.draw.axes(g, {x0: 0, x1: 100, y0: 0, y1: 1, xl: "T (°C)", stepX: 20, stepY: 0.25, l: 44, t: 22});
      S.draw.text(g, "α (dissociation) à la pression choisie", 48, 10, {size: 12, align: "left", color: pal.grey});
      S.draw.fn(g, ax, function(t){ return alpha(t, P.value); }, pal.red, 2.6); S.draw.dot(g, ax.X(T.value), ax.Y(al), 7, pal.ink);
      ro.set(0, S.sci(kp, 3) + " bar"); ro.set(1, S.fmt(al * 100, 1) + " %"); ro.set(2, S.fmt(xn * 100, 0) + " %"); ro.set(3, xn < 0.1 ? "presque incolore" : xn < 0.4 ? "jaune-brun pâle" : xn < 0.75 ? "brun" : "brun foncé");
      nt.set("Kp = 4α²·P/(1 − α²) = " + S.sci(kp, 3) + " : K dépend de T seulement. À P = " + S.fmt(P.value, 1) + " bar, α = " + S.fmt(al * 100, 1) + " %.", "");
    });
  }
});
