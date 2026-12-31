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
/* Chapitre 10 · Introduction à la chimie organique : alcanes et combustion */
C5.CHAIN = ["", "méthane", "éthane", "propane", "butane", "pentane", "hexane", "heptane", "octane", "nonane", "décane"];
C5.BP = [null, -162, -89, -42, -1, 36, 69, 98, 126, 151, 174, 196, 216, 235, 254, 271, 287, 302, 316, 330, 343];
C5.ALK_NAME = function(m){   /* nom d'un alcane ramifié : m = {L, subs:[{p: indice 0..L-1, len: 1|2}]} */
  var L = m.L, SUB = ["", "méthyl", "éthyl"], MULT = ["", "", "di", "tri", "tétra"];
  function loc(rev){ return m.subs.map(function(s){ return {p: rev ? L - s.p : s.p + 1, len: s.len}; }); }
  var f = loc(false), r = loc(true), fs = f.map(function(s){ return s.p; }).sort(function(a, b){ return a - b; }), rs = r.map(function(s){ return s.p; }).sort(function(a, b){ return a - b; });
  var useRev = false; for (var i = 0; i < fs.length; i++){ if (rs[i] < fs[i]){ useRev = true; break; } if (rs[i] > fs[i]) break; }
  var list = useRev ? r : f;
  if (!list.length) return C5.CHAIN[L];
  var g = {}; list.forEach(function(s){ (g[s.len] = g[s.len] || []).push(s.p); });
  var parts = Object.keys(g).sort(function(a, b){ return SUB[a].localeCompare(SUB[b], "fr"); }).map(function(len){ var ps = g[len].sort(function(a, b){ return a - b; }); return ps.join(",") + "-" + MULT[ps.length] + SUB[len]; });
  return parts.join("-") + C5.CHAIN[L];
};
C5.ALK_POINTS = function(m, x0, y0, dx, dy){   /* positions des carbones : chaîne en zigzag + substituants */
  var pts = [], i;
  for (i = 0; i < m.L; i++) pts.push({x: x0 + i * dx, y: y0 + (i % 2 ? -dy : dy) / 2, main: true, idx: i, nb: []});
  for (i = 0; i < m.L - 1; i++){ pts[i].nb.push(i + 1); pts[i + 1].nb.push(i); }
  var cnt = {}, seen = {};
  m.subs.forEach(function(s){ cnt[s.p] = (cnt[s.p] || 0) + 1; });
  m.subs.forEach(function(s){
    var base = pts[s.p], up = base.y < y0 ? -1 : 1, prev = s.p;
    var j = seen[s.p] === undefined ? 0 : seen[s.p] + 1; seen[s.p] = j;
    var off = cnt[s.p] > 1 ? (j === 0 ? -0.4 : 0.4) * dx : 0;   /* deux substituants sur le même carbone : côte à côte, pas superposés */
    for (var k = 0; k < s.len; k++){
      var np = {x: base.x + off + (k % 2 ? dx * 0.45 : 0), y: base.y + up * dy * 0.9 * (k + 1), main: false, nb: [prev]};
      pts.push(np); pts[prev].nb.push(pts.length - 1); prev = pts.length - 1;
    }
  });
  return pts;
};
C5.ALK_DRAW = function(c, S, m, o){
  o = o || {}; var pal = S.draw.palette, W = c.W, ctx = c.ctx, dx = Math.min(46, (W - 70) / Math.max(1, m.L - 1)), dy = 36, x0 = (W - dx * (m.L - 1)) / 2, y0 = o.y0 || c.H / 2;
  var pts = C5.ALK_POINTS(m, x0, y0, dx, dy), i;
  /* chaîne principale : bande colorée sous le dessin */
  if (o.chain){
    ctx.save(); ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.strokeStyle = "rgba(192,50,29,.16)"; ctx.lineWidth = 26; ctx.beginPath();
    for (i = 0; i < m.L; i++) i ? ctx.lineTo(pts[i].x, pts[i].y) : ctx.moveTo(pts[i].x, pts[i].y); ctx.stroke(); ctx.restore();
  }
  if (o.H){
    pts.forEach(function(p){
      var hn = 4 - p.nb.length; if (hn <= 0) return; var sx = 0, sy = 0;
      p.nb.forEach(function(b){ var q = pts[b], ux = q.x - p.x, uy = q.y - p.y, l = Math.hypot(ux, uy) || 1; sx += ux / l; sy += uy / l; });
      var base = (sx || sy) ? Math.atan2(-sy, -sx) : -Math.PI / 2;
      for (var j = 0; j < hn; j++){ var a = base + (hn === 1 ? 0 : (j - (hn - 1) / 2) * 0.95), hx = p.x + Math.cos(a) * dx * 0.5, hy = p.y + Math.sin(a) * dx * 0.5; S.draw.line(c, p.x, p.y, hx, hy, "#9aa6b6", 2); C5.atom(c, hx, hy, 5.5, C5.CPK.H, ""); }
    });
  }
  pts.forEach(function(p, a){ p.nb.forEach(function(b){ if (b > a){ var q = pts[b], hl = o.chain && p.main && q.main; S.draw.line(c, p.x, p.y, q.x, q.y, hl ? pal.red : "#2c3a4e", hl ? 5 : 3.2); } }); });
  pts.forEach(function(p, a){
    var h = 4 - p.nb.length, lab = h === 0 ? "C" : h === 1 ? "CH" : "CH" + C5.sub(h);
    if (h > 3) lab = "CH₄";
    var hl = o.chain && p.main;
    if (o.H) C5.atom(c, p.x, p.y, 10, C5.CPK.C, "C", "#ffffff");
    else { ctx.save(); S.draw.rrect(c, p.x - 16, p.y - 10, 32, 20, 7); ctx.fillStyle = hl ? "#fde2df" : "#ffffff"; ctx.fill(); ctx.strokeStyle = hl ? pal.red : "#9aa6b6"; ctx.lineWidth = 1.4; ctx.stroke(); ctx.restore(); S.draw.text(c, lab, p.x, p.y, {size: 12.5, color: hl ? pal.red : pal.ink}); }
    if (o.num && p.main){ var n = o.rev ? m.L - p.idx : p.idx + 1, by = p.y < y0 ? 26 : -26; ctx.beginPath(); ctx.arc(p.x, p.y + by, 10, 0, 6.3); ctx.fillStyle = pal.acc; ctx.fill(); S.draw.text(c, String(n), p.x, p.y + by, {size: 12, color: "#ffffff"}); }
    if (o.chain && !p.main && p.nb.length && pts[p.nb[0]].main){
      var two = pts.some(function(q, qi){ return !q.main && q.nb[0] === a; });
      S.draw.label(c, two ? "éthyl" : "méthyl", p.x + (two ? 30 : 30), p.y, {color: pal.amber, size: 11.5, align: "left"});
    }
  });
  return pts;
};

