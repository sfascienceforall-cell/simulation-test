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
/* Chapitre 1 : calcul numérique et expressions algébriques
   Ce fichier est chargé avant les autres chapitres : il contient aussi les aides de dessin communes M3.* */
window.M3 = window.M3 || {};
(function(){
var S = window.SFA, M3 = window.M3;
var SERIF = "'STIX Two Text','Cambria Math',serif";
M3.serif = SERIF;
/* taille de texte adaptée à la largeur du canevas (lisible sur téléphone) */
M3.sz = function(c, n){ return Math.max(12, Math.min(n, c.W / 26)); };
/* ratio du canevas : bas sur grand écran (vignettes, colonne large), plus haut sur téléphone */
M3.fit = function(c, desk, mob){
  var orig = c.resize;
  c.resize = function(){ var w = c.cv.parentNode ? c.cv.parentNode.clientWidth : 600; c.ratio = w >= 440 ? desk : mob; orig(); };
  c.resize();
};
/* arrondi au pas, borné */
M3.snap = function(v, step, lo, hi){ var r = Math.round(v / step) * step; r = Math.round(r * 1e6) / 1e6; return Math.max(lo, Math.min(hi, r)); };
/* nombre entre parenthèses s'il est négatif */
M3.par = function(v, d){ var t = S.fmt(v, d === undefined ? 0 : d); return v < 0 ? "(" + t + ")" : t; };
/* poignée à saisir : anneau coloré avec une prise */
M3.handle = function(c, x, y, col, on, r){
  var ctx = c.ctx; r = r || 11; if (!isFinite(x) || !isFinite(y)) return;
  ctx.save(); ctx.setLineDash([]);
  ctx.beginPath(); ctx.arc(x, y, r + (on ? 7 : 5), 0, 7); ctx.fillStyle = S.draw.tint(col, on ? 0.28 : 0.16); ctx.fill();
  ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fillStyle = "#fff"; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = col; ctx.stroke();
  ctx.beginPath(); ctx.arc(x, y, r * 0.38, 0, 7); ctx.fillStyle = col; ctx.fill();
  ctx.restore();
};
/* glisser-déposer : getHandles() → [{id,x,y,r}] ; onDrag(id, p) doit appeler k.redraw() */
M3.drag = function(c, getHandles, onDrag, onUp){
  var sel = null;
  function hit(p){ var best = null, bd = 1e9; (getHandles() || []).forEach(function(h){ var d = Math.hypot(p.x - h.x, p.y - h.y); if (d < (h.r || 26) && d < bd){ bd = d; best = h; } }); return best; }
  c.pointer(function(t, p){
    if (t === "down"){ sel = hit(p); if (sel) c.cv.style.cursor = "grabbing"; }
    if ((t === "down" || t === "drag") && sel) onDrag(sel.id, p, sel);
    if (t === "move") c.cv.style.cursor = hit(p) ? "grab" : "default";
    if (t === "up"){ var was = sel; sel = null; c.cv.style.cursor = "default"; if (was && onUp) onUp(was.id, p); }
  });
  return function(){ return sel && sel.id; };
};
/* hachures diagonales dans un rectangle */
M3.hatch = function(c, x, y, w, h, col){
  var ctx = c.ctx; ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
  ctx.strokeStyle = col; ctx.lineWidth = 1.6; ctx.globalAlpha = 0.55; ctx.beginPath();
  for (var i = -h; i < w + h; i += 9){ ctx.moveTo(x + i, y + h); ctx.lineTo(x + i + h, y); }
  ctx.stroke(); ctx.restore();
};
/* cote : trait avec deux petits repères et une étiquette (horizontale ou verticale) */
M3.dim = function(c, x1, y1, x2, y2, label, col, side){
  var ctx = c.ctx, P = S.draw.palette; col = col || P.grey;
  var vert = Math.abs(x1 - x2) < Math.abs(y1 - y2);
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2);
  if (vert){ ctx.moveTo(x1 - 4, y1); ctx.lineTo(x1 + 4, y1); ctx.moveTo(x2 - 4, y2); ctx.lineTo(x2 + 4, y2); }
  else { ctx.moveTo(x1, y1 - 4); ctx.lineTo(x1, y1 + 4); ctx.moveTo(x2, y2 - 4); ctx.lineTo(x2, y2 + 4); }
  ctx.stroke(); ctx.restore();
  if (label !== "" && label != null) S.draw.label(c, label, (x1 + x2) / 2 + (vert ? (side || -1) * 0 : 0), (y1 + y2) / 2, {color:col, size:M3.sz(c, 12.5), math:true});
};
/* texte « riche » : les parties entre « » sont surlignées ; centré en cx */
M3.rich = function(c, s, cx, y, size, col, hl){
  var ctx = c.ctx, parts = String(s).split(/(«[^»]*»)/).filter(function(p){ return p !== ""; });
  ctx.save(); ctx.font = "700 " + size + "px " + SERIF; ctx.textBaseline = "middle"; ctx.textAlign = "left";
  var ws = parts.map(function(p){ var h = p.charAt(0) === "«"; var t = h ? p.slice(1, -1) : p; return {t:t, h:h, w:ctx.measureText(t).width + (h ? 12 : 0)}; });
  var tot = ws.reduce(function(a, p){ return a + p.w; }, 0), x = cx - tot / 2;
  ws.forEach(function(p){
    if (p.h){ S.draw.rrect(c, x, y - size * 0.78, p.w, size * 1.56, 7); ctx.fillStyle = S.draw.tint(hl || S.draw.palette.amber, 0.22); ctx.fill(); ctx.lineWidth = 1.6; ctx.strokeStyle = hl || S.draw.palette.amber; ctx.stroke(); }
    ctx.fillStyle = col || S.draw.palette.ink; ctx.fillText(p.t, x + (p.h ? 6 : 0), y + 1); x += p.w;
  });
  ctx.restore(); return tot;
};
/* droite numérique : o = {x0,x1,y,step,dec,from,to,fo,too,color,mark,markColor,marks:[{v,ok}],L,R,thick}
   from/to = ±Infinity possibles ; renvoie la fonction X(v) */
M3.nline = function(c, S2, o){
  var ctx = c.ctx, P = S.draw.palette, L = o.L == null ? 26 : o.L, R = o.R == null ? c.W - 26 : o.R, y = o.y, col = o.color || P.green, fs = M3.sz(c, 12.5);
  function X(v){ return L + (v - o.x0) / (o.x1 - o.x0) * (R - L); }
  ctx.save();
  /* rail */
  S.draw.rrect(c, L - 12, y - 4, R - L + 24, 8, 4); ctx.fillStyle = "#e9edf3"; ctx.fill();
  ctx.strokeStyle = P.axis; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(R + 12, y); ctx.lineTo(R + 4, y - 5); ctx.moveTo(R + 12, y); ctx.lineTo(R + 4, y + 5); ctx.stroke();
  var st = o.step || 1, i;
  ctx.font = "700 " + (fs - 1) + "px Mulish, system-ui, sans-serif"; ctx.fillStyle = "#5f6b7a"; ctx.textAlign = "center"; ctx.textBaseline = "top"; ctx.strokeStyle = P.axis; ctx.lineWidth = 1.5;
  var ntick = Math.round((o.x1 - o.x0) / st), skip = Math.max(1, Math.ceil(ntick / Math.max(4, Math.floor((R - L) / 34))));
  for (i = 0; i <= ntick; i++){ var v = Math.round((Math.ceil(o.x0 / st - 1e-9) + i) * st * 1e9) / 1e9; if (v > o.x1 + 1e-9) break;
    ctx.beginPath(); ctx.moveTo(X(v), y - 6); ctx.lineTo(X(v), y + 6); ctx.stroke();
    if (i % skip === 0) ctx.fillText(S.fmt(v, o.dec === undefined ? 2 : o.dec), X(v), y + 12); }
  /* zone solution */
  if (o.from !== undefined){
    var a = Math.max(o.x0, Math.min(o.x1, o.from)), b = Math.max(o.x0, Math.min(o.x1, o.to));
    if (b >= a && !(o.to < o.x0) && !(o.from > o.x1)){
      var th = o.thick || 9; S.draw.rrect(c, X(a), y - th / 2, Math.max(2, X(b) - X(a)), th, th / 2); ctx.fillStyle = col; ctx.fill();
      ctx.fillStyle = col;
      if (!isFinite(o.to) || o.to > o.x1){ ctx.beginPath(); ctx.moveTo(R + 14, y); ctx.lineTo(R + 4, y - 9); ctx.lineTo(R + 4, y + 9); ctx.closePath(); ctx.fill(); }
      if (!isFinite(o.from) || o.from < o.x0){ ctx.beginPath(); ctx.moveTo(L - 14, y); ctx.lineTo(L - 4, y - 9); ctx.lineTo(L - 4, y + 9); ctx.closePath(); ctx.fill(); }
    }
    [[o.from, o.fo], [o.to, o.too]].forEach(function(p){ if (isFinite(p[0]) && p[0] >= o.x0 - 1e-9 && p[0] <= o.x1 + 1e-9){
      ctx.beginPath(); ctx.arc(X(p[0]), y, 8, 0, 7); ctx.fillStyle = p[1] ? "#fff" : col; ctx.fill(); ctx.lineWidth = 3.2; ctx.strokeStyle = col; ctx.stroke(); } });
  }
  (o.marks || []).forEach(function(m){ var cc = m.ok ? P.green : P.red; ctx.beginPath(); ctx.arc(X(m.v), y - 17, 4.2, 0, 7); ctx.fillStyle = S.draw.tint(cc, 0.85); ctx.fill(); ctx.lineWidth = 1.5; ctx.strokeStyle = "#fff"; ctx.stroke(); });
  if (o.mark !== undefined){
    var mc = o.markColor || P.red, mx = X(o.mark);
    S.draw.dot(c, mx, y, 7.5, mc);
    if (o.markLabel !== false) S.draw.label(c, o.markText || S.fmt(o.mark, o.dec === undefined ? 2 : o.dec), mx, y - 27, {color:mc, size:fs});
  }
  ctx.restore(); return X;
};
/* « x + 3 », « 2x − 1 »… pour a x + b */
M3.side = function(a, b, d){
  d = d === undefined ? 2 : d; var s = "";
  if (a !== 0) s += (a === 1 ? "" : a === -1 ? "−" : S.fmt(a, d)) + "x";
  if (b !== 0 || a === 0){ if (s === "") s = S.fmt(b, d); else s += (b > 0 ? " + " : " − ") + S.fmt(Math.abs(b), d); }
  return s;
};
})();

