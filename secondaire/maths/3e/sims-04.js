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
/* Chapitre 4 : équations du premier degré */
SFA.sim({
  id:"m3-c04-balance", ch:"c04", tag:"Balance", titre:"La balance : fais la même chose des deux côtés",
  resume:"Applique des opérations à l'équation. Si tu n'en fais qu'à gauche, la balance penche !",
  but:"Chaque bloc « x » pèse la même chose inconnue, chaque rond vaut 1. Choisis une opération et où l'appliquer, puis isole x pour que l'équation devienne x = … Essaie « Gauche seulement » pour voir la balance basculer.",
  aRetenir:"Une équation est une balance en équilibre : ajouter, retrancher, multiplier ou diviser par un nombre non nul des deux côtés conserve la solution.",
  piege:"« Changer de côté en changeant de signe » veut dire : on a ajouté ou retiré la même chose des deux côtés. Ne multiplie jamais un seul membre.",
  build:function(k,S){
    var M3=window.M3, c=k.canvas(0,{ratio:.82}), P=S.draw.palette, T=S.draw.tint;
    var PRE=[[3,5,1,11],[2,-4,5,8],[4,1,2,-7],[5,-2,2,10]];
    var e, xs, hist=[], ang=0, tgt=0;
    function sol(p){ return (p[3]-p[1])/(p[0]-p[2]); }
    function side(a,b){ return M3.side(a,b,2); }
    function fmtEq(p){ return side(p[0],p[1])+" = "+side(p[2],p[3]); }
    var ps=k.select("Équation de départ",PRE.map(function(p,i){return [i,fmtEq(p)];}),0,function(){ reset(); });
    var op=k.seg("Opération",[["cst","+ k"],["x","+ k·x"],["mul","× k"],["div","÷ k"]],"cst");
    var kk=k.slider("k",-10,10,1,-5,"");
    var tg=k.seg("Appliquer à",[["both","Les deux membres"],["L","Gauche seulement"],["R","Droite seulement"]],"both");
    k.button("Appliquer",function(){ apply(); },true);
    k.button("Recommencer",function(){ reset(); });
    var ro=k.readouts(["Équation actuelle","Solution de départ"]);
    var nt=k.note("");
    var tl=k.loop(function(dt){ ang+=(tgt-ang)*Math.min(1,dt*7); if(Math.abs(tgt-ang)<0.002){ ang=tgt; tl.pause(); } k.redraw(); });
    function reset(){ e=PRE[+ps.value].slice(); xs=sol(e); hist=[]; nt.set("Isole x : le but est d'obtenir « x = "+S.fmt(xs,0)+" ».",""); k.redraw(); }
    function opName(o,K,t){ var kk2=K<0?"("+S.fmt(K,0)+")":S.fmt(K,0), w=o==="cst"?"+ "+kk2:o==="x"?"+ "+kk2+"x":o==="mul"?"× "+kk2:"÷ "+kk2; return w+(t==="both"?"":t==="L"?" à gauche":" à droite"); }
    function apply(){
      var K=kk.value, o=op.value, t=tg.value, L=t!=="R", R=t!=="L";
      if((o==="mul"||o==="div")&&K===0){ nt.set("On ne multiplie ni ne divise jamais par 0 : choisis un autre k.","warn"); return; }
      if(o==="div"){ var all=e.every(function(v){return Number.isInteger(v/K);}); if(!all&&t==="both"){ nt.set("Cette division ne tombe pas juste sur tous les coefficients : choisis un autre k.","warn"); return; } }
      var before=fmtEq(e);
      if(o==="cst"){ if(L) e[1]+=K; if(R) e[3]+=K; }
      if(o==="x"){ if(L) e[0]+=K; if(R) e[2]+=K; }
      if(o==="mul"){ if(L){e[0]*=K;e[1]*=K;} if(R){e[2]*=K;e[3]*=K;} }
      if(o==="div"){ if(L){e[0]/=K;e[1]/=K;} if(R){e[2]/=K;e[3]/=K;} }
      hist.push(opName(o,K,t)); if(hist.length>3) hist.shift();
      var d=(e[0]*xs+e[1])-(e[2]*xs+e[3]);
      if(Math.abs(d)>1e-9) nt.set("La balance penche : tu n'as pas traité les deux membres de la même façon, l'équation n'a plus la même solution.","bad");
      else if(e[0]===1&&e[1]===0&&e[2]===0) nt.set("Gagné ! x = "+S.fmt(e[3],2)+". Vérifie en remplaçant dans l'équation de départ.","ok");
      else nt.set("Balance en équilibre : l'équation est équivalente à la précédente.","ok");
    }
    /* un plateau : blocs x (carrés bleus) et unités (ronds), négatifs en pointillés rouges */
    function pan(cx,cy,pw,a,b,name,col){
      var ctx=c.ctx; ctx.save();
      /* plateau */
      S.draw.rrect(c,cx-pw/2,cy,pw,9,4.5); ctx.fillStyle="#cdd6e2"; ctx.fill();
      var bs=Math.min(30,pw/5), us=Math.min(21,pw/7), cap=Math.floor((pw-8)/(bs+4)), y=cy-3;
      var nx=Math.abs(a), nu=Math.abs(b), neg1=a<0, neg2=b<0, shown=Math.min(nx,cap*2), i, row=0;
      for(i=0;i<shown;i++){ var rx=i%cap, ry=Math.floor(i/cap), x=cx-(Math.min(cap,shown-ry*cap))*(bs+4)/2+rx*(bs+4)+2, yy=y-bs-ry*(bs+3);
        S.draw.rrect(c,x,yy,bs,bs,6); ctx.fillStyle=neg1?"#fff":P.acc; ctx.fill(); ctx.lineWidth=2.4; ctx.strokeStyle=neg1?P.red:"#fff"; if(neg1) ctx.setLineDash([4,3]); ctx.stroke(); ctx.setLineDash([]);
        S.draw.text(c,(neg1?"−":"")+"x",x+bs/2,yy+bs/2,{size:Math.max(12,bs*0.5),color:neg1?P.red:"#fff",math:true,italic:true}); }
      if(nx>shown){ S.draw.label(c,(neg1?"−":"")+nx+" blocs x",cx,y-bs*2-14,{color:P.acc,size:11.5}); }
      var rowsX=nx?Math.min(2,Math.ceil(shown/cap)):0, baseY=y-rowsX*(bs+3)-4, capU=Math.floor((pw-8)/(us+3)), shownU=Math.min(nu,capU);
      for(i=0;i<shownU;i++){ var ux=i%capU, uy=Math.floor(i/capU), x2=cx-(Math.min(capU,shownU-uy*capU))*(us+3)/2+ux*(us+3)+1.5, y2=baseY-us-uy*(us+3);
        ctx.beginPath(); ctx.arc(x2+us/2,y2+us/2,us/2,0,7); ctx.fillStyle=neg2?"#fff":P.amber; ctx.fill(); ctx.lineWidth=2; ctx.strokeStyle=neg2?P.red:"#fff"; if(neg2) ctx.setLineDash([3,3]); ctx.stroke(); ctx.setLineDash([]); }
      if(nu>shownU){ S.draw.label(c,(neg2?"−":"")+nu+" unités",cx,baseY-us*2-16,{color:P.amber,size:11.5}); }
      ctx.restore();
      S.draw.label(c,name,cx,cy+28,{color:col,size:M3.sz(c,14),math:true});
    }
    k.draw(function(){
      if(!e){ e=PRE[0].slice(); xs=sol(e); }
      c.clear(); var ctx=c.ctx, d=(e[0]*xs+e[1])-(e[2]*xs+e[3]), den=Math.abs(e[0]*xs+e[1])+Math.abs(e[2]*xs+e[3])+1;
      tgt=Math.max(-0.26,Math.min(0.26,d/den*0.75)); if(Math.abs(tgt-ang)>0.002) tl.play();
      var bal=Math.abs(d)<1e-9, cx=c.W/2, py=c.H*0.3, hw=Math.min(c.W*0.29,170), pw=Math.min(c.W*0.34,150);
      var lx=cx-hw*Math.cos(ang), ly=py+hw*Math.sin(ang), rx=cx+hw*Math.cos(ang), ry=py-hw*Math.sin(ang), drop=c.H*0.27;
      /* pied */
      ctx.fillStyle="#b9c3d1"; ctx.beginPath(); ctx.moveTo(cx,py); ctx.lineTo(cx-20,c.H-24); ctx.lineTo(cx+20,c.H-24); ctx.closePath(); ctx.fill();
      S.draw.rrect(c,cx-52,c.H-26,104,10,5); ctx.fillStyle="#9aa7b8"; ctx.fill();
      /* fils et plateaux */
      [[lx,ly,-1],[rx,ry,1]].forEach(function(q){ S.draw.line(c,q[0],q[1],q[0]-pw*0.42,q[1]+drop,"#9aa7b8",1.6); S.draw.line(c,q[0],q[1],q[0]+pw*0.42,q[1]+drop,"#9aa7b8",1.6); });
      S.draw.line(c,lx,ly,rx,ry,P.ink,7); S.draw.dot(c,cx,py,8,P.ink);
      pan(lx,ly+drop,pw,e[0],e[1],side(e[0],e[1]),P.acc);
      pan(rx,ry+drop,pw,e[2],e[3],side(e[2],e[3]),P.green);
      S.draw.label(c,bal?"Équilibre":"Déséquilibre",cx,24,{color:bal?P.green:P.red,size:M3.sz(c,15)});
      if(hist.length){ S.draw.text(c,"Étapes : "+hist.join("  ›  "),cx,c.H-8,{size:11.5,color:P.grey,weight:600}); }
      ro.set(0,fmtEq(e)); ro.set(1,"x = "+S.fmt(xs,0));
    });
    reset();
  }
});
/* <v8 m3-c04-graphe> */
(function(){
var D = SFA.LX8;
/* refonte vague 8 (31/12/2026) : deux cyclistes sur la même route, chacun trace sa droite (position en fonction du temps) ; ils se retrouvent là où les droites se croisent : c'est la solution de ax + b = cx + d */
var XM = 4, YM = 80, nz = function(v, d){ return D.nz(v, d == null ? 2 : d); };
var aff = function(a, b){ var s = a === 0 ? "" : (a === 1 ? "x" : a === -1 ? "−x" : D.fx(a, 0) + "x"); return !s ? D.fx(b, 0) : b === 0 ? s : s + (b < 0 ? " − " : " + ") + D.fx(Math.abs(b), 0); };
SFA.sim({
  id: "m3-c04-graphe", ch: "c04", tag: "Lien avec les droites",
  titre: "Résoudre ax + b = cx + d : deux vélos, deux droites",
  resume: "Deux cyclistes sur la même route : ils se retrouvent à l'instant x où leurs droites se croisent. C'est la solution de l'équation.",
  but: "Après x heures, le cycliste A est au km ax + b et le cycliste B au km cx + d. Glisse le temps x sur le graphique, change les vitesses et les départs, puis fabrique une équation sans solution et une équation toujours vraie.",
  aRetenir: "Résoudre ax + b = cx + d, c'est chercher le x où y = ax + b et y = cx + d ont la même valeur : l'abscisse du point d'intersection. Même pente et départs différents : aucune solution. Droites confondues : tous les x.",
  piege: "La solution est l'abscisse du croisement (x = 2), pas son ordonnée (50). Et « aucune solution » ne veut pas dire x = 0 : aucun nombre ne convient.",
  build: function(k, S){
    var VH = 612, c = k.canvas(VH, {studio: true}), V = D.view(c, VH), tick = D.clock(), G = {}, TF = 28.5;
    var st = {a: 15, b: 20, c: 25, d: 0, x: 0, T: 0, wake: 5, drag: null, roule: false}, SL = {};
    function curseur(q, lab, mn, mx, stp, v, u){ SL[q] = k.slider(lab, mn, mx, stp, v, u, function(w){ stop(); st[q] = w; if (q === "x") st.roule = false; }); }
    curseur("a", "a : vitesse de A", -30, 30, 5, 15, "km/h"); curseur("b", "b : départ de A, au km", 0, 60, 5, 20, ""); curseur("c", "c : vitesse de B", -30, 30, 5, 25, "km/h"); curseur("d", "d : départ de B, au km", 0, 60, 5, 0, ""); curseur("x", "Temps x", 0, XM, 0.1, 0, "h");
    k.button("Faire rouler les vélos", function(){ stop(); st.x = 0; st.roule = true; }, true);
    var demo = D.demo(k, function(){ drive(0); }), ro = k.readouts(["Équation", "Solution", "A au temps x", "B au temps x"]), nt = D.note(k);
    function r5(v){ return Math.round(v / 5) * 5; }
    function stop(){ if (demo.on){ st.c = r5(st.c); st.d = r5(st.d); st.x = Math.round(st.x * 10) / 10; sync(); } demo.stop(); }
    function sync(){ ["a", "b", "c", "d"].forEach(function(q){ var v = r5(st[q]); if (SL[q].value !== v) SL[q].set(v); }); SL.x.set(Math.round(st.x * 10) / 10); }
    function sol(){ var a = r5(st.a), b = r5(st.b), cc = r5(st.c), d = r5(st.d); if (a === cc) return {k: b === d ? "tous" : "non", a: a, b: b, c: cc, d: d}; var x = (d - b) / (a - cc), y = a * x + b; return {k: x >= 0 && x <= XM && y >= 0 && y <= YM ? "oui" : x < 0 ? "avant" : "loin", x: x, y: y, a: a, b: b, c: cc, d: d}; }
    /* ---- démo : tout l'état se déduit du temps t ---- */
    function cle(t, K){ for (var i = 1; i < K.length; i++) if (t < K[i][0]) return D.lerp(K[i - 1][1], K[i][1], D.u(t, K[i - 1][0], K[i][0])); return K[K.length - 1][1]; }
    function drive(t){ st.a = 15; st.b = 20; st.c = D.lerp(25, 15, D.ease(D.u(t, 16.3, 17.2))); st.d = D.lerp(0, 20, D.ease(D.u(t, 22.9, 23.8))); st.x = cle(t, [[1.4, 0], [6.6, 2], [12.4, 2], [13.6, 1], [16.3, 1], [17.2, 0], [17.7, 0], [22.2, 3], [22.9, 3], [23.8, 0], [24.2, 0], [28.2, 3.8]]); st.roule = false; sync(); }
    function titre(t){ return D.titre(t, [[0, "Quand B rattrape-t-il A ?", ["A a 20 km d'avance, mais B roule plus vite"]], [1.7, "Chaque vélo trace sa droite", ["après x heures : A au km 15x + 20, B au km 25x", "A au km 15x + 20, B au km 25x"]],
        [6.7, [["x = 2 h : B rattrape A", D.GREEN]], ["au km 50 tous les deux : 15 × 2 + 20 = 25 × 2", "au km 50 : 15 × 2 + 20 = 25 × 2"]], [9.7, [["15x + 20 = 25x : ", D.INK], ["x = 2", D.GREEN]], ["la solution est l'abscisse du croisement"]],
        [12.4, "Et x = 1 ?", ["on compare les deux positions après 1 heure"]], [13.8, [["x = 1 n'est pas solution", D.RED]], ["A est au km 35, B au km 25 : pas la même valeur", "A au km 35, B au km 25 : pas égaux"]],
        [16.3, "Et à la même vitesse ?", ["B roule maintenant à 15 km/h, comme A"]], [19, [["Aucune solution", D.RED]], ["droites parallèles : l'écart reste de 20 km"]],
        [22.9, "Et avec le même départ ?", ["B part aussi du km 20"]], [24.9, [["Tous les x conviennent", D.GREEN]], ["même droite : ils roulent côte à côte"]]]); }
    /* ---- gestes : le temps x n'importe où sur le graphique, les départs sur l'axe vertical ---- */
    c.pointer(function(type, q){ var p = V.pt(q), a = G.a, z = null; if (!a) return;
      if (Math.abs(p.x - a.L) < 17){ var da = Math.abs(p.y - a.Y(st.b)), db = Math.abs(p.y - a.Y(st.d)); if (Math.min(da, db) < 20) z = da < db ? "b" : "d"; } if (!z && p.x > a.L - 12 && p.x < a.R + 14 && p.y > a.T - 8 && p.y < a.B + 26) z = "x";
      if (type === "move"){ c.cv.style.cursor = z === "x" ? "ew-resize" : z ? "ns-resize" : "default"; return; } if (type === "down" && z){ stop(); st.roule = false; st.drag = z; if (z !== "x") return; }
      if (type === "up"){ st.drag = null; k.redraw(); return; } if (!st.drag) return;
      if (st.drag === "x"){ var v = D.clamp(a.ix(p.x), 0, XM), s = sol(); st.x = s.k === "oui" && Math.abs(v - s.x) < 0.07 ? s.x : Math.round(v * 10) / 10; } else st[st.drag] = D.clamp(r5(a.iy(p.y)), 0, 60); sync(); k.redraw(); });
    /* ---- cycliste de profil : (x, y) = sol sous le pédalier, u = échelle, s = sens, ph = angle des roues ---- */
    function velo(ctx, x, y, u, s, ph, col){ D.raw(ctx, function(){ var dk = D.dk(ctx), cn = D.nt(ctx, col), ci = dk ? "#d5dfee" : "#23324a", gr = dk ? "#8b9bb5" : "#5c6b80", i; ctx.save(); ctx.translate(x, y); ctx.scale(s * u, u); ctx.lineCap = ctx.lineJoin = "round"; function tr(P, c2, w){ ctx.strokeStyle = c2; ctx.lineWidth = w; ctx.beginPath(); P.forEach(function(q, n){ if (n) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.stroke(); } function rond(a, b, r, c2){ ctx.fillStyle = c2; ctx.beginPath(); ctx.arc(a, b, r, 0, 6.2832); ctx.fill(); }
      ctx.beginPath(); ctx.ellipse(0, 0.015, 0.72, 0.045, 0, 0, 6.2832); ctx.fillStyle = dk ? "rgba(0,0,0,.4)" : "rgba(15,27,45,.2)"; ctx.fill();
      var A = [-0.44, -0.27], B = [0.46, -0.27], P = [-0.03, -0.29], H = [-0.2, -0.86], Sl = [-0.17, -0.76], T = [0.33, -0.74], M = [0.41, -0.8], E = [0.17, -1.19];
      function jambe(an, c2, c3){ var F = [P[0] + 0.13 * Math.cos(an), P[1] + 0.13 * Math.sin(an)], dx = F[0] - H[0], dy = F[1] - H[1], L = Math.hypot(dx, dy), a = 0.37, b = 0.385, q = (a * a - b * b + L * L) / (2 * L), h = Math.sqrt(Math.max(0, a * a - q * q)), K = [H[0] + dx * q / L + dy / L * h, H[1] + dy * q / L - dx / L * h]; tr([H, K], c2, 0.125); tr([K, F], c3, 0.085); tr([[F[0] - 0.05, F[1] + 0.02], [F[0] + 0.09, F[1] + 0.02]], ci, 0.065); tr([P, F], gr, 0.035); }
      jambe(ph * 0.45 + 3.1416, D.shade(dk ? "#2a3b57" : "#31425c", -0.25), dk ? "#a98a72" : "#c99a78");
      [A, B].forEach(function(w){ tr([[w[0], w[1]], [w[0], w[1]]], gr, 0.05); ctx.strokeStyle = gr; ctx.lineWidth = 0.012; ctx.beginPath(); for (i = 0; i < 8; i++){ var g = ph + i * 0.7854; ctx.moveTo(w[0], w[1]); ctx.lineTo(w[0] + 0.24 * Math.cos(g), w[1] + 0.24 * Math.sin(g)); } ctx.stroke(); ctx.strokeStyle = ci; ctx.lineWidth = 0.045; ctx.beginPath(); ctx.arc(w[0], w[1], 0.25, 0, 6.2832); ctx.stroke(); });
      tr([A, P, T, Sl, A], cn, 0.05); tr([Sl, P], cn, 0.05); tr([[-0.18, -0.8], Sl], gr, 0.04); tr([[-0.27, -0.81], [-0.1, -0.81]], ci, 0.06); tr([B, T, [0.31, -0.82], M], gr, 0.042); rond(P[0], P[1], 0.07, gr);
      jambe(ph * 0.45, dk ? "#4c6184" : "#31425c", dk ? "#c9a78c" : "#e0b493");
      tr([H, [0, -1.07], E], cn, 0.21); tr([E, [0.28, -0.97], M], D.shade(cn, -0.2), 0.08); rond(M[0], M[1], 0.045, dk ? "#c9a78c" : "#e0b493"); tr([E, [0.25, -1.27]], dk ? "#c9a78c" : "#e0b493", 0.08); rond(0.29, -1.34, 0.105, dk ? "#c9a78c" : "#e0b493"); ctx.beginPath(); ctx.arc(0.28, -1.36, 0.13, 3.0, 6.35); ctx.closePath(); ctx.fillStyle = cn; ctx.fill(); ctx.restore(); }); }
    /* ---- image complète ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, x = st.x, s = sol(), ya = st.a * x + st.b, yb = st.c * x + st.d, i, CA = D.BLUE, CB = D.ORANGE, eq = aff(s.a, s.b) + " = " + aff(s.c, s.d), xx = Math.round(x * 100) / 100, sg = s.k === "oui" || s.k === "avant" || s.k === "loin" ? D.sg(s.x, 2) : "", ici = Math.abs(ya - yb) < 0.02;
      if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2]); }
      else D.head(ctx, W, s.k === "oui" ? [["x" + sg + nz(s.x) + " h : ils se retrouvent", D.GREEN]] : s.k === "non" ? [["Aucune solution", D.RED]] : s.k === "tous" ? [["Tous les x conviennent", D.GREEN]] : [["x" + sg + nz(s.x) + (s.k === "avant" ? " : avant le départ" : " : hors du cadre"), D.OTX]],
        s.k === "oui" ? [eq + (D.sg(s.y, 1) === " = " ? ", au km " : ", vers le km ") + nz(s.y, 1)] : s.k === "non" ? [eq + " : l'écart reste de " + Math.abs(s.b - s.d) + " km", "l'écart reste de " + Math.abs(s.b - s.d) + " km"] : s.k === "tous" ? [eq + " : la même droite", "la même droite, la même route"] : [eq + (s.k === "avant" ? " : sur la route, x ≥ 0" : ", croisement au km " + nz(s.y, 1)), eq]);
      /* ---- la route ---- */
      var y0 = 90, hs = 214, u = mob ? 51 : 56, ga = y0 + 101, gb = y0 + 182, L = mob ? 50 : 54, R = W - L, X = function(v){ return L + v / YM * (R - L); }, ye = y0 + 188; D.card(ctx, 10, y0, W - 20, hs); ctx.save(); D.rr(ctx, 11, y0 + 1, W - 22, hs - 2, 12); ctx.clip();
      D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, 0, y0, 0, y0 + 90, dk ? [[0, "#17253d"], [1, "#20314d"]] : [[0, "#e4eef8"], [1, "#f6f9fc"]]); ctx.fillRect(10, y0, W, 92); ctx.fillStyle = dk ? "#23405a" : "#cfe0d6"; ctx.beginPath(); ctx.moveTo(10, y0 + 92); for (i = 0; i <= 40; i++) ctx.lineTo(10 + (W - 20) * i / 40, y0 + 66 - 13 * Math.sin(i * 0.21 + 0.6) - 5 * Math.sin(i * 0.55)); ctx.lineTo(W, y0 + 92); ctx.closePath(); ctx.fill();
        ctx.fillStyle = D.lin(ctx, 0, y0 + 88, 0, ye, dk ? [[0, "#33425b"], [1, "#2a374d"]] : [[0, "#c3ccd7"], [1, "#aeb9c7"]]); ctx.fillRect(10, y0 + 88, W, ye - y0 - 88); ctx.fillStyle = dk ? "rgba(255,255,255,.28)" : "rgba(255,255,255,.85)"; for (i = 0; i < 14; i++) ctx.fillRect(18 + i * 46, y0 + 116, 26, 3); ctx.fillStyle = dk ? "#16243a" : "#ffffff"; ctx.fillRect(10, ye, W, 60); });
      for (i = 0; i <= YM; i += 10){ D.line(ctx, [[X(i), ye], [X(i), ye + (i % 20 ? 5 : 8)]], D.MUT, i % 20 ? 1.2 : 2); if (i % 20 === 0) D.T(ctx, i ? String(i) : "km 0", X(i), ye + 17, {s: 12.4, w: 700, c: D.MUT}); }
      [["A", ya, ga, st.a, CA, D.BLUE], ["B", yb, gb, st.c, CB, D.OTX]].forEach(function(z){ var px = X(z[1]), dir = z[3] < 0 ? -1 : 1; if (z[1] > YM + 6 || z[1] < -6){ var dr = z[1] > 0, tx = z[0] + " : km " + nz(z[1], 1); D.tag(ctx, dr ? tx + " →" : "← " + tx, dr ? W - 22 : 22, z[2] - 32, {s: 13.5, c: z[5], a: dr ? "right" : "left"}); return; }
        D.line(ctx, [[px, z[2]], [px, ye + 6]], z[4], 1.8, [4, 3]); velo(ctx, px, z[2], u, dir, z[3] === 0 ? 0 : dir * (px - L) / (u * 0.25), z[4]); var tg2 = z[0], bx = px - dir * u * 0.66; if (bx < 25 || bx > W - 25) bx = px + dir * u * 0.72; D.raw(ctx, function(){ D.disc(ctx, bx, z[2] - u * 1.18, 10.5, D.nt(ctx, z[4])); D.T(ctx, tg2, bx, z[2] - u * 1.18 + 0.5, {s: 14, w: 800, c: dk ? "#0f1b2e" : "#ffffff"}); }); });
      ctx.restore();
      if (ya > -6 && ya < YM + 6 && yb > -6 && yb < YM + 6 || 1){ var ec = Math.abs(ya - yb), te = ici ? "même position" : "écart : " + nz(ec, 1) + " km", xe = ya <= YM / 2 && !(ya < -6) ? W - 22 : 22; if (yb > YM + 6 || yb < -6 || ya > YM + 6 || ya < -6) xe = ya > YM + 6 || ya > YM / 2 ? 22 : W - 22; D.tag(ctx, te, xe, y0 + 20, {s: 13.5, c: ici ? D.GREEN : D.INK, a: xe > W / 2 ? "right" : "left"}); }
      /* ---- le graphique : chaque vélo trace sa droite ---- */
      var y1 = y0 + hs + 8, hb = VH - 10 - y1, T = y1 + 48, B = VH - 46, a, xt = [], yt = []; D.card(ctx, 10, y1, W - 20, hb); for (i = 0; i <= XM; i++) xt.push([i, !i && x < 0.15 ? null : String(i)]); for (i = 0; i <= YM; i += 20) yt.push([i, String(i)]);
      D.T(ctx, "A : y = " + aff(s.a, s.b), 22, y1 + 19, {s: mob ? 14 : 16, w: 800, c: D.BLUE, a: "left"}); D.T(ctx, "B : y = " + aff(s.c, s.d), W - 22, y1 + 19, {s: mob ? 14 : 16, w: 800, c: D.OTX, a: "right"});
      a = G.a = D.plot(ctx, {L: 52, R: W - 34, T: T, B: B, x0: 0, x1: XM, y0: 0, y1: YM, xt: xt, yt: yt}); D.T(ctx, "position y (km)", a.L + 8, T - 3, {s: 13, w: 800, c: D.INK, a: "left", halo: true}); D.T(ctx, "temps x (h)", W - 22, B + 27, {s: 13, w: 800, c: D.INK, a: "right"});
      function droite(m, p, col, w, x1, al){ ctx.save(); ctx.beginPath(); ctx.rect(a.L, a.T - 2, a.R - a.L + 2, a.B - a.T + 4); ctx.clip(); ctx.globalAlpha = al; D.line(ctx, [[a.X(0), a.Y(p)], [a.X(x1), a.Y(m * x1 + p)]], col, w); ctx.restore(); }
      var conf = s.k === "tous" && Math.abs(st.b - st.d) < 0.5, bout = !on || t > 6.6; if (bout){ droite(st.a, st.b, CA, conf ? 7 : 3, XM, 0.28); droite(st.c, st.d, CB, 3, XM, 0.34); } droite(st.a, st.b, CA, conf ? 8 : 4, x, 1); droite(st.c, st.d, CB, conf ? 3.4 : 4, x, 1);
      var px = a.X(x), qa = a.Y(ya), qb = a.Y(yb), va = ya >= 0 && ya <= YM, vb = yb >= 0 && yb <= YM, vs = s.k === "oui" && (!on || t > 6.6 && t < 16.3);
      if (vs){ var sx = a.X(s.x), sy = a.Y(s.y); D.line(ctx, [[sx, sy], [sx, B]], D.GREEN, 2, [5, 4]); var ts = "x" + sg + nz(s.x), ws = D.tagW(ctx, ts, 14.5), dr2 = sx + 8 + ws < a.R + 14 && !(px > sx + 4 && px < sx + 14 + ws && sx - 14 - ws > a.L); D.tag(ctx, ts, dr2 ? sx + 8 : sx - 8, B - 17, {s: 14.5, c: D.GREEN, a: dr2 ? "left" : "right"}); D.raw(ctx, function(){ D.disc(ctx, sx, sy, 10, dk ? D.N.card : "#ffffff"); }); D.disc(ctx, sx, sy, 7.5, D.GREEN); }
      /* le temps x : trait vertical, un point sur chaque droite */
      D.line(ctx, [[px, T], [px, B]], D.rgba("#7186a3", 0.75), 1.5, [4, 4]);
      if (!(ici && (vs || conf))){ if (va && vb && !ici) D.line(ctx, [[px, qa], [px, qb]], D.INK, 2.4); if (va) D.dot(ctx, px, qa, D.BLUE, 6); if (vb) D.dot(ctx, px, qb, D.OTX, 6);
        var la = qa, lb = qb, g = 9 - Math.abs(qa - qb) / 2; if (va && vb && g > 0){ var sgn = qa <= qb ? -1 : 1; la += sgn * g; lb -= sgn * g; } var bm = vs && Math.abs(px - a.X(s.x)) < 110 ? B - 38 : B - 9, dl = px + 72 < W - 20, hx = dl ? 0 : 1, ax = px + (dl ? 13 : -11), al = dl ? "left" : "right"; if (hx){ if (qa <= qb){ if (st.a > 0) la -= 12; if (st.c > 0) lb += 17; } else { if (st.c > 0) lb -= 12; if (st.a > 0) la += 17; } } if (x > 0.02 || !on){ if (va) D.T(ctx, "km " + nz(ya, 1), ax, D.clamp(la, T + 8, bm), {s: 14, w: 800, c: D.BLUE, a: al, halo: true}); if (vb) D.T(ctx, "km " + nz(yb, 1), ax, D.clamp(lb, T + 8, bm), {s: 14, w: 800, c: D.OTX, a: al, halo: true}); } }
      else if (conf && va) D.dot(ctx, px, qa, D.GREEN, 7);
      /* poignée du temps et poignées de départ */
      D.dot(ctx, px, B, D.INK, 5);
      if (!on){ if (st.drag !== "x") D.appel(ctx, px, B, 7, D.INK, st.T); D.dot(ctx, a.L, a.Y(st.b), D.BLUE, 6.5); if (st.b !== st.d) D.dot(ctx, a.L, a.Y(st.d), D.OTX, 6.5); }
      V.end();
      var cache = on && (t < 6.7 || t > 12.4 && t < 13.8 || t > 16.3 && t < 19 || t > 22.9 && t < 24.9), rep = s.k === "non" ? "aucune" : s.k === "tous" ? "tous les x" : "x" + sg + nz(s.x); ro.set(0, eq); ro.set(1, cache ? "?" : rep); ro.set(2, "km " + nz(ya, 1)); ro.set(3, "km " + nz(yb, 1));
      function calc(m, p){ return D.fx(m, 0) + " × " + nz(xx) + (p ? " + " + p : ""); } var ax2 = Math.abs(x - xx) < 1e-6 ? " = " : " ≈ ";
      if (on) nt(t < 6.7 ? "Vitesses et départs d'exemple, vitesses constantes. À quel instant les deux positions sont-elles égales ?" : t < 16.3 ? "Au croisement, 15 × 2 + 20 = 50 et 25 × 2 = 50 : les deux membres de l'équation sont égaux. La solution est x = 2, pas 50." : t < 19 ? "Les deux droites ont maintenant la même pente : que devient le croisement ?" : t < 22.9 ? "15x + 20 = 15x reviendrait à 20 = 0 : c'est faux, aucun x ne convient." : t < 24.9 ? "Les deux cyclistes ont la même vitesse et le même départ : que devient l'équation ?" : "15x + 20 = 15x + 20 est vraie pour tout x : les deux droites sont confondues.");
      else if (s.k === "tous") nt("Mêmes vitesses, même départ : l'équation est vraie pour tout x, les deux droites sont confondues.", "ok");
      else if (s.k === "non") nt("Mêmes vitesses : les droites sont parallèles. L'équation reviendrait à " + s.b + " = " + s.d + " : c'est faux, aucune solution.", "warn");
      else if (ici) nt("Au temps x" + ax2 + nz(xx) + ", les deux positions sont égales (km " + nz(ya, 1) + ") : les deux membres de l'équation ont la même valeur, x" + sg + nz(s.x) + " est la solution.", "ok");
      else nt("Test de x" + ax2 + nz(xx) + " : " + calc(s.a, s.b) + ax2 + nz(ya, 2) + " et " + calc(s.c, s.d) + ax2 + nz(yb, 2) + ". Ce n'est pas égal, ce x n'est pas solution." + (s.k === "avant" ? " La solution x" + sg + nz(s.x) + " est négative : elle est correcte pour l'équation, mais tombe avant le départ des vélos." : s.k === "loin" ? " Les droites se croisent en dehors du cadre, au km " + nz(s.y, 1) + "." : ""), s.k === "oui" ? "" : "warn");
    }
    drive(0); k.draw(function(){ st.wake = 5; render(); });
    k.loop(function(){ var dt = tick(); st.T += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else if (st.roule){ st.x += dt * 0.5; var q = sol(), y1 = st.a * st.x + st.b, y2 = st.c * st.x + st.d; if (st.x >= XM || (Math.min(y1, y2) < 0 || Math.max(y1, y2) > YM) && !(q.k === "oui" && st.x < q.x)){ st.x = Math.min(XM, Math.floor(st.x * 10 + 1e-6) / 10); st.roule = false; } sync(); st.wake = 5; } if (demo.on || (st.wake -= dt) > 0) render(); }).play();
  }
});
})();
/* </v8 m3-c04-graphe> */
SFA.sim({
  id:"m3-c04-magie", ch:"c04", tag:"Tour de magie", titre:"« Pense à un nombre » : pourquoi ça marche",
  resume:"Un nombre de départ, quatre opérations… et le résultat ne dépend pas du nombre. Pourquoi ?",
  but:"Change le nombre de départ n et avance étape par étape : les barres bleues sont n, les barres orange sont k. Active ou coupe la dernière étape et regarde si le résultat dépend de n.",
  aRetenir:"(2n + 2k) ÷ 2 − n = k : n s'annule, on obtient une identité. Sans la dernière étape, on obtient n + k, qui dépend de n : trouver n pour un résultat donné est une équation.",
  piege:"Tester avec un seul nombre ne prouve rien : il faut une lettre (n) pour montrer que ça marche pour tous les nombres.",
  build:function(k,S){
    var M3=window.M3, c=k.canvas(0,{ratio:.95}), P=S.draw.palette, T=S.draw.tint;
    var n=k.slider("Nombre de départ n",0,20,1,7,""), kk=k.slider("Nombre magique k",1,10,1,5,"");
    var stp=k.slider("Étapes montrées",1,5,1,5,"");
    var last=k.toggle("Retirer à la fin le nombre de départ",true);
    var tg=k.slider("Résultat voulu (si la dernière étape est coupée)",0,30,1,12,"");
    var lp=k.loop(function(dt,t){ if(t>0.9){ if(stp.value>=5) lp.pause(); else { stp.set(stp.value+1); lp.reset(); } } k.redraw(); });
    k.button("Animer les étapes",function(){ stp.set(1); lp.reset(); lp.play(); },true);
    var ro=k.readouts(["Résultat","Dépend de n ?","n pour le résultat voulu"]);
    k.draw(function(){
      c.clear(); var ctx=c.ctx, N=n.value, K=kk.value, L=last.value, fs=M3.sz(c,14);
      var nS=L?5:4, show=Math.min(stp.value,nS);
      var u=(c.W-44)/(2*20+2*10+2), rowH=Math.min(58,(c.H-150)/5);
      var s1=2*N, s2=s1+2*K, s3=s2/2, s4=L?s3-N:s3;
      var rows=[
        {t:"Pense à un nombre n = "+S.fmt(N,0),bars:["n"],v:N,alg:"n"},
        {t:"Multiplie par 2",bars:["n","n"],v:s1,alg:"2n"},
        {t:"Ajoute "+2*K+" (2k)",bars:["n","n","k","k"],v:s2,alg:"2n + "+2*K},
        {t:"Divise par 2",bars:["n","k"],v:s3,alg:"n + "+K}];
      if(L) rows.push({t:"Retire le nombre de départ",bars:["k"],v:s4,alg:""+K});
      var y=14, x0=22;
      rows.forEach(function(r,i){
        var cur=(i===show-1), on=(i<show);
        ctx.save(); ctx.globalAlpha=on?(cur?1:0.85):0.25;
        S.draw.text(c,(i+1)+".  "+r.t,x0,y+10,{size:fs,color:cur?P.ink:P.grey,align:"left"});
        var x=x0, by=y+22, bh=Math.min(24,rowH-30);
        r.bars.forEach(function(b){ var w=(b==="n"?N:K)*u; if(b==="n"&&N===0) w=3;
          S.draw.rrect(c,x,by,w,bh,5); ctx.fillStyle=b==="n"?P.acc:P.amber; ctx.fill(); ctx.lineWidth=2; ctx.strokeStyle="#fff"; ctx.stroke();
          if(w>16) S.draw.text(c,b,x+w/2,by+bh/2,{size:12,color:"#fff",math:true,italic:true}); x+=w+3; });
        S.draw.text(c,r.alg,c.W-16,y+10,{size:fs+1,color:cur?P.acc:P.grey,align:"right",math:true});
        S.draw.text(c,"= "+S.fmt(r.v,0),c.W-16,by+bh/2,{size:fs+1,color:cur&&i===rows.length-1?P.green:P.ink,align:"right",weight:800});
        ctx.restore();
        y+=rowH; });
      /* verdict */
      var done=show>=nS;
      S.draw.panel(c,14,y+2,c.W-28,44,{shadow:false,fill:T(done?(L?P.green:P.amber):P.grey,0.1),stroke:T(done?(L?P.green:P.amber):P.grey,0.4)});
      S.draw.text(c,done?(L?"Résultat : "+S.fmt(s4,0)+" pour tout n":"Résultat : "+S.fmt(s4,0)+" : il change quand n change"):"Continue : étape "+(show+1)+" sur "+nS,c.W/2,y+24,{size:fs+1,color:done?(L?P.green:P.amber):P.grey});
      /* essais avec d'autres nombres */
      var ty=y+66; S.draw.text(c,"D'autres nombres de départ donnent :",16,ty,{size:fs-1,color:P.grey,align:"left"});
      var tests=[1,4,13,20,-6], cw=(c.W-32)/tests.length;
      tests.forEach(function(q,i){ var r=L?K:q+K; S.draw.panel(c,16+i*cw,ty+14,cw-6,40,{shadow:false,stroke:P.light});
        S.draw.text(c,"n = "+S.fmt(q,0),16+i*cw+(cw-6)/2,ty+28,{size:11.5,color:P.grey,weight:600});
        S.draw.text(c,S.fmt(r,0),16+i*cw+(cw-6)/2,ty+46,{size:fs+1,color:L?P.green:P.amber,weight:800}); });
      ro.set(0,S.fmt(s4,0)); ro.set(1,L?"non : toujours "+K:"oui : n + "+K); ro.set(2,L?"tous les n (si résultat = "+K+")":S.fmt(tg.value-K,0));
    });
  }
});
/* <v8 m3-c04-levier> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « labo épuré clair » : vrai levier de table (règle en bois, colonne, aiguille), qui oscille et se stabilise ; dessous, l'équation m₁ × d₁ = m₂ × d */
var H = 612, BL = "#1f63b0", OR = "#d9760f", ORx = "#a85a00", VE = "#0f7a5c";
SFA.sim({
  id:"m3-c04-levier", ch:"c04", tag:"Physique et équations", titre:"Le levier : une équation du 1er degré",
  resume:"Deux masses sur une règle : où accrocher la seconde pour que tout s'équilibre ? Une équation le dit.",
  but:"Attrape un crochet et fais glisser la masse le long de la règle jusqu'à l'équilibre, ou change les masses avec les curseurs. Compare avec la distance donnée par l'équation.",
  aRetenir:"À l'équilibre, m₁ × d₁ = m₂ × d₂. Si on connaît m₁, d₁ et m₂, la distance cherchée d vérifie m₂ × d = m₁ × d₁, donc d = (m₁ × d₁) ÷ m₂ : c'est une équation du 1er degré.",
  piege:"Une masse plus lourde se place plus près du pivot, pas plus loin : c'est le produit masse × distance qui doit être égal des deux côtés. La masse de la règle ne compte pas ici : elle est centrée sur le pivot.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 24.4, T0 = 0, G = {}, drag = null, th = null, om = 0, v = {m1:3, d1:4, m2:2, d2:3};
    var m1 = k.slider("Masse m₁", 1, 10, 1, 3, "kg", stop), d1 = k.slider("Distance d₁", 1, 5, 0.5, 4, "m", stop), m2 = k.slider("Masse m₂", 1, 10, 1, 2, "kg", stop), d2 = k.slider("Distance d₂", 0.5, 6, 0.5, 3, "m", stop);
    var demo = D.demo(k, function(){ m1.set(3); d1.set(4); m2.set(2); th = null; drive(0); }), ro = k.readouts(["m₁ × d₁", "m₂ × d₂", "d₂ pour l'équilibre"]), nt = D.note(k);
    function stop(){ demo.stop(); lire(); }
    function lire(){ v = {m1:+m1.value, d1:+d1.value, m2:+m2.value, d2:+d2.value}; }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    function drive(t){ var x = va(t, [[3.5, 3], [6.2, 5], [14.3, 5], [15.8, 6]]); v = {m1:3, d1:4, m2:2, d2:x}; d2.set(Math.round(x * 2) / 2); }
    var TI = [[0, "Où accrocher 2 kg pour équilibrer ?"], [3.4, "On éloigne les 2 kg du pivot"],
      [6.8, [["12", BL], [" à gauche, "], ["10", ORx], [" à droite"]], ["masse × distance : ça penche encore à gauche", "masse × distance : il manque 2"]],
      [10.4, [["Il faut 2 × "], ["d", ORx], [" = 12"]], ["l'équilibre donne une équation, d est l'inconnue", "une équation : d est l'inconnue"]],
      [14.2, [["d", ORx], [" = 12 ÷ 2 : on accroche à 6 m"]]],
      [17.6, [["Équilibre : "], ["d = 6 m", VE]], ["3 × 4 = 2 × 6 : 12 de chaque côté"]]];
    c.pointer(function(type, e){ var p = V.pt(e), best = null, bd = 34; (G.h || []).forEach(function(h){ var d = Math.min(Math.hypot(p.x - h[1], p.y - h[2]), Math.abs(p.x - h[1]) < h[4] / 2 + 6 && p.y > h[2] && p.y < h[3] ? 8 : 99); if (d < bd){ bd = d; best = h[0]; } });
      if (type === "move"){ c.cv.style.cursor = best ? "ew-resize" : "default"; return; } if (type === "down" && best){ stop(); drag = best; }
      if (type === "drag" && drag){ var z = Math.round((drag === 1 ? G.cx - p.x : p.x - G.cx) / G.u * 2) / 2; if (drag === 1) d1.set(D.clamp(z, 1, 5)); else d2.set(D.clamp(z, 0.5, 6)); lire(); } if (type === "up") drag = null; });
    function but(){ var a = v.m1 * v.d1, b = v.m2 * v.d2; return D.clamp((b - a) / (a + b) * 0.5, -0.17, 0.17); }
    function pas(dt){ var i, a = but(), h = dt / 8; if (th === null){ th = demo.on ? a * 0.45 : a; om = 0; } for (i = 0; i < 8; i++){ om += (-26 * (th - a) - 2.1 * om) * h; th += om * h; } }
    function nb(x){ return D.nz(x, 2); }
    function masse(ctx, x, y, m, col, dk){ var w = 37 + m * (c.W < 420 ? 2.2 : 3), h = 35 + m * 2.9, t = y + 30; D.line(ctx, [[x, y], [x, t]], dk ? "#c9d6ea" : "#5f6b7a", 1.8); D.raw(ctx, function(){ var k = dk ? D.shade(col, -0.05) : col; ctx.strokeStyle = dk ? "#c9d6ea" : "#5f6b7a"; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.arc(x, t + 4, 5, Math.PI * 0.9, Math.PI * 2.3); ctx.stroke(); D.rr(ctx, x - 6, t + 7, 12, 8, 2); ctx.fillStyle = D.lin(ctx, x - 6, 0, x + 6, 0, [[0, "#7f8b9a"], [0.4, "#e6ebf1"], [1, "#6c7787"]]); ctx.fill();
        ctx.save(); ctx.shadowColor = "rgba(15,27,45,.28)"; ctx.shadowBlur = 9; ctx.shadowOffsetY = 4; D.rr(ctx, x - w / 2, t + 14, w, h, 7); ctx.fillStyle = D.lin(ctx, x - w / 2, 0, x + w / 2, 0, [[0, D.shade(k, -0.22)], [0.28, D.shade(k, 0.32)], [0.55, k], [1, D.shade(k, -0.34)]]); ctx.fill(); ctx.restore(); D.rr(ctx, x - w / 2, t + 14, w, 5, 3); ctx.fillStyle = "rgba(255,255,255,.30)"; ctx.fill(); D.T(ctx, m + " kg", x, t + 15 + h / 2 + 1, {s:16, w:800, c:"#ffffff"}); }); return [t + 14 + h, w]; }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, hh = D.titre(t, TI), dk = D.dk(ctx), A = v.m1 * v.d1, B = v.m2 * v.d2, need = A / v.m2, bal = Math.abs(A - B) < 1e-9, mouv = on && ((t > 3.4 && t < 6.8) || (t > 14.2 && t < 17.6)), kd = !on || t >= 14.2, ke = !on || t >= 10.4, kp = !on || t >= 6.8;
      if (on && !hh[2]){ D.card(ctx, 10, 10, W - 20, 72); var bg = typeof hh[1] === "string" ? [[hh[1]]] : hh[1], sz = mob ? 23 : 27; while (sz > 15 && D.segW(ctx, bg, sz) > W - 46) sz -= 0.5; D.seg(ctx, bg, 24, 47, sz, "left"); } else if (on) D.head(ctx, W, hh[1], hh[2], null, D.u(t, hh[0], hh[0] + 0.3) * 0.9 + 0.1); else D.head(ctx, W, bal ? [["Équilibre : "], [nb(A) + " = " + nb(B), VE]] : "Ça penche à " + (A > B ? "gauche" : "droite"), bal ? nb(v.m1) + " × " + nb(v.d1) + " = " + nb(v.m2) + " × " + nb(v.d2) : [[nb(A) + " à gauche, " + nb(B) + " à droite : masse × distance", nb(A) + " à gauche, " + nb(B) + " à droite"]][0]);
      var yt = 92, yb = 382, cx = W / 2, py = 170, u = (W / 2 - 24) / 6.45, L = 6.35 * u, a = th || 0, ca = Math.cos(a), sa = Math.sin(a), e = 24; G.cx = cx; G.u = u * ca; D.card(ctx, 10, yt, W - 20, yb - yt, 14);
      D.raw(ctx, function(){ /* fond de labo : mur clair et paillasse */
        ctx.save(); D.rr(ctx, 10.5, yt + 0.5, W - 21, yb - yt - 1, 14); ctx.clip(); ctx.fillStyle = dk ? D.lin(ctx, 0, yt, 0, yb, [[0, "#1a2a44"], [1, "#22365a"]]) : D.lin(ctx, 0, yt, 0, yb, [[0, "#f7fafd"], [1, "#e3ebf4"]]); ctx.fillRect(0, yt, W, yb - yt); ctx.fillStyle = dk ? D.lin(ctx, 0, yb - 46, 0, yb, [[0, "#3a4f72"], [1, "#2a3b58"]]) : D.lin(ctx, 0, yb - 46, 0, yb, [[0, "#d7dfe9"], [1, "#b9c5d4"]]); ctx.fillRect(0, yb - 46, W, 46); ctx.fillStyle = dk ? "rgba(255,255,255,.10)" : "rgba(255,255,255,.8)"; ctx.fillRect(0, yb - 46, W, 1.6);
        /* ombres des masses sur la paillasse */
        [[-v.d1, v.m1], [v.d2, v.m2]].forEach(function(z){ var x = cx + z[0] * u * ca, r = 20 + z[1] * 2; ctx.fillStyle = D.rad(ctx, x, 0, 0, r, [[0, dk ? "rgba(0,0,0,.40)" : "rgba(25,45,75,.24)"], [1, "rgba(25,45,75,0)"]]); ctx.save(); ctx.translate(0, yb - 24); ctx.scale(1, 0.22); ctx.fillRect(x - r, -r, 2 * r, 2 * r); ctx.restore(); });
        /* pied et colonne en acier */
        ctx.save(); ctx.shadowColor = "rgba(15,27,45,.3)"; ctx.shadowBlur = 10; ctx.shadowOffsetY = 4; D.rr(ctx, cx - 54, yb - 34, 108, 13, 5); ctx.fillStyle = D.lin(ctx, cx - 54, 0, cx + 54, 0, [[0, "#47566b"], [0.35, "#8d9bb0"], [1, "#3a475a"]]); ctx.fill(); ctx.restore();
        ctx.fillStyle = D.lin(ctx, cx - 7, 0, cx + 7, 0, [[0, "#7f8da0"], [0.35, "#f4f7fa"], [0.7, "#aab6c6"], [1, "#6c7a8e"]]); ctx.fillRect(cx - 6.5, py + 4, 13, yb - 34 - py - 4); D.rr(ctx, cx - 13, yb - 44, 26, 11, 3); ctx.fillStyle = D.lin(ctx, cx - 13, 0, cx + 13, 0, [[0, "#5d6c82"], [0.4, "#c9d3df"], [1, "#4c5a6f"]]); ctx.fill(); ctx.restore(); });
      /* cadran de l'aiguille */
      var R = 92; D.raw(ctx, function(){ ctx.save(); ctx.beginPath(); ctx.arc(cx, py, R + 9, Math.PI / 2 - 0.34, Math.PI / 2 + 0.34); ctx.arc(cx, py, R - 9, Math.PI / 2 + 0.34, Math.PI / 2 - 0.34, true); ctx.closePath(); ctx.fillStyle = dk ? "#0f1b30" : "#ffffff"; ctx.fill(); ctx.strokeStyle = dk ? "#5d7aa3" : "#9aa8ba"; ctx.lineWidth = 1.2; ctx.stroke(); for (var i = -4; i <= 4; i++){ var q = Math.PI / 2 + i * 0.07; ctx.strokeStyle = i ? (dk ? "#8fa5c4" : "#8794a5") : VE; ctx.lineWidth = i ? 1.2 : 2.6; ctx.beginPath(); ctx.moveTo(cx + Math.cos(q) * (R + 6), py + Math.sin(q) * (R + 6)); ctx.lineTo(cx + Math.cos(q) * (R - (i ? 1 : 5)), py + Math.sin(q) * (R - (i ? 1 : 5))); ctx.stroke(); } ctx.strokeStyle = "#c8372d"; ctx.lineWidth = 2.6; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(cx, py); ctx.lineTo(cx - Math.sin(a) * (R + 2), py + Math.cos(a) * (R + 2)); ctx.stroke(); ctx.restore(); });
      /* la règle en bois, dans son propre repère */
      ctx.save(); ctx.translate(cx, py); ctx.rotate(a); D.raw(ctx, function(){ ctx.save(); ctx.shadowColor = "rgba(15,27,45,.28)"; ctx.shadowBlur = 10; ctx.shadowOffsetY = 5; D.rr(ctx, -L, -e / 2, 2 * L, e, 4); ctx.fillStyle = D.lin(ctx, 0, -e / 2, 0, e / 2, [[0, "#f0cf9c"], [0.18, "#dfae6c"], [0.8, "#c98f4c"], [1, "#9c6a33"]]); ctx.fill(); ctx.restore(); ctx.save(); D.rr(ctx, -L, -e / 2, 2 * L, e, 4); ctx.clip(); ctx.strokeStyle = "rgba(120,74,28,.20)"; ctx.lineWidth = 1; for (var i = 0; i < 4; i++){ ctx.beginPath(); for (var x = -L; x <= L; x += 14) ctx.lineTo(x, -e / 2 + 4 + i * 4.4 + Math.sin(x * 0.016 + i * 1.9) * 1.5); ctx.stroke(); } ctx.restore();
        for (i = -12; i <= 12; i++) if (i){ var X = i * u / 2, g = i % 2 ? 4 : 7; ctx.strokeStyle = "#5b3d1b"; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(X, -e / 2); ctx.lineTo(X, -e / 2 + g); ctx.stroke(); if (!(i % 2)) D.T(ctx, "" + Math.abs(i / 2), X, 1.5, {s:mob ? 11.5 : 12.8, w:800, c:"#4a3013"}); } });
      /* cotes des distances, au-dessus de la règle */
      [[-v.d1, "d₁", BL, v.d1], [v.d2, "d₂", dk ? OR : ORx, v.d2]].forEach(function(z){ var x = z[0] * u, y = -e / 2 - 15, tx = z[1] + " = " + nb(Math.round(z[3] * 2) / 2) + " m", s = z[0] < 0 ? -1 : 1, r = z[3] * u; D.line(ctx, [[x, y - 6], [x, -e / 2 - 2]], z[2], 1.4); if (r > 30) D.arrow(ctx, s * 6, y, x, y, z[2], 2, 8); D.T(ctx, mouv && z[0] > 0 ? "d₂" : tx, s * Math.max(r / 2, 38), y - 12, {s:mob ? 14 : 15, w:800, c:z[2]}); }); D.line(ctx, [[0, -e / 2 - 24], [0, -e / 2]], D.MUT, 1.2);
      ctx.restore();
      /* axe du pivot */
      D.raw(ctx, function(){ D.disc(ctx, cx, py, 8.5, "#39465a"); D.disc(ctx, cx - 1.5, py - 1.8, 6, "#9fb0c4"); D.disc(ctx, cx - 2.4, py - 2.8, 2.4, "#ffffff"); });
      /* masses pendues : le fil reste vertical */
      G.h = []; [[1, -v.d1, v.m1, BL], [2, v.d2, v.m2, OR]].forEach(function(z){ var x = cx + z[1] * u * ca, y = py + z[1] * u * sa + e / 2 * ca, r = masse(ctx, x, y + 6, z[2], z[3], dk); D.dot(ctx, x, y + 5, z[3], 5.5); if (!on && !drag) D.appel(ctx, x, y + 5, 8, z[3], T0); G.h.push([z[0], x, y, r[0], r[1]]); });
      /* carte du bas : les deux produits, puis l'équation */
      var y0 = 392, Hc = H - y0 - 12, cB = "#1a5fa8"; D.card(ctx, 10, y0, W - 20, Hc, 14); var s = mob ? 17 : 21, yl = y0 + 30, rv = nb(Math.round(v.d2 * 2) / 2), sgn = !kp || mouv ? "?" : bal ? "=" : A > B ? ">" : "<", sc = !kp || mouv ? D.MUT : bal ? VE : D.RED;
      D.seg(ctx, [[v.m1 + " × " + nb(v.d1) + (kp ? " = " + nb(A) : ""), cB]], W * 0.25, yl, s, "center"); D.seg(ctx, [[v.m2 + " × " + (mouv ? "d₂" : rv) + (kp && !mouv ? " = " + nb(v.m2 * Math.round(v.d2 * 2) / 2) : ""), ORx]], W * 0.75, yl, s, "center"); D.T(ctx, sgn, cx, yl, {s:26, w:800, c:sc});
      var bw = W / 2 - 42, mx = Math.max(A, B), yB = y0 + 55, hb = 24; D.raw(ctx, function(){ D.rr(ctx, cx - 6 - bw, yB, bw, hb, 5); ctx.fillStyle = dk ? "#22344f" : "#edf1f6"; ctx.fill(); D.rr(ctx, cx + 6, yB, bw, hb, 5); ctx.fill(); [[-1, A, BL], [1, B, OR]].forEach(function(z){ var w = bw * z[1] / mx, x = z[0] < 0 ? cx - 6 - w : cx + 6; D.rr(ctx, x, yB, w, hb, 5); ctx.fillStyle = D.lin(ctx, 0, yB, 0, yB + hb, [[0, D.shade(z[2], 0.25)], [1, D.shade(z[2], -0.1)]]); ctx.fill(); }); }); if (A >= B - 1e-9) D.line(ctx, [[cx + 6 + bw * A / mx, yB - 5], [cx + 6 + bw * A / mx, yB + hb + 5]], cB, 2, [4, 3]);
      D.fit(ctx, ["masse × distance de chaque côté (kg·m)", "masse × distance (kg·m)"], cx, yB + hb + 17, W - 60, {s:13, w:700, c:D.MUT}); D.line(ctx, [[28, y0 + 114], [W - 28, y0 + 114]], dk ? "rgba(150,180,230,.25)" : "#dfe5ec", 1.2);
      var ye = y0 + 141; if (ke) D.eq(ctx, [["équilibre : ", D.MUT], [v.m1 + " × " + nb(v.d1), cB], [" = ", D.INK], [v.m2 + " × ", ORx], ["d", ORx]], cx, ye, {s:mob ? 17 : 20, a:"center", mx:W - 50}); else D.T(ctx, "équilibre : ?", cx, ye, {s:mob ? 17 : 20, w:800, c:D.MUT});
      if (kd) D.eq(ctx, [["d", ORx], [" = " + nb(A) + " ÷ " + v.m2 + D.sg(need, 2) + nb(need) + " m", VE]], cx, ye + 35, {s:mob ? 20 : 24, a:"center", mx:W - 50}); else D.T(ctx, "d = ?", cx, ye + 35, {s:mob ? 20 : 24, w:800, c:ORx});
      V.end();
      ro.set(0, kp ? nb(A) : "?"); ro.set(1, !kp ? "?" : mouv ? "…" : nb(v.m2 * v.d2)); ro.set(2, kd ? nb(need) + " m" : "?");
      nt(on && !kd ? "Attrape un crochet quand tu veux : la démo s'arrête et la règle réagit." : bal || (on && t > 17.6) ? "Équilibre : " + v.m1 + " × " + nb(v.d1) + " = " + v.m2 + " × " + nb(need) + " = " + nb(A) + "." : "Équation à résoudre : " + v.m1 + " × " + nb(v.d1) + " = " + v.m2 + " × d, donc d" + D.sg(need, 2) + nb(need) + " m" + (need > 6 ? " : hors de la règle, prends une masse plus lourde." : need < 0.5 ? " : trop près du pivot, prends une masse plus légère." : Math.abs(need * 2 - Math.round(need * 2)) > 1e-9 ? " : entre deux crans de la règle." : "."), !on && bal ? "ok" : ""); }
    k.draw(function(){ if (!demo.on) lire(); if (th === null) pas(0.016); render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; th = null; } drive(demo.t); } pas(Math.min(0.1, dt)); render(); }).play(); drive(0);
  }
});
})();
/* </v8 m3-c04-levier> */