/* <v8 c5-c10-constructeur> */
(function(){
var D = SFA.LX8;
/* alcanes en 3D : chaque carbone est au centre d'un tétraèdre (109,5°), groupes décalés ; C–C 1,54 Å, C–H 1,09 Å ; dessin en boules et bâtons sur le canevas 2D */
C5.ALK3 = C5.ALK3 || (function(){
  var A = {}, S6 = Math.sqrt(2 / 3), S3 = Math.sqrt(1 / 3), T4 = [[S6, S3, 0], [-S6, S3, 0], [0, -S3, S6], [0, -S3, -S6]], CC = 1.54, CH = 1.09, D = SFA.LX8;
  A.RC = 0.4; A.RH = 0.27;
  function add(a, b, k){ return [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k]; } function dist(a, b){ return Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]); }
  /* m = {L : carbones de la ligne droite, subs : [{p, len}]} ; ch = choix des sites des ramifications */
  function pose(m, ch){ var C = [{q:[0, 0, 0], s:-1, u:[], par:-1}], i, h = 0;
    function lie(par, j){ var P = C[par]; P.u.push(j); C.push({q:add(P.q, T4[j], P.s * CC), s:-P.s, u:[j], par:par}); return C.length - 1; }
    for (i = 1; i < m.L; i++) lie(i - 1, C[i - 1].s > 0 ? 0 : 1);
    m.subs.forEach(function(z){ var w = lie(z.p, ch[h++]); if (z.len > 1) lie(w, ch[h++]); });
    return C; }
  function atomes(C){ var P = [], e = [], own = [], b = []; C.forEach(function(c, i){ P.push(c.q.slice()); e.push("C"); own.push(i); if (c.par >= 0) b.push([c.par, i]); }); C.forEach(function(c, i){ var L = [0, 1, 2, 3].filter(function(j){ return c.u.indexOf(j) < 0; }); if (!i) L.reverse(); L.sort(function(x, y){ return (x < 2 ? 1 : 0) - (y < 2 ? 1 : 0); }); L.forEach(function(j){ P.push(add(c.q, T4[j], c.s * CH)); e.push("H"); own.push(i); b.push([i, P.length - 1]); }); }); return {P:P, e:e, own:own, b:b}; }
  function sep(M){ var n = M.e.length, N = M.e.map(function(){ return []; }), S = []; M.b.forEach(function(z){ N[z[0]].push(z[1]); N[z[1]].push(z[0]); }); for (var i = 0; i < n; i++) for (var j = i + 1; j < n; j++){ if (N[i].indexOf(j) >= 0 || N[i].some(function(x){ return N[x].indexOf(j) >= 0; })) continue; var hh = (M.e[i] === "H") + (M.e[j] === "H"); S.push([i, j, hh === 2 ? 2.15 : hh ? 2.55 : 2.95]); } return S; }
  function gene(M, S){ return S.reduce(function(a, z){ return a + Math.pow(Math.max(0, z[2] - dist(M.P[z[0]], M.P[z[1]])), 2); }, 0); }
  /* le meilleur choix de sites, puis un léger écartement si deux groupes se touchent encore (longueurs et angles gardés) */
  A.mol = function(m){ var F = []; m.subs.forEach(function(z, i){ var c = m.subs.filter(function(y, j){ return j < i && y.p === z.p; }).length; F.push(c ? [3] : m.subs.filter(function(y){ return y.p === z.p; }).length > 1 ? [2] : [2, 3]); if (z.len > 1) F.push([0, 1, 3, 2]); });
    var L = [[]]; F.forEach(function(f){ var R = []; L.forEach(function(l){ f.forEach(function(x){ R.push(l.concat([x])); }); }); L = R; });
    var best = null; L.forEach(function(ch){ if (m.subs.some(function(z, i){ var k = 0, y; for (y = 0; y < i; y++) k += m.subs[y].len; return z.len > 1 && ch[k] === ch[k + 1]; })) return; var M = atomes(pose(m, ch)), S = sep(M), g = gene(M, S); if (!best || g < best.g - 1e-6) best = {g:g, M:M, S:S}; });
    var M = best.M; if (best.g > 0.01) ecarte(M, best.S); var x = [1e9, -1e9, 1e9, -1e9, 1e9, -1e9]; M.P.forEach(function(p){ for (var a = 0; a < 3; a++){ x[2 * a] = Math.min(x[2 * a], p[a]); x[2 * a + 1] = Math.max(x[2 * a + 1], p[a]); } }); M.P = M.P.map(function(p){ return [p[0] - (x[0] + x[1]) / 2, p[1] - (x[2] + x[3]) / 2, p[2] - (x[4] + x[5]) / 2]; }); M.nC = M.e.filter(function(e){ return e === "C"; }).length; return M; };
  function ecarte(M, S){ var K = [], N = M.e.map(function(){ return []; }), P = M.P; M.b.forEach(function(z){ N[z[0]].push(z[1]); N[z[1]].push(z[0]); K.push([z[0], z[1], dist(P[z[0]], P[z[1]])]); }); N.forEach(function(q){ for (var i = 0; i < q.length; i++) for (var j = i + 1; j < q.length; j++) K.push([q[i], q[j], dist(P[q[i]], P[q[j]])]); });
    function tire(z, k, mn){ var a = P[z[0]], b = P[z[1]], d = dist(a, b) || 1e-6; if (mn && d >= z[2]) return; var f = (z[2] - d) / d * k / 2; for (var i = 0; i < 3; i++){ var v = (b[i] - a[i]) * f; a[i] -= v; b[i] += v; } }
    P.forEach(function(p, i){ p[2] += 0.03 * Math.sin(i * 2.7); }); for (var t = 0; t < 400; t++){ if (t < 330) S.forEach(function(z){ tire(z, 0.12, 1); }); K.forEach(function(z){ tire(z, 1); }); } }
  A.CC = CC; A.CH = CH; A.dist = dist;
  function rot(p, a, b){ var x = p[0] * Math.cos(a) + p[2] * Math.sin(a), z = -p[0] * Math.sin(a) + p[2] * Math.cos(a), y = p[1]; return [x, y * Math.cos(b) - z * Math.sin(b), y * Math.sin(b) + z * Math.cos(b)]; }
  A.rot = rot; A.pr = function(V, p){ var r = rot(p, V.a, V.b), s = 1 / (1 - r[2] * 0.024); return {x:V.cx + r[0] * V.sc * s, y:V.cy - r[1] * V.sc * s, z:r[2], s:s}; };
  function mixc(h, g, u){ var n = function(c){ var m = /^rgba?\((\d+)[ ,]+(\d+)[ ,]+(\d+)/.exec(c); if (m) return [+m[1], +m[2], +m[3]]; var v = parseInt(c.slice(1), 16); return [v >> 16, v >> 8 & 255, v & 255]; }, a = n(h), b = n(g); return "rgb(" + a.map(function(v, i){ return Math.round(v + (b[i] - v) * u); }).join(",") + ")"; }
  A.ball = function(ctx, x, y, r, col){ if (r < 0.4) return; ctx.fillStyle = D.rad(ctx, x - r * 0.35, y - r * 0.4, r * 0.05, r * 1.08, [[0, D.shade(col, 0.66)], [0.42, col], [1, D.shade(col, -0.42)]]); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "rgba(19,35,58,.3)"; ctx.lineWidth = 0.8; ctx.stroke(); };
  function stick(ctx, x0, y0, x1, y1, w, col){ var dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy); if (L < 0.5) return; var nx = -dy / L * w / 2, ny = dx / L * w / 2, k = nx + ny < 0 ? 1 : -1, g = ctx.createLinearGradient(x0 + nx * k, y0 + ny * k, x0 - nx * k, y0 - ny * k); g.addColorStop(0, D.shade(col, -0.12)); g.addColorStop(0.3, D.shade(col, 0.5)); g.addColorStop(0.65, col); g.addColorStop(1, D.shade(col, -0.45)); ctx.strokeStyle = g; ctx.lineWidth = w; ctx.lineCap = "butt"; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); }
  /* étendue à l'écran, en Å : pour que la molécule tienne dans la carte sous tous les angles */
  A.taille = function(P, V, r){ var x = 0, y = 0; P.forEach(function(p){ var q = rot(p, V.a, V.b), s = 1 / (1 - q[2] * 0.024); x = Math.max(x, Math.abs(q[0]) * s + r); y = Math.max(y, Math.abs(q[1]) * s + r); }); return [x, y]; };
  /* M = {P, e, b} ; o = {al:[…], bal:[…] (opacité des liaisons), col:{i:couleur}, bc:{"i,j":couleur}, lab:{i:texte}, bg} ; renvoie les atomes projetés */
  A.draw = function(ctx, V, M, o){ o = o || {}; var dk = D.dk(ctx), bg = dk ? "#16243a" : "#ffffff", L = [], g0 = ctx.globalAlpha, Q = M.P.map(function(p, i){ var q = A.pr(V, p); q.r = (M.e[i] === "C" ? A.RC : A.RH) * V.sc * q.s; q.al = o.al ? o.al[i] : 1; q.i = i; return q; }), z = Q.map(function(q){ return q.z; }), z1 = Math.max.apply(null, z), zr = Math.max(3.2, z1 - Math.min.apply(null, z));
    function fog(v){ return 0.34 * D.clamp((z1 - v) / zr, 0, 1); }
    M.b.forEach(function(b, h){ var a = (o.bal ? o.bal[h] : 1) * Math.min(Q[b[0]].al, Q[b[1]].al), p = M.P[b[0]], q = M.P[b[1]], l = dist(p, q); if (a < 0.03 || l < 0.3) return; var u = add([0, 0, 0], [q[0] - p[0], q[1] - p[1], q[2] - p[2]], 1 / l), s = A.pr(V, add(p, u, 0.3)), e = A.pr(V, add(q, u, -0.2)), c = o.bc && (o.bc[b[0] + "," + b[1]] || o.bc[b[1] + "," + b[0]]);
      L.push([(s.z + e.z) / 2 - 0.02, function(){ ctx.globalAlpha = g0 * a; stick(ctx, s.x, s.y, e.x, e.y, V.sc * (c ? 0.24 : 0.17) * (s.s + e.s) / 2, mixc(c || (dk ? "#9aa7bb" : "#98a3b2"), bg, fog((s.z + e.z) / 2))); }]); });
    Q.forEach(function(q, i){ if (q.al < 0.03) return; var c = o.col && o.col[i] || (M.e[i] === "C" ? (dk ? "#8794a9" : "#55617a") : "#eef1f5"); L.push([q.z, function(){ ctx.globalAlpha = g0 * q.al; A.ball(ctx, q.x, q.y, q.r, mixc(c, bg, fog(q.z))); if (o.lab && o.lab[i]) D.T(ctx, o.lab[i], q.x, q.y + 0.5, {s:Math.min(19, q.r * 1.2), w:800, c:"#ffffff"}); }]); });
    L.sort(function(a, b){ return a[0] - b[0]; }); D.raw(ctx, function(){ L.forEach(function(q){ q[1](); }); ctx.globalAlpha = g0; }); return Q; };
  A.ombre = function(ctx, x, y, w){ D.raw(ctx, function(){ ctx.save(); ctx.translate(x, y); ctx.scale(1, 0.12); ctx.fillStyle = D.rad(ctx, 0, 0, 0, w, [[0, D.dk(ctx) ? "rgba(0,0,0,.34)" : "rgba(19,35,58,.16)"], [1, "rgba(19,35,58,0)"]]); ctx.beginPath(); ctx.arc(0, 0, w, 0, 6.2832); ctx.fill(); ctx.restore(); }); };
  return A; })();
