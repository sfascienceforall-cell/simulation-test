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
/* Chapitre 10 · Chimie du quotidien et analyse de substances courantes */
(function(){
function wrap(c, S, txt, x, y, maxW, opt){
  var ctx = c.ctx, size = opt.size || 13, words = String(txt).split(" "), line = "", lines = [], i;
  ctx.save(); ctx.font = (opt.weight || 700) + " " + size + "px " + (opt.math ? "'STIX Two Text', serif" : "Mulish, system-ui, sans-serif");
  for (i = 0; i < words.length; i++){ var t = line ? line + " " + words[i] : words[i]; if (ctx.measureText(t).width > maxW && line){ lines.push(line); line = words[i]; } else line = t; }
  lines.push(line); ctx.restore();
  lines.forEach(function(l, j){ S.draw.text(c, l, x, y + j * (size + 4), opt); });
  return lines.length;
}
function bis(f, lo, hi){ var a = Math.log(lo), b = Math.log(hi), m, i; for (i = 0; i < 90; i++){ m = (a + b) / 2; if (f(Math.exp(m)) > 0) b = m; else a = m; } return Math.exp((a + b) / 2); }
var FN = {
  alcool: "Alcool (–OH)", acide: "Acide carboxylique (–COOH)", ester: "Ester (–COO–)", aldehyde: "Aldéhyde (–CHO)", cetone: "Cétone (C=O)", carboxylate: "Carboxylate (–COO⁻, sel d'acide)"
};
var PROD = [
  {nom: "Limonade", ing: [
    {n: "Eau gazéifiée (H₂O + CO₂)", f: [], role: "solvant et pétillant", M: "18 / 44", txt: "Le CO₂ dissous forme un peu d'acide carbonique H₂CO₃ (pK<sub>a</sub> 6,35) : c'est ce qui donne le picotement."},
    {n: "Saccharose C₁₂H₂₂O₁₁", f: ["alcool"], role: "édulcorant", M: "342", txt: "8 groupes –OH (alcools) : très soluble dans l'eau grâce aux liaisons hydrogène."},
    {n: "Acide citrique (E330) C₆H₈O₇", f: ["acide", "alcool"], role: "acidifiant, goût acidulé", M: "192", txt: "Trois groupes –COOH et un –OH. Naturellement présent dans le citron : la molécule est la même qu'elle soit extraite ou synthétisée."},
    {n: "Benzoate de sodium (E211) C₇H₅NaO₂", f: ["carboxylate"], role: "conservateur", M: "144", txt: "Sel de sodium de l'acide benzoïque (pK<sub>a</sub> 4,2) : efficace surtout en milieu acide, sous forme d'acide benzoïque."},
    {n: "Arôme (mélange d'esters)", f: ["ester"], role: "goût de fruit", M: "variable", txt: "Beaucoup d'arômes de fruits sont des esters (chapitre 2)."}
  ]},
  {nom: "Savon de Marseille", ing: [
    {n: "Oléate / palmitate de sodium", f: ["carboxylate"], role: "tensioactif (lave)", M: "≈ 304 (oléate)", txt: "Obtenu par saponification : tête ionique COO⁻ hydrophile, longue chaîne carbonée hydrophobe."},
    {n: "Glycérol (glycérine) C₃H₈O₃", f: ["alcool"], role: "humectant", M: "92", txt: "Trois –OH : sous-produit de la saponification, conservé dans le savon artisanal."},
    {n: "Chlorure de sodium NaCl", f: [], role: "sel de relargage", M: "58,5", txt: "Utilisé pour séparer le savon de la phase aqueuse lors de la fabrication."},
    {n: "Eau", f: [], role: "solvant", M: "18", txt: "—"}
  ]},
  {nom: "Gel hydroalcoolique", ing: [
    {n: "Éthanol C₂H₆O", f: ["alcool"], role: "désinfectant", M: "46", txt: "Alcool primaire : il dénature les protéines des micro-organismes. Concentration d'environ 60–80 % en volume."},
    {n: "Glycérol C₃H₈O₃", f: ["alcool"], role: "hydratant, limite le dessèchement", M: "92", txt: "Trois –OH : retient l'eau sur la peau."},
    {n: "Peroxyde d'hydrogène H₂O₂", f: [], role: "inactive les spores présentes dans le flacon", M: "34", txt: "Oxydant (couple H₂O₂/H₂O) : pas de fonction organique, mais une réactivité redox."},
    {n: "Eau", f: [], role: "solvant", M: "18", txt: "—"}
  ]},
  {nom: "Dissolvant pour ongles", ing: [
    {n: "Propanone (acétone) C₃H₆O", f: ["cetone"], role: "solvant", M: "58", txt: "Cétone la plus simple, très volatile et inflammable : à manipuler loin de toute flamme."},
    {n: "Éthanoate d'éthyle C₄H₈O₂", f: ["ester"], role: "solvant", M: "88", txt: "Ester d'odeur fruitée (chapitre 2), solvant de nombreuses colles et vernis."},
    {n: "Glycérol C₃H₈O₃", f: ["alcool"], role: "hydratant", M: "92", txt: "Limite le dessèchement des ongles et de la peau."},
    {n: "Parfum", f: [], role: "odeur", M: "variable", txt: "Mélange complexe : composition non précisée sur l'étiquette."}
  ]},
  {nom: "Aspirine (comprimé)", ing: [
    {n: "Acide acétylsalicylique C₉H₈O₄", f: ["acide", "ester"], role: "principe actif (douleur, fièvre)", M: "180", txt: "Possède une fonction acide carboxylique et une fonction ester ; dans l'eau, l'ester peut s'hydrolyser lentement en acide salicylique et acide éthanoïque (odeur de vinaigre d'un vieux comprimé)."},
    {n: "Amidon", f: ["alcool"], role: "excipient (liant, désagrégeant)", M: "polymère", txt: "Polymère du glucose, couvert de groupes –OH."},
    {n: "Cellulose microcristalline", f: ["alcool"], role: "excipient (volume)", M: "polymère", txt: "Autre polymère du glucose."}
  ]},
  {nom: "Extrait de vanille", ing: [
    {n: "Vanilline C₈H₈O₃", f: ["aldehyde"], role: "arôme de vanille", M: "152", txt: "Porte un groupe aldéhyde –CHO, un groupe phénol et un éther. Même molécule dans la gousse de vanille et dans la vanilline synthétique : « naturel » ne veut pas dire « différent »."},
    {n: "Éthanol C₂H₆O", f: ["alcool"], role: "solvant d'extraction", M: "46", txt: "Extrait les arômes de la gousse."},
    {n: "Eau", f: [], role: "solvant", M: "18", txt: "—"}
  ]}
];
SFA.sim({
  id: "c6-c10-etiquette", ch: "c10", tag: "Classique",
  titre: "Lire une étiquette : quelles fonctions chimiques ?",
  resume: "Choisis un produit du quotidien et une fonction : quels ingrédients la portent ? Clique un ingrédient pour son rôle.",
  but: "Choisis le produit, puis la fonction recherchée : les ingrédients qui la contiennent s'allument. Clique sur une ligne (ou sur « suivant ») pour lire la formule, le rôle et voir le groupe fonctionnel.",
  aRetenir: "Les ingrédients d'un produit courant se rattachent aux familles du programme : alcools (éthanol, glycérol, sucres), acides carboxyliques (acide citrique), esters (arômes), carboxylates (savons, conservateurs), cétones (acétone). Un additif E… est une substance autorisée dont on connaît la formule et le rôle.",
  piege: "« Naturel » n'est pas synonyme d'« inoffensif », ni « chimique » de « toxique » : tout est chimique, y compris l'eau et le jus de citron ; la dose et la molécule comptent, pas l'origine. Un même additif (acide citrique E330) peut être extrait du citron ou synthétisé : la molécule est identique.",
  build: function(k, S){
    var c = k.canvas(450), P = S.draw.palette, H = window.C6, cur = 0;
    function fh(){ var pd = PROD[pr.value], i; if (fn.value) for (i = 0; i < pd.ing.length; i++) if (pd.ing[i].f.indexOf(fn.value) >= 0) return i; return 0; }
    var pr = k.select("Produit", PROD.map(function(p, i){ return [i, p.nom]; }), 0, function(){ cur = fh(); });
    var fn = k.select("Fonction recherchée", [["", "— aucune —"]].concat(Object.keys(FN).map(function(k2){ return [k2, FN[k2]]; })), "alcool", function(){ cur = fh(); });
    cur = fh();
    k.button("Ingrédient suivant", function(){ cur = (cur + 1) % PROD[pr.value].ing.length; }, true);
    var ro = k.readouts(["Ingrédients concernés", "M (g/mol)", "Rôle"]);
    var nt = k.note("", "ok");
    var FC = {alcool: P.amber, acide: P.red, ester: P.green, aldehyde: P.teal, cetone: P.violet, carboxylate: P.pink};
    var rows = [];
    c.pointer(function(t, p){ if (t !== "down") return; rows.forEach(function(r, i){ if (p.y >= r[0] && p.y <= r[1]) cur = i; }); k.redraw(); });
    /* motif du groupe fonctionnel */
    function group(f, x, y){
      var col = FC[f], ink = "#2c3a4e";
      S.draw.line(c, x - 44, y + 12, x - 22, y, ink, 3); S.draw.line(c, x - 22, y, x, y + 12, ink, 3);
      if (f === "alcool"){ S.draw.line(c, x - 22, y, x - 22, y - 22, ink, 3); H.at(c, "OH", x - 22, y - 33, col, 14); }
      if (f === "aldehyde"){ H.bond(c, x - 22, y, x - 22, y - 22, 2, col, 2.6); H.at(c, "O", x - 22, y - 33, col, 14); H.at(c, "H", x, y + 12, P.grey, 12); }
      if (f === "cetone"){ H.bond(c, x - 22, y, x - 22, y - 22, 2, col, 2.6); H.at(c, "O", x - 22, y - 33, col, 14); }
      if (f === "acide"){ H.bond(c, x - 22, y, x - 22, y - 22, 2, col, 2.6); H.at(c, "O", x - 22, y - 33, col, 14); S.draw.line(c, x, y + 12, x + 18, y, ink, 3); H.at(c, "OH", x + 26, y - 4, col, 14); }
      if (f === "ester"){ H.bond(c, x - 22, y, x - 22, y - 22, 2, col, 2.6); H.at(c, "O", x - 22, y - 33, col, 14); S.draw.line(c, x, y + 12, x + 16, y + 2, ink, 3); H.at(c, "O", x + 24, y, col, 14); S.draw.line(c, x + 32, y + 2, x + 48, y + 12, ink, 3); }
      if (f === "carboxylate"){ H.bond(c, x - 22, y, x - 22, y - 22, 2, col, 2.6); H.at(c, "O", x - 22, y - 33, col, 14); S.draw.line(c, x, y + 12, x + 18, y, ink, 3); H.at(c, "O⁻", x + 26, y - 4, col, 14); }
    }
    k.draw(function(){
      c.clear(); H.bg(c, {top: "#f7f4ea", bottom: "#efe9d8"});
      var pd = PROD[pr.value], ctx = c.ctx, i, count = 0, y0 = 54, rh = Math.min(44, (250 - y0) / pd.ing.length * 1.0 + 14);
      rh = Math.min(46, 232 / pd.ing.length);
      if (cur >= pd.ing.length) cur = 0;
      rows = [];
      /* étiquette de produit */
      ctx.save(); ctx.shadowColor = "rgba(15,27,45,.18)"; ctx.shadowBlur = 10; ctx.shadowOffsetY = 3; S.draw.rrect(c, 10, 8, c.W - 20, 286, 12); ctx.fillStyle = "#fffdf6"; ctx.fill(); ctx.restore();
      ctx.strokeStyle = "#d8cfae"; ctx.lineWidth = 1.5; S.draw.rrect(c, 10, 8, c.W - 20, 286, 12); ctx.stroke();
      S.draw.text(c, pd.nom.toUpperCase(), c.W / 2, 28, {size: 15, color: P.ink, weight: 800});
      S.draw.text(c, "INGRÉDIENTS", c.W / 2, 44, {size: 10, color: P.grey, weight: 800});
      pd.ing.forEach(function(g, i){
        var hit = fn.value && g.f.indexOf(fn.value) >= 0; if (hit) count++;
        var y = y0 + i * rh; rows.push([y, y + rh - 5]);
        ctx.save(); S.draw.rrect(c, 20, y, c.W - 40, rh - 6, 8); ctx.fillStyle = hit ? "rgba(36,119,90,.16)" : "rgba(15,27,45,.035)"; ctx.fill(); ctx.strokeStyle = i === cur ? P.acc : (hit ? P.green : "transparent"); ctx.lineWidth = i === cur ? 2.6 : 1.5; ctx.stroke(); ctx.restore();
        H.wrap(c, g.n, 30, y + (rh - 6) / 2, c.W - 150, {size: 12.5, align: "left", color: P.ink});
        g.f.forEach(function(f, j){ S.draw.dot(c, c.W - 34 - j * 16, y + (rh - 6) / 2, 5.5, FC[f]); });
        if (hit) S.draw.text(c, "✓", c.W - 34 - g.f.length * 16 - 4, y + (rh - 6) / 2, {size: 14, color: P.green, weight: 800});
      });
      /* ingrédient choisi : groupes fonctionnels */
      var g = pd.ing[cur], py = 308;
      S.draw.panel(c, 10, py, c.W - 20, c.H - py - 8, {shadow: false});
      S.draw.text(c, g.n, 22, py + 18, {size: 12.5, color: P.ink, align: "left", weight: 800});
      if (g.f.length){
        var cw = (c.W - 40) / g.f.length;
        g.f.forEach(function(f, j){ var cx = 20 + cw * (j + 0.5); group(f, cx + 12, py + 88); S.draw.label(c, FN[f].split(" (")[0], cx, py + 124, {color: FC[f], size: 11}); });
      } else S.draw.text(c, "aucune fonction oxygénée organique du chapitre", c.W / 2, py + 80, {size: 12.5, color: P.grey});
      ro.set(0, fn.value ? count + " sur " + pd.ing.length : "—"); ro.set(1, g.M); ro.set(2, g.role);
      nt.set("<b>" + g.n + "</b> — fonctions : " + (g.f.length ? g.f.map(function(f){ return FN[f].split(" (")[0].toLowerCase(); }).join(", ") : "aucune fonction oxygénée organique du chapitre") + ". " + g.txt, "ok");
    });
  }
});

/* ---------- dosage du vinaigre ---------- */
var VIN = [6.0, 8.0, 5.0, 7.0, 4.5, 9.0];
SFA.sim({
  id: "c6-c10-vinaigre", ch: "c10", tag: "Dans la vraie vie",
  titre: "Doser un vinaigre : trouve le virage de la phénolphtaléine",
  resume: "Verse la soude goutte à goutte, repère l'apparition du rose et déduis le degré du vinaigre.",
  but: "On dose 20,0 mL de vinaigre dilué 10 fois par NaOH à 0,100 mol/L. Verse la soude avec le curseur, les boutons de la burette ou en faisant glisser le point sur la courbe, jusqu'au rose persistant, puis lis le degré calculé. Révèle la valeur de l'étiquette pour comparer.",
  aRetenir: "À l'équivalence : n(NaOH) = n(CH₃COOH) soit c<sub>b</sub>·V<sub>éq</sub> = c<sub>a</sub>·V<sub>a</sub>. Pour le vinaigre dilué 10 fois : c(vinaigre) = 10 × c<sub>b</sub>·V<sub>éq</sub>/V<sub>a</sub>. Le degré (g d'acide pour 100 mL) = c × M / 10 avec M = 60 g/mol. La phénolphtaléine, dont la zone de virage (8,2–10) contient le pH d'équivalence (≈ 8,7), convient pour ce titrage.",
  piege: "Il ne faut pas oublier le facteur de dilution (× 10) : sans lui, le vinaigre paraîtrait 10 fois moins acide. Le degré commercial est en réalité exprimé en g pour 100 g (pas 100 mL) : l'écart est faible (densité ≈ 1,01) et on le néglige ici. Le pH d'équivalence est supérieur à 7, pas égal à 7.",
  build: function(k, S){
    var c = k.canvas(500), P = S.draw.palette, H = window.C6, idx = 0, shown = false;
    var vb = k.slider("Volume de soude versé", 0, 40, 0.1, 5, "mL");
    k.button("+ 1 mL", function(){ vb.set(vb.value + 1); }, true); k.button("+ 0,1 mL (goutte)", function(){ vb.set(vb.value + 0.1); });
    k.button("Nouveau vinaigre", function(){ idx = (idx + 1) % VIN.length; shown = false; vb.set(5); }, false);
    k.button("Révéler l'étiquette", function(){ shown = true; }, false);
    var ro = k.readouts(["pH", "Couleur", "Degré calculé si V = V_éq", "Étiquette"]);
    var nt = k.note("", "ok");
    var KA = Math.pow(10, -4.76), KW = 1e-14, geo = {};
    function ph(ca, V){ var Va = 20, Cb = 0.1, Vt = V, Vtot = Va + Vt, C = ca * Va / Vtot, T = Cb * Vt / Vtot; return -Math.log10(bis(function(h){ return T + h - KW / h - C * KA / (KA + h); }, 1e-15, 20)); }
    c.pointer(function(type, p){ if (type === "move" || type === "up" || !geo.ax || p.y < geo.ax.T - 14) return; vb.set(Math.round(Math.max(0, Math.min(40, geo.ax.ix(p.x))) * 10) / 10); k.redraw(); });
    k.draw(function(){
      c.clear(); H.bg(c, {top: "#fbfcfd", bottom: "#eef2f7"});
      var D = VIN[idx], ca = D / 60, Veq = ca * 20 / 0.1, ctx = c.ctx, p = ph(ca, vb.value), t = Math.max(0, Math.min(1, (p - 8.2) / 1.8));
      var pink = [Math.round(236 - 3 * t), Math.round(244 - 214 * t), Math.round(250 - 110 * t)];
      /* burette */
      var bx = 62, level = 1 - vb.value / 40;
      ctx.save(); S.draw.rrect(c, bx - 8, 12, 16, 96, 4); ctx.fillStyle = "rgba(255,255,255,.7)"; ctx.fill(); ctx.clip(); ctx.fillStyle = "rgba(120,170,230,.6)"; ctx.fillRect(bx - 8, 12 + 96 * (1 - level), 16, 96 * level); ctx.restore();
      ctx.strokeStyle = "#5b6e86"; ctx.lineWidth = 1.8; S.draw.rrect(c, bx - 8, 12, 16, 96, 4); ctx.stroke(); S.draw.line(c, bx, 108, bx, 120, "#5b6e86", 3);
      for (var q = 0; q <= 8; q++) S.draw.line(c, bx + 8, 12 + q * 12, bx + (q % 2 ? 11 : 14), 12 + q * 12, "#5b6e86", 1);
      S.draw.text(c, "soude 0,100 mol/L", bx + 24, 20, {size: 10.5, color: P.grey, align: "left"}); S.draw.text(c, S.fmt(vb.value, 1) + " mL versés", bx + 24, 36, {size: 12.5, color: P.ink, align: "left", weight: 800});
      var fw = 104, fh = 88, fx = bx - fw / 2, fy = 128;
      H.glass(c, "flask", fx, fy, fw, fh, {level: 0.55, color: pink, alpha: 0.92, shine: true});
      S.draw.text(c, "20,0 mL de vinaigre dilué + phénolphtaléine", fx + fw / 2 + 74, fy + fh / 2 + 22, {size: 10.5, color: P.grey, align: "left"});
      S.draw.display(c, S.fmt(p, 2), c.W - 70, 64, {w: 112, h: 52, caption: "pH-mètre", size: 22});
      S.draw.label(c, t < 0.05 ? "incolore" : t < 0.6 ? "rose pâle" : "rose vif", c.W - 70, 108, {color: t < 0.05 ? P.grey : "#c43a7a", size: 11.5});
      /* courbe tracée jusqu'au volume versé */
      var ax = S.draw.axes(c, {x0: 0, x1: 40, y0: 0, y1: 14, stepX: 5, stepY: 2, xl: "V NaOH / mL", yl: "pH", t: 246, b: 34}); geo.ax = ax;
      ctx.save(); ctx.globalAlpha = 0.14; ctx.fillStyle = "#e91e8c"; ctx.fillRect(ax.L, ax.Y(10), ax.R - ax.L, ax.Y(8.2) - ax.Y(10)); ctx.restore();
      S.draw.text(c, "zone de virage 8,2 – 10", ax.R - 6, ax.Y(9.1), {size: 10.5, color: "#c43a7a", align: "right"});
      ctx.save(); ctx.beginPath(); ctx.rect(ax.L, ax.T, ax.X(vb.value) - ax.L, ax.B - ax.T); ctx.clip(); S.draw.fn(c, ax, function(x){ return ph(ca, x); }, P.acc, 3); ctx.restore();
      S.draw.dot(c, ax.X(vb.value), ax.Y(p), 7.5, P.red);
      var deg = vb.value * 0.1 / 20 * 10 * 60 / 10;
      ro.set(0, S.fmt(p, 2)); ro.set(1, t < 0.05 ? "incolore" : t < 0.6 ? "rose pâle" : "rose vif"); ro.set(2, S.fmt(deg, 1) + " g/100 mL"); ro.set(3, shown ? S.fmt(D, 1) + " g/100 mL (V_éq = " + S.fmt(Veq, 1) + " mL)" : "cachée");
      if (shown){ S.draw.line(c, ax.X(Veq), ax.T, ax.X(Veq), ax.B, P.green, 1.5, [5, 4]); S.draw.label(c, "V_éq = " + S.fmt(Veq, 1), ax.X(Veq), ax.T + 8, {color: P.green, size: 10.5}); }
      if (shown) nt.set("Erreur de ta mesure : " + S.fmt(Math.abs(deg - D) / D * 100, 1) + " % (à V = " + S.fmt(vb.value, 1) + " mL ; V_éq exact = " + S.fmt(Veq, 2) + " mL).", Math.abs(deg - D) / D < 0.02 ? "ok" : "warn");
      else nt.set(t < 0.05 ? "Pas encore de rose : continue d'ajouter de la soude, plus lentement près de l'équivalence." : "Le rose est apparu : le volume correspondant est ton V_éq (ni avant, ni après). Lis le degré calculé.", "ok");
    });
  }
});

/* ---------- engrais NPK ---------- */
var CUL = [
  {nom: "Blé d'hiver", N: 180, P: 70, K: 90},
  {nom: "Pommes de terre", N: 150, P: 80, K: 200},
  {nom: "Maïs fourrager", N: 160, P: 70, K: 100},
  {nom: "Prairie", N: 120, P: 50, K: 120}
];
/* <v8 c6-c10-engrais> */
(function(){
var D = SFA.LX8;
/* refonte vague 8 (31/12/2026) : le sac N-P-K et ses 100 grains, la culture qui prend l'azote dont elle a besoin, la rivière qui reçoit le reste sous forme de nitrate */
var CU = [
  {nom: "Blé d'hiver", s: "le blé", p: "blé", N: 180, P: 70, K: 90},
  {nom: "Pommes de terre", s: "la culture", p: "pdt", N: 150, P: 80, K: 200},
  {nom: "Maïs fourrager", s: "le maïs", p: "mais", N: 160, P: 70, K: 100},
  {nom: "Prairie", s: "la prairie", p: "pre", N: 120, P: 50, K: 120}
];
var SAC = [[15, 5, 10], [20, 10, 10], [27, 0, 0], [10, 10, 20], [0, 20, 20]], DM = 1500, EAU = 2000, NO3 = 62 / 14, CN = "#1a6fc4", CP = "#d9822b", CK = "#7a4fc0";
SFA.sim({
  id: "c6-c10-engrais", ch: "c10", tag: "Dans la vraie vie",
  titre: "Engrais N-P-K : ce que la plante prend, ce que la rivière reçoit",
  resume: "Lis l'étiquette d'un sac d'engrais, choisis la dose par hectare : la culture prend l'azote dont elle a besoin, le reste part en nitrate dans la rivière.",
  but: "Lis les trois nombres du sac, puis glisse le petit sac le long de la règle pour changer la dose. Chaque point bleu vaut 10 kg d'azote par hectare : suis ceux que les racines prennent et ceux qui filent vers la rivière. Trouve la dose qui couvre juste le besoin en azote.",
  aRetenir: "Un engrais « 15-5-10 » contient, en masse, 15 % d'azote N, 5 % de P₂O₅ et 10 % de K₂O. Masse apportée = dose × teneur / 100. L'azote en trop est entraîné par l'eau sous forme d'ions nitrate NO₃⁻ : 14 g d'azote donnent 62 g de nitrate. Pour passer de P₂O₅ à P : × 0,437 (62/142) ; de K₂O à K : × 0,830 (78/94).",
  piege: "Le deuxième et le troisième nombre ne donnent pas les masses de phosphore et de potassium, mais celles des oxydes P₂O₅ et K₂O, par convention. Et doubler la dose ne double pas la récolte : au-delà du besoin, l'azote finit dans l'eau et nourrit les algues (eutrophisation). Besoins et eau infiltrée sont des valeurs d'exemple, pas des conseils agricoles.",
  build: function(k, S){
    var H = 620, c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), G = {}, TF = 25;
    var st = {T: 0, d: 800, da: 800, jet: 0, lu: 3, drag: false, dos: 1};
    var cu = k.select("Culture", CU.map(function(x, i){ return [i, x.nom]; }), 0, stop), en = k.select("Engrais (N-P-K)", SAC.map(function(x, i){ return [i, x.join("-")]; }), 0, stop);
    var sd = k.slider("Dose épandue", 0, DM, 10, 800, "kg/ha", function(v){ stop(); st.d = v; });
    k.button("Dose qui couvre juste l'azote", function(){ stop(); var n = SAC[en.value][0]; if (n){ st.d = Math.min(DM, CU[cu.value].N / n * 100); sd.set(Math.round(st.d / 10) * 10); } }, true);
    var demo = D.demo(k, start), ro = k.readouts(["Azote N apporté", "Azote en trop", "Nitrate dans l'eau", "Dose pour couvrir N"]), nt = D.note(k);
    function stop(){ if (demo.on){ demo.stop(); st.d = st.dos ? Math.round(st.d / 10) * 10 : 800; sd.set(st.d); st.da = st.d; } st.lu = 3; st.dos = 1; }
    function start(){ cu.set(0); en.set(0); drive(0); }
    function drive(t){ st.lu = D.u(t, 1.8, 4.6) * 3; st.dos = D.u(t, 5.4, 7.2); st.d = t < 10.6 ? 800 * D.ease(st.dos) : D.lerp(D.lerp(800, 1200, D.ease(D.u(t, 10.6, 12.2))), 1500, D.ease(D.u(t, 14.6, 16))); st.da = st.d; sd.set(Math.round(st.d / 10) * 10);
      st.jet = Math.max(D.u(t, 5.3, 5.6) * (1 - D.u(t, 7, 7.3)), D.u(t, 10.5, 10.8) * (1 - D.u(t, 12, 12.3)), D.u(t, 14.5, 14.8) * (1 - D.u(t, 15.8, 16.1))); }
    c.pointer(function(type, q){ var p = V.pt(q), h = G.h && Math.abs(p.y - G.h[1]) < 24 && p.x > G.x0 - 14 && p.x < G.x1 + 14; if (type === "move"){ c.cv.style.cursor = h ? "ew-resize" : "default"; return; }
      if (type === "down" && h){ stop(); st.drag = true; } if ((type === "down" || type === "drag") && st.drag){ st.d = D.clamp(Math.round((p.x - G.x0) / (G.x1 - G.x0) * DM / 10) * 10, 0, DM); sd.set(st.d); } if (type === "up") st.drag = false; });
    function hs(i, s){ var v = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return v - Math.floor(v); }
    function kg(v){ return D.fx(v, 0); } function k1(v){ return D.nz(v, 1); } function ap(v){ return Math.abs(v - Math.round(v)) < 0.05 ? "" : "≈ "; }
    function calc(d){ var q = CU[cu.value], s = SAC[en.value], a = s.map(function(z){ return z * d / 100; }), b = [q.N, q.P, q.K], cv = a.map(function(z, i){ return z / b[i]; }), ex = Math.max(0, a[0] - b[0]); if (ex < 0.05) ex = 0; return {q: q, s: s, a: a, b: b, cv: cv, ex: ex, no: ex * NO3, mg: ex * NO3 / EAU * 1000, mi: Math.min(cv[0], cv[1], cv[2])}; }
    /* ---- sac de papier, étiquette et fenêtre : 100 grains ---- */
    function sac(ctx, x, y, w, h, s, lu){ var dk = D.dk(ctx), i, cl = [CN, CP, CK], nm = ["N", "P₂O₅", "K₂O"]; D.raw(ctx, function(){ ctx.save(); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.28)"; ctx.shadowBlur = 12; ctx.shadowOffsetY = 5; }
        ctx.beginPath(); ctx.moveTo(x + 7, y); for (i = 0; i <= 12; i++) ctx.lineTo(x + 7 + (w - 14) * i / 12, y + (i % 2 ? 4 : 0)); ctx.quadraticCurveTo(x + w + 1, y + h * 0.1, x + w - 3, y + h * 0.3); ctx.quadraticCurveTo(x + w + 5, y + h * 0.65, x + w - 2, y + h - 9); ctx.quadraticCurveTo(x + w - 3, y + h, x + w - 13, y + h); ctx.lineTo(x + 13, y + h); ctx.quadraticCurveTo(x + 3, y + h, x + 2, y + h - 9); ctx.quadraticCurveTo(x - 5, y + h * 0.65, x + 3, y + h * 0.3); ctx.quadraticCurveTo(x - 1, y + h * 0.1, x + 7, y); ctx.closePath();
        ctx.fillStyle = D.lin(ctx, x, 0, x + w, 0, dk ? [[0, "#3a475c"], [0.3, "#566681"], [0.75, "#46556d"], [1, "#313d50"]] : [[0, "#d9c9a8"], [0.28, "#f6ecd6"], [0.72, "#eadcbd"], [1, "#c9b68f"]]); ctx.fill(); ctx.restore();
        ctx.strokeStyle = dk ? "rgba(255,255,255,.12)" : "rgba(110,85,40,.35)"; ctx.lineWidth = 1; ctx.stroke(); ctx.setLineDash([4, 3]); ctx.strokeStyle = dk ? "rgba(255,255,255,.3)" : "rgba(130,95,40,.6)"; ctx.beginPath(); ctx.moveTo(x + 8, y + 10); ctx.lineTo(x + w - 8, y + 10); ctx.stroke(); ctx.setLineDash([]);
        /* étiquette */
        D.rr(ctx, x + 8, y + 17, w - 16, 74, 6); ctx.fillStyle = dk ? "#101c2f" : "#ffffff"; ctx.fill(); });
      D.T(ctx, "ENGRAIS N-P-K", x + w / 2, y + 28, {s: 12.2, w: 800, c: D.MUT}); var cw = (w - 20) / 3; for (i = 0; i < 3; i++){ var on = lu > i, xc = x + 10 + cw * (i + 0.5), cc = on ? cl[i] : D.INK; D.T(ctx, String(s[i]), xc, y + 51, {s: cw > 40 ? 27 : 21, w: 800, c: cc}); D.T(ctx, nm[i], xc, y + 76, {s: 13.5, w: 800, c: on ? cc : D.MUT}); if (i < 2) D.T(ctx, "-", x + 10 + cw * (i + 1), y + 50, {s: cw > 40 ? 20 : 14, w: 800, c: D.MUT}); }
      /* fenêtre : grains rangés en 10 × 10 */
      var fx = x + 10, fy = y + 98, fw = w - 20, fh = h - 98 - 27, dx = fw / 10, dy = fh / 10, r = Math.min(dx, dy) * 0.47, od = []; for (i = 0; i < 100; i++) od.push([hs(i, 3), i]); od.sort(function(a, b){ return a[0] - b[0]; }); var typ = {}; od.forEach(function(z, j){ typ[z[1]] = j < s[0] ? 0 : j < s[0] + s[1] ? 1 : j < s[0] + s[1] + s[2] ? 2 : 3; });
      D.raw(ctx, function(){ D.rr(ctx, fx - 3, fy - 3, fw + 6, fh + 6, 6); ctx.fillStyle = dk ? "#0d1828" : "#fbf6ea"; ctx.fill(); ctx.strokeStyle = dk ? "rgba(255,255,255,.2)" : "rgba(110,85,40,.4)"; ctx.lineWidth = 1; ctx.stroke(); for (i = 0; i < 100; i++){ var ty = typ[i], u = ty < 3 ? D.u(lu, ty + 0.05, ty + 0.6) : 0, g = dk ? "#64748c" : "#b9b2a2", cc2 = ty < 3 ? D.mix(g, dk ? D.mix(cl[ty], "#ffffff", 0.3) : cl[ty], u) : g, gx = fx + (i % 10 + 0.5) * dx + (hs(i, 1) - 0.5) * dx * 0.14, gy = fy + (Math.floor(i / 10) + 0.5) * dy + (hs(i, 2) - 0.5) * dy * 0.14, rr = r * (1 + 0.22 * Math.sin(Math.PI * u)); ctx.fillStyle = D.rad(ctx, gx - rr * 0.3, gy - rr * 0.35, 0, rr * 1.3, [[0, D.shade(cc2, 0.45)], [0.6, cc2], [1, D.shade(cc2, -0.2)]]); ctx.beginPath(); ctx.arc(gx, gy, rr, 0, 6.2832); ctx.fill(); } });
      D.fit(ctx, ["1 grain = 1 % de la masse", "1 grain = 1 %"], x + w / 2, y + h - 13, w - 14, {s: 13, w: 700, c: D.INK}); }
    /* ---- plantes : (x, y) pied, h hauteur, vert = 0 (pâle) à 1 ---- */
    function plante(ctx, ty, x, y, h, v, j, dk){ var sw = Math.sin(st.T * 1.1 + j * 1.3) * h * 0.03, tg = D.mix(dk ? "#b7a94e" : "#c9b64a", dk ? "#58b36a" : "#3f8f45", v), f = D.shade(tg, -0.18), i, s; ctx.lineCap = "round"; function feu(x0, y0, x1, y1, x2, y2, w){ ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo(x1, y1 - w, x2, y2); ctx.quadraticCurveTo(x1, y1 + w, x0, y0 + 2); ctx.closePath(); ctx.fill(); }
      if (ty === "blé"){ ctx.strokeStyle = tg; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x, y - h * 0.5, x + sw, y - h * 0.78); ctx.stroke(); ctx.fillStyle = f; for (i = 0; i < 3; i++){ s = (i + j) % 2 ? 1 : -1; feu(x, y - h * (0.1 + 0.17 * i), x + s * h * 0.12, y - h * (0.3 + 0.17 * i), x + s * h * 0.17, y - h * (0.2 + 0.17 * i), 2.6); }
        var ep = D.mix(tg, dk ? "#e0bf62" : "#d6a63a", 0.55); for (i = 0; i < 5; i++) [-1, 1].forEach(function(z){ ctx.fillStyle = D.shade(ep, z > 0 ? -0.08 : 0.12); ctx.beginPath(); ctx.ellipse(x + sw + z * 2.3, y - h * (0.79 + i * 0.042), 2.1, h * 0.03 + 0.8, z * 0.45, 0, 6.2832); ctx.fill(); ctx.strokeStyle = ep; ctx.lineWidth = 0.7; ctx.beginPath(); ctx.moveTo(x + sw + z * 2.5, y - h * (0.8 + i * 0.042)); ctx.lineTo(x + sw + z * 5.5, y - h * (0.9 + i * 0.04)); ctx.stroke(); }); }
      else if (ty === "mais"){ ctx.strokeStyle = f; ctx.lineWidth = 3.4; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + sw, y - h * 0.92); ctx.stroke(); for (i = 0; i < 5; i++){ s = i % 2 ? 1 : -1; ctx.fillStyle = i % 2 ? tg : D.shade(tg, -0.1); feu(x + sw * i / 6, y - h * (0.14 + 0.15 * i), x + s * h * 0.17, y - h * (0.42 + 0.14 * i), x + s * h * 0.27, y - h * (0.2 + 0.14 * i), 4); } ctx.fillStyle = dk ? "#e0bf62" : "#dba92f"; ctx.beginPath(); ctx.ellipse(x + 4.5, y - h * 0.47, 3.4, h * 0.075, 0.25, 0, 6.2832); ctx.fill(); }
      else if (ty === "pdt"){ ctx.fillStyle = tg; ctx.strokeStyle = f; ctx.lineWidth = 2.4; for (i = 0; i < 3; i++){ ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + (i - 1) * 3, y - h * 0.25, x + (i - 1) * h * 0.2 + sw, y - h * (i === 1 ? 0.6 : 0.42)); ctx.stroke(); }
        for (i = 0; i < 22; i++){ var a = hs(i, j + 1) * 2 - 1, b2 = Math.sqrt(hs(i, j + 7)), px = x + sw * b2 + a * h * 0.3 * (1.15 - 0.5 * b2), py = y - h * (0.1 + 0.52 * b2), l = h * (0.085 + 0.03 * hs(i, 3)), an = a * 1.1 - 1.57; ctx.fillStyle = D.shade(tg, -0.22 + 0.3 * b2 + 0.1 * hs(i, 5)); ctx.save(); ctx.translate(px, py); ctx.rotate(an); ctx.beginPath(); ctx.moveTo(-l, 0); ctx.quadraticCurveTo(-l * 0.2, -l * 0.95, l * 1.2, 0); ctx.quadraticCurveTo(-l * 0.2, l * 0.95, -l, 0); ctx.fill(); ctx.strokeStyle = "rgba(255,255,255,.22)"; ctx.lineWidth = 0.8; ctx.beginPath(); ctx.moveTo(-l * 0.8, 0); ctx.lineTo(l, 0); ctx.stroke(); ctx.restore(); }
        if (v > 0.45) for (i = 0; i < 2; i++){ D.disc(ctx, x + sw + (i - 0.5) * h * 0.2, y - h * (0.64 + 0.03 * i), 2.6, dk ? "#e8dcf6" : "#ffffff"); D.disc(ctx, x + sw + (i - 0.5) * h * 0.2, y - h * (0.64 + 0.03 * i), 1.1, "#e0b030"); } for (i = 0; i < 3; i++){ ctx.fillStyle = D.rad(ctx, x - 11 + i * 11, y + 22 + (i % 2) * 9, 0, 8, [[0, "#ecd39a"], [1, "#b98f4a"]]); ctx.beginPath(); ctx.ellipse(x - 10 + i * 11, y + 24 + (i % 2) * 9, 3 + 4 * v, 2.4 + 3 * v, 0.3, 0, 6.2832); ctx.fill(); } }
      else { for (i = 0; i < 8; i++){ s = (i - 3.5) / 3.5; ctx.strokeStyle = i % 2 ? tg : f; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(x + s * 4, y); ctx.quadraticCurveTo(x + s * 6, y - h * 0.3, x + s * 13 + sw, y - h * (0.55 - 0.12 * Math.abs(s))); ctx.stroke(); } } }
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 480, on = demo.on, t = demo.t, dk = D.dk(ctx), z = calc(st.da), e = calc(st.d), q = e.q, n = e.s[0], i, d = st.d;
      /* ---- bandeau ---- */
      if (on){ var h = D.titre(t, [[0, "15-5-10 : ça veut dire quoi ?", ["trois nombres sur un sac d'engrais"]],
          [1.8, [["Sur 100 kg : ", D.INK], ["15 kg d'azote", CN]], ["puis 5 kg de P₂O₅ et 10 kg de K₂O", "puis 5 kg de P₂O₅ et 10 kg de K₂O"]],
          [5.2, "On épand 800 kg par hectare", ["combien d'azote reçoit le blé ?"]],
          [7.3, [["120 kg d'azote", CN], [" : pas assez", D.INK]], ["800 × 15/100 = 120 kg/ha ; il en faut 180", "800 × 15/100 = 120 ; il en faut 180"]],
          [10.5, "On augmente la dose", ["combien pour que le blé ait ses 180 kg d'azote ?", "le blé a besoin de 180 kg d'azote"]],
          [12.3, [["1 200 kg/ha : juste assez", D.GREEN]], ["1 200 × 15/100 = 180 kg d'azote par hectare", "1 200 × 15/100 = 180 kg d'azote"]],
          [14.5, "Et si on en met encore ?", ["le blé ne prend pas plus que son besoin"]],
          [16.1, [["45 kg d'azote à la rivière", D.RED]], ["1 500 × 15/100 = 225 kg ; le blé n'en prend que 180", "225 kg apportés, 180 pris par le blé"]],
          [20, [["Nitrate : 100 mg/L", D.RED], [" pour 50 permis", D.INK]], ["45 kg d'azote = 199 kg de NO₃⁻ dans 2 000 m³ d'eau", "45 kg de N = 199 kg de NO₃⁻"]]]); D.head(ctx, W, h[1], h[2]); }
      else { var ca = n + "/100", ds = kg(d) + " × " + ca + " = " + k1(e.a[0]); if (!n) D.head(ctx, W, "Pas d'azote dans ce sac", ["le premier nombre vaut 0 : change d'engrais", "le premier nombre vaut 0"]); else if (e.ex) D.head(ctx, W, [[k1(e.ex) + " kg d'azote à la rivière", D.RED]], [ds + " kg/ha ; " + q.s + " n'en prend que " + q.N, k1(e.a[0]) + " kg apportés, " + q.N + " pris"]); else if (e.a[0] > e.b[0] - 0.5) D.head(ctx, W, [["Besoin en azote : juste couvert", D.GREEN]], [ds + " kg d'azote par hectare", ds + " kg/ha"]); else D.head(ctx, W, [["Il manque " + k1(e.b[0] - e.a[0]) + " kg d'azote", D.OTX]], [ds + " kg/ha, pour un besoin de " + q.N + " kg/ha", ds + " ; il en faut " + q.N]); }
      /* ---- scène en coupe ---- */
      var y0 = 90, hs1 = 366, yb = y0 + hs1; D.card(ctx, 10, y0, W - 20, hs1); var bw = mob ? 122 : Math.min(180, W * 0.31), rw = mob ? 84 : Math.min(150, W * 0.25), sol = y0 + 268, xr = W - 10 - rw, bx = mob ? 20 : 30, by = sol - (mob ? 252 : 254) + 4, bh = sol - by - 2, x0 = bx + bw + (mob ? 12 : 22), x1 = xr - (mob ? 14 : 22), eau = sol + 26;
      var alg = D.clamp(z.mg / 120, 0, 1), i2, vn = D.clamp(z.cv[0], 0, 1), hp = (mob ? 104 : 124) * (0.5 + 0.5 * D.clamp(z.mi, 0, 1));
      D.raw(ctx, function(){ ctx.save(); D.rr(ctx, 11, y0 + 1, W - 22, hs1 - 2, 11); ctx.clip(); ctx.fillStyle = D.lin(ctx, 0, y0, 0, sol, dk ? [[0, "#16243a"], [1, "#1c3049"]] : [[0, "#f4f9fd"], [1, "#e3eff7"]]); ctx.fillRect(10, y0, W - 20, sol - y0 + 40);
        /* eau de la rivière */
        var ce = [D.mix(dk ? "#2f6ea3" : "#7db9e2", dk ? "#4f8a4a" : "#8dbb6a", alg), D.mix(dk ? "#1b4568" : "#3d86bd", dk ? "#2d5a30" : "#5c8f45", alg)]; ctx.fillStyle = D.lin(ctx, 0, eau, 0, yb, [[0, ce[0]], [1, ce[1]]]); ctx.beginPath(); ctx.moveTo(xr - 30, eau); for (i = 0; i <= 20; i++) ctx.lineTo(xr - 30 + (rw + 40) * i / 20, eau + Math.sin(st.T * 1.6 + i * 0.9) * 1.6); ctx.lineTo(W, yb); ctx.lineTo(xr - 30, yb); ctx.closePath(); ctx.fill();
        for (i = 0; i < 4; i++){ var u = (st.T * 0.09 + i / 4) % 1; ctx.strokeStyle = "rgba(255,255,255," + 0.45 * Math.sin(Math.PI * u) + ")"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(xr + 18 + u * (rw - 40), eau + 9 + i * 7); ctx.lineTo(xr + 34 + u * (rw - 40), eau + 9 + i * 7); ctx.stroke(); }
        for (i = 0; i < 26 * alg; i++){ ctx.fillStyle = D.rgba(dk ? "#7fc46a" : "#3f7f34", 0.55 + 0.3 * hs(i, 4)); ctx.beginPath(); ctx.ellipse(xr + 14 + hs(i, 1) * (rw - 16) + Math.sin(st.T * 0.6 + i) * 2, eau + 1 + hs(i, 2) * hs(i, 3) * 26, 4 + 4 * hs(i, 5), 2.2, 0, 0, 6.2832); ctx.fill(); }
        /* terre en coupe et berge */
        ctx.beginPath(); ctx.moveTo(10, sol); ctx.lineTo(xr - 8, sol); ctx.quadraticCurveTo(xr + 6, sol + 2, xr + 11, eau + 4); ctx.quadraticCurveTo(xr + 18, yb - 30, xr + 44, yb - 13); ctx.lineTo(W, yb - 9); ctx.lineTo(W, yb); ctx.lineTo(10, yb); ctx.closePath(); ctx.fillStyle = D.lin(ctx, 0, sol, 0, yb, dk ? [[0, "#4b3a2b"], [0.2, "#3d2f24"], [1, "#2a211a"]] : [[0, "#a37a50"], [0.18, "#b8916a"], [1, "#d3b595"]]); ctx.fill(); ctx.save(); ctx.clip(); for (i = 0; i < 70; i++){ ctx.fillStyle = D.rgba(dk ? "#8a705a" : "#7d5a38", 0.18 + 0.22 * hs(i, 9)); ctx.beginPath(); ctx.ellipse(12 + hs(i, 6) * (W - 24), sol + 10 + hs(i, 7) * 90, 1.5 + 2.6 * hs(i, 8), 1.2 + 1.4 * hs(i, 5), hs(i, 4) * 3, 0, 6.2832); ctx.fill(); } ctx.restore();
        ctx.strokeStyle = dk ? "#6f9a58" : "#6f9d50"; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(10, sol); ctx.lineTo(xr - 8, sol); ctx.quadraticCurveTo(xr + 5, sol + 2, xr + 9, eau - 6); ctx.stroke();
        /* racines et plantes */
        var ty = q.p, np = ty === "pdt" ? (x1 - x0 < 130 ? 2 : mob ? 3 : 4) : ty === "mais" ? (mob ? 3 : 5) : ty === "pre" ? (mob ? 5 : 9) : (mob ? 8 : 13); G.px = []; for (i = 0; i < np; i++) G.px.push(D.lerp(x0 + (ty === "pdt" || ty === "mais" ? 12 : 4), x1 - (ty === "pdt" || ty === "mais" ? 12 : 4), np > 1 ? i / (np - 1) : 0.5));
        ctx.strokeStyle = dk ? "#c9b48e" : "#f1e2c4"; G.px.forEach(function(x, j){ for (i2 = 0; i2 < 3; i2++){ var s = i2 - 1; ctx.lineWidth = i2 === 1 ? 1.7 : 1.1; ctx.beginPath(); ctx.moveTo(x, sol + 1); ctx.quadraticCurveTo(x + s * 4, sol + 16, x + s * (6 + 4 * hs(j, i2)), sol + 30 + (i2 === 1 ? 14 : 0) + 6 * hs(j, i2 + 4)); ctx.stroke(); } });
        G.px.forEach(function(x, j){ plante(ctx, ty, x, sol - 1, hp * (0.92 + 0.12 * hs(j, 2)), vn, j, dk); });
        ctx.restore(); });
      sac(ctx, bx, by, bw, bh, e.s, st.lu);
      /* grains épandus */
      if (st.jet > 0.01) D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha = Math.min(1, st.jet * 1.5); for (i = 0; i < 34; i++){ var u = (st.T * 0.95 + i / 34 + hs(i, 3) * 0.02) % 1, xe = D.lerp(x0 - 2, x1 + 2, hs(i, 1)), sx = bx + bw - 14, x = D.lerp(sx, xe, u), y = D.lerp(by + 2, sol - 2, u * u) - Math.sin(Math.PI * u) * 24, cc = hs(i, 2) * 30; cc = cc < 15 ? CN : cc < 20 ? CP : CK; if (hs(i, 8) > 0.55) cc = dk ? "#8595ac" : "#a39a86"; ctx.fillStyle = cc; ctx.beginPath(); ctx.arc(x, y, 2.6, 0, 6.2832); ctx.fill(); } ctx.restore(); });
      /* azote : un point = 10 kg par hectare ; pris par les racines ou entraîné vers la rivière */
      var np2 = Math.min(z.a[0], z.b[0]) / 10, nx = z.ex / 10, bleu = dk ? "#8cc4ff" : CN; function pt(x, y, al, col){ if (al <= 0.02) return; ctx.save(); ctx.globalAlpha *= Math.min(1, al); D.disc(ctx, x, y, 5.6, dk ? "#0f1b2e" : "#ffffff"); D.disc(ctx, x, y, 4.4, col); ctx.restore(); }
      D.raw(ctx, function(){ var N1 = Math.ceil(np2 - 0.01), N2 = Math.ceil(nx - 0.01), P = G.px.length; for (i = 0; i < N1; i++){ var f = Math.min(1, np2 - i), u = (st.T * 0.11 + i * 0.618) % 1, j = i % P, xp = G.px[j], xs = xp + (hs(i, 1) - 0.5) * (mob ? 12 : 22), ys = sol + 34 + hs(i, 2) * 30, w = D.ease(D.u(u, 0.25, 0.9)); pt(D.lerp(xs, xp, Math.min(1, w * 2)), u < 0.25 ? D.lerp(sol + 3, ys, D.ease(u / 0.25)) : D.lerp(ys, sol - hp * 0.42, w), f * Math.min(1, u * 8) * (1 - D.u(u, 0.86, 1)), bleu); }
        for (i = 0; i < N2; i++){ var f2 = Math.min(1, nx - i), u2 = (st.T * 0.12 + i * 0.618) % 1, xs2 = D.lerp(x0, x1, 0.15 + 0.7 * hs(i, 3)), yy = sol + 66 + 16 * hs(i, 4), xe2 = xr + 34 + (rw - 60) * hs(i, 5), a1 = D.ease(D.u(u2, 0, 0.25)), a2 = D.ease(D.u(u2, 0.25, 0.8)); pt(D.lerp(xs2, xe2, a2), D.lerp(sol + 3, yy, a1) - 26 * D.u(a2, 0.75, 1) , f2 * Math.min(1, u2 * 8) * (1 - D.u(u2, 0.88, 1)), dk ? "#ff9d94" : D.RED); } });
      if (nx > 0.05) D.raw(ctx, function(){ var ya = sol + 88, cc = dk ? "#ffb3ab" : "#8f1f17", xm = x0 + (mob ? 0 : 10); D.T(ctx, "NO₃⁻", xm, ya, {s: 14.5, w: 800, c: cc, a: "left"}); D.arrow(ctx, xm + 42, ya, xr + 8, ya, cc, 2.2, 9); });
      D.raw(ctx, function(){ D.disc(ctx, 27, yb - 48, 4.4, bleu); D.T(ctx, "= 10 kg d'azote", 36, yb - 48, {s: 12.6, w: 800, c: dk ? "#f3e7d6" : "#3b2713", a: "left"}); D.T(ctx, "par hectare", 36, yb - 32, {s: 12.6, w: 800, c: dk ? "#f3e7d6" : "#3b2713", a: "left"}); });
      /* sonde à nitrate dans la rivière */
      var pw = mob ? 74 : 96, px = xr + rw / 2 + (mob ? 2 : 4) - pw / 2, py = y0 + 76, ph = 84, vu = !on || t >= 20, cm = vu && z.mg > 50 ? "#ff8f84" : "#9ff0b8"; D.raw(ctx, function(){ D.rr(ctx, px + pw / 2 - 3.5, py + ph - 2, 7, eau + 30 - py - ph, 3); ctx.fillStyle = D.lin(ctx, px + pw / 2 - 4, 0, px + pw / 2 + 4, 0, [[0, "#79879a"], [0.4, "#dbe2ea"], [1, "#6b7789"]]); ctx.fill(); ctx.fillStyle = "#2b3644"; D.rr(ctx, px + pw / 2 - 5, eau + 14, 10, 20, 4); ctx.fill();
        ctx.save(); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.28)"; ctx.shadowBlur = 9; ctx.shadowOffsetY = 4; } D.rr(ctx, px, py, pw, ph, 9); ctx.fillStyle = D.lin(ctx, 0, py, 0, py + ph, dk ? [[0, "#33425a"], [1, "#1d2838"]] : [[0, "#ffffff"], [1, "#d8e0e9"]]); ctx.fill(); ctx.restore(); D.T(ctx, "nitrate", px + pw / 2, py + 12, {s: 12.6, w: 800, c: dk ? "#dbe5f3" : "#33445b"}); D.rr(ctx, px + 6, py + 22, pw - 12, 40, 5); ctx.fillStyle = "#17231d"; ctx.fill(); D.T(ctx, vu ? kg(z.mg) : "?", px + pw / 2, py + 35, {s: 20, w: 800, c: cm}); D.T(ctx, "mg/L", px + pw / 2, py + 53, {s: 12.2, w: 700, c: cm}); D.T(ctx, "limite 50", px + pw / 2, py + 73, {s: 12.4, w: 700, c: dk ? "#dbe5f3" : "#33445b"}); });
      /* ce qui freine la croissance */
      if (!on || t > 7.3){ var li = e.cv.indexOf(e.mi), nm = ["N", "P₂O₅", "K₂O"], mx = x1 - x0 + (mob ? 26 : 40), tt = e.mi >= 0.995 ? ["besoins couverts", "couvert"] : ["il manque " + ["de l'azote N", "du P₂O₅", "du K₂O"][li], "manque " + nm[li]]; if (!on) D.tag(ctx, D.pick(ctx, tt, 13, 800, mx - 16), (x0 + x1) / 2, y0 + 96 , {s: 13, c: e.mi >= 0.995 ? D.GREEN : D.OTX}); }
      /* ---- règle de dose et trois jauges ---- */
      var yc = yb + 8, hc = 610 - yc; D.card(ctx, 10, yc, W - 20, hc); var rx0 = 34, rx1 = W - 34, ry = yc + 40, X = function(v){ return rx0 + v / DM * (rx1 - rx0); }, hx = X(d); G.x0 = rx0; G.x1 = rx1; G.h = [hx, ry];
      D.T(ctx, "dose : " + kg(d) + " kg/ha", 24, yc + 15, {s: 14, w: 800, a: "left"}); if (n && (!on || t >= 12.3)){ var dn = e.b[0] / n * 100; if (dn <= DM){ D.line(ctx, [[X(dn), ry - 9], [X(dn), ry + 9]], D.GREEN, 3); } D.fit(ctx, ["il faut " + ap(dn) + kg(dn) + " kg/ha pour l'azote", "il faut " + ap(dn) + kg(dn)], W - 24, yc + 15, W - 48 - 145, {s: 13, w: 800, c: D.GREEN, a: "right"}); }
      D.raw(ctx, function(){ D.line(ctx, [[rx0, ry], [rx1, ry]], dk ? "#34455f" : "#d5dde7", 5); }); D.line(ctx, [[rx0, ry], [hx, ry]], D.BLUE, 5); if (n && dn <= DM && (!on || t >= 12.3)) D.line(ctx, [[X(dn), ry - 9], [X(dn), ry + 9]], D.GREEN, 3);
      for (i = 0; i <= DM; i += 500) D.T(ctx, kg(i), X(i), ry + 24, {s: 12.2, w: 600, c: D.MUT, a: i ? i === DM ? "center" : "center" : "center"});
      D.raw(ctx, function(){ ctx.save(); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.35)"; ctx.shadowBlur = 6; ctx.shadowOffsetY = 2; } D.rr(ctx, hx - 10, ry - 13, 20, 26, 5); ctx.fillStyle = D.lin(ctx, hx - 10, 0, hx + 10, 0, [[0, "#d9c9a8"], [0.4, "#fbf3e0"], [1, "#c9b68f"]]); ctx.fill(); ctx.restore(); ctx.strokeStyle = "#1a5fa8"; ctx.lineWidth = 2.2; D.rr(ctx, hx - 10, ry - 13, 20, 26, 5); ctx.stroke(); D.line(ctx, [[hx - 6, ry - 8], [hx + 6, ry - 8]], "#a07b3c", 1.4, [2, 2]); D.T(ctx, "kg", hx, ry + 3, {s: 11.4, w: 800, c: "#4c3d22"}); }); if (!on && !st.drag) D.appel(ctx, hx, ry, 15, D.BLUE, st.T);
      var gy = ry + 43, gh = (610 - gy - 6) / 3, gx = mob ? 66 : 74, gw = W - 24 - gx - (mob ? 100 : 142), GM = 300, cl = [CN, CP, CK], nm2 = ["N", "P₂O₅", "K₂O"]; for (i = 0; i < 3; i++){ var yy2 = gy + gh * (i + 0.5) - 3, xb = gx + gw * Math.min(1, e.b[i] / GM), xa2 = gw * Math.min(1, e.a[i] / GM), vis = st.lu > i + 0.5 || !on; D.T(ctx, nm2[i], 24, yy2, {s: 14, w: 800, c: cl[i], a: "left"}); D.raw(ctx, function(){ var cc = D.nt(ctx, cl[i]); D.rr(ctx, gx, yy2 - 6, gw, 12, 6); ctx.fillStyle = dk ? "#2a3b57" : "#e6ebf2"; ctx.fill(); if (xa2 > 1){ ctx.save(); D.rr(ctx, gx, yy2 - 6, gw, 12, 6); ctx.clip(); ctx.fillStyle = cc; ctx.fillRect(gx, yy2 - 6, xa2, 12); if (i === 0 && e.ex){ ctx.fillStyle = D.nt(ctx, D.RED); ctx.fillRect(xb, yy2 - 6, gx + xa2 - xb, 12); } ctx.restore(); } }); D.line(ctx, [[xb, yy2 - 9], [xb, yy2 + 9]], D.INK, 2.6); D.fit(ctx, [k1(e.a[i]) + " pour " + e.b[i] + " kg/ha", k1(e.a[i]) + " pour " + e.b[i], kg(e.a[i]) + " pour " + e.b[i]], W - 24, yy2, W - 24 - gx - gw - 6, {s: 13, w: 800, a: "right"}); }
      V.end();
      /* ---- lectures ---- */
      var v1 = !on || t >= 7.3, v2 = !on || t >= 16.1, dn2 = n ? e.b[0] / n * 100 : 0; ro.set(0, v1 ? k1(e.a[0]) + " kg/ha" : "?"); ro.set(1, v2 ? k1(e.ex) + " kg/ha" : "?"); ro.set(2, vu ? kg(e.mg) + " mg/L" : "?"); ro.set(3, !on || t >= 12.3 ? n ? ap(dn2) + kg(dn2) + " kg/ha" : "pas d'azote" : "?");
      if (on && t < 20) nt("Besoins de la culture : valeurs d'exemple. Dans la règle du bas, le trait noir de chaque jauge marque le besoin.");
      else nt((e.ex ? "Azote en trop : " + k1(e.ex) + " kg/ha, soit " + k1(e.ex) + " × 62/14 ≈ " + kg(e.no) + " kg d'ions nitrate dans 2 000 m³ d'eau : ≈ " + kg(e.mg) + " mg/L (limite pour l'eau potable : 50 mg/L). " : "Aucun azote en trop dans ce modèle. ") + "En éléments, l'engrais apporte aussi " + kg(e.a[1] * 62 / 142) + " kg/ha de phosphore P et " + kg(e.a[2] * 78 / 94) + " kg/ha de potassium K. " + "Modèle simplifié : la culture prend tout l'azote jusqu'à son besoin, tout le reste part avec l'eau infiltrée. Besoins et volume d'eau : valeurs d'exemple.", e.ex ? "warn" : "");
    }
    start(); k.draw(render);
    k.loop(function(){ var dt = tick(); st.T += dt; if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); } else { var g = st.d - st.da; st.jet = D.clamp(st.jet + (g > 3 ? dt * 5 : -dt * 2.5), 0, 1); st.da = Math.abs(g) < 1 ? st.d : st.da + g * Math.min(1, dt * 2.6); } render(); }).play();
  }
});
})();
/* </v8 c6-c10-engrais> */

