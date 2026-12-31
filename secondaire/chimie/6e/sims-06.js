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
/* Chapitre 6 · Solubilité et précipitation (Ks) */
(function(){
function bis(f, lo, hi){ var a = Math.log(lo), b = Math.log(hi), m, i; for (i = 0; i < 100; i++){ m = (a + b) / 2; if (f(Math.exp(m)) > 0) b = m; else a = m; } return Math.exp((a + b) / 2); }
/* sel M_x A_y : x cations (charge y), y anions ; Ks = [M]^x [A]^y ; valeurs arrondies, 25 °C */
var SEL = [
  {nom: "AgCl", cat: "Ag⁺", an: "Cl⁻", x: 1, y: 1, Ks: 1.8e-10, M: 143.5},
  {nom: "BaSO₄", cat: "Ba²⁺", an: "SO₄²⁻", x: 1, y: 1, Ks: 1.1e-10, M: 233},
  {nom: "PbI₂", cat: "Pb²⁺", an: "I⁻", x: 1, y: 2, Ks: 9.8e-9, M: 461},
  {nom: "CaF₂", cat: "Ca²⁺", an: "F⁻", x: 1, y: 2, Ks: 3.9e-11, M: 78},
  {nom: "Mg(OH)₂", cat: "Mg²⁺", an: "OH⁻", x: 1, y: 2, Ks: 5.6e-12, M: 58},
  {nom: "Ag₂CrO₄", cat: "Ag⁺", an: "CrO₄²⁻", x: 2, y: 1, Ks: 1.1e-12, M: 332}
];
function sol(s){ return Math.pow(s.Ks / (Math.pow(s.x, s.x) * Math.pow(s.y, s.y)), 1 / (s.x + s.y)); }
function pw(a, n){ return Math.pow(a, n); }
SFA.sim({
  id: "c6-c06-dissolution", ch: "c06", tag: "Classique",
  titre: "Dissolution d'un sel peu soluble : jusqu'à la saturation",
  resume: "Ajoute du sel dans 1 L d'eau : les ions s'accumulent jusqu'à la solubilité, puis le solide reste au fond.",
  but: "Choisis le sel et la quantité ajoutée (en multiples de la solubilité). Repère la saturation, puis compare les solubilités de tous les sels sur le diagramme.",
  aRetenir: "Équilibre de dissolution : M<sub>x</sub>A<sub>y</sub>(s) ⇌ x M + y A, avec K<sub>s</sub> = [M]<sup>x</sup>·[A]<sup>y</sup>. Tant que Q < K<sub>s</sub>, tout se dissout ; à saturation, Q = K<sub>s</sub>, et ajouter du solide ne change plus les concentrations. Solubilité s (mol/L) : pour AB, s = √K<sub>s</sub> ; pour AB₂, s = ∛(K<sub>s</sub>/4).",
  piege: "On ne peut comparer directement les K<sub>s</sub> que pour des sels de même formule (même x et y). AgCl (K<sub>s</sub> = 1,8·10⁻¹⁰) est moins soluble que Ag₂CrO₄ (K<sub>s</sub> = 1,1·10⁻¹²) alors que son K<sub>s</sub> est plus grand ! Valeurs de K<sub>s</sub> arrondies (elles varient légèrement selon les tables).",
  build: function(k, S){
    var c = k.canvas(480), P = S.draw.palette;
    var se = k.select("Sel", SEL.map(function(s, i){ return [i, s.nom + " (Ks = " + S.sci(s.Ks, 2).replace(/<[^>]+>/g, function(t){ return t === "<sup>" ? "^" : ""; }) + ")"]; }), 0);
    var ad = k.slider("Quantité ajoutée dans 1,00 L", 0, 5, 0.1, 0.5, "× solubilité");
    var ro = k.readouts(["Solubilité s", "Solide restant", "[cation] · [anion]", "Q / K<sub>s</sub>"]);
    var nt = k.note("", "ok");
    k.draw(function(){
      c.clear();
      var s = SEL[se.value], s0 = sol(s), wide = c.W >= 520, ctx = c.ctx, i;
      var m = Math.min(ad.value, 1), res = Math.max(0, ad.value - 1);
      var cm = s.x * s0 * m, ca = s.y * s0 * m, Q = pw(cm, s.x) * pw(ca, s.y);
      var bx = 20, by = 30, bw = wide ? c.W * 0.46 : c.W - 40, bh = wide ? 300 : 190;
      ctx.fillStyle = "rgba(120,170,230,.18)"; ctx.fillRect(bx, by + 18, bw, bh - 18); ctx.strokeStyle = P.ink; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx, by + bh); ctx.lineTo(bx + bw, by + bh); ctx.lineTo(bx + bw, by); ctx.stroke();
      var seed = 11; function rnd(){ seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
      var n = Math.round(m * 16);
      for (i = 0; i < n; i++){ var x = bx + 14 + rnd() * (bw - 28), y = by + 30 + rnd() * (bh - 80); S.draw.dot(c, x, y, 4.5, P.acc); S.draw.dot(c, x + 8, y + 5, s.y > 1 ? 3.5 : 4.5, P.red); if (s.y > 1) S.draw.dot(c, x - 7, y + 6, 3.5, P.red); }
      var g = Math.round(res * 7);
      for (i = 0; i < g; i++){ var gx = bx + 14 + (i % 14) * ((bw - 40) / 14), gy = by + bh - 14 - Math.floor(i / 14) * 12; ctx.fillStyle = "#e9ecef"; ctx.strokeStyle = P.grey; ctx.lineWidth = 1.2; ctx.fillRect(gx, gy - 4, 14, 10); ctx.strokeRect(gx, gy - 4, 14, 10); }
      S.draw.text(c, ad.value >= 1 ? "solution saturée" : "solution non saturée", bx + bw / 2, by + 8, {size: 13, color: ad.value >= 1 ? P.amber : P.green});
      S.draw.text(c, "● " + s.cat, bx + 6, by + bh + 16, {size: 12, color: P.acc, align: "left"}); S.draw.text(c, "● " + s.an, bx + 90, by + bh + 16, {size: 12, color: P.red, align: "left"});
      /* comparaison des solubilités (échelle log) */
      var cx = wide ? bx + bw + 40 : 20, cy = wide ? 60 : by + bh + 52, cw = wide ? c.W - cx - 20 : c.W - 40, rh = wide ? 34 : 28;
      S.draw.text(c, "Solubilités s (mol/L), échelle log", cx, cy - 22, {size: 12, color: P.grey, align: "left"});
      SEL.forEach(function(q, j){
        var sj = sol(q), frac = (Math.log10(sj) + 6) / 5, yy = cy + j * rh;
        ctx.fillStyle = j === +se.value ? P.green : "#c9d3de"; ctx.fillRect(cx + 70, yy, Math.max(2, Math.min(1, frac) * (cw - 150)), rh - 10);
        S.draw.text(c, q.nom, cx, yy + (rh - 10) / 2, {size: 12, align: "left", color: P.ink});
        S.draw.text(c, sj.toExponential(2).replace(".", ",").replace("e-", "e−"), cx + 70 + Math.max(2, Math.min(1, frac) * (cw - 150)) + 4, yy + (rh - 10) / 2, {size: 12, align: "left", color: P.grey});
      });
      ro.set(0, S.sci(s0, 2) + " mol/L (" + S.sci(s0 * s.M, 2) + " g/L)");
      ro.set(1, res > 0 ? S.sci(res * s0 * s.M * 1000, 2) + " mg" : "aucun");
      ro.set(2, S.sci(cm, 2) + " · " + S.sci(ca, 2) + " mol/L"); ro.set(3, S.fmt(Q / s.Ks, 2));
      nt.set(ad.value < 1 ? "Tout est dissous : Q < K<sub>s</sub>. Il reste de la place pour dissoudre davantage." : ad.value === 1 ? "Juste à saturation : Q = K<sub>s</sub>, plus rien ne se dissoudra de plus." : "Excès de solide : les concentrations restent celles de la saturation (Q = K<sub>s</sub>).", ad.value > 1 ? "warn" : "ok");
    });
  }
});

/* <v8 c6-c06-melange> */
(function(){
var D = SFA.LX8;
/* aides du chapitre 6 (vague 8, 31/12/2026) : sels, nombres, billes, dépôt, bécher. Définies ici une seule fois ; les simulations « ion commun » et « précipitation sélective » du même fichier s'en servent */
var C = SFA.PREC8 = (function(){
  var X = {};
  /* textes au format de D.T : « _{…} » indice, « ^{…} » exposant ; X.htm les traduit pour les cases et la note */
  X.SEL = {
    AgCl:{n:"AgCl", cat:"Ag^{+}", an:"Cl^{−}", qc:"+", qa:"−", x:1, y:1, Ks:1.8e-10, M:143.5, s1:"AgNO_{3}", s2:"NaCl", col:"#eef1f5", cn:"blanc"},
    BaSO4:{n:"BaSO_{4}", cat:"Ba^{2+}", an:"SO_{4}^{2−}", qc:"2+", qa:"2−", x:1, y:1, Ks:1.1e-10, M:233, s1:"BaCl_{2}", s2:"Na_{2}SO_{4}", col:"#eef1f5", cn:"blanc"},
    PbI2:{n:"PbI_{2}", cat:"Pb^{2+}", an:"I^{−}", qc:"2+", qa:"−", x:1, y:2, Ks:9.8e-9, M:461, s1:"Pb(NO_{3})_{2}", s2:"KI", col:"#f2c21c", cn:"jaune"},
    CaF2:{n:"CaF_{2}", cat:"Ca^{2+}", an:"F^{−}", qc:"2+", qa:"−", x:1, y:2, Ks:3.9e-11, M:78, s1:"CaCl_{2}", s2:"NaF", col:"#eef1f5", cn:"blanc"},
    MgOH2:{n:"Mg(OH)_{2}", cat:"Mg^{2+}", an:"HO^{−}", qc:"2+", qa:"−", x:1, y:2, Ks:5.6e-12, M:58, s1:"MgCl_{2}", s2:"NaOH", col:"#eef1f5", cn:"blanc"},
    Ag2CrO4:{n:"Ag_{2}CrO_{4}", cat:"Ag^{+}", an:"CrO_{4}^{2−}", qc:"+", qa:"2−", x:2, y:1, Ks:1.1e-12, M:332, s1:"AgNO_{3}", s2:"K_{2}CrO_{4}", col:"#a8402b", cn:"rouge brique"}
  };
  X.CAT = "#2f6fc4"; X.ANI = "#d9771c";
  X.de = function(n){ return (/^[AEIOUYH]/.test(n) ? "d'" : "de ") + n; };
  X.ks = function(s){ return "[" + s.cat + "]" + (s.x > 1 ? "^{" + s.x + "}" : "") + "·[" + s.an + "]" + (s.y > 1 ? "^{" + s.y + "}" : ""); };
  X.Q = function(s, a, b){ return Math.pow(a, s.x) * Math.pow(b, s.y); };
  /* avancement volumique du solide formé (mol/L), à partir des concentrations a et b, jusqu'à Q_r = K_s */
  X.eq = function(s, a, b){ if (X.Q(s, a, b) <= s.Ks) return 0; var lo = 0, hi = Math.min(a / s.x, b / s.y), m, i; for (i = 0; i < 100; i++){ m = (lo + hi) / 2; if (X.Q(s, a - s.x * m, b - s.y * m) > s.Ks) lo = m; else hi = m; } return (lo + hi) / 2; };
  X.sol = function(s){ return Math.pow(s.Ks / (Math.pow(s.x, s.x) * Math.pow(s.y, s.y)), 1 / (s.x + s.y)); };
  X.hs = function(i, s){ var x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x); };
  /* ---- nombres ---- */
  X.rd = function(x, n){ return x === 0 ? 0 : +(x * (1 + 1e-11)).toPrecision(n); };
  X.sci = function(x, n){ var p = (x * (1 + 1e-11)).toExponential(n - 1).split("e"); return p[0].replace(".", ",") + (+p[1] === 0 ? "" : "·10^{" + String(+p[1]).replace("-", "−") + "}"); };
  X.sg = function(x, n){ if (!x) return "0"; var r = X.rd(x, n), e = Math.floor(Math.log10(Math.abs(r)) + 1e-9); return e >= -2 && e < Math.max(n, 3) ? D.fx(r, Math.max(0, n - 1 - e)) : X.sci(r, n); };
  /* deux chiffres, ou trois si deux changent la valeur */
  X.sx = function(x){ return Math.abs(X.rd(x, 2) / x - 1) < 1e-3 ? X.sg(x, 2) : X.sg(x, 3); };
  X.fois = function(f){ return f < 10 ? D.fx(X.rd(f, 2), 1) : f < 1e5 ? D.fx(X.rd(f, 2), 0) : X.sci(f, 2); };
  X.mg = function(m){ var r = C2(m); return r < 0.1 ? X.sg(m * 1000, 2) + " µg" : r >= 1000 ? D.fx(m / 1000, 1) + " g" : D.fx(m < 99.5 ? r : m, r < 1 ? 2 : r < 10 ? 1 : 0) + " mg"; }; function C2(m){ return X.rd(m, 2); }   /* masses : deux chiffres significatifs, comme les K_s */
  X.htm = function(t){ return String(t).replace(/_\{([^}]*)\}/g, "<sub>$1</sub>").replace(/\^\{([^}]*)\}/g, "<sup>$1</sup>").replace(/ > /g, " &gt; ").replace(/ < /g, " &lt; "); };
  X.brut = function(t){ var U = "⁰¹²³⁴⁵⁶⁷⁸⁹", L = "₀₁₂₃₄₅₆₇₈₉"; return String(t).replace(/_\{([^}]*)\}/g, function(m, q){ return q.replace(/\d/g, function(d){ return L[+d]; }); }).replace(/\^\{([^}]*)\}/g, function(m, q){ return q.replace(/\d/g, function(d){ return U[+d]; }).replace("−", "⁻").replace("+", "⁺"); }); };   /* pour les listes déroulantes, sans balises */
  /* valeur écrite à droite d'un curseur, à la place du nombre brut */
  X.out = function(sl, t){ var o = sl.el.parentNode.querySelector("output"), h = X.htm(t); if (o && o._h8 !== h || o && !o.childNodes.length){ o.innerHTML = h; o._h8 = h; } };
  X.sale = function(sl){ var o = sl.el.parentNode.querySelector("output"); if (o) o._h8 = null; };
  /* ---- dessin ---- */
  X.shadow = function(ctx, x, y, rx, ry, a){ D.raw(ctx, function(){ ctx.save(); ctx.translate(x, y); ctx.scale(1, ry / rx); a *= D.dk(ctx) ? 2 : 1; ctx.fillStyle = D.rad(ctx, 0, 0, 0, rx, [[0, "rgba(15,20,30," + a + ")"], [1, "rgba(15,20,30,0)"]]); ctx.beginPath(); ctx.arc(0, 0, rx, 0, 6.2832); ctx.fill(); ctx.restore(); }); };
  /* ion : bille en volume, charge écrite dessus */
  X.ball = function(ctx, x, y, r, col, t){ D.raw(ctx, function(){ ctx.fillStyle = D.rad(ctx, x - r * 0.35, y - r * 0.4, r * 0.05, r * 1.08, [[0, D.shade(col, 0.45)], [0.45, col], [1, D.shade(col, -0.35)]]); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); if (t) D.T(ctx, t, x, y + 0.5, {s:t.length > 1 ? r * 1.36 : r * 1.55, w:800, c:"#ffffff"}); }); };
  X.liq = function(dk){ return dk ? "rgba(96,146,206,.26)" : "rgba(200,222,242,.62)"; };
  /* paillette du précipité : petite plaque qui tourne en tombant */
  X.flake = function(ctx, x, y, r, col, ph){ var w = r * (0.3 + 0.7 * Math.abs(Math.cos(ph))); ctx.fillStyle = D.shade(col, 0.35 * Math.sin(ph * 1.7)); ctx.strokeStyle = D.shade(col, -0.34); ctx.lineWidth = 0.8; ctx.beginPath(); ctx.ellipse(x, y, w, r * 0.72, ph * 0.4, 0, 6.2832); ctx.fill(); ctx.stroke(); };
  /* dépôt : talus granuleux de xa à xb, posé sur yb, hauteur au milieu h ; renvoie top(u), 0 ≤ u ≤ 1 */
  X.heap = function(ctx, xa, xb, yb, h, col, seed, plat){
    var w = xb - xa, i, q0 = plat == null ? 0.62 : plat; function top(u){ var q = Math.abs(2 * u - 1); return yb - h * (1 - q0 * Math.pow(q, 2.4)) * (0.94 + 0.05 * Math.sin(u * 19 + seed) + 0.04 * Math.sin(u * 43 + 2 * seed)); }
    if (h < 0.6) return top;
    D.raw(ctx, function(){ ctx.save(); ctx.beginPath(); ctx.moveTo(xa, yb); for (i = 0; i <= 44; i++) ctx.lineTo(xa + w * i / 44, top(i / 44)); ctx.lineTo(xb, yb); ctx.closePath();
      ctx.fillStyle = D.lin(ctx, 0, yb - h, 0, yb, [[0, D.shade(col, 0.22)], [0.6, col], [1, D.shade(col, -0.15)]]); ctx.fill(); ctx.strokeStyle = D.shade(col, -0.32); ctx.lineWidth = 1.1; ctx.stroke(); ctx.clip();
      var n = Math.round(w * 1.5); for (i = 0; i < n; i++){ var gy = yb - X.hs(i, seed + 2) * 78; if (gy < yb - h * 1.06) continue; ctx.fillStyle = D.shade(col, i % 3 ? 0.5 : -0.22); ctx.globalAlpha = i % 3 ? 0.75 : 0.4; ctx.beginPath(); ctx.arc(xa + X.hs(i, seed + 1) * w, gy, 1.3 + 1.4 * X.hs(i, seed + 3), 0, 6.2832); ctx.fill(); } ctx.restore(); });
    return top; };
  /* écarte des billes [{x, y, m}] (m = 0 : fixe) de rayon r, dans une boîte box(e) */
  X.sep = function(E, d, n, box){ var i, j, a, b, x, y, q; while (n--){ for (i = 0; i < E.length; i++) for (j = i + 1; j < E.length; j++){ a = E[i]; b = E[j]; x = b.x - a.x; y = b.y - a.y; if (x > d || x < -d || y > d || y < -d || !(a.m && b.m)) continue; q = Math.sqrt(x * x + y * y); if (q >= d) continue; if (q < 0.01){ x = Math.cos(i + 2 * j); y = Math.sin(i + 2 * j); q = 1; } q = (d - q) / 2 / q; a.x -= x * q; a.y -= y * q; b.x += x * q; b.y += y * q; } E.forEach(box); } };
  /* intitulé d'une case, selon le sel choisi */
  X.lab = function(ro, i, t){ var e = ro.el.querySelectorAll("small")[i], h = X.htm(t); if (e && e._h8 !== h){ e.innerHTML = h; e._h8 = h; } };
  /* bécher vu de face : liquide (teintes superposées), surface en ellipse ; puis le verre par-dessus. by = haut des parois droites, bec 20 px plus haut */
  X.fond = function(ctx, bx, by, bw, yb, yL, tn){ var dk = D.dk(ctx), cx = bx + bw / 2, i; X.shadow(ctx, cx, yb + 5, bw * 0.6, 8, 0.24);
    D.raw(ctx, function(){ D.rr(ctx, bx + 1, by - 14, bw - 2, yb - by + 13, 10); ctx.fillStyle = dk ? "rgba(160,190,230,.07)" : "rgba(236,242,249,.75)"; ctx.fill(); ctx.save(); D.rr(ctx, bx + 1, by - 20, bw - 2, yb - by + 19, 10); ctx.clip(); ctx.fillStyle = X.liq(dk); ctx.fillRect(bx, yL, bw, yb - yL);
      ctx.beginPath(); ctx.ellipse(cx, yL, bw / 2 - 1, 7, 0, 0, 6.2832); ctx.fillStyle = dk ? "rgba(140,180,230,.35)" : "rgba(226,239,250,.98)"; ctx.fill(); ctx.strokeStyle = dk ? "rgba(200,220,245,.4)" : "rgba(120,160,200,.55)"; ctx.lineWidth = 1; ctx.stroke();
      tn.forEach(function(c){ ctx.fillStyle = c; ctx.beginPath(); ctx.ellipse(cx, yL, bw / 2 - 1, 7, 0, 3.1416, 6.2832); ctx.lineTo(bx + bw, yb); ctx.lineTo(bx, yb); ctx.closePath(); ctx.fill(); });
      ctx.fillStyle = D.lin(ctx, 0, yL, 0, yb, [[0, "rgba(255,255,255,0)"], [1, dk ? "rgba(0,0,0,.2)" : "rgba(10,40,80,.10)"]]); ctx.fillRect(bx, yL, bw, yb - yL); ctx.restore();
      for (i = 1; i < 5; i++) D.line(ctx, [[bx + bw - 8, yb - i * 34], [bx + bw - (i % 2 ? 16 : 24), yb - i * 34]], dk ? "rgba(200,215,235,.4)" : "rgba(19,35,58,.35)", 1.2);
      ctx.fillStyle = D.lin(ctx, bx + 6, 0, bx + 16, 0, [[0, "rgba(255,255,255,0)"], [0.5, dk ? "rgba(255,255,255,.12)" : "rgba(255,255,255,.6)"], [1, "rgba(255,255,255,0)"]]); ctx.fillRect(bx + 6, by, 10, yb - by - 26); }); };
  X.verre = function(ctx, bx, by, bw, yb){ var dk = D.dk(ctx); D.raw(ctx, function(){ ctx.strokeStyle = dk ? "#8a97aa" : "#5b6e86"; ctx.lineWidth = 2.6; ctx.lineJoin = "round"; ctx.beginPath(); ctx.moveTo(bx - 7, by - 21); ctx.quadraticCurveTo(bx, by - 19, bx, by - 11); ctx.lineTo(bx, yb - 11); ctx.quadraticCurveTo(bx, yb, bx + 11, yb); ctx.lineTo(bx + bw - 11, yb); ctx.quadraticCurveTo(bx + bw, yb, bx + bw, yb - 11); ctx.lineTo(bx + bw, by - 20); ctx.stroke(); ctx.lineWidth = 1.3; ctx.beginPath(); ctx.ellipse(bx + bw / 2, by - 20, bw / 2, 6, 0, 0, 6.2832); ctx.stroke(); }); };
  return X;
})();
SFA.sim({
  id: "c6-c06-melange", ch: "c06", tag: "Expérience",
  titre: "Mélanger deux solutions : précipité ou pas ?",
  resume: "Une cuve, une cloison, deux solutions limpides : on enlève la cloison. Un solide apparaît si Q_r dépasse K_s.".replace("Q_r", "Q<sub>r</sub>").replace("K_s", "K<sub>s</sub>"),
  but: "Enlève la cloison (clique dessus ou tire-la vers le haut) : chaque ion se dilue dans toute la cuve. Compare alors le quotient de réaction Q<sub>r</sub> à K<sub>s</sub>. Avant de l'enlever, tu peux glisser la cloison pour changer les volumes, et régler les concentrations.",
  aRetenir: "Dissolution d'un sel : K<sub>s</sub> est sa constante d'équilibre K(T). On calcule Q<sub>r</sub> avec les concentrations <b>après mélange</b>. Si Q<sub>r</sub> &lt; K<sub>s</sub> : pas de précipité. Si Q<sub>r</sub> &gt; K<sub>s</sub> : le système évolue dans le sens inverse de la dissolution, le solide se forme jusqu'à Q<sub>r</sub> = K<sub>s</sub>.",
  piege: "N'utilise pas les concentrations des solutions de départ : en se mélangeant, chaque solution dilue l'autre. Avec 50 mL + 50 mL, chaque concentration est divisée par 2, et ce facteur peut suffire à faire passer Q<sub>r</sub> sous K<sub>s</sub>. Pense aussi aux exposants : pour PbI₂, [I⁻] est au carré.",
  build: function(k, S){
    var VH = 604, c = k.canvas(VH, {studio: true}), V = D.view(c, VH), tick = D.clock(), G = {}, TF = 27.5, KEY = ["PbI2", "AgCl", "BaSO4", "CaF2", "MgOH2", "Ag2CrO4"];
    /* un mélange, en secondes : la cloison monte, les ions se répandent, [verdict], le solide tombe, fin */
    var R1 = 1.1, RV = 3, RE = 6.4, st = {r: 0, play: false, T: 0, P: {}, drag: null, faux: 0, vu: 0, cas: 0, dt: 0};
    var se = k.select("Sel qui peut se former", KEY.map(function(q){ return [q, C.brut(C.SEL[q].n) + " (" + C.SEL[q].cn + ")"]; }), "PbI2", man);
    var p1 = k.slider("Solution de gauche : concentration du cation", -5, -1, 0.1, -2, "", man), p2 = k.slider("Solution de droite : concentration de l'anion", -5, -1, 0.1, -2, "", man), v1 = k.slider("Volume de gauche, sur 100 mL au total", 10, 90, 5, 50, "mL", man);
    var bt = k.button("Enlever la cloison", bascule, true), demo = D.demo(k, function(){ st.cas = 0; drive(0); });
    var ro = k.readouts(["[cation] après mélange", "[anion] après mélange", "Q<sub>r</sub> au mélange", "Solide formé"]), nt = D.note(k);
    function cc(sl){ return C.rd(Math.pow(10, sl.value), 2); }
    /* une commande arrête la démo ; cuve déjà mélangée : le nouveau résultat s'affiche aussitôt */
    function man(){ demo.stop(); if (st.r > 0) st.r = RE; st.play = false; }
    function bascule(){ var on = demo.on; demo.stop(); if (st.r > 0){ st.r = 0; st.play = false; } else { st.r = 0.001; st.play = true; } if (on) st.P = {}; }
    function cas(i){ if (st.cas === i + 1) return; st.cas = i + 1; st.P = {}; se.set("PbI2"); p1.set(i ? -2.5 : -2); p2.set(i ? -2.5 : -2); v1.set(50); }
    /* ---- démo : deux mélanges de Pb²⁺ et I⁻, le second trois fois moins concentré ---- */
    function drive(t){ cas(t < 14.2 ? 0 : 1); if (t < 14.2){ st.r = t < 1.6 ? 0 : t < 1.6 + RV ? t - 1.6 : t < 8 ? RV : Math.min(RE, RV + (t - 8)); st.vu = t >= 6 ? 1 : 0; st.faux = 0; }
      else { st.r = t < 18.2 ? 0 : t < 18.2 + RV ? t - 18.2 : RE; st.vu = t >= 18.2 + RV ? 1 : 0; st.faux = D.u(t, 16, 16.4); } }
    /* ---- gestes : la cloison ---- */
    c.pointer(function(type, q){ var p = V.pt(q), cl = st.r === 0 && G.x0 && Math.abs(p.x - G.px) < 24 && p.y > G.y0 - 62 && p.y < G.y1 + 8, cu = G.x0 && p.x > G.x0 && p.x < G.x1 && p.y > G.y0 - 20 && p.y < G.y1;
      if (type === "move"){ c.cv.style.cursor = cl ? "grab" : cu && st.r > 0 ? "pointer" : "default"; return; }
      if (type === "down"){ if (cl){ demo.stop(); st.drag = {x: p.x, y: p.y, v: v1.value, m: 0}; } else if (cu && st.r > 0) bascule(); else if (cu) bascule(); }
      if (type === "drag" && st.drag){ var dx = p.x - st.drag.x, dy = p.y - st.drag.y; if (Math.abs(dx) + Math.abs(dy) > 5) st.drag.m = 1; if (dy < -34 && Math.abs(dy) > Math.abs(dx)){ st.drag = null; bascule(); } else v1.set(Math.round(D.clamp(st.drag.v + dx / (G.x1 - G.x0) * 100, 10, 90) / 5) * 5); }
      if (type === "up" && st.drag){ var m = st.drag.m; st.drag = null; if (!m) bascule(); }
      render(); });
    function titre(z, t){ var s = z.s, q = "Q_{r} = " + C.sci(z.Q, 2), kk = "K_{s} = " + C.sci(s.Ks, 2);
      if (demo.on && t < 14.2) return D.titre(t, [[0, "Et si on les mélange ?", ["deux solutions incolores, séparées par une cloison", "deux solutions incolores, une cloison"]], [1.6, "On enlève la cloison", ["chaque ion se répand dans les 100 mL"]],
        [3.9, [["Un solide jaune apparaît", D.OTX]], ["c'est PbI_{2} : il précipite. Pouvait-on le prévoir ?", "PbI_{2} précipite : était-ce prévisible ?"]], [6, [[q, D.INK], [" > K_{s}", D.RED]], [kk + " est dépassé " + C.fois(z.Q / s.Ks) + " fois : ça précipite", kk + ", dépassé " + C.fois(z.Q / s.Ks) + " fois"]],
        [8, [["Le solide se dépose", D.OTX]], ["il consomme des ions : Q_{r} diminue"]], [8 + RE - RV, [["À la fin : Q_{r} = K_{s}", D.GREEN]], [C.mg(z.mg) + " de PbI_{2} au fond : c'est l'équilibre"]]]);
      if (demo.on) return D.titre(t, [[14.2, "Et trois fois moins concentré ?", ["3,2·10^{−3} mol/L de chaque côté, au lieu de 0,010", "3,2·10^{−3} mol/L au lieu de 0,010"]], [16, [["Q_{r} = " + C.sci(z.Q0, 2) + " > K_{s} ?", D.RED]], ["piège : ce calcul oublie la dilution"]], [18.2, "On enlève la cloison", ["chaque concentration est divisée par 2"]],
        [18.2 + RV, [[q, D.INK], [" < K_{s}", D.GREEN]], ["tout reste dissous : la solution est limpide"]], [24.4, "Calcule Q_{r} après mélange", ["ici, la dilution change la réponse"]]]);
      if (st.r <= 0) return [0, [["Précipité ou pas ?"]], ["enlève la cloison : clique dessus ou tire-la vers le haut", "clique sur la cloison pour l'enlever"]];
      if (st.r < RV) return [0, [["Les ions se mélangent"]], ["chacun se dilue dans les 100 mL"]];
      if (!z.x) return [0, [[q, D.INK], [" < K_{s}", D.GREEN]], ["pas de précipité : la solution reste limpide", "pas de précipité, solution limpide"]];
      if (st.r < RE) return [0, [[q, D.INK], [" > K_{s}", D.RED]], [s.n + " précipite : il consomme des ions, Q_{r} diminue", s.n + " précipite : Q_{r} diminue"]];
      return [0, [["Précipité : " + C.mg(z.mg), s.col === "#a8402b" ? D.RED : D.OTX]], ["Q_{r} valait " + C.sci(z.Q, 2) + " au mélange ; à la fin, Q_{r} = K_{s}", "au mélange Q_{r} > K_{s} ; à la fin Q_{r} = K_{s}"]]; }
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), s = C.SEL[se.value], cA = cc(p1), cB = cc(p2), v = v1.value / 100, r = st.r, t = demo.t, i, z = {s: s};
      z.a = cA * v; z.b = cB * (1 - v); z.Q = C.Q(s, z.a, z.b); z.Q0 = C.Q(s, cA, cB); z.x = C.eq(s, z.a, z.b); z.mg = z.x * 0.1 * s.M * 1000;
      var mix = D.ease(D.u(r, R1 * 0.6, RV - 0.3)), g = z.x ? D.ease(D.u(r, RV, RE)) : 0, vu = demo.on ? st.vu : r >= RV ? 1 : 0, fini = r >= RE, HL = D.halo(ctx), h = titre(z, t);
      D.head(ctx, W, h[1], h[2]);
      C.out(p1, "[" + s.cat + "] = " + C.sg(cA, 2) + " <i>mol/L</i>"); C.out(p2, "[" + s.an + "] = " + C.sg(cB, 2) + " <i>mol/L</i>"); bt.textContent = r > 0 ? "Remettre la cloison" : "Enlever la cloison";
      /* ---- la cuve, en perspective cavalière ---- */
      D.card(ctx, 10, 90, W - 20, 346); var dx = mob ? 18 : 26, dy = -14, x0 = mob ? 26 : 34, x1 = W - x0 - dx, yT = 180, yB = 402, yL = 222, px = x0 + v * (x1 - x0), lw = x1 - x0, E = dk ? "#8a97aa" : "#5b6e86"; G.x0 = x0; G.x1 = x1; G.y0 = yT; G.y1 = yB; G.px = px;
      ctx.save(); D.rr(ctx, 11, 91, W - 22, 344, 11); ctx.clip();
      var al = 1 - D.u(r, 0.2, 1.2) * 0.999, yy = 107;
      /* étiquettes des deux solutions, puis du mélange */
      function etq(x, a, n, q, col){ ctx.save(); ctx.globalAlpha = al; var l = [n + " : " + q, q]; D.fit(ctx, [n], x, yy, W / 2 - 44, {s: 15, w: 800, c: col, a: a}); D.fit(ctx, [C.sg(q, 2) + " mol/L"], x, yy + 20, W / 2 - 34, {s: 14, w: 700, c: D.MUT, a: a}); ctx.restore(); }
      if (al > 0.02){ etq(24, "left", s.s1 + " : " + s.cat, cA, dk ? D.BLUE : "#1f58a5"); etq(W - 24, "right", s.s2 + " : " + s.an, cB, D.OTX); }
      if (r > 1.2){ ctx.save(); ctx.globalAlpha = D.u(r, 1.2, 1.7); D.fit(ctx, r < RV || !vu ? [s.cat + " et " + s.an + " dans la même solution"] : z.x ? [(fini ? "au fond : " : "se forme : ") + s.n + " solide, " + s.cn] : ["aucun solide : solution limpide"], W / 2, yy + 12, W - 48, {s: 15, w: 800, c: r < RV || !vu ? D.INK : z.x ? D.OTX : D.GREEN}); ctx.restore(); }
      C.shadow(ctx, (x0 + x1) / 2 + 8, yB + 5, lw * 0.56, 8, 0.24);
      function para(a, b, y, col){ ctx.beginPath(); ctx.moveTo(a, y); ctx.lineTo(b, y); ctx.lineTo(b + dx, y + dy); ctx.lineTo(a + dx, y + dy); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); }
      var chr = se.value === "Ag2CrO4", jc = chr ? D.clamp((Math.log10(cB) + 5) / 3.4, 0.06, 1) * 0.62 : 0, jm = chr ? D.clamp((Math.log10(Math.max(1e-6, z.b - s.y * z.x * g)) + 5) / 3.4, 0, 1) * 0.62 : 0, yc = "245,204,40";
      D.raw(ctx, function(){
        /* parois arrière */
        ctx.fillStyle = dk ? "rgba(160,190,230,.06)" : "rgba(224,233,243,.5)"; ctx.fillRect(x0 + dx, yT + dy, lw, yB - yT); D.line(ctx, [[x0 + dx, yT + dy], [x0 + dx, yB + dy], [x1 + dx, yB + dy], [x1 + dx, yT + dy]], dk ? "rgba(150,170,200,.45)" : "rgba(91,110,134,.4)", 1.2); D.line(ctx, [[x0, yB], [x0 + dx, yB + dy]], dk ? "rgba(150,170,200,.45)" : "rgba(91,110,134,.4)", 1.2);
        /* liquide : face avant, dessus, côté */
        var liq = C.liq(dk); ctx.fillStyle = liq; ctx.fillRect(x0, yL, lw, yB - yL); para(x0, x1, yL, dk ? "rgba(140,180,230,.30)" : "rgba(222,236,249,.95)"); ctx.beginPath(); ctx.moveTo(x1, yL); ctx.lineTo(x1 + dx, yL + dy); ctx.lineTo(x1 + dx, yB + dy); ctx.lineTo(x1, yB); ctx.closePath(); ctx.fillStyle = dk ? "rgba(96,146,206,.20)" : "rgba(176,205,232,.6)"; ctx.fill();
        if (chr){ var jl = jm * mix, jr = D.lerp(jc, jm, mix); ctx.fillStyle = "rgba(" + yc + "," + jl + ")"; ctx.fillRect(x0, yL, px - x0, yB - yL); para(x0, px, yL, "rgba(" + yc + "," + jl * 0.7 + ")"); ctx.fillStyle = "rgba(" + yc + "," + jr + ")"; ctx.fillRect(px, yL, x1 - px, yB - yL); para(px, x1, yL, "rgba(" + yc + "," + jr * 0.7 + ")"); }
        ctx.fillStyle = D.lin(ctx, 0, yL, 0, yB, dk ? [[0, "rgba(255,255,255,.07)"], [0.3, "rgba(255,255,255,0)"], [1, "rgba(0,0,0,.2)"]] : [[0, "rgba(255,255,255,.35)"], [0.3, "rgba(255,255,255,0)"], [1, "rgba(10,40,80,.10)"]]); ctx.fillRect(x0, yL, lw, yB - yL);
        ctx.fillStyle = D.lin(ctx, x0 + 7, 0, x0 + 17, 0, [[0, "rgba(255,255,255,0)"], [0.5, dk ? "rgba(255,255,255,.12)" : "rgba(255,255,255,.55)"], [1, "rgba(255,255,255,0)"]]); ctx.fillRect(x0 + 7, yT + 10, 10, yB - yT - 26);
        /* trouble : il naît à la rencontre des deux solutions, s'étend, puis retombe */
        var tr = z.x ? D.clamp((Math.log10(z.mg) + 2) / 3.6, 0.22, 1) * D.u(r, 0.9, 2) * (1 - 0.94 * D.u(r, RV + 0.6, RE)) : 0, ww = 20 + D.ease(D.u(r, 0.9, RV)) * lw;
        if (tr > 0.01){ var bl = s.cn === "blanc", col = bl ? (dk ? "#dfe7f0" : "#ffffff") : s.col, a = D.clamp((px - ww - x0) / lw, 0, 1), b = D.clamp((px + ww - x0) / lw, 0, 1), m = D.clamp((px - x0) / lw, 0.001, 0.999), o = (bl ? 0.8 : 0.5) * tr, st2 = [[0, D.rgba(col, a > 0 ? 0 : o * D.u(ww, px - x0, lw))]]; if (a > 0) st2.push([a, D.rgba(col, 0)]); st2.push([m, D.rgba(col, o)]); if (b < 1) st2.push([b, D.rgba(col, 0)]); st2.push([1, D.rgba(col, b < 1 ? 0 : o * D.u(ww, x1 - px, lw))]);
          ctx.fillStyle = D.lin(ctx, x0, 0, x1, 0, st2); ctx.fillRect(x0, yL, lw, yB - yL); ctx.beginPath(); ctx.moveTo(x0, yL); ctx.lineTo(x1, yL); ctx.lineTo(x1 + dx, yL + dy); ctx.lineTo(x0 + dx, yL + dy); ctx.closePath(); ctx.fill(); }
      });
      var hh = z.x ? (9 + 47 * D.clamp((Math.log10(z.mg) + 1.5) / 4, 0, 1)) * Math.pow(g, 0.75) : 0, yb = yB - 3, rb = mob ? 8 : 9;
      /* paillettes qui tombent */
      if (z.x && r > 0.9 && r < RE + 0.1) D.raw(ctx, function(){ var n = Math.round(D.clamp(18 + 22 * Math.log10(z.mg + 1), 14, 70)), vi = D.u(r, 0.9, 2) * (1 - D.u(r, RE - 1.3, RE)), sp = 24 + D.ease(D.u(r, 0.9, RV)) * lw;
        for (i = 0; i < n; i++){ var ph = (st.T * (0.16 + 0.1 * C.hs(i, 4)) + C.hs(i, 5)) % 1, fx = x0 + 9 + C.hs(i, 6) * (lw - 18) + Math.sin(st.T * 1.3 + i) * 4, fy = yL + 8 + ph * (yb - hh * 0.8 - yL - 10); if (Math.abs(fx - px) > sp) continue; ctx.globalAlpha = vi * Math.min(1, 6 * ph, 8 * (1 - ph)); C.flake(ctx, fx, fy, 3.1 + 1.8 * C.hs(i, 7), s.col, st.T * 2.4 + i); } ctx.globalAlpha = 1; });
      if (z.x) C.heap(ctx, x0 + 3, x1 - 3, yb, hh, s.col, 5);
      /* cloison et sa poignée : elle fuit vers l'arrière, les ions de droite passent donc devant */
      var up = D.ease(D.u(r, 0, R1)) * 330; if (up < 325) D.raw(ctx, function(){ var a = yT - 8 - up, b = yB - 2 - up; ctx.save(); ctx.globalAlpha = 1 - D.u(up, 200, 320);
        ctx.beginPath(); ctx.moveTo(px, a); ctx.lineTo(px + dx, a + dy); ctx.lineTo(px + dx, b + dy); ctx.lineTo(px, b); ctx.closePath(); ctx.fillStyle = D.lin(ctx, px, 0, px + dx, 0, dk ? [[0, "rgba(150,172,204,.95)"], [1, "rgba(92,112,142,.95)"]] : [[0, "rgba(176,190,208,.97)"], [1, "rgba(214,223,234,.97)"]]); ctx.fill(); ctx.strokeStyle = E; ctx.lineWidth = 1.6; ctx.lineJoin = "round"; ctx.stroke(); D.line(ctx, [[px, a], [px, b]], dk ? "#c4d2e6" : "#4a5d76", 3.4);
        var kx = px + dx / 2, ky = a + dy / 2; D.line(ctx, [[kx, ky], [kx, ky - 13]], E, 5); ctx.fillStyle = D.lin(ctx, 0, ky - 27, 0, ky - 11, [[0, "#4f86c6"], [1, "#27588f"]]); D.rr(ctx, kx - 17, ky - 27, 34, 15, 7.5); ctx.fill(); ctx.strokeStyle = "rgba(255,255,255,.55)"; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(kx - 10, ky - 22.5); ctx.lineTo(kx + 10, ky - 22.5); ctx.stroke(); ctx.restore(); if (r === 0) D.appel(ctx, kx, ky - 19, 19, D.BLUE, st.T); });
      /* ions : autant de billes que la quantité le demande (échelle resserrée) ; ceux du solide rejoignent le fond */
      var nb = function(q){ return Math.round(D.clamp(15 * Math.pow(q / 5e-3, 0.42), 3, 26)); }, nA = nb(z.a), nB = nb(z.b), kA = z.x ? Math.max(1, Math.round(nA * (1 - s.x * z.x / z.a))) : nA, kB = z.x ? Math.max(1, Math.round(nB * (1 - s.y * z.x / z.b))) : nB, L = [], old = st.P, neu = {}, kr = 1 - Math.exp(-4.5 * st.dt);
      function ions(n, kp, id, xa, xb, col, tx, sd){ for (var j = 0; j < n; j++){ var mj = D.ease(D.u(r, R1 * 0.5 + 0.9 * C.hs(j, sd), RV - 0.8 + 0.8 * C.hs(j, sd + 1))), u = ((j + 0.5) * 0.61803 + sd) % 1, w = (j + 0.5) / n, X0 = xa + rb + 3 + u * (xb - xa - 2 * rb - 6), Xm = x0 + rb + 4 + ((j * 0.7549 + sd * 1.7) % 1) * (lw - 2 * rb - 8), Ym = (j * 0.5698 + sd * 2.3) % 1, Y0 = yL + rb + 8 + w * (yb - yL - 2 * rb - 14), sol = j >= kp ? D.ease(D.u(g, (j - kp) / (n - kp) * 0.6, (j - kp) / (n - kp) * 0.6 + 0.4)) : 0, tx0 = D.lerp(X0, Xm, mj) + Math.sin(st.T * 0.9 + j * 2.1 + sd * 9) * 5, ty0 = D.lerp(Y0, yL + rb + 8 + Ym * (yb - hh - yL - 2 * rb - 14), mj) + Math.cos(st.T * 0.8 + j * 1.7 + sd * 5) * 5; if (sol > 0) ty0 = D.lerp(ty0, yb - 6, sol);
          if (sol >= 1) continue; var q = old[id + j]; L.push({id: id + j, x: q ? D.lerp(q[0], tx0, kr) : tx0, y: q ? D.lerp(q[1], ty0, kr) : ty0, m: sol > 0 ? 0 : 1, a: 1 - D.u(sol, 0.6, 1), col: col, t: tx, xa: mix > 0.02 ? x0 : xa, xb: mix > 0.02 ? x1 : xb}); } }
      ions(nA, kA, "a", x0, px, C.CAT, s.qc, 0.11); ions(nB, kB, "b", px, x1, C.ANI, s.qa, 0.47);
      C.sep(L, 2 * rb + 2, 3, function(e){ e.x = D.clamp(e.x, e.xa + rb + 2, e.xb - rb - 2); e.y = D.clamp(e.y, yL + rb + 3, yb - rb - (e.m ? Math.max(0, hh * 0.75) : 0)); });
      L.forEach(function(e){ neu[e.id] = [e.x, e.y]; ctx.save(); ctx.globalAlpha = e.a; C.ball(ctx, e.x, e.y, rb, e.col, e.t); ctx.restore(); }); st.P = neu;
      /* vitre avant */
      D.raw(ctx, function(){ ctx.strokeStyle = E; ctx.lineWidth = 2.6; ctx.lineJoin = "round"; ctx.beginPath(); ctx.moveTo(x0, yT); ctx.lineTo(x0, yB); ctx.lineTo(x1, yB); ctx.lineTo(x1, yT); ctx.stroke(); D.line(ctx, [[x1, yB], [x1 + dx, yB + dy], [x1 + dx, yT + dy]], E, 1.8); ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(x0, yT); ctx.lineTo(x1, yT); ctx.lineTo(x1 + dx, yT + dy); ctx.lineTo(x0 + dx, yT + dy); ctx.closePath(); ctx.stroke(); });
      if (al > 0.02){ ctx.save(); ctx.globalAlpha = al; D.T(ctx, D.fx(100 * v, 0) + " mL", D.clamp((x0 + px) / 2, x0 + 22, x1), yB + 18, {s: 15, w: 800}); D.T(ctx, D.fx(100 - 100 * v, 0) + " mL", D.clamp((px + x1) / 2, x0, x1 - 22), yB + 18, {s: 15, w: 800}); ctx.restore(); }
      if (r > 1.2){ ctx.save(); ctx.globalAlpha = D.u(r, 1.2, 1.7); D.T(ctx, "100 mL", (x0 + x1) / 2, yB + 18, {s: 15, w: 800}); ctx.restore(); }
      ctx.restore();
      /* ---- le calcul ---- */
      var y0 = 444; D.card(ctx, 10, y0, W - 20, VH - y0 - 10); var M = " mol/L", b1 = dk ? D.BLUE : "#1f58a5", fz = mob ? 13.5 : 15;
      function op(x, n){ return C.sg(n, 2) + " × " + D.fx(100 * x, 0) + "/100 = "; }
      if (vu){ D.fit(ctx, z.x ? ["juste après le mélange, avant que le solide se forme", "juste après le mélange"] : ["juste après le mélange"], 24, y0 + 15, W - 48, {s: 12.6, w: 700, c: D.MUT, a: "left"});
        D.seg(ctx, [["[" + s.cat + "] = " + op(v, cA), D.INK], [C.sx(z.a) + M, b1]], 24, y0 + 34, fz, "left"); D.seg(ctx, [["[" + s.an + "] = " + op(1 - v, cB), D.INK], [C.sx(z.b) + M, D.OTX]], 24, y0 + 54, fz, "left");
        D.seg(ctx, [["Q_{r} = " + C.ks(s) + " = ", D.INK], [C.sci(z.Q, 2), z.x ? D.RED : D.GREEN]], 24, y0 + 75, fz, "left"); }
      else { D.fit(ctx, [r > 0 ? "les ions se répandent dans toute la cuve" : "avant le mélange"], 24, y0 + 15, W - 48, {s: 12.6, w: 700, c: D.MUT, a: "left"});
        D.seg(ctx, [["[" + s.cat + "] = " + C.sg(cA, 2) + M, b1], [" dans " + D.fx(100 * v, 0) + " mL", D.MUT]], 24, y0 + 34, fz, "left"); D.seg(ctx, [["[" + s.an + "] = " + C.sg(cB, 2) + M, D.OTX], [" dans " + D.fx(100 - 100 * v, 0) + " mL", D.MUT]], 24, y0 + 54, fz, "left"); D.seg(ctx, [["Q_{r} = " + C.ks(s) + " après mélange = ?", D.INK]], 24, y0 + 75, fz, "left"); }
      /* échelle centrée sur K_s : une graduation = un facteur 10 (ou 100, ou 1 000) */
      var lq = Math.log10(z.Q / s.Ks), l0 = Math.log10(z.Q0 / s.Ks), dq = demo.on ? 3 : (function(m){ return m <= 2.8 ? 3 : m <= 5.7 ? 6 : 9; })(Math.abs(lq)), gL = 28, gR = W - 28, gy = y0 + 111, xk = (gL + gR) / 2, pas = dq / 3, PT = ["10", "100", "1 000", "10^{4}", "10^{5}", "10^{6}", "10^{7}", "10^{8}", "10^{9}"]; function XQ(l){ return xk + D.clamp(l, -dq, dq) / dq * (gR - gL) / 2; }
      D.raw(ctx, function(){ ctx.save(); D.rr(ctx, gL, gy - 8, gR - gL, 16, 8); ctx.clip(); ctx.fillStyle = dk ? "#1f4a3c" : "#cfe9dd"; ctx.fillRect(gL, gy - 8, xk - gL, 16); ctx.fillStyle = dk ? "#5a2a2c" : "#f6d3cf"; ctx.fillRect(xk, gy - 8, gR - xk, 16); ctx.restore(); });
      var qN = g > 0 ? C.Q(s, z.a - s.x * z.x * g, z.b - s.y * z.x * g) : z.Q, xq = XQ(fini && z.x ? 0 : Math.log10(qN / s.Ks)), xm = XQ(lq);
      for (i = -3; i <= 3; i++) if (i){ D.line(ctx, [[xk + i * (gR - gL) / 6, gy + 9], [xk + i * (gR - gL) / 6, gy + 13]], D.MUT, 1.3); if (!mob || Math.abs(i) !== 2) D.T(ctx, (i < 0 ? "÷ " : "× ") + PT[Math.abs(i) * pas - 1], Math.abs(i) === 3 ? (i < 0 ? 24 : W - 24) : xk + i * (gR - gL) / 6, gy + 22, {s: 12.2, w: 700, c: D.MUT, a: Math.abs(i) < 3 ? "center" : i < 0 ? "left" : "right"}); }
      D.line(ctx, [[xk, gy - 12], [xk, gy + 13]], D.INK, 2.6); D.T(ctx, "K_{s}", xk, gy + 23, {s: 15, w: 800});
      /* mots des deux zones, écrits là où aucun repère ne passe */
      var occ = [], fl = []; if (vu && g > 0) fl.push([xq, xm]); if (vu && demo.on && st.faux > 0) fl.push([xq, XQ(l0)]);
       if (vu) occ.push(xq); if (vu && g > 0) occ.push(xm); if (st.faux > 0 && demo.on) occ.push(XQ(l0));
      [["limpide", gL + 10, xk - 6, D.GREEN], ["précipité", xk + 6, gR - 10, D.RED]].forEach(function(q){ var w = D.tw(ctx, q[0], 13, 800), P = [q[1] - 4].concat(occ.filter(function(o){ return o > q[1] - 8 && o < q[2] + 8; }).sort(function(a, b){ return a - b; }), [q[2] + 4]), j, be = 0, bx = 0; for (j = 1; j < P.length; j++) if (P[j] - P[j - 1] > be && !fl.some(function(f){ var o = (P[j] + P[j - 1]) / 2; return o > f[0] && o < f[1]; })){ be = P[j] - P[j - 1]; bx = (P[j] + P[j - 1]) / 2; } if (be >= w + 24 || be >= w + 10 && !occ.length) D.T(ctx, q[0], bx, gy + 0.5, {s: 13, w: 800, c: q[3]}); });
      if (demo.on && st.faux > 0 && !(vu && t > 24.4)){ ctx.save(); ctx.globalAlpha = st.faux; var x3 = XQ(l0); D.raw(ctx, function(){ D.disc(ctx, x3, gy, 7, dk ? D.N.card : "#ffffff"); }); ctx.save(); ctx.setLineDash([3, 3]); ctx.strokeStyle = D.RED; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.arc(x3, gy, 7, 0, 6.2832); ctx.stroke(); ctx.restore(); D.T(ctx, "sans la dilution", x3 + 10, gy - 19, {s: 12.6, w: 800, c: D.RED, a: "left"}); ctx.restore(); if (vu) D.arrow(ctx, x3 - 9, gy, xq + 10, gy, D.GREEN, 2.2, 8); }
      if (vu){ if (g > 0 && xm - xq > 18){ ctx.strokeStyle = D.RED; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.arc(xm, gy, 6.5, 0, 6.2832); ctx.stroke(); D.arrow(ctx, xm - 8, gy, xq + 10, gy, D.RED, 2.2, 8); if (xm - xq > 46) D.T(ctx, "au mélange", Math.min(xm, W - 24 - D.tw(ctx, "au mélange", 12.6, 700) / 2), gy - 19, {s: 12.6, w: 700, c: D.RED}); }
        var cq = fini && z.x ? D.GREEN : z.x ? D.RED : D.GREEN; D.disc(ctx, xq, gy, 7.5, cq); D.raw(ctx, function(){ ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(xq, gy, 7.5, 0, 6.2832); ctx.stroke(); }); D.T(ctx, "Q_{r}", D.clamp(xq, gL + 4, gR - 4), gy - 20, {s: 16, w: 800, c: cq, halo: true}); }
      V.end();
      /* ---- cases et note : jamais en avance sur l'image ---- */
      C.lab(ro, 0, "[" + s.cat + "] après mélange"); C.lab(ro, 1, "[" + s.an + "] après mélange"); C.lab(ro, 3, s.n + " solide formé"); ro.set(0, vu ? C.htm(C.sx(z.a)) + " mol/L" : "?"); ro.set(1, vu ? C.htm(C.sx(z.b)) + " mol/L" : "?"); ro.set(2, vu ? C.htm(C.sci(z.Q, 2)) : "?"); ro.set(3, !vu || z.x && !fini ? "?" : z.x ? C.mg(z.mg) : "aucun");
      var ksh = "K<sub>s</sub> = " + C.htm(C.sci(s.Ks, 2)), nn = C.htm(s.n), qh = C.htm("Q_{r} = " + C.sci(z.Q, 2)), fin = " Billes et dépôt : schéma, pas à l'échelle.";
      if (!vu) nt("À 25 °C, " + ksh + " pour " + nn + ". Écris Q<sub>r</sub> = " + C.htm(C.ks(s)) + " (concentrations en mol/L), avec les valeurs après mélange." + fin);
      else if (!z.x) nt(z.Q0 > s.Ks ? "Avec les concentrations de départ, tu aurais trouvé " + C.htm(C.sci(z.Q0, 2)) + " &gt; K<sub>s</sub> et annoncé un précipité, à tort. Après mélange, " + qh + " &lt; " + ksh + " : tout reste dissous." : qh + " &lt; " + ksh + " : tous les ions restent dissous, la solution est limpide.", z.Q0 > s.Ks ? "warn" : "ok");
      else if (!fini) nt(qh + " &gt; " + ksh + " : " + nn + " précipite. Il consomme des ions, donc Q<sub>r</sub> diminue jusqu'à K<sub>s</sub>.", "warn");
      else nt("À l'équilibre, il reste " + C.htm("[" + s.cat + "] = " + C.sg(z.a - s.x * z.x, 2)) + " mol/L et " + C.htm("[" + s.an + "] = " + C.sg(z.b - s.y * z.x, 2)) + " mol/L : Q<sub>r</sub> est revenu à " + ksh + "." + (z.mg < 1 ? " Moins de 1 mg de solide dans 100 mL : en vrai, tu verrais surtout un léger trouble." : "") + fin, "ok");
    }
    drive(0); k.draw(render);
    k.loop(function(){ var dt = tick(); st.dt = Math.min(dt, 0.1); st.T += dt;
      if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; st.cas = 0; } drive(demo.t); } else if (st.play){ st.r += dt; if (st.r >= RE){ st.r = RE; st.play = false; } }
      render(); }).play();
  }
});
})();
/* </v8 c6-c06-melange> */