/* refonte vague 8 (31/12/2026) : la molécule d'alcane en 3D s'allonge carbone par carbone ; le graphe T d'ébullition se trace en même temps, une ampoule à 20 °C montre gaz ou liquide */
var A3 = C5.ALK3, NISO = [0, 1, 1, 1, 2, 3, 5, 9, 18, 35, 75];
var ISO = {
  4:[{L:4, subs:[], bp:-1}, {L:3, subs:[{p:1, len:1}], bp:-12, f:"CH_{3}–CH(CH_{3})–CH_{3}"}],
  5:[{L:5, subs:[], bp:36}, {L:4, subs:[{p:1, len:1}], bp:28, f:"CH_{3}–CH(CH_{3})–CH_{2}–CH_{3}"}, {L:3, subs:[{p:1, len:1}, {p:1, len:1}], bp:10, f:"C(CH_{3})_{4}"}],
  6:[{L:6, subs:[], bp:69}, {L:5, subs:[{p:1, len:1}], bp:60, f:"CH_{3}–CH(CH_{3})–CH_{2}–CH_{2}–CH_{3}"}, {L:5, subs:[{p:2, len:1}], bp:63, f:"CH_{3}–CH_{2}–CH(CH_{3})–CH_{2}–CH_{3}"}, {L:4, subs:[{p:1, len:1}, {p:1, len:1}], bp:50, f:"CH_{3}–C(CH_{3})_{2}–CH_{2}–CH_{3}"}, {L:4, subs:[{p:1, len:1}, {p:2, len:1}], bp:58, f:"CH_{3}–CH(CH_{3})–CH(CH_{3})–CH_{3}"}]
};
var MEM = {}, OR = "#e08a1e";
function fb(n, u){ var s = function(v){ return v === 1 ? "" : u ? C5.sub(v) : "_{" + v + "}"; }; return "C" + s(n) + "H" + s(2 * n + 2); }
/* molécule n, isomère i : atomes nommés (C0…, a0, b0 : les 2 H de chaque carbone, hs et he : les H des deux bouts) pour suivre chacun d'une molécule à l'autre */
function mol(n, i){ var k = n + "." + i; if (MEM[k]) return MEM[k]; var d = ISO[n] ? ISO[n][i] : {L:n, subs:[], bp:C5.BP[n]}, M = A3.mol(d), id = [], own = {}, reste = [], j;
  function a(c, x){ (own[c] = own[c] || []).push(x); } for (j = 0; j < n; j++){ id.push("C" + j); a(j, "a" + j); a(j, "b" + j); } a(n - 1, "he"); a(0, "hs");
  var sans = []; M.own.forEach(function(c, x){ if (x < M.nC) return; var L = own[c]; if (L.length) id[x] = L.shift(); else sans.push(x); }); for (j in own) reste = reste.concat(own[j]); sans.forEach(function(x){ id[x] = reste.shift(); });
  var nom = C5.ALK_NAME(d), f = d.f || (n === 1 ? "CH_{4}" : n === 2 ? "CH_{3}–CH_{3}" : n < 6 ? "CH_{3}–" + new Array(n - 1).join("CH_{2}–") + "CH_{3}" : "CH_{3}–(CH_{2})_{" + (n - 2) + "}–CH_{3}"), ix = {}; id.forEach(function(q, x){ ix[q] = x; });
  return (MEM[k] = {k:k, n:n, i:i, bp:d.bp, nom:nom, Nom:nom.charAt(0).toUpperCase() + nom.slice(1), f:f, lin:!d.subs.length, M:M, id:id, ix:ix}); }
/* passage d'une molécule à l'autre : les atomes communs glissent, les nouveaux arrivent par la droite */
function entre(A, B, u){ if (!A || u >= 1) return {P:B.M.P, e:B.M.e, b:B.M.b, id:B.id}; var e = D.ease(u), R = {P:[], e:[], b:[], id:[], al:[], bal:[]}, no = {}, vu = {};
  function lg(m){ return m.M.b.map(function(z){ return [m.id[z[0]], m.id[z[1]]]; }); } function at(q){ if (no[q] != null) return; no[q] = R.P.length; var a = A.ix[q], b = B.ix[q], pa = a != null ? A.M.P[a] : null, pb = b != null ? B.M.P[b] : null, al = 1;
    if (!pa){ pa = [pb[0] + 3.4, pb[1] + 0.9, pb[2]]; al = D.clamp(u * 3, 0, 1); } if (!pb){ pb = [pa[0] + 3.4, pa[1] - 0.9, pa[2]]; al = D.clamp(1 - u * 1.8, 0, 1); }
    R.P.push([0, 1, 2].map(function(k){ return pa[k] + (pb[k] - pa[k]) * e; })); R.e.push(q.charAt(0) === "C" ? "C" : "H"); R.id.push(q); R.al.push(al); }
  B.id.forEach(at); A.id.forEach(at); var LA = lg(A), LB = lg(B), cl = function(z){ return z.slice().sort().join(); }, SA = {}, SB = {}; LA.forEach(function(z){ SA[cl(z)] = 1; }); LB.forEach(function(z){ SB[cl(z)] = 1; });
  LB.forEach(function(z){ R.b.push([no[z[0]], no[z[1]]]); R.bal.push(SA[cl(z)] || !A.ix.hasOwnProperty(z[0]) && !A.ix.hasOwnProperty(z[1]) || !A.ix.hasOwnProperty(z[1]) && z[1].charAt(0) !== "C" ? 1 : D.clamp((u - 0.55) / 0.35, 0, 1)); });
  LA.forEach(function(z){ if (SB[cl(z)]) return; R.b.push([no[z[0]], no[z[1]]]); R.bal.push(!B.ix.hasOwnProperty(z[1]) && z[1].charAt(0) !== "C" ? 1 : D.clamp(1 - u / 0.3, 0, 1)); }); return R; }
