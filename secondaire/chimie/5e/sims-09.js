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
/* Chapitre 9 · Déplacement d'un équilibre : principe de Le Chatelier */
/* équilibre gazeux : espèces {nu, n0} ; renvoie l'avancement ξ à l'équilibre pour K_p et P_totale */
C5.eqGas = function(nu, n0, Kp, P){
  var lo = 1e-12, hi = 1 - 1e-12, x, i, j;
  for (i = 0; i < 120; i++){
    x = (lo + hi) / 2; var n = [], tot = 0;
    for (j = 0; j < nu.length; j++){ n.push(n0[j] + nu[j] * x); tot += n[j]; }
    var f = -Math.log(Kp);
    for (j = 0; j < nu.length; j++) f += nu[j] * Math.log(P * n[j] / tot);
    if (f < 0) lo = x; else hi = x;
  }
  return (lo + hi) / 2;
};
C5.RX = {
  no2: {n: "N₂O₄ ⇌ 2 NO₂", nu: [-1, 2], n0: [1, 0], dH: 57200, Kref: 0.148, Tref: 298, Tmin: 0, Tmax: 100, T0: 25, Pmin: 0.2, Pmax: 5, Pstep: 0.1, P0: 1, nameP: "NO₂", idx: 1, dn: 1,
        ylab: "taux de dissociation α (%)", Pref: [0.5, 1, 2]},
  nh3: {n: "N₂ + 3 H₂ ⇌ 2 NH₃ (Haber-Bosch)", nu: [-1, -3, 2], n0: [1, 3, 0], dH: -105000, Kref: 1.45e-5, Tref: 773, Tmin: 300, Tmax: 700, T0: 450, Pmin: 1, Pmax: 400, Pstep: 1, P0: 200, nameP: "NH₃", idx: 2, dn: -2,
        ylab: "conversion de N₂ (%)", Pref: [1, 100, 300]},
  hi: {n: "H₂ + I₂ ⇌ 2 HI", nu: [-1, -1, 2], n0: [1, 1, 0], dH: -9400, Kref: 50, Tref: 721, Tmin: 300, Tmax: 500, T0: 450, Pmin: 1, Pmax: 20, Pstep: 1, P0: 1, nameP: "HI", idx: 2, dn: 0,
        ylab: "conversion de H₂ (%)", Pref: [1, 5, 20]}
};
C5.Kp = function(r, tC){ return r.Kref * Math.exp(-r.dH / 8.31 * (1 / (tC + 273) - 1 / r.Tref)); };

SFA.sim({
  id: "c5-c09-perturbation", ch: "c09", tag: "Animation",
  titre: "Perturber un équilibre : le système réagit",
  resume: "À l'équilibre H₂ + I₂ ⇌ 2 HI, ajoute ou retire une espèce et regarde les courbes se réajuster.",
  but: "Le mélange est à l'équilibre. Ajoute un réactif, puis un produit, retire du HI, puis active le catalyseur. Pour chaque action, prévois le sens avant de regarder la courbe.",
  aRetenir: "Principe de Le Chatelier : quand on perturbe un système à l'équilibre, il évolue dans le sens qui s'oppose à la perturbation. Ajout d'un réactif ou retrait d'un produit : déplacement vers la droite. Ajout d'un produit ou retrait d'un réactif : vers la gauche. Après la perturbation Q ≠ K, puis Q rejoint K.",
  piege: "Un catalyseur ne déplace pas l'équilibre : il accélère seulement l'arrivée à l'équilibre (essaie !). Et « déplacé vers la droite » ne veut pas dire que K a changé : à température constante K reste égal à 50 ; c'est Q qui a bougé. Les vitesses de la simulation sont arbitraires.",
  build: function(k, S){
    var pal = S.draw.palette, K = 50;
    var c = k.canvas(390);
    var dose = k.slider("Quantité ajoutée ou retirée", 0.1, 1, 0.1, 0.5, "mol/L");
    var cat = k.toggle("Catalyseur (réactions 20 fois plus rapides)", false);
    var st, hist, tt, marks, fly = [], tm = 0;
    function eq(){ var x = C5.solveX([{nu: -1, c0: 1}, {nu: -1, c0: 1}, {nu: 2, c0: 0}], K); return [1 - x, 1 - x, 2 * x]; }
    function reset(){ st = eq(); tt = 8; hist = []; for (var q = 0; q <= 8; q += 0.5) hist.push([q, st[0], st[1], st[2]]); marks = []; fly = []; }
    function add(i, d, lab){ if (d < 0 && st[i] <= 0.001) return; st[i] = Math.max(0, st[i] + d); marks.push([tt, lab]); fly.push({sp: i, dir: d > 0 ? 1 : -1, t: 0}); }
    k.button("+ H₂", function(){ add(0, dose.value, "+H₂"); }, true); k.button("+ I₂", function(){ add(1, dose.value, "+I₂"); }); k.button("+ HI", function(){ add(2, dose.value, "+HI"); });
    k.button("− HI", function(){ add(2, -dose.value, "−HI"); }); k.button("− H₂", function(){ add(0, -dose.value, "−H₂"); }); k.button("Tout remettre à l'équilibre", function(){ reset(); });
    var ro = k.readouts(["Q", "K", "Sens d'évolution", "[H₂]", "[I₂]", "[HI]"]);
    var nt = k.note("", "");
    reset();
    k.loop(function(dt, t){
      tm = t;
      var kf = 0.5 * (cat.value ? 20 : 1), h = 0.002, n = Math.round(Math.min(dt, 0.05) / h);
      for (var i = 0; i < n; i++){ var r = kf * st[0] * st[1] - (kf / K) * st[2] * st[2]; st[0] = Math.max(0, st[0] - r * h); st[1] = Math.max(0, st[1] - r * h); st[2] += 2 * r * h; tt += h; }
      if (tt - hist[hist.length - 1][0] >= 0.1){ hist.push([tt, st[0], st[1], st[2]]); if (hist.length > 700) hist.shift(); }
      fly.forEach(function(f){ f.t += dt; }); fly = fly.filter(function(f){ return f.t < 0.9; });
      k.redraw();
    }).play();
    k.draw(function(){
      c.clear(); var ctx = c.ctx;
      var sc = 16, bw = Math.min(250, c.W * 0.55), bh = 140, bx = 10, by = 8;
      C5.gasbox(c, bx, by, bw, bh, [
        {n: Math.min(60, st[0] * sc), mol: [[-3.5, 0, 3.6, C5.CPK.H], [3.5, 0, 3.6, C5.CPK.H]]},
        {n: Math.min(60, st[1] * sc), mol: [[-6, 0, 6, "#8a5cc4"], [6, 0, 6, "#8a5cc4"]]},
        {n: Math.min(80, st[2] * sc), mol: [[-4, 0, 3.6, C5.CPK.H], [5, 0, 6, "#8a5cc4"]]}
      ], tm);
      var SPC = [C5.CPK.H, "#8a5cc4", pal.red];
      fly.forEach(function(f){ for (var q = 0; q < 5; q++){ var u = f.t / 0.9, x = bx + 24 + (q * 0.21 + f.sp * 0.3) % 1 * (bw - 48), y = f.dir > 0 ? by - 12 + u * 60 : by + 50 - u * 60; ctx.globalAlpha = 1 - u * 0.7; C5.atom(c, x, y, 5, SPC[f.sp], ""); ctx.globalAlpha = 1; } });
      if (cat.value) S.draw.label(c, "catalyseur", bx + bw - 44, by + bh - 14, {color: pal.violet, size: 11.5});
      var Q = st[2] * st[2] / Math.max(st[0] * st[1], 1e-12), rel = Q / K;
      /* Q/K à droite de l'enceinte */
      var rx = bx + bw + 14, rw = c.W - rx - 8;
      S.draw.panel(c, rx, by, rw, bh, {shadow: false, title: "Q comparé à K"});
      var sens = Math.abs(rel - 1) < 0.01 ? "équilibre" : rel < 1 ? "→ droite" : "← gauche";
      S.draw.display(c, st[0] * st[1] < 1e-9 ? "∞" : S.fmt(Q, Q < 10 ? 2 : 1), rx + rw / 2, by + 60, {w: Math.min(100, rw - 14), h: 46, caption: "Q (K = 50)", size: 19, color: Math.abs(rel - 1) < 0.01 ? "#1e7a46" : "#a02b1c"});
      S.draw.label(c, sens, rx + rw / 2, by + 112, {color: Math.abs(rel - 1) < 0.01 ? pal.green : rel < 1 ? pal.green : pal.amber, size: 13});
      [["#b9c3d1", "H₂ (2 blanches)"], ["#8a5cc4", "I₂ (2 violettes)"], [pal.red, "HI (1 + 1)"]].forEach(function(l, i){ var xx = 10 + i * Math.max(100, (c.W - 20) / 3); S.draw.dot(c, xx + 5, by + bh + 14, 5, l[0]); S.draw.text(c, l[1], xx + 14, by + bh + 14, {size: 11, color: pal.grey, align: "left"}); });
      var ty = by + bh + 44, tmax = Math.max(20, tt + 2), t0 = Math.max(0, tmax - 60), top = Math.max(2, st[0], st[1], st[2]) * 1.1;
      var ax = S.draw.axes(c, {x0: t0, x1: t0 + Math.max(20, tmax - t0), y0: 0, y1: top, xl: "t (s)", l: 40, t: ty, b: 34});
      S.draw.text(c, "concentrations (mol/L)", 46, ty - 8, {size: 12, align: "left", color: pal.grey});
      var cols = [pal.acc, pal.violet, pal.red], lab = ["H₂", "I₂", "HI"];
      for (var s = 0; s < 3; s++){ for (var i = 1; i < hist.length; i++){ if (hist[i][0] < t0) continue; S.draw.line(c, ax.X(hist[i - 1][0]), ax.Y(hist[i - 1][s + 1]), ax.X(hist[i][0]), ax.Y(hist[i][s + 1]), cols[s], s === 1 ? 1.6 : 2.4, s === 1 ? [4, 3] : null); } S.draw.text(c, lab[s], ax.X(ax.x1) - 4, ax.Y(st[s]) - 8, {size: 12, color: cols[s], align: "right"}); }
      marks.forEach(function(m){ if (m[0] >= t0){ S.draw.line(c, ax.X(m[0]), ax.T, ax.X(m[0]), ax.B, pal.grey, 1, [3, 3]); S.draw.text(c, m[1], ax.X(m[0]) + 3, ax.T + 10, {size: 12, color: pal.grey, align: "left"}); } });
      ro.set(0, st[0] * st[1] < 1e-9 ? "→ ∞ (H₂ ou I₂ épuisé)" : S.fmt(Q, Q < 10 ? 2 : 1)); ro.set(1, "50"); ro.set(2, Math.abs(rel - 1) < 0.01 ? "équilibre atteint" : rel < 1 ? "vers la droite" : "vers la gauche");
      ro.set(3, S.fmt(st[0], 3)); ro.set(4, S.fmt(st[1], 3)); ro.set(5, S.fmt(st[2], 3));
      nt.set(Math.abs(rel - 1) < 0.01 ? "Équilibre : Q = K. Perturbe-le pour voir la réaction." : rel < 1 ? "Q < K : on a trop de réactifs (ou pas assez de produits) : le système forme du HI pour s'opposer." : "Q > K : on a trop de produit (ou trop peu de réactif) : le système consomme du HI.", Math.abs(rel - 1) < 0.01 ? "ok" : "");
    });
  }
});