var COM = [
  {sel: 0, nom: "AgCl + NaCl (ion Cl⁻)"}, {sel: 1, nom: "BaSO₄ + Na₂SO₄ (ion SO₄²⁻)"}, {sel: 2, nom: "PbI₂ + KI (ion I⁻)"}, {sel: 3, nom: "CaF₂ + NaF (ion F⁻)"}
];
/* <v8 c6-c06-ion-commun> */
(function(){
var D = SFA.LX8;
var C = SFA.PREC8;   /* aides posées avec « c6-c06-melange », en tête de ce fichier */
/* par sel : ion ajouté, sel apporteur, c max (mol/L) après 20 gouttes de 0,05 mL dans 100 mL, unité du graphe */
var IC = {
  PbI2:{add:"KI", cg:1, cmax:0.01, u:1e-3, un:"mmol/L", ym:1.5, yt:[0, 0.5, 1], xt:[0, 2, 4, 6, 8, 10], d:2},
  AgCl:{add:"NaCl", cg:0.01, cmax:1e-4, u:1e-6, un:"µmol/L", ym:15, yt:[0, 5, 10], xt:[0, 20, 40, 60, 80, 100], d:1},
  BaSO4:{add:"Na_{2}SO_{4}", cg:0.01, cmax:1e-4, u:1e-6, un:"µmol/L", ym:12, yt:[0, 4, 8], xt:[0, 20, 40, 60, 80, 100], d:1},
  CaF2:{add:"NaF", cg:0.2, cmax:2e-3, u:1e-3, un:"mmol/L", ym:0.24, yt:[0, 0.08, 0.16], xt:[0, 0.4, 0.8, 1.2, 1.6, 2], d:3}
}, NG = 20;
/* solubilité s (mol/L) avec une concentration c de l'anion déjà présente : s·(y·s + c)^y = K_s */
function solc(s, c){ var lo = 0, hi = C.sol(s) * 1.0001, m, i; for (i = 0; i < 80; i++){ m = (lo + hi) / 2; if (m * Math.pow(s.y * m + c, s.y) > s.Ks) hi = m; else lo = m; } return (lo + hi) / 2; }
SFA.sim({
  id: "c6-c06-ion-commun", ch: "c06", tag: "Expérience",
  titre: "L'effet d'ion commun : le dépôt grossit",
  resume: "Une solution saturée et son dépôt. On ajoute un ion que le sel contient déjà : le dépôt grossit, la solubilité chute.",
  but: "Clique sur la poire du compte-gouttes pour ajouter des ions I⁻, ou glisse le point le long de la courbe. Regarde le dépôt et la quantité d'ions Pb²⁺ encore dissous. Essaie aussi un autre sel.",
  aRetenir: "Si la solution contient déjà un des ions du sel, le sel est moins soluble : l'équilibre de dissolution évolue dans le sens inverse, du solide se forme. K<sub>s</sub>, lui, ne change pas. Pour PbI₂ avec 0,010 mol/L d'I⁻ ajouté, la solubilité est divisée par 14. Pour AgCl, s ≈ K<sub>s</sub>/c quand la concentration c de Cl⁻ ajouté est grande devant s.",
  piege: "K<sub>s</sub> ne dépend que de la température : c'est la solubilité s qui change, pas K<sub>s</sub>. Et l'effet n'est pas sans limite : avec beaucoup d'I⁻ ou de Cl⁻, il se forme des ions complexes (PbI₃⁻, AgCl₂⁻) et une partie du solide se redissout. Ce modèle les néglige : il donne la tendance, pas la valeur exacte.",
  build: function(k, S){
    var VH = 616, c = k.canvas(VH, {studio: true}), V = D.view(c, VH), tick = D.clock(), G = {}, TF = 24.5, KEY = ["PbI2", "AgCl", "BaSO4", "CaF2"], T1 = 2, T2 = 7.4;
    var st = {ce: 0, T: 0, dt: 0, P: {}, fl: 0, gt: [], drag: false, dc: 0};
    var se = k.select("Sel saturé et ion ajouté", KEY.map(function(q){ var s = C.SEL[q]; return [q, C.brut(s.n + " + " + IC[q].add + " (ion " + s.an + ")")]; }), "PbI2", function(){ demo.stop(); st.P = {}; st.ce = sl.value * dg(); });
    var sl = k.slider("Gouttes ajoutées", 0, NG, 1, 0, "", function(){ demo.stop(); });
    k.button("+ 1 goutte", goutte, true); k.button("Revenir à l'eau pure", function(){ demo.stop(); sl.set(0); });
    var demo = D.demo(k, function(){ se.set("PbI2"); st.P = {}; st.gt = []; st.ce = 0; drive(0); });
    var ro = k.readouts(["Solubilité dans l'eau pure", "Solubilité avec l'ion ajouté", "Solubilité divisée par", "Dépôt au fond"]), nt = D.note(k);
    function dg(){ return IC[se.value].cmax / NG; }   /* ce qu'apporte une goutte, en mol/L dans le bécher */
    function goutte(){ if (demo.on){ demo.stop(); sl.set(Math.round(st.ce / dg())); } if (sl.value < NG){ sl.set(sl.value + 1); st.gt.push(0); } }
    function drive(t){ var u = D.u(t, T1, T2); st.ce = u * IC.PbI2.cmax; sl.set(Math.round(u * NG)); }
    c.pointer(function(type, q){ var p = V.pt(q), po = G.bx && Math.hypot(p.x - G.bx, p.y - G.by) < 34, gr = G.a && p.x > G.a.L - 14 && p.x < G.a.R + 14 && p.y > G.a.T - 16 && p.y < G.a.B + 20;
      if (type === "move"){ c.cv.style.cursor = po ? "pointer" : gr ? "ew-resize" : "default"; return; }
      if (type === "down"){ if (po) goutte(); else if (gr) st.drag = true; }
      if (st.drag && type !== "up"){ demo.stop(); sl.set(Math.round(D.clamp(G.a.ix(p.x) / (IC[se.value].cmax / IC[se.value].u), 0, 1) * NG)); }
      if (type === "up") st.drag = false; render(); });
    function titre(z, t){ var s = z.s, I = z.I, un = " " + I.un, fo = C.fois(z.s0 / z.sc);
      if (demo.on) return D.titre(t, [[0, "Le dépôt va-t-il grossir ?", ["PbI_{2} au fond d'une solution saturée ; on ajoute des I^{−}", "solution saturée de PbI_{2} : on ajoute des I^{−}"]], [T1, "On ajoute des ions I^{−}", ["goutte à goutte, avec une solution de KI"]],
        [4.4, [["Du solide se reforme", D.OTX]], ["les I^{−} ajoutés font précipiter des Pb^{2+} dissous", "les Pb^{2+} dissous précipitent"]], [T2 + 0.6, [["Dépôt : " + z.m0t + " → " + z.mt, D.OTX]], ["la réaction a évolué dans le sens inverse de la dissolution", "évolution dans le sens inverse de la dissolution"]],
        [11.6, [["Solubilité divisée par " + fo, D.BLUE]], ["Pb^{2+} dissous : " + z.st0 + " → " + z.st + un]], [15.8, [["K_{s} n'a pas changé", D.GREEN]], ["avant comme après, [Pb^{2+}]·[I^{−}]^{2} = " + C.sci(s.Ks, 2), "[Pb^{2+}]·[I^{−}]^{2} = " + C.sci(s.Ks, 2) + " avant et après"]], [20, "Ion commun : sel moins soluble", ["I^{−} vient de KI et de PbI_{2} : c'est l'ion commun"]]]);
      if (z.n === 0) return [0, [["Solubilité : " + z.st0 + un]], ["eau pure, solution saturée ; clique sur la poire", "clique sur la poire du compte-gouttes"]];
      return [0, [["Solubilité divisée par " + fo, D.BLUE]], [z.st + un + " au lieu de " + z.st0 + un + " dans l'eau pure", z.st + " au lieu de " + z.st0 + un]]; }
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), s = C.SEL[se.value], I = IC[se.value], on = demo.on, t = demo.t, i, z = {s: s, I: I}, b1 = dk ? D.BLUE : "#1f58a5";
      /* st.ce suit les gouttes ; l'image, les cases et le graphe lisent tous st.ce */
      z.n = Math.round(st.ce / dg()); z.cn = z.n * dg(); z.s0 = C.sol(s); z.sc = solc(s, st.ce); z.m0 = z.s0 * 0.1 * s.M * 1000; z.m = z.m0 + (z.s0 - z.sc) * 0.1 * s.M * 1000; z.st0 = D.fx(z.s0 / I.u, I.d); z.st = D.fx(z.sc / I.u, z.sc / I.u < 0.01 ? 4 : z.sc / I.u < 0.1 ? 3 : I.d);
      z.m0t = C.mg(z.m0); z.mt = C.mg(z.m); var h = titre(z, t), q1 = on && t >= T1 && t < T2 + 0.6, q2 = on && t >= T1 && t < 11.6;
      D.head(ctx, W, h[1], h[2]); C.out(sl, "<b>" + z.n + "</b> <i>goutte" + (z.n > 1 ? "s" : "") + "</i>");
      /* ---- bécher, dépôt, compte-gouttes ---- */
      D.card(ctx, 10, 90, W - 20, 342); var bw = mob ? 184 : Math.min(290, W * 0.5), bh = 176, bx = mob ? 24 : 40, by = 196, yb = by + bh, yL = by + 26, cx = bx + bw * 0.5, E = dk ? "#8a97aa" : "#5b6e86", bl = s.cn === "blanc";
      C.fond(ctx, bx, by, bw, yb, yL, st.fl > 0.01 ? [D.rgba(bl ? "#ffffff" : s.col, (bl ? 0.55 : 0.28) * st.fl)] : []);
      /* hauteur du dépôt proportionnelle à sa masse */
      var H0 = 25, hh = H0 * z.m / z.m0, ys = yb - 4, rb = mob ? 6.6 : 7.4;
      if (st.fl > 0.01) D.raw(ctx, function(){ for (i = 0; i < 46; i++){ var ph = (st.T * (0.2 + 0.12 * C.hs(i, 4)) + C.hs(i, 5)) % 1, fx = bx + 10 + C.hs(i, 6) * (bw - 20) + Math.sin(st.T * 1.3 + i) * 4; ctx.globalAlpha = st.fl * Math.min(1, 6 * ph, 8 * (1 - ph)); C.flake(ctx, fx, yL + 12 + ph * (ys - hh * 0.8 - yL - 14), 3 + 1.6 * C.hs(i, 7), s.col, st.T * 2.4 + i); } ctx.globalAlpha = 1; });
      C.heap(ctx, bx + 4, bx + bw - 4, ys, hh, s.col, 7, 0.55);
      if (hh > H0 * 1.06 && !(on && t < T1)) D.raw(ctx, function(){ var y1 = ys - H0 * 0.94; D.line(ctx, [[bx + 8, y1 + 9], [bx + bw * 0.27, y1 + 2], [bx + bw * 0.73, y1 + 2], [bx + bw - 8, y1 + 9]], bl ? "rgba(70,90,115,.75)" : "rgba(110,75,0,.75)", 1.6, [4, 4]); });
      /* ions : 7 Pb²⁺ dissous au départ ; tout le reste à la même échelle */
      var N0 = 7, nf = Math.max(1, N0 * z.sc / z.s0), na = N0 * st.ce / z.s0, L = [], old = st.P, neu = {}, kr = 1 - Math.exp(-4 * st.dt);
      function ion(id, j, f, col, tx, sd, neuf){ if (f <= 0.02) return; var x = bx + rb + 6 + ((j * 0.7549 + sd) % 1) * (bw - 2 * rb - 12) + Math.sin(st.T * 0.9 + j * 2.1 + sd * 9) * 4, y = yL + rb + 9 + ((j * 0.5698 + sd * 1.3) % 1) * (ys - hh - yL - 2 * rb - 14) + Math.cos(st.T * 0.8 + j * 1.7 + sd * 5) * 4, q = old[id]; if (!neuf && f < 1) y = D.lerp(ys - hh * 0.6, y, D.ease(f)); L.push({id: id, x: q ? D.lerp(q[0], x, kr) : neuf && st.dt ? cx : x, y: q ? D.lerp(q[1], y, kr) : neuf && st.dt ? yL + 10 : y, m: 1, a: neuf ? Math.min(1, f * 2) : D.u(f, 0.1, 0.6), col: col, t: tx}); }
      for (i = 0; i < N0; i++) ion("a" + i, i, D.clamp(nf - i, 0, 1), C.CAT, s.qc, 0.13); for (i = 0; i < N0 * s.y; i++) ion("b" + i, i, D.clamp(nf - Math.floor(i / s.y), 0, 1), C.ANI, s.qa, 0.41); for (i = 0; i < Math.ceil(na - 0.01); i++) ion("c" + i, i, D.clamp(na - i, 0, 1), C.ANI, s.qa, 0.77, 1);
      C.sep(L, 2 * rb + 1.6, 4, function(e){ e.x = D.clamp(e.x, bx + rb + 4, bx + bw - rb - 4); e.y = D.clamp(e.y, yL + rb + 8, ys - rb - (e.a < 0.9 ? 0 : hh * 0.86)); });
      L.sort(function(a, b){ return (a.col === C.CAT) - (b.col === C.CAT); }).forEach(function(e){ neu[e.id] = [e.x, e.y]; ctx.save(); ctx.globalAlpha = e.a; if (e.col === C.CAT) D.raw(ctx, function(){ D.disc(ctx, e.x, e.y, rb + 2.4, "rgba(255,255,255,.75)"); }); C.ball(ctx, e.x, e.y, e.col === C.CAT ? rb + 1 : rb, e.col, e.t); ctx.restore(); }); st.P = neu;
      C.verre(ctx, bx, by, bw, yb);
      /* compte-gouttes : poire, tube, pointe au-dessus du liquide ; la poire se pince à chaque goutte */
      var gx = cx, tp = 190, pn = on ? (t > T1 && t < T2 ? 0.5 + 0.5 * Math.sin(t * 12) : 0) : st.gt.length ? 1 - D.u(st.gt[st.gt.length - 1], 0, 0.3) : 0, rw = 13 - 3.5 * pn; G.bx = gx; G.by = 114;
      D.raw(ctx, function(){ ctx.beginPath(); ctx.moveTo(gx - 6, 134); ctx.lineTo(gx - 6, 170); ctx.lineTo(gx - 2.2, 180); ctx.lineTo(gx - 1.8, tp); ctx.lineTo(gx + 1.8, tp); ctx.lineTo(gx + 2.2, 180); ctx.lineTo(gx + 6, 170); ctx.lineTo(gx + 6, 134); ctx.closePath(); ctx.fillStyle = dk ? "rgba(170,200,240,.18)" : "rgba(244,248,252,.95)"; ctx.fill(); ctx.save(); ctx.clip(); ctx.fillStyle = dk ? "rgba(224,150,80,.5)" : "rgba(224,150,80,.4)"; ctx.fillRect(gx - 8, 143 + 22 * st.ce / I.cmax, 16, 60); ctx.restore(); ctx.strokeStyle = E; ctx.lineWidth = 1.6; ctx.stroke();
        ctx.beginPath(); ctx.moveTo(gx - 7, 137); ctx.lineTo(gx - 7, 131); ctx.bezierCurveTo(gx - rw - 3, 126, gx - rw - 1, 98, gx, 97); ctx.bezierCurveTo(gx + rw + 1, 98, gx + rw + 3, 126, gx + 7, 131); ctx.lineTo(gx + 7, 137); ctx.closePath(); ctx.fillStyle = D.lin(ctx, gx - 13, 0, gx + 13, 0, [[0, "#b5402f"], [0.35, "#e0705c"], [1, "#8e2c1f"]]); ctx.fill();
        ctx.fillStyle = dk ? "#e0a066" : "#d98f4c"; (on ? (t > T1 - 0.35 && t < T2 ? [0, 0.5].map(function(q){ return ((t * 2 + q) % 1) * 0.42; }) : []) : st.gt).forEach(function(a){ var f = a / 0.42; if (f > 1) return; var y = D.lerp(tp + 3, yL - 2, f * f); ctx.beginPath(); ctx.moveTo(gx, y - 7); ctx.quadraticCurveTo(gx + 4.6, y, gx, y + 3.6); ctx.quadraticCurveTo(gx - 4.6, y, gx, y - 7); ctx.fill(); }); });
      if (!on && z.n < NG) D.appel(ctx, gx, 114, 20, D.RED, st.T);
      /* textes de la scène */
      var tx = gx + 31, rx = bx + bw + 16, tw = W - 22 - rx; D.fit(ctx, ["solution de " + I.add + " à " + C.sg(I.cg, 2) + " mol/L", I.add + " à " + C.sg(I.cg, 2) + " mol/L", I.add], tx, 112, W - 24 - tx, {s: 14.5, w: 800, c: D.OTX, a: "left"});
      D.fit(ctx, z.n ? [z.n + (z.n > 1 ? " gouttes" : " goutte") + " : + " + C.sg(z.cn / I.u, 2) + " " + I.un + " de " + s.an, "+ " + C.sg(z.cn / I.u, 2) + " " + I.un + " de " + s.an, "+ " + C.sg(z.cn / I.u, 2) + " " + I.un] : ["aucune goutte versée"], tx, 132, W - 24 - tx, {s: 14, w: 700, a: "left"});
      function leg(y, yy, xi, a, b, d, col){ D.line(ctx, [[xi, yy], [rx - 2, y + 9]], dk ? "rgba(200,215,235,.5)" : "rgba(19,35,58,.4)", 1.3, [3, 3]); D.disc(ctx, xi, yy, 2.6, dk ? "#c4d2e6" : "#4a5d76"); D.fit(ctx, [a], rx + 2, y, tw, {s: 14, w: 700, c: D.MUT, a: "left"}); D.fit(ctx, [b], rx + 2, y + 22, tw, {s: mob ? 19 : 22, w: 800, c: col, a: "left"}); D.fit(ctx, d, rx + 2, y + 42, tw, {s: 13.5, w: 700, c: col, a: "left"}); }
      leg(216, 250, bx + bw - 1, s.cat + " dissous", q2 ? "?" : z.st, [I.un], b1); leg(306, ys - 12, bx + bw - 14, "dépôt", q1 ? "?" : z.mt, [q1 || !z.n ? (z.n ? "" : "au départ") : "+ " + (z.m >= 10 ? D.fx(D.fx(z.m, 0) - D.fx(z.m0, 0), 0) + " mg" : C.mg(z.m - z.m0))], D.OTX);
      /* équation, puis produit des concentrations */
      var y2 = s.y > 1 ? "2 " : "", L1 = [[s.n + "(s)  ", D.OTX], ["⇌", D.INK], ["  " + s.cat, b1], [" + ", D.INK], [y2 + s.an, D.OTX]], fz = mob ? 15 : 16.5, w1 = D.segW(ctx, L1, fz), inv = z.n > 0 && !(on && t < T2 + 0.6), xE = mob ? 24 : 40; D.seg(ctx, L1, xE, 392, fz, "left");
      if (inv){ var xa = xE + w1 + (mob ? 74 : 104); if (xa < W - 60){ D.arrow(ctx, xE + w1 + (mob ? 46 : 60), 392, xE + w1 + 14, 392, D.RED, 2.6, 10); D.fit(ctx, ["évolution en sens inverse", "sens inverse"], xE + w1 + (mob ? 52 : 68), 392, W - 24 - xE - w1 - (mob ? 52 : 68), {s: 13.5, w: 800, c: D.RED, a: "left"}); } }
      var aP = z.sc, aX = s.y * z.sc + st.ce; if (!on || t < T1 || t >= 15.8) D.fit(ctx, [C.ks(s) + " = " + C.sg(aP, 3) + " × " + (s.y > 1 ? "(" + C.sg(aX, 3) + ")^{2}" : C.sg(aX, 3)) + " = " + C.sci(s.Ks, 2) + " = K_{s}", C.ks(s) + " = " + C.sci(s.Ks, 2) + " = K_{s}"], xE, 415, W - xE - 24, {s: mob ? 13.5 : 14.5, w: 800, c: D.GREEN, a: "left"}); else D.fit(ctx, [C.ks(s) + " = ?"], xE, 415, W - 60, {s: mob ? 13.5 : 14.5, w: 800, c: D.MUT, a: "left"});
      /* ---- graphe s(c) : tracé au fil des gouttes ---- */
      var y0 = 440; D.card(ctx, 10, y0, W - 20, VH - y0 - 10); D.fit(ctx, ["solubilité s de " + s.n + " (" + I.un + ")"], 24, y0 + 16, W * 0.62, {s: 13.5, w: 800, c: b1, a: "left"});
      var mx = I.cmax / I.u, a = G.a = D.plot(ctx, {L: 58, R: W - 30, T: y0 + 36, B: VH - 48, x0: 0, x1: mx, y0: 0, y1: I.ym, xt: I.xt.map(function(q){ return [q, D.nz(q, 1)]; }), yt: I.yt.map(function(q){ return [q, D.nz(q, 2)]; })});
      D.fit(ctx, [s.an + " ajouté (" + I.un + ")"], a.R, VH - 21, W * 0.7, {s: 13, w: 800, c: D.OTX, a: "right"});
      var ys0 = a.Y(z.s0 / I.u), P = [], ch = on && t < T2 ? st.ce : I.cmax; D.line(ctx, [[a.L, ys0], [a.R, ys0]], D.MUT, 1.4, [5, 5]); D.T(ctx, "dans l'eau pure : " + z.st0, a.R, ys0 - 9, {s: 12.8, w: 700, c: D.MUT, a: "right", halo: true});
      for (i = 0; i <= 60; i++){ var ci = ch * i / 60; P.push([a.X(ci / I.u), a.Y(solc(s, ci) / I.u)]); } if (ch > 0) D.line(ctx, P, dk ? D.BLUE : "#2f6fc4", 3.4);
      var pX = a.X(st.ce / I.u), pY = a.Y(z.sc / I.u); if (st.ce > 0 && !q2) D.line(ctx, [[pX, ys0], [pX, pY]], D.RED, 1.6, [4, 4]); if (st.ce > 0 && !q2 && z.n > 4) D.T(ctx, "÷ " + C.fois(z.s0 / z.sc), pX + (st.ce < 0.55 * I.cmax ? 9 : -9), (ys0 + pY) / 2 + 2, {s: 17, w: 800, c: D.RED, a: st.ce < 0.55 * I.cmax ? "left" : "right", halo: true});
      D.dot(ctx, pX, pY, D.RED, 7); if (!on && !st.drag) D.appel(ctx, pX, pY, 9, D.RED, st.T);
      V.end();
      ro.set(0, z.st0 + " " + I.un); ro.set(1, q2 ? "?" : z.st + " " + I.un); ro.set(2, q2 ? "?" : z.n ? C.fois(z.s0 / z.sc) : "1"); ro.set(3, q1 ? "?" : z.mt);
      var fin = " Volume des gouttes négligé (1 mL au plus, dans 100 mL).", nn = C.htm(s.n), an = C.htm(s.an);
      if (q2) nt("Solution saturée à 25 °C, 100 mL, avec au départ autant de " + nn + " au fond que dissous (valeur d'exemple). Chaque goutte de " + C.htm(I.add) + " apporte des ions " + an + "." + fin);
      else if (!z.n) nt("Solution saturée à 25 °C : autant de " + nn + " au fond que dissous (valeur d'exemple). Que va faire le dépôt si tu ajoutes des ions " + an + " ?");
      else nt("Avec " + C.htm(C.sg(z.cn, 2)) + " mol/L d'ion " + an + " ajouté, la solubilité passe de " + C.htm(C.sci(z.s0, 3)) + " à " + C.htm(C.sci(z.sc, 3)) + " mol/L. K<sub>s</sub> = " + C.htm(C.sci(s.Ks, 2)) + " n'a pas changé." + (z.m - z.m0 < 1 ? " Le dépôt ne gagne que " + C.mg(z.m - z.m0) + " : invisible à l'œil, le dessin l'agrandit." : "") + fin, "ok");
    }
    drive(0); k.draw(render);
    k.loop(function(){ var dt = tick(), v0 = st.ce, e, tg; st.dt = Math.min(dt, 0.1); st.T += dt;
      if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; st.P = {}; st.ce = 0; } drive(demo.t); st.fl = D.u(demo.t, T1 + 0.3, T1 + 1) * (1 - D.u(demo.t, T2, T2 + 1.2)); st.gt = []; }
      else { st.gt = st.gt.map(function(a){ return a + dt; }).filter(function(a){ return a < 0.6; }); tg = Math.max(0, sl.value - st.gt.filter(function(a){ return a < 0.42; }).length) * dg(); e = tg - st.ce; st.ce = Math.abs(e) < dg() * 0.02 ? tg : st.ce + e * Math.min(1, dt * 5); st.fl = st.ce > v0 + 1e-12 ? Math.min(1, st.fl + dt * 4) : Math.max(0, st.fl - dt * 0.9); }
      render(); }).play();
  }
});
})();
/* </v8 c6-c06-ion-commun> */