SFA.sim({
  id: "c5-c10-constructeur", ch: "c10", tag: "Classique",
  titre: "Constructeur d'alcanes : de CH₄ à C₁₀H₂₂",
  resume: "Une molécule en 3D qui s'allonge carbone par carbone : 2 H par carbone et 2 aux bouts, donc CₙH₂ₙ₊₂. Et plus elle est longue, plus elle bout haut.",
  but: "Ajoute ou retire un groupe CH₂ avec les boutons « + CH₂ » et « − CH₂ » de l'image (ou le curseur), et fais glisser la molécule pour la tourner. Clique une colonne du graphe pour comparer les températures d'ébullition. Pour 4, 5 et 6 carbones, passe d'un isomère à l'autre.",
  aRetenir: "Les alcanes ont pour formule brute CₙH₂ₙ₊₂ et ne comportent que des liaisons simples C–C et C–H. Chaque carbone a 4 liaisons, dirigées vers les sommets d'un tétraèdre. À 20 °C et à la pression atmosphérique : gaz du méthane au butane, liquides du pentane au décane pour les chaînes linéaires. Plus la chaîne est longue, plus la température d'ébullition est élevée. Les isomères de chaîne ont la même formule brute mais des enchaînements différents.",
  piege: "Deux molécules de même formule brute ne sont pas forcément la même molécule : le butane et le 2-méthylpropane sont tous deux C₄H₁₀. Plus une molécule est ramifiée (compacte), plus sa température d'ébullition est basse à même formule brute : le 2,2-diméthylpropane C₅H₁₂ bout à 10 °C, il est déjà gazeux à 20 °C.",
  build: function(k, S){
    var VH = 600, c = k.canvas(VH, {studio: true}), V = D.view(c, VH), tick = D.clock(), G = {}, TF = 28;
    var K = [[0, 1, 0], [3, 2, 0], [4.9, 3, 0], [6.7, 4, 0], [13.6, 5, 0], [16, 6, 0], [16.7, 7, 0], [17.4, 8, 0], [18.1, 9, 0], [18.8, 10, 0], [21.2, 4, 0], [23, 4, 1]];
    var st = {n:1, i:0, A:null, B:mol(1, 0), u:1, T:0, a:0.3, b:0.3, libre:0, drag:null, vu:{}};
    var sl = k.slider("Nombre d'atomes de carbone n", 1, 10, 1, 4, "", function(v){ stop(); va(v, 0); });
    var bI = k.button("Isomère suivant", function(){ stop(); suiv(); }, true), demo = D.demo(k, start);
    var ro = k.readouts(["Formule brute", "Masse molaire", "T d'ébullition", "État à 20 °C", "Isomères de chaîne"]), nt = D.note(k);
    function stop(){ demo.stop(); }
    function start(){ st.libre = 0; st.vu = {}; drive(0); }
    function va(n, i){ if (st.B.n === n && st.B.i === i) return; st.A = st.B; st.B = mol(n, i); st.u = 0; st.n = n; st.i = i; if (sl.value !== n) sl.set(n); }
    function suiv(){ var L = ISO[st.n]; if (L) va(st.n, (st.i + 1) % L.length); }
    function drive(t){ var j = 0, h; while (j < K.length - 1 && t >= K[j + 1][0]) j++; st.A = j ? mol(K[j - 1][1], K[j - 1][2]) : null; st.B = mol(K[j][1], K[j][2]); st.n = K[j][1]; st.i = K[j][2]; st.u = j ? D.clamp((t - K[j][0]) / (j > 4 && j < 10 ? 0.55 : 0.95), 0, 1) : 1; st.vu = {}; for (h = 0; h <= j; h++) st.vu[K[h][1]] = 1; if (sl.value !== st.n) sl.set(st.n);
      st.a = 0.5 * Math.sin(0.75 * t + 0.5); st.b = 0.3 + 0.1 * Math.sin(0.5 * t); }
    function titre(t){ return D.titre(t, [[0, "Un C de plus : combien de H ?", ["méthane : 1 carbone, 4 liaisons", "le méthane : 1 C, 4 liaisons"]],
      [1.5, [["Méthane : CH_{4}", D.BLUE]], ["le carbone fait 4 liaisons : il porte 4 H", "1 C, 4 liaisons : 4 H"]],
      [3.2, [["Éthane : C_{2}H_{6}", D.BLUE]], ["+ 1 C et + 2 H : un groupe CH_{2} s'insère", "+ 1 C et + 2 H"]],
      [5.1, [["Propane : C_{3}H_{8}", D.BLUE]], ["encore + 1 C et + 2 H"]],
      [6.9, [["Butane : C_{4}H_{10}", D.BLUE]], ["encore + 1 C et + 2 H"]],
      [8.7, [["n carbones : 2n + 2 H", D.BLUE]], ["2 H par carbone, + 1 H à chaque bout : 2 × 4 + 2 = 10", "2 par carbone + 2 aux bouts : 2 × 4 + 2 = 10"]],
      [11.6, [["Butane : bout à −1 °C", D.OTX]], ["à 20 °C, c'est donc un gaz"]],
      [13.8, [["Pentane : bout à 36 °C", D.BLUE]], ["à 20 °C, c'est donc un liquide"]],
      [16, "Et si la chaîne s'allonge encore ?", ["hexane, heptane, octane, nonane…"]],
      [19, [["Décane : bout à 174 °C", D.BLUE]], ["chaîne plus longue : les molécules s'attirent davantage", "chaîne plus longue, T d'ébullition plus haute"]],
      [21.2, "C_{4}H_{10} : une seule molécule ?", ["4 C et 10 H, mais on peut les relier autrement", "on peut relier les 4 C autrement"]],
      [23.4, [["2-méthylpropane : C_{4}H_{10} aussi", D.OTX]], ["même formule brute, autre enchaînement : un isomère", "même formule, autre enchaînement"]],
      [25.6, [["Ramifié : bout à −12 °C", D.OTX]], ["le butane, lui, bout à −1 °C : chaîne moins compacte", "le butane, lui, bout à −1 °C"]]]); }
    /* ---- gestes : boutons de l'image, colonnes du graphe, rotation ---- */
    function zone(p){ var z = null; ["moins", "plus", "iso"].forEach(function(q){ if (G[q] && D.inBox(G[q], p, 5)) z = q; }); if (z) return z; if (G.ax && p.x > G.ax.L - 8 && p.x < G.ax.R + 8 && p.y > G.ax.T - 6 && p.y < G.ax.B + 20) return "col"; return p.y > 90 && p.y < G.y1 ? "mol" : null; }
    c.pointer(function(type, q){ var p = V.pt(q), z; if (type === "move"){ z = zone(p); c.cv.style.cursor = z === "mol" ? "grab" : z ? "pointer" : "default"; return; }
      if (type === "down"){ z = zone(p); if (!z) return; stop(); if (z === "plus") va(Math.min(10, st.n + 1), 0); else if (z === "moins") va(Math.max(1, st.n - 1), 0); else if (z === "iso") suiv(); else if (z === "col") va(D.clamp(Math.round(G.ax.ix(p.x)), 1, 10), 0); else { st.drag = p; c.cv.style.cursor = "grabbing"; } }
      else if (type === "drag" && st.drag){ st.libre = 1; st.a += (p.x - st.drag.x) * 0.011; st.b = D.clamp(st.b + (p.y - st.drag.y) * 0.011, -1.5, 1.5); st.drag = p; } else if (type === "up") st.drag = null; k.redraw(); });
    function pill(ctx, t, x, y, a, on, col){ var w = D.tagW(ctx, t, 15); ctx.save(); if (!on) ctx.globalAlpha *= 0.35; D.tag(ctx, t, x, y, {s:15, a:a, c:col}); ctx.restore(); var x0 = a === "left" ? x : a === "right" ? x - w : x - w / 2; return [x0, y - 12, x0 + w, y + 12]; }
    /* échelle : la molécule tient dans la carte ; elle ne change pas quand la vue oscille */
    function ech(m, W, h){ var rx = 0, P = m.M.P; P.forEach(function(p){ rx = Math.max(rx, Math.hypot(p[0], p[2]) + 0.3); }); var y = A3.taille(P, {a:0, b:0.35}, 0.3)[1], z = A3.taille(P, {a:st.a, b:st.b}, 0.3); return Math.min(62, (W - 62) / 2 / rx, h / 2 / Math.max(y, z[1])); }
    function ampoule(ctx, x, y, w, h, gaz, T){ var dk = D.dk(ctx), r = w / 2, i; D.raw(ctx, function(){ ctx.save(); D.rr(ctx, x - r, y, w, h, r * 0.92); ctx.fillStyle = D.lin(ctx, x - r, 0, x + r, 0, dk ? [[0, "#24385a"], [0.5, "#1b2b45"], [1, "#24385a"]] : [[0, "#dfe9f4"], [0.35, "#f8fbfe"], [1, "#d9e5f1"]]); ctx.fill(); ctx.clip();
        if (!gaz){ var yl = y + h * 0.46; ctx.beginPath(); ctx.moveTo(x - r, yl + Math.sin(T * 1.7) * 1.3); ctx.quadraticCurveTo(x, yl + 3 - Math.sin(T * 1.7) * 1.3, x + r, yl - Math.sin(T * 1.7) * 1.3); ctx.lineTo(x + r, y + h); ctx.lineTo(x - r, y + h); ctx.closePath(); ctx.fillStyle = D.lin(ctx, 0, yl, 0, y + h, dk ? [[0, "#3f7fc4"], [1, "#275a94"]] : [[0, "#8fbdec"], [1, "#5b95d3"]]); ctx.fill(); }
        else for (i = 0; i < 16; i++){ var fx = Math.abs((T * (0.11 + 0.02 * (i % 5)) + i * 0.377) % 2 - 1), fy = Math.abs((T * (0.09 + 0.017 * (i % 7)) + i * 0.613) % 2 - 1); D.disc(ctx, x - r + 7 + fx * (w - 14), y + 8 + fy * (h - 16), 3, dk ? "#ffb765" : OR); } ctx.restore();
        D.rr(ctx, x - r, y, w, h, r * 0.92); ctx.strokeStyle = dk ? "#7f97bd" : "#8aa0ba"; ctx.lineWidth = 2; ctx.stroke(); ctx.strokeStyle = dk ? "rgba(255,255,255,.28)" : "rgba(255,255,255,.9)"; ctx.lineWidth = 3; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x - r + 8, y + r * 0.9); ctx.lineTo(x - r + 8, y + h * 0.4); ctx.stroke(); }); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, m = st.B, n = m.n, gaz = m.bp <= 20, y0 = 90, y1 = 372, dk = D.dk(ctx), et = ["gaz", "liquide"][gaz ? 0 : 1], bp = D.fx(m.bp, 0) + " °C", i; G.y1 = y1;
      if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2], null, 1); }
      else D.head(ctx, W, [[m.Nom, gaz ? D.OTX : D.BLUE]], [fb(n) + " · bout à " + bp + " : " + et + " à 20 °C"], null, 1);
      /* ---- la molécule ---- */
      D.card(ctx, 10, y0, W - 20, y1 - y0); var h3 = y1 - y0 - (mob && ISO[n] ? 108 : 92), e = D.ease(st.u), sc = st.A && st.u < 1 ? D.lerp(ech(st.A, W, h3), ech(m, W, h3), e) : ech(m, W, h3), R = entre(st.A, m, st.u), VV = {a:st.a, b:st.b, sc:sc, cx:W / 2, cy:y0 + 30 + h3 / 2 + 8}, col = {}, bouts = m.lin && (!on || t > 8.7), par2 = on && t > 8.7 && t < 11.6;
      if (bouts) R.id.forEach(function(q, x){ if (q === "hs" || q === "he") col[x] = OR; else if (par2 && q.charAt(0) !== "C") col[x] = "#8db9ea"; });
      ctx.save(); ctx.beginPath(); ctx.rect(11, y0 + 1, W - 22, y1 - y0 - 2); ctx.clip(); A3.ombre(ctx, W / 2, y1 - 50, Math.min(W * 0.42, sc * (n * 0.65 + 1.4))); A3.draw(ctx, VV, R, {al:R.al, bal:R.bal, col:col}); ctx.restore();
      D.T(ctx, m.f, 24, y0 + 20, {s:mob ? 14.5 : 16, w:800, a:"left"});
      var nI = ISO[n] ? ISO[n].length : 0; G.iso = nI && !(on && t < 21) ? pill(ctx, "isomère " + (m.i + 1) + "/" + nI + " ▸", mob ? W / 2 : W - 22, mob ? y1 - 47 : y0 + 21, mob ? "center" : "right", 1, D.VI) : null;
      G.moins = pill(ctx, "− CH_{2}", 22, y1 - 21, "left", n > 1, D.INK); G.plus = pill(ctx, "+ CH_{2}", W - 22, y1 - 21, "right", n < 10, D.BLUE); if (!on && n < 10 && !st.libre && st.T % 6 < 3) D.appel(ctx, (G.plus[0] + G.plus[2]) / 2, y1 - 21, 24, D.BLUE, st.T);
      if (!on || t > 8.7) D.seg(ctx, [["2 × " + n + " ", par2 ? D.BLUE : D.INK], ["+ 2", bouts ? D.OTX : D.INK], [" = " + (2 * n + 2) + " H", D.INK]], W / 2, y1 - 21, mob ? 15 : 17, "center"); else D.T(ctx, n + " C et " + (2 * n + 2) + " H", W / 2, y1 - 21, {s:mob ? 15 : 17, w:800});
      /* ---- ampoule à 20 °C ---- */
      var y2 = y1 + 8, y3 = VH - 10, xa = mob ? 50 : 68, wa = mob ? 46 : 58; D.card(ctx, 10, y2, W - 20, y3 - y2); D.T(ctx, "à 20 °C", xa, y2 + 18, {s:13.5, w:800}); ampoule(ctx, xa, y2 + 34, wa, 122, gaz, st.T); D.T(ctx, et, xa, y2 + 175, {s:15.5, w:800, c:gaz ? D.OTX : D.BLUE});
      /* ---- graphe : T d'ébullition selon n ---- */
      var L = mob ? 126 : 172, tk = []; for (i = 1; i <= 10; i++) tk.push([i, String(i)]); D.T(ctx, "T d'ébullition (°C)", L - 34, y2 + 18, {s:13.5, w:800, a:"left"}); D.T(ctx, mob ? "selon n" : "n : nombre de carbones", W - 24, y2 + 18, {s:13.5, w:700, c:D.MUT, a:"right"});
      var ax = G.ax = D.plot(ctx, {L:L, R:W - 28, T:y2 + 36, B:y3 - 26, x0:0.4, x1:10.5, y0:-185, y1:200, xt:tk, yt:[[-100, "−100"], [0, "0"], [100, "100"], [200, "200"]]}), y20 = ax.Y(20);
      D.raw(ctx, function(){ ctx.fillStyle = dk ? "rgba(224,138,30,.10)" : "rgba(224,138,30,.09)"; ctx.fillRect(ax.L, y20, ax.R - ax.L, ax.B - y20); ctx.fillStyle = dk ? "rgba(90,150,230,.10)" : "rgba(26,95,168,.07)"; ctx.fillRect(ax.L, ax.T, ax.R - ax.L, y20 - ax.T); });
      D.line(ctx, [[ax.L, y20], [ax.R, y20]], D.GREEN, 1.8, [6, 4]); D.T(ctx, "20 °C", ax.R - 3, y20 + 11, {s:13, w:800, c:D.GREEN, a:"right"}); D.T(ctx, "liquide", ax.L + 8, ax.T + 10, {s:13, w:800, c:D.BLUE, a:"left"}); D.T(ctx, "gaz", ax.R - 6, ax.B - 12, {s:13, w:800, c:D.OTX, a:"right"});
      function vis(q){ return !on || st.vu[q]; } var P = []; for (i = 1; i <= 10; i++) if (vis(i)) P.push([ax.X(i), ax.Y(C5.BP[i])]); if (P.length > 1) D.line(ctx, P, D.rgba("#5f6b7a", 0.5), 1.6);
      for (i = 1; i <= 10; i++) if (vis(i) && !(i === n && m.lin)) D.disc(ctx, ax.X(i), ax.Y(C5.BP[i]), i === n ? 3.6 : 4.4, C5.BP[i] <= 20 ? OR : D.BLUE);
      if (nI && (!on || t > 23)) ISO[n].forEach(function(z, h){ if (h && h !== m.i) D.disc(ctx, ax.X(n), ax.Y(z.bp), 2.8, D.VI); });
      var px = ax.X(n), py = ax.Y(m.bp), cp = gaz ? D.OTX : D.BLUE; D.line(ctx, [[px, y20], [px, py]], cp, 2.4); D.dot(ctx, px, py, m.lin ? cp : D.VI, 6.5); if (n < 5 || gaz) D.T(ctx, bp, px + 12, py + (n === 1 ? -3 : 11), {s:15, w:800, c:cp, a:"left", halo:true}); else D.T(ctx, bp, px - 11, py - (n > 7 ? 5 : 10), {s:15, w:800, c:cp, a:"right", halo:true});
      V.end();
      var q0 = on && t < 1.5; bI.disabled = !nI; bI.style.opacity = nI ? "" : ".45"; ro.set(0, q0 ? "?" : fb(n, 1)); ro.set(1, q0 ? "?" : (14 * n + 2) + " g/mol"); ro.set(2, bp); ro.set(3, et); ro.set(4, on && t < 23.4 ? "?" : String(NISO[n]));
      if (on) nt("Modèle en boules et bâtons : carbone en gris, hydrogène en blanc. Un carbone fait toujours 4 liaisons, un hydrogène une seule. La température d'ébullition est donnée à la pression atmosphérique.");
      else if (!m.lin) nt("<b>" + m.Nom + "</b>, isomère " + (m.i + 1) + " sur " + nI + " de " + fb(n, 1) + " : " + bp + ", contre " + D.fx(C5.BP[n], 0) + " °C pour la chaîne linéaire (" + C5.CHAIN[n] + "). Molécule plus compacte : moins de contacts avec ses voisines, elles s'attirent moins." + (m.bp <= 20 && C5.BP[n] > 20 ? " Ici, l'état change : gaz à 20 °C, alors que le pentane est liquide." : ""), "ok");
      else nt("<b>" + m.Nom + "</b> : en orange, les 2 H des bouts ; les autres vont par deux, un par côté de la chaîne. M = " + (n > 1 ? n + " × 12" : "12") + " + " + (2 * n + 2) + " × 1 = " + (14 * n + 2) + " g/mol. " + (nI ? "Il existe " + NISO[n] + " isomères de chaîne " + fb(n, 1) + " : passe de l'un à l'autre." : n > 6 ? "Il existe " + NISO[n] + " isomères de chaîne " + fb(n, 1) + " (seule la chaîne linéaire est dessinée)." : "Un seul enchaînement possible jusqu'à 3 carbones."));
    }
    start(); k.draw(render);
    k.loop(function(){ var dt = tick(); st.T += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) { demo.t = 0; start(); } else drive(demo.t); } else { st.u = Math.min(1, st.u + dt / 0.9); if (!st.libre){ st.a += (0.5 * Math.sin(st.T * 0.6) - st.a) * Math.min(1, dt * 2); st.b += (0.32 - st.b) * Math.min(1, dt * 2); } } render(); }).play();
  }
});
})();
/* </v8 c5-c10-constructeur> */