/* <v8 c5-c09-temperature-pression> */
(function(){
var D = SFA.LX8;
/* refonte vague 8 (31/12/2026) : un cylindre à piston sur une plaque chauffante ; on chauffe, on comprime, les molécules réagissent et l'équilibre se déplace */
var INF = {
  no2: {nf: 12, sp: ["n2o4", "no2"], nom: ["N_{2}O_{4}", "NO_{2}"], eq: "N_{2}O_{4} ⇌ 2 NO_{2}", quoi: "N₂O₄ dissocié", prod: "NO₂"},
  nh3: {nf: 8, sp: ["n2", "h2", "nh3"], nom: ["N_{2}", "H_{2}", "NH_{3}"], eq: "N_{2} + 3 H_{2} ⇌ 2 NH_{3}", quoi: "N₂ transformé", prod: "NH₃"},
  hi: {nf: 12, sp: ["h2", "i2", "hi"], nom: ["H_{2}", "I_{2}", "HI"], eq: "H_{2} + I_{2} ⇌ 2 HI", quoi: "H₂ transformé", prod: "HI"}
};
var AC = {N: ["#2f5fd0", 0.62], O: ["#d63a2f", 0.6], H: ["#e2e9f2", 0.44], I: ["#8a4cc7", 1.1]};
var FORM = {   /* géométrie projetée (Å) : NO₂ coudé (134°), N₂O₄ plan, NH₃ en pyramide vue de dessus */
  no2: [["O", -1.1, 0.33], ["O", 1.1, 0.33], ["N", 0, -0.14]], n2o4: [["O", -1.35, -1.1], ["O", -1.35, 1.1], ["O", 1.35, -1.1], ["O", 1.35, 1.1], ["N", -0.88, 0], ["N", 0.88, 0]], n2: [["N", -0.55, 0], ["N", 0.55, 0]], h2: [["H", -0.37, 0], ["H", 0.37, 0]],
  nh3: [["H", 0, -0.94], ["H", -0.81, 0.47], ["H", 0.81, 0.47], ["N", 0, 0]], i2: [["I", -1.33, 0], ["I", 1.33, 0]], hi: [["H", -1.05, 0], ["I", 0.4, 0]]};
var LIENS = {no2: [[0, 2], [1, 2]], n2o4: [[0, 4], [1, 4], [2, 5], [3, 5], [4, 5]], n2: [], h2: [], nh3: [], i2: [], hi: []};
/* ---- gaz dessiné : rencontre des réactifs, éclat, sortie des produits ---- */
function Cuve(graine){ var s = graine, G = {m: [], ev: [], net: 0, gap: 0, dyn: 0, sens: 1, r: null}; function al(){ s = (s * 16807) % 2147483647; return s / 2147483647; }
  function mol(i, x, y){ var a = al() * 6.283, v = 0.16 + 0.1 * al(); return {s: i, x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, a: al() * 6.283, w: (al() - 0.5) * 2.4, ev: null, n: 1}; }
  G.init = function(r, f, x){ var L = [], i, j; s = graine; G.r = r; G.net = Math.round(x * f.nf); r.nu.forEach(function(nu, i){ for (j = 0; j < Math.round(r.n0[i] * f.nf + nu * G.net); j++) L.push(i); }); for (i = L.length - 1; i > 0; i--){ j = Math.floor(al() * (i + 1)); var z = L[i]; L[i] = L[j]; L[j] = z; } var n = L.length, nc = Math.ceil(Math.sqrt(n)), nl = Math.ceil(n / nc); G.m = L.map(function(q, i){ return mol(q, (i % nc + 0.3 + 0.4 * al()) / nc, (Math.floor(i / nc) + 0.3 + 0.4 * al()) / nl); }); G.ev = []; G.gap = 0; G.dyn = 0.4; };
  G.lance = function(sens){ var bes = [], r = G.r, i, j; r.nu.forEach(function(nu, i){ var n = -nu * sens; for (j = 0; j < n; j++) bes.push(i); }); var lib = G.m.filter(function(m){ return !m.ev; }), pr = lib.filter(function(m){ return m.s === bes[0]; }), p = pr[Math.floor(al() * pr.length)]; if (!p) return false; var pris = [p]; for (i = 1; i < bes.length; i++){ var b = null, bd = 9; lib.forEach(function(m){ if (m.s !== bes[i] || pris.indexOf(m) >= 0) return; var d = Math.hypot(m.x - p.x, m.y - p.y); if (d < bd){ bd = d; b = m; } }); if (!b) return false; pris.push(b); }
    var e = {ins: pris, s: sens, t: 0, x: 0, y: 0, ok: false}; pris.forEach(function(m){ e.x += m.x / pris.length; e.y += m.y / pris.length; }); e.x = D.clamp(e.x, 0.1, 0.9); e.y = D.clamp(e.y, 0.1, 0.9); pris.forEach(function(m){ m.ev = e; m.x0 = m.x; m.y0 = m.y; }); G.ev.push(e); G.net += sens; return true; };
  G.pas = function(dt, cible, vit, rapide){ var gapMin = 0.13; G.gap -= dt; if (cible !== G.net && G.gap <= 0){ G.lance(cible > G.net ? 1 : -1); G.gap = gapMin; } else if (cible === G.net && !G.ev.length){ G.dyn -= dt; if (G.dyn <= 0){ if (!G.lance(G.sens)) G.lance(-G.sens); G.sens = -G.sens; G.dyn = rapide ? 0.12 : 1; } }
    G.m.forEach(function(m){ if (m.ev) return; m.n = Math.min(1, m.n + dt * 3); m.x += m.vx * dt * vit; m.y += m.vy * dt * vit; m.a += m.w * dt * vit; if (m.x < 0){ m.x = 0; m.vx = Math.abs(m.vx); } if (m.x > 1){ m.x = 1; m.vx = -Math.abs(m.vx); } if (m.y < 0){ m.y = 0; m.vy = Math.abs(m.vy); } if (m.y > 1){ m.y = 1; m.vy = -Math.abs(m.vy); } });
    G.ev.forEach(function(e){ e.t += dt; var u = D.ease(D.u(e.t, 0, 0.34)); if (!e.ok) e.ins.forEach(function(m){ m.x = D.lerp(m.x0, e.x, u * 0.94); m.y = D.lerp(m.y0, e.y, u * 0.94); });
      if (e.t >= 0.36 && !e.ok){ e.ok = true; G.m = G.m.filter(function(m){ return e.ins.indexOf(m) < 0; }); var out = []; G.r.nu.forEach(function(nu, i){ for (var j = 0; j < nu * e.s; j++) out.push(i); }); var a0 = al() * 6.283; out.forEach(function(i, j){ var m = mol(i, e.x, e.y), a = a0 + j * 6.283 / out.length, v = Math.hypot(m.vx, m.vy); m.vx = Math.cos(a) * v; m.vy = Math.sin(a) * v; m.n = 0.4; m.x += Math.cos(a) * 0.035; m.y += Math.sin(a) * 0.035; G.m.push(m); }); } }); G.ev = G.ev.filter(function(e){ return e.t < 0.6; }); };
  return G; }
SFA.sim({
  id: "c5-c09-temperature-pression", ch: "c09", tag: "Montage",
  titre: "Température et pression : qui pousse l'équilibre où ?",
  resume: "Un gaz sous un piston : on chauffe, on comprime, les molécules réagissent et l'équilibre se déplace. Trois équilibres à comparer.",
  but: "Choisis un équilibre. Fais glisser le curseur rouge du thermomètre, puis le piston, et regarde les molécules et le rendement. Compare : lequel réagit à la pression ? Dans quel sens agit la température ? Ajoute un catalyseur : que change-t-il ?",
  aRetenir: "Si on élève T, l'équilibre se déplace dans le sens ENDOTHERMIQUE (et K change). Si on élève P, il se déplace dans le sens qui diminue le nombre de moles de gaz (K ne change pas). H₂ + I₂ ⇌ 2 HI : même nombre de moles de gaz de chaque côté, la pression n'a aucun effet.",
  piege: "Un catalyseur ne change pas le rendement d'équilibre : il fait seulement arriver plus vite. Et la pression ne modifie jamais K : seul T le fait. Modèle simplifié : gaz parfaits (en vrai, N₂O₄ devient liquide sous 21 °C à 1 bar), ΔH constant, mélange de départ stœchiométrique ; K<sub>p</sub>(T) par la loi de van't Hoff avec R = 8,31 J/(mol·K).",
  build: function(k, S){
    var RX = C5.RX, c = k.canvas(612, {studio: true}), V = D.view(c, 612), tick = D.clock(), U = {}, TF = 28;
    var st = {id: "no2", Tc: 0, P: 1, tl: 0, th: 0, pl: 1, ph: 1, T: 0, drag: null, act: "", y0: null}, g = Cuve(7351);
    var rx = k.select("Équilibre", Object.keys(RX).map(function(x){ return [x, RX[x].n]; }), "no2", function(v){ stop(); choisir(v, RX[v].T0, RX[v].P0); });
    var sT = k.slider("Température", 0, 100, 5, 0, "°C", function(v){ stop(); poseT(v); }), sP = k.slider("Pression totale", 0.2, 5, 0.1, 1, "bar", function(v){ stop(); poseP(v); });
    var cat = k.toggle("Catalyseur", false, function(){ stop(); });
    var demo = D.demo(k, start);
    var ro = k.readouts(["ΔH de la réaction directe", "K<sub>p</sub> à cette température", "Rendement à l'équilibre", "Produit dans le mélange", "Si T monte…", "Si P monte…"]), nt = D.note(k);
    function rend(r, T, P){ return C5.eqGas(r.nu, r.n0, C5.Kp(r, T), P); }
    function bornes(){ var r = RX[st.id]; sT.el.min = r.Tmin; sT.el.max = r.Tmax; sP.el.min = r.Pmin; sP.el.max = r.Pmax; sP.el.step = r.Pstep; }
    function choisir(id, T, P){ st.id = id; if (rx.value !== id) rx.set(id); bornes(); st.Tc = st.tl = st.th = T; st.P = st.pl = st.ph = P; sT.set(T); sP.set(P); st.act = ""; g.init(RX[id], INF[id], rend(RX[id], T, P)); }
    function poseT(v){ var r = RX[st.id]; v = D.clamp(Math.round(v / 5) * 5, r.Tmin, r.Tmax); if (v !== st.Tc) st.act = v > st.Tc ? "T+" : "T-"; st.Tc = v; st.tl = Math.min(st.tl, v); st.th = Math.max(st.th, v); sT.set(v); }
    function poseP(v){ var r = RX[st.id], p = r.Pstep; v = D.clamp(Math.round(v / p) * p, r.Pmin, r.Pmax); if (Math.abs(v - st.P) > 1e-9) st.act = v > st.P ? "P+" : "P-"; st.P = v; st.pl = Math.min(st.pl, v); st.ph = Math.max(st.ph, v); sP.set(v); }
    function stop(){ if (demo.on){ var r = RX[st.id]; st.Tc = Math.round(st.Tc / 5) * 5; st.P = D.clamp(Math.round(st.P / r.Pstep) * r.Pstep, r.Pmin, r.Pmax); st.tl = Math.min(st.tl, st.Tc); st.th = Math.max(st.th, st.Tc); st.pl = Math.min(st.pl, st.P); st.ph = Math.max(st.ph, st.P); sT.set(st.Tc); sP.set(st.P); } demo.stop(); }
    function start(){ st.drag = null; cat.set(false); choisir("no2", 25, 1); }
    /* ---- démo : le réglage se déduit du temps t ---- */
    function drive(t){ var id = t < 8 ? "no2" : t < 20.4 ? "nh3" : "hi", e = D.ease; if (st.id !== id) choisir(id, 450, 1);
      if (id === "no2"){ st.Tc = 25 + 75 * e(D.u(t, 1.4, 5)); st.tl = 25; st.th = st.Tc; } else if (id === "nh3"){ st.P = 1 + 299 * e(D.u(t, 9.2, 11.4)); st.pl = 1; st.ph = st.P; st.Tc = 450 + 200 * e(D.u(t, 15.4, 17.4)); st.th = st.Tc; } else { st.P = 1 + 19 * e(D.u(t, 21.6, 23.4)); st.pl = 1; st.ph = st.P; }
      sT.set(Math.round(st.Tc / 5) * 5); sP.set(id === "no2" ? st.P : Math.round(st.P)); }
    function titre(t){ return D.titre(t, [[0, "Chauffer, comprimer : quel effet ?", ["N_{2}O_{4}, incolore ⇌ 2 NO_{2}, brun ; piston à 1 bar", "N_{2}O_{4}, incolore ⇌ 2 NO_{2}, brun"]],
        [1.6, "On chauffe : le gaz brunit", ["N_{2}O_{4} se coupe en deux : il se forme du NO_{2}, brun", "N_{2}O_{4} se coupe en deux NO_{2}, bruns"]],
        [5.2, [["Rendement : 19 % → 89 %", D.RED]], ["chauffer favorise le sens endothermique"]],
        [8, "Et la pression ? L'ammoniac", ["N_{2} + 3 H_{2} ⇌ 2 NH_{3} : 4 molécules en donnent 2", "4 molécules en donnent 2"]],
        [9.6, "On comprime à 450 °C", ["il se forme de l'ammoniac NH_{3}"]],
        [11.5, [["Rendement : 0,4 % → 47 %", D.BLUE]], ["comprimer favorise le côté qui a le moins de molécules de gaz", "vers le côté qui a le moins de molécules"]],
        [15.2, "On chauffe l'ammoniac", ["sa formation est exothermique : elle libère de l'énergie", "sa formation est exothermique"]],
        [17.6, [["Rendement : 47 % → 15 %", D.RED]], ["chauffer favorise encore le sens endothermique : le retour", "encore le sens endothermique : le retour"]],
        [20.4, "Même nombre des deux côtés ?", ["H_{2} + I_{2} ⇌ 2 HI : 2 molécules en donnent 2"]],
        [22, [["Comprimer : aucun effet", D.BLUE]], ["2 molécules de gaz de chaque côté : rien à gagner", "2 molécules de gaz de chaque côté"]],
        [25, "Deux règles à retenir", ["chauffer : sens endothermique ; comprimer : moins de molécules de gaz", "T : endothermique ; P : moins de molécules"]]]); }
    /* ---- gestes ---- */
    function vise(p){ if (!U.cy) return null; if (Math.abs(p.x - U.th[0]) < 24 && p.y > U.th[1] - 20 && p.y < U.th[2] + 26) return "T"; if (p.x > U.cy[0] - 6 && p.x < U.cy[1] + 6 && p.y > 92 && p.y < U.yp + 26) return "P"; if (D.inBox([U.g1.L - 4, U.g1.T - 10, U.g1.R + 8, U.g1.B + 8], p)) return "GT"; if (D.inBox([U.g2.L - 4, U.g2.T - 10, U.g2.R + 8, U.g2.B + 8], p)) return "GP"; return null; }
    c.pointer(function(type, q){ var p = V.pt(q); if (type === "down"){ var h = vise(p); if (!h) return; stop(); st.drag = h; st.y0 = h === "P" ? p.y - U.yp : 0; tire(p); k.redraw(); } else if (type === "drag" && st.drag){ tire(p); k.redraw(); } else if (type === "up") st.drag = null; else if (type === "move"){ var v = vise(p); c.cv.style.cursor = v === "T" || v === "P" ? "ns-resize" : v ? "ew-resize" : ""; } });
    function tire(p){ var r = RX[st.id]; if (st.drag === "T") poseT(r.Tmin + (U.th[2] - p.y) / (U.th[2] - U.th[1]) * (r.Tmax - r.Tmin)); else if (st.drag === "GT") poseT(U.g1.ix(p.x)); else if (st.drag === "GP") poseP(U.g2.ix(p.x)); else { var u = D.clamp((p.y - st.y0 - Y0) / (Y1 - Y0), 0, 1); poseP(r.Pmin * Math.pow(r.Pmax / r.Pmin, u)); } }
    /* ---- dessin ---- */
    var Y0 = 142, Y1 = 256, YB = 358, IM = {};   /* piston en haut (P la plus basse), en bas (P la plus haute), fond du cylindre */
    function boule(g, x, y, r, col){ g.fillStyle = D.rad(g, x - r * 0.35, y - r * 0.4, r * 0.05, r * 1.1, [[0, D.shade(col, 0.65)], [0.42, col], [1, D.shade(col, -0.42)]]); g.beginPath(); g.arc(x, y, r, 0, 6.2832); g.fill(); g.strokeStyle = "rgba(25,40,65,.45)"; g.lineWidth = r * 0.12; g.stroke(); }
    function image(id, sc){ var key = id + "|" + sc.toFixed(1), m = IM[key], n = 3, w = 6 * sc; if (!m){ m = IM[key] = document.createElement("canvas"); m.width = m.height = Math.ceil(w * n); var q = m.getContext("2d"), o = m.width / 2, F = FORM[id]; LIENS[id].forEach(function(l){ var a = F[l[0]], b = F[l[1]]; q.strokeStyle = "#51617a"; q.lineWidth = sc * n * 0.3; q.beginPath(); q.moveTo(o + a[1] * sc * n, o + a[2] * sc * n); q.lineTo(o + b[1] * sc * n, o + b[2] * sc * n); q.stroke(); }); F.forEach(function(a){ boule(q, o + a[1] * sc * n, o + a[2] * sc * n, AC[a[0]][1] * sc * n, AC[a[0]][0]); }); } return m; }
    function molecule(ctx, id, x, y, a, sc, z){ var m = image(id, sc), w = 6 * sc * (z || 1); ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.drawImage(m, -w / 2, -w / 2, w, w); ctx.restore(); }
    /* teinte du gaz, d'après la concentration de l'espèce colorée (NO₂ brun, I₂ violet), vue de côté */
    function teinte(id, x, r, T, P){ var n = r.n0.map(function(a, i){ return a + r.nu[i] * x; }), tot = n.reduce(function(a, b){ return a + b; }, 0); if (id === "no2") return ["#a4501a", 1 - Math.exp(-362 * n[1] / tot * P / (T + 273))]; if (id === "hi") return ["#8038b8", 1 - Math.exp(-90 * n[1] / tot * P / (T + 273))]; return ["#9fc3e6", 0.12]; }
    function pct(v){ return D.fx(100 * v, 100 * v < 9.95 ? 1 : 0); }
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, r = RX[st.id], f = INF[st.id], x = rend(r, st.Tc, st.P), kp = C5.Kp(r, st.Tc), i, NR = Math.round(x * f.nf), nb = r.nu.map(function(nu, i){ return Math.round(r.n0[i] * f.nf + nu * NR); }), tot = nb.reduce(function(a, b){ return a + b; }, 0), uT = (st.Tc - r.Tmin) / (r.Tmax - r.Tmin), uP = Math.log(st.P / r.Pmin) / Math.log(r.Pmax / r.Pmin), dT = on ? st.id === "no2" ? t >= 5.2 : st.id === "nh3" ? t >= 17.6 : false : st.th - st.tl >= 0.15 * (r.Tmax - r.Tmin), dP = on ? st.id === "nh3" ? t >= 11.5 : st.id === "hi" && t >= 23.4 : st.ph / st.pl >= 2;
      var tP = D.nz(st.P, st.id === "no2" ? 1 : 0) + " bar", tT = Math.round(st.Tc) + " °C", A = st.act;
      if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2], null, 1, h[3]); }
      else D.head(ctx, W, [["Rendement ≈ " + pct(x) + " %", A.charAt(0) === "T" ? D.RED : A ? D.BLUE : D.INK]], cat.value ? ["catalyseur : équilibre atteint plus vite, même rendement", "catalyseur : plus vite, même rendement"] : A === "T+" ? ["plus chaud : l'équilibre va dans le sens endothermique", "plus chaud : sens endothermique"] : A === "T-" ? ["plus froid : l'équilibre va dans le sens exothermique", "plus froid : sens exothermique"] : A && !r.dn ? ["2 molécules de gaz de chaque côté : P ne change rien", "la pression ne change rien ici"] : A === "P+" ? ["comprimé : il va vers le côté qui a le moins de molécules", "vers le côté qui a le moins de molécules"] : A === "P-" ? ["détendu : il va vers le côté qui a le plus de molécules", "vers le côté qui a le plus de molécules"] : ["glisse le piston ou le curseur rouge du thermomètre", "glisse le piston ou le thermomètre"]);
      /* ---- scène ---- */
      D.card(ctx, 10, 90, W - 20, 306); ctx.save(); D.rr(ctx, 11, 91, W - 22, 304, 11); ctx.clip();
      var cd = mob ? 112 : 146, xt = mob ? 41 : 58, cl = mob ? 80 : 116, cr = W - cd - 14, cw = cr - cl, cm = (cl + cr) / 2, yp = D.lerp(Y0, Y1, uP), tn = teinte(st.id, x, r, st.Tc, st.P); U.cy = [cl, cr]; U.yp = yp;
      D.raw(ctx, function(){ /* plaque : bleue vers 0 °C, grise à 25 °C, puis orange et rouge quand elle chauffe */
        var tc = st.Tc, ch = tc < 25 ? D.mix("#5b9bd8", "#aeb9c6", tc / 25) : tc < 60 ? D.mix("#aeb9c6", "#f3a43c", (tc - 25) / 35) : D.mix("#f3a43c", "#dd3a24", (tc - 60) / 560); ctx.fillStyle = D.rad(ctx, cm, YB + 10, 0, cw * 0.62, [[0, D.rgba(ch, 0.5)], [1, D.rgba(ch, 0)]]); ctx.fillRect(cl - 40, YB - 50, cw + 80, 80);
        D.rr(ctx, cl - 12, YB + 9, cw + 24, 20, 6); ctx.fillStyle = D.lin(ctx, 0, YB + 9, 0, YB + 29, dk ? [[0, "#5b6b85"], [1, "#344157"]] : [[0, "#96a2b1"], [1, "#5b6776"]]); ctx.fill(); D.rr(ctx, cl - 2, YB + 6, cw + 4, 5, 2.5); ctx.fillStyle = ch; ctx.fill();
        /* corps du cylindre, gaz, molécules */
        D.rr(ctx, cl, 108, cw, YB + 5 - 108, 10); ctx.fillStyle = dk ? "#1b2b45" : "#f6fafe"; ctx.fill();
        ctx.save(); D.rr(ctx, cl + 3, yp, cw - 6, YB - yp, 6); ctx.clip(); ctx.fillStyle = D.rgba(tn[0], Math.min(0.92, tn[1] * (dk ? 0.85 : 0.8)).toFixed(3)); ctx.fillRect(cl, yp, cw, YB - yp + 4); ctx.fillStyle = D.lin(ctx, cl, 0, cr, 0, [[0, "rgba(255,255,255,.28)"], [0.25, "rgba(255,255,255,0)"], [0.85, "rgba(0,0,0,0)"], [1, "rgba(0,0,0,.10)"]]); ctx.fillRect(cl, yp, cw, YB - yp + 4);
        if (cat.value){ ctx.strokeStyle = dk ? "#b9c7dc" : "#6d7a8c"; ctx.lineWidth = 1.6; ctx.beginPath(); for (i = -2; i < cw / 9 + 2; i++){ ctx.moveTo(cl + i * 9, YB); ctx.lineTo(cl + i * 9 + 16, YB - 16); ctx.moveTo(cl + i * 9 + 16, YB); ctx.lineTo(cl + i * 9, YB - 16); } ctx.stroke(); D.line(ctx, [[cl, YB - 16], [cr, YB - 16]], dk ? "#b9c7dc" : "#6d7a8c", 2.4); }
        var sc = (st.id === "nh3" ? 7.6 : 7.2) * (mob ? 0.92 : 1.2), mg = 2.3 * sc, bx = cl + 3 + mg * 0.8, by = yp + mg * 0.8, bw = cw - 6 - mg * 1.6, bh = YB - (cat.value ? 16 : 0) - yp - mg * 1.6;
        g.ev.forEach(function(e){ var gl = Math.min(D.u(e.t, 0.2, 0.36), 1 - D.u(e.t, 0.4, 0.6)); if (gl > 0){ var X = bx + e.x * bw, Y = by + e.y * bh; ctx.fillStyle = D.rad(ctx, X, Y, 0, 26, [[0, "rgba(255,196,80," + (0.8 * gl).toFixed(3) + ")"], [1, "rgba(255,196,80,0)"]]); ctx.beginPath(); ctx.arc(X, Y, 26, 0, 6.2832); ctx.fill(); } });
        g.m.forEach(function(m){ molecule(ctx, f.sp[m.s], bx + m.x * bw, by + m.y * bh, m.a, sc, 0.6 + 0.4 * m.n); }); ctx.restore();
        /* piston et tige */
        ctx.save(); ctx.fillStyle = D.lin(ctx, cm - 9, 0, cm + 9, 0, [[0, "#8a97a8"], [0.35, "#e8edf3"], [1, "#76839a"]]); ctx.fillRect(cm - 9, 90, 18, yp - 18 - 90); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.3)"; ctx.shadowBlur = 6; ctx.shadowOffsetY = 3; } D.rr(ctx, cl + 3, yp - 20, cw - 6, 20, 4); ctx.fillStyle = D.lin(ctx, cl, 0, cr, 0, [[0, "#6f7d91"], [0.3, "#c9d2de"], [0.7, "#9aa7b8"], [1, "#5f6c80"]]); ctx.fill(); ctx.restore(); D.line(ctx, [[cl + 4, yp - 5.5], [cr - 4, yp - 5.5]], "#3b4656", 2.4);
        for (i = -1; i <= 1; i++) D.line(ctx, [[cm - 14, yp - 13 + i * 3.2], [cm + 14, yp - 13 + i * 3.2]], "rgba(40,52,70,.55)", 1.3);
        /* paroi en verre */
        ctx.strokeStyle = dk ? "#8fb0dc" : "#7f9cbd"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(cl + 1, 104); ctx.lineTo(cl + 1, YB - 4); ctx.quadraticCurveTo(cl + 1, YB + 4, cl + 9, YB + 4); ctx.lineTo(cr - 9, YB + 4); ctx.quadraticCurveTo(cr - 1, YB + 4, cr - 1, YB - 4); ctx.lineTo(cr - 1, 104); ctx.stroke(); D.line(ctx, [[cl + 8, yp + 14], [cl + 8, YB - 26]], "rgba(255,255,255,.55)", 3); });
      if (!on && !st.drag) D.appel(ctx, cm, yp - 10, 15, D.BLUE, st.T);
      /* pression : flèche qui pousse le piston */
      var la = 16 + 20 * uP; D.arrow(ctx, cm - (mob ? 34 : 48), yp - 24 - Math.min(la, yp - 24 - 97), cm - (mob ? 34 : 48), yp - 22, D.BLUE, 4, 12); D.arrow(ctx, cm + (mob ? 34 : 48), yp - 24 - Math.min(la, yp - 24 - 97), cm + (mob ? 34 : 48), yp - 22, D.BLUE, 4, 12);
      /* thermomètre */
      var ta = 146, tb = 330, tk = D.lerp(tb, ta, uT); U.th = [xt, ta, tb]; D.T(ctx, tT, xt, 110, {s: mob ? 15 : 17, w: 800, c: D.RED}); D.raw(ctx, function(){ D.rr(ctx, xt - 7, ta - 10, 14, tb - ta + 26, 7); ctx.fillStyle = dk ? "#223554" : "#eef3f9"; ctx.fill(); ctx.strokeStyle = dk ? "#8fb0dc" : "#9db2ca"; ctx.lineWidth = 1.6; ctx.stroke(); var cr2 = D.nt(ctx, D.RED); ctx.fillStyle = cr2; ctx.fillRect(xt - 3, tk, 6, tb + 14 - tk); D.disc(ctx, xt, tb + 22, 12, cr2); D.disc(ctx, xt - 4, tb + 18, 3, "rgba(255,255,255,.55)"); for (i = 0; i <= 4; i++) D.line(ctx, [[xt + 9, D.lerp(tb, ta, i / 4)], [xt + 14, D.lerp(tb, ta, i / 4)]], dk ? "#8a97aa" : "#8794a6", 1.3); });
      D.dot(ctx, xt, tk, D.RED, 8.5); if (!on && !st.drag) D.appel(ctx, xt, tk, 10, D.RED, st.T + 0.6);
      /* compte des molécules */
      var xc = cr + 14, xd = W - 20; D.T(ctx, tP, (xc + xd) / 2, 110, {s: mob ? 16 : 18, w: 800, c: D.BLUE}); D.fit(ctx, ["pression", "P"], (xc + xd) / 2, 128, xd - xc, {s: 12.6, w: 700, c: D.MUT});
      var nl = f.sp.length, dy = nl > 2 ? 44 : 54, yl = nl > 2 ? 162 : 168; for (i = 0; i < nl; i++){ var pr = r.nu[i] > 0; D.raw(ctx, function(){ molecule(ctx, f.sp[i], xc + (mob ? 12 : 20), yl + i * dy, 0, (mob ? 5.8 : 9) * (st.id === "hi" ? 0.76 : 1)); }); D.T(ctx, f.nom[i], xc + (mob ? 26 : 44), yl + i * dy, {s: mob ? 13.5 : 16, w: 800, a: "left", c: pr ? D.GREEN : D.INK}); D.T(ctx, nb[i], xd, yl + i * dy, {s: mob ? 17 : 21, w: 800, a: "right", c: pr ? D.GREEN : D.INK}); }
      var ys = yl + nl * dy - 20; D.raw(ctx, function(){ D.line(ctx, [[xc, ys], [xd, ys]], dk ? "rgba(150,180,230,.3)" : "rgba(19,35,58,.18)", 1.4); }); D.T(ctx, tot, xd, ys + 19, {s: mob ? 19 : 23, w: 800, a: "right"}); D.T(ctx, "total", xc, ys + 19, {s: 13.5, w: 700, a: "left", c: D.MUT}); D.fit(ctx, ["molécules dessinées", "molécules"], (xc + xd) / 2, ys + 41, xd - xc, {s: 12.6, w: 700, c: D.MUT});
      ctx.restore();
      /* ---- rendement selon T, puis selon P ---- */
      var w2 = (W - 30) / 2; [0, 1].forEach(function(j){ var x0 = j ? 20 + w2 : 10; D.card(ctx, x0, 404, w2, 198); D.fit(ctx, j ? ["rendement (%) selon P, à " + tT, "rendement selon P, à " + tT, "selon P, à " + tT] : ["rendement (%) selon T, à " + tP, "rendement selon T, à " + tP, "selon T, à " + tP], x0 + 12, 421, w2 - 22, {s: 13.2, w: 800, a: "left"});
        var v0 = j ? 0 : r.Tmin, v1 = j ? r.Pmax : r.Tmax, pas = D.nice((v1 - v0) / (mob ? 2.4 : 4.4)), xt2 = [], v; for (v = Math.ceil(v0 / pas) * pas; v <= v1 + 1e-9; v += pas) xt2.push([v, D.nz(v, 1)]);
        var ax = D.plot(ctx, {L: x0 + 38, R: x0 + w2 - 30, T: 444, B: 562, x0: v0, x1: v1, y0: -10, y1: 100, xt: xt2, yt: [[0, "0"], [50, "50"], [100, "100"]]}); if (j) U.g2 = ax; else U.g1 = ax; D.T(ctx, j ? "P (bar)" : "T (°C)", ax.R + 12, 590, {s: 12.6, w: 700, c: D.MUT, a: "right"});
        var a = j ? st.pl : st.tl, b = j ? st.ph : st.th, P = [], n = 46, z, col = j ? D.BLUE : D.RED; if (b - a > (v1 - v0) * 0.004){ for (z = 0; z <= n; z++){ var q = a + (b - a) * (j ? (z / n) * (z / n) : z / n); P.push([ax.X(q), ax.Y(100 * (j ? rend(r, st.Tc, q) : rend(r, q, st.P)))]); } D.line(ctx, P, col, 3.2); }
        var gx = ax.X(j ? st.P : st.Tc), gy = ax.Y(100 * x); D.line(ctx, [[ax.L, gy], [gx, gy], [gx, ax.B]], col, 1.2, [3, 4]); D.dot(ctx, gx, gy, col, 7); var tx = pct(x) + " %", wt = D.tw(ctx, tx, 15.5, 800), yh = Math.max(gy - 15, ax.T - 5), CA = [[gx + 11, yh], [gx - 11 - wt, yh], [Math.min(gx - 7, x0 + w2 - 12 - wt), yh - 4], [x0 + w2 - 12 - wt, yh - 10], [gx + 11, gy + 16], [gx - 11 - wt, gy + 16]], ch = CA[0], best = 1e9;   /* à côté du point, là où la courbe ne passe pas */
        CA.forEach(function(q, n){ var pen = n + (q[0] < ax.L + 3 || q[0] + wt > x0 + w2 - 12 ? 1000 : 0) + (q[1] > ax.B - 8 ? 200 : 0); if (P.some(function(z){ return z[0] > q[0] - 3 && z[0] < q[0] + wt + 3 && Math.abs(z[1] - q[1]) < 10; })) pen += 100; if (pen < best){ best = pen; ch = q; } }); D.T(ctx, tx, ch[0], ch[1], {s: 15.5, w: 800, c: col, a: "left", halo: true}); });
      V.end();
      /* ---- cases et note ---- */
      var sT1 = r.dH > 0 ? "plus de produit (K ↑)" : "moins de produit (K ↓)", sP1 = r.dn > 0 ? "moins de produit" : r.dn < 0 ? "plus de produit" : "aucun effet", nn = r.n0.map(function(a, i){ return a + r.nu[i] * x; }), nt0 = nn.reduce(function(a, b){ return a + b; }, 0);
      ro.set(0, (r.dH > 0 ? "+" : "−") + D.nz(Math.abs(r.dH) / 1000, 1) + " kJ/mol"); ro.set(1, S.sci(kp, 3)); ro.set(2, D.fx(100 * x, 1) + " %"); ro.set(3, D.fx(100 * nn[r.idx] / nt0, 1) + " % de " + f.prod); ro.set(4, dT ? sT1 : "?"); ro.set(5, dP ? sP1 : "?");
      if (on) nt(t < 8 ? "Rendement : part de N₂O₄ dissociée à l'équilibre. Halo clair : une réaction, dans un sens ou dans l'autre. La course du piston n'est pas à l'échelle." : t < 20.4 ? "Rendement : part de N₂ transformée à l'équilibre, en partant de 1 N₂ pour 3 H₂. Compte les molécules de gaz, à droite du cylindre." : "Autant de molécules de gaz de chaque côté : comprimer rapproche les molécules, mais ne favorise aucun sens.");
      else if (cat.value) nt("Le catalyseur (grille au fond) est actif : les échanges sont plus rapides dans les deux sens, mais le rendement d'équilibre est exactement le même, " + D.fx(100 * x, 1) + " %.", "ok");
      else if (A.charAt(0) === "P") nt(!r.dn ? "Autant de molécules de gaz de chaque côté : la pression ne change pas le rendement." : r.dn < 0 ? "4 molécules de gaz en donnent 2 : comprimer favorise la formation de NH₃. K<sub>p</sub> ne change pas : seule la température le modifie." : "1 molécule de gaz en donne 2 : comprimer favorise le retour vers N₂O₄. Compte les NO₂ : il y en a moins quand P monte, même si le gaz comprimé, plus concentré, paraît plus foncé. K<sub>p</sub> ne change pas.");
      else if (A.charAt(0) === "T") nt((r.dH > 0 ? "La réaction directe est endothermique (ΔH > 0) : chauffer favorise la formation de " + f.prod + " et K<sub>p</sub> augmente." : "La réaction directe est exothermique (ΔH < 0) : chauffer favorise le retour vers les réactifs et K<sub>p</sub> diminue.") + (st.id === "hi" ? " L'effet est faible, car ΔH est petit." : ""));
      else nt("Rendement : part de " + f.quoi.replace(" dissocié", " dissociée").replace(" transformé", " transformée") + " à l'équilibre. Les courbes se tracent là où tu passes ; la course du piston n'est pas à l'échelle."); }
    start(); k.draw(render);
    k.loop(function(){ var dt = tick(), d, h, r; st.T += dt; if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); }
      r = RX[st.id]; h = dt; while (h > 0){ d = Math.min(h, 0.05); h -= d; g.pas(d, Math.round(rend(r, st.Tc, st.P) * INF[st.id].nf), 0.75 + 0.75 * (st.Tc - r.Tmin) / (r.Tmax - r.Tmin), cat.value); } render(); }).play();
  }
});
})();
/* </v8 c5-c09-temperature-pression> */

