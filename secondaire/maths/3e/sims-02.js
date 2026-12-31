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
/* Chapitre 2 : fonctions, graphiques, tableaux, formules */
SFA.sim({
  id:"m3-c02-machine", ch:"c02", tag:"Image et antécédent", titre:"La machine à fonctions",
  resume:"Entre x, lis f(x). Puis fais l'inverse : cherche les antécédents d'une valeur.",
  but:"Choisis une fonction, déplace x et regarde le point. Active la recherche d'antécédents et déplace la droite horizontale.",
  aRetenir:"L'image de x est f(x) : on part de x et on lit y. Un antécédent de y est un x qui donne cette valeur y : il peut y en avoir 0, 1, 2 ou plus.",
  piege:"Le point (3 ; −1) signifie f(3) = −1 : 3 est l'abscisse (antécédent), −1 est l'ordonnée (image). Ne les inverse pas.",
  build:function(k,S){
    var c=k.canvas(380), P=S.draw.palette;
    var F=[
      {n:"f(x) = 2x − 1",f:function(x){return 2*x-1},ant:function(y){return [(y+1)/2]}},
      {n:"f(x) = x² − 4",f:function(x){return x*x-4},ant:function(y){return y+4<0?[]:(y+4===0?[0]:[-Math.sqrt(y+4),Math.sqrt(y+4)])}},
      {n:"f(x) = 6 / x",f:function(x){return x===0?NaN:6/x},ant:function(y){return y===0?[]:[6/y]}}
    ];
    var fs=k.select("Fonction",F.map(function(o,i){return [i,o.n];}),0);
    var x=k.slider("x",-6,6,0.5,2,"");
    var tg=k.toggle("Chercher les antécédents d'une valeur y",false);
    var y=k.slider("y cherché",-8,8,0.5,3,"");
    var tb=k.toggle("Montrer le tableau",false);
    var ro=k.readouts(["x","Image f(x)","Antécédents de y"]);
    var nt=k.note("");
    var M3=window.M3, geo={h:[]};
    M3.drag(c,function(){return geo.h;},function(id,p){ if(id==="x") x.set(M3.snap(geo.ax.ix(p.x),0.5,-6,6)); else y.set(M3.snap(geo.ax.iy(p.y),0.5,-8,8)); k.redraw(); });
    k.draw(function(){
      c.clear(); var o=F[+fs.value], X=x.value, Y=o.f(X), ctx=c.ctx; geo.h=[];
      var top=tb.value?58:16;
      var ax=S.draw.axes(c,{x0:-6,x1:6,y0:-8,y1:8,xl:"x",yl:"y",stepX:1,stepY:2,t:top});
      geo.ax=ax; S.draw.fn(c,ax,o.f,P.acc,2.6);
      if(isFinite(Y)){
        S.draw.line(c,ax.X(X),ax.Y(0),ax.X(X),ax.Y(Y),P.amber,1.5,[4,4]);
        S.draw.line(c,ax.X(0),ax.Y(Y),ax.X(X),ax.Y(Y),P.amber,1.5,[4,4]);
        S.draw.label(c,"f("+S.fmt(X,1)+") = "+S.fmt(Y,2),ax.X(X)+(X>2?-10:10),ax.Y(Y)+(Y>0?-24:24),{color:P.red,size:12.5,align:X>2?"right":"left"});
        M3.handle(c,ax.X(X),ax.Y(Y),P.red,false,8); geo.h.push({id:"x",x:ax.X(X),y:ax.Y(Y),r:28});
      }
      var A=o.ant(y.value), as="—";
      if(tg.value){
        S.draw.line(c,ax.L,ax.Y(y.value),ax.R,ax.Y(y.value),P.green,1.5,[6,4]);
        A.forEach(function(a){ if(a>=-6&&a<=6){ S.draw.dot(c,ax.X(a),ax.Y(y.value),6,P.green); S.draw.line(c,ax.X(a),ax.Y(y.value),ax.X(a),ax.Y(0),P.green,1.5,[3,3]); } });
        M3.handle(c,ax.R-14,ax.Y(y.value),P.green,false,7); geo.h.push({id:"y",x:ax.R-14,y:ax.Y(y.value),r:24});
        as=A.length?A.map(function(a){return S.fmt(a,2);}).join(" ; "):"aucun";
      }
      if(tb.value){
        var w=(c.W-20)/7;
        for(var i=0;i<7;i++){ var xv=i-3, yv=o.f(xv), cx=10+w*i+w/2;
          ctx.strokeStyle=P.light; ctx.strokeRect(10+w*i,8,w,22); ctx.strokeRect(10+w*i,30,w,22);
          S.draw.text(c,S.fmt(xv,0),cx,19,{size:12,color:P.grey}); S.draw.text(c,isFinite(yv)?S.fmt(yv,1):"—",cx,41,{size:12,color:P.ink}); }
      }
      ro.set(0,S.fmt(X,1)); ro.set(1,isFinite(Y)?S.fmt(Y,2):"n'existe pas"); ro.set(2,as);
      if(!isFinite(Y)) nt.set("x = 0 est interdit pour 6/x : on ne divise pas par zéro. Le nombre 0 n'a donc pas d'image.","warn");
      else if(tg.value&&!A.length) nt.set("Aucun antécédent pour y = "+S.fmt(y.value,1)+" : la droite verte ne touche pas la courbe.","warn");
      else if(tg.value) nt.set(A.length+" antécédent(s) pour y = "+S.fmt(y.value,1)+" : tous les x où la droite verte coupe la courbe.","ok");
      else nt.set("Le point rouge a pour coordonnées ("+S.fmt(X,1)+" ; "+S.fmt(Y,2)+").","");
    });
  }
});
SFA.sim({
  id:"m3-c02-vase", ch:"c02", tag:"Histoire-graphe", titre:"Le vase qui se remplit",
  resume:"Un robinet à débit constant remplit des vases différents : quel graphique hauteur–temps ?",
  but:"Choisis la forme du vase, lance le robinet et regarde la courbe se tracer en même temps que l'eau monte. Active la tangente pour lire la vitesse de montée, puis relève le défi : arrêter l'eau pile sur le trait doré. (Modèle simplifié : vase vu de face, de profondeur constante ; la largeur dessinée est proportionnelle à la section.)",
  aRetenir:"Le niveau monte vite là où le vase est étroit, lentement là où il est large. La pente de la courbe hauteur–temps lit cette vitesse.",
  piege:"Le graphique n'est pas une photo du vase : c'est la hauteur de l'eau en fonction du temps, pas la forme du récipient.",
  build:function(k,S){
    var M3=window.M3, c=k.canvas(0,{ratio:.95}), P=S.draw.palette, T0=S.draw.tint;
    var W={cyl:function(h){return 0.6;},evase:function(h){return 0.25+0.75*h;},effile:function(h){return 1-0.75*h;},sab:function(h){return 0.9-1.4*Math.min(h,1-h);}};
    var N=400, cum={};
    Object.keys(W).forEach(function(n){ var a=[0]; for(var i=1;i<=N;i++){ a.push(a[i-1]+(W[n]((i-.5)/N))/N); } cum[n]=a; });
    function level(n,t){ var a=cum[n], tgt=a[N]*t/10, lo=0; for(var i=0;i<=N;i++){ if(a[i]>=tgt){ lo=i; break; } lo=i; }
      if(lo===0) return 0; var f=(tgt-a[lo-1])/(a[lo]-a[lo-1]); return (lo-1+f)/N; }
    var sh=k.seg("Forme du vase",[["cyl","Cylindre"],["evase","Large en haut"],["effile","Étroit en haut"],["sab","Sablier"]],"cyl");
    var df=k.seg("Défi",[[0,"Libre"],[1,"Niveau h = 0,5"],[2,"Niveau h = 0,8"]],0);
    var tg=k.toggle("Montrer la tangente (vitesse de montée)",false);
    var t=k.slider("Temps t",0,10,0.1,0,"s");
    var lp=k.loop(function(dt){ var v=t.value+dt*1.5; if(v>=10){ v=10; lp.pause(); } t.set(v); k.redraw(); });
    k.button("Lancer / pause",function(){ if(t.value>=10) t.set(0); if(lp.running) lp.pause(); else lp.play(); k.redraw(); },true);
    k.button("Remettre à zéro",function(){ lp.pause(); t.set(0); k.redraw(); });
    var ro=k.readouts(["Hauteur h (sur 1)","Largeur à ce niveau","Vitesse de montée"]);
    var nt=k.note("Lance le robinet : l'eau monte, la courbe se trace.");
    window.M3.fit(c,0.66,.95);
    k.draw(function(){
      c.clear(); var ctx=c.ctx, n=sh.value, T=t.value, h=level(n,T), fs=M3.sz(c,12), mob=c.W<430;
      var vw=Math.min(c.W*0.36,150), vx=12+vw/2+4, vb=c.H-34, vh=c.H-96, vt=vb-vh;
      /* robinet */
      ctx.fillStyle="#9aa6b6"; S.draw.rrect(c,vx-6,6,12,22,3); ctx.fill(); S.draw.rrect(c,vx-22,2,44,9,4); ctx.fill();
      if(lp.running&&h<0.999){ ctx.strokeStyle=T0(P.blue,.8); ctx.lineWidth=4; ctx.setLineDash([6,4]); ctx.lineDashOffset=-(Date.now()/40)%10; ctx.beginPath(); ctx.moveTo(vx,28); ctx.lineTo(vx,vb-h*vh-2); ctx.stroke(); ctx.setLineDash([]); }
      function path(){ ctx.beginPath(); for(var i=0;i<=60;i++){ ctx.lineTo(vx-W[n](i/60)*vw/2, vb-i/60*vh); } for(i=60;i>=0;i--){ ctx.lineTo(vx+W[n](i/60)*vw/2, vb-i/60*vh); } ctx.closePath(); }
      path(); ctx.fillStyle="#f4f8fd"; ctx.fill();
      ctx.save(); path(); ctx.clip();
      var g=ctx.createLinearGradient(0,vb-h*vh,0,vb); g.addColorStop(0,"rgba(47,127,209,.72)"); g.addColorStop(1,"rgba(30,63,143,.85)");
      ctx.fillStyle=g; ctx.beginPath(); var wy=vb-h*vh, ph=Date.now()/260;
      ctx.moveTo(0,vb+4); for(var xx=0;xx<=c.W;xx+=4) ctx.lineTo(xx, wy+(h>0&&h<1?Math.sin(xx/9+ph)*(lp.running?1.6:0.6):0)); ctx.lineTo(c.W,vb+4); ctx.closePath(); ctx.fill();
      ctx.restore();
      path(); ctx.strokeStyle=P.ink; ctx.lineWidth=2.6; ctx.lineJoin="round"; ctx.stroke();
      ctx.strokeStyle="rgba(255,255,255,.55)"; ctx.lineWidth=3; ctx.beginPath(); ctx.moveTo(vx-W[n](.05)*vw/2+5,vb-vh*.06); for(i=3;i<=50;i+=3) ctx.lineTo(vx-W[n](i/60)*vw/2+5,vb-i/60*vh); ctx.stroke();
      /* graduation de hauteur et cible */
      var tgt=+df.value===1?0.5:+df.value===2?0.8:null;
      if(tgt!==null){ var ty=vb-tgt*vh; ctx.strokeStyle=P.amber; ctx.lineWidth=2.4; ctx.setLineDash([7,4]); ctx.beginPath(); ctx.moveTo(vx-vw/2-12,ty); ctx.lineTo(vx+vw/2+12,ty); ctx.stroke(); ctx.setLineDash([]); S.draw.label(c,"h = "+S.fmt(tgt,1),vx-vw/2-14,ty-12,{color:P.amber,size:fs-1,align:"left"}); }
      /* graphique */
      var L=vx+vw/2+(mob?46:58), ax=S.draw.axes(c,{x0:0,x1:10,y0:0,y1:1,xl:"t (s)",yl:"h",stepX:2,stepY:0.5,l:L,t:40,b:34,r:12});
      if(tgt!==null){ S.draw.line(c,ax.L,ax.Y(tgt),ax.R,ax.Y(tgt),P.amber,1.8,[7,4]); }
      /* trait de niveau relie vase et graphique */
      S.draw.line(c,vx+W[n](h)*vw/2+2,vb-h*vh,ax.X(T),ax.Y(h),T0(P.blue,.6),1.4,[3,4]);
      S.draw.fn(c,ax,function(tt){return level(n,tt);},"#d3dbea",2.2);
      ctx.save(); ctx.strokeStyle=P.acc; ctx.lineWidth=3.4; ctx.lineCap="round"; ctx.beginPath(); for(var s=0;s<=T+1e-9;s+=0.1){ var px=ax.X(s),py=ax.Y(level(n,s)); if(s===0) ctx.moveTo(px,py); else ctx.lineTo(px,py); } ctx.stroke(); ctx.restore();
      var slope=(cum[n][N]/10)/Math.max(0.05,W[n](h));
      if(tg.value&&h<0.999){ var dx=2, y1=h-slope*dx*0.5, y2=h+slope*dx*0.5; S.draw.line(c,ax.X(T-dx*.5),ax.Y(y1),ax.X(T+dx*.5),ax.Y(y2),P.red,2.2); }
      S.draw.dot(c,ax.X(T),ax.Y(h),6.5,P.red);
      S.draw.label(c,"h = "+S.fmt(h,2),ax.X(T)-9,Math.max(ax.T+12,ax.Y(h)+(T>6?16:-16)),{color:P.red,size:fs-1,align:"right"});
      var w=W[n](h); ro.set(0,S.fmt(h,2)); ro.set(1,S.fmt(w,2)+" (max 1)"); ro.set(2,"×"+S.fmt(0.6/w,2)+" ("+(w<0.6?"plus rapide":w>0.6?"plus lent":"référence")+")");
      if(tgt!==null){
        var tt0=0;for(var q=0;q<=10;q+=0.01){ if(level(n,q)>=tgt){ tt0=q; break; } }
        var err=Math.abs(h-tgt);
        if(err<0.02) nt.set("Pile sur le trait ! Pour cette forme, h = "+S.fmt(tgt,1)+" est atteint après "+S.fmt(tt0,1)+" s.","ok");
        else nt.set("Arrête l'eau sur le trait doré (h = "+S.fmt(tgt,1)+"). Pour l'instant h = "+S.fmt(h,2)+(h<tgt?" : encore trop bas.":" : tu as dépassé."),"warn");
      } else if(w<0.6-.01) nt.set("Vase étroit ici : l'eau monte plus vite, la courbe est plus raide.",""); else if(w>0.6+.01) nt.set("Vase large ici : l'eau monte plus lentement, la courbe s'aplatit.",""); else nt.set("Cylindre : même largeur partout, la courbe est une droite.","");
    });
  }
});
SFA.sim({
  id:"m3-c02-verticale", ch:"c02", tag:"Est-ce une fonction ?", titre:"Le test de la droite verticale",
  resume:"Fais glisser une droite verticale sur une courbe et compte les points d'intersection.",
  but:"Choisis une courbe, déplace la droite verticale (glisse-la à la souris ou balaye-la) et note combien de points elle touche. Puis donne ton verdict avec les deux boutons : le score compte tes bonnes réponses.",
  aRetenir:"Une courbe est le graphique d'une fonction si chaque droite verticale la coupe en 0 ou 1 point : un x a au plus une image.",
  piege:"Une droite verticale qui ne touche pas la courbe ne contredit rien : le nombre x n'est simplement pas dans le domaine (comme 0 pour 4/x).",
  build:function(k,S){
    var M3=window.M3, c=k.canvas(0,{ratio:.95}), P=S.draw.palette, T=S.draw.tint;
    function sq(v){ return v<0?[]:(v===0?[0]:[-Math.sqrt(v),Math.sqrt(v)]); }
    var C=[
      {n:"y = x²/2 − 2",fn:true,ys:function(x){return [x*x/2-2];}},
      {n:"Cercle x² + y² = 9",fn:false,ys:function(x){return sq(9-x*x);}},
      {n:"Parabole couchée x = y²/2 − 2",fn:false,ys:function(x){return sq(2*(x+2));}},
      {n:"y = |x| − 1",fn:true,ys:function(x){return [Math.abs(x)-1];}},
      {n:"y = 4 / x",fn:true,ys:function(x){return x===0?[]:[4/x];}},
      {n:"y = 2 sin x",fn:true,ys:function(x){return [2*Math.sin(x)];}},
      {n:"|y| = x/2 + 1 (V couché)",fn:false,ys:function(x){ var v=x/2+1; return v<0?[]:(v===0?[0]:[-v,v]); }}
    ];
    var cs=k.select("Courbe",C.map(function(o,i){return [i,o.n];}),0,function(){ done=false; });
    var x0=k.slider("Droite verticale x =",-5,5,0.1,0,"");
    var dir=1, lp=k.loop(function(dt){ var v=x0.value+dt*1.3*dir; if(v>=5){v=5;dir=-1;} if(v<=-5){v=-5;dir=1;} x0.set(v); k.redraw(); });
    k.button("Balayer / pause",function(){ if(lp.running) lp.pause(); else lp.play(); },true);
    var score=0, tried=0, done=false;
    function answer(says){ var o=C[+cs.value]; tried++; if(says===o.fn){ score++; fb={ok:true,txt:"Bien vu : "+(o.fn?"chaque verticale touche la courbe au plus une fois, c'est une fonction.":"on trouve des x qui ont deux images, ce n'est pas une fonction.")}; } else fb={ok:false,txt:o.fn?"Non : c'est bien une fonction. Aucune verticale ne touche deux points (certaines ne touchent rien, ce qui est permis).":"Non : ce n'est pas une fonction. Cherche un x pour lequel la droite verticale coupe en deux points (ici x = "+(+cs.value===1?"1":+cs.value===2?"2":"2")+" convient)."}; k.redraw(); }
    var fb=null;
    k.button("C'est une fonction",function(){ answer(true); });
    k.button("Ce n'est pas une fonction",function(){ answer(false); });
    var ro=k.readouts(["Valeur de x","Points d'intersection","Score"]);
    var nt=k.note("");
    var geo={};
    M3.drag(c,function(){return geo.ax?[{id:"v",x:geo.ax.X(x0.value),y:geo.ax.T+30,r:34}]:[];},function(id,p){ lp.pause(); x0.set(M3.snap(geo.ax.ix(p.x),0.1,-5,5)); fb=null; k.redraw(); });
    window.M3.fit(c,0.66,.95);
    k.draw(function(){
      c.clear(); var o=C[+cs.value], X=x0.value, fs=M3.sz(c,12.5);
      var ax=S.draw.axes(c,{x0:-5,x1:5,y0:-5,y1:5,xl:"x",yl:"y",stepX:1,stepY:1,equal:true}), ctx=c.ctx;
      var i=+cs.value; function cv(f){ S.draw.fn(c,ax,f,P.acc,3); }
      ctx.save(); ctx.beginPath(); ctx.rect(ax.L,ax.T,ax.R-ax.L,ax.B-ax.T); ctx.clip();
      ctx.strokeStyle=P.acc; ctx.lineWidth=3; ctx.lineCap="round";
      if(i===0) cv(function(x){return x*x/2-2;});
      if(i===1){ ctx.beginPath(); ctx.ellipse(ax.X(0),ax.Y(0),ax.X(3)-ax.X(0),ax.Y(0)-ax.Y(3),0,0,7); ctx.stroke(); }
      if(i===2){ ctx.beginPath(); for(var y=-5;y<=5.001;y+=0.05){ var px=ax.X(y*y/2-2),py=ax.Y(y); if(y===-5) ctx.moveTo(px,py); else ctx.lineTo(px,py);} ctx.stroke(); }
      if(i===3) cv(function(x){return Math.abs(x)-1;});
      if(i===4) cv(function(x){return x===0?NaN:4/x;});
      if(i===5) cv(function(x){return 2*Math.sin(x);});
      if(i===6){ ctx.beginPath(); ctx.moveTo(ax.X(-2),ax.Y(0)); ctx.lineTo(ax.X(5),ax.Y(3.5)); ctx.moveTo(ax.X(-2),ax.Y(0)); ctx.lineTo(ax.X(5),ax.Y(-3.5)); ctx.stroke(); }
      ctx.restore();
      geo.ax=ax;
      /* verticale */
      var Y=o.ys(X), inside=Y.filter(function(y){return y>=-5&&y<=5;});
      var col=Y.length>=2?P.red:Y.length===1?P.green:P.grey;
      ctx.save(); ctx.strokeStyle=T(col,.22); ctx.lineWidth=14; ctx.beginPath(); ctx.moveTo(ax.X(X),ax.T); ctx.lineTo(ax.X(X),ax.B); ctx.stroke(); ctx.restore();
      S.draw.line(c,ax.X(X),ax.T,ax.X(X),ax.B,col,2.4,[7,4]);
      M3.handle(c,ax.X(X),ax.T+30,col,false,9);
      Y.forEach(function(y,j){ if(y>=-5&&y<=5){ S.draw.dot(c,ax.X(X),ax.Y(y),7,col); S.draw.label(c,"y = "+S.fmt(y,2),ax.X(X)+(X>2.5?-12:12),ax.Y(y)+(j%2?18:-14),{color:col,size:fs-1.5,align:X>2.5?"right":"left"}); } });
      S.draw.label(c,Y.length+(Y.length===1?" point":" points"),ax.X(X),ax.B-14,{color:col,size:fs});
      ro.set(0,S.fmt(X,1)); ro.set(1,Y.length+(Y.length&&inside.length<Y.length?" (certains hors du cadre)":"")); ro.set(2,score+" / "+tried);
      if(fb) nt.set(fb.txt,fb.ok?"ok":"bad");
      else if(Y.length>=2) nt.set("Pour x = "+S.fmt(X,1)+" il y a "+Y.length+" valeurs de y : un même x aurait deux images. Ce n'est pas une fonction.","bad");
      else if(Y.length===0) nt.set("Aucun point : "+S.fmt(X,1)+" n'a pas d'image (hors du domaine). Cela n'empêche pas d'être une fonction.","warn");
      else nt.set("Un seul point : pour l'instant, rien n'empêche que ce soit une fonction. Essaie d'autres x.","ok");
    });
  }
});
/* <v8 m3-c02-parking> */
(function(){
var D = SFA.LX8;
/* refonte vague 8 (31/12/2026) : une voiture se gare, le compteur tourne, chaque heure entamée allume un bloc entier et le prix saute ; la fonction en escalier se trace dessous, puis se compare à un parking facturé à la minute */
var MX = 600, prix = function(m){ return m <= 30 ? 0 : Math.min(9, 1.5 * Math.ceil((m - 30) / 60)); }, prixB = function(m){ return m / 60; };
var eu = function(v){ return (Math.abs(v - Math.round(v)) < 1e-9 ? D.fx(v, 0) : D.fx(v, 2)) + " €"; }, hm = function(m){ var h = Math.floor(m / 60), r = m % 60; return !h ? r + " min" : h + " h" + (r ? " " + (r < 10 ? "0" : "") + r : ""); };
SFA.sim({
  id: "m3-c02-parking", ch: "c02", tag: "Fonction en escalier",
  titre: "Tarif de parking : une fonction qui saute",
  resume: "30 minutes gratuites, puis 1,50 € par heure entamée, 9 € au plus : à 3 h 30 tu paies 4,50 €, à 3 h 31 tu paies 6 €.",
  but: "Fais glisser le point du graphique (ou le curseur) : le compteur tourne, les heures entamées s'allument et le prix suit. Cherche la plus longue durée pour payer exactement 4,50 €, puis compare avec un parking facturé à la minute.",
  aRetenir: "À chaque durée correspond un seul prix : c'est une fonction. Une heure entamée est due en entier, donc le prix est constant sur chaque palier puis saute. Rond plein : valeur prise ; rond vide : valeur non prise.",
  piege: "On ne relie pas les paliers par des traits obliques : aucune durée ne coûte 2 €. Et 4,50 € n'a pas un seul antécédent : toutes les durées après 2 h 30 et jusqu'à 3 h 30 conviennent.",
  build: function(k, S){
    var VH = 608, c = k.canvas(VH, {studio: true}), V = D.view(c, VH), tick = D.clock(), G = {}, TF = 28;
    var st = {m: 0, car: 0, b: 0, bt: 0, T: 0, wake: 5, drag: false};
    var sl = k.slider("Durée de stationnement", 0, MX, 1, 210, "min", function(v){ stop(); st.m = v; });
    var tg = k.toggle("Comparer avec le parking B (1 € l'heure, à la minute)", false, function(v){ stop(); st.bt = v ? 1 : 0; });
    k.button("Une minute de plus", function(){ stop(); st.m = Math.min(MX, st.m + 1); sl.set(st.m); }, true); k.button("Une minute de moins", function(){ stop(); st.m = Math.max(0, st.m - 1); sl.set(st.m); });
    var demo = D.demo(k, function(){ drive(0); }), ro = k.readouts(["Durée", "Prix à payer", "Une minute plus tard", "Parking B"]), nt = D.note(k);
    function stop(){ if (demo.on){ st.m = Math.round(st.m); sl.set(st.m); st.car = 1; st.bt = st.bt > 0.5 ? 1 : 0; tg.set(!!st.bt); } demo.stop(); }
    /* ---- démo : tout l'état se déduit du temps t ---- */
    function drive(t){ var K = [[1.9, 0], [3.2, 30], [3.7, 30], [7.4, 210], [10.2, 210], [10.4, 211], [13.4, 211], [17.4, 600], [22, 600], [23.6, 210]], i, m = 0; for (i = 1; i < K.length; i++) if (t >= K[i - 1][0]) m = D.lerp(K[i - 1][1], K[i][1], D.u(t, K[i - 1][0], K[i][0]));
      st.m = m; st.car = D.ease(D.u(t, 0, 1.7)); st.b = st.bt = D.ease(D.u(t, 19.8, 21.6)); sl.set(Math.round(m)); if (tg.value !== st.b > 0.5) tg.set(st.b > 0.5); }
    function titre(t){ return D.titre(t, [[0, "3 h 30 de parking : combien ?", ["30 min gratuites, puis 1,50 € par heure entamée", "1,50 € par heure entamée"]], [1.9, "30 minutes gratuites", ["le compteur tourne, le prix reste à 0 €"]],
        [3.8, "Une heure entamée : 1,50 €", ["elle est due en entier, même pour une minute"]], [7.5, [["3 h 30 : 4,50 €", D.GREEN]], ["trois heures entamées après la demi-heure gratuite", "trois heures entamées : 3 × 1,50 €"]],
        [10.4, [["3 h 31 : 6 €", D.RED]], ["une minute de plus, et le prix saute de 1,50 €"]], [13.4, "Et si on reste ?", ["le prix monte par sauts, jamais entre deux paliers"]], [15.1, "Au plus 9 €", ["palier atteint à 5 h 31, plafond pour la journée", "palier atteint à 5 h 31"]],
        [17.6, "Une durée, un seul prix", ["c'est une fonction : son graphique est un escalier"]], [19.8, [["Parking B : 1 € l'heure", D.VI]], ["facturé à la minute : une droite, aucun saut"]],
        [23.7, [["À 3 h 30 : B coûte 1 € de moins", D.VI]], ["mais A gagne jusqu'à 30 min, et après 9 h", "A gagne sous 30 min et après 9 h"]]]); }
    /* ---- gestes : glisser le point, ou n'importe où sur le graphique ---- */
    c.pointer(function(type, q){ var p = V.pt(q), a = G.a, z = a && p.x > a.L - 14 && p.x < a.R + 14 && p.y > G.yb - 8 && p.y < a.B + 24; if (type === "move"){ c.cv.style.cursor = z ? "ew-resize" : "default"; return; }
      if (type === "down" && z){ stop(); st.drag = true; } if (st.drag && type !== "up"){ st.m = Math.round(D.clamp(a.ix(p.x) * 60, 0, MX)); sl.set(st.m); k.redraw(); } if (type === "up") st.drag = false; });
    /* ---- voiture de profil : x = milieu, y = sol, L = longueur ---- */
    function voiture(ctx, x, y, L, rot){ D.raw(ctx, function(){ var dk = D.dk(ctx), r = L * 0.082, i, j; function p(a, b){ return [x + a * L, y + b * L]; } function tr(P){ ctx.beginPath(); P.forEach(function(q, n){ var a = p(q[0], q[1]); if (!n) ctx.moveTo(a[0], a[1]); else if (q.length > 2){ var b = p(q[2], q[3]); ctx.quadraticCurveTo(a[0], a[1], b[0], b[1]); } else ctx.lineTo(a[0], a[1]); }); ctx.closePath(); }
      ctx.save(); ctx.beginPath(); ctx.ellipse(x, y + 1, L * 0.5, L * 0.03, 0, 0, 6.2832); ctx.fillStyle = dk ? "rgba(0,0,0,.45)" : "rgba(15,27,45,.22)"; ctx.fill();
      tr([[-0.485, -0.075], [-0.5, -0.2, -0.47, -0.235], [-0.4, -0.25], [-0.3, -0.385, -0.17, -0.392], [0.02, -0.395], [0.1, -0.395, 0.24, -0.25], [0.41, -0.222, 0.47, -0.18], [0.505, -0.15, 0.49, -0.075]]); ctx.fillStyle = D.lin(ctx, 0, y - L * 0.4, 0, y - L * 0.06, [[0, "#5aa0dc"], [0.45, "#2b74b8"], [1, "#174a7d"]]); ctx.fill();
      tr([[-0.345, -0.253], [-0.27, -0.355, -0.17, -0.362], [-0.07, -0.363], [-0.07, -0.253]]); ctx.fillStyle = D.lin(ctx, 0, y - L * 0.36, 0, y - L * 0.25, [[0, "#dcecf8"], [1, "#8fb2cf"]]); ctx.fill(); tr([[-0.045, -0.253], [-0.045, -0.363], [0.02, -0.364], [0.08, -0.362, 0.185, -0.253]]); ctx.fill();
      ctx.strokeStyle = "rgba(10,30,60,.45)"; ctx.lineWidth = Math.max(1, L * 0.007); ctx.beginPath(); ctx.moveTo(p(-0.058, 0)[0], y - L * 0.25); ctx.lineTo(p(-0.058, 0)[0], y - L * 0.1); ctx.moveTo(p(0.175, 0)[0], y - L * 0.245); ctx.quadraticCurveTo(p(0.2, 0)[0], y - L * 0.17, p(0.16, 0)[0], y - L * 0.1); ctx.stroke(); D.rr(ctx, x - L * 0.12, y - L * 0.222, L * 0.045, L * 0.013, 2); ctx.fillStyle = "rgba(255,255,255,.7)"; ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,.22)"; D.rr(ctx, x - L * 0.46, y - L * 0.232, L * 0.86, L * 0.012, 2); ctx.fill(); D.rr(ctx, x + L * 0.43, y - L * 0.185, L * 0.05, L * 0.032, 3); ctx.fillStyle = "#fff1c4"; ctx.fill(); D.rr(ctx, x - L * 0.492, y - L * 0.2, L * 0.03, L * 0.045, 2); ctx.fillStyle = "#d23a2e"; ctx.fill(); D.rr(ctx, x - L * 0.49, y - L * 0.095, L * 0.98, L * 0.03, 3); ctx.fillStyle = "#12304f"; ctx.fill();
      [-0.295, 0.305].forEach(function(o){ var xx = x + o * L, yy = y - r; D.disc(ctx, xx, yy, r * 1.17, "#0f2238"); D.disc(ctx, xx, yy, r, "#23272e"); D.disc(ctx, xx, yy, r * 0.62, D.rad(ctx, xx - r * 0.2, yy - r * 0.2, 0, r * 0.7, [[0, "#f3f5f8"], [1, "#a9b3c0"]])); ctx.strokeStyle = "#6d7784"; ctx.lineWidth = Math.max(1, r * 0.13); for (j = 0; j < 5; j++){ var a = rot + j * 1.2566; ctx.beginPath(); ctx.moveTo(xx, yy); ctx.lineTo(xx + Math.cos(a) * r * 0.55, yy + Math.sin(a) * r * 0.55); ctx.stroke(); } D.disc(ctx, xx, yy, r * 0.14, "#4b5563"); }); ctx.restore(); }); }
    /* ---- borne de paiement avec son écran ---- */
    function borne(ctx, x, y0, w, sol, M, on2){ var dk = D.dk(ctx), pr = prix(M); D.raw(ctx, function(){ ctx.save(); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.3)"; ctx.shadowBlur = 10; ctx.shadowOffsetY = 4; } D.rr(ctx, x, y0, w, sol - y0, 10); ctx.fillStyle = D.lin(ctx, x, 0, x + w, 0, dk ? [[0, "#3b4f72"], [0.5, "#4a618a"], [1, "#2c3d5b"]] : [[0, "#dfe5ed"], [0.4, "#ffffff"], [1, "#c5cfdc"]]); ctx.fill(); ctx.restore();
        D.rr(ctx, x + 7, y0 + 7, w - 14, 118, 7); ctx.fillStyle = D.lin(ctx, 0, y0, 0, y0 + 120, [[0, "#0d2138"], [1, "#14304f"]]); ctx.fill(); D.rr(ctx, x + 7, sol - 14, w - 14, 5, 2); ctx.fillStyle = dk ? "#1d2b43" : "#8c99aa"; ctx.fill(); D.rr(ctx, x + w / 2 - 20, y0 + 136, 40, 6, 3); ctx.fillStyle = "#22364f"; ctx.fill(); D.disc(ctx, x + w - 18, y0 + 139, 5, "#35c28f");
        var cx = x + w / 2; D.T(ctx, "durée", cx, y0 + 21, {s: 12.5, w: 700, c: "#9fb6d2"}); D.T(ctx, hm(M), cx, y0 + 40, {s: w < 120 ? 19 : 22, w: 800, c: "#ffffff"}); D.T(ctx, on2 > 0.5 ? "A" : "à payer", on2 > 0.5 ? x + 13 : cx, y0 + (on2 > 0.5 ? 74 : 66), {s: on2 > 0.5 ? 15 : 12.5, w: on2 > 0.5 ? 800 : 700, c: on2 > 0.5 ? "#ffc46b" : "#9fb6d2", a: on2 > 0.5 ? "left" : "center"});
        if (on2 > 0.5){ D.T(ctx, D.fx(pr, 2) + " €", x + w - 13, y0 + 74, {s: w < 120 ? 16 : 18, w: 800, c: "#ffc46b", a: "right"}); var vb = prixB(M); D.T(ctx, "B", x + 13, y0 + 102, {s: 15, w: 800, c: "#cdb6ff", a: "left"}); D.T(ctx, D.fx(vb, 2) + " €", x + w - 13, y0 + 102, {s: w < 120 ? 16 : 18, w: 800, c: "#cdb6ff", a: "right"}); }
        else D.T(ctx, D.fx(pr, 2) + " €", cx, y0 + 94, {s: w < 120 ? 23 : 28, w: 800, c: "#ffc46b"}); }); }
    /* cadran : un tour par heure ; la part de l'heure en cours est peinte */
    function cadran(ctx, x, y, r, m){ var a = m / 60 * 6.2832 - 1.5708, i; D.card(ctx, x - r, y - r, 2 * r, 2 * r, r); ctx.save(); ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, r - 5, -1.5708, m > 0 && m % 60 === 0 ? 4.712 : -1.5708 + (m % 60) / 60 * 6.2832); ctx.closePath(); ctx.fillStyle = D.rgba(D.ORANGE, 0.3); ctx.fill(); ctx.restore(); for (i = 0; i < 12; i++){ var b = i * 0.5236, q = i % 3 ? 4 : 7; D.line(ctx, [[x + Math.cos(b) * (r - 3), y + Math.sin(b) * (r - 3)], [x + Math.cos(b) * (r - 3 - q), y + Math.sin(b) * (r - 3 - q)]], D.MUT, i % 3 ? 1.2 : 2); }
      D.line(ctx, [[x, y], [x + Math.cos(a) * (r - 11), y + Math.sin(a) * (r - 11)]], D.INK, 3); var h = m / 720 * 6.2832 - 1.5708; D.line(ctx, [[x, y], [x + Math.cos(h) * (r * 0.42), y + Math.sin(h) * (r * 0.42)]], D.INK, 4); D.disc(ctx, x, y, 3.4, D.ORANGE); }
    /* ---- image complète ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, m = st.m, M = Math.round(m), pr = prix(M), pl = prix(Math.min(MX, M + 1)), vb = prixB(M), j = M <= 30 ? 0 : Math.ceil((M - 30) / 60), lim = pl > pr, cmp = st.b > 0.5, i;
      var p0 = pr === 0 ? 0 : 60 * (Math.round(pr / 1.5) - 1) + 31, p1 = pr === 0 ? 30 : pr === 9 ? MX : 60 * Math.round(pr / 1.5) + 30, dv = Math.abs(pr - vb), eg = dv < 1e-9;
      if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2]); }
      else if (cmp) D.head(ctx, W, [[hm(M) + " : ", D.INK], ["A " + eu(pr), D.OTX], [" · ", D.MUT], ["B " + (D.sg(vb, 2) === " ≈ " ? "≈ " : "") + eu(vb), D.VI]], eg ? ["les deux parkings demandent le même prix"] : [(pr < vb ? "A" : "B") + " est moins cher " + (D.sg(dv, 2) === " ≈ " ? "d'environ " : "de ") + eu(dv)]);
      else D.head(ctx, W, [[hm(M) + " : ", D.INK], [eu(pr), lim ? D.RED : D.GREEN]], lim ? ["durée la plus longue à ce prix : une minute de plus, " + eu(pl), "une minute de plus et tu paies " + eu(pl)] : pr === 0 ? ["gratuit jusqu'à 30 min"] : pr === 9 ? ["le prix ne monte plus : 9 € au plus"] : ["même prix de " + hm(p0) + " à " + hm(p1)]);
      /* ---- la scène ---- */
      var y0 = 90, hs = 208, sol = y0 + hs - 22, bw = mob ? 98 : 138, xb = W - 24 - bw; D.card(ctx, 10, y0, W - 20, hs); ctx.save(); D.rr(ctx, 11, y0 + 1, W - 22, hs - 2, 12); ctx.clip();
      D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, 0, y0, 0, sol, dk ? [[0, "#1b2a43"], [1, "#22334f"]] : [[0, "#eef3f8"], [1, "#dbe4ee"]]); ctx.fillRect(10, y0, W, hs); ctx.fillStyle = D.lin(ctx, 0, sol - 6, 0, y0 + hs, dk ? [[0, "#3a4860"], [1, "#2b374b"]] : [[0, "#9aa5b3"], [1, "#7f8b9a"]]); ctx.fillRect(10, sol - 6, W, 60); for (i = 0; i < 9; i++){ ctx.fillStyle = dk ? "rgba(255,255,255,.25)" : "rgba(255,255,255,.75)"; ctx.fillRect(20 + i * 76, sol + 8, 40, 3); } });
      var rc = mob ? 22 : 32; cadran(ctx, 24 + rc, y0 + 14 + rc, rc, m);
      /* panneau des tarifs */
      var xs = (mob ? 31 : 34) + 2 * rc, ws = xb - (mob ? 8 : 12) - xs; D.raw(ctx, function(){ ctx.save(); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.25)"; ctx.shadowBlur = 6; ctx.shadowOffsetY = 2; } D.rr(ctx, xs, y0 + 14, ws, 68 + 17 * st.b, 7); ctx.fillStyle = D.lin(ctx, 0, y0 + 14, 0, y0 + 90, [[0, "#1d5fa6"], [1, "#164b86"]]); ctx.fill(); ctx.restore();
        var q = {s: 13, w: 800, c: "#ffffff", a: "left"}, X = xs + (mob ? 8 : 10), mx = ws - (mob ? 13 : 18), lg = 20 - 1.5 * st.b, yl = y0 + 29; D.fit(ctx, ["30 min gratuites"], X, yl, mx, q); D.fit(ctx, ["puis 1,50 € par heure entamée", "1,50 € par h entamée", "1,50 €/h entamée"], X, yl + lg, mx, q); D.fit(ctx, ["9 € au plus pour la journée", "9 € au plus"], X, yl + 2 * lg, mx, q); if (st.b > 0){ ctx.save(); ctx.globalAlpha = st.b; D.fit(ctx, ["parking B : 1 € l'heure, à la minute", "B : 1 €/h, à la minute", "B : 1 € l'heure"], X, yl + 3 * lg, mx, {s: 13, w: 800, c: "#e2d5ff", a: "left"}); ctx.restore(); } });
      var L = Math.min(mob ? 176 : 196, xb - 40), xp = (16 + xb) / 2, xc = D.lerp(-L * 0.7, xp, st.car); voiture(ctx, xc, sol + 3, L, (xc - xp) / (L * 0.082)); borne(ctx, xb, y0 + 14, bw, sol + 4, M, st.b); ctx.restore();
      /* ---- blocs d'une heure, puis le graphique, sur la même échelle ---- */
      var y1 = y0 + hs + 8, hb = VH - 10 - y1, L0 = mob ? 52 : 58, R = W - 28; D.card(ctx, 10, y1, W - 20, hb); D.fit(ctx, ["chaque heure entamée allume un bloc entier : 1,50 €", "heure entamée = un bloc entier : 1,50 €"], 22, y1 + 17, W - 44, {s: 13.5, w: 800, a: "left", c: D.MUT});
      var yb = y1 + 31, a, T = y1 + 76, B = VH - 46, xt = [], yt = []; for (i = 0; i <= 10; i++) xt.push([i, !i && m < 16 ? null : String(i)]); for (i = 0; i <= 6; i++) yt.push([i * 1.5, i % 2 ? D.fx(i * 1.5, 2) : D.fx(i * 1.5, 0)]); G.yb = yb;
      a = G.a = D.plot(ctx, {L: L0, R: R, T: T, B: B, x0: 0, x1: 10, y0: 0, y1: 10.2, xt: xt, yt: yt}); D.T(ctx, "prix (€)", L0 + 7, T + 3, {s: 13, w: 800, a: "left", c: D.INK, halo: true}); D.T(ctx, "durée (h)", R + 6, B + 28, {s: 13, w: 800, a: "right", c: D.INK});
      for (i = 0; i <= 10; i++){ var h0 = i ? 30 + 60 * (i - 1) : 0, h1 = i ? Math.min(MX, h0 + 60) : 30, xa = a.X(h0 / 60) + 1, wb = a.X(h1 / 60) - xa - 1, li = i ? D.u(m, h0, h0 + 0.9) : m > 0 ? 1 : 0, grat = !i || i > 6, cl = grat ? D.GREEN : D.ORANGE; ctx.save(); D.raw(ctx, function(){ D.rr(ctx, xa, yb, wb, 24, 4); ctx.fillStyle = dk ? "rgba(130,160,210,.12)" : "rgba(19,35,58,.06)"; ctx.fill(); if (li > 0){ ctx.globalAlpha = li; var cn = D.nt(ctx, cl); D.rr(ctx, xa, yb, wb, 24, 4); ctx.fillStyle = grat ? D.rgba(cn, 0.38) : D.lin(ctx, 0, yb, 0, yb + 24, [[0, D.shade(cn, 0.28)], [1, cn]]); ctx.fill(); } }); if (li > 0.5 && i && wb > 27) D.raw(ctx, function(){ D.T(ctx, i > 6 ? "0" : "1,50", xa + wb / 2, yb + 12.5, {s: 12.4, w: 800, c: dk ? (i > 6 ? "#c9f5e4" : "#1b1204") : i > 6 ? "#0b4f3b" : "#3b2000"}); }); ctx.restore(); }
      D.line(ctx, [[a.X(0), yb + 30], [a.X(m / 60), yb + 30]], D.INK, 3); D.disc(ctx, a.X(m / 60), yb + 30, 4, D.INK);
      /* la fonction : paliers, ronds pleins et ronds vides ; en clair ce que l'on n'a pas encore atteint */
      function esc(al, mm){ if (al <= 0) return; ctx.save(); ctx.globalAlpha = al; for (i = 0; i <= 6; i++){ var s0 = i ? 30 + 60 * (i - 1) : 0, s1 = i === 6 ? MX : i ? s0 + 60 : 30, y = a.Y(i * 1.5); if (i && mm <= s0) break; D.line(ctx, [[a.X(s0 / 60), y], [a.X(Math.min(mm, s1) / 60), y]], D.OTX, 4); if (i < 6 && mm >= s1) D.disc(ctx, a.X(s1 / 60), y, 5, D.OTX); if (i){ D.raw(ctx, function(){ D.disc(ctx, a.X(s0 / 60), y, 5, dk ? D.N.card : "#ffffff"); }); ctx.strokeStyle = D.OTX; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.arc(a.X(s0 / 60), y, 4.6, 0, 6.2832); ctx.stroke(); } } ctx.restore(); }
      var vu = on ? (t < 17.4 ? m : MX) : MX; if (!on || t >= 22) esc(0.32, MX); esc(1, on && t < 22 ? vu : m);
      if (st.b > 0){ D.line(ctx, [[a.X(0), a.Y(0)], [a.X(10 * st.b), a.Y(10 * st.b)]], D.VI, 3); if (st.b > 0.9){ D.T(ctx, "B", a.X(7.4) + 4, a.Y(7.4) + 17, {s: 15, w: 800, c: D.VI, halo: true}); D.T(ctx, "A", a.X(6.8), a.Y(9) - 13, {s: 15, w: 800, c: D.OTX, halo: true}); } }
      /* point courant */
      var px = a.X(m / 60), py = a.Y(pr); D.line(ctx, [[px, yb + 34], [px, B]], D.rgba("#7186a3", 0.7), 1.5, [4, 4]); D.line(ctx, [[a.L, py], [px, py]], D.rgba("#7186a3", 0.7), 1.5, [4, 4]);
      if (st.b > 0.95){ D.dot(ctx, px, a.Y(vb), D.VI, 5.5); if (!eg) D.line(ctx, [[px, py], [px, a.Y(vb)]], D.INK, 2); }
      D.raw(ctx, function(){ D.disc(ctx, px, py, 9, dk ? "#0f1b2e" : "#ffffff"); }); D.disc(ctx, px, py, 7, D.RED); if (!on && !st.drag) D.appel(ctx, px, py, 9, D.RED, st.T);
      if (on && t > 10.4 && t < 13.4){ var xq = a.X(3.5); D.arrow(ctx, xq + 22, a.Y(4.5), xq + 22, a.Y(6) + 3, D.RED, 2.6, 9); D.T(ctx, "+ 1,50 €", xq + 32, a.Y(5.25), {s: 15, w: 800, c: D.RED, a: "left", halo: true}); }
      if ((m > 0 || !on) && !(st.b > 0 && pr === 0)){ var tp = eu(pr), wp = D.tw(ctx, tp, 15, 800); D.T(ctx, tp, pr === 0 ? px + 14 + wp / 2 : Math.max(px - 9 - wp / 2, a.L + 6 + wp / 2), st.b > 0 && m > 545 ? py + 18 : py - 16, {s: 15, w: 800, c: D.RED, halo: true}); }
      V.end();
      ro.set(0, hm(M)); ro.set(1, on && t < 1.9 ? "?" : eu(pr)); ro.set(2, on && t < 10.4 ? "?" : eu(pl)); ro.set(3, cmp ? (D.sg(vb, 2) === " ≈ " ? "≈ " : "") + eu(vb) : "?");
      if (on && t < 10.4) nt("Tarif d'exemple. Le premier bloc (30 min) est gratuit ; ensuite chaque heure entamée est due en entier.");
      else if (cmp) nt("Le prix du parking B est proportionnel à la durée : 1 € par heure, compté à la minute. " + (on && t < 23.7 ? "Où est-il le moins cher ?" : "A est moins cher jusqu'à 30 min et après 9 h ; les prix sont égaux à 1 h 30 et à 9 h ; B est moins cher partout ailleurs.") + " Tarifs d'exemple.", "");
      else if (pr === 4.5 && lim) nt("3 h 30 est la durée la plus longue pour 4,50 € : rond plein, la valeur est prise. À 3 h 31, on paie 6 €. Tarif d'exemple.", "ok");
      else if (pr === 0) nt("Tarif d'exemple. Cherche la plus longue durée pour payer exactement 4,50 €.");
      else if (pr === 9) nt("9 € est le prix le plus haut : toutes les durées après 5 h 30 donnent 9 €. Au-delà de 6 h 30, les heures de plus ne coûtent rien. Tarif d'exemple.");
      else nt("Le prix " + eu(pr) + " a pour antécédents toutes les durées après " + hm(p0 - 1) + " et jusqu'à " + hm(p1) + ". " + (pr === 4.5 ? "Tu peux encore rester " + (p1 - M) + " min sans payer plus. " : "") + "Tarif d'exemple.");
    }
    drive(0); k.draw(function(){ st.wake = 5; render(); });
    k.loop(function(){ var dt = tick(); st.T += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else { var d = st.bt - st.b; if (d){ st.b = Math.abs(d) < 0.02 ? st.bt : st.b + d * Math.min(1, dt * 5); st.wake = 5; } } if (demo.on || (st.wake -= dt) > 0) render(); }).play();
  }
});
})();
/* </v8 m3-c02-parking> */