SFA.sim({
  id: "c5-c10-nomenclature", ch: "c10", tag: "Défi",
  titre: "Nommer un alcane en quatre gestes",
  resume: "Chaîne la plus longue, numérotation, substituants : un nom construit pas à pas.",
  but: "Choisis une molécule, avance dans les étapes (chaîne principale, numérotation), inverse le sens si besoin pour obtenir les plus petits numéros, puis choisis le bon nom.",
  aRetenir: "1) Chaîne carbonée la plus longue → nom de base (pentane…). 2) Numérote de l'extrémité qui donne les plus petits numéros aux ramifications (substituants). 3) Nomme les substituants (méthyl, éthyl), avec di-, tri-… s'ils se répètent ; classe-les dans l'ordre alphabétique (éthyl avant méthyl). 4) Écris : numéros-substituants + chaîne.",
  piege: "La chaîne principale n'est pas forcément la chaîne « horizontale » du dessin : il faut compter. On compare les ENSEMBLES de numéros dès le premier numéro (2,4 est plus petit que 3,5). Un même numéro se répète pour chaque substituant : 2,2-diméthyl (pas 2-diméthyl).",
  build: function(k, S){
    var pal = S.draw.palette;
    var MOL = [
      {m: {L: 4, subs: [{p: 1, len: 1}]}, opts: ["2-méthylbutane", "3-méthylbutane", "2-méthylpropane", "2-éthylpropane"]},
      {m: {L: 6, subs: [{p: 2, len: 1}]}, opts: ["3-méthylhexane", "4-méthylhexane", "2-éthylpentane", "3-méthylheptane"]},
      {m: {L: 4, subs: [{p: 1, len: 1}, {p: 1, len: 1}]}, opts: ["2,2-diméthylbutane", "3,3-diméthylbutane", "2-diméthylbutane", "2,2-diméthylpropane"]},
      {m: {L: 5, subs: [{p: 1, len: 1}, {p: 2, len: 1}]}, opts: ["2,3-diméthylpentane", "3,4-diméthylpentane", "2,3-diméthylhexane", "2,3-méthylpentane"]},
      {m: {L: 5, subs: [{p: 1, len: 1}, {p: 1, len: 1}, {p: 3, len: 1}]}, opts: ["2,2,4-triméthylpentane", "2,4,4-triméthylpentane", "2,2,4-diméthylpentane", "2,2,4-triméthylhexane"]},
      {m: {L: 6, subs: [{p: 1, len: 1}, {p: 3, len: 2}]}, opts: ["4-éthyl-2-méthylhexane", "3-éthyl-5-méthylhexane", "2-méthyl-4-éthylhexane", "4-éthyl-2-méthylheptane"]}
    ];
    var c = k.canvas(250);
    var sel = k.select("Molécule", MOL.map(function(x, i){ return [i, "Molécule " + (i + 1) + " (C" + (x.m.L + x.m.subs.reduce(function(a, s){ return a + s.len; }, 0)) + ")"]; }), 0, function(){ rev = false; picked = null; shuffle(); });
    var step = k.seg("Étape", [["0", "Molécule"], ["1", "1 · Chaîne"], ["2", "2 · Numéros"]], "2");
    var rev = false;
    k.button("Inverser le sens de numérotation", function(){ rev = !rev; }, true);
    var ro = k.readouts(["Chaîne principale", "Substituants", "Numéros dans ce sens", "Numéros dans l'autre sens", "Ensemble retenu"]);
    var opts = [], picked = null, ans;
    function shuffle(){ var m = MOL[sel.value], a = m.opts.slice(), i, j, t; for (i = a.length - 1; i > 0; i--){ j = Math.floor(Math.random() * (i + 1)); t = a[i]; a[i] = a[j]; a[j] = t; } opts = a; ans.el.innerHTML = ""; a.forEach(function(o){ var op = document.createElement("option"); op.value = o; op.textContent = o; ans.el.appendChild(op); }); ans.el.insertBefore(Object.assign(document.createElement("option"), {value: "", textContent: "— choisis —"}), ans.el.firstChild); ans.el.value = ""; }
    ans = k.select("Ton nom", [["", "— choisis —"]], "", function(v){ picked = v || null; });
    var nt = k.note("", "");
    shuffle();
    c.pointer(function(type, p){ if (type === "down"){ rev = p.x > c.W / 2; k.redraw(); } });
    k.draw(function(){
      var mo = MOL[sel.value], m = mo.m, name = C5.ALK_NAME(m); c.clear();
      var st = parseInt(step.value, 10);
      C5.ALK_DRAW(c, S, m, {y0: 130, chain: st >= 1, num: st >= 2, rev: rev});
      S.draw.text(c, st >= 2 ? "clique à gauche / à droite : sens de la numérotation" : "avance dans les étapes pour voir la chaîne puis les numéros", c.W / 2, c.H - 12, {size: 12, color: pal.grey});
      var f = m.subs.map(function(s){ return s.p + 1; }).sort(function(a, b){ return a - b; }), r = m.subs.map(function(s){ return m.L - s.p; }).sort(function(a, b){ return a - b; });
      var sNames = m.subs.map(function(s){ return s.len === 1 ? "méthyl" : "éthyl"; });
      var dirNow = rev ? r : f, dirOther = rev ? f : r;
      var better = true; for (var i = 0; i < dirNow.length; i++){ if (dirNow[i] < dirOther[i]){ break; } if (dirNow[i] > dirOther[i]){ better = false; break; } }
      var correct = (function(){ for (var q = 0; q < f.length; q++){ if (r[q] < f[q]) return true; if (r[q] > f[q]) return false; } return false; })();
      ro.set(0, C5.CHAIN[m.L] + " (" + m.L + " C)"); ro.set(1, sNames.join(", ")); ro.set(2, "(" + (st >= 2 ? dirNow.join(", ") : "…") + ")"); ro.set(3, "(" + (st >= 2 ? dirOther.join(", ") : "…") + ")");
      ro.set(4, st >= 2 ? (better ? "ce sens est le bon : plus petit ensemble" : "l'autre sens donne un ensemble plus petit") : "…");
      if (picked){ var okn = picked === name; nt.set(okn ? "Bravo : " + name + ". " : "Pas tout à fait (« " + picked + " »). Vérifie : chaîne la plus longue ? numéros les plus petits ? di-/tri- ? ordre alphabétique ?", okn ? "ok" : "warn"); }
      else nt.set("Avance dans les étapes, puis choisis ton nom dans la liste.", "");
    });
  }
});