/* <v8 c5-c09-haber> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : l'usine d'ammoniac en miniature, qu'on tourne au doigt ; dessous, ce que l'équilibre permet et ce qui sort vraiment du réacteur */
var Q = D.Q, H = 620;
SFA.sim({
  id:"c5-c09-haber", ch:"c09", tag:"Procédé industriel",
  titre:"Le procédé Haber-Bosch : trouver le bon compromis",
  resume:"Une usine d'ammoniac en miniature : trop froid, la réaction est trop lente ; trop chaud, l'équilibre est défavorable. Le compromis est vers 450 °C.",
  but:"Glisse le point vert pour changer la température et le point bleu pour changer la pression : suis l'ammoniac qui sort du réacteur. Fais tourner l'usine du doigt, touche un appareil pour connaître son rôle, puis retire le catalyseur.",
  aRetenir:"Haber-Bosch : N₂ + 3 H₂ ⇌ 2 NH₃ est exothermique et diminue le nombre de moles de gaz (4 → 2). L'équilibre est meilleur à basse température et haute pression. Mais à basse température, c'est trop lent : on choisit ≈ 400 à 500 °C avec un catalyseur au fer, et ≈ 150 à 300 bar (limite de coût et de sécurité). On recycle les réactifs non convertis.",
  piege:"La température où la réaction est la plus rapide n'est pas celle où l'équilibre est le meilleur. Un catalyseur accélère la réaction, il ne déplace pas l'équilibre : la courbe en pointillés ne bouge pas quand on le retire. Modèle simplifié : gaz parfaits, ΔH constant, mélange 1 N₂ pour 3 H₂, K_p(500 °C) ≈ 1,45·10⁻⁵ bar⁻², temps de passage dans le réacteur fixé ; la vitesse ne dépend ici que de la température et du catalyseur (valeurs d'exemple).",
  build:function(k, S){
    var r = C5.RX.nh3, c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 26.2, T0 = 0, G = {}, mem = {}, orb = Q.orbite(c), drag = null, bas = null, sel = null, tsel = 0, Ph = 0, Pf = 0, niv = 0.12;
    var Ts = k.slider("Température", 300, 700, 5, 450, "°C", stop), Ps = k.slider("Pression", 1, 400, 1, 200, "bar", stop), cat = k.toggle("Catalyseur au fer (Eₐ = 100 au lieu de 230 kJ/mol)", true, stop);
    var demo = D.demo(k, function(){ orb.remet(); sel = null; cat.set(true); niv = 0.12; drive(0); }), ro = k.readouts(["NH₃ possible à l'équilibre", "NH₃ à la sortie du réacteur", "N₂ transformé par passage", "Vitesse relative (450 °C = 1)", "Indice de coût (proportionnel à la pression)"]), nt = D.note(k), T = 450, P = 200;
    function stop(){ demo.stop(); T = +Ts.value; P = +Ps.value; }
    /* ---- modèle : équilibre (K_p), vitesse (Arrhenius), sortie = équilibre approché pendant un temps de passage fixé ---- */
    function xe(t, p){ return C5.eqGas(r.nu, r.n0, C5.Kp(r, t), p); } function fr(x){ return 2 * x / (4 - 2 * x); }
    function vit(t){ return Math.exp(-(cat.value ? 1e5 : 2.3e5) / 8.31 / (t + 273) + 1e5 / 8.31 / 723); } function appro(t){ return 1 - Math.exp(-3 * vit(t)); }
    function va(t, L){ var i, z = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) z = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return z; }
    function drive(t){ T = va(t, [[7, 320], [9.7, 440], [12, 650], [13.8, 650], [14.6, 450]]); P = va(t, [[19.2, 200], [21.2, 300]]); Ts.set(Math.round(T / 5) * 5); Ps.set(Math.round(P)); }
    var VT = "#0f7a5c", RG = "#c8372d", TI = [[0, "Quelle température choisir", ["pour faire le plus d'ammoniac ?"]],
      [3.2, [["À 320 °C : "], ["2,8 % d'ammoniac", RG]], ["trop froid : la réaction est trop lente"]],
      [7, "On chauffe : ça accélère"],
      [9.8, "Encore plus chaud : ça baisse"],
      [14.6, [["À 450 °C : "], ["23 % d'ammoniac", VT]], ["le compromis des usines"]],
      [18.6, "Et avec plus de pression ?"],
      [21.3, [["450 °C et 300 bar : "], ["29 %", VT]], ["plus de pression aide, mais coûte cher"]]];
    /* ---- gestes : poignées du graphe, un toucher sur un appareil, sinon la maquette tourne ---- */
    c.pointer(function(type, q){ var p = V.pt(q), A = G.A, m = null; if (A){ if (Math.hypot(p.x - G.hx, p.y - G.hy) < 24) m = "T"; else if (Math.hypot(p.x - G.bx, p.y - G.by) < 24) m = "P"; else if (p.x > A.L - 10 && p.x < A.R + 12 && p.y > A.T - 8 && p.y < A.B + 24) m = "T"; }
      if (type === "down") bas = {x:p.x, y:p.y, m:0}; else if (type === "drag" && bas) bas.m = Math.max(bas.m, Math.hypot(p.x - bas.x, p.y - bas.y));
      if (type === "up" && bas && bas.m < 5 && bas.y < 412){ var b = null, bd = 1e9; (G.ob || []).forEach(function(o){ var e = Math.hypot((p.x - o.x) / o.rx, (p.y - o.y) / o.ry); if (e < 1 && e < bd){ bd = e; b = o; } }); sel = b && sel !== b.k ? b.k : null; tsel = 7; }
      if (orb.geste(type, p, m || p.y > 412 || drag)) return; if (type === "move"){ c.cv.style.cursor = m === "P" ? "ns-resize" : m ? "ew-resize" : p.y < 412 ? "grab" : "default"; return; }
      if (type === "down" && m){ drag = m; demo.stop(); } if (drag && A && (type === "down" || type === "drag")){ if (drag === "T"){ T = D.clamp(Math.round(A.ix(p.x) / 5) * 5, 300, 700); Ts.set(T); } else if (type === "drag"){ var but = A.iy(p.y) / 100, lo = 1, hi = 400, i, z; for (i = 0; i < 24; i++){ z = (lo + hi) / 2; if (fr(xe(TH, z)) < but) lo = z; else hi = z; } P = D.clamp(Math.round(lo), 1, 400); Ps.set(P); } T = +Ts.value; P = +Ps.value; }
      if (type === "up") drag = null; });
    var TH = 360;
    /* ---- objets ---- */
    function nu(W, a, b){ return W.n ? b : a; }
    /* molécule : N bleu, H blanc ; posée en (x, y) écran, s = rayon de N */
    function mol(x, tp, px, py, s, g){ var N = "#3567c9", B = "#ffffff", i; function at(u, v, e, col){ D.disc(x, px + u, py + v, e + 0.9, "rgba(20,38,66,.72)"); D.disc(x, px + u, py + v, e, col); D.disc(x, px + u - e * 0.3, py + v - e * 0.34, e * 0.34, col === B ? "rgba(255,255,255,0)" : "rgba(255,255,255,.55)"); }
      var co = Math.cos(g), si = Math.sin(g); if (tp === 0){ at(-co * s * 0.72, -si * s * 0.72, s * 0.92, N); at(co * s * 0.72, si * s * 0.72, s * 0.92, N); } else if (tp === 1){ at(-co * s * 0.5, -si * s * 0.5, s * 0.62, B); at(co * s * 0.5, si * s * 0.5, s * 0.62, B); } else { for (i = 0; i < 3; i++) at(Math.cos(g + i * 2.094) * s * 1.06, Math.sin(g + i * 2.094) * s * 1.06, s * 0.6, B); at(0, 0, s * 1.02, N); } }
    function sphere(x, W, a, b, e, col, nom, enc){ var z = 0.16 + e, p = W.I(a, b, z), R = e * W.rx, i; W.ombre(x, a, b, e * 1.1, 0.24); for (i = 0; i < 4; i++){ var g = 0.785 + i * 1.571, u = Math.cos(g) * e * 0.84, v = Math.sin(g) * e * 0.84; W.tige(x, [a + u, b + v, 0], [a + u, b + v, z], 0.03, nu(W, "#8b98aa", "#5d6f8c")); }
      x.save(); x.beginPath(); x.arc(p[0], p[1], R, 0, 6.2832); x.fillStyle = D.rad(x, p[0] - R * 0.35, p[1] - R * 0.42, R * 0.05, R * 1.5, [[0, D.shade(col, 0.72)], [0.42, D.shade(col, 0.16)], [1, D.shade(col, -0.38)]]); x.fill(); x.clip(); x.strokeStyle = "rgba(20,38,66,.28)"; x.lineWidth = Math.max(1, W.S * 0.012); x.beginPath(); x.ellipse(p[0], p[1], R, R * W.ry / W.rx, 0, 0, Math.PI); x.stroke(); x.restore(); D.T(x, nom, p[0], p[1] - R * 0.16, {s:Math.max(15, W.S * 0.17), w:900, c:enc || "#ffffff", halo:enc ? "rgba(255,255,255,.7)" : "rgba(16,38,76,.55)", hw:3.2}); }
    var AC = "#aab7c6", TU = "#c2ccd8";
    /* un anneau (bride) autour d'un cylindre */
    function bride(x, W, a, b, z, e, h, col){ W.cyl(x, a, b, z, e, h, col); }
    function reacteur(x, W){ var a = 0, b = -0.10, e = 0.25, z0 = 0.10, z1 = 0.90, n = W.n, ac = n ? "#6f819c" : "#c3cdd9", hot = D.clamp((T - 300) / 400, 0, 1), i; W.ombre(x, a, b, e * 1.25, 0.28); W.cyl(x, a, b, 0, e * 0.86, z0, n ? "#3b4c66" : "#8593a5"); W.cyl(x, a, b, z0, e, z1 - z0, ac); var q = W.I(a, b, z1), R = e * W.rx, rY = e * W.ry, dh = 0.15 * W.vz;
      x.save(); x.fillStyle = D.lin(x, q[0] - R, 0, q[0] + R, 0, [[0, D.shade(ac, -0.06)], [0.32, D.shade(ac, 0.42)], [0.62, ac], [1, D.shade(ac, -0.3)]]); x.beginPath(); x.moveTo(q[0] - R, q[1]); x.bezierCurveTo(q[0] - R, q[1] - dh - rY * 0.9, q[0] + R, q[1] - dh - rY * 0.9, q[0] + R, q[1]); x.ellipse(q[0], q[1], R, rY, 0, 0, Math.PI); x.fill(); x.restore(); [z0 + 0.02, z1 - 0.035].forEach(function(z){ W.cyl(x, a, b, z, e * 1.06, 0.035, n ? "#55678a" : "#98a6b8"); if (z > 0.5){ var s = W.I(a, b, z + 0.035); x.save(); x.fillStyle = D.lin(x, q[0] - R, 0, q[0] + R, 0, [[0, D.shade(ac, -0.06)], [0.32, D.shade(ac, 0.42)], [0.62, ac], [1, D.shade(ac, -0.3)]]); x.beginPath(); x.moveTo(s[0] - R, s[1]); x.bezierCurveTo(s[0] - R, s[1] - dh - rY * 0.9, s[0] + R, s[1] - dh - rY * 0.9, s[0] + R, s[1]); x.ellipse(s[0], s[1], R, rY, 0, 0, Math.PI); x.fill(); x.restore(); } });
      /* coupe dans la paroi, toujours tournée vers toi : le lit de catalyseur et les molécules */
      var u = 0.80, yh = W.I(a, b, z1 - 0.10)[1], yb = W.I(a, b, z0 + 0.12)[1], k1 = Math.sqrt(1 - u * u) * rY, xl = q[0] - u * R, xr = q[0] + u * R, lw = xr - xl, lh = yb - yh; function trou(){ x.beginPath(); x.moveTo(xl, yh + k1); x.quadraticCurveTo(q[0], yh + k1 + (rY - k1) * 1.9, xr, yh + k1); x.lineTo(xr, yb + k1); x.quadraticCurveTo(q[0], yb + k1 + (rY - k1) * 1.9, xl, yb + k1); x.closePath(); }
      x.save(); x.shadowColor = "rgba(255,120,30," + (0.25 + 0.65 * hot).toFixed(2) + ")"; x.shadowBlur = W.S * (0.05 + 0.24 * hot); trou(); x.fillStyle = D.lin(x, 0, yh, 0, yb + rY, [[0, D.mix("#6a4a4c", "#ffb84d", hot)], [1, D.mix("#4a3038", "#f2611c", hot)]]); x.fill(); x.shadowColor = "transparent"; x.clip();
      if (cat.value) for (i = 0; i < 4; i++) for (var j = 0; j < 9; j++){ var gx = xl + (j + 0.5 + (i % 2) * 0.5) * lw / 9, t1 = (gx - q[0]) / R, gy = yh + lh * (0.24 + i * 0.245) + Math.sqrt(Math.max(0, 1 - t1 * t1)) * rY; D.disc(x, gx, gy, W.S * 0.027, "#2f2b33"); D.disc(x, gx - W.S * 0.007, gy - W.S * 0.008, W.S * 0.010, "rgba(255,255,255,.28)"); }
      var nN = Math.round(14 * G.fs), ag = 0.6 + 0.9 * hot; for (i = 0; i < 14; i++){ var w1 = T0 * ag * (0.5 + 0.06 * (i % 5)) + i * 2.4, w2 = T0 * ag * (0.43 + 0.05 * (i % 4)) + i * 1.7; mol(x, i < nN ? 2 : (i - nN) % 4 === 0 ? 0 : 1, q[0] + Math.sin(w1 + 0.7 * Math.sin(w2)) * lw * 0.40, yh + k1 + lh * (0.5 + 0.43 * Math.sin(w2 + 0.8 * Math.cos(w1 * 0.7)) ) + rY * 0.2, W.S * 0.036, T0 * ag + i); } x.restore();
      x.save(); trou(); x.strokeStyle = n ? "#a9bbd6" : "#5d6c80"; x.lineWidth = Math.max(2, W.S * 0.026); x.stroke(); x.restore(); }
    function compresseur(x, W){ W.ombre(x, -0.59, 0.06, 0.24, 0.24); W.boite(x, -0.76, -0.10, 0, 0.34, 0.32, 0.06, nu(W, "#7f8c9d", "#33445d")); W.boite(x, -0.74, -0.08, 0.06, 0.30, 0.28, 0.24, nu(W, "#2f6fb5", "#2b5488")); W.plan(x, [-0.59, 0.201, 0.18], [0.1, 0, 0], [0, 0, 0.1], function(z){ var i; z.fillStyle = "#e9eef5"; z.beginPath(); z.arc(0, 0, 1.05, 0, 6.2832); z.fill(); z.fillStyle = "#26394f"; z.beginPath(); z.arc(0, 0, 0.9, 0, 6.2832); z.fill(); z.rotate(-T0 * (2 + P / 70)); z.fillStyle = "#dfe7f0"; for (i = 0; i < 5; i++){ z.rotate(1.2566); z.beginPath(); z.ellipse(0.46, 0.05, 0.40, 0.15, 0.35, 0, 6.2832); z.fill(); } z.fillStyle = "#e0a53f"; z.beginPath(); z.arc(0, 0, 0.17, 0, 6.2832); z.fill(); });
      for (var i = 0; i < 4; i++) W.poly(x, [[-0.439, -0.03 + i * 0.05, 0.11], [-0.439, -0.01 + i * 0.05, 0.11], [-0.439, -0.01 + i * 0.05, 0.25], [-0.439, -0.03 + i * 0.05, 0.25]], nu(W, "#1f4f86", "#1a365b")); }
    /* manomètre sur la conduite, cadran tourné vers toi */
    function mano(x, W, a, b, z){ W.tige(x, [a, b, 0.17], [a, b, z], 0.022, AC); var p = W.I(a, b, z + 0.08), R = W.S * 0.115, i; D.disc(x, p[0], p[1], R + 2.6, nu(W, "#7c8a9c", "#9db7d3")); D.disc(x, p[0], p[1], R, "#ffffff"); x.save(); x.strokeStyle = "#8b97a7"; x.lineWidth = 1.1; for (i = 0; i <= 8; i++){ var g = 2.356 + i / 8 * 4.712; x.beginPath(); x.moveTo(p[0] + Math.cos(g) * R * 0.74, p[1] + Math.sin(g) * R * 0.74); x.lineTo(p[0] + Math.cos(g) * R * 0.92, p[1] + Math.sin(g) * R * 0.92); x.stroke(); } var h = 2.356 + P / 400 * 4.712; x.strokeStyle = "#1a5fa8"; x.lineWidth = Math.max(1.8, R * 0.17); x.lineCap = "round"; x.beginPath(); x.moveTo(p[0], p[1]); x.lineTo(p[0] + Math.cos(h) * R * 0.74, p[1] + Math.sin(h) * R * 0.74); x.stroke(); D.disc(x, p[0], p[1], R * 0.16, "#10305c"); x.restore(); }
    function condenseur(x, W){ var a = 0.66, b = -0.10, e = 0.15, z0 = 0.09, h = 0.62, i, j; W.ombre(x, a, b, e * 1.3, 0.26); W.cyl(x, a, b, 0, e * 0.9, z0, nu(W, "#8593a5", "#3b4c66")); W.verre(x, a, b, z0, e, h, 0.07, "#39b3a0", function(y){ var L = [[], []]; for (i = 0; i <= 90; i++){ var g = i / 90 * 6 * 6.2832, q = W.I(a + Math.cos(g) * e * 0.66, b + Math.sin(g) * e * 0.66, z0 + 0.10 + (h - 0.18) * i / 90); L[0].push(q); } D.line(y, L[0], nu(W, "#1f74c4", "#3d8fdd"), Math.max(2.2, W.S * 0.030)); D.line(y, L[0], "rgba(255,255,255,.5)", Math.max(0.8, W.S * 0.009)); for (j = 0; j < 5; j++){ var w = (Pf * 0.9 + j / 5) % 1, d = W.I(a + Math.cos(j * 2.3) * e * 0.6, b + Math.sin(j * 2.3) * e * 0.6, z0 + 0.5 * (1 - w * w)); if (j / 5 < G.fs * 4) D.disc(y, d[0], d[1], W.S * 0.018, "#39b3a0"); } }); W.cyl(x, a, b, z0 + h, e * 1.08, 0.04, nu(W, "#98a6b8", "#55678a")); W.cyl(x, a, b, z0 - 0.02, e * 1.08, 0.03, nu(W, "#98a6b8", "#55678a")); }
    function cuve(x, W){ var a = 1.17, b = 0.10, e = 0.24, h = 0.50, i; W.ombre(x, a, b, e * 1.2, 0.26); W.cyl(x, a, b, 0, e * 1.06, 0.05, nu(W, "#8593a5", "#3b4c66")); W.verre(x, a, b, 0.05, e, h, h * niv, "#39b3a0", function(y){ var q = W.I(a, b, 0.05), R = e * W.rx, rY = e * W.ry; y.save(); y.strokeStyle = nu(W, "rgba(20,60,90,.55)", "rgba(200,225,255,.6)"); y.lineWidth = 1.3; for (i = 1; i < 6; i++){ var zz = q[1] - h * i / 6 * W.vz; y.beginPath(); y.ellipse(q[0], zz, R * 0.97, rY * 0.97, 0, 0.35, i % 2 ? 0.62 : 0.8); y.stroke(); } y.restore(); }); var p = W.I(a, b, 0.05 + h * 0.36), tx = e * W.ry * 0.75; D.T(x, "NH₃", p[0] - e * W.rx * 0.12, p[1] + tx, {s:Math.max(15, W.S * 0.155), w:900, c:"#ffffff", halo:"rgba(8,70,66,.62)", hw:3.4}); }
    /* conduite : suite de points ; chaque tronçon est un objet à ranger, ses molécules passent par-dessus */
    function conduite(L, x, W, N, w, ph, pas, type, s){ var d = [0], i; for (i = 1; i < N.length; i++) d.push(d[i - 1] + Math.hypot(N[i][0] - N[i - 1][0], N[i][1] - N[i - 1][1], N[i][2] - N[i - 1][2])); var tot = d[d.length - 1], M = [], n; if (pas) for (n = Math.ceil((ph - tot) / pas); n <= Math.floor(ph / pas); n++) M.push([ph - n * pas, type(n), n]);
      for (i = 1; i < N.length; i++) (function(i){ var A = N[i - 1], B = N[i]; L.push([(A[0] + B[0]) / 2, (A[1] + B[1]) / 2, function(){ W.tige(x, A, B, w, nu(W, TU, "#62769a")); M.forEach(function(m){ if (m[0] < d[i - 1] || m[0] > d[i]) return; var u = (m[0] - d[i - 1]) / (d[i] - d[i - 1]), p = W.I(D.lerp(A[0], B[0], u), D.lerp(A[1], B[1], u), D.lerp(A[2], B[2], u)); mol(x, m[1], p[0], p[1], s, m[2] * 1.3 + T0 * 0.9); }); }]); })(i); }
    function gaz(n){ return ((n % 4) + 4) % 4 === 0 ? 0 : 1; }
    var ROLE = {n2:["N₂, tiré de l'air", "azote"], h2:["H₂, 3 fois plus que N₂", "hydrogène"], comp:["compresseur", "il serre le gaz"], reac:["réacteur", "N₂ et H₂ donnent NH₃"], cond:["condenseur, froid", "NH₃ devient liquide"], cuve:["cuve d'ammoniac", "pour les engrais"], rec:["recyclage", "N₂ et H₂ repartent"]};
    /* ---- dessin ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), x0 = xe(T, P), ap = appro(T), fe = fr(x0), xs = x0 * ap, fs = G.fs = fr(xs), v = vit(T), i, z;
      var K = [], E = [], best = [0, 0]; for (z = 300; z <= 700; z += 5){ var xz = xe(z, P), f = fr(xz * appro(z)); E.push([z, fr(xz)]); K.push([z, f]); if (f > best[0]) best = [f, z]; }
      function pc(f){ return f < 0.0005 ? "≈ 0" : D.nz(f * 100, f < 0.0995 ? 1 : 0); } var bon = cat.value && fs > best[0] * 0.9 && P >= 100, mot = !cat.value ? ["sans catalyseur, la réaction est beaucoup trop lente", "sans catalyseur : trop lent"] : P < 100 ? ["pression trop faible : l'équilibre est défavorable", "pression trop faible"] : bon ? P > 300 ? ["un bon rendement, mais serrer autant coûte très cher", "bon, mais très cher"] : ["un bon compromis entre vitesse et équilibre", "un bon compromis"] : T < best[1] ? ["trop froid : la réaction est trop lente", "trop froid : trop lent"] : ["trop chaud : l'équilibre est défavorable"];
      Q.fond(ctx, c.W, c.H); if (on) Q.head(ctx, W, h[1], h[2], h[0] ? D.u(t, h[0], h[0] + 0.3) : 1, h[0] ? null : "#10305c"); else Q.head(ctx, W, [[D.fx(T, 0) + " °C, " + D.fx(P, 0) + " bar : "], [pc(fs) + " % de NH₃", bon ? VT : RG]], mot);
      /* cadrage : quelle que soit la vue, la maquette entière reste entre le titre et la carte */
      var V1 = Q.vue(1, 0, 0, dk, orb), ex = 0, bo = 0, ha = 0; [[-1.55, -0.63], [1.55, -0.63], [1.55, 0.63], [-1.55, 0.63]].forEach(function(z){ var p = V1.I(z[0], z[1], -0.16); ex = Math.max(ex, Math.abs(p[0])); bo = Math.max(bo, p[1]); }); [[0, -0.10, 1.2], [-1.18, -0.28, 0.62], [-1.18, 0.29, 0.62], [0.66, -0.1, 1.16], [-0.59, -0.5, 0.6]].forEach(function(z){ ha = Math.max(ha, -V1.I(z[0], z[1], z[2])[1]); });
      var SS = Math.min(W / 3.62, 113, (W / 2 - 3) / ex, 312 / (bo + ha)), Y = Q.vue(SS, W * 0.5, Math.min(mob ? 282 : 290, 413 - bo * SS), dk, orb), I3 = Y.I, L = [], ms = SS * 0.042;
      Q.scene(ctx, function(){
        Q.calque(mem, ctx, W, H, "d", function(x){ Y.socle(x, -1.5, 1.5, -0.58, 0.58, {sol:"beton", ep:0.14, pas:0.29}); Y.disque(x, 0, -0.10, 0, 0.38, dk ? "#6d5a1c" : "#f0bf3a"); Y.disque(x, 0, -0.10, 0, 0.345, dk ? "#2c3c55" : "#d6dbe2"); });
        /* du fond vers l'avant, quelle que soit la vue */
        L.push([-1.18, -0.28, function(){ sphere(ctx, Y, -1.18, -0.28, 0.21, dk ? "#3a5fa8" : "#4a7fe0", "N₂"); }], [-1.18, 0.29, function(){ sphere(ctx, Y, -1.18, 0.29, 0.21, dk ? "#8d9db6" : "#b4c1d2", "H₂", "#12336b"); }]);
        conduite(L, ctx, Y, [[-1.0, -0.28, 0.17], [-0.88, -0.28, 0.17], [-0.88, 0.0, 0.17], [-0.74, 0.0, 0.17]], 0.066, Pf, 0.54, function(){ return 0; }, ms); conduite(L, ctx, Y, [[-1.0, 0.29, 0.17], [-0.88, 0.29, 0.17], [-0.88, 0.13, 0.17], [-0.74, 0.13, 0.17]], 0.066, Pf, 0.18, function(){ return 1; }, ms);
        L.push([-0.59, 0.06, function(){ compresseur(ctx, Y); }], [-0.33, 0.07, function(){ mano(ctx, Y, -0.34, 0.06, 0.38); }], [0, -0.10, function(){ reacteur(ctx, Y); }], [0.66, -0.10, function(){ condenseur(ctx, Y); }], [1.17, 0.10, function(){ cuve(ctx, Y); }]);
        conduite(L, ctx, Y, [[-0.44, 0.06, 0.17], [-0.22, 0.06, 0.17]], 0.07, Ph, 0.23, gaz, ms);
        conduite(L, ctx, Y, [[0, -0.10, 1.04], [0, -0.10, 1.13], [0.66, -0.10, 1.13], [0.66, -0.10, 0.75]], 0.07, Ph, 0.23, function(n){ return ((n * 0.618 + 0.3) % 1 + 1) % 1 < fs ? 2 : gaz(n); }, ms);
        conduite(L, ctx, Y, [[0.66, -0.25, 0.58], [0.66, -0.50, 0.58], [-0.59, -0.50, 0.58], [-0.59, 0.06, 0.58], [-0.59, 0.06, 0.30]], 0.07, Ph, 0.23, gaz, ms);
        conduite(L, ctx, Y, [[0.66, 0.04, 0.13], [0.66, 0.10, 0.13], [0.94, 0.10, 0.13]], 0.066, Pf, 0.24, function(){ return 2; }, ms);
        [[-0.20, -0.50], [0.66, -0.50], [-0.59, -0.50]].forEach(function(s){ L.push([s[0], s[1] - 0.01, function(){ Y.tige(ctx, [s[0], s[1], 0], [s[0], s[1], 0.58], 0.024, dk ? "#5d6f8c" : "#8b98aa"); }]); });
        Y.trie(ctx, L); });
      /* étiquettes : noms au début, puis les réglages et ce qui sort ; un appareil touché dit son rôle */
      var top = I3(0, -0.10, 1.04), ou = I3(0.50, -0.10, 1.13), s1 = mob ? 14 : 15.5, yt = Math.max(97, top[1] - (mob ? 47 : 49)); G.ob = [["n2", -1.18, -0.28, 0.37, 0.24, 0.24], ["h2", -1.18, 0.29, 0.37, 0.24, 0.24], ["comp", -0.59, 0.06, 0.18, 0.24, 0.24], ["reac", 0, -0.10, 0.55, 0.29, 0.62], ["cond", 0.66, -0.10, 0.42, 0.18, 0.42], ["cuve", 1.17, 0.10, 0.30, 0.28, 0.36], ["rec", 0.1, -0.50, 0.58, 0.34, 0.14]].map(function(o){ var p = I3(o[1], o[2], o[3]); return {k:o[0], x:p[0], y:p[1], rx:o[4] * Y.rx, ry:o[5] * SS}; });
      if (sel){ var o = G.ob.filter(function(e){ return e.k === sel; })[0], rl = ROLE[sel], ya = o.y - Math.min(o.ry, SS * 0.3); Q.tag(ctx, o.x, Math.max(106, ya - 42), [[rl[0], "#10305c", s1], [rl[1], "#1a5fa8", s1 - 1]], o.x, ya, W); }
      else if (on && t < 3.2){ [["comp", "compresseur", -0.1, 54], ["reac", "réacteur", 0, 0], ["cond", "condenseur", 0.1, 0]].forEach(function(e){ var o = G.ob.filter(function(f){ return f.k === e[0]; })[0], ty = e[0] === "comp" ? [o.x - SS * 0.05, o.y + SS * 0.62, o.x, o.y + SS * 0.12] : e[0] === "reac" ? [top[0] - SS * 0.1, Math.max(96, top[1] - 34), top[0], top[1] - 4] : [o.x + SS * 0.62, o.y - SS * 0.66, o.x + SS * 0.06, o.y - SS * 0.3]; Q.tag(ctx, ty[0], ty[1], [[e[1], "#10305c", s1]], ty[2], ty[3], W); }); }
      else { Q.tag(ctx, top[0] - SS * (mob ? 0.13 : 0.2), yt, [[D.fx(T, 0) + " °C", RG, s1], [D.fx(P, 0) + " bar", "#1a5fa8", s1]], top[0] - SS * 0.04, top[1] - 6, W); Q.tag(ctx, Math.max(ou[0] + SS * 0.62, top[0] + SS * 0.8), Math.max(yt + 8, ou[1] - SS * 0.30), [["sortie : " + pc(fs) + " %", VT, s1], ["de NH₃", VT, s1]], ou[0], ou[1] - 3, W); }
      if (!SFA.studio) orb.conseil(ctx, 98, 398, T0);
      /* carte : en pointillés ce que l'équilibre permet, en plein ce qui sort */
      var y0 = 418, bx = 30, bw = W - 60; Q.carte(ctx, 14, y0, W - 28, H - y0 - 14); var A = G.A = D.plot(ctx, {L:bx + 24, R:bx + bw - 6, T:y0 + 40, B:H - 58, x0:288, x1:700, y0:0, y1:75, xt:[300, 400, 500, 600, 700].map(function(z){ return [z, null]; }), yt:[[0, null], [25, null], [50, null], [75, null]]}); [0, 25, 50, 75].forEach(function(z){ D.T(ctx, String(z), A.L - 8, A.Y(z), {s:14, w:700, c:D.MUT, a:"right"}); }); [300, 400, 500, 600, 700].forEach(function(z){ D.T(ctx, D.fx(z, 0), A.X(z), A.B + 17, {s:14, w:700, c:D.MUT}); });
      D.T(ctx, "NH₃ (%)", bx - 4, y0 + 19, {s:14, w:800, c:D.MUT, a:"left"}); var xr = bx + bw, w2 = D.T(ctx, mob ? "à la sortie" : "à la sortie du réacteur", xr, y0 + 19, {s:14, w:800, c:D.GREEN, a:"right"}); D.line(ctx, [[xr - w2 - 24, y0 + 19], [xr - w2 - 6, y0 + 19]], D.GREEN, 3.4); var x2 = xr - w2 - (mob ? 32 : 42), w3 = D.T(ctx, mob ? "équilibre" : "permis à l'équilibre", x2, y0 + 19, {s:14, w:800, c:D.BLUE, a:"right"}); D.line(ctx, [[x2 - w3 - 24, y0 + 19], [x2 - w3 - 6, y0 + 19]], D.BLUE, 2.6, [5, 3.5]); D.T(ctx, "température (°C)", A.R, A.B + 33, {s:14, w:700, c:D.MUT, a:"right"});
      var vus = on ? t < 3.2 ? 0 : t < 12 ? Math.max(320, T) : 700 : 700, Kv = K.filter(function(q){ return q[0] <= vus && (!on || t > 13.8 || q[0] >= 320); }); if (on && t < 12 && t > 3.2) Kv.push([T, fs]); var aE = on ? D.u(t, 3.2, 3.8) : 1;
      if (Kv.length){ ctx.save(); ctx.globalAlpha *= 0.13; ctx.fillStyle = D.GREEN; ctx.beginPath(); ctx.moveTo(A.X(Kv[0][0]), A.B); Kv.forEach(function(q){ ctx.lineTo(A.X(q[0]), A.Y(q[1] * 100)); }); ctx.lineTo(A.X(Kv[Kv.length - 1][0]), A.B); ctx.fill(); ctx.restore(); }
      ctx.save(); ctx.globalAlpha *= aE; D.line(ctx, E.map(function(q){ return [A.X(q[0]), A.Y(q[1] * 100)]; }), D.BLUE, 2.4, [6, 4]); ctx.restore(); if (Kv.length) D.line(ctx, Kv.map(function(q){ return [A.X(q[0]), A.Y(q[1] * 100)]; }), D.GREEN, 3.4);
      var a1 = on ? D.u(t, 3.6, 4.2) : 1, a2 = on ? D.u(t, 12, 12.6) : 1; if (fr(xe(382, P)) > 0.37 && a1 > 0){ ctx.save(); ctx.globalAlpha *= a1; D.T(ctx, "trop", A.X(328), A.Y(33), {s:14, w:800, c:D.OTX, a:"left"}); D.T(ctx, "lent", A.X(328), A.Y(33) + 15, {s:14, w:800, c:D.OTX, a:"left"}); ctx.restore(); } if (fr(xe(530, P)) < 0.25 && a2 > 0){ ctx.save(); ctx.globalAlpha *= a2; D.T(ctx, "équilibre défavorable", A.X(mob ? 588 : 606), A.Y(38), {s:14, w:800, c:D.OTX}); ctx.restore(); }
      G.bx = A.X(TH); G.by = A.Y(fr(xe(TH, P)) * 100); G.hx = A.X(T); G.hy = A.Y(fs * 100); D.line(ctx, [[G.hx, A.B], [G.hx, on && t < 3.2 ? G.hy : A.Y(fe * 100)]], D.MUT, 1.4, [3, 3]); if (!on){ D.appel(ctx, G.hx, G.hy, 9, "#0f7a5c", T0); D.dot(ctx, G.bx, G.by, D.BLUE, 6.5); } D.dot(ctx, G.hx, G.hy, D.GREEN, 7.5); V.end();
      /* cases */
      var d1 = function(f){ return f * 100 < 0.05 ? "≈ 0 %" : D.fx(f * 100, 1) + " %"; }; var q0 = on && t < 3.2; ro.set(0, q0 ? "?" : d1(fe)); ro.set(1, q0 ? "?" : d1(fs)); ro.set(2, q0 ? "?" : d1(xs)); ro.set(3, v < 0.001 ? "≈ 0" : D.nz(v, v < 0.1 ? 3 : v < 10 ? 2 : 0)); ro.set(4, D.nz(P / 200, 2) + " (200 bar = 1)");
      nt(q0 ? "L'azote et l'hydrogène entrent, sont comprimés, réagissent sur le fer ; le condenseur sépare NH₃, le reste est recyclé." : !cat.value ? "Sans fer, presque rien ne réagit pendant le passage dans le réacteur. L'équilibre, lui, n'a pas changé : la courbe en pointillés est la même." : "N₂ + 3 H₂ ⇌ 2 NH₃. À " + D.fx(T, 0) + " °C et " + D.fx(P, 0) + " bar, l'équilibre permettrait " + d1(fe).replace("≈ ", "") + " de NH₃ ; il en sort " + d1(fs).replace("≈ ", "") + ". Le reste, N₂ et H₂, repart au compresseur. Modèle simplifié, valeurs d'exemple pour la vitesse."); }
    k.draw(function(){ if (!demo.on && !drag){ T = +Ts.value; P = +Ps.value; } render(); });
    k.loop(function(){ var dt = Math.min(tick(), 0.4); T0 += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; niv = 0.12; } drive(demo.t); } if (sel && (tsel -= dt) < 0) sel = null; Ph += dt * 0.34; Pf += dt * 1.5 * (G.fs || 0); niv += dt * 0.19 * (G.fs || 0); if (niv > 0.92) niv = 0.12; render(); }).play(); drive(0);
  }
});
})();
/* </v8 c5-c09-haber> */