var KS1 = 1.8e-10, KS2 = 1.1e-12;
/* <v8 c6-c06-selective> */
(function(){
var D = SFA.LX8;
var C = SFA.PREC8;   /* aides posées avec « c6-c06-melange », en tête de ce fichier */
/* deux mélanges de 50,0 mL. ion 1 : précipite le premier ; ion 2 : le second. x = nombre d'Ag⁺ par anion dans le solide ; col = couleur réelle du précipité */
var MIX = {
  mohr:{t:"Cl^{−} et CrO_{4}^{2−}", c2:0.005, i1:{n:"Cl^{−}", q:"−", b:"#2b8f57", s:"AgCl", K:1.8e-10, x:1, M:143.5, col:"#eef1f5", tr:"#5b6e86", cn:"blanc"}, i2:{n:"CrO_{4}^{2−}", q:"2−", b:"#b86b00", s:"Ag_{2}CrO_{4}", K:1.1e-12, x:2, M:332, col:"#a8402b", tr:"#a8402b", cn:"rouge brique"}, e0:-9, e1:-2, ti:[-8, -6, -4, -2]},
  agi:{t:"I^{−} et Cl^{−}", c2:0.010, i1:{n:"I^{−}", q:"−", b:"#7b3fa8", s:"AgI", K:8.5e-17, x:1, M:234.8, col:"#efe08a", tr:"#9a7a00", cn:"jaune pâle"}, i2:{n:"Cl^{−}", q:"−", b:"#2b8f57", s:"AgCl", K:1.8e-10, x:1, M:143.5, col:"#eef1f5", tr:"#5b6e86", cn:"blanc"}, e0:-16, e1:-2, ti:[-14, -10, -6, -2]}
}, V0 = 50, CT = 0.1, VM = 12;
/* état d'équilibre après v mL : quantités en mmol, concentrations en mol/L (mmol/mL) */
function etat(m, n1, n2, v){ var V = V0 + v, na = CT * v, lo = Math.log(1e-20), hi = 0, i, a, s1, s2; function so(i, n, a){ return Math.max(0, n - i.K * V / Math.pow(a, i.x)); }
  if (v <= 0) return {a: 0, s1: 0, s2: 0, c1: n1 / V, c2: n2 / V, V: V};
  for (i = 0; i < 90; i++){ a = Math.exp((lo + hi) / 2); if (a * V + so(m.i1, n1, a) * m.i1.x + so(m.i2, n2, a) * m.i2.x > na) hi = Math.log(a); else lo = Math.log(a); }
  s1 = so(m.i1, n1, a); s2 = so(m.i2, n2, a); return {a: a, s1: s1, s2: s2, c1: (n1 - s1) / V, c2: (n2 - s2) / V, V: V}; }
SFA.sim({
  id: "c6-c06-selective", ch: "c06", tag: "Expérience",
  titre: "Précipitation sélective : le blanc d'abord, le rouge ensuite",
  resume: "Deux ions dans le même bécher, un seul réactif : AgCl blanc tombe en premier, Ag₂CrO₄ rouge attend la fin des ions Cl⁻.",
  but: "Ouvre le robinet de la burette (clique dessus) ou glisse le point du graphe : les ions Ag⁺ arrivent dans le mélange. Repère quel solide se forme le premier, et à quel volume le second apparaît.",
  aRetenir: "Un solide se forme quand Q<sub>r</sub> dépasse K<sub>s</sub>. Si on ajoute peu à peu des ions Ag⁺, le premier à précipiter est celui qui en demande le moins : AgCl dès [Ag⁺] = K<sub>s</sub>/[Cl⁻] ≈ 1,8·10⁻⁸ mol/L, Ag₂CrO₄ seulement à 1,5·10⁻⁵ mol/L environ. Quand le rouge apparaît, presque tous les ions Cl⁻ ont précipité : c'est le principe du titrage de Mohr.",
  piege: "Ne compare pas seulement les K<sub>s</sub> : AgCl a un K<sub>s</sub> plus grand que Ag₂CrO₄ (1,8·10⁻¹⁰ contre 1,1·10⁻¹²), et pourtant il précipite en premier. Ce qui compte, c'est la concentration [Ag⁺] à atteindre. Elle dépend aussi des exposants et des concentrations de départ.",
  build: function(k, S){
    var VH = 616, c = k.canvas(VH, {studio: true}), V = D.view(c, VH), tick = D.clock(), G = {}, TF = 26.5;
    var st = {v: 0, T: 0, dt: 0, P: {}, f1: 0, f2: 0, open: false, drag: false, l1: 0, l2: 0};
    var mi = k.seg("Ions dans le bécher (50,0 mL)", [["mohr", "Cl⁻ + CrO₄²⁻"], ["agi", "I⁻ + Cl⁻"]], "mohr", function(){ fige(); st.P = {}; });
    var sc = k.slider("Concentration du premier ion", 4, 14, 1, 10, "", function(){ fige(); }), sv = k.slider("Volume de AgNO₃ versé", 0, VM, 0.05, 0, "mL", function(q){ fige(); st.v = q; sv.set(q); });
    var bt = k.button("Ouvrir le robinet", robinet, true); k.button("Vider et recommencer", function(){ fige(); st.v = 0; sv.set(0); st.P = {}; });
    var demo = D.demo(k, function(){ depart(); });
    var ro = k.readouts(["[Ag⁺] en solution", "premier ion restant", "second ion restant", "Solides formés"]), nt = D.note(k);
    function depart(){ mi.set("mohr"); sc.set(10); st.P = {}; st.f1 = st.f2 = 0; st.open = false; drive(0); }
    function fige(){ if (demo.on){ demo.stop(); st.v = Math.round(st.v * 20) / 20; sv.set(st.v); } st.open = false; }
    function robinet(){ var o = st.open; fige(); if (st.v >= VM){ st.v = 0; st.P = {}; } st.open = !o; }
    function drive(t){ st.v = t < 1.6 ? 0 : t < 7.2 ? D.lerp(0, 4.6, (t - 1.6) / 5.6) : t < 8.8 ? D.lerp(4.6, 5, (t - 7.2) / 1.6) : t < 13 ? D.lerp(5, 7.4, (t - 8.8) / 4.2) : t < 18 ? 7.4 : D.lerp(7.4, 10, D.u(t, 18, 21.6)); st.open = t > 1.6 && t < 13 || t > 18 && t < 21.6; sv.set(st.v); }
    c.pointer(function(type, q){ var p = V.pt(q), po = G.bx && Math.abs(p.x - G.bx) < 34 && p.y > 92 && p.y < 190, gr = G.a && p.x > G.a.L - 14 && p.x < G.a.R + 14 && p.y > G.a.T - 16 && p.y < G.a.B + 20;
      if (type === "move"){ c.cv.style.cursor = po ? "pointer" : gr ? "ew-resize" : "default"; return; }
      if (type === "down"){ if (po) robinet(); else if (gr) st.drag = true; }
      if (st.drag && type !== "up"){ fige(); st.v = Math.round(D.clamp(G.a.ix(p.x), 0, VM) * 20) / 20; sv.set(st.v); }
      if (type === "up") st.drag = false; render(); });
    function pct(x){ return x >= 0.995 ? D.fx(100 * x, 0) + "\u00a0%" : x >= 0.0995 ? D.fx(100 * x, 0) + "\u00a0%" : x >= 0.00995 ? D.fx(100 * x, 1) + "\u00a0%" : x >= 1e-4 ? D.fx(C.rd(100 * x, 2), x >= 1e-3 ? 2 : 3) + "\u00a0%" : "moins de 0,01\u00a0%"; }
    function reste(x, maj){ var q = x < 1e-4 ? "il reste " + pct(x) : "il ne reste que " + pct(x); return maj ? "I" + q.slice(1) : q; }
    function foisT(r){ return r < 9.5e5 ? D.fx(r, 0) + " fois" : D.fx(r / 1e6, 0) + (r > 1.5e6 ? " millions de fois" : " million de fois"); }
    function titre(z, t){ var m = z.m, a = m.i1, b = m.i2, e = z.e;
      if (demo.on) return D.titre(t, [[0, "Quel solide tombe en premier ?", ["Cl^{−} et CrO_{4}^{2−} dans le même bécher : on verse Ag^{+}", "Cl^{−} et CrO_{4}^{2−} ensemble : on verse Ag^{+}"]], [2.6, "Le blanc d'abord : AgCl", ["les ions Cl^{−} précipitent, les CrO_{4}^{2−} restent dissous", "les Cl^{−} précipitent, pas les CrO_{4}^{2−}"]],
        [9.4, [["Le rouge arrive à 5,0 mL", D.RED]], ["Ag_{2}CrO_{4} apparaît quand il n'y a presque plus de Cl^{−}", "Ag_{2}CrO_{4} : il n'y a presque plus de Cl^{−}"]], [13.4, "Pourquoi AgCl d'abord ?", ["il lui faut environ " + D.fx(z.rap, 0) + " fois moins d'Ag^{+} en solution", "il demande environ " + D.fx(z.rap, 0) + " fois moins d'Ag^{+}"]],
        [17.6, "K_{s} seul ne suffit pas", ["AgCl a pourtant le plus grand K_{s} : 1,8·10^{−10} contre 1,1·10^{−12}", "K_{s} : 1,8·10^{−10} (AgCl) contre 1,1·10^{−12}"]], [22, [["Rouge = fin des ions Cl^{−}", D.RED]], ["le titrage de Mohr : 5,0 mL versés à l'équivalence", "titrage de Mohr : équivalence à 5,0 mL"]]]);
      if (e.V <= V0) return [0, [["Quel solide en premier ?"]], ["ouvre le robinet : clique dessus, ou glisse le point du graphe", "clique sur le robinet pour verser Ag^{+}"]];
      if (!z.o2) return [0, [["Seul " + a.s + " se forme"]], ["solide " + a.cn + " ; il reste " + pct(z.r1) + " des " + a.n + " en solution", "il reste " + pct(z.r1) + " des " + a.n]];
      if (e.V - V0 > z.ve2 - 0.02) return [0, [["Les deux ont précipité", D.OTX]], ["au-delà de " + D.fx(z.ve2, 1) + " mL, les ions Ag^{+} sont en excès", "maintenant, Ag^{+} est en excès"]];
      return [0, [[b.s + " se forme aussi", b.tr === "#a8402b" ? D.RED : D.OTX]], [reste(z.r1) + " des " + a.n + " en solution", "il reste " + pct(z.r1) + " des " + a.n]]; }
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), m = MIX[mi.value], i1 = m.i1, i2 = m.i2, on = demo.on, t = demo.t, c1 = sc.value / 1000, n1 = c1 * V0, n2 = m.c2 * V0, v = st.v, e = etat(m, n1, n2, v), z = {m: m, e: e}, i;
      z.r1 = 1 - e.s1 / n1; z.r2 = 1 - e.s2 / n2; z.S1 = i1.K / c1; z.S2 = Math.pow(i2.K / m.c2, 1 / i2.x); z.rap = C.rd(z.S2 / z.S1, 1); z.ve1 = n1 * i1.x / CT; z.ve2 = z.ve1 + n2 * i2.x / CT; z.o2 = e.s2 > 1e-6;
      var h = titre(z, t), HK = function(q){ return dk ? D.shade(q, 0.45) : q; }; D.head(ctx, W, h[1], h[2]);
      C.out(sc, "[" + i1.n + "] = " + C.sg(c1, 2) + " <i>mol/L</i>"); C.out(sv, D.fx(v, 2) + " <i>mL</i>"); bt.textContent = st.open && !on ? "Fermer le robinet" : "Ouvrir le robinet";
      /* ---- bécher ---- */
      D.card(ctx, 10, 90, W - 20, 324); var bw = mob ? 186 : Math.min(300, W * 0.52), bx = mob ? 24 : 40, by = 206, yb = 376, yL = yb - 118 * (V0 + v) / V0, cx = bx + bw / 2, E = dk ? "#8a97aa" : "#5b6e86", tn = [];
      if (mi.value === "mohr") tn.push("rgba(246,205,36," + (0.62 * Math.pow(D.clamp(e.c2 / m.c2, 0, 1), 0.6)).toFixed(3) + ")");
      function trou(i, f){ if (f > 0.01) tn.push(i.cn === "blanc" ? "rgba(255,255,255," + (0.5 * f).toFixed(3) + ")" : D.rgba(i.col, 0.45 * f)); } trou(i1, st.f1); trou(i2, st.f2); C.fond(ctx, bx, by, bw, yb, yL, tn);
      /* dépôt en deux couches, épaisseur proportionnelle à la masse */
      var ys = yb - 4, hu = 0.42, h1 = e.s1 * i1.M * hu, h2 = e.s2 * i2.M * hu, hh = h1 + h2, rb = mob ? 8 : 9;
      if (st.f1 + st.f2 > 0.01) D.raw(ctx, function(){ for (i = 0; i < 52; i++){ var q = C.hs(i, 9) < st.f2 / (st.f1 + st.f2) ? i2 : i1, ph = (st.T * (0.2 + 0.12 * C.hs(i, 4)) + C.hs(i, 5)) % 1; ctx.globalAlpha = Math.max(st.f1, st.f2) * Math.min(1, 6 * ph, 8 * (1 - ph)); C.flake(ctx, bx + 10 + C.hs(i, 6) * (bw - 20) + Math.sin(st.T * 1.3 + i) * 4, yL + 12 + ph * (ys - hh * 0.8 - yL - 14), 3 + 1.6 * C.hs(i, 7), q.col, st.T * 2.4 + i); } ctx.globalAlpha = 1; });
      if (h2 > 0.6) C.heap(ctx, bx + 4, bx + bw - 4, ys, hh, i2.col, 7, 0.4); C.heap(ctx, bx + 4, bx + bw - 4, ys, h1, i1.col, 7, 0.4);
      /* ions : 1 bille = 0,05 mmol, pour les trois espèces */
      var L = [], old = st.P, neu = {}, kr = 1 - Math.exp(-4 * st.dt), U = 0.05;
      function ions(id, q, r, col, tx, sd, neuf){ for (var j = 0; j < Math.ceil(q - 0.02); j++){ var f = D.clamp(r - j, 0, 1); if (f <= 0.04) continue; var x = bx + rb + 6 + ((j * 0.7549 + sd) % 1) * (bw - 2 * rb - 12) + Math.sin(st.T * 0.9 + j * 2.1 + sd * 9) * 5, y = yL + rb + 10 + ((j * 0.5698 + sd * 1.3) % 1) * (ys - hh - yL - 2 * rb - 16) + Math.cos(st.T * 0.8 + j * 1.7 + sd * 5) * 5, o = old[id + j]; if (!neuf && f < 1) y = D.lerp(ys - hh * 0.6, y, D.ease(f)); L.push({id: id + j, x: o ? D.lerp(o[0], x, kr) : neuf ? cx : x, y: o ? D.lerp(o[1], y, kr) : neuf ? yL + 12 : y, m: 1, a: neuf ? Math.min(1, f * 2) : D.u(f, 0.04, 0.6), col: col, t: tx}); } }
      ions("a", n1 / U, e.c1 * e.V / U, i1.b, i1.q, 0.13); ions("b", n2 / U, e.c2 * e.V / U, i2.b, i2.q, 0.44); ions("g", e.a * e.V / U, e.a * e.V / U, "#5d7390", "+", 0.79, 1);
      C.sep(L, 2 * rb + 2, 3, function(q){ q.x = D.clamp(q.x, bx + rb + 4, bx + bw - rb - 4); q.y = D.clamp(q.y, yL + rb + 8, ys - rb - (q.a < 0.9 ? 0 : hh * 0.9)); });
      L.forEach(function(q){ neu[q.id] = [q.x, q.y]; ctx.save(); ctx.globalAlpha = q.a; C.ball(ctx, q.x, q.y, rb, q.col, q.t); ctx.restore(); }); st.P = neu; C.verre(ctx, bx, by, bw, yb);
      if (h1 > 14) D.raw(ctx, function(){ D.T(ctx, i1.s + "(s)", cx, ys - h1 * 0.46, {s: 13.5, w: 800, c: "#3c4a5c", halo: "rgba(255,255,255,.85)"}); }); if (h2 > 13) D.raw(ctx, function(){ D.T(ctx, i2.s + "(s)", cx, ys - h1 - h2 * 0.45, {s: 13.5, w: 800, c: i2.cn === "blanc" ? "#3c4a5c" : "#ffffff", halo: i2.cn === "blanc" ? "rgba(255,255,255,.85)" : "rgba(120,40,24,.9)"}); });
      /* burette, dont on voit le bas ; robinet, jet de gouttes */
      var bt1 = 150, tp = 186; G.bx = cx; D.raw(ctx, function(){ ctx.save(); ctx.beginPath(); ctx.rect(10, 91, W - 20, 200); ctx.clip(); ctx.beginPath(); ctx.moveTo(cx - 12, 80); ctx.lineTo(cx - 12, bt1 - 6); ctx.lineTo(cx - 3, bt1 + 2); ctx.lineTo(cx - 3, tp - 6); ctx.lineTo(cx - 1.6, tp); ctx.lineTo(cx + 1.6, tp); ctx.lineTo(cx + 3, tp - 6); ctx.lineTo(cx + 3, bt1 + 2); ctx.lineTo(cx + 12, bt1 - 6); ctx.lineTo(cx + 12, 80); ctx.closePath(); ctx.fillStyle = D.lin(ctx, cx - 12, 0, cx + 12, 0, dk ? [[0, "rgba(140,175,220,.5)"], [0.5, "rgba(120,160,210,.28)"], [1, "rgba(140,175,220,.5)"]] : [[0, "rgba(186,210,234,.95)"], [0.45, "rgba(226,238,249,.95)"], [1, "rgba(176,203,230,.95)"]]); ctx.fill(); ctx.strokeStyle = E; ctx.lineWidth = 1.9; ctx.lineJoin = "round"; ctx.stroke();
        for (i = 0; i < 9; i++) D.line(ctx, [[cx - 11, 95 + i * 6], [cx - (i % 3 ? 5 : 1), 95 + i * 6]], dk ? "rgba(210,225,245,.6)" : "rgba(19,35,58,.5)", 1.1); ctx.restore();
        ctx.fillStyle = D.lin(ctx, 0, 153, 0, 167, [[0, "#5f8fc8"], [1, "#27588f"]]); D.rr(ctx, cx - 9, 153, 18, 14, 4); ctx.fill(); ctx.save(); ctx.translate(cx, 160); if (st.open) ctx.rotate(Math.PI / 2); D.rr(ctx, -19, -3.6, 38, 7.2, 3.6); ctx.fillStyle = dk ? "#9db8dc" : "#1f4b86"; ctx.fill(); ctx.restore();
        if (st.open){ ctx.fillStyle = dk ? "#9cc6f2" : "#6fa3d6"; for (i = 0; i < 2; i++){ var f = (st.T * 2.6 + i / 2) % 1, y = D.lerp(tp + 3, yL - 1, f * f); ctx.beginPath(); ctx.moveTo(cx, y - 7); ctx.quadraticCurveTo(cx + 4.4, y, cx, y + 3.4); ctx.quadraticCurveTo(cx - 4.4, y, cx, y - 7); ctx.fill(); } } });
      if (!on && !st.open) D.appel(ctx, cx, 160, 22, D.BLUE, st.T);
      var tx = cx + 32; D.fit(ctx, ["AgNO_{3} à 0,100 mol/L", "AgNO_{3} 0,100 mol/L"], tx, 110, W - 24 - tx, {s: 14.5, w: 800, c: dk ? D.BLUE : "#1f58a5", a: "left"}); D.fit(ctx, [D.fx(v, 2) + " mL versés"], tx, 133, W - 24 - tx, {s: 18, w: 800, a: "left"});
      /* ---- jauge de [Ag⁺] : les deux seuils ---- */
      var gx = bx + bw + (mob ? 27 : 44), gT = 196, gB = 372, gw = 15; function GY(q){ return gB - (D.clamp(q, m.e0, m.e1) - m.e0) / (m.e1 - m.e0) * (gB - gT); } D.fit(ctx, ["[Ag^{+}] en solution (mol/L)", "[Ag^{+}] (mol/L)"], gx - 12, 170, W - 24 - gx + 12, {s: 14, w: 800, c: D.MUT, a: "left"});
      var la = e.a > 0 ? Math.log10(e.a) : m.e0; D.raw(ctx, function(){ D.rr(ctx, gx - gw / 2, gT, gw, gB - gT, gw / 2); ctx.fillStyle = dk ? "rgba(150,180,230,.14)" : "#e6ecf3"; ctx.fill(); ctx.save(); ctx.clip(); ctx.fillStyle = D.lin(ctx, 0, gT, 0, gB, [[0, "#7f97b5"], [1, "#4c6583"]]); if (e.a > 0) ctx.fillRect(gx - gw / 2, GY(la), gw, gB - GY(la)); ctx.restore(); D.rr(ctx, gx - gw / 2, gT, gw, gB - gT, gw / 2); ctx.strokeStyle = E; ctx.lineWidth = 1.5; ctx.stroke(); });
      var s2v = !on || t > 9.4, s1v = !on || t > 2.6, yS1 = GY(Math.log10(z.S1)), yS2 = GY(Math.log10(z.S2));
      m.ti.forEach(function(q){ var y = GY(q); if (s1v && Math.abs(y - yS1) < 30 || s2v && Math.abs(y - yS2) < 30) return; D.line(ctx, [[gx + gw / 2 + 1, y], [gx + gw / 2 + 5, y]], D.MUT, 1.2); D.T(ctx, "10^{" + String(q).replace("-", "−") + "}", gx + gw / 2 + 9, y + 1, {s: 13.2, w: 600, c: D.MUT, a: "left"}); });
      var lgs = W - 23 - gx - gw / 2 - 10, pre = ["seuil pour ", "seuil "].filter(function(q){ return Math.max(D.tw(ctx, q + i1.s, 13.2, 800), D.tw(ctx, q + i2.s, 13.2, 800)) <= lgs; })[0] || ""; function seuil(y, i, s){ var col = i.tr; D.line(ctx, [[gx - gw / 2 - 5, y], [gx + gw / 2 + 6, y]], col, 3); D.fit(ctx, [pre + i.s], gx + gw / 2 + 10, y - 9, W - 23 - gx - gw / 2 - 10, {s: 13.2, w: 800, c: col, a: "left"}); D.fit(ctx, [C.sci(s, 2) + " mol/L", C.sci(s, 2)], gx + gw / 2 + 10, y + 9, W - 23 - gx - gw / 2 - 10, {s: 13.2, w: 800, c: col, a: "left"}); }
      if (s1v) seuil(yS1, i1, z.S1); if (s2v) seuil(yS2, i2, z.S2);
      /* légende des billes */
      var lx = mob ? 24 : 40; [[i1.b, i1.n], [i2.b, i2.n], ["#5d7390", "Ag^{+}"]].forEach(function(q){ C.ball(ctx, lx + 6, 398, 6, q[0]); lx += 17 + D.T(ctx, q[1], lx + 16, 398, {s: 14, w: 800, a: "left"}) + (mob ? 8 : 12); }); D.fit(ctx, ["1 bille = 0,05 mmol"], W - 23, 398, W - 23 - lx, {s: 12.8, w: 700, c: D.MUT, a: "right"});
      /* ---- graphe : quantité de chaque solide ---- */
      var y0 = 422; D.card(ctx, 10, y0, W - 20, VH - y0 - 10); D.T(ctx, "solide formé (mmol)", 24, y0 + 16, {s: 13.5, w: 800, a: "left"});
      var ym = Math.max(0.5, n1, n2) * 1.32, a = G.a = D.plot(ctx, {L: 58, R: W - 32, T: y0 + 46, B: VH - 48, x0: 0, x1: VM, y0: 0, y1: ym, xt: [0, 2, 4, 6, 8, 10, 12].map(function(q){ return [q, q ? String(q) : null]; }), yt: [0, 0.25, 0.5].map(function(q){ return [q, D.nz(q, 2)]; })}); D.T(ctx, "AgNO_{3} versé (mL)", a.R, VH - 21, {s: 13.6, w: 800, a: "right"});
      function courbe(q, n, d, fin, w, al){ var P = [], j; for (j = 0; j <= 90; j++){ var x = fin * j / 90, u = etat(m, n1, n2, x); P.push([a.X(x), a.Y(u[q])]); } ctx.save(); ctx.globalAlpha = al; D.line(ctx, P, d, w); ctx.restore(); }
      if (!on){ courbe("s1", n1, i1.tr, VM, 2, 0.35); courbe("s2", n2, i2.tr, VM, 2, 0.35); }
      if (v > 0){ if (!on || z.o2) { D.line(ctx, [[a.X(z.ve1), a.T - 2], [a.X(z.ve1), a.B]], D.RED, 1.5, [5, 4]); D.T(ctx, D.fx(z.ve1, 1) + " mL", a.X(z.ve1), a.T - 10, {s: 13.5, w: 800, c: D.RED}); } courbe("s1", n1, i1.tr, v, 3.6, 1); if (!on || z.o2) courbe("s2", n2, i2.tr, v, 3.6, 1); }
      /* noms des courbes : au bout des courbes complètes, ou près des points pendant la démo */
      if (!on){ var d12 = n1 - n2, g1 = d12 > -1e-9 ? (d12 < 1e-9 ? 1 : -1) : d12 > -0.12 ? 1 : -1, g2 = d12 > 1e-9 && d12 < 0.12 ? 1 : -1; D.T(ctx, i1.s, a.R - 14, a.Y(n1) + 13 * g1, {s: 14.5, w: 800, c: i1.tr, a: "right", halo: true}); D.T(ctx, i2.s, a.R - 14, a.Y(n2) + 13 * g2, {s: 14.5, w: 800, c: i2.tr, a: "right", halo: true}); }
      else { if (v > 1) D.T(ctx, i1.s, a.X(v), a.Y(e.s1) - 16, {s: 14.5, w: 800, c: i1.tr, halo: true}); if (z.o2) D.T(ctx, i2.s, Math.min(a.X(v) - 2, W - 24 - D.tw(ctx, i2.s, 14.5, 800)), a.Y(e.s2) - 16, {s: 14.5, w: 800, c: i2.tr, a: "left", halo: true}); }
      D.dot(ctx, a.X(v), a.Y(e.s1), i1.tr, 6); if (z.o2) D.dot(ctx, a.X(v), a.Y(e.s2), i2.tr, 6); if (!on && !st.drag && !st.open) D.appel(ctx, a.X(v), a.Y(e.s1), 8, D.BLUE, st.T);
      V.end();
      C.lab(ro, 1, "[" + i1.n + "] restant"); C.lab(ro, 2, "[" + i2.n + "] restant");
      ro.set(0, v > 0 ? C.htm(C.sg(e.a, 2)) + " mol/L" : "0 mol/L"); ro.set(1, C.htm(C.sg(e.c1, 2)) + " mol/L"); ro.set(2, C.htm(C.sg(e.c2, 2)) + " mol/L"); ro.set(3, v <= 0 ? "aucun" : C.htm(z.o2 ? i1.s + " et " + i2.s : i1.s + " seul"));
      var N1 = C.htm(i1.s), N2 = C.htm(i2.s), A = C.htm(i1.n), B = C.htm(i2.n);
      if (v <= 0) nt("Au départ, 50,0 mL contenant " + A + " (" + C.htm(C.sg(c1, 2)) + " mol/L) et " + B + " (" + C.htm(C.sg(m.c2, 2)) + " mol/L). K<sub>s</sub> à 25 °C : " + N1 + " " + C.htm(C.sci(i1.K, 2)) + ", " + N2 + " " + C.htm(C.sci(i2.K, 2)) + ". Lequel va se former le premier ?");
      else if (!z.o2) nt(N1 + " (" + i1.cn + ") se forme seul : [Ag<sup>+</sup>] = " + C.htm(C.sg(e.a, 2)) + " mol/L" + (mi.value === "mohr" ? ". En vrai, une trace rouge peut naître là où tombe la goutte ; elle disparaît quand on agite." : ". Presque tous les ions Ag<sup>+</sup> versés passent dans le solide."), "ok");
      else nt((on && t < 13.4 ? N2 + " (" + i2.cn + ") se forme à son tour. " : N2 + " (" + i2.cn + ") demande environ " + foisT(z.rap) + " plus d'ions Ag<sup>+</sup> en solution que " + N1 + " pour commencer à se former. ") + reste(z.r1, 1) + " des ions " + A + " en solution.", "warn");
    }
    depart(); k.draw(render);
    k.loop(function(){ var dt = tick(), kf; st.dt = Math.min(dt, 0.1); st.T += dt;
      if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; depart(); } else drive(demo.t); } else if (st.open){ st.v = Math.min(VM, st.v + dt * 0.7); sv.set(st.v); if (st.v >= VM) st.open = false; }
      /* trouble : selon le solide qui se forme en ce moment */
      var m = MIX[mi.value], n1 = sc.value / 1000 * V0, e = etat(m, n1, m.c2 * V0, st.v), q1 = st.open && st.v > 0 && e.s2 <= 1e-6 ? 1 : 0, q2 = st.open && e.s2 > 1e-6 && e.s2 < m.c2 * V0 * 0.99 ? 1 : 0; kf = Math.min(1, dt * 1.6); st.f1 += (q1 - st.f1) * kf; st.f2 += (q2 - st.f2) * kf;
      render(); }).play();
  }
});
})();
/* </v8 c6-c06-selective> */
})();