SFA.sim({
  id: "c5-c10-combustion", ch: "c10", tag: "Expérience virtuelle",
  titre: "Combustion complète ou incomplète : le rôle du dioxygène",
  resume: "Un alcane, une quantité d'O₂ : CO₂ + H₂O, ou CO, ou suie ? Et l'énergie libérée.",
  but: "Choisis un alcane et fais baisser l'apport de O₂ sous la quantité nécessaire pour la combustion complète. Regarde la flamme, les produits et l'énergie libérée. À partir de quand le monoxyde de carbone apparaît-il ?",
  aRetenir: "Combustion complète : CₙH₂ₙ₊₂ + (3n+1)/2 O₂ → n CO₂ + (n+1) H₂O (flamme bleue, énergie maximale). Si O₂ manque : monoxyde de carbone CO (gaz toxique, invisible, inodore), puis carbone C (suie, flamme jaune) ; il se libère moins d'énergie, le reste est « dans » le CO et le C qui pourraient encore brûler.",
  piege: "Une flamme jaune n'est pas « plus chaude » : elle signale une combustion incomplète (suie incandescente). Le CO ne se voit pas et ne sent pas : c'est la cause d'intoxications avec des chauffe-eau mal ventilés. Modèle simplifié : l'hydrogène brûle d'abord entièrement en eau, le carbone se répartit ensuite entre CO₂, CO et C selon l'O₂ restant ; enthalpies de combustion à partir de valeurs de table arrondies.",
  build: function(k, S){
    var pal = S.draw.palette;
    var DH = [0, 890, 1560, 2220, 2877, 3509, 4163, 4817, 5470];
    var c = k.canvas(380);
    var sel = k.select("Alcane", [1, 2, 3, 4, 5, 6, 7, 8].map(function(n){ return [n, C5.CHAIN[n] + " (C" + (n > 1 ? C5.sub(n) : "") + "H" + C5.sub(2 * n + 2) + ")"]; }), 3);
    var r = k.slider("O₂ fourni / O₂ nécessaire (combustion complète)", 0.3, 1.5, 0.05, 1, "×");
    var ro = k.readouts(["CO₂ formé", "CO formé", "Suie (C) formée", "H₂O formée", "Énergie libérée", "Part de l'énergie maximale"]);
    var nt = k.note("", "");
    var tm = 0, soot = 0;
    k.loop(function(dt, t){ tm = t; k.redraw(); }).play();
    var O2 = [[-4.5, 0, 5, "#e8594a"], [4.5, 0, 5, "#e8594a"]], CO2m = [[-8, 0, 4.6, "#e8594a"], [0, 0, 5.6, "#59636f"], [8, 0, 4.6, "#e8594a"]], H2Om = [[0, 0, 5, "#e8594a"], [-5, 5, 3, "#f4f6fa"], [5, 5, 3, "#f4f6fa"]], COm = [[-4, 0, 5.4, "#59636f"], [4.5, 0, 4.8, "#e8594a"]];
    function mols(list, mol, cx0, w, y0, hgt, T, speed, seed){
      for (var i = 0; i < list; i++){
        var ph = (T * speed + i * 0.211 + seed) % 1, x = cx0 + Math.sin(i * 2.7 + seed * 9 + T) * w * 0.5 + (((i * 0.618 + seed) % 1) - 0.5) * w, y = y0 - ph * hgt, a = T + i, cs = Math.cos(a), sn = Math.sin(a);
        c.ctx.globalAlpha = Math.min(1, ph * 6) * Math.min(1, (1 - ph) * 4);
        mol.forEach(function(m){ C5.atom(c, x + (m[0] * cs - m[1] * sn) * 0.8, y + (m[0] * sn + m[1] * cs) * 0.8, m[2] * 0.8, m[3], ""); });
        c.ctx.globalAlpha = 1;
      }
    }
    k.draw(function(){
      var n = parseInt(sel.value, 10), a = r.value * (3 * n + 1) / 2, Rr = a - (n + 1) / 2, x = 0, y = 0, s = 0, valid = true, eq;
      if (Rr < 0) valid = false;
      else if (Rr >= n){ x = n; }
      else if (Rr >= n / 2){ y = 2 * (n - Rr); x = n - y; }
      else { y = 2 * Rr; s = n - y; }
      var E = DH[n] - 283 * y - 394 * s, part = E / DH[n]; c.clear();
      var ctx = c.ctx, wide = c.W >= 440, cx = wide ? c.W * 0.36 : c.W / 2, by = 246, T = tm;
      C5.bench(c, by + 44);
      /* bec : tube, virole d'air, pied */
      var gr = ctx.createLinearGradient(cx - 12, 0, cx + 12, 0); gr.addColorStop(0, "#8e9aab"); gr.addColorStop(0.45, "#e1e7ef"); gr.addColorStop(1, "#7b8798");
      ctx.fillStyle = gr; ctx.fillRect(cx - 11, by, 22, 44); ctx.fillStyle = "#4a5568"; ctx.fillRect(cx - 15, by + 14, 30, 11); ctx.fillStyle = "#1f2937"; ctx.fillRect(cx - 5, by + 17, 10, 5);
      S.draw.rrect(c, cx - 32, by + 40, 64, 8, 4); ctx.fillStyle = "#3a4558"; ctx.fill();
      if (valid){
        var sootY = s > 0.05, coY = y > 0.05, h = 70 + 80 * Math.min(1, r.value), wob = Math.sin(T * 8) * 3;
        var oc = sootY ? "255,176,40" : coY ? "150,170,255" : "70,110,255";
        S.draw.glow(c, cx, by - h / 2, 120, sootY ? "#ffb23a" : "#6b8cff", 0.3);
        ctx.fillStyle = "rgba(" + oc + ",.55)"; C5.flame(ctx, cx, by, h, 24, wob); ctx.fill();
        ctx.fillStyle = "rgba(" + (sootY ? "255,205,70" : oc) + ",.6)"; C5.flame(ctx, cx, by, h * 0.68, 15, wob * 0.7); ctx.fill();
        ctx.fillStyle = "rgba(55,85,255,.85)"; C5.flame(ctx, cx, by, h * 0.28, 7, wob * 0.3); ctx.fill();
        /* capsule en porcelaine au-dessus : la suie s'y dépose */
        var dyy = by - 190; soot += (Math.min(1, s / n * 2.6) - soot) * 0.03;
        S.draw.rrect(c, cx - 58, dyy, 116, 12, 5); ctx.fillStyle = "#f1f4f8"; ctx.fill(); ctx.strokeStyle = "#8a95a3"; ctx.lineWidth = 1.6; ctx.stroke();
        ctx.fillStyle = "rgba(20,20,24," + (0.88 * soot) + ")"; ctx.beginPath(); ctx.ellipse(cx, dyy + 12, 12 + 36 * soot, 3 + 5 * soot, 0, 0, Math.PI); ctx.fill();
        S.draw.text(c, "capsule en porcelaine", cx, dyy - 11, {size: 11.5, color: pal.grey});
        /* molécules : O₂ entrent à gauche, produits montent */
        mols(Math.round(4 * Math.min(1.5, r.value)), O2, cx - 74, 24, by + 20, 70, T, 0.35, 0.1);
        S.draw.arrow(c, cx - 110, by + 26, cx - 40, by + 26, pal.acc, 2); S.draw.text(c, "O₂", cx - 122, by + 26, {size: 12, color: pal.acc});
        mols(Math.min(9, Math.round(x * 2.2 / Math.max(1, n / 3))), CO2m, cx + 52, 26, by - 20, 140, T, 0.28, 0.4);
        mols(Math.min(9, Math.round((n + 1) * 1.1 / Math.max(1, n / 3))), H2Om, cx - 52, 26, by - 20, 140, T, 0.3, 0.7);
        mols(Math.min(9, Math.round(y * 2.2 / Math.max(1, n / 3))), COm, cx + 80, 20, by - 20, 140, T, 0.32, 0.2);
        if (sootY) for (var q = 0; q < 14; q++){ var ph = (T * 0.5 + q * 0.17) % 1; S.draw.dot(c, cx + Math.sin(q * 2.3 + T) * 22 * (0.4 + ph), by - h - ph * 60, 2 + (q % 3), "rgba(35,35,40," + (0.75 * (1 - ph)) + ")"); }
        eq = "C" + (n > 1 ? C5.sub(n) : "") + "H" + C5.sub(2 * n + 2) + " + " + S.fmt(a, 1) + " O₂ → " + (x > 0.005 ? S.fmt(x, 1) + " CO₂ + " : "") + (y > 0.005 ? S.fmt(y, 1) + " CO + " : "") + (s > 0.005 ? S.fmt(s, 1) + " C + " : "") + (n + 1) + " H₂O";
        S.draw.text(c, eq, c.W / 2, 14, {size: 12.5});
        S.draw.label(c, y > 0.05 ? "flamme bleue pâle : CO invisible" : s > 0.05 ? "flamme jaune : suie" : "flamme bleue", cx, by + 64, {color: y > 0.05 || s > 0.05 ? pal.red : pal.green, size: 12});
        /* détecteur de CO + légende des produits */
        var px = wide ? c.W * 0.7 : c.W - 56;
        if (wide){ S.draw.display(c, S.fmt(y, 2) + " mol", c.W * 0.84, 80, {w: 112, h: 52, caption: "détecteur de CO", size: 18, color: y > 0.05 ? "#a02b1c" : "#1e7a46"}); S.draw.legend(c, [["#e8594a", "CO₂ : C gris + 2 O"], ["#c0c8d4", "H₂O : O + 2 H"], [pal.amber, "CO : C + O (toxique)"], ["#23232a", "suie : C"]], c.W * 0.62, 130); }
        else S.draw.display(c, S.fmt(y, 2) + " mol", c.W - 56, 62, {w: 92, h: 46, caption: "détecteur CO", size: 15, color: y > 0.05 ? "#a02b1c" : "#1e7a46"});
        var bw = c.W - 40, yb = c.H - 22; ctx.fillStyle = "#e3e7ed"; ctx.fillRect(20, yb, bw, 12);
        ctx.fillStyle = pal.green; ctx.fillRect(20, yb, bw * x / n, 12); ctx.fillStyle = pal.amber; ctx.fillRect(20 + bw * x / n, yb, bw * y / n, 12); ctx.fillStyle = "#23232a"; ctx.fillRect(20 + bw * (x + y) / n, yb, bw * s / n, 12);
        S.draw.text(c, "devenir des " + n + " C : vert CO₂, orange CO, noir suie", c.W / 2, yb - 10, {size: 12, color: pal.grey});
      } else S.draw.text(c, "O₂ vraiment insuffisant : même l'hydrogène ne brûle plus complètement", c.W / 2, 100, {size: 13, color: pal.red});
      ro.set(0, valid ? S.fmt(x, 2) + " mol" : "—"); ro.set(1, valid ? S.fmt(y, 2) + " mol" : "—"); ro.set(2, valid ? S.fmt(s, 2) + " mol" : "—"); ro.set(3, valid ? (n + 1) + " mol" : "—");
      ro.set(4, valid ? S.fmt(E, 0) + " kJ/mol" : "—"); ro.set(5, valid ? S.fmt(100 * part, 0) + " %" : "—");
      nt.set(!valid ? "En dessous de ce seuil, le modèle simplifié (« l'hydrogène brûle en premier ») ne s'applique plus." : r.value >= 1 ? "Combustion complète (O₂ en excès : " + S.fmt(a - (3 * n + 1) / 2, 1) + " mol). Énergie maximale : " + DH[n] + " kJ/mol." : y > 0.005 || s > 0.005 ? "Combustion incomplète : " + S.fmt(y, 2) + " mol de CO et " + S.fmt(s, 2) + " mol de suie par mole d'alcane. Énergie perdue = 283·n(CO) + 394·n(C) = " + S.fmt(283 * y + 394 * s, 0) + " kJ (CO et C peuvent encore brûler)." : "Juste assez de O₂ pour tout brûler.", r.value >= 1 ? "ok" : "warn");
    });
  }
});