/* ---------- chimie verte ---------- */
var PRO = [
  {nom: "Estérification directe (éthanoate d'éthyle)", eq: "CH₃COOH + C₂H₅OH → CH₃COOC₂H₅ + H₂O", reac: 106, prod: 88, dech: "eau (18)", pn: "éthanoate d'éthyle"},
  {nom: "Via le chlorure d'éthanoyle (même ester)", eq: "CH₃COCl + C₂H₅OH → CH₃COOC₂H₅ + HCl", reac: 124.5, prod: 88, dech: "HCl (36,5)", pn: "éthanoate d'éthyle"},
  {nom: "Hydratation de l'éthène (éthanol)", eq: "C₂H₄ + H₂O → C₂H₅OH", reac: 46, prod: 46, dech: "aucun", pn: "éthanol"},
  {nom: "Substitution : C₂H₅Br + NaOH (éthanol)", eq: "C₂H₅Br + NaOH → C₂H₅OH + NaBr", reac: 149, prod: 46, dech: "NaBr (103)", pn: "éthanol"},
  {nom: "Fermentation du glucose (éthanol)", eq: "C₆H₁₂O₆ → 2 C₂H₅OH + 2 CO₂", reac: 180, prod: 92, dech: "CO₂ (88)", pn: "éthanol"},
  {nom: "Hydrogénation de l'éthène (éthane)", eq: "C₂H₄ + H₂ → C₂H₆", reac: 30, prod: 30, dech: "aucun", pn: "éthane"}
];
/* <v8 c6-c10-chimie-verte> */
(function(){
var D = SFA.LX8;
/* refonte vague 8 (31/12/2026) : deux synthèses de la même molécule côte à côte ; chaque atome des réactifs s'envole vers le produit (vert) ou vers les déchets (rouge) */
var EL = {C:["#5a6577", 0.4, 12, "carbone"], H:["#eef1f5", 0.27, 1, "hydrogène"], O:["#d63a2f", 0.4, 16, "oxygène"], Cl:["#3f9a55", 0.52, 35.5, "chlore"], Br:["#a9502c", 0.58, 80, "brome"], Na:["#8a5fc4", 0.5, 23, "sodium"]};
/* géométrie 3D calculée (champ de forces MMFF) : e = atomes, rm et r = molécule et place dans les réactifs, pm et p = dans les produits, np = nombre de molécules du produit voulu, br et bp = liaisons */
var GEO = {"hyd":{"e":"C H H C H H O H H","rm":[0,0,0,0,0,0,1,1,1],"pm":[0,0,0,0,0,0,0,0,0],"r":[[-0.67,0.0,0.0],[-1.23,-0.93,0.0],[-1.23,0.93,0.0],[0.67,0.0,0.0],[1.23,-0.93,0.0],[1.23,0.93,0.0],[0.0,-0.3,0.0],[0.76,0.3,0.0],[-0.76,0.3,0.0]],"p":[[-1.22,0.32,0.0],[-2.01,-0.43,0.0],[-1.34,0.96,0.88],[0.15,-0.34,0.0],[0.28,-0.96,0.89],[0.28,-0.96,-0.89],[1.15,0.67,0.0],[-1.34,0.96,-0.88],[2.01,0.22,0.0]],"np":1,"br":[[0,1,1],[0,2,1],[0,3,2],[3,4,1],[3,5,1],[6,7,1],[6,8,1]],"bp":[[0,1,1],[0,2,1],[0,7,1],[0,3,1],[3,4,1],[3,5,1],[3,6,1],[6,8,1]]},"sub":{"e":"C H H H C H H Br Na O H","rm":[0,0,0,0,0,0,0,0,1,1,1],"pm":[0,0,0,0,0,0,0,1,1,0,0],"r":[[0.96,0.45,0.0],[0.96,1.1,0.88],[0.96,1.1,-0.88],[1.88,-0.13,0.0],[-0.24,-0.47,0.0],[-0.27,-1.1,-0.89],[-0.27,-1.1,0.89],[-1.88,0.58,0.0],[-1.55,-0.3,0.0],[0.8,-0.3,0.0],[1.55,0.3,0.0]],"p":[[1.22,0.32,0.0],[2.01,-0.43,0.0],[1.34,0.96,-0.88],[1.34,0.96,0.88],[-0.15,-0.34,0.0],[-0.28,-0.96,-0.89],[-0.28,-0.96,0.89],[1.35,0.0,0.0],[-1.35,0.0,0.0],[-1.15,0.67,0.0],[-2.01,0.22,0.0]],"np":1,"br":[[0,1,1],[0,2,1],[0,3,1],[0,4,1],[4,5,1],[4,6,1],[4,7,1],[9,10,1]],"bp":[[0,1,1],[0,2,1],[0,3,1],[0,4,1],[4,5,1],[4,6,1],[4,9,1],[9,10,1]]},"fer":{"e":"O C H O H C H O H C H O H C H O H C H C H H O H","rm":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"pm":[3,0,0,2,0,0,0,0,0,2,0,2,0,3,1,3,1,1,1,1,1,1,1,1],"r":[[-0.09,-1.34,-0.23],[1.2,-1.02,0.27],[1.22,-1.09,1.36],[2.12,-1.98,-0.24],[1.77,-2.84,0.06],[1.66,0.37,-0.21],[1.77,0.38,-1.3],[2.94,0.71,0.33],[3.52,-0.04,0.12],[0.63,1.41,0.21],[0.64,1.55,1.3],[0.96,2.7,-0.34],[1.92,2.82,-0.16],[-0.76,1.01,-0.26],[-0.8,1.05,-1.36],[-1.73,1.96,0.21],[-1.33,2.84,0.03],[-1.09,-0.41,0.23],[-1.11,-0.42,1.33],[-2.47,-0.87,-0.27],[-2.62,-1.92,-0.03],[-2.54,-0.78,-1.36],[-3.52,-0.12,0.32],[-3.25,0.83,0.3]],"p":[[1.41,0.0,0.0],[-1.22,-0.32,0.0],[-2.01,0.43,0.0],[1.41,0.0,0.0],[-1.34,-0.96,-0.88],[0.15,0.34,0.0],[0.28,0.96,-0.89],[1.15,-0.67,0.0],[-1.34,-0.96,0.88],[0.0,0.0,0.0],[0.28,0.96,0.89],[-1.41,0.0,0.0],[2.01,-0.22,0.0],[0.0,0.0,0.0],[1.34,-0.96,-0.88],[-1.41,0.0,0.0],[-0.28,0.96,-0.89],[-0.15,0.34,0.0],[-0.28,0.96,0.89],[1.22,-0.32,0.0],[2.01,0.43,0.0],[1.34,-0.96,0.88],[-1.15,-0.67,0.0],[-2.01,-0.22,0.0]],"np":2,"br":[[0,1,1],[1,2,1],[1,3,1],[3,4,1],[1,5,1],[5,6,1],[5,7,1],[7,8,1],[5,9,1],[9,10,1],[9,11,1],[11,12,1],[9,13,1],[13,14,1],[13,15,1],[15,16,1],[13,17,1],[17,18,1],[17,19,1],[19,20,1],[19,21,1],[19,22,1],[22,23,1],[17,0,1]],"bp":[[1,2,1],[1,4,1],[1,8,1],[1,5,1],[5,6,1],[5,10,1],[5,7,1],[7,12,1],[19,20,1],[19,21,1],[19,14,1],[19,17,1],[17,18,1],[17,16,1],[17,22,1],[22,23,1],[3,9,2],[9,11,2],[0,13,2],[13,15,2]]},"chl":{"e":"C H H H C O Cl C H H H C H H O H","rm":[0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1],"pm":[0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,1],"r":[[0.94,0.28,0.0],[1.17,0.86,0.9],[1.56,-0.62,0.0],[1.17,0.86,-0.9],[-0.51,-0.11,0.0],[-0.87,-1.28,0.0],[-1.56,1.28,0.0],[1.22,-0.32,0.0],[2.01,0.43,0.0],[1.34,-0.96,0.88],[1.34,-0.96,-0.88],[-0.15,0.34,0.0],[-0.28,0.96,0.89],[-0.28,0.96,-0.89],[-1.15,-0.67,0.0],[-2.01,-0.22,0.0]],"p":[[-2.33,0.79,0.0],[-3.28,0.25,0.0],[-2.28,1.41,-0.9],[-2.28,1.41,0.9],[-1.2,-0.2,0.0],[-1.34,-1.41,0.0],[0.64,0.0,0.0],[2.38,0.47,0.0],[2.4,1.12,-0.88],[2.4,1.12,0.88],[3.28,-0.15,0.0],[1.13,-0.4,0.0],[1.12,-1.03,-0.9],[1.12,-1.03,0.9],[-0.01,0.46,0.0],[-0.64,0.0,0.0]],"np":1,"br":[[0,1,1],[0,2,1],[0,3,1],[0,4,1],[4,5,2],[4,6,1],[7,8,1],[7,9,1],[7,10,1],[7,11,1],[11,12,1],[11,13,1],[11,14,1],[14,15,1]],"bp":[[0,1,1],[0,2,1],[0,3,1],[0,4,1],[4,5,2],[4,14,1],[14,11,1],[11,12,1],[11,13,1],[11,7,1],[7,8,1],[7,9,1],[7,10,1],[6,15,1]]},"est":{"e":"C H H H C O O C H H H C H H O H H","rm":[0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,0],"pm":[0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,1,1],"r":[[1.3,-0.13,0.0],[1.61,-0.68,0.9],[1.79,0.84,0.0],[1.61,-0.68,-0.9],[-0.18,0.05,0.0],[-0.78,1.12,0.0],[-0.85,-1.12,0.0],[1.22,-0.32,0.0],[2.01,0.43,0.0],[1.34,-0.96,0.88],[1.34,-0.96,-0.88],[-0.15,0.34,0.0],[-0.28,0.96,0.89],[-0.28,0.96,-0.89],[-1.15,-0.67,0.0],[-2.01,-0.22,0.0],[-1.79,-0.85,0.0]],"p":[[-2.33,-0.79,0.0],[-3.28,-0.25,0.0],[-2.28,-1.41,0.9],[-2.28,-1.41,-0.9],[-1.2,0.2,0.0],[-1.34,1.41,0.0],[0.0,-0.3,0.0],[2.38,-0.47,0.0],[2.4,-1.12,0.88],[2.4,-1.12,-0.88],[3.28,0.15,0.0],[1.13,0.4,0.0],[1.12,1.03,0.9],[1.12,1.03,-0.9],[-0.01,-0.46,0.0],[-0.76,0.3,0.0],[0.76,0.3,0.0]],"np":1,"br":[[0,1,1],[0,2,1],[0,3,1],[0,4,1],[4,5,2],[4,6,1],[6,16,1],[7,8,1],[7,9,1],[7,10,1],[7,11,1],[11,12,1],[11,13,1],[11,14,1],[14,15,1]],"bp":[[0,1,1],[0,2,1],[0,3,1],[0,4,1],[4,5,2],[4,14,1],[14,11,1],[11,12,1],[11,13,1],[11,7,1],[7,8,1],[7,9,1],[7,10,1],[6,16,1],[6,15,1]]}};
var PRO = {
  hyd: {nom: "hydratation de l'éthène", ct: "hydratation", R: [["éthène", "C₂H₄", 28], ["eau", "H₂O", 18]], P: ["éthanol", "C₂H₅OH", 46], D: null, eq: "C₂H₄ + H₂O → C₂H₅OH", mot: "Une addition garde tous les atomes ; mais celle-ci demande un catalyseur acide et une température élevée."},
  sub: {nom: "substitution du bromoéthane", ct: "substitution", R: [["bromoéthane", "C₂H₅Br", 109], ["soude", "NaOH", 40]], P: ["éthanol", "C₂H₅OH", 46], D: ["NaBr", "NaBr", 103], eq: "C₂H₅Br + NaOH → C₂H₅OH + NaBr", mot: "Le brome, très lourd, et le sodium finissent dans le bromure de sodium."},
  fer: {nom: "fermentation du glucose", ct: "fermentation", R: [["glucose", "C₆H₁₂O₆", 180]], P: ["éthanol", "2 C₂H₅OH", 92], D: ["CO₂", "2 CO₂", 88], eq: "C₆H₁₂O₆ → 2 C₂H₅OH + 2 CO₂", mot: "La fermentation perd du CO₂, mais elle part d'une matière renouvelable et se fait vers 30 °C, dans l'eau."},
  chl: {nom: "par le chlorure d'éthanoyle", ct: "par le chlorure", R: [["chlorure d'éthanoyle", "CH₃COCl", 78.5], ["éthanol", "C₂H₅OH", 46]], P: ["éthanoate d'éthyle", "CH₃COOC₂H₅", 88], D: ["HCl", "HCl", 36.5], eq: "CH₃COCl + C₂H₅OH → CH₃COOC₂H₅ + HCl", mot: "Le chlorure d'éthanoyle réagit vite et totalement, mais il libère HCl, un gaz corrosif à traiter."},
  est: {nom: "estérification directe", ct: "par l'acide", R: [["acide éthanoïque", "CH₃COOH", 60], ["éthanol", "C₂H₅OH", 46]], P: ["éthanoate d'éthyle", "CH₃COOC₂H₅", 88], D: ["eau", "H₂O", 18], eq: "CH₃COOH + C₂H₅OH → CH₃COOC₂H₅ + H₂O", mot: "L'estérification ne rejette que de l'eau, mais elle est lente et limitée : son rendement est plus faible sans déplacement de l'équilibre."}
};
var CMP = [["hyd-sub", "Éthanol : hydratation ou substitution"], ["hyd-fer", "Éthanol : hydratation ou fermentation"], ["fer-sub", "Éthanol : fermentation ou substitution"], ["est-chl", "Éthanoate d'éthyle : par l'acide ou par le chlorure"]];
SFA.sim({
  id: "c6-c10-chimie-verte", ch: "c10", tag: "Chimie verte",
  titre: "Chimie verte : où finissent les atomes de départ ?",
  resume: "Deux façons de fabriquer la même molécule : suis chaque atome jusqu'au produit ou jusqu'aux déchets, et compare l'économie d'atomes.",
  but: "Deux synthèses de la même molécule, côte à côte. Glisse la poignée du milieu pour faire avancer les deux réactions : chaque atome des réactifs part dans le produit voulu (vert) ou dans les déchets (rouge). Clique un atome pour le suivre, tourne les molécules en glissant, puis baisse le rendement : qu'est-ce qui change, qu'est-ce qui ne change pas ?",
  aRetenir: "Économie d'atomes = M(produit voulu) / somme des M(réactifs), coefficients compris. Elle se lit sur l'équation : une addition garde tous les atomes (100 %), une substitution rejette un sous-produit. Facteur E = masse de déchets / masse de produit obtenu : il dépend aussi du rendement. La chimie verte cherche une économie d'atomes élevée et un facteur E proche de 0.",
  piege: "Économie d'atomes et rendement sont deux choses différentes : avec un rendement de 100 %, la substitution du bromoéthane envoie quand même 69 % de la masse des réactifs dans les déchets. Et la masse ne dit pas tout : l'eau est un déchet inoffensif, le chlorure d'hydrogène non. Solvants, catalyseurs et énergie ne sont pas comptés ici.",
  build: function(k, S){
    var H = 620, c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), G = {}, TF = 25;
    var st = {av: 0, r: 100, play: false, T: 0, a: 0, b: 0.25, sel: null, drag: null, vu: 1};
    var cmp = k.select("Comparaison", CMP, CMP[0][0], function(){ stop(); st.sel = null; st.av = 0; st.play = true; });
    var rd = k.slider("Rendement des deux synthèses", 40, 100, 5, 100, "%", function(v){ stop(); st.r = v; st.av = 1; st.play = false; });
    k.button("Faire réagir", function(){ stop(); st.av = 0; st.play = true; }, true);
    var demo = D.demo(k, start);
    var ro = k.readouts(["Économie d'atomes, A", "Économie d'atomes, B", "Facteur E, A", "Facteur E, B"]), nt = D.note(k);
    function stop(){ if (demo.on){ demo.stop(); st.a = D.clamp(st.a, -1, 1); st.r = Math.round(st.r / 5) * 5; rd.set(st.r); } }
    function start(){ cmp.set(CMP[0][0]); st.sel = null; st.play = false; st.b = 0.25; drive(0); }
    function drive(t){ st.av = D.ease(D.u(t, 1.7, 6.2)); st.r = D.lerp(100, 60, D.ease(D.u(t, 15.4, 17.4))); rd.set(Math.round(st.r)); st.a = 0.45 * Math.sin(st.T * 0.7); }
    function reac(id){ return PRO[id].R.reduce(function(s, q){ return s + q[2]; }, 0); }
    function calc(id){ var m = reac(id), p = PRO[id].P[2], r = st.r / 100, x = r * st.av; return {m: m, ea: p / m, p: p * x, d: (m - p) * x, n: m * (1 - x), E: (m - p * r) / (p * r)}; }
    function gr(v){ return D.nz(v + 1e-9, 1) + " g"; }
    function pc(v){ return D.nz(v * 100, 1) + " %"; }
    function pe(v){ return D.fx(v * 100, 0) + " %"; }
    function fe(v){ return D.nz(v, 2); }
    /* ---- gestes : poignée d'avancement, atome, rotation ---- */
    c.pointer(function(type, q){ var p = V.pt(q), pr = G.h && Math.abs(p.x - G.h[0]) < 20 && Math.abs(p.y - G.h[1]) < 22, h = pr ? null : near(p), dans = p.y > 118 && p.y < 500;
      if (type === "move"){ c.cv.style.cursor = pr ? "ns-resize" : h ? "pointer" : dans ? "grab" : "default"; return; }
      if (type === "down" && (dans || pr)){ stop(); st.play = false; st.drag = pr ? "av" : "vue"; st.x0 = p.x; st.y0 = p.y; st.a0 = st.a; st.b0 = st.b; st.mv = 0; st.hit = h; }
      if (type === "drag" && st.drag){ st.mv = Math.max(st.mv, Math.hypot(p.x - st.x0, p.y - st.y0)); if (st.drag === "av") st.av = D.clamp((p.y - G.rail[0]) / (G.rail[1] - G.rail[0]), 0, 1); else if (st.mv > 4){ st.a = st.a0 + (p.x - st.x0) * 0.012; st.b = D.clamp(st.b0 + (p.y - st.y0) * 0.012, -0.6, 0.6); } }
      if (type === "up"){ if (st.drag === "vue" && st.mv <= 4) st.sel = st.hit; st.drag = null; } });
    function near(p){ var b = null, bd = 1e9; (G.at || []).forEach(function(z){ var d = Math.hypot(p.x - z.x, p.y - z.y); if (d < Math.max(z.r + 3, 9) && d - z.z * 0.01 < bd){ bd = d - z.z * 0.01; b = {c: z.c, i: z.i}; } }); return b; }
    /* ---- dessin ---- */
    function ball(ctx, x, y, r, col, al){ if (r < 0.4) return; ctx.save(); ctx.globalAlpha *= al == null ? 1 : al; ctx.fillStyle = D.rad(ctx, x - r * 0.35, y - r * 0.4, r * 0.1, r * 1.25, [[0, D.shade(col, 0.62)], [0.42, D.shade(col, 0.08)], [1, D.shade(col, -0.34)]]); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "rgba(19,35,58,.3)"; ctx.lineWidth = 0.7; ctx.stroke(); ctx.restore(); }
    function rot(p){ var ca = Math.cos(st.a), sa = Math.sin(st.a), cb = Math.cos(st.b), sb = Math.sin(st.b), x = p[0] * ca + p[2] * sa, z = -p[0] * sa + p[2] * ca; return [x, p[1] * cb - z * sb, p[1] * sb + z * cb]; }
    /* range n molécules (tailles [l, h] en Å) dans une zone : en ligne ou en colonne, à la plus grande échelle ; lab = place du nom sous chaque molécule */
    function range(S1, x, y, w, h, lab, mx, lig){ var g = lab ? 22 : 12, sw = 0, sh = 0, mw = 0, mh = 0, n = S1.length, o = []; S1.forEach(function(s){ sw += s[0]; sh += s[1]; mw = Math.max(mw, s[0]); mh = Math.max(mh, s[1]); });
      var e1 = Math.min(mx, (w - g * (n - 1)) / sw, (h - lab) / mh), e2 = Math.min(mx, w / mw, (h - lab * n - 4 * (n - 1)) / sh), li = n === 1 || (lig == null ? e1 >= e2 : lig), e = li ? e1 : e2, q, u;
      if (li){ u = (w - sw * e - g * (n - 1)) / n; q = x; S1.forEach(function(s){ var l = s[0] * e + u; o.push([q + l / 2, y + (h - lab) / 2, y + h - lab / 2 + 1, l + g * 0.6]); q += l + g; }); }
      else { u = (h - lab * n - sh * e) / n; q = y; S1.forEach(function(s){ var l = s[1] * e + u + lab; o.push([x + w / 2, q + (l - lab) / 2, q + l - lab / 2 + 1, w]); q += l; }); } return {e: e, o: o, li: li}; }
    function taille(g, mol, pos, m){ var X0 = 9, X1 = -9, Y0 = 9, Y1 = -9, Z = 0; g[mol].forEach(function(q, i){ if (q !== m) return; var p = g[pos][i], r = EL[g.el[i]][1]; X0 = Math.min(X0, p[0] - r); X1 = Math.max(X1, p[0] + r); Y0 = Math.min(Y0, p[1] - r); Y1 = Math.max(Y1, p[1] + r); Z = Math.max(Z, Math.abs(p[2])); }); return [X1 - X0 + 0.3, Y1 - Y0 + 0.35 + Z * 0.3]; }
    function bac(ctx, x, y, w, h, col, t1, vide){ var dk = D.dk(ctx), cn = D.nt(ctx, col); D.raw(ctx, function(){ D.rr(ctx, x, y, w, h, 10); ctx.fillStyle = D.lin(ctx, 0, y, 0, y + h, [[0, D.rgba(cn, dk ? 0.10 : 0.05)], [1, D.rgba(cn, dk ? 0.24 : 0.17)]]); ctx.fill();
        ctx.strokeStyle = D.rgba(cn, vide ? 0.45 : 0.9); ctx.lineWidth = 2.2; if (vide) ctx.setLineDash([5, 4]); ctx.beginPath(); ctx.moveTo(x - 3, y); ctx.lineTo(x + 1, y + 5); ctx.lineTo(x + 1, y + h - 11); ctx.quadraticCurveTo(x + 1, y + h - 1, x + 11, y + h - 1); ctx.lineTo(x + w - 11, y + h - 1); ctx.quadraticCurveTo(x + w - 1, y + h - 1, x + w - 1, y + h - 11); ctx.lineTo(x + w - 1, y + 5); ctx.lineTo(x + w + 3, y); ctx.stroke(); ctx.setLineDash([]); }); G.lb.push([t1, x + w / 2, y + h - 12, w - 14, col]); }
    function synthese(ctx, id, ci, x, w, L){ var pr = PRO[id], g = GEO[id], n = g.el.length, i, m, av = st.av, nr = pr.R.length, np = Math.max.apply(0, g.pm) + 1, dk = D.dk(ctx), SR = [], SP = [], SD = []; G.lb = [];
      for (m = 0; m < nr; m++) SR.push(taille(g, "rm", "r", m)); for (m = 0; m < np; m++) (m < g.np ? SP : SD).push(taille(g, "pm", "p", m));
      D.fit(ctx, [(ci ? "B · " : "A · ") + pr.nom, (ci ? "B · " : "A · ") + pr.ct], x + w / 2, L.t, w, {s: 15, w: 800});
      var zr = range(SR, x, L.r0, w, L.r1 - L.r0, 19, 30, L.lig), zp = range(SP, x + 6, L.p0 + 4, w - 12, L.p1 - L.p0 - 26, 0, 30), zd = SD.length ? range(SD, x + 6, L.d0 + 4, w - 12, L.d1 - L.d0 - 26, 0, 30) : null, lp = D.u(av, 0.75, 1), y = L.fl;
      bac(ctx, x, L.p0, w, L.p1 - L.p0, D.GREEN, ["produit voulu : " + pr.P[1] + ", " + gr(pr.P[2]), "produit : " + pr.P[1] + ", " + gr(pr.P[2]), pr.P[1] + ", " + gr(pr.P[2]), pr.P[1]]); bac(ctx, x, L.d0, w, L.d1 - L.d0, D.RED, pr.D ? ["déchet : " + pr.D[1] + ", " + gr(pr.D[2]), pr.D[1] + ", " + gr(pr.D[2])] : ["déchet : aucun"], !pr.D);
      ctx.save(); ctx.globalAlpha = 1 - 0.8 * Math.min(D.u(av, 0.1, 0.2), 1 - D.u(av, 0.88, 0.97)); pr.R.forEach(function(q, j){ var o = zr.o[j]; D.fit(ctx, [q[0] + " " + q[1] + ", " + gr(q[2]), q[1] + ", " + gr(q[2])], o[0], o[2], o[3] - 4, {s: 13.5, w: 700}); }); if (nr === 2 && zr.li) D.T(ctx, "+", zr.o[0][0] + zr.o[0][3] / 2 + 4.4, zr.o[0][1], {s: 20, w: 800, c: D.MUT}); else if (nr === 2) D.T(ctx, "+", x + 7, (zr.o[0][2] + zr.o[1][1]) / 2 + 2, {s: 18, w: 800, c: D.MUT}); ctx.restore();
      D.arrow(ctx, x + w / 2, L.r1 + 4, x + w / 2, L.p0 - 6, D.rgba(D.MUT, 0.75), 2.6, 10);
      /* places de départ, d'arrivée et du moment */
      var A = [], dec = pr.D ? 0.28 : 0.14; for (i = 0; i < n; i++){ var a0 = rot(g.r[i]), a1 = rot(g.p[i]), o0 = zr.o[g.rm[i]], dd = g.pm[i] >= g.np, z = dd ? zd : zp, o1 = z.o[dd ? g.pm[i] - g.np : g.pm[i]], u = D.ease(D.u(av, dd ? 0.12 : dec, dd ? 0.86 : 1)), R = EL[g.el[i]][1] * 1.12;
        A.push({c: ci, i: i, dd: dd, u: u, x0: o0[0] + a0[0] * zr.e, y0: o0[1] - a0[1] * zr.e, r0: R * zr.e, x: D.lerp(o0[0] + a0[0] * zr.e, o1[0] + a1[0] * z.e, u) + (dd ? 1 : -1) * Math.sin(u * 3.1416) * Math.min(16, w * 0.09), y: D.lerp(o0[1] - a0[1] * zr.e, o1[1] - a1[1] * z.e, u), z: D.lerp(a0[2], a1[2], u), r: R * D.lerp(zr.e, z.e, u)}); }
      /* empreinte des réactifs, colorée selon la destination de chaque atome */
      if (av > 0.03) D.raw(ctx, function(){ var al = Math.min(1, av * 4); g.br.forEach(function(b){ D.line(ctx, [[A[b[0]].x0, A[b[0]].y0], [A[b[1]].x0, A[b[1]].y0]], dk ? "rgba(150,170,200," + 0.35 * al + ")" : "rgba(90,105,125," + 0.3 * al + ")", 1.6); });
        A.forEach(function(q){ var col = D.nt(ctx, q.dd ? D.RED : D.GREEN); ctx.save(); ctx.globalAlpha = al; D.disc(ctx, q.x0, q.y0, q.r0, dk ? D.N.card : "#ffffff"); D.disc(ctx, q.x0, q.y0, q.r0, D.rgba(col, dk ? 0.42 : 0.3)); ctx.strokeStyle = D.rgba(col, 0.85); ctx.lineWidth = 1.3; ctx.beginPath(); ctx.arc(q.x0, q.y0, q.r0, 0, 6.2832); ctx.stroke(); ctx.restore(); }); });
      /* liaisons : celles qui durent restent, les autres se rompent au départ ou se forment à l'arrivée */
      var B = {}; g.br.forEach(function(b){ B[Math.min(b[0], b[1]) + "," + Math.max(b[0], b[1])] = [b[2], 0]; }); g.bp.forEach(function(b){ var q = Math.min(b[0], b[1]) + "," + Math.max(b[0], b[1]); B[q] = [B[q] ? B[q][0] : 0, b[2]]; });
      var J = A.map(function(q){ return {z: q.z, a: q}; }); Object.keys(B).forEach(function(q){ var s = q.split(","), a = A[s[0]], b = A[s[1]], v = B[q], f = D.u(av, 0.86, 0.98), i0 = 1 - D.u(av, 0.02, 0.14), or = av < 0.5 ? v[0] : v[1], al = v[0] && v[1] ? 1 : v[0] ? i0 : f; if (v[0] !== v[1] && v[0] && v[1]) or = av < 0.12 ? v[0] : av > 0.9 ? v[1] : Math.min(v[0], v[1]); if (al > 0) J.push({z: Math.min(a.z, b.z) - 0.05, b: [a, b, or || 1, al]}); });
      J.sort(function(p, q){ return p.z - q.z; }); D.raw(ctx, function(){ J.forEach(function(q){ if (q.a){ ball(ctx, q.a.x, q.a.y, q.a.r, EL[g.el[q.a.i]][0]); return; } var a = q.b[0], b = q.b[1], lg = Math.hypot(b.x - a.x, b.y - a.y) || 1, nx = -(b.y - a.y) / lg, ny = (b.x - a.x) / lg, e = Math.min(a.r, b.r), dl = q.b[2] === 2 ? [-1, 1] : [0]; ctx.save(); ctx.globalAlpha = q.b[3]; dl.forEach(function(s){ var ox = nx * s * e * 0.52, oy = ny * s * e * 0.52, lw = q.b[2] === 2 ? e * 0.5 : e * 0.78; D.line(ctx, [[a.x + ox, a.y + oy], [b.x + ox, b.y + oy]], dk ? "#5f7391" : "#7b8899", lw); D.line(ctx, [[a.x + ox - nx * lw * 0.15, a.y + oy - ny * lw * 0.15], [b.x + ox - nx * lw * 0.15, b.y + oy - ny * lw * 0.15]], dk ? "#90a4c2" : "#c3ccd8", lw * 0.36); }); ctx.restore(); }); });
      /* charges des ions */
      if (id === "sub") A.forEach(function(q){ var e = g.el[q.i], s = e === "Na" ? "+" : e === "Br" && av > 0.5 || e === "O" && av < 0.5 ? "−" : null, al = e === "Na" ? 1 : e === "O" ? 1 - D.u(av, 0.02, 0.14) : D.u(av, 0.86, 0.98); if (s && al > 0.02){ ctx.save(); ctx.globalAlpha = al; D.raw(ctx, function(){ D.T(ctx, s, q.x, q.y, {s: Math.max(13, q.r * 1.5), w: 800, c: "#ffffff"}); }); ctx.restore(); } });
      G.lb.forEach(function(q){ D.fit(ctx, q[0], q[1], q[2], q[3], {s: 13.5, w: 800, c: q[4], halo: av > 0.05}); });
      A.forEach(function(q){ G.at.push(q); if (st.sel && st.sel.c === ci && st.sel.i === q.i) G.sel = {q: q, e: g.el[q.i], x: x, w: w, d: pr.D ? pr.D[0] : "", p: pr.P[0]}; }); }
    /* barre des masses : 100 % de la masse des réactifs */
    function barre(ctx, id, ci, x, y, w, W){ var z = calc(id), pr = PRO[id], h = 23, dk = D.dk(ctx), a = z.p / z.m * w, b = z.d / z.m * w, n = w - a - b, vu = !demo.on || demo.t >= 10; D.T(ctx, (ci ? "B" : "A") + " : " + gr(z.m) + " de réactifs", x, y, {s: 13.5, w: 800, a: "left"});
      var eq = "économie d'atomes " + (vu ? pe(z.ea) : "?"); D.fit(ctx, [eq, vu ? pe(z.ea) : "?"], x + w, y, w - D.tw(ctx, (ci ? "B" : "A") + " : " + gr(z.m) + " de réactifs", 13.5, 800) - 12, {s: 13.5, w: 800, a: "right", c: vu ? (z.ea > 0.75 ? D.GREEN : z.ea < 0.6 ? D.RED : D.OTX) : D.MUT}); y += 11;
      D.raw(ctx, function(){ var cg = D.nt(ctx, D.GREEN), cr = D.nt(ctx, D.RED), gg = dk ? "#34455f" : "#ccd5e0"; ctx.save(); D.rr(ctx, x, y, w, h, 6); ctx.clip(); ctx.fillStyle = gg; ctx.fillRect(x, y, w, h); if (n > 1){ ctx.strokeStyle = dk ? "rgba(255,255,255,.07)" : "rgba(255,255,255,.55)"; ctx.lineWidth = 3; for (var i = -2; i < w / 9; i++){ ctx.beginPath(); ctx.moveTo(x + a + i * 11, y + h); ctx.lineTo(x + a + i * 11 + 12, y); ctx.stroke(); } }
          ctx.fillStyle = D.lin(ctx, 0, y, 0, y + h, [[0, D.shade(cg, 0.16)], [1, D.shade(cg, -0.1)]]); ctx.fillRect(x, y, a, h); ctx.fillStyle = D.lin(ctx, 0, y, 0, y + h, [[0, D.shade(cr, 0.16)], [1, D.shade(cr, -0.1)]]); ctx.fillRect(x + w - b, y, b, h); ctx.restore(); ctx.strokeStyle = dk ? "rgba(255,255,255,.2)" : "rgba(19,35,58,.25)"; ctx.lineWidth = 1; D.rr(ctx, x + 0.5, y + 0.5, w - 1, h - 1, 6); ctx.stroke(); });
      function seg(L, x0, l, col){ var t = D.pick(ctx, L, 13.5, 800, l - 8); if (D.tw(ctx, t, 13.5, 800) <= l - 8) D.raw(ctx, function(){ D.T(ctx, t, x0 + l / 2, y + h / 2 + 0.5, {s: 13.5, w: 800, c: col}); }); }
      var fin = st.av > 0.985; if (a > 0) seg(fin ? [pr.P[0] + " " + gr(z.p), gr(z.p)] : [""], x, a, dk ? "#0c1626" : "#ffffff"); if (b > 0) seg(fin ? [pr.D[0] + " " + gr(z.d), gr(z.d)] : [""], x + w - b, b, dk ? "#0c1626" : "#ffffff"); if (n > 1) seg(st.av < 0.02 ? ["pas encore transformé", "réactifs"] : fin ? ["non transformé " + gr(z.n), gr(z.n)] : [""], x + a, n, dk ? "#dbe5f3" : "#33445b"); }
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 565, id = cmp.value.split("-"), A = PRO[id[0]], B = PRO[id[1]], za = calc(id[0]), zb = calc(id[1]), t = demo.t, on = demo.on, dk = D.dk(ctx), q;
      /* ---- bandeau ---- */
      if (on){ q = D.titre(t, [[0, "Même molécule, deux chemins", ["lequel gaspille le moins d'atomes ?"]],
          [1.7, "Où vont les atomes de départ ?", ["vert : dans l'éthanol · rouge : dans les déchets", "vert : produit · rouge : déchets"]],
          [6.4, [["B : 69 % finissent en déchets", D.RED]], ["103 g de NaBr pour 149 g de réactifs ; A : aucun déchet", "103 g de NaBr pour 149 g de réactifs"]],
          [10, [["Économie d'atomes : ", D.INK], ["100 %", D.GREEN], [" et ", D.INK], ["31 %", D.RED]], ["M(produit) / somme des M(réactifs) : 46/46 et 46/149", "M(produit)/M(réactifs) : 46/46 et 46/149"]],
          [15.2, "Et si le rendement baisse ?", ["une partie des réactifs n'est pas transformée", "des réactifs ne sont pas transformés"]],
          [17.6, [["Économie d'atomes : ", D.INK], ["toujours 31 %", D.RED]], ["elle ne dépend que de l'équation", "elle ne dépend que de l'équation"]],
          [20.8, [["Facteur E de B : 2,2 → 4,4", D.RED]], ["4,4 kg de déchets par kg d'éthanol, au rendement de 60 %", "4,4 kg de déchets par kg d'éthanol"]]]); D.head(ctx, W, q[1], q[2]); }
      else { var ca = za.ea > 0.75 ? D.GREEN : za.ea < 0.6 ? D.RED : D.OTX, cb = zb.ea > 0.75 ? D.GREEN : zb.ea < 0.6 ? D.RED : D.OTX; D.head(ctx, W, [["Économie d'atomes : ", D.INK], [pe(za.ea), ca], [" et ", D.INK], [pe(zb.ea), cb]], st.av < 0.985 && !st.play ? ["glisse la poignée vers le bas : les atomes se réarrangent", "glisse la poignée vers le bas"] : ["rendement " + D.fx(st.r, 0) + " % : facteur E = " + fe(za.E) + " (A) et " + fe(zb.E) + " (B)", "rendement " + D.fx(st.r, 0) + " % : E = " + fe(za.E) + " et " + fe(zb.E)]); }
      /* ---- les deux synthèses ---- */
      D.card(ctx, 10, 90, W - 20, 414); var gm = mob ? 26 : 34, cw = (W - 20 - gm - (mob ? 14 : 28)) / 2, xa = 10 + (mob ? 7 : 14), xb = W - xa - cw, L = mob ? {lig: false, t: 109, r0: 122, r1: 296, p0: 320, p1: 408, d0: 418, d1: 497} : {lig: true, t: 111, r0: 124, r1: 250, p0: 276, p1: 384, d0: 396, d1: 496}; G.at = []; G.sel = null;
      synthese(ctx, id[0], 0, xa, cw, L); synthese(ctx, id[1], 1, xb, cw, L);
      /* rail et poignée d'avancement */
      var hx = W / 2, r0 = 142, r1 = 478, hy = D.lerp(r0, r1, st.av); G.rail = [r0, r1]; G.h = [hx, hy]; D.raw(ctx, function(){ D.line(ctx, [[hx, r0], [hx, r1]], dk ? "#34455f" : "#d5dde7", 5); }); D.line(ctx, [[hx, r0], [hx, hy]], D.BLUE, 5); D.dot(ctx, hx, hy, D.BLUE, 9); D.raw(ctx, function(){ D.line(ctx, [[hx - 3, hy - 2], [hx + 3, hy - 2]], "#1a5fa8", 1.4); D.line(ctx, [[hx - 3, hy + 2], [hx + 3, hy + 2]], "#1a5fa8", 1.4); }); if (!on && !st.play && st.av < 0.02) D.appel(ctx, hx, hy, 10, D.BLUE, st.T);
      /* atome choisi */
      if (G.sel){ q = G.sel; var tx = [EL[q.e][3] + ", " + D.nz(EL[q.e][2], 1) + " g/mol : " + (q.q.dd ? "déchet (" + q.d + ")" : "dans le produit"), q.e + " (" + D.nz(EL[q.e][2], 1) + ") : " + (q.q.dd ? "déchet" : "produit"), q.e + " : " + (q.q.dd ? "déchet" : "produit")], ts = D.pick(ctx, tx, 13, 800, q.w - 18), tw = D.tagW(ctx, ts, 13) / 2, col = q.q.dd ? D.RED : D.GREEN; [[q.q.x0, q.q.y0, q.q.r0], [q.q.x, q.q.y, q.q.r]].forEach(function(z){ ctx.strokeStyle = D.INK; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.arc(z[0], z[1], z[2] + 3, 0, 6.2832); ctx.stroke(); }); if (q.q.u > 0.05) D.line(ctx, [[q.q.x0, q.q.y0 + q.q.r0 + 4], [q.q.x, q.q.y - q.q.r - 4]], D.rgba(col, 0.8), 1.8, [5, 4]); D.tag(ctx, ts, D.clamp(q.q.x, q.x + tw, q.x + q.w - tw), (L.r1 + L.p0) / 2, {s: 13, c: col}); }
      /* ---- masses ---- */
      D.card(ctx, 10, 512, W - 20, 100); barre(ctx, id[0], 0, 24, 526, W - 48, W); barre(ctx, id[1], 1, 24, 574, W - 48, W); V.end();
      /* ---- lectures ---- */
      var v1 = !on || t >= 10, v2 = !on || t >= 20.8; ro.set(0, v1 ? pc(za.ea) : "?"); ro.set(1, v1 ? pc(zb.ea) : "?"); ro.set(2, v2 ? fe(za.E) : "?"); ro.set(3, v2 ? fe(zb.E) : "?");
      if (!v1) nt("Pour une mole de chaque réactif. A : " + A.eq + ". B : " + B.eq + ".");
      else nt("<b>A, " + A.nom + "</b> : " + A.mot + " <b>B, " + B.nom + "</b> : " + B.mot + " Masses pour une mole de réaction ; à moins de 100 % de rendement, le modèle laisse le reste des réactifs non transformé et le compte dans les déchets.");
    }
    Object.keys(GEO).forEach(function(q){ GEO[q].el = GEO[q].e.split(" "); });
    start(); k.draw(render);
    k.loop(function(){ var dt = tick(); st.T += dt; if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); } else if (st.play){ st.av = Math.min(1, st.av + dt / 3.8); if (st.av >= 1) st.play = false; } render(); }).play();
  }
});
})();
/* </v8 c6-c10-chimie-verte> */
})();