SFA.sim({
  id: "c5-c09-gaz-dissous", ch: "c09", tag: "Pour aller plus loin",
  titre: "Boisson gazeuse et plongeur : le gaz dissous suit la pression",
  resume: "Loi de Henry : plus la pression est grande, plus de gaz est dissous. On ouvre, on remonte : il sort.",
  but: "Boisson : règle T et la pression, ouvre la bouteille et regarde le CO₂ s'échapper. Plongeur : choisis la profondeur de séjour puis fais remonter : combien de gaz dissous en excès ?",
  aRetenir: "CO₂(g) ⇌ CO₂(aq) : à l'équilibre, la quantité de gaz dissous est proportionnelle à la pression partielle (loi de Henry : c = k_H·p). Ouvrir la bouteille fait chuter la pression : l'équilibre se déplace vers le gaz, le CO₂ sort. Un liquide chaud dissout moins de gaz qu'un liquide froid. Même principe pour l'azote du plongeur.",
  piege: "Pression et température n'agissent pas dans le même sens sur la solubilité d'un gaz : plus P ↑, plus de gaz dissous ; plus T ↑, MOINS de gaz dissous. Le dégazage n'est pas instantané (l'équilibre est atteint lentement). Pour le plongeur, le modèle suppose des tissus saturés (séjour long) ; en pratique ils ne le sont pas toujours, d'où l'importance des paliers de décompression.",
  build: function(k, S){
    var pal = S.draw.palette, KH20 = 0.034;   /* mol/(L·atm) à 25 °C */
    var c = k.canvas(330), g = k.canvas(160);
    var mode = k.seg("Situation", [["b", "Boisson gazeuse"], ["d", "Plongeur"]], "b");
    var T = k.slider("Température du liquide", 2, 30, 1, 8, "°C");
    var P = k.slider("Pression de CO₂ dans la bouteille", 1, 5, 0.1, 3, "atm");
    var open = k.toggle("Bouteille ouverte", false);
    var D = k.slider("Profondeur du séjour", 10, 60, 5, 40, "m"), d = k.slider("Profondeur actuelle", 0, 60, 1, 40, "m");
    var tm = 0, cNow = null, tOpen = 0, lastOpen = false;
    function kH(t){ return KH20 * Math.exp(2400 * (1 / (t + 273) - 1 / 298)); }
    var lp = k.loop(function(dt, t){ tm = t; k.redraw(); }); lp.play();
    var ro = k.readouts(["Grandeur", "Grandeur", "Grandeur", "Grandeur"]);
    var nt = k.note("", "");
    var rows = ro, labs = k.ctrl.querySelectorAll(".ro small");
    c.pointer(function(type, p){ if (mode.value === "d" && (type === "down" || type === "drag")){ d.set(Math.max(0, Math.min(60, Math.round((p.y - 24) / (280 / 60))))); k.redraw(); } });
    k.draw(function(){
      c.clear(); g.clear(); var ctx = c.ctx, M = mode.value;
      var L = M === "b" ? ["Constante de Henry k_H", "CO₂ dissous", "Masse de CO₂ par litre", "Gaz libérable"] : ["Pression au fond", "N₂ dissous au fond", "Excès à cette profondeur", "Volume de gaz libérable"];
      for (var q = 0; q < 4; q++) labs[q].textContent = L[q];
      for (q = 1; q <= 5; q++) k.ctrl.children[q].style.display = ((q <= 3) === (M === "b")) ? "" : "none";
      if (M === "b"){
        var cEq = kH(T.value) * P.value, cOut = kH(T.value) * 0.0004;
        if (open.value !== lastOpen){ lastOpen = open.value; tOpen = tm; }
        var tau = 8 * Math.exp(-(T.value - 20) / 20);   /* minutes de simulation ÷ 10 pour l'animation */
        var cShow = open.value ? cOut + (cEq - cOut) * Math.exp(-(tm - tOpen) / 5) : cEq;
        var bx = c.W / 2 - 56, byy = 62, bw2 = 112, bh2 = 214, lvl = byy + 34;
        C5.bench(c, byy + bh2 + 2);
        var bp = function(){ ctx.beginPath(); ctx.moveTo(bx, byy + 44); ctx.quadraticCurveTo(bx, byy + 22, bx + 34, byy + 14); ctx.lineTo(bx + 34, byy - 22); ctx.lineTo(bx + bw2 - 34, byy - 22); ctx.lineTo(bx + bw2 - 34, byy + 14); ctx.quadraticCurveTo(bx + bw2, byy + 22, bx + bw2, byy + 44); ctx.lineTo(bx + bw2, byy + bh2 - 12); ctx.quadraticCurveTo(bx + bw2, byy + bh2, bx + bw2 - 14, byy + bh2); ctx.lineTo(bx + 14, byy + bh2); ctx.quadraticCurveTo(bx, byy + bh2, bx, byy + bh2 - 12); ctx.closePath(); };
        ctx.save(); bp(); ctx.fillStyle = "rgba(225,238,250,.45)"; ctx.fill(); ctx.clip();
        var lg = ctx.createLinearGradient(0, lvl, 0, byy + bh2); lg.addColorStop(0, "#f8d78c"); lg.addColorStop(1, "#d99a2b"); ctx.fillStyle = lg; ctx.fillRect(bx, lvl, bw2, byy + bh2 - lvl);
        ctx.fillStyle = "rgba(255,255,255,.4)"; ctx.fillRect(bx, lvl, bw2, 2);
        var nb = Math.round(46 * cShow / (kH(2) * 5));
        for (var i = 0; i < nb; i++){ var ph = (tm * (0.35 + (i % 4) * 0.12) + i * 0.173) % 1, bxp = bx + 10 + ((i * 0.618) % 1) * (bw2 - 20) + Math.sin(ph * 8 + i) * 2, byp = byy + bh2 - 10 - ph * (byy + bh2 - 10 - lvl), br = 1.8 + (i % 3) * 1.2; ctx.beginPath(); ctx.arc(bxp, byp, br, 0, 6.3); ctx.fillStyle = "rgba(255,255,255,.7)"; ctx.fill(); ctx.strokeStyle = "rgba(160,100,20,.5)"; ctx.lineWidth = 0.8; ctx.stroke(); }
        if (open.value) for (var f = 0; f < 14; f++){ ctx.beginPath(); ctx.arc(bx + 10 + f * 7.5, lvl - 1 + Math.sin(tm * 4 + f) * 1.5, 4.5 + (f % 3), 0, 6.3); ctx.fillStyle = "rgba(255,255,255," + Math.min(0.95, 0.2 + (cShow - cOut) / (cEq + 1e-9)) + ")"; ctx.fill(); }
        ctx.strokeStyle = "rgba(255,255,255,.7)"; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(bx + 10, byy + 60); ctx.lineTo(bx + 10, byy + bh2 - 24); ctx.stroke();
        ctx.restore(); ctx.save(); bp(); ctx.strokeStyle = "#51627a"; ctx.lineWidth = 2.6; ctx.lineJoin = "round"; ctx.stroke(); ctx.restore();
        if (!open.value){ ctx.fillStyle = pal.red; S.draw.rrect(c, bx + 30, byy - 32, bw2 - 60, 12, 4); ctx.fill(); }
        else for (var pf = 0; pf < 5; pf++){ var u = (tm * 0.7 + pf * 0.2) % 1; ctx.globalAlpha = (1 - u) * Math.min(1, (cShow - cOut) / (cEq * 0.3 + 1e-9)); S.draw.text(c, "CO₂", bx + bw2 / 2 + Math.sin(pf * 2.3 + tm) * 16, byy - 30 - u * 34, {size: 12, color: pal.grey}); ctx.globalAlpha = 1; }
        S.draw.display(c, open.value ? "≈ 0,0004 atm" : S.fmt(P.value, 1) + " atm", c.W - 54, byy + 8, {w: 92, h: 46, caption: "p(CO₂) au-dessus", size: 15});
        S.draw.text(c, open.value ? "ouverte : p(CO₂) = 0,0004 atm" : "fermée : p(CO₂) = " + S.fmt(P.value, 1) + " atm", c.W / 2, 14, {size: 12});
        S.draw.text(c, "liquide à " + T.value + " °C", c.W / 2, byy + bh2 + 16, {size: 12, color: pal.grey});
        var ax = S.draw.axes(g, {x0: 0, x1: 6, y0: 0, y1: 0.4, xl: "p(CO₂) (atm)", stepX: 1, stepY: 0.1, l: 48, t: 22});
        S.draw.text(g, "CO₂ dissous (mol/L) à l'équilibre", 52, 10, {size: 12, align: "left", color: pal.grey});
        S.draw.fn(g, ax, function(p){ return kH(T.value) * p; }, pal.acc, 2.6); S.draw.fn(g, ax, function(p){ return kH(4) * p; }, pal.grey, 1.6, [5, 4]); S.draw.text(g, "pointillés : à 4 °C", ax.X(5.9), ax.Y(kH(4) * 5.9) + 14, {size: 12, color: pal.grey, align: "right"});
        S.draw.dot(g, ax.X(open.value ? 0.0004 : P.value), ax.Y(open.value ? cOut : cEq), 7, pal.red);
        rows.set(0, S.fmt(kH(T.value), 4) + " mol/(L·atm)"); rows.set(1, S.fmt(cShow, 4) + " mol/L"); rows.set(2, S.fmt(cShow * 44, 2) + " g/L");
        rows.set(3, S.fmt(Math.max(0, cShow - cOut) * 24, 2) + " L de gaz par L de boisson");
        nt.set(open.value ? "Ouverte : la pression chute, le CO₂ dissous (" + S.fmt(cEq, 3) + " mol/L) retourne vers le gaz : la quantité dissoute décroît vers " + S.fmt(cOut, 5) + " mol/L (la boisson devient plate)." : "À " + T.value + " °C : k_H = " + S.fmt(kH(T.value), 4) + " ; plus chaud ⇒ k_H plus petit ⇒ moins de CO₂ dissous (d'où la mousse d'une boisson tiède).", open.value ? "" : "");
      } else {
        var kN = 5.2e-4, Pd = 1 + D.value / 10, dd = Math.min(d.value, D.value), Pa = 1 + dd / 10, excess = kN * 0.79 * (Pd - Pa), vol = excess * 25 * 1000;
        var t0 = 24, hh = 280, sc2 = hh / 60, dyy = t0 + dd * sc2, dx = c.W / 2 + 20;
        var sea = ctx.createLinearGradient(0, t0, 0, t0 + hh); sea.addColorStop(0, "#c6ecfb"); sea.addColorStop(1, "#1d4a82"); ctx.fillStyle = sea; ctx.fillRect(10, t0, c.W - 20, hh);
        ctx.fillStyle = "#e9f6fc"; ctx.fillRect(10, t0 - 10, c.W - 20, 10); S.draw.line(c, 10, t0, c.W - 10, t0, "#ffffff", 2);
        for (var dm0 = 0; dm0 <= 60; dm0 += 10){ var yy = t0 + dm0 * sc2; S.draw.line(c, 10, yy, 26, yy, "rgba(255,255,255,.8)", 1.4); S.draw.text(c, dm0 + " m", 30, yy - (dm0 === 0 ? -8 : 0), {size: 11, color: dm0 > 30 ? "#e6f1fb" : "#33506f", align: "left"}); }
        var yD = t0 + D.value * sc2; S.draw.line(c, 70, yD, c.W - 14, yD, "rgba(255,230,120,.9)", 1.6, [6, 4]); S.draw.text(c, "séjour : " + D.value + " m", c.W - 16, yD - 9, {size: 11.5, color: "#ffe27a", align: "right"});
        /* plongeur : bouteille, corps, palmes, masque */
        ctx.save(); ctx.translate(dx, dyy);
        ctx.fillStyle = "#e8c630"; S.draw.rrect(c, -18, -12, 11, 28, 5); ctx.fill();
        ctx.fillStyle = "#1c2433"; ctx.beginPath(); ctx.ellipse(0, 4, 16, 10, 0, 0, 6.3); ctx.fill(); ctx.fillStyle = "#2a3d63"; ctx.beginPath(); ctx.ellipse(-2, 5, 12, 7, 0, 0, 6.3); ctx.fill();
        ctx.fillStyle = "#f3c99b"; ctx.beginPath(); ctx.arc(16, -2, 7, 0, 6.3); ctx.fill(); ctx.fillStyle = "#8fd3e0"; ctx.fillRect(18, -6, 6, 6);
        ctx.strokeStyle = "#1c2433"; ctx.lineWidth = 4; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(-14, 8); ctx.lineTo(-30, 14); ctx.stroke(); ctx.fillStyle = "#1c2433"; ctx.beginPath(); ctx.moveTo(-30, 14); ctx.lineTo(-40, 8); ctx.lineTo(-40, 22); ctx.closePath(); ctx.fill();
        ctx.restore();
        var nb2 = Math.round(Math.min(34, vol / 1.6 + 3));
        for (var j = 0; j < nb2; j++){ var ph2 = (tm * (0.4 + (j % 4) * 0.12) + j * 0.21) % 1, by2 = dyy - 12 - ph2 * Math.min(dyy - t0 - 6, 130); if (by2 < t0) continue; ctx.beginPath(); ctx.arc(dx + 14 + Math.sin(ph2 * 9 + j) * 6, by2, 1.8 + (j % 3) * 1.2, 0, 6.3); ctx.fillStyle = "rgba(255,255,255,.6)"; ctx.fill(); ctx.strokeStyle = "rgba(255,255,255,.9)"; ctx.lineWidth = 0.8; ctx.stroke(); }
        S.draw.display(c, dd + " m", c.W - 58, t0 + 36, {w: 92, h: 42, caption: "profondeur", size: 16});
        S.draw.text(c, "glisse le plongeur vers le haut ou le bas", c.W / 2, t0 + hh + 14, {size: 12, color: pal.grey});
        var ax2 = S.draw.axes(g, {x0: 0, x1: 60, y0: 0, y1: Math.max(60, kN * 0.79 * 6 * 25 * 1000 + 5), xl: "profondeur actuelle (m)", stepX: 10, l: 48, t: 22});
        S.draw.text(g, "gaz libérable (mL de N₂ par L de tissu)", 52, 10, {size: 12, align: "left", color: pal.grey});
        S.draw.fn(g, ax2, function(x){ return x > D.value ? 0 : kN * 0.79 * (Pd - (1 + x / 10)) * 25 * 1000; }, pal.red, 2.6); S.draw.dot(g, ax2.X(dd), ax2.Y(vol), 7, pal.ink);
        rows.set(0, S.fmt(Pd, 1) + " atm à " + D.value + " m"); rows.set(1, S.fmt(kN * 0.79 * Pd * 1000, 2) + " mmol/L de N₂ dissous"); rows.set(2, S.fmt(excess * 1000, 2) + " mmol/L en excès");
        rows.set(3, S.fmt(vol, 0) + " mL de gaz par L de tissu");
        nt.set(dd >= D.value ? "Au fond, tout est en équilibre : rien n'est en excès." : "En remontant, la pression baisse mais l'azote reste dissous : il est en excès et peut former des bulles. Remonte par paliers (lentement) pour le laisser s'échapper par les poumons.", dd >= D.value ? "ok" : "warn");
      }
    });
  }
});