/* ---------- Chapitre 1 ---------- */
/* <v8 m3-c01-carre> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : un carré de carreaux de 1 cm² ; a en bleu, b en vert, les deux rectangles ab en orange ; l'égalité s'ouvre pour laisser entrer 2ab */
var M = D.M, H = 620, nz = function(v){ return D.nz(v, 2); };
SFA.sim({
  id:"m3-c01-carre", ch:"c01", tag:"Géométrie", titre:"Le carré de côté a + b",
  resume:"Un carré de côté 3 + 2 contient 25 carreaux. 3² + 2² n'en donne que 13 : il manque deux rectangles, 2ab.",
  but:"Glisse le point bleu pour changer a, le point vert pour changer b. Écarte les quatre morceaux, puis active « Ne garder que a² + b² » pour voir ce qui manque. Cherche ensuite a et b pour que les deux rectangles fassent 24 cm² à eux deux.",
  aRetenir:"(a + b)² = a² + 2ab + b² : le grand carré contient un carré a², un carré b² et deux rectangles a × b.",
  piege:"(a + b)² n'est pas a² + b². Il manque les deux rectangles, 2ab : avec des longueurs, 2ab n'est jamais nul.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 25.5, T0 = 0, G = {}, drag = null, vu = false, wake = 3, v = {};
    var a = k.slider("a", 1, 8, 0.5, 3, "cm", stop), b = k.slider("b", 1, 8, 0.5, 2, "cm", stop), sp = k.slider("Écarter les morceaux", 0, 1, 0.05, 0, "", stop);
    var er = k.toggle("Ne garder que a² + b² (l'erreur)", false, stop);
    var demo = D.demo(k, function(){ er.set(false); drive(0); }), ro = k.readouts(["(a + b)²", "a² + b²", "2ab", "Il manque à a² + b²"]), nt = D.note(k);
    /* v : a, b, e = écart, fa, fb, fr = part remplie de a², b² et des rectangles, o = place de 2ab dans l'égalité, mv = en train de changer */
    function lire(){ v = {a:+a.value, b:+b.value, e:+sp.value, fa:1, fb:1, fr:er.value ? 0 : 1, o:er.value ? 0 : 1, er:!!er.value, mv:false, tot:true}; }
    function stop(){ demo.stop(); lire(); }
    function drive(t){ var e = function(p, q){ return D.ease(D.u(t, p, q)); }, l = function(p, q){ return D.u(t, p, q); }, g = e(17.3, 19.3);
      v = {a:3 + g, b:2 + g, e:e(13, 14) * (1 - e(16.3, 17.2)) + 0.5 * e(19.9, 20.7), fa:l(0.4, 2.1), fb:l(2.2, 3.0), fr:l(7.2, 8.9), o:e(7.2, 8.4), er:false, mv:t >= 17.2 && t < 19.5, tot:t >= 3.3};
      a.set(Math.round(v.a * 2) / 2); b.set(Math.round(v.b * 2) / 2); sp.set(Math.round(v.e * 20) / 20); }
    var TI = [[0, [["("], ["3", "BL"], [" + "], ["2", "VE"], [")², c'est "], ["3²", "BL"], [" + "], ["2²", "VE"], [" ?"]]],
      [3.3, [["13 carreaux", "RO"], [" sur 25"]], ["3² = 9 et 2² = 4 : le carré n'est pas plein"]],
      [7.1, "On remplit les deux rectangles"],
      [9.1, [["Il manquait "], ["12 carreaux", "OR"]], ["deux rectangles de 3 sur 2"]],
      [13, [["Quatre morceaux : 25 carreaux"]]],
      [17.2, [["On allonge "], ["*a*", "BL"], [" et "], ["*b*", "VE"]]],
      [19.6, [["Non : il manque toujours "], ["2*ab*", "OR"]], ["49 = 16 + 24 + 9, et pas 16 + 9"]]];
    /* ---- gestes ---- */
    c.pointer(function(type, q){ var p = V.pt(q), best = null, bd = 32; (G.h || []).forEach(function(h){ var d = Math.hypot(p.x - h[1], p.y - h[2]); if (d < bd){ bd = d; best = h[0]; } });
      if (type === "move"){ c.cv.style.cursor = best ? "grab" : "default"; return; } if (type === "down" && best){ stop(); drag = {id:best, p:p, b:v.b, u:G.u}; vu = true; }
      if (type === "drag" && drag){ var z; if (drag.id === "a"){ var r = D.clamp((p.x - G.x0) / (G.sd), 0.05, 0.95); z = v.b * r / (1 - r); a.set(D.clamp(Math.round(z * 2) / 2, 1, 8)); } else { z = drag.b + ((p.x - drag.p.x) + (p.y - drag.p.y)) / 2 / drag.u * 1.4; b.set(D.clamp(Math.round(z * 2) / 2, 1, 8)); } lire(); }
      if (type === "up"){ drag = null; wake = 2; } render(); });
    /* ---- un morceau : carreaux de 1 cm², remplis un par un ---- */
    function morceau(ctx, X, Y, w, h, u, col, f, rouge){ var nx = Math.ceil(w - 1e-6), ny = Math.ceil(h - 1e-6), i, j, n = 0, lim = f * nx * ny, g = Math.min(1.4, u * 0.05), plein = M.pale(ctx, col, 0.70).slice(1), vif = M.pale(ctx, col, 0.35).slice(1), vide = M.pale(ctx, "CL", 0.72).slice(1);
      D.raw(ctx, function(){ for (j = 0; j < ny; j++) for (i = 0; i < nx; i++){ var cw = Math.min(1, w - i) * u - 2 * g, ch = Math.min(1, h - j) * u - 2 * g; if (cw < 0.4 || ch < 0.4){ n++; continue; } ctx.fillStyle = n < lim ? (n > lim - 1.4 && f < 1 ? vif : plein) : vide; ctx.fillRect(X + i * u + g, Y + j * u + g, cw, ch); n++; } });
      var pth = function(x){ x.rect(X, Y, w * u, h * u); }; if (rouge) M.hach(ctx, pth, "RO", 9, [X, Y, X + w * u, Y + h * u]); M.line(ctx, [[X, Y], [X + w * u, Y], [X + w * u, Y + h * u], [X, Y + h * u], [X, Y]], rouge ? "RO" : f > 0 ? col : "GR", rouge || f > 0 ? 2.2 : 1.3, rouge ? [6, 4] : null); }
    function nom(ctx, X, Y, pw, ph, t, n, col){ var m = Math.min(pw, ph), s = D.clamp(m * 0.34, 15, 30), s2 = D.clamp(s * 0.66, 14, 19); if (M.w(ctx, n, s2) > pw - 12) n = n.replace(" cm²", ""); if (ph > 50 && pw > 42){ M.T(ctx, t, X + pw / 2, Y + ph / 2 - s * 0.36, {s:s, c:col, a:"center"}); M.T(ctx, n, X + pw / 2, Y + ph / 2 + s * 0.62, {s:s2, c:col, a:"center"}); } else if (m > 17) M.T(ctx, t, X + pw / 2, Y + ph / 2 + 1, {s:s, c:col, a:"center"}); }
    /* ---- image complète ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), on = demo.on, t = demo.t, mob = W < 420, h = D.titre(t, TI), A = v.a, B = v.b, s = A + B, aa = A * A, bb = B * B, ab2 = 2 * A * B, tot = s * s, plein = v.fr >= 1, mv = v.mv, q = function(x){ return mv ? "?" : nz(x); };
      M.page(ctx, W, H);
      if (on) M.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.25)); else if (v.er) M.head(ctx, W, [["Il manque "], [nz(ab2) + " cm²", "RO"]], [nz(A) + "² + " + nz(B) + "² = " + nz(aa + bb) + ", alors que le carré fait " + nz(tot) + " cm²", nz(aa + bb) + " au lieu de " + nz(tot)]); else M.head(ctx, W, [["("], [nz(A), "BL"], [" + "], [nz(B), "VE"], [")² = " + nz(tot)]], [nz(aa) + " + " + nz(ab2) + " + " + nz(bb) + " : les deux rectangles comptent", nz(aa) + " + " + nz(ab2) + " + " + nz(bb)]);
      /* ---- l'égalité, et dessous les nombres ; la place de 2ab s'ouvre quand les rectangles se remplissent ---- */
      var E = mob ? 29 : 38, y1 = 118, y2 = y1 + E * 1.12, long = !mv && [aa, ab2, bb].some(function(z){ return nz(z).length > 4; }), N = (mob ? 19 : 23) - (long ? mob ? 4 : 5 : 0), faux = v.o < 0.02, sg = faux ? (v.tot ? " ≠ " : " = ") : v.o < 0.98 ? " = " : " = ", X = 0, seg = [];
      function add(tx, col, num, nc, al){ var w = M.w(ctx, tx, E); seg.push({t:tx, c:col, x:X, w:w * (al == null ? 1 : al), al:al == null ? 1 : al, n:num, nc:nc || col}); X += w * (al == null ? 1 : al); }
      add("(", "EN"); add("*a*", "BL"); add(" + ", "EN", null); add("*b*", "VE"); add(")^{2}", "EN"); var xt = X; add(sg, faux && v.tot ? "RO" : "EN", sg.trim()); add("*a*^{2}", "BL", v.fa < 1 ? String(Math.floor(v.fa * 9 + 1e-6)) : q(aa)); add(" + ", "EN", "+", "EN", v.o); add("2*ab*", "OR", plein || !on ? q(ab2) : "?", "OR", v.o); add(" + ", "EN", "+"); add("*b*^{2}", "VE", v.fb < 1 ? String(Math.floor(v.fb * 4 + 1e-6)) : q(bb)); if (faux && !v.tot) add(" ?", "GR");
      var xe = (W - X) / 2; seg.forEach(function(z){ ctx.save(); ctx.globalAlpha *= z.al < 1 ? D.u(z.al, 0.9, 1) : 1; M.T(ctx, z.t, xe + z.x, y1, {s:E, c:z.c}); if (z.n != null) M.T(ctx, z.n, xe + z.x + z.w / 2, y2, {s:N, c:z.nc, a:"center"}); ctx.restore(); }); M.T(ctx, v.tot ? q(tot) : "?", xe + xt / 2, y2, {s:N, a:"center"});
      /* ---- le grand carré ---- */
      var gm = mob ? 20 : 26, S0 = Math.min(W - (mob ? 58 : 84), 372), sd = S0 * (1 - 0.6 / s), u = (sd - gm * 0.5) / s, g = gm * v.e, x0 = (W - s * u - g) / 2 + 12, y0 = (mob ? 394 : 390) - (s * u + g) / 2; G.x0 = x0; G.u = u; G.sd = s * u; var xb = x0 + A * u + g, yb = y0 + A * u + g, pw = A * u, pb = B * u, R = v.er;
      morceau(ctx, xb, y0, B, A, u, "OR", v.fr, R); morceau(ctx, x0, yb, A, B, u, "OR", v.fr, R); morceau(ctx, x0, y0, A, A, u, "BL", v.fa); morceau(ctx, xb, yb, B, B, u, "VE", v.fb);
      if (v.fa >= 1) nom(ctx, x0, y0, pw, pw, "*a*^{2}", q(aa) + (mv ? "" : " cm²"), "BL"); if (v.fb >= 1) nom(ctx, xb, yb, pb, pb, "*b*^{2}", q(bb) + (mv ? "" : " cm²"), "VE"); if (v.fr >= 1 || R){ var cr = R ? "RO" : "OR"; nom(ctx, xb, y0, pb, pw, "*ab*", q(A * B) + (mv ? "" : " cm²"), cr); nom(ctx, x0, yb, pw, pb, "*ab*", q(A * B) + (mv ? "" : " cm²"), cr); }
      /* cotes : la même coupe en haut et à gauche */
      var yc = y0 - 20, xc = x0 - 22, cs = mob ? 17 : 19, la = mv ? "*a*" : "*a* = " + nz(A), lb = mv ? "*b*" : "*b* = " + nz(B); if (pw < M.w(ctx, la, cs) + 30) la = "*a*"; if (pb < M.w(ctx, lb, cs) + 34) lb = "*b*"; M.cote(ctx, x0, yc, x0 + pw, yc, la, "BL", cs); M.cote(ctx, xb, yc, xb + pb, yc, lb, "VE", cs); M.cote(ctx, xc, y0, xc, y0 + pw, "*a*", "BL", cs); M.cote(ctx, xc, yb, xc, yb + pb, "*b*", "VE", cs);
      G.h = [["a", x0 + pw + g / 2, yc], ["b", xb + pb, yb + pb]]; M.poi(ctx, G.h[0][1], yc, "BL", 7.5, on || vu ? null : T0); M.poi(ctx, G.h[1][1], G.h[1][2], "VE", 7.5, on || vu ? null : T0 + 0.5);
      M.leg(ctx, W, H - 22, [["un carreau : 1 cm²", "GR"]].concat(on && t < 9.1 ? [] : [[R ? "*ab* : oublié deux fois" : "*ab* : deux fois", R ? "RO" : "OR"]]), mob ? 15.5 : 17); V.end();
      /* cases et note : « ? » tant que le titre n'a rien donné */
      var s1 = on && t < 3.3, s2 = on && t < 9.1; ro.set(0, s1 || mv ? "?" : nz(tot) + " cm²"); ro.set(1, s1 || mv ? "?" : nz(aa + bb) + " cm²"); ro.set(2, s2 || mv ? "?" : nz(ab2) + " cm²"); ro.set(3, s2 || mv ? "?" : nz(tot - aa - bb) + " cm²");
      nt(on ? (s1 ? "Un carré de côté 3 + 2, en carreaux de 1 cm². On remplit 3², puis 2²." : s2 ? "3² + 2² = 13 carreaux, mais le carré de côté 5 en contient 25." : mv ? "On change a et b : les quatre morceaux restent." : "Le carré de côté " + nz(s) + " contient " + nz(aa) + " + " + nz(ab2) + " + " + nz(bb) + " = " + nz(tot) + " carreaux.") : R ? "a² + b² = " + nz(aa + bb) + " cm² : sans les deux rectangles hachurés, il manque 2ab = 2 × " + nz(A) + " × " + nz(B) + " = " + nz(ab2) + " cm²." : "(" + nz(A) + " + " + nz(B) + ")² = " + nz(aa) + " + 2 × " + nz(A) + " × " + nz(B) + " + " + nz(bb) + " = " + nz(tot) + " cm².", R ? "warn" : ""); }
    drive(0); k.draw(function(){ if (!demo.on) lire(); wake = 2; render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); render(); } else if ((wake -= dt) > 0 || !vu || drag) render(); }).play();
  }
});
})();
/* </v8 m3-c01-carre> */
/* <v8 m3-c01-tuiles> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : douze pièces sur un plateau (un grand carré x², des barres x, des petits carrés 1) ; on essaie 1 et 6, puis 2 et 3, pour former un rectangle plein */
var Q = D.Q, H = 620, BX = "#2f6fbe", BO = "#e58a24", BV = "#2f9d6e", TB = "#1a5fa8", TO = "#b35c00", TV = "#0f7a5c", RG = "#c8372d", AM = 1.45, BM = 1.24, EP = 0.30, DA = -0.10, DB = -0.14;
var DF = [0, 5, 7, 6, 8], PF = [0, 6, 12, 8, 15];
function sg(n, un, pl){ return n + " " + (n > 1 ? pl : un); }
SFA.sim({
  id:"m3-c01-tuiles", ch:"c01", tag:"Factorisation", titre:"Tuiles algébriques : un trinôme devient un rectangle",
  resume:"Un grand carré x², 5 barres x et 6 petits carrés : avec 2 et 3, ils forment un rectangle plein de côtés x + 2 et x + 3.",
  but:"Choisis un trinôme à factoriser, puis tire les deux poignées (ou règle m et n) jusqu'à ce que toutes les pièces forment un rectangle, sans trou ni pièce en trop. Glisse dans le vide pour tourner le plateau.",
  aRetenir:"x² + (m + n)x + mn = (x + m)(x + n). Pour factoriser, cherche deux nombres dont la somme est m + n et le produit mn.",
  piege:"Un bon produit ne suffit pas : 1 × 6 = 6, mais 1 + 6 = 7 et il faudrait 7 barres au lieu de 5. Donc x² + 5x + 6 = (x + 2)(x + 3), pas (x + 1)(x + 6).",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 26.5, T0 = 0, G = {age:{}}, drag = null, vu = false, orb = Q.orbite(c);
    var m = k.slider("m", 1, 6, 1, 2, "", stop), n = k.slider("n", 1, 6, 1, 3, "", stop), x = k.slider("x (longueur d'une barre)", 2, 6, 0.5, 4, "", stop);
    var tg = k.seg("Trinôme à factoriser", [[0, "Libre"], [1, "x²+5x+6"], [2, "x²+7x+12"], [3, "x²+6x+8"], [4, "x²+8x+15"]], 0, stop);
    var demo = D.demo(k, function(){ tg.set(0); orb.remet(); drive(0); }), ro = k.readouts(["Forme développée", "Forme factorisée", "Aire pour ce x"]), nt = D.note(k);
    function stop(){ demo.stop(); }
    /* ---- position des pièces (en unités du dessin, centrées) : rectangle m × n avec s barres et p petits carrés disponibles ---- */
    function pose(M, N, X, s, p){ var L = [], T = [], i, j, r = 0, lb = Math.max(0, s - M - N), lu = Math.max(0, p - M * N), A = Math.max(X + N, lu ? X + 0.6 + 1.25 * Math.ceil(lu / 4) : 0), oy = lb || lu ? 1.55 : 0, B = X + M + oy;
      function put(t, i, cx, cy, g, h){ L.push({k:t + i, t:t, x:cx - A / 2, y:cy - B / 2, g:g || 0, h:h || 0}); } put("c", 0, X / 2, oy + X / 2);
      for (j = 0; j < M + N; j++){ var bas = j < M, cx = bas ? X / 2 : X + j - M + 0.5, cy = oy + (bas ? X + j + 0.5 : X / 2); if (j < s) put("b", j, cx, cy, bas ? 1 : 0); else T.push({x:cx - A / 2, y:cy - B / 2, w:bas ? X : 1, h:bas ? 1 : X}); } for (; j < s; j++) put("b", j, X / 2, 0.5, 1, j - M - N);
      for (j = 0; j < M; j++) for (i = 0; i < N; i++, r++) if (r < p) put("u", r, X + i + 0.5, oy + X + j + 0.5); else T.push({x:X + i + 0.5 - A / 2, y:oy + X + j + 0.5 - B / 2, w:1, h:1}); for (i = 0; r < p; r++, i++) put("u", r, X + 1.1 + 1.25 * Math.floor(i / 4), 0.5, 0, i % 4);
      return {L:L, T:T, A:A, B:B, oy:oy, lb:lb, lu:lu, hb:Math.max(0, M + N - s), hu:Math.max(0, M * N - p)}; }
    function range(){ var L = [{k:"c0", t:"c", x:-2.9, y:-0.85, g:0, h:0}], i; for (i = 0; i < 5; i++) L.push({k:"b" + i, t:"b", x:0.02 + i * 1.14, y:-0.85, g:0, h:0}); for (i = 0; i < 6; i++) L.push({k:"u" + i, t:"u", x:-4.4 + i * 1.5, y:2.35, g:0, h:0}); return {L:L, T:[]}; }
    var R0 = range();
    function drive(t){ if (t < 3.3 || t >= 9.3){ m.set(2); n.set(3); } else { m.set(1); n.set(6); } x.set(t < 21.1 ? 4 : t < 23.5 ? 2 : 4.5); }
    var TI = [[0, "12 pièces : un rectangle plein ?"],
      [3.3, "On essaie avec 1 et 6"],
      [6, [["Il manque "], ["2 barres", RG]], ["1 + 6 = 7 barres, mais on n'en a que 5"]],
      [9.3, "On essaie avec 2 et 3"],
      [12, [["2 et 3 : "], ["rectangle plein", TV]], ["2 + 3 = 5 barres et 2 × 3 = 6 petits carrés"]],
      [16, [["Ses côtés : "], ["x + 2", TO], [" et "], ["x + 3", TO]]],
      [20, [["Oui : x² + 5x + 6 = (x + 2)(x + 3)"]], ["somme 5, produit 6, quelle que soit la longueur x"]]];
    /* ---- gestes : les deux poignées du rectangle, sinon on tourne le plateau ---- */
    c.pointer(function(type, q){ var p = V.pt(q), best = null, bd = 30; (G.h || []).forEach(function(h){ var d = Math.hypot(p.x - h[1], p.y - h[2]); if (d < bd){ bd = d; best = h[0]; } });
      if (orb.geste(type, p, !!best || p.y > 424)) return; if (type === "move"){ c.cv.style.cursor = best || p.y < 424 ? "grab" : "default"; return; }
      if (type === "down" && best){ var z = G.Y.inv(p.x, p.y, 0); stop(); vu = true; drag = {id:best, z:z, v0:best === "n" ? +n.value : +m.value, e:G.e, Y:G.Y}; }
      if (type === "drag" && drag){ var w = drag.Y.inv(p.x, p.y, 0); if (drag.id === "n") n.set(D.clamp(Math.round(drag.v0 + (w[0] - drag.z[0]) / drag.e), 1, 6)); else m.set(D.clamp(Math.round(drag.v0 + (w[1] - drag.z[1]) / drag.e), 1, 6)); }
      if (type === "up") drag = null; });
    /* ---- une pièce : prisme posé, tourné de g quarts de tour ; lettre écrite à plat sur le dessus ---- */
    function piece(ctx, Y, o, X, e, al){ var w = (o.t === "c" ? X : 1) - 0.07, h = (o.t === "u" ? 1 : X) - 0.07, th = EP * e, z0 = (o.h || 0) * EP * 1.05 * e + (o.z || 0), g = o.g * Math.PI / 2, cg = Math.cos(g), sn = Math.sin(g), col = o.t === "c" ? BX : o.t === "b" ? BO : BV, i, P; if (Y.n) col = D.shade(col, -0.18);
      P = [[-w, -h], [w, -h], [w, h], [-w, h]].map(function(q){ return [(o.x + (q[0] * cg - q[1] * sn) / 2) * e + DA, (o.y + (q[0] * sn + q[1] * cg) / 2) * e + DB]; }); ctx.save(); if (al != null) ctx.globalAlpha *= al;
      if (z0 > 0.01 && !o.h) Y.poly(ctx, P.map(function(q){ return [q[0] + z0 * 0.25, q[1] + z0 * 0.25, 0.004]; }), Y.n ? "#000814" : "#1c2f4a", 0.16);
      for (i = 0; i < 4; i++){ var a = P[i], b = P[(i + 1) % 4], nx = b[1] - a[1], ny = -(b[0] - a[0]), L = Math.hypot(nx, ny); if (Y.prof(nx, ny) <= 1e-6) continue; Y.poly(ctx, [[a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z0 + th], [a[0], a[1], z0 + th]], D.shade(col, -0.14 - 0.17 * Math.max(0, nx / L))); }
      Y.poly(ctx, P.map(function(q){ return [q[0], q[1], z0 + th]; }), D.shade(col, 0.13)); ctx.strokeStyle = D.shade(col, 0.42); ctx.lineWidth = 1; ctx.beginPath(); P.forEach(function(q, j){ var r = Y.I(q[0], q[1], z0 + th); ctx[j ? "lineTo" : "moveTo"](r[0], r[1]); }); ctx.closePath(); ctx.stroke();
      var s = (o.t === "c" ? Math.min(1.7, X * 0.42) : o.t === "b" ? 0.86 : 0.7) * e * 100; if (s * 0.0088 * Y.S > 9) Y.plan(ctx, [o.x * e + DA, o.y * e + DB, z0 + th], [0.01, 0, 0], [0, 0.01, 0], function(q){ q.font = (o.t === "u" ? "800 " : "italic 800 ") + s + "px Mulish, system-ui, sans-serif"; q.textAlign = "center"; q.textBaseline = "middle"; q.fillStyle = "#ffffff"; q.fillText(o.t === "c" ? "x²" : o.t === "b" ? "x" : "1", 0, s * 0.04); }); ctx.restore(); }
    /* ---- image complète ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), d = +tg.value, e0 = function(p, q){ return D.ease(D.u(t, p, q)); };
      var M = +m.value, N = +n.value, X = +x.value, s, p, P, e, qq = false, mv = false, i;
      if (on){ s = 5; p = 6; X = 4 - 2 * e0(21.1, 21.9) + 2.5 * e0(23.5, 24.5); mv = t > 21.1 && t < 21.95 || t > 23.5 && t < 24.55; e = 0.222 + 0.06 * e0(9.5, 11.5); var A1 = pose(1, 6, 4, 5, 6), A2 = pose(2, 3, X, 5, 6), deA = t < 9.3 ? R0 : A1, aB = t < 9.3 ? A1 : A2, t0 = t < 9.3 ? 3.3 : 9.3; P = {T:t >= 5.9 && t < 9.3 ? A1.T : [], A:aB.A, B:aB.B, oy:0, lb:0, lu:0, hb:t < 9.3 ? 2 : 0, hu:0};
        P.L = deA.L.map(function(o, j){ var f = aB.L[j], u = D.u(t, t0 + 0.05 + j * 0.13, t0 + 0.75 + j * 0.13), w = D.ease(u), sa = t < 3.3 ? Math.sin(Math.PI * D.u(t, 0.25 + j * 0.2, 0.65 + j * 0.2)) * 0.13 : 0; return {k:o.k, t:o.t, x:D.lerp(o.x, f.x, w), y:D.lerp(o.y, f.y, w), g:D.lerp(o.g, f.g, w), h:0, z:Math.sin(Math.PI * u) * 0.34 + sa}; }); qq = t < 3.3; }
      else { s = d ? DF[d] : M + N; p = d ? PF[d] : M * N; P = pose(M, N, X, s, p); var eT = Math.min(2.2 / Math.max(7.8, P.A), 1.86 / Math.max(6.5, P.B)); e = G.e = drag || !G.e ? G.e || eT : G.e + (eT - G.e) * Math.min(1, G.dt * 7); }
      G.e = e; var ok = !P.hb && !P.hu && !P.lb && !P.lu, fac = "(x + " + M + ")(x + " + N + ")", dev = "x² + " + s + "x + " + p, pb = [];
      if (P.hb) pb.push("il manque " + sg(P.hb, "barre", "barres")); if (P.lb) pb.push(sg(P.lb, "barre", "barres") + " en trop"); if (P.hu) pb.push("il manque " + sg(P.hu, "petit carré", "petits carrés")); if (P.lu) pb.push(sg(P.lu, "petit carré", "petits carrés") + " en trop");
      Q.fond(ctx, c.W, c.H); if (on) Q.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.25)); else if (ok) Q.head(ctx, W, [[dev + " = ", 0], [fac, TV]], [d ? "rectangle plein, sans trou ni pièce en trop" : "1 grand carré, " + sg(s, "barre", "barres") + ", " + sg(p, "petit carré", "petits carrés"), "rectangle plein"]); else Q.head(ctx, W, [[pb[0].charAt(0).toUpperCase() + pb[0].slice(1), RG]], pb.length > 1 ? "et " + pb[1] : "avec " + M + " et " + N + ", le rectangle n'est pas plein");
      /* ---- le plateau ---- */
      var SS = Math.min((W - 22) / 4.66, 112), Y = G.Y = Q.cadre(SS, W * 0.5, mob ? 240 : 242, dk, orb, [[-AM, -BM, 0.2], [AM, -BM, 0.2], [AM, BM, 0.1], [-AM, BM, 0.1], [AM, BM, -0.3]], W, 84, 412), bois = dk ? ["#7d6547", "#574430", "#483725"] : ["#dcb888", "#b98d58", "#a37844"], r = 0.07, hr = 0.10;
      Q.scene(ctx, function(){ Y.socle(ctx, -AM, AM, -BM, BM, {sol:dk ? "#8797ad" : "#f1f5f9", ep:0.12, tranche:bois}); Y.boite(ctx, -AM, -BM, 0, 2 * AM, r, hr, bois); Y.boite(ctx, -AM, -BM, 0, r, 2 * BM, hr, bois);
        P.T.forEach(function(o){ var a = o.x - o.w / 2, b = o.y - o.h / 2, q = [[a + 0.06, b + 0.06], [a + o.w - 0.06, b + 0.06], [a + o.w - 0.06, b + o.h - 0.06], [a + 0.06, b + o.h - 0.06]].map(function(z){ return [z[0] * e + DA, z[1] * e + DB, 0.003]; }); Y.poly(ctx, q, "#e0452f", 0.20); q.push(q[0]); D.line(ctx, q.map(function(z){ return Y.I(z[0], z[1], z[2]); }), RG, 2, [5, 4]); });
        var vus = {}; var Z = P.L.map(function(o){ if (!on){ if (G.age[o.k + d] == null) G.age[o.k + d] = T0; var u = D.u(T0 - G.age[o.k + d], 0, 0.3); o.z = (1 - D.ease(u)) * 0.35; vus[o.k + d] = 1; } return o; }); if (!on) for (i in G.age) if (!vus[i]) delete G.age[i];
        Z.sort(function(a, b){ return ((a.z > 0.02 ? 50 : 0) + a.h * 0.6 + Y.prof(a.x, a.y)) - ((b.z > 0.02 ? 50 : 0) + b.h * 0.6 + Y.prof(b.x, b.y)); }); Z.forEach(function(o){ piece(ctx, Y, o, X, e); });
        /* côtés du rectangle, tracés sur le plateau */
        var cote = on ? t < 9.3 ? D.u(t, 5.7, 6.1) : D.u(t, 11.8, 12.3) : 1, a0 = -P.A / 2 * e + DA, b0 = (P.oy - P.B / 2) * e + DB, a1 = a0 + X * e, b1 = b0 + X * e, a2 = a1 + N * e, b2 = b1 + M * e, oc = 0.10, fs = mob ? 15 : 18, gr = on && t >= 16 && t < 20 ? 1.25 + 0.12 * Math.sin(T0 * 5) : 1, tx = function(s, a, b, col){ var q = Y.I(a, b, 0); D.T(ctx, s, q[0], q[1], {s:fs * gr, w:800, c:dk ? D.nt(ctx, col) : col}); };
        if (cote > 0){ ctx.save(); ctx.globalAlpha = cote; var tr = function(p, q, col){ D.line(ctx, [Y.I(p[0], p[1], 0), Y.I(q[0], q[1], 0)], col, 3.4); }; var bb = b2 + oc, aa = a2 + oc, of = mob ? 0.16 : 0.13;
          tr([a0, bb], [a1 - 0.015, bb], TB); tr([a1 + 0.015, bb], [a2, bb], BO); tr([aa, b0], [aa, b1 - 0.015], TB); tr([aa, b1 + 0.015], [aa, b2], BO); tx("x", (a0 + a1) / 2, bb + of, TB); tx(String(N), (a1 + a2) / 2, bb + of, TO); tx("x", aa + of, (b0 + b1) / 2, TB); tx(String(M), aa + of, (b1 + b2) / 2, TO); ctx.restore(); }
        Y.boite(ctx, -AM, BM - r, 0, 2 * AM, r, 0.06, bois); Y.boite(ctx, AM - r, -BM, 0, r, 2 * BM, 0.06, bois);
        /* poignées */
        G.h = []; if (!on || t >= 12){ var h1 = Y.I(a2, b0 + X * e * 0.84, EP * e * 0.5), h2 = Y.I(a0 + X * e * 0.84, b2, EP * e * 0.5); G.h = [["n", h1[0], h1[1]], ["m", h2[0], h2[1]]]; G.h.forEach(function(q){ if (!on && !vu) D.appel(ctx, q[1], q[2], 9, BO, T0); D.dot(ctx, q[1], q[2], BO, 7); }); } });
      if (!SFA.studio) orb.conseil(ctx, 94, 405, T0);
      /* ---- la carte : l'égalité, puis les deux conditions ---- */
      var y0 = 424, w0 = W - 28, xl = 32, xr = W - 32, st = on ? t < 3.3 ? 0 : t < 6 ? 1 : t < 9.3 ? 2 : t < 12 ? 1 : 3 : ok ? 3 : 2, es = mob ? 20 : 25; Q.carte(ctx, 14, y0, w0, H - y0 - 14);
      var eq = [["x²", TB], [" + ", D.INK], [s + "x", TO], [" + ", D.INK], [String(p), TV], [st === 2 ? " ≠ " : " = ", st === 2 ? RG : D.INK]].concat(st === 0 ? [["(x + ?)(x + ?)", D.MUT]] : [["(x + ", D.INK], [String(M), TO], [")(x + ", D.INK], [String(N), TO], [")", D.INK]]).concat(st === 1 ? [[" ?", D.MUT]] : []); D.seg(ctx, eq, W / 2, y0 + 32, es, "center"); D.raw(ctx, function(){ D.line(ctx, [[xl, y0 + 57], [xr, y0 + 57]], dk ? "rgba(150,180,230,.22)" : "rgba(19,35,58,.10)", 1.2); });
      var fx = mob ? 15 : 17, la = function(y, op, r1, a, un, pl, col, ic){ var bon = r1 === a, cc = st === 0 || st === 1 ? D.INK : bon ? D.GREEN : D.RED; D.raw(ctx, function(){ D.rr(ctx, xl, y - (ic ? 5 : 8), ic ? 30 : 16, ic ? 10 : 16, 2.5); ctx.fillStyle = D.nt(ctx, col); ctx.fill(); }); D.T(ctx, st === 0 ? "? " + op + " ? = " + a : M + " " + op + " " + N + " = " + (st === 1 ? "?" : r1), xl + 42, y, {s:fx + 2, w:800, a:"left", c:cc}); D.T(ctx, "on a " + sg(a, un, pl), xr, y, {s:fx, w:700, a:"right", c:st < 2 || bon ? D.INK : D.RED}); };
      la(y0 + 84, "+", M + N, s, "barre", "barres", BO, 1); la(y0 + 116, "×", M * N, p, "petit carré", "petits carrés", BV, 0);
      var Xn = D.nz(X, 1), ai = (X + M) * (X + N), lg = st < 3 ? null : mv ? "x change de longueur…" : "x = " + Xn + " : " + D.nz(X + M, 1) + " × " + D.nz(X + N, 1) + " = " + D.nz(ai, 2) + " et " + D.nz(X * X, 2) + " + " + D.nz(s * X, 2) + " + " + p + " = " + D.nz(X * X + s * X + p, 2);
      if (lg) D.fit(ctx, [lg, mv ? lg : lg.split(" et ")[0] + " = aire du rectangle"], W / 2, y0 + 154, w0 - 24, {s:mob ? 14 : 15.5, w:700, c:D.MUT}); else D.fit(ctx, [st === 0 ? "deux nombres : bonne somme et bon produit" : st === 1 ? "il faut autant de places que de pièces" : pb.join(", ")], W / 2, y0 + 154, w0 - 24, {s:mob ? 14 : 15.5, w:700, c:st === 2 ? D.RED : D.MUT}); V.end();
      ro.set(0, dev); ro.set(1, st === 0 || st === 1 ? "?" : ok && st === 3 ? fac : "pas " + fac); ro.set(2, st !== 3 || mv ? "?" : D.nz(ai, 2));
      nt(on ? (st === 0 ? "Un grand carré x², 5 barres de longueur x et de largeur 1, 6 petits carrés de côté 1." : st === 1 ? "On range les pièces avec " + M + " et " + N + "." : st === 2 ? "Avec 1 et 6, il faudrait 7 barres : il reste deux trous." : "Avec 2 et 3, toutes les pièces sont placées : l'aire du rectangle est (x + 2)(x + 3).") : ok ? dev + " = " + fac + " : " + M + " + " + N + " = " + s + " et " + M + " × " + N + " = " + p + "." : "Pour " + dev + ", il faut m + n = " + s + " et m × n = " + p + ". Ici " + (M + N) + " et " + M * N + " : " + pb.join(", ") + ".", on ? "" : ok ? "ok" : "warn"); }
    drive(0); k.draw(render); k.loop(function(){ var dt = tick(); G.dt = dt; T0 += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } render(); }).play();
  }
});
})();
/* </v8 m3-c01-tuiles> */
SFA.sim({
  id:"m3-c01-mental", ch:"c01", tag:"Calcul mental", titre:"Calcul mental avec les produits remarquables",
  resume:"47 × 53, 98², 101 × 99 : calcule de tête en choisissant une bonne base.",
  but:"Choisis une base c, un écart d et le type de produit, puis fais glisser « Transformer » : le dessin montre pourquoi le calcul astucieux marche. Relève ensuite un défi chronométré par toi-même.",
  aRetenir:"(c − d)(c + d) = c² − d² ; (c + d)² = c² + 2cd + d² ; (c − d)² = c² − 2cd + d².",
  piege:"Dans (c − d)², le terme du milieu est −2cd, et d² est toujours positif.",
  build:function(k,S){
    var M3=window.M3, c=k.canvas(0,{ratio:1.08}), P=S.draw.palette, T=S.draw.tint;
    var md=k.seg("Produit",[["diff","(c−d)(c+d)"],["plus","(c+d)²"],["moins","(c−d)²"]],"diff");
    var cc=k.slider("Base c",10,100,10,50,""), d=k.slider("Écart d",1,9,1,3,"");
    var tr=k.slider("Transformer le dessin",0,1,0.02,0,"");
    var lp=k.loop(function(dt){ var v=tr.value+dt*0.5; if(v>=1){ v=1; lp.pause(); } tr.set(v); k.redraw(); });
    k.button("Animer",function(){ if(tr.value>=1) tr.set(0); lp.play(); },true);
    var chal=null, solved=false;
    k.button("Défi : calcule de tête",function(){
      var ts=["diff","plus","moins"], t=ts[Math.floor(Math.random()*3)], C=10*(1+Math.floor(Math.random()*9)), D=1+Math.floor(Math.random()*5);
      md.set(t); cc.set(C); d.set(D); chal={t:t,C:C,D:D}; solved=false; ans.set(""); ans.el.focus(); });
    var ans=k.input("Ta réponse au défi",""), nt=k.note("Mode exploration. Appuie sur « Défi » pour t'entraîner.");
    var ro=k.readouts(["Calcul de tête","Résultat","Calcul direct","Vérification"]);
    function calc(t,C,D){ if(t==="diff") return {l1:(C-D)+" × "+(C+D),txt:C+"² − "+D+"²",res:C*C-D*D,dir:(C-D)*(C+D),l2:S.fmt(C*C,0)+" − "+D*D};
      if(t==="plus") return {l1:(C+D)+"²",txt:C+"² + 2×"+C+"×"+D+" + "+D+"²",res:C*C+2*C*D+D*D,dir:(C+D)*(C+D),l2:S.fmt(C*C,0)+" + "+2*C*D+" + "+D*D};
      return {l1:(C-D)+"²",txt:C+"² − 2×"+C+"×"+D+" + "+D+"²",res:C*C-2*C*D+D*D,dir:(C-D)*(C-D),l2:S.fmt(C*C,0)+" − "+2*C*D+" + "+D*D}; }
    k.draw(function(){
      c.clear(); var ctx=c.ctx, C=cc.value, D=d.value, t=md.value, r=calc(t,C,D), fs=M3.sz(c,15), hide=chal&&!solved;
      if(chal&&!solved&&+String(ans.value).replace(",",".").replace(/\s/g,"")===r.res&&ans.value!==""){ solved=true; hide=false; }
      /* dessin non proportionnel : c = 6,4 unités, d = 0,8 à 2,3 unités */
      var cv=6.4, dv=0.8+(D-1)/8*1.5, u=Math.min((c.W-70)/(cv+dv+0.4),(c.H-250)/(cv+dv)), tt=tr.value;
      var x0=(c.W-(cv+dv)*u)/2, y0=70;
      S.draw.text(c,r.l1,c.W/2,26,{size:Math.min(30,c.W/12),color:P.ink,math:true});
      function RR(x,y,w,h,col,lab,sz){ var X=x0+x*u,Y=y0+y*u; S.draw.rrect(c,X,Y,w*u,h*u,4); ctx.fillStyle=col; ctx.fill(); ctx.lineWidth=2; ctx.strokeStyle="#fff"; ctx.stroke(); if(lab) S.draw.text(c,lab,X+w*u/2,Y+h*u/2,{size:sz||fs,color:"#fff",math:true,italic:true}); }
      var Cn=C, Dn=D;
      if(t==="diff"){
        /* carré c×c privé du coin d×d = rectangle (c−d)(c+d) : la bande du bas pivote et se place à droite */
        RR(0,0,cv,cv-dv,P.acc,"c × (c − d)");
        var pw=cv-dv, ph=dv, pcx0=x0+(pw/2)*u, pcy0=y0+(cv-dv+ph/2)*u, pcx1=x0+(cv+dv/2)*u, pcy1=y0+((cv-dv)/2)*u, ang=tt*Math.PI/2;
        ctx.save(); ctx.translate(pcx0+(pcx1-pcx0)*tt,pcy0+(pcy1-pcy0)*tt); ctx.rotate(ang);
        S.draw.rrect(c,-pw*u/2,-ph*u/2,pw*u,ph*u,4); ctx.fillStyle=P.amber; ctx.fill(); ctx.lineWidth=2; ctx.strokeStyle="#fff"; ctx.stroke();
        ctx.restore();
        if(tt<0.5) S.draw.text(c,"(c − d) × d",x0+pw/2*u,pcy0,{size:fs-2,color:"#fff",math:true}); else if(tt>0.95) S.draw.text(c,"d × (c − d)",pcx1,pcy1,{size:fs-3,color:"#fff",math:true});
        ctx.save(); ctx.strokeStyle=P.red; ctx.lineWidth=2.5; ctx.setLineDash([6,4]); ctx.strokeRect(x0+(cv-dv)*u,y0+(cv-dv)*u,dv*u,dv*u); ctx.restore();
        S.draw.text(c,"d²",x0+(cv-dv/2)*u,y0+(cv-dv/2)*u,{size:fs-2,color:P.red,math:true,italic:true});
        S.draw.label(c,tt<0.5?"carré c² moins le coin d²":"rectangle (c − d) × (c + d)",c.W/2,y0+cv*u+26,{color:P.acc,size:fs-2});
      } else if(t==="plus"){
        var gp=tt*0.5*u;
        function PR(x,y,w,h,dx,dy,col,lab){ var X=x0+x*u+dx,Y=y0+y*u+dy; S.draw.rrect(c,X,Y,w*u,h*u,4); ctx.fillStyle=col; ctx.fill(); ctx.lineWidth=2; ctx.strokeStyle="#fff"; ctx.stroke(); S.draw.text(c,lab,X+w*u/2,Y+h*u/2,{size:fs-1,color:"#fff",math:true,italic:true}); }
        PR(0,0,cv,cv,-gp,-gp,P.acc,"c²"); PR(cv,0,dv,cv,gp,-gp,P.amber,"c × d"); PR(0,cv,cv,dv,-gp,gp,P.amber,"d × c"); PR(cv,cv,dv,dv,gp,gp,P.green,"d²");
        S.draw.label(c,"c² + cd + dc + d²",c.W/2,y0+(cv+dv)*u+gp+26,{color:P.acc,size:fs-2});
      } else {
        var gm=tt*0.5*u;
        function MR(x,y,w,h,dx,dy,col,lab,hat){ var X=x0+x*u+dx,Y=y0+y*u+dy; S.draw.rrect(c,X,Y,w*u,h*u,4); ctx.fillStyle=col; ctx.fill(); ctx.lineWidth=2; ctx.strokeStyle="#fff"; ctx.stroke(); S.draw.text(c,lab,X+w*u/2,Y+h*u/2,{size:fs-2,color:"#fff",math:true,italic:true}); }
        MR(0,0,cv-dv,cv-dv,-gm,-gm,P.green,"(c − d)²");
        MR(cv-dv,0,dv,cv-dv,gm,-gm,P.red,"d(c−d)"); MR(0,cv-dv,cv-dv,dv,-gm,gm,P.red,"d(c − d)");
        MR(cv-dv,cv-dv,dv,dv,gm,gm,P.amber,"d²");
        S.draw.label(c,"c² − 2cd + d² : on retire deux bandes cd, mais d² a été retiré deux fois",c.W/2,y0+cv*u+gm+26,{color:P.acc,size:fs-3});
      }
      S.draw.text(c,"Schéma non proportionnel",c.W-8,c.H-8,{size:10.5,color:P.grey,align:"right",weight:600});
      var yy=c.H-98;
      if(hide){ S.draw.text(c,"= ?",c.W/2,yy+40,{size:fs+8,color:P.amber,math:true}); S.draw.text(c,"Écris ta réponse dans la case « Ta réponse au défi »",c.W/2,yy+72,{size:fs-2,color:P.grey}); }
      else { S.draw.text(c,"= "+r.txt,c.W/2,yy,{size:fs+1,color:P.acc,math:true}); S.draw.text(c,"= "+r.l2,c.W/2,yy+30,{size:fs+1,color:P.amber,math:true}); S.draw.text(c,"= "+S.fmt(r.res,0),c.W/2,yy+64,{size:fs+8,color:P.green,math:true}); }
      ro.set(0,hide?"?":r.txt); ro.set(1,hide?"?":S.fmt(r.res,0)); ro.set(2,S.fmt(r.dir,0)); ro.set(3,r.res===r.dir?"identique ✓":"différent ✗");
      if(chal){ nt.set(solved?"Juste ! "+r.l1+" = "+S.fmt(r.res,0)+". Relance un défi.":"Défi : calcule "+r.l1+" de tête en utilisant "+(t==="diff"?"c² − d²":t==="plus"?"c² + 2cd + d²":"c² − 2cd + d²")+" avec c = "+C+" et d = "+D+".",solved?"ok":""); }
    });
  }
});
/* <v8 m3-c01-priorites> */
(function(){
var D = SFA.LX8;
/* refonte vague 8 (31/12/2026) : le calcul se replie étape par étape (les morceaux se rejoignent et fusionnent) ; un ticket de caisse, des tuiles +1 / −1 ou des dalles montrent pourquoi l'ordre compte */
var nb = function(v){ return D.fx(v, 0); }, par = function(v){ return v < 0 ? "(" + nb(v) + ")" : nb(v); };
var EX = [ {n: "2 + 3 × x", min: 1, max: 6, v: 4, un: "€"}, {n: "20 − (x − 3)", min: 4, max: 17, v: 12, un: "€"}, {n: "−x²", min: -5, max: 5, v: 3, un: ""}, {n: "(−x)²", min: -5, max: 5, v: 3, un: ""}, {n: "50 − 2 × x²", min: 1, max: 5, v: 3, un: ""} ];
function N(v){ return {k: "n", t: typeof v === "string" ? v : nb(v)}; } function O(t){ return {k: "o", t: t}; } function P(t){ return {k: "p", t: t}; } var E2 = {k: "e", t: "2"};
/* lignes du calcul : R[0] la première, F[i] = {a, b (morceaux qui fusionnent), r (résultat), l (détail), w (raison)} */
function calc(e, x){
  var R, F, q = x * x;
  if (e === 0){ R = [N(2), O("+"), N(3), O("×"), N(x)]; F = [{a: 2, b: 4, r: 3 * x, l: "3 × " + x + " = " + 3 * x, w: "× passe avant +"}, {a: 0, b: 2, r: 2 + 3 * x, l: "2 + " + 3 * x + " = " + (2 + 3 * x), w: "+ vient en dernier"}]; }
  else if (e === 1){ R = [N(20), O("−"), P("("), N(x), O("−"), N(3), P(")")]; F = [{a: 2, b: 6, r: x - 3, l: x + " − 3 = " + (x - 3), w: "la parenthèse passe d'abord"}, {a: 0, b: 2, r: 23 - x, l: "20 − " + (x - 3) + " = " + (23 - x), w: "la soustraction vient après"}]; }
  else if (e === 2){ R = [O("−"), N(par(x)), E2]; F = [{a: 1, b: 2, r: q, l: par(x) + " × " + par(x) + " = " + q, w: "le carré passe avant le signe −"}, {a: 0, b: 1, r: -q, l: "l'opposé de " + q, w: "le signe − vient après le carré"}]; }
  else if (e === 3 && x >= 0){ R = [N("(−" + x + ")"), E2]; F = [{a: 0, b: 1, r: q, l: "(−" + x + ") × (−" + x + ") = " + q, w: "toute la parenthèse est au carré"}]; }
  else if (e === 3){ R = [P("("), O("−"), N(par(x)), P(")"), E2]; F = [{a: 0, b: 3, r: -x, l: "l'opposé de " + nb(x), w: "la parenthèse passe d'abord"}, {a: 0, b: 1, r: q, l: -x + " × " + -x + " = " + q, w: "puis le carré"}]; }
  else { R = [N(50), O("−"), N(2), O("×"), N(x), E2]; F = [{a: 4, b: 5, r: q, l: x + " × " + x + " = " + q, w: "la puissance passe d'abord"}, {a: 2, b: 4, r: 2 * q, l: "2 × " + q + " = " + 2 * q, w: "× passe avant −"}, {a: 0, b: 2, r: 50 - 2 * q, l: "50 − " + 2 * q + " = " + (50 - 2 * q), w: "− vient en dernier"}]; }
  var L = [R]; F.forEach(function(f, i){ L.push(L[i].slice(0, f.a).concat([N(f.r)], L[i].slice(f.b + 1))); });
  var ju = F[F.length - 1].r, pi = [5 * x, 17 - x, q, -q, 50 - 4 * q][e];
  return {L: L, F: F, n: F.length, ju: ju, pi: pi, t: ["2 + 3 × " + x, "20 − (" + x + " − 3)", x < 0 ? "−(" + nb(x) + ")²" : "−" + x + "²", x < 0 ? "(−(" + nb(x) + "))²" : "(−" + x + ")²", "50 − 2 × " + x + "²"][e],
    pt: ["(2 + 3) × " + x, "20 − " + x + " − 3", x < 0 ? "(−(" + nb(x) + "))²" : "(−" + x + ")²", x < 0 ? "−(" + nb(x) + ")²" : "−" + x + "²", "50 − (2 × " + x + ")²"][e]};
}
SFA.sim({
  id: "m3-c01-priorites", ch: "c01", tag: "Signes",
  titre: "Priorités et signes : quel calcul d'abord ?",
  resume: "Le calcul se replie étape par étape : 2 + 3 × 4 fait 14 et non 20, −3² fait −9 et (−3)² fait 9.",
  but: "Clique l'opération qui se calcule en premier : ses morceaux se rejoignent et fusionnent. Le ticket de caisse, les tuiles ou les dalles montrent ce que donne le bon ordre, et ce que coûte le mauvais.",
  aRetenir: "D'abord les parenthèses, puis les puissances, puis × et ÷, enfin + et −. À priorité égale, on calcule de gauche à droite. Dans −3², le carré ne porte que sur 3 : −3² = −9. Un « − » devant une parenthèse change tous les signes à l'intérieur : 20 − (12 − 3) = 20 − 12 + 3.",
  piege: "Calculer de gauche à droite : 2 + 3 × 4 n'est pas 5 × 4 = 20. Et −3² = −9, pas 9 : pour obtenir 9, il faut écrire (−3)².",
  build: function(k, S){
    var VH = 608, c = k.canvas(VH, {studio: true}), V = D.view(c, VH), tick = D.clock(), G = {ops: []}, TF = 28;
    var st = {e: 0, x: 4, p: 0, go: 0, pg: 0, pt: 0, T: 0, wake: 5, bad: -1, bt: 0, msg: ""};
    var se = k.select("Calcul", EX.map(function(o, i){ return [i, o.n]; }), 0, function(v){ stop(); choix(+v); });
    var sl = k.slider("Valeur de x", 1, 6, 1, 4, "", function(v){ stop(); st.x = v; });
    var tg = k.toggle("Montrer le piège", false, function(v){ stop(); st.pt = v ? 1 : 0; });
    k.button("Étape suivante ▶", function(){ stop(); suite(); }, true); k.button("Déplier le calcul", function(){ stop(); st.p = st.go = 0; });
    var demo = D.demo(k, function(){ drive(0); }), ro = k.readouts(["Calcul", "Valeur juste", "Avec le piège"]), nt = D.note(k);
    function regle(e, x){ if (st.e !== e || +sl.el.max !== EX[e].max){ st.e = e; se.set(e); sl.el.min = EX[e].min; sl.el.max = EX[e].max; } st.x = x; if (sl.value !== x) sl.set(x); }
    function choix(e){ st.p = st.go = 0; st.e = -1; regle(e, EX[e].v); }
    function stop(){ if (demo.on){ st.p = st.go = Math.round(st.p); st.pt = st.pt > 0.5 ? 1 : 0; tg.set(!!st.pt); } demo.stop(); st.msg = ""; st.bad = -1; }
    function suite(){ var n = calc(st.e, st.x).n; if (st.p < st.go) st.p = st.go; if (st.go >= n){ st.p = st.go = 0; } else st.go++; }
    /* ---- démo : tout l'état se déduit du temps t ---- */
    function drive(t){ var z = t < 12.4 ? 0 : t < 19 ? 2 : 3, L = z === 0 ? [1.5, 4.4] : z === 2 ? [13.9, 15.8] : [20.4]; regle(z, EX[z].v); st.p = 0; L.forEach(function(a){ st.p += D.u(t, a, a + 1.6); });
      st.pt = z === 0 ? D.ease(D.u(t, 8, 8.7)) : z === 3 ? D.ease(D.u(t, 23.6, 24.3)) : 0; st.pg = st.pt; st.go = st.p; if (tg.value !== st.pt > 0.5) tg.set(st.pt > 0.5); }
    function titre(t){ return D.titre(t, [[0, "2 + 3 × 4 : combien ?", ["un pain à 2 €, trois jus à 4 €"]], [1.6, "D'abord 3 × 4", ["la multiplication passe avant l'addition", "× passe avant +"]],
        [3.1, "Trois jus : 12 €", ["la multiplication passe avant l'addition", "× passe avant +"]], [5.9, [["2 + 3 × 4 = 14 €", D.GREEN]], ["le pain, plus les trois jus : c'est le bon ticket", "le pain, plus les trois jus"]],
        [8.3, [["De gauche à droite : 20 €", D.RED]], ["on paierait 5 articles à 4 €, pain compris : 6 € de trop", "5 articles à 4 € : 6 € de trop"]],
        [12.4, "Et −3², alors ?", ["le signe − ou le carré : lequel d'abord ?"]], [14, "D'abord le carré", ["le petit 2 ne porte que sur le 3"]], [15.5, "3² = 9", ["le petit 2 ne porte que sur le 3"]], [17, [["−3² = −9", D.RED]], ["le signe − retourne tout le carré : neuf tuiles −1", "le signe − retourne tout le carré"]],
        [19, "Avec des parenthèses ?", ["(−3)² : cette fois, le − est dans le carré", "cette fois, le − est dans le carré"]], [21.7, [["(−3)² = 9", D.BLUE]], ["(−3) × (−3) : deux signes −, le produit est positif", "(−3) × (−3) : le produit est positif"]],
        [24.2, [["−3² = −9", D.RED], [" et ", D.INK], ["(−3)² = 9", D.BLUE]], ["sans parenthèses, le carré ne prend que le 3"]]]); }
    /* ---- gestes : cliquer l'opération ---- */
    c.pointer(function(type, q){ var p = V.pt(q), h = null; G.ops.forEach(function(o){ if (Math.hypot(p.x - o.x, p.y - o.y) < o.r + 9) h = o; });
      if (type === "move"){ c.cv.style.cursor = h ? "pointer" : "default"; return; }
      if (type !== "down" || !h) return; var d = demo.on; stop(); if (d && st.p !== h.row){ k.redraw(); return; }
      if (st.p < st.go) return; if (h.fin){ st.p = st.go = 0; } else if (h.ok) st.go = st.p + 1; else { st.bad = h.i; st.bt = 1; st.msg = "« " + h.t + " » attend : " + calc(st.e, st.x).F[st.p].w; } k.redraw(); });
    /* ---- morceaux ---- */
    function large(ctx, T, s, h){ return T.k === "n" ? Math.max(h * 0.95, D.tw(ctx, T.t, s, 800) + s * 0.8) : T.k === "o" ? h * 0.76 : T.k === "p" ? s * 0.42 : h * 0.5; }
    function disque(ctx, x, y, r, col, t, s){ D.raw(ctx, function(){ var cn = D.nt(ctx, col); ctx.save(); if (!D.dk(ctx)){ ctx.shadowColor = "rgba(15,27,45,.28)"; ctx.shadowBlur = 5; ctx.shadowOffsetY = 2; } D.disc(ctx, x, y, r, D.rad(ctx, x - r * 0.35, y - r * 0.4, 0, r * 1.5, [[0, D.shade(cn, 0.3)], [1, D.shade(cn, -0.12)]])); ctx.restore(); D.T(ctx, t, x, y + 0.5, {s: s, w: 800, c: D.dk(ctx) ? "#0f1b2e" : "#ffffff"}); }); }
    function morceau(ctx, T, x, y, s, h, al, col){ if (al <= 0.01) return; ctx.save(); ctx.globalAlpha *= al;
      if (T.k === "n"){ var w = large(ctx, T, s, h); D.card(ctx, x - w / 2, y - h / 2, w, h, 9); if (col){ D.raw(ctx, function(){ D.rr(ctx, x - w / 2, y - h / 2, w, h, 9); ctx.fillStyle = D.rgba(D.nt(ctx, col), 0.14); ctx.fill(); }); ctx.strokeStyle = col; ctx.lineWidth = 2; D.rr(ctx, x - w / 2, y - h / 2, w, h, 9); ctx.stroke(); } D.T(ctx, T.t, x, y + 1, {s: s, w: 800, c: col || D.INK}); }
      else if (T.k === "o") disque(ctx, x, y, h * 0.36, D.BLUE, T.t, s * 0.92); else if (T.k === "p") D.T(ctx, T.t, x, y, {s: s * 1.5, w: 600, c: D.INK}); else disque(ctx, x, y - h * 0.34, h * 0.25, D.VI, "2", s * 0.6); ctx.restore(); }
    /* ---- l'arbre du calcul ---- */
    function arbre(ctx, W, y0, hc, C, hot){ var n = C.n, s = n > 2 ? 22 : 31, gp = W < 420 ? 6 : 10, lt = function(){ return C.L[0].reduce(function(a, T, j){ return a + large(ctx, T, s, s * 1.68) + (j && T.k !== "e" ? gp : 0); }, 0); }; while (s > 20 && lt() > W - 56) s -= 0.5; var h = s * 1.68, ya = y0 + 38 + h / 2 + (n === 1 ? 14 : 0), yb = y0 + hc - 13 - h / 2 - (n === 1 ? 14 : 0), dy = (yb - ya) / n, i, j, row, X = [], w0, x; G.ops = [];
      if (C.L[0].length < 4) gp += 5; w0 = 0; C.L[0].forEach(function(T, j){ w0 += large(ctx, T, s, h) + (j && T.k !== "e" ? gp : 0); }); x = (W - w0) / 2; X[0] = C.L[0].map(function(T, j){ var w = large(ctx, T, s, h); if (j && T.k !== "e") x += gp; x += w; return x - w / 2; });
      C.F.forEach(function(f, i){ var a = X[i][f.a] - large(ctx, C.L[i][f.a], s, h) / 2, b = X[i][f.b] + large(ctx, C.L[i][f.b], s, h) / 2; f.x0 = a; f.x1 = b; f.cx = (a + b) / 2; X.push(X[i].slice(0, f.a).concat([f.cx], X[i].slice(f.b + 1))); });
      /* place du résultat, encore inconnu */
      var af = 1 - D.u(st.p, n - 0.8, n - 0.5); if (af > 0){ var xf = C.F[n - 1].cx, hf = h * 0.94; ctx.save(); ctx.globalAlpha *= af; ctx.strokeStyle = D.rgba("#7186a3", 0.75); ctx.lineWidth = 1.8; ctx.setLineDash([5, 4]); D.rr(ctx, xf - hf * 0.62, yb - hf / 2, hf * 1.24, hf, 9); ctx.stroke(); ctx.setLineDash([]); D.T(ctx, "?", xf, yb + 1, {s: s * 0.9, w: 800, c: D.MUT}); if (st.p === 0 && !hot) for (i = 0; i < 3; i++) D.disc(ctx, xf, D.lerp(ya + h / 2 + 22, yb - hf / 2 - 22, i / 2), 2.6, D.rgba("#7186a3", 0.5)); ctx.restore(); }
      for (i = 0; i <= n; i++){ var u = D.clamp(st.p - i, 0, 1), up = i ? D.clamp(st.p - i + 1, 0, 1) : 1, y = ya + i * dy, f = C.F[i]; if (up < 1 && i) break;
        /* entonnoir : le groupe et son résultat */
        if (f && (u > 0 || hot)){ var ub = Math.max(u > 0 ? D.u(u, 0, 0.2) : 0, u > 0 ? 0 : hot), wr = large(ctx, N(f.r), s, h) / 2, m = D.ease(D.u(u, 0.22, 0.8)), y1 = y + h / 2 + 5, y2 = y + dy - h / 2; ctx.save(); ctx.globalAlpha *= ub;
          D.raw(ctx, function(){ var o = D.nt(ctx, D.ORANGE); var bo = n > 2 ? 2 : 5; D.rr(ctx, f.x0 - bo, y - h / 2 - bo, f.x1 - f.x0 + 2 * bo, h + 2 * bo, 11); ctx.fillStyle = D.rgba(o, 0.2); ctx.fill(); ctx.strokeStyle = o; ctx.lineWidth = 2; ctx.stroke();
            if (m > 0){ var ym = D.lerp(y1, y2, m), xl = D.lerp(f.x0 - 3, f.cx - wr, m), xr = D.lerp(f.x1 + 3, f.cx + wr, m); ctx.beginPath(); ctx.moveTo(f.x0 - 3, y1); ctx.lineTo(f.x1 + 3, y1); ctx.lineTo(xr, ym); ctx.lineTo(xl, ym); ctx.closePath(); ctx.fillStyle = D.lin(ctx, 0, y1, 0, y2, [[0, D.rgba(o, 0.26)], [1, D.rgba(o, 0.1)]]); ctx.fill(); } }); ctx.restore(); }
        row = C.L[i]; row.forEach(function(T, j){ var dans = f && j >= f.a && j <= f.b, sh = st.bad === j && !demo.on && Math.round(st.p) === i ? Math.sin(st.bt * 26) * 6 * st.bt : 0; if (f && !dans && u > 0) D.line(ctx, [[X[i][j], y + h * 0.42], [X[i][j], y + dy * D.ease(D.u(u, 0.22, 0.8))]], D.rgba("#7186a3", 0.45), 1.6);
          morceau(ctx, T, X[i][j] + sh, y, s, h, u > 0 ? (dans && u < 1 ? (u < 0.22 ? 1 : 0.68 * D.u(u, 0.62, 0.95)) : D.lerp(1, 0.68, D.u(u, 0.3, 1))) : 1, i === n ? D.GREEN : null); });
        if (u > 0 && u < 1){ var mv = D.ease(D.u(u, 0.22, 0.8)), po = D.ease(D.u(u, 0.68, 0.95)); row.forEach(function(T, j){ var dans = j >= f.a && j <= f.b; morceau(ctx, T, dans ? D.lerp(X[i][j], f.cx, mv) : X[i][j], y + dy * mv, s, h, dans ? 1 - po : D.u(u, 0.48, 0.68)); });
          if (po > 0){ ctx.save(); ctx.translate(f.cx, y + dy); ctx.scale(D.lerp(0.6, 1, po), D.lerp(0.6, 1, po)); morceau(ctx, N(f.r), 0, 0, s, h, po, i + 1 === n ? D.GREEN : null); ctx.restore(); } }
        if (u >= 1) D.T(ctx, f.l, f.cx, y + dy / 2 + 2, {s: n > 2 ? 12.6 : 14.5, w: 800, c: D.OTX, halo: true, hw: 3});
        /* opérations cliquables */
        if (u === 0 && up === 1 && (i === n || !f || st.p === i)){ if (i === n) G.ops.push({x: X[n][0], y: y, r: h * 0.5, fin: 1, row: n}); else row.forEach(function(T, j){ if (T.k === "o" || T.k === "e"){ var e = T.k === "e", oy = y - (e ? h * 0.34 : 0), r = h * (e ? 0.25 : 0.36); G.ops.push({x: X[i][j], y: oy, r: r, i: j, t: e ? "²" : T.t, ok: j >= f.a && j <= f.b, row: i}); if (!demo.on && st.go === st.p) D.appel(ctx, X[i][j], oy, r + 1, e ? D.VI : D.BLUE, st.T); } }); break; } } }
    /* ---- ticket de caisse : le papier sort ligne par ligne (rv = lignes imprimées) ---- */
    function ticket(ctx, cx, y, w, L, rv, col, al){ if (al <= 0.01) return; var dk = D.dk(ctx), lh = 27, x = cx - w / 2, hh = 14 + rv * lh + 9, i, z = 7; ctx.save(); ctx.globalAlpha *= al;
      D.raw(ctx, function(){ ctx.save(); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.22)"; ctx.shadowBlur = 9; ctx.shadowOffsetY = 3; } ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + w, y); ctx.lineTo(x + w, y + hh); var m = Math.round(w / 10), q = w / m; for (i = m; i > 0; i--){ ctx.lineTo(x + (i - 0.5) * q, y + hh + z); ctx.lineTo(x + (i - 1) * q, y + hh); } ctx.closePath(); ctx.fillStyle = dk ? D.lin(ctx, 0, y, 0, y + hh, [[0, "#1c2c46"], [1, "#263a5a"]]) : D.lin(ctx, 0, y, 0, y + hh, [[0, "#eceff3"], [0.12, "#fffefb"], [1, "#fffefb"]]); ctx.fill(); ctx.restore();
        if (dk){ ctx.strokeStyle = "rgba(150,180,230,.3)"; ctx.lineWidth = 1; ctx.stroke(); }
        D.rr(ctx, x - (w < 135 ? 8 : 12), y - 9, w + (w < 135 ? 16 : 24), 14, 7); ctx.fillStyle = D.lin(ctx, 0, y - 9, 0, y + 5, dk ? [[0, "#5b7196"], [1, "#35496b"]] : [[0, "#6b7b92"], [1, "#3e4d63"]]); ctx.fill(); });
      ctx.beginPath(); ctx.rect(x, y + 5, w, hh); ctx.clip(); var y1 = y + 14 + lh / 2; L.forEach(function(l, i){ var tot = l[3], yy = y1 + i * lh; if (i > rv - 0.35) return; if (tot) D.line(ctx, [[x + 10, yy - lh / 2 + 1], [x + w - 10, yy - lh / 2 + 1]], "#8a97aa", 1.4, [4, 3]); var wr = D.tw(ctx, l[1], tot ? 17 : 14.5, 800); D.fit(ctx, l[0], x + 11, yy + 2, w - 30 - wr, {s: tot ? 14.5 : 14, w: tot ? 800 : 700, a: "left", c: l[2] || D.INK}); D.T(ctx, l[1], x + w - 11, yy + 2, {s: tot ? 17 : 14.5, w: 800, a: "right", c: l[2] || (tot ? col : D.INK)}); }); ctx.restore(); }
    /* ---- objets posés sur le comptoir ---- */
    function pain(ctx, x, y, w){ D.raw(ctx, function(){ var h = w * 0.27, dk = D.dk(ctx), i; ctx.save(); ctx.translate(x, y); ctx.rotate(-0.06); if (!dk){ ctx.shadowColor = "rgba(60,30,5,.3)"; ctx.shadowBlur = 7; ctx.shadowOffsetY = 4; } ctx.beginPath(); ctx.ellipse(0, 0, w / 2, h / 2, 0, 0, 6.2832); ctx.fillStyle = D.lin(ctx, 0, -h / 2, 0, h / 2, [[0, "#eebf7c"], [0.45, "#cf8d3f"], [1, "#98591c"]]); ctx.fill(); ctx.shadowColor = "transparent"; ctx.strokeStyle = "#fbe3b8"; ctx.lineCap = "round"; ctx.lineWidth = h * 0.14; for (i = -2; i <= 2; i++){ ctx.beginPath(); ctx.moveTo(i * w * 0.16 - h * 0.2, h * 0.14); ctx.quadraticCurveTo(i * w * 0.16, -h * 0.05, i * w * 0.16 + h * 0.3, -h * 0.27); ctx.stroke(); } ctx.restore(); }); }
    function jus(ctx, x, y, h){ D.raw(ctx, function(){ var w = h * 0.4, dk = D.dk(ctx); ctx.save(); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.25)"; ctx.shadowBlur = 6; ctx.shadowOffsetY = 3; } ctx.beginPath(); ctx.moveTo(x - w * 0.2, y - h * 0.9); ctx.lineTo(x + w * 0.2, y - h * 0.9); ctx.lineTo(x + w * 0.22, y - h * 0.76); ctx.quadraticCurveTo(x + w / 2, y - h * 0.68, x + w / 2, y - h * 0.52); ctx.lineTo(x + w / 2, y - h * 0.06); ctx.quadraticCurveTo(x + w / 2, y, x + w * 0.38, y); ctx.lineTo(x - w * 0.38, y); ctx.quadraticCurveTo(x - w / 2, y, x - w / 2, y - h * 0.06); ctx.lineTo(x - w / 2, y - h * 0.52); ctx.quadraticCurveTo(x - w / 2, y - h * 0.68, x - w * 0.22, y - h * 0.76); ctx.closePath(); ctx.fillStyle = D.lin(ctx, x - w / 2, 0, x + w / 2, 0, [[0, "#e07b12"], [0.3, "#ffb84d"], [1, "#c9620a"]]); ctx.fill(); ctx.restore();
      D.rr(ctx, x - w * 0.24, y - h, w * 0.48, h * 0.12, 2); ctx.fillStyle = "#2f7d4f"; ctx.fill(); D.rr(ctx, x - w / 2, y - h * 0.42, w, h * 0.24, 1); ctx.fillStyle = "rgba(255,255,255,.88)"; ctx.fill(); D.disc(ctx, x, y - h * 0.3, h * 0.075, "#e8891c"); D.line(ctx, [[x - w * 0.31, y - h * 0.56], [x - w * 0.31, y - h * 0.48]], "rgba(255,255,255,.7)", 2.4); }); }
    function livre(ctx, x, y, h){ D.raw(ctx, function(){ var w = h * 0.72; ctx.save(); if (!D.dk(ctx)){ ctx.shadowColor = "rgba(15,27,45,.3)"; ctx.shadowBlur = 8; ctx.shadowOffsetY = 4; } D.rr(ctx, x - w / 2 + 4, y + 3, w, h, 3); ctx.fillStyle = "#e9e4d8"; ctx.fill(); ctx.restore(); D.rr(ctx, x - w / 2, y, w, h, 4); ctx.fillStyle = D.lin(ctx, x - w / 2, 0, x + w / 2, 0, [[0, "#17436f"], [0.09, "#2f6ea8"], [0.13, "#17436f"], [0.18, "#2a659d"], [1, "#1d5186"]]); ctx.fill(); D.rr(ctx, x - w * 0.24, y + h * 0.2, w * 0.6, h * 0.09, 2); ctx.fillStyle = "rgba(255,255,255,.85)"; ctx.fill(); D.rr(ctx, x - w * 0.24, y + h * 0.35, w * 0.4, h * 0.05, 2); ctx.fillStyle = "rgba(255,255,255,.5)"; ctx.fill(); }); }
    function objets(ctx, e, x, y0, zw, xv, al){ if (al <= 0.01) return; ctx.save(); ctx.globalAlpha *= al; var a1 = D.u(st.p, 0.8, 1), i, m = Math.min(zw, 210);
      if (e === 0){ pain(ctx, x - m * 0.17, y0 + 24, m * 0.55); D.tag(ctx, "2 €", x + m * 0.32, y0 + 24, {s: 14, c: D.OTX}); for (i = -1; i <= 1; i++){ jus(ctx, x + i * m * 0.29, y0 + 128, 78); D.tag(ctx, xv + " €", x + i * m * 0.29, y0 + 144, {s: 13.5, c: D.OTX}); }
        if (a1 > 0){ ctx.globalAlpha *= a1; D.accolade(ctx, x - m * 0.42, x + m * 0.42, y0 + 158, 13, D.ORANGE, 2.4); D.T(ctx, "3 × " + xv + " = " + 3 * xv + " €", x, y0 + 182, {s: 16, w: 800, c: D.OTX}); } }
      else { D.raw(ctx, function(){ var dk = D.dk(ctx), w = m * 0.62; ctx.save(); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.22)"; ctx.shadowBlur = 6; ctx.shadowOffsetY = 3; } D.rr(ctx, x - w / 2, y0 + 2, w, 46, 5); ctx.fillStyle = D.lin(ctx, x - w / 2, 0, x + w / 2, 0, dk ? [[0, "#29527d"], [1, "#3a6da0"]] : [[0, "#cfe0f2"], [1, "#a9c6e4"]]); ctx.fill(); ctx.restore(); D.rr(ctx, x - w / 2 + 5, y0 + 7, w - 10, 36, 3); ctx.strokeStyle = dk ? "rgba(220,235,255,.4)" : "rgba(26,95,168,.45)"; ctx.lineWidth = 1.2; ctx.stroke(); });
        D.T(ctx, "20 €", x, y0 + 26, {s: 19, w: 800, c: D.BLUE}); livre(ctx, x - m * 0.24, y0 + 64, 84); D.tag(ctx, xv + " €", x - m * 0.24, y0 + 136, {s: 14, c: D.OTX}); ctx.strokeStyle = D.GREEN; ctx.lineWidth = 1.8; ctx.setLineDash([5, 4]); D.rr(ctx, x + m * 0.06, y0 + 76, m * 0.42, 50, 6); ctx.stroke(); ctx.setLineDash([]); D.T(ctx, "bon", x + m * 0.27, y0 + 91, {s: 13, w: 700, c: D.GREEN}); D.T(ctx, "− 3 €", x + m * 0.27, y0 + 111, {s: 17, w: 800, c: D.GREEN});
        if (a1 > 0){ ctx.globalAlpha *= a1; D.fit(ctx, [xv + " − 3 = " + (xv - 3) + " € à payer", "à payer : " + (xv - 3) + " €"], x, y0 + 180, zw - 12, {s: 15.5, w: 800, c: D.OTX}); } } ctx.restore(); }
    /* ---- tuiles +1 (bleues) et −1 (rouges) : n lignes de n, f = retournement (0 : signe s0, 1 : signe s1) ---- */
    function tuile(ctx, x, y, z, s, sx){ D.raw(ctx, function(){ var cn = D.nt(ctx, s > 0 ? D.BLUE : D.RED), w = z * Math.max(0.05, sx); D.rr(ctx, x - w / 2, y - z / 2, w, z, 4); ctx.fillStyle = D.lin(ctx, 0, y - z / 2, 0, y + z / 2, [[0, D.shade(cn, 0.22)], [1, D.shade(cn, -0.08)]]); ctx.fill(); if (sx > 0.6) D.T(ctx, s > 0 ? "+1" : "−1", x, y + 0.5, {s: Math.max(12.2, z * 0.42), w: 800, c: D.dk(ctx) ? "#0f1b2e" : "#ffffff"}); }); }
    function carre(ctx, cx, cy, z, n, rows, s0, s1, f){ var i, j; for (j = 0; j < n; j++) for (i = 0; i < n; i++){ var al = D.clamp(rows - j, 0, 1); if (al <= 0) continue; var u = s0 === s1 ? 1 : D.clamp(f * 1.9 - 0.9 * (i + j) / Math.max(1, 2 * n - 2), 0, 1), sg = u < 0.5 ? s0 : s1; ctx.save(); ctx.globalAlpha *= al; tuile(ctx, cx + (i - (n - 1) / 2) * (z + 3), cy + (j - (n - 1) / 2) * (z + 3) - 14 * (1 - al), z, sg, Math.abs(Math.cos(Math.PI * u))); ctx.restore(); } }
    function tuiles(ctx, e, x, C, cx, y0, z){ var n = Math.abs(x), sx = x < 0 ? -1 : 1, S, i = Math.min(C.n - 1, Math.floor(st.p)), u = st.p - i, A, B, q = n * n;   /* états : [lignes montrées, signe, légende] */
      S = e === 2 ? [[1, sx, nb(x)], [n, 1, par(x) + "² = " + q], [n, -1, C.t + " = " + nb(-q)]] : x >= 0 ? [[1, -1, "−" + x], [n, 1, C.t + " = " + q]] : [[1, -1, nb(x)], [1, 1, "−(" + nb(x) + ") = " + n], [n, 1, C.t + " = " + q]];
      A = S[i]; B = S[i + 1]; if (n) carre(ctx, cx, y0 + 86, z, n, D.lerp(A[0], B[0], D.u(u, 0.3, 0.7) * (n > 1 ? 1 : 0)), A[1], B[1], D.u(u, 0.55, 1)); else D.T(ctx, "aucune tuile : 0", cx, y0 + 86, {s: 15, w: 700, c: D.MUT}); var fin = st.p >= C.n, l = u >= 0.95 ? B : A; if (!(u > 0.05 && u < 0.95)) D.T(ctx, l[2], cx, y0 + 86 + Math.max(1, n) * (z + 3) / 2 + 20, {s: 18, w: 800, c: !n ? D.INK : fin || l[1] < 0 ? (l[1] < 0 ? D.RED : D.BLUE) : D.INK}); }
    /* 50 dalles (10 × 5) : deux carrés de côté x s'y logent toujours */
    function dalle(ctx, x, y, z, col, al){ D.raw(ctx, function(){ var cn = D.nt(ctx, col); ctx.globalAlpha *= al; D.rr(ctx, x + 0.8, y + 0.8, z - 1.6, z - 1.6, 2.5); ctx.fillStyle = D.lin(ctx, 0, y, 0, y + z, [[0, D.shade(cn, 0.2)], [1, D.shade(cn, -0.06)]]); ctx.fill(); ctx.globalAlpha /= al; }); }
    function dalles(ctx, x, C, cx, y0, z){ var i, j, u = D.u(st.p, 0.2, 1), v = D.u(st.p, 1.2, 2), X0 = cx - 5 * z, Y0 = y0 + 14; for (j = 0; j < 5; j++) for (i = 0; i < 10; i++){ var a = i < x && j < x, b = i >= 5 && i < 5 + x && j < x, on = a && (j * x + i) / (x * x) < u || b && (j * x + i - 5) / (x * x) < v; dalle(ctx, X0 + i * z, Y0 + j * z, z, on ? D.ORANGE : "#8fa3bd", on ? 1 : 0.55); }
      var y = Y0 + 5 * z + 20, fin = st.p >= 3; D.T(ctx, st.p < 1 ? "50 dalles en stock" : st.p < 2 ? "un carré de " + x + " × " + x + " : " + x * x : "deux carrés : 2 × " + x * x + " = " + 2 * x * x, cx, y, {s: z < 17 ? 13.5 : 15, w: 800, c: st.p < 1 ? D.MUT : D.OTX}); if (fin) D.T(ctx, "reste : " + C.ju, cx, y + 25, {s: 18, w: 800, c: D.GREEN}); }
    /* ---- image complète ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, e = st.e, x = st.x, C = calc(e, x), on = demo.on, t = demo.t; st.p = Math.min(st.p, C.n); st.go = Math.min(st.go, C.n); var fin = st.p >= C.n, un = EX[e].un ? " €" : "", pg = D.ease(st.pg), hasard = C.pi === C.ju, i;
      if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2]); }
      else { var f = C.F[Math.min(C.n - 1, Math.floor(st.p))], idle = st.go === st.p; D.head(ctx, W, fin ? [[C.t + " = " + nb(C.ju) + un, D.GREEN]] : [[C.t + " = ?", D.INK]], st.msg ? [st.msg] : fin ? (st.pt ? (hasard ? (e < 2 ? ["ici, le piège donne le même nombre, par hasard", "même nombre, par hasard"] : ["même résultat : 0 est son propre opposé"]) : ["le piège : " + C.pt + " = " + nb(C.pi) + un]) : ["clique le résultat pour déplier le calcul", "clique le résultat pour déplier"]) : idle ? ["quelle opération d'abord ? clique-la", "clique l'opération à faire d'abord"] : [f.w], null, 1, st.msg ? D.RED : null); }
      var y0 = 90, hc = 262; D.card(ctx, 10, y0, W - 20, hc); D.fit(ctx, on || st.p > 0 ? ["le calcul se replie, ligne par ligne", "le calcul se replie"] : ["le calcul"], 22, y0 + 18, mob ? 150 : W - 44, {s: 13.5, w: 800, a: "left", c: D.MUT});
      arbre(ctx, W, y0, hc, C, on ? (e === 0 ? D.u(t, 0.9, 1.4) : 0) : 0);
      var y1 = y0 + hc + 8, hb = VH - 10 - y1, xg = W * (mob ? 0.27 : 0.28), xd = W - xg, zw = W / 2 - 30, yz = y1 + 34; D.card(ctx, 10, y1, W - 20, hb);
      var tG = ["le ticket de caisse", "la monnaie rendue", "tuiles +1 et −1", "tuiles +1 et −1", "le stock de dalles"][e], tP = ["piège : de gauche à droite", "piège : − 3 au lieu de + 3", "piège : (−x)² à la place", "piège : −x² à la place", "piège : (2x)², un seul carré"][e], tP2 = ["gauche à droite", "− 3 au lieu de + 3", "au lieu de −x²", "au lieu de (−x)²", "(2x)² au lieu de 2x²"][e];
      D.T(ctx, tG, 22, y1 + 18, {s: 13.5, w: 800, a: "left", c: D.MUT}); if (pg > 0){ ctx.save(); ctx.globalAlpha = pg; D.fit(ctx, [tP, tP2], W - 22, y1 + 18, W / 2 - 30, {s: 13.5, w: 800, a: "right", c: D.RED}); D.line(ctx, [[W / 2, y1 + 32], [W / 2, y1 + hb - 14]], D.rgba("#7186a3", 0.35), 1.4); ctx.restore(); }
      var tw = Math.min(200, xd - xg - (mob ? 30 : 38)), p = st.p;
      if (e === 0){ ticket(ctx, xg, yz + 12, tw, [["1 pain", "2 €"], ["3 jus × " + x + " €", 3 * x + " €"], ["TOTAL", C.ju + " €", null, 1]], D.lerp(1, 2, D.u(p, 0.8, 1)) + D.u(p, 1.8, 2) * 1.1, D.GREEN, 1); objets(ctx, 0, xd, yz, zw, x, 1 - pg); ticket(ctx, xd, yz + 12, tw, [["2 + 3 articles", "5"], ["5 × " + x + " €", 5 * x + " €", D.RED], ["TOTAL", C.pi + " €", null, 1]], 3.1, D.RED, pg); if (pg > 0){ ctx.save(); ctx.globalAlpha = pg; D.fit(ctx, hasard ? ["même total, par hasard", "même total ici"] : [C.pi - C.ju + " € de trop"], xd, yz + 150, zw, {s: 16, w: 800, c: hasard ? D.INK : D.RED}); ctx.restore(); } if (fin) D.fit(ctx, ["le pain et 3 jus", "pain + 3 jus"], xg, yz + 150, zw, {s: 16, w: 800, c: D.GREEN}); }
      else if (e === 1){ var La = [["livre", x + " €"], ["bon", "− 3 €", D.GREEN], ["à payer", x - 3 + " €", null], ["billet", "20 €"], ["RENDU", C.ju + " €", null, 1]], Lb = [["livre", x + " €"], ["bon", "+ 3 €", D.RED], ["à payer", x + 3 + " €"], ["billet", "20 €"], ["RENDU", C.pi + " €", null, 1]]; ticket(ctx, xg, yz + 12, tw, La, 2 + D.u(p, 0.8, 1) + 2.1 * D.u(p, 1.7, 2), D.GREEN, 1); objets(ctx, 1, xd, yz, zw, x, 1 - pg); ticket(ctx, xd, yz + 12, tw, Lb, 5.1, D.RED, pg); if (pg > 0){ ctx.save(); ctx.globalAlpha = pg; D.T(ctx, "6 € de moins", xd, yz + 193, {s: 16, w: 800, c: D.RED}); ctx.restore(); } if (fin) D.T(ctx, "20 − " + x + " + 3 = " + C.ju, xg, yz + 193, {s: 16, w: 800, c: D.GREEN}); }
      else if (e < 4){ var n = Math.abs(x), nn = Math.max(1, n), zp = Math.min(44, (mob ? 146 : 158) / nn - 3), z = D.lerp(Math.min(48, 158 / nn - 3), zp, pg); tuiles(ctx, e, x, C, D.lerp(W / 2, xg, pg), yz, z); if (pg > 0){ ctx.save(); ctx.globalAlpha = pg; if (n) carre(ctx, xd, yz + 86, zp, n, n, e === 2 ? 1 : -1, e === 2 ? 1 : -1, 1); else D.T(ctx, "aucune tuile : 0", xd, yz + 86, {s: 15, w: 700, c: D.MUT}); D.T(ctx, C.pt + " = " + nb(C.pi), xd, yz + 86 + nn * (zp + 3) / 2 + 20, {s: 18, w: 800, c: !n ? D.INK : e === 2 ? D.BLUE : D.RED}); ctx.restore(); } }
      else { var zd = D.lerp(mob ? 24 : 26, Math.min(21, zw / 10 - 0.9), pg); dalles(ctx, x, C, D.lerp(W / 2, xg, pg), yz, zd); if (pg > 0){ ctx.save(); ctx.globalAlpha = pg; var zz = Math.min(zd, 150 / (2 * x)), a, b; for (a = 0; a < 2 * x; a++) for (b = 0; b < 2 * x; b++) dalle(ctx, xd + (a - x) * zz, yz + 14 + b * zz, zz, D.RED, 0.9); D.T(ctx, "(2 × " + x + ")² = " + 4 * x * x + " dalles", xd, yz + 14 + 2 * x * zz + 17, {s: mob ? 13.5 : 15, w: 800, c: D.RED}); ctx.restore(); } }
      V.end();
      var deb = !fin; ro.set(0, C.t); ro.set(1, deb ? "?" : nb(C.ju) + un); ro.set(2, st.pt > 0.5 ? nb(C.pi) + un : "?");
      if (st.msg) nt("« " + st.msg.slice(2) + ". L'ordre : parenthèses, puissances, × et ÷, puis + et −.", "warn");
      else if (!fin) nt("L'ordre des priorités : parenthèses, puis puissances, puis × et ÷, enfin + et −." + (e < 2 ? " Prix d'exemple." : ""));
      else nt([ "Le produit 3 × " + x + " forme un bloc : c'est le prix des trois jus. Prix d'exemple.", "Enlever (" + x + " − 3), c'est enlever " + x + " puis rendre 3 : 20 − " + x + " + 3 = " + C.ju + ". Le « − » change les signes de la parenthèse. Prix d'exemple.", "Dans " + C.t + ", le carré ne porte que sur " + (x < 0 ? "la parenthèse (" + nb(x) + ")" : "le " + x) + " : on calcule le carré, puis son opposé.", x < 0 ? "La parenthèse vaut " + -x + ", l'opposé de " + nb(x) + " ; on la met ensuite au carré." : "Dans " + C.t + ", le signe − est dans la parenthèse : il est mis au carré avec le nombre.", "2 × " + x + "² : deux carrés de côté " + x + ". (2 × " + x + ")² serait un seul carré de côté " + 2 * x + ", quatre fois un carré de côté " + x + "."][e], "ok");
    }
    drive(0); k.draw(function(){ st.wake = 6; render(); });
    k.loop(function(){ var dt = tick(), n; st.T += dt;
      if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); }
      else { n = calc(st.e, st.x).n; if (st.go > n) st.go = n; if (st.p > n) st.p = n; if (st.p < st.go){ st.p = Math.min(st.go, st.p + dt / 1.4); st.wake = 6; } var d = st.pt - st.pg; if (d){ st.pg = Math.abs(d) < 0.03 ? st.pt : st.pg + d * Math.min(1, dt * 7); st.wake = 6; } if (st.bt > 0){ st.bt = Math.max(0, st.bt - dt * 1.6); st.wake = 6; } }
      if (demo.on || (st.wake -= dt) > 0) render(); }).play();
  }
});
})();
/* </v8 m3-c01-priorites> */