SFA.sim({
  id: "c5-c10-raffinage", ch: "c10", tag: "Niche utile",
  titre: "Le raffinage : séparer le pétrole par distillation",
  resume: "Chauffe le brut : les alcanes courts s'évaporent d'abord ; chaque fraction a ses usages.",
  but: "Glisse sur le graphe (ou le curseur) pour changer la température. Les alcanes dont T_eb est inférieure à T passent en vapeur. Repère les fractions : gaz, essence, kérosène, gazole, résidus.",
  aRetenir: "Le pétrole est un mélange d'hydrocarbures de longueurs de chaîne très variées. À la distillation fractionnée, les molécules courtes (T_eb basse) s'évaporent d'abord et sortent en haut de la colonne ; les longues (T_eb élevée) restent en bas. On sépare ainsi des fractions : gaz, essences, kérosène, gazole, résidus lourds.",
  piege: "Une fraction n'est pas une substance pure : c'est un mélange d'alcanes (et d'autres hydrocarbures) dont les T_eb sont dans un intervalle. Les limites entre fractions utilisées ici sont des conventions simplifiées. Et on sépare par différence de T_eb : c'est l'ensemble du pétrole qu'on exploite, pas un seul alcane.",
  build: function(k, S){
    var pal = S.draw.palette;
    var FR = [
      {n: "Gaz (C₁–C₄)", a: 1, b: 4, col: "#b8d8f0", use: "butane/propane : bouteilles de gaz, chauffage"},
      {n: "Essences (C₅–C₁₀)", a: 5, b: 10, col: "#f6d9a8", use: "carburant des voitures à essence, solvants"},
      {n: "Kérosène (C₁₁–C₁₄)", a: 11, b: 14, col: "#d8f0b8", use: "carburant des avions"},
      {n: "Gazole (C₁₅–C₂₀)", a: 15, b: 20, col: "#f0b8b8", use: "diesel, mazout de chauffage"}
    ];
    var c = k.canvas(310);
    var T = k.slider("Température de chauffe", 0, 400, 5, 150, "°C");
    var ro = k.readouts(["Alcanes passés en vapeur", "Plus long alcane vaporisé", "Fraction en cours", "Usage"]);
    var nt = k.note("", "");
    var ax0 = null;
    c.pointer(function(type, p){ if ((type === "down" || type === "drag") && ax0){ T.set(Math.max(0, Math.min(400, Math.round(ax0.iy(p.y) / 5) * 5))); k.redraw(); } });
    k.draw(function(){
      var t = T.value; c.clear();
      var ax = S.draw.axes(c, {x0: 0.5, x1: 20.5, y0: -180, y1: 400, stepX: 100, stepY: 100, l: 50, t: 22, b: 32}); ax0 = ax;
      S.draw.text(c, "T d'ébullition des n-alcanes (°C)", 54, 10, {size: 12, align: "left", color: pal.grey});
      FR.forEach(function(f){ c.ctx.fillStyle = f.col; c.ctx.globalAlpha = 0.55; c.ctx.fillRect(ax.X(f.a - 0.5), ax.T, ax.X(f.b + 0.5) - ax.X(f.a - 0.5), ax.B - ax.T); c.ctx.globalAlpha = 1; });
      ax = S.draw.axes(c, {x0: 0.5, x1: 20.5, y0: -180, y1: 400, stepX: 100, stepY: 100, l: 50, t: 22, b: 32, grid: false});
      for (var tx = 2; tx <= 20; tx += 2) S.draw.text(c, String(tx), ax.X(tx), c.H - 20, {size: 12, color: pal.grey}); S.draw.text(c, "nombre de carbones n", c.W / 2, c.H - 6, {size: 12, color: pal.grey});
      FR.forEach(function(f){ S.draw.text(c, f.n.split(" ")[0], (ax.X(f.a - 0.5) + ax.X(f.b + 0.5)) / 2, ax.T + 10, {size: 12, color: pal.ink}); });
      S.draw.line(c, ax.L, ax.Y(t), ax.R, ax.Y(t), pal.red, 2.4); S.draw.text(c, t + " °C", ax.R - 2, ax.Y(t) - 10, {size: 13, color: pal.red, align: "right"});
      var maxN = 0, vap = 0;
      for (var q = 1; q <= 20; q++){ var gas = C5.BP[q] <= t; if (gas){ vap++; maxN = q; } S.draw.dot(c, ax.X(q), ax.Y(C5.BP[q]), gas ? 6 : 5, gas ? pal.red : "#8a95a3"); if (q > 1) S.draw.line(c, ax.X(q - 1), ax.Y(C5.BP[q - 1]), ax.X(q), ax.Y(C5.BP[q]), pal.light, 1.2); }
      var fr = null; FR.forEach(function(f){ if (maxN >= f.a && maxN <= f.b) fr = f; });
      ro.set(0, vap + " sur 20 (C₁ à C₂₀)"); ro.set(1, maxN ? C5.CHAIN[Math.min(maxN, 10)] && maxN <= 10 ? C5.CHAIN[maxN] + " (C" + maxN + ")" : "C" + maxN : "aucun"); ro.set(2, fr ? fr.n : (maxN === 0 ? "rien ne bout encore" : "—")); ro.set(3, fr ? fr.use : "—");
      nt.set(maxN === 20 ? "Au-dessus de 343 °C, tous les alcanes jusqu'à C₂₀ sont en vapeur : les résidus (plus de 20 C) restent en bas de la colonne." : maxN === 0 ? "En dessous de −162 °C même le méthane est liquide : chauffe !" : "À " + t + " °C, les alcanes jusqu'à C" + maxN + " sont gazeux ; les suivants restent liquides. En colonne, la vapeur monte, refroidit et se condense à différents étages.", "");
    });
  }
});
