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
/* Chapitre 6 : systèmes de deux équations du premier degré */
window.M3 = window.M3 || {};
M3.eqXY = function(a,b,c,S){
  var s="", f=function(v){return S.fmt(Math.abs(v),2);};
  if(a!==0) s+=(a===1?"":a===-1?"−":S.fmt(a,2))+"x";
  if(b!==0){ if(s==="") s+=(b===1?"":b===-1?"−":S.fmt(b,2))+"y"; else s+=(b<0?" − ":" + ")+(Math.abs(b)===1?"":f(b))+"y"; }
  if(s==="") s="0";
  return s+" = "+S.fmt(c,2);
};
M3.drawXY = function(c,ax,a,b,cc,col,S){
  if(b!==0) S.draw.fn(c,ax,function(x){return (cc-a*x)/b;},col,3);
  else if(a!==0) S.draw.line(c,ax.X(cc/a),ax.T,ax.X(cc/a),ax.B,col,3);
};
M3.solve2 = function(a1,b1,c1,a2,b2,c2){
  var det=a1*b2-a2*b1;
  if(det!==0) return {kind:"one",x:(c1*b2-c2*b1)/det,y:(a1*c2-a2*c1)/det};
  if(a1===0&&b1===0&&c1!==0||a2===0&&b2===0&&c2!==0) return {kind:"none"};
  if(a1===0&&b1===0&&a2===0&&b2===0) return c1===0&&c2===0?{kind:"inf"}:{kind:"none"};
  if(a1===0&&b1===0) return c1===0?{kind:"inf"}:{kind:"none"};
  if(a2===0&&b2===0) return c2===0?{kind:"inf"}:{kind:"none"};
  return (a1*c2===a2*c1&&b1*c2===b2*c1)?{kind:"inf"}:{kind:"none"};
};
/* <v8 m3-c06-intersection> */
(function(){
var D = SFA.LX8;
/* refonte vague 8 (31/12/2026) : deux cyclistes roulent l'un vers l'autre ; un rendez-vous (x ; y) = une heure et un lieu. Chacun y est si son équation est vraie : le point commun des deux droites est le seul rendez-vous où les deux y sont */
function n2(v, d){ return D.nz(v, d == null ? 2 : d); }
function sig(v, d){ return D.sg(v, d == null ? 2 : d); }
function pdc(a, b){ while (b){ var r = a % b; a = b; b = r; } return a; }
SFA.sim({
  id: "m3-c06-intersection", ch: "c06", tag: "Graphique", titre: "Deux droites, un couple solution",
  resume: "Deux cyclistes roulent l'un vers l'autre : l'heure et le lieu où ils se rejoignent, c'est le point commun de deux droites.",
  but: "x est le temps en heures, y la position sur la route en kilomètres. Fais glisser le point du graphe, ou le drapeau sur la route, pour proposer un rendez-vous (x ; y). Trouve celui où les deux cyclistes sont présents, puis change les vitesses.",
  aRetenir: "Un couple (x ; y) est solution du système s'il vérifie les deux équations à la fois : c'est le point d'intersection des deux droites.",
  piege: "Une solution est un couple : donner seulement x (ou seulement y) ne suffit pas. Et un point placé sur une seule des deux droites ne vérifie qu'une seule équation.",
  build: function(k, S){
    var c = k.canvas(620, {studio: true}), V = D.view(c, 620), tick = D.clock(), G = {}, TF = 25.8, CA = D.BLUE, CB = D.ORANGE, CT = D.OTX;
    var st = {va: 20, vb: 10, d: 60, x: 1, y: 20, ex: false, al: 1, plein: 1, T: 0, drag: "", wake: 5, anim: null};
    var sa = k.slider("Vitesse du cycliste bleu", 10, 30, 5, 20, "km/h", function(v){ stop(); st.va = v; borne(); }), sb = k.slider("Vitesse du cycliste orange", 10, 30, 5, 10, "km/h", function(v){ stop(); st.vb = v; borne(); }), sd = k.slider("Distance entre les deux villages", 30, 90, 10, 60, "km", function(v){ stop(); st.d = v; borne(); });
    k.button("Montrer le point commun", function(){ stop(); st.anim = {t: 0, x: st.x, y: st.y}; });
    var demo = D.demo(k, start);
    var ro = k.readouts(["Équation 1 (bleu)", "Équation 2 (orange)", "Rendez-vous essayé", "Solution (x ; y)"]), nt = D.note(k);
    function xs(){ return st.d / (st.va + st.vb); } function xm(){ return st.d / Math.max(st.va, st.vb); }
    function stop(){ if (demo.on){ if (st.al < 0.5){ if (st.x < 0.5) st.x = 1; st.y = Math.round(st.va * st.x); } st.x = Math.round(st.x * 10) / 10; st.y = Math.round(st.y); } demo.stop(); st.al = 1; st.plein = 1; st.anim = null; st.wake = 5; }
    /* nouveau réglage : le rendez-vous reste où il est, dans le cadre */
    function borne(){ st.ex = false; st.x = D.clamp(Math.round(st.x * 10) / 10, 0, Math.floor(xm() * 10) / 10); st.y = D.clamp(Math.round(st.y), 0, st.d); }
    function start(){ st.va = 20; st.vb = 10; st.d = 60; sa.set(20); sb.set(10); sd.set(60); st.anim = null; st.ex = false; drive(0); }
    /* ---- démo : tout l'état se déduit du temps t ---- */
    function drive(t){ var z = t > 16.6 && t < 21; st.x = z ? 2 + (D.ease(D.u(t, 16.6, 18.2)) - D.ease(D.u(t, 20.1, 20.9))) : D.u(t, 0.2, 1.9) + D.u(t, 6.9, 8.6); if (t > 18.2 && t < 20.1) st.x = 3; st.ex = t >= 8.6 && (t <= 16.6 || t >= 20.9);
      st.y = t < 6.9 ? 20 + 30 * D.ease(D.u(t, 4.5, 5.2)) : z ? 20 * st.x : 40; if (st.ex) st.x = 2, st.y = 40; st.al = t < 6.9 ? D.u(t, 1.9, 2.3) - D.u(t, 6.7, 6.9) : D.u(t, 8.5, 8.8); st.plein = D.u(t, 12.4, 13.6); }
    function titre(t){ return D.titre(t, [[0, "Où et quand se rejoignent-ils ?", ["deux cyclistes partent l'un vers l'autre"]],
        [1.9, "À 1 h, au km 20 ?", ["le bleu y est, l'orange est encore au km 50"]],
        [4.5, "À 1 h, au km 50 ?", ["l'orange y est, le bleu n'est qu'au km 20"]],
        [6.9, "On les laisse rouler", ["chaque point avance sur sa droite"]],
        [8.6, [["Rendez-vous : 2 h, km 40", D.GREEN]], ["les deux équations sont vraies en même temps", "les deux équations sont vraies"]],
        [12.4, "Par le calcul : 20x = 60 − 10x", ["30x = 60, donc x = 2 ; puis y = 20 × 2 = 40"]],
        [16.4, "Et plus loin sur la droite bleue ?", ["le point suit le cycliste bleu"]],
        [18.2, "À 3 h, au km 60 ?", ["le bleu y est, l'orange est déjà au km 30"]],
        [20.9, [["Solution : le couple (2 ; 40)", D.GREEN]], ["un seul point sur les deux droites : une heure et un lieu", "un seul point sur les deux droites"]]]); }
    /* ---- gestes : le point du graphe (heure et lieu), le drapeau (lieu), un cycliste (heure) ---- */
    function pose(x, y, px){ var X = xs(), Y = st.va * X, a = G.a; st.ex = false; st.anim = null;
      if (Math.hypot(a.X(x) - a.X(X), a.Y(y) - a.Y(Y)) < px){ st.x = X; st.y = Y; st.ex = true; return; }
      st.x = D.clamp(Math.round(x * 10) / 10, 0, Math.floor(xm() * 10 + 1e-6) / 10); var y1 = st.va * st.x, y2 = st.d - st.vb * st.x, e1 = Math.abs(a.Y(y) - a.Y(y1)), e2 = Math.abs(a.Y(y) - a.Y(y2)); st.y = e1 < 7 && e1 <= e2 ? y1 : e2 < 7 ? y2 : D.clamp(Math.round(y), 0, st.d); if (Math.abs(y1 - y2) < 1e-6 && Math.abs(st.y - y1) < 1e-6) st.ex = true; }
    c.pointer(function(type, e){ if (type !== "move") st.wake = 5; var p = V.pt(e), h = "", a = G.a; if (!a) return;
      if (Math.hypot(p.x - a.X(st.x), p.y - a.Y(st.y)) < 22 || D.inBox([a.L, a.T, a.R, a.B], p, 6)) h = "m"; else if (Math.abs(p.x - G.fx) < 17 && D.inBox(G.route, p)) h = "f"; else (G.cy || []).forEach(function(R, i){ if (D.inBox(R, p)) h = "c" + i; });
      if (type === "move"){ c.cv.style.cursor = !h ? "default" : h === "m" ? "move" : "ew-resize"; return; }
      if (type === "down"){ if (!h) return; stop(); st.drag = h; st.off = h === "f" ? G.fx - p.x : h[0] === "c" ? G.cx[+h[1]] - p.x : 0; }
      if (type === "up"){ st.drag = ""; return; } if (!st.drag) return;
      if (st.drag === "m") pose(a.ix(p.x), a.iy(p.y), 13); else { var km = D.clamp((p.x + st.off - G.r0) / (G.r1 - G.r0) * st.d, 0, st.d); if (st.drag === "f") pose(st.x, km, 7); else pose(st.drag === "c0" ? km / st.va : (st.d - km) / st.vb, st.y, 7); } k.redraw(); });
    /* ---- dessin ---- */
    /* cycliste vu de profil : le bord avant de la roue avant est en (x, y), L = longueur ; sens 1 vers la droite, −1 vers la gauche ; km = distance parcourue en px */
    function cycliste(ctx, x, y, L, sens, col, dist, tenue){ D.raw(ctx, function(){ var dk = D.dk(ctx), r = 0.19, FW = [-0.19, -0.19], RW = [-0.81, -0.19], bb = [-0.53, -0.23], seat = [-0.625, -0.52], ht = [-0.3, -0.53], hb = [-0.275, -0.43], hand = [-0.225, -0.585], hip = [-0.625, -0.575], sh = [-0.4, -0.83], a = dist / (r * L), q = a * 0.42, met = dk ? "#a9b8d0" : "#4a5a70";
        ctx.save(); ctx.translate(x, y); ctx.scale(sens * L, L); ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.beginPath(); ctx.ellipse(-0.5, 0, 0.5, 0.028, 0, 0, 6.2832); ctx.fillStyle = "rgba(15,27,45,.2)"; ctx.fill();
        function l(P, c0, w){ ctx.strokeStyle = c0; ctx.lineWidth = w; ctx.beginPath(); P.forEach(function(z, i){ if (i) ctx.lineTo(z[0], z[1]); else ctx.moveTo(z[0], z[1]); }); ctx.stroke(); }
        function jambe(an, c1, c2){ var f = [bb[0] + 0.085 * Math.cos(an), bb[1] + 0.085 * Math.sin(an)], an2 = [f[0] - 0.025, f[1] - 0.045], dx = an2[0] - hip[0], dy = an2[1] - hip[1], d = Math.min(Math.hypot(dx, dy), 0.519), h = Math.sqrt(0.26 * 0.26 - d * d / 4), kn = [hip[0] + dx / 2 + dy / d * h, hip[1] + dy / 2 - dx / d * h]; l([bb, f], met, 0.024); l([hip, [D.lerp(hip[0], kn[0], 0.7), D.lerp(hip[1], kn[1], 0.7)]], c1, 0.088); l([[D.lerp(hip[0], kn[0], 0.7), D.lerp(hip[1], kn[1], 0.7)], kn, an2], c2, 0.058); l([[f[0] - 0.045, f[1] - 0.014], [f[0] + 0.05, f[1] - 0.01]], dk ? "#dfe8f6" : "#26334a", 0.04); }
        jambe(q + Math.PI, dk ? "#3f5070" : "#1d293c", "#a8744a");
        [RW, FW].forEach(function(w){ ctx.beginPath(); ctx.arc(w[0], w[1], r - 0.012, 0, 6.2832); ctx.strokeStyle = dk ? "#cfdaea" : "#26334a"; ctx.lineWidth = 0.026; ctx.stroke(); ctx.beginPath(); ctx.arc(w[0], w[1], r - 0.034, 0, 6.2832); ctx.strokeStyle = dk ? "#6f82a3" : "#b4c0cf"; ctx.lineWidth = 0.014; ctx.stroke(); for (var i = 0; i < 9; i++){ var b = a + i * 0.698; l([[w[0] + 0.02 * Math.cos(b), w[1] + 0.02 * Math.sin(b)], [w[0] + (r - 0.036) * Math.cos(b), w[1] + (r - 0.036) * Math.sin(b)]], dk ? "rgba(180,198,226,.55)" : "rgba(74,90,112,.5)", 0.007); } ctx.beginPath(); ctx.arc(w[0], w[1], 0.022, 0, 6.2832); ctx.fillStyle = met; ctx.fill(); });
        l([RW, seat], D.shade(col, -0.22), 0.026); l([RW, bb], D.shade(col, -0.22), 0.028); l([seat, bb, hb], col, 0.042); l([[seat[0] + 0.005, seat[1] + 0.03], ht], col, 0.038); l([ht, hb, FW], D.shade(col, -0.15), 0.034); l([ht, [-0.285, -0.57], hand], met, 0.026); l([[seat[0] - 0.055, seat[1] - 0.022], [seat[0] + 0.05, seat[1] - 0.026]], dk ? "#dfe8f6" : "#26334a", 0.036); ctx.beginPath(); ctx.arc(bb[0], bb[1], 0.042, 0, 6.2832); ctx.strokeStyle = met; ctx.lineWidth = 0.016; ctx.stroke();
        jambe(q, dk ? "#54688f" : "#2b3a52", "#c98d5e");
        l([hip, sh], D.shade(tenue, -0.12), 0.15); l([[hip[0] + 0.02, hip[1] - 0.05], [sh[0] - 0.01, sh[1] - 0.012]], tenue, 0.112); l([[hip[0] + 0.0, hip[1] - 0.09], [sh[0] - 0.045, sh[1] - 0.02]], D.shade(tenue, 0.35), 0.026);
        l([[sh[0], sh[1] + 0.02], [-0.335, -0.7]], D.shade(tenue, -0.06), 0.068); l([[-0.335, -0.7], hand], "#c98d5e", 0.046);
        l([sh, [-0.36, -0.9]], "#b97f52", 0.055); ctx.beginPath(); ctx.arc(-0.33, -0.945, 0.066, 0, 6.2832); ctx.fillStyle = "#d29a6a"; ctx.fill(); ctx.beginPath(); ctx.ellipse(-0.342, -0.97, 0.09, 0.066, -0.14, Math.PI * 0.98, Math.PI * 2.04); ctx.closePath(); ctx.fillStyle = D.lin(ctx, 0, -1.04, 0, -0.95, [[0, D.shade(col, 0.5)], [1, col]]); ctx.fill(); ctx.restore(); }); }
    function badge(ctx, x, y, r, ok){ D.disc(ctx, x, y, r, ok ? D.GREEN : D.RED); D.raw(ctx, function(){ var w = D.dk(ctx) ? "#0d1421" : "#ffffff"; if (ok) D.line(ctx, [[x - r * 0.45, y + r * 0.05], [x - r * 0.1, y + r * 0.42], [x + r * 0.5, y - r * 0.38]], w, r * 0.26); else { D.line(ctx, [[x - r * 0.36, y - r * 0.36], [x + r * 0.36, y + r * 0.36]], w, r * 0.26); D.line(ctx, [[x + r * 0.36, y - r * 0.36], [x - r * 0.36, y + r * 0.36]], w, r * 0.26); } }); }
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, dk = D.dk(ctx), i, va = st.va, vb = st.vb, d = st.d, x = st.x, y = st.y, X = xs(), Y = va * X, y1 = va * x, y2 = d - vb * x, vu = st.al > 0.5, ok1 = st.ex || Math.abs(y - y1) < 1e-6, ok2 = st.ex || Math.abs(y - y2) < 1e-6, ok = ok1 && ok2, SOL = "(" + n2(X) + " ; " + n2(Y) + ")", ap = Math.abs(X - +X.toFixed(2)) > 1e-9 || Math.abs(Y - +Y.toFixed(2)) > 1e-9, E1 = "y = " + va + "x", E2 = "y = " + d + " − " + vb + "x", fxe = !st.anim && !(on && (t >= 4.5 && t < 5.2 || t > 16.6 && t < 18.2 || t > 20.1 && t < 20.9)), xd = fxe && vu ? x : Math.round(x * 10) / 10, yd1 = va * xd, yd2 = d - vb * xd, g = pdc(d, va + vb), cal = on && t >= 12.6 && t < 16.4;
      /* ---- bandeau ---- */
      if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2], null, 1, h[3]); }
      else if (st.anim) D.head(ctx, W, "Vers le point commun", ["le rendez-vous avance vers le croisement des droites", "vers le croisement des droites"]);
      else if (ok) D.head(ctx, W, [["Rendez-vous" + (ap ? " ≈ " : " : ") + n2(X) + " h, km " + n2(Y), D.GREEN]], ["les deux équations sont vraies en même temps", "les deux équations sont vraies"]);
      else D.head(ctx, W, "À " + n2(x) + " h, au km " + n2(y) + " ?", ok1 ? ["le bleu y est, l'orange est au km " + n2(y2)] : ok2 ? ["l'orange y est, le bleu est au km " + n2(y1)] : ["personne : le bleu est au km " + n2(y1) + ", l'orange au km " + n2(y2), "personne : bleu au km " + n2(y1) + ", orange au km " + n2(y2)]);
      /* ---- la route ---- */
      var yr = 90, hr = 176, LB = mob ? 74 : 92, r0 = 18 + LB, r1 = W - 18 - LB, Xr = function(v){ return r0 + v / d * (r1 - r0); }, sol = yr + 141, p1 = Xr(Math.min(d, y1)), p2 = Xr(Math.max(0, y2)), pf = Xr(y); D.card(ctx, 10, yr, W - 20, hr);
      ctx.save(); D.rr(ctx, 11, yr + 1, W - 22, hr - 2, 11); ctx.clip(); D.raw(ctx, function(){ function col(b0, h0, f, ph, cc){ ctx.beginPath(); ctx.moveTo(10, sol); for (var u = 10; u <= W - 10; u += 6) ctx.lineTo(u, b0 - h0 * (0.5 + 0.5 * Math.sin(u * f + ph))); ctx.lineTo(W - 10, sol); ctx.closePath(); ctx.fillStyle = cc; ctx.fill(); }
          col(sol - 26, 34, 0.013, 1.2, dk ? "#1a2a44" : "#eef3f4"); col(sol - 10, 22, 0.021, 4, dk ? "#1e3049" : "#e2ebe6"); ctx.fillStyle = D.lin(ctx, 0, sol - 14, 0, sol + 9, dk ? [[0, "#2b3a55"], [1, "#222f47"]] : [[0, "#c3ccd8"], [1, "#aab5c4"]]); ctx.fillRect(10, sol - 14, W - 20, 23); D.line(ctx, [[10, sol - 14], [W - 10, sol - 14]], dk ? "#4a5f84" : "#93a0b1", 1.2); D.line(ctx, [[10, sol + 9], [W - 10, sol + 9]], dk ? "#4a5f84" : "#93a0b1", 1.2); D.line(ctx, [[10, sol - 4], [W - 10, sol - 4]], dk ? "rgba(223,232,246,.35)" : "rgba(255,255,255,.9)", 1.8, [14, 12]); }); ctx.restore();
      var pk = d > 60 ? 20 : 10; for (i = 0; i <= d; i += pk){ D.line(ctx, [[Xr(i), sol + 9], [Xr(i), sol + 15]], D.MUT, 1.4); D.T(ctx, i, Xr(i), sol + 24, {s: 12.6, w: 700, c: D.MUT}); }
      D.T(ctx, "km", Xr(i - pk) + (mob ? 15 : 19), sol + 24, {s: 12.6, w: 700, c: D.MUT, a: "left"}); D.T(ctx, "village A", 22, yr + 17, {s: 13.5, w: 800, a: "left"}); D.T(ctx, "village B", W - 22, yr + 17, {s: 13.5, w: 800, a: "right"}); D.T(ctx, "x" + (st.ex ? sig(x) : " = ") + n2(xd) + " h", W / 2, yr + 17, {s: mob ? 14.5 : 16, w: 800, c: ok && vu ? D.GREEN : D.INK});
      /* rendez-vous : le drapeau planté au kilomètre y, dessiné derrière les cyclistes */
      var cf = ok ? D.GREEN : D.INK, yh = mob ? sol - LB * 1.24 - 9 : yr + 26; G.fx = vu ? pf : -99; G.r0 = r0; G.r1 = r1; G.route = [12, yr + 24, W - 12, yr + hr];
      if (st.al > 0){ ctx.save(); ctx.globalAlpha = st.al; var dy = -26 * (1 - D.ease(st.al)), cr; D.raw(ctx, function(){ cr = D.nt(ctx, cf); ctx.beginPath(); ctx.ellipse(pf, sol + 1, 12, 3.6, 0, 0, 6.2832); ctx.fillStyle = D.rgba(cr, 0.35); ctx.fill(); D.line(ctx, [[pf, sol + 1 + dy], [pf, yh + dy]], cr, 3); var ds = pf > W - 80 ? -1 : 1; ctx.beginPath(); ctx.moveTo(pf, yh + dy); ctx.quadraticCurveTo(pf + ds * 14, yh - 5 + dy + 2 * Math.sin(st.T * 3), pf + ds * 27, yh + 3 + dy); ctx.lineTo(pf + ds * 21, yh + 9 + dy); ctx.lineTo(pf + ds * 27, yh + 15 + dy); ctx.quadraticCurveTo(pf + ds * 14, yh + 10 + dy, pf, yh + 15 + dy); ctx.closePath(); ctx.fillStyle = cr; ctx.fill(); }); ctx.restore(); if (!on && !ok) D.appel(ctx, pf, sol + 1, 9, D.INK, st.T); }
      cycliste(ctx, p2, sol - 11, LB * 0.97, -1, "#e08a1e", (d - y2) / d * (r1 - r0), "#d97a12"); cycliste(ctx, p1, sol + 3, LB, 1, "#2368b5", y1 / d * (r1 - r0), "#2a6cb0"); G.cx = [p1, p2]; G.cy = [[p1 - LB, sol - LB, p1, sol + 8], [p2, sol - LB, p2 + LB, sol + 8]];
      /* ---- le graphe ---- */
      var yg = yr + hr + 7, hg = 276, L = 52, R = W - 28, T = yg + 40, B = yg + hg - 42, XM = xm(), pas = XM > 6 ? 2 : XM > 2.6 ? 1 : XM > 1.2 ? 0.5 : 0.25, xt = [], yt = [], v; D.card(ctx, 10, yg, W - 20, hg);
      for (v = 0; v <= XM + 1e-6 && XM - v > -1e-6; v += pas) xt.push([v, n2(v)]); for (v = 0; v <= d; v += d > 60 ? 20 : 10) yt.push([v, String(v)]);
      D.T(ctx, "position y (km)", 22, yg + 17, {s: 13, w: 800, a: "left"}); var w2 = D.tag(ctx, E2, W - 20, yg + 17, {s: 13.5, c: CT, a: "right"}); D.tag(ctx, E1, W - 26 - w2, yg + 17, {s: 13.5, c: CA, a: "right"}); D.T(ctx, "temps x (h)", R + 2, B + 28, {s: 13, w: 800, a: "right"});
      var a = D.plot(ctx, {L: L, R: R, T: T, B: B, x0: 0, x1: XM, y0: 0, y1: d, xt: xt, yt: yt}); G.a = a;
      ctx.save(); ctx.beginPath(); ctx.rect(L - 2, T - 3, R - L + 6, B - T + 5); ctx.clip();
      [[0, va, CA], [d, -vb, CB]].forEach(function(l){ var P = function(q){ return [a.X(q), a.Y(l[0] + l[1] * q)]; }; ctx.save(); ctx.globalAlpha = 0.34 * st.plein; D.line(ctx, [P(0), P(XM)], l[2], 3.4); ctx.restore(); if (x > 0.01) D.line(ctx, [P(0), P(x)], l[2], 4.2); }); ctx.restore();
      var px = a.X(x), py = a.Y(y); D.line(ctx, [[px, T], [px, B]], D.rgba(D.nt(ctx, D.MUT), 0.7), 1.5, [3, 4]); D.disc(ctx, px, a.Y(D.clamp(y1, 0, d)), 6.5, CA); D.disc(ctx, px, a.Y(D.clamp(y2, 0, d)), 6.5, CB);
      if (st.al > 0){ ctx.save(); ctx.globalAlpha = st.al; D.line(ctx, [[L, py], [px, py]], cf, 1.8, [5, 4]); if (ok){ D.disc(ctx, px, py, 8, D.GREEN); ctx.strokeStyle = D.GREEN; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.arc(px, py, 13, 0, 6.2832); ctx.stroke(); } else { D.raw(ctx, function(){ D.disc(ctx, px, py, 9, dk ? "#16243a" : "#ffffff"); }); ctx.strokeStyle = D.INK; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(px, py, 9, 0, 6.2832); ctx.stroke(); }
        /* étiquette du couple : la place la plus dégagée */
        var tx = "(" + n2(x) + " ; " + n2(y) + ")", wq = D.tagW(ctx, tx, 14.5), best = null; [[22 + wq / 2, 0], [-22 - wq / 2, 0], [22 + wq / 2, -20], [22 + wq / 2, 20], [-22 - wq / 2, -20], [-22 - wq / 2, 20], [0, -32], [0, 32], [16 + wq / 2, 38], [16 + wq / 2, -38]].forEach(function(z, n){ var X0 = px + z[0], Y0 = py + z[1], pn = n * 0.15; if (X0 - wq / 2 < L + 3 || X0 + wq / 2 > R + 8) pn += 50; if (Y0 > B - 13 || Y0 < T + 10) pn += 50; [y1, y2].forEach(function(q){ if (Math.abs(X0 - px) < wq / 2 + 9 && Math.abs(a.Y(q) - Y0) < 20) pn += 9; }); if (z[0] < 0 && !z[1]) pn += 1.5; for (var u0 = -1; u0 <= 1; u0 += 0.2) [[va, 0], [-vb, d]].forEach(function(l){ if (Math.abs(a.Y(l[0] * a.ix(X0 + u0 * wq / 2) + l[1]) - Y0) < 14) pn += 1; }); if (!best || pn < best[2]) best = [X0, Y0, pn]; }); if (fxe) D.tag(ctx, tx, best[0], best[1], {s: 14.5, c: cf}); ctx.restore(); if (!on && !ok) D.appel(ctx, px, py, 12, D.INK, st.T); }
      /* ---- le couple dans les deux équations ---- */
      var ye = yg + hg + 7, he = 610 - ye; D.card(ctx, 10, ye, W - 20, he); var sx = st.ex && ap ? d / g + "/" + (va + vb) / g : n2(xd), L1 = va + " × " + sx + sig(yd1) + n2(yd1), L2 = d + " − " + vb + " × " + sx + sig(yd2) + n2(yd2), se = mob ? 14 : 16;
      var wl = function(E, l, o){ return D.tw(ctx, E + " : " + l + (o || !vu || !fxe ? "" : ", pas " + n2(y)), 12.6, 800); }, lg = Math.max(wl(E1, L1, ok1), wl(E2, L2, ok2)) <= W - 76;
      if (cal){ D.seg(ctx, [["20x", CA], [" = ", D.INK], ["60 − 10x", CT], [", donc 30x = 60", D.INK]], 24, ye + he * 0.29, se + 1, "left"); if (t > 13.9){ ctx.save(); ctx.globalAlpha = D.u(t, 13.9, 14.3); D.seg(ctx, [["x = 60 ÷ 30 = 2", D.GREEN], ["  puis  ", D.MUT], ["y = 20 × 2 = 40", D.GREEN]], 24, ye + he * 0.72, se + 1, "left"); ctx.restore(); } }
      else [[E1, L1, ok1, CA, y1], [E2, L2, ok2, CT, y2]].forEach(function(q, j){ var yy = ye + he * (0.29 + 0.43 * j), pq = q[2] || !vu || !fxe ? "" : ", pas " + n2(y); D.fit(ctx, (lg ? q[0] + " : " : "") + q[1] + pq, 24, yy, W - 76, {s: se, w: 800, c: q[3], a: "left"}); if (vu && fxe) badge(ctx, W - 34, yy, 9.5, q[2]); });
      V.end();
      /* ---- cases et note : la solution n'apparaît qu'une fois trouvée ---- */
      ro.set(0, E1); ro.set(1, E2); ro.set(2, vu && fxe ? "(" + n2(x) + " ; " + n2(y) + ")" : "?"); ro.set(3, ok && vu && fxe ? (ap ? "≈ " : "") + SOL : "?");
      var f = " Vitesses et distance d'exemple.", mn = Math.round(X * 60), hm = (mn >= 60 ? Math.floor(mn / 60) + " h " : "") + (mn % 60 ? mn % 60 + " min" : ""), eg = Math.abs(X * 60 - mn) < 1e-6 ? "=" : "≈";
      if (!vu || !fxe) nt("x est le temps en heures depuis le départ, y la position en kilomètres depuis le village A. Le bleu part du km 0, l'orange du km " + d + "." + f);
      else if (ok) nt("Les deux équations donnent le même y : " + va + "x = " + d + " − " + vb + "x, donc " + (va + vb) + "x = " + d + " et x" + sig(X) + n2(X) + " h" + (X % 1 > 1e-9 ? " (" + eg + " " + hm + ")" : "") + ". Puis y = " + va + "x" + sig(Y) + n2(Y) + " km. Le système s'écrit aussi : −" + va + "x + y = 0 et " + vb + "x + y = " + d + "." + f, "ok");
      else if (ok1 || ok2) nt("Le point est sur la droite " + (ok1 ? "bleue" : "orange") + " seulement : une équation vraie, l'autre fausse. Ce couple n'est pas solution du système." + f, "warn");
      else nt("Le point n'est sur aucune des deux droites : les deux équations sont fausses. Fais glisser le point jusqu'à une droite, puis jusqu'aux deux." + f, "warn");
    }
    start(); k.draw(function(){ st.wake = 5; render(); });
    k.loop(function(){ var dt = tick(), q, X; st.T += dt;
      if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); }
      else if ((q = st.anim)){ q.t += dt; X = xs(); var u = D.ease(D.u(q.t, 0, 1.2)); st.x = D.lerp(q.x, X, u); st.y = D.lerp(q.y, st.va * X, u); if (u >= 1){ st.anim = null; st.x = X; st.y = st.va * X; st.ex = true; } }
      render(); }).play();
  }
});
})();
/* </v8 m3-c06-intersection> */
/* <v8 m3-c06-troiscas> */
(function(){
var D = SFA.LX8;
/* refonte vague 8 (31/12/2026) : deux trains sur deux voies parallèles, vus du dessus ; l'axe des kilomètres des voies est aussi l'axe y du graphe : chaque point est à la hauteur de l'avant du train */
var CASES = [{m: 1, b: 7}, {m: 2, b: 6}, {m: 2, b: 2}], MA = 2, BA = 2, XM = 10;
function n1(v){ return D.nz(v, 1); }
function dr(m, b){ return "y = " + (m ? (m === 1 ? "" : m) + "x" + (b ? " + " + b : "") : String(b)); }
function mb(m, b){ return dr(m, b).slice(4); }
function std(m, b){ return (m ? (m === 1 ? "−x + " : "−" + m + "x + ") : "") + "y = " + b; }
SFA.sim({
  id: "m3-c06-troiscas", ch: "c06", tag: "Trois cas", titre: "Une solution, aucune, ou une infinité ?",
  resume: "Deux trains sur deux voies parallèles : l'un rattrape l'autre une fois, jamais, ou ils roulent toujours côte à côte.",
  but: "Le train bleu roule selon y = 2x + 2 (x en minutes, y en kilomètres). Règle la vitesse et le départ du train orange, ou fais glisser les deux points de sa droite. Trouve les réglages qui donnent chacun des trois cas.",
  aRetenir: "Deux droites de pentes différentes sont sécantes : le système a une seule solution. Même pente, ordonnées à l'origine différentes : droites strictement parallèles, aucune solution. Même pente et même ordonnée à l'origine : droites confondues, une infinité de solutions.",
  piege: "Un système qui mène à 2 = 6 n'a pas « x = 0 » pour solution : il est impossible. Et une égalité toujours vraie, comme 2 = 2, veut dire une infinité de solutions, pas aucune.",
  build: function(k, S){
    var c = k.canvas(620, {studio: true}), V = D.view(c, 620), tick = D.clock(), G = {}, TF = 28.5, CA = D.BLUE, CB = D.ORANGE, CT = D.OTX;
    var st = {m: 1, b: 7, x: 0, cas: 0, vu: [0, 0, 0], rev: 0, T: 0, x0: 0, y0: 0, y1: 28, drag: "", pause: 0, plein: 1};
    var sm = k.slider("Vitesse du train orange (la pente)", 0, 3, 1, 1, "km/min", function(v){ stop(); st.m = v; reprend(); }), sb = k.slider("Départ du train orange (ordonnée à l'origine)", 0, 8, 1, 7, "km", function(v){ stop(); st.b = v; reprend(); });
    function cas(i){ stop(); st.m = CASES[i].m; st.b = CASES[i].b; sm.set(st.m); sb.set(st.b); reprend(); }
    k.button("Droites sécantes", function(){ cas(0); }); k.button("Strictement parallèles", function(){ cas(1); }); k.button("Confondues", function(){ cas(2); });
    var demo = D.demo(k, start);
    var ro = k.readouts(["Train bleu", "Train orange", "Pentes", "Solutions du système"]), nt = D.note(k);
    function stop(){ if (demo.on){ st.m = Math.round(st.m); st.b = Math.round(st.b); sm.set(st.m); sb.set(st.b); } demo.stop(); st.plein = 1; st.vu = [1, 1, 1]; st.rev = 1; }
    function reprend(){ st.x = 0; st.pause = 0; }
    function start(){ st.x0 = st.y0 = 0; st.y1 = 28; drive(0); }
    /* ---- démo : tout l'état se déduit du temps t ---- */
    function drive(t){ var i = t < 8.8 ? 0 : t < 16.2 ? 1 : 2, e; st.cas = i;
      if (i === 0){ st.x = 5 * D.u(t, 0.2, 4) + 5 * D.u(t, 6.6, 8.5); st.rev = D.u(t, 4, 4.4); st.plein = D.u(t, 6.6, 8.4); }
      else if (i === 1){ st.x = 10 * D.u(t, 9.6, 14.6); st.rev = D.u(t, 12.2, 12.6); st.plein = D.u(t, 14.4, 15); }
      else { st.x = 10 * D.u(t, 17, 21.8); st.rev = D.u(t, 19.4, 19.8); st.plein = D.u(t, 21.6, 22.2); }
      e = D.ease(i === 1 ? D.u(t, 8.8, 9.5) : i === 2 ? D.u(t, 16.2, 16.9) : 1); var A = CASES[Math.max(0, i - 1)], B = CASES[i]; st.m = D.lerp(A.m, B.m, e); st.b = D.lerp(A.b, B.b, e); if (i === 0){ st.m = B.m; st.b = B.b; }
      st.vu = [D.u(t, 4, 4.4), D.u(t, 12.2, 12.6), D.u(t, 19.4, 19.8)]; sm.set(B.m); sb.set(B.b); }
    function titre(t){ return D.titre(t, [[0, "Le bleu rattrape-t-il l'orange ?", ["deux trains, deux équations, deux droites"]],
        [1.7, "Cas 1 : vitesses différentes", ["le bleu roule à 2 km/min, l'orange à 1 km/min", "bleu : 2 km/min, orange : 1 km/min"]],
        [4, [["Une seule solution : (5 ; 12)", D.GREEN]], ["à 5 min, les deux trains sont au km 12"]],
        [8.8, "Cas 2 : même vitesse", ["2 km/min tous les deux, l'orange a 4 km d'avance", "l'orange garde-t-il ses 4 km d'avance ?"]],
        [12.2, [["Aucune solution", D.RED]], ["toujours 4 km d'écart : les droites sont parallèles", "toujours 4 km d'écart : parallèles"]],
        [16.2, "Cas 3 : même vitesse, même départ", ["les deux trains partent du km 2, à 2 km/min", "départ du km 2, à 2 km/min"]],
        [19.4, [["Une infinité de solutions", D.VI]], ["toujours côte à côte : c'est la même droite"]],
        [23.4, "Une, aucune ou une infinité", ["compare les pentes, puis les ordonnées à l'origine", "compare les pentes, puis les départs"]]]); }
    /* ---- gestes : les deux points de la droite orange, le temps, les trois vignettes ---- */
    c.pointer(function(type, e){ var p = V.pt(e), h = "", i; if (!G.a) return;
      (G.h || []).forEach(function(q){ if (Math.hypot(p.x - q[0], p.y - q[1]) < 20) h = q[2]; }); if (!h) (G.v || []).forEach(function(R, j){ if (D.inBox(R, p)) h = "v" + j; }); if (!h && D.inBox([G.a.L - 6, G.a.T, G.a.R + 6, G.a.B + 8], p)) h = "x"; if (!h && D.inBox(G.tr, p)) h = "y";
      if (type === "move"){ c.cv.style.cursor = !h ? "default" : h[0] === "v" ? "pointer" : h === "x" ? "ew-resize" : "ns-resize"; return; }
      if (type === "down"){ if (!h) return; if (h[0] === "v"){ cas(+h[1]); k.redraw(); return; } stop(); st.drag = h; }
      if (type === "up"){ st.drag = ""; st.pause = 1.2; return; } if (!st.drag) return;
      if (st.drag === "b"){ st.b = D.clamp(Math.round(G.a.iy(p.y)), 0, 8); sb.set(st.b); } if (st.drag === "m"){ st.m = D.clamp(Math.round((G.a.iy(p.y) - st.b) / 8), 0, 3); sm.set(st.m); }
      if (st.drag === "x") st.x = D.clamp(G.a.ix(p.x), 0, XM); if (st.drag === "y") st.x = D.clamp((G.a.iy(p.y) - BA) / MA, 0, XM); k.redraw(); });
    /* ---- dessin ---- */
    /* train vu du dessus : l'avant est en (x, y), le convoi descend vers le bas */
    function train(ctx, x, y, w, len, col){ D.raw(ctx, function(){ var dk = D.dk(ctx), h = w / 2, lc = w * 3.5, q, y2; ctx.save(); ctx.translate(x, y);
        for (q = 0; q * (lc + 4) < len; q++){ y2 = q * (lc + 4); ctx.save(); ctx.shadowColor = "rgba(15,27,45,.35)"; ctx.shadowBlur = 6; ctx.shadowOffsetX = 3; ctx.shadowOffsetY = 2; if (q){ D.disc(ctx, 0, y2 - 2, 3, "#3a4657"); D.rr(ctx, -h, y2, w, lc, 5); } else { ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(h * 0.62, 0, h, w * 0.5, h, w * 1.05); ctx.lineTo(h, lc - 4); ctx.quadraticCurveTo(h, lc, h - 4, lc); ctx.lineTo(-h + 4, lc); ctx.quadraticCurveTo(-h, lc, -h, lc - 4); ctx.lineTo(-h, w * 1.05); ctx.bezierCurveTo(-h, w * 0.5, -h * 0.62, 0, 0, 0); ctx.closePath(); }
          ctx.fillStyle = D.lin(ctx, -h, 0, h, 0, [[0, D.shade(col, -0.3)], [0.18, D.shade(col, 0.05)], [0.4, D.shade(col, 0.42)], [0.62, D.shade(col, 0.08)], [1, D.shade(col, -0.34)]]); ctx.fill(); ctx.restore();
          var a = q ? y2 + w * 0.35 : w * 1.45, b = y2 + lc - w * 0.35; ctx.fillStyle = "rgba(255,255,255,.2)"; D.rr(ctx, -h * 0.5, a, h, b - a, 4); ctx.fill(); ctx.fillStyle = "rgba(15,27,45,.28)"; D.rr(ctx, -h * 0.32, a + w * 0.2, h * 0.64, w * 0.42, 2); ctx.fill(); D.rr(ctx, -h * 0.32, b - w * 0.62, h * 0.64, w * 0.42, 2); ctx.fill(); }
        ctx.beginPath(); ctx.moveTo(-h * 0.5, w * 0.62); ctx.quadraticCurveTo(0, w * 0.32, h * 0.5, w * 0.62); ctx.lineTo(h * 0.62, w * 0.98); ctx.quadraticCurveTo(0, w * 0.74, -h * 0.62, w * 0.98); ctx.closePath(); ctx.fillStyle = "#16243a"; ctx.fill(); D.line(ctx, [[-h * 0.3, w * 0.64], [-h * 0.38, w * 0.8]], "rgba(255,255,255,.6)", 1.6);
        D.disc(ctx, -h * 0.34, w * 0.24, w * 0.055, "#fff7d6"); D.disc(ctx, h * 0.34, w * 0.24, w * 0.055, "#fff7d6"); ctx.restore(); }); }
    function voie(ctx, x, T, B, w, d){ D.raw(ctx, function(){ var dk = D.dk(ctx), y; ctx.fillStyle = dk ? "#33425c" : "#b9a78c"; for (y = T + ((d % 11) + 11) % 11; y < B; y += 11) ctx.fillRect(x - w * 0.62, y, w * 1.24, 4); [-1, 1].forEach(function(s){ D.line(ctx, [[x + s * w * 0.36, T], [x + s * w * 0.36, B]], dk ? "#8c9cb8" : "#77859a", 2.4); }); }); }
    function mini(ctx, i, R, al, act){ var x = (R[0] + R[2]) / 2, y = R[1] + 24, w = Math.min(34, (R[2] - R[0]) * 0.3), q = [[[-1, 0.55, 1, -0.55], [-1, -0.3, 1, 0.3]], [[-1, 0.62, 1, -0.2], [-1, 0.2, 1, -0.62]], [[-1, 0.45, 1, -0.45]]][i], col = [D.GREEN, D.RED, D.VI][i];
      if (act){ ctx.strokeStyle = col; ctx.lineWidth = 2.4; D.rr(ctx, R[0] + 1.5, R[1] + 1.5, R[2] - R[0] - 3, R[3] - R[1] - 3, 11); ctx.stroke(); }
      q.forEach(function(s, j){ D.line(ctx, [[x + s[0] * w, y + s[1] * 26], [x + s[2] * w, y + s[3] * 26]], j ? CB : CA, 3.4); }); if (i === 2) D.line(ctx, [[x - w, y + 11.7], [x + w, y - 11.7]], CB, 3.4, [7, 7]); if (i === 0) D.disc(ctx, x + w * 0.0, y, 4.6, D.GREEN);
      D.T(ctx, ["sécantes", "parallèles", "confondues"][i], x, R[1] + 52, {s: 12.8, w: 700, c: D.MUT}); D.T(ctx, al > 0.5 ? ["1 solution", "0 solution", "infinité"][i] : "?", x, R[1] + 68, {s: 14.5, w: 800, c: al > 0.5 ? col : D.MUT}); }
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, dk = D.dk(ctx), m = st.m, b = st.b, M = Math.round(m), B0 = Math.round(b), stable = Math.abs(m - M) < 1e-6 && Math.abs(b - B0) < 1e-6, i;
      var cs = M !== MA ? 0 : B0 !== BA ? 1 : 2, xs = cs === 0 ? (B0 - BA) / (MA - M) : null, ys = cs === 0 ? MA * xs + BA : null, ya = MA * st.x + BA, yb = m * st.x + b, ec = Math.abs(B0 - BA), SOL = cs === 0 ? "(" + n1(xs) + " ; " + n1(ys) + ")" : "";
      /* ---- bandeau ---- */
      if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2], null, 1, h[3]); }
      else if (cs === 0) D.head(ctx, W, [["Une seule solution : " + SOL, D.GREEN]], xs >= 0 ? ["à " + n1(xs) + " min, les deux trains sont au km " + n1(ys)] : ["x négatif : ils étaient côte à côte avant le chrono", "côte à côte avant le début du chrono"]);
      else if (cs === 1) D.head(ctx, W, [["Aucune solution", D.RED]], ["toujours " + ec + " km d'écart : les droites sont parallèles", "toujours " + ec + " km d'écart : parallèles"]);
      else D.head(ctx, W, [["Une infinité de solutions", D.VI]], ["toujours côte à côte : c'est la même droite"]);
      /* ---- voies et graphe : même échelle verticale ---- */
      var yc = 90, hc = 382, wT = mob ? 88 : 150, xT = 20, L = xT + wT + 32, R = W - 26, T = yc + 34, B = yc + hc - 42, sp = wT * 0.25, xA = xT + wT / 2 - sp, xB = xT + wT / 2 + sp, w = mob ? 25 : 38; D.card(ctx, 10, yc, W - 20, hc);
      D.fit(ctx, mob ? ["vue du dessus"] : ["voies vues du dessus"], xT + wT / 2, yc + 17, wT + 4, {s: 12.8, w: 700, c: D.MUT}); D.T(ctx, "position y (km)", L - 22, yc + 17, {s: 13, w: 800, a: "left"}); D.T(ctx, "temps x (min)", R, B + 28, {s: 13, w: 800, a: "right"});
      var pas = st.y1 - st.y0 > 30 ? 10 : 5, yt = [], xt = [], v; for (v = Math.ceil(st.y0 / pas) * pas; v <= st.y1 + 1e-6; v += pas) yt.push([v, v < 0 ? "−" + -v : String(v)]); for (v = Math.ceil(st.x0 - 1e-6); v <= XM; v++) xt.push([v, v % 2 ? null : v < 0 ? "−" + -v : String(v)]);
      G.tr = [xT, T - 8, xT + wT, B + 26];
      D.raw(ctx, function(){ D.rr(ctx, xT, T - 8, wT, B - T + 34, 10); ctx.fillStyle = dk ? "#1b2a42" : "#eceff0"; ctx.fill(); });
      ctx.save(); D.rr(ctx, xT, T - 8, wT, B - T + 34, 10); ctx.clip(); voie(ctx, xA, T - 8, B + 28, w, 3); voie(ctx, xB, T - 8, B + 28, w, 8); ctx.restore();
      var a = D.plot(ctx, {L: L, R: R, T: T, B: B, x0: st.x0, x1: XM, y0: st.y0, y1: st.y1, xt: xt, yt: yt}); G.a = a;
      D.raw(ctx, function(){ yt.forEach(function(q){ var y = a.Y(q[0]); D.line(ctx, [[xT, y], [xT + wT, y]], dk ? "rgba(160,185,230,.22)" : "rgba(19,35,58,.16)", 1); }); if (st.x0 < -0.01) D.line(ctx, [[a.X(0), T], [a.X(0), B]], dk ? "#8a97aa" : "#5f6b7a", 1.4); });
      if (cs === 0 && stable && (st.rev > 0) && ys >= st.y0){ ctx.save(); ctx.globalAlpha = st.rev; D.line(ctx, [[xT, a.Y(ys)], [xT + wT, a.Y(ys)]], D.GREEN, 2, [5, 4]); D.line(ctx, [[L, a.Y(ys)], [a.X(xs), a.Y(ys)]], D.GREEN, 2, [5, 4]); D.line(ctx, [[a.X(xs), a.Y(ys)], [a.X(xs), B]], D.GREEN, 2, [5, 4]); ctx.restore(); }
      /* droites : trait plein déjà parcouru, prolongement léger */
      ctx.save(); ctx.beginPath(); ctx.rect(L - 1, T - 2, R - L + 4, B - T + 4); ctx.clip();
      function droite(mm, bb, col, dash){ var P = function(x){ return [a.X(x), a.Y(mm * x + bb)]; }; ctx.save(); ctx.globalAlpha = 0.34 * st.plein; D.line(ctx, [P(st.x0), P(XM)], col, 3.4, dash); ctx.restore(); if (st.x > 0.01) D.line(ctx, [P(0), P(st.x)], col, 4, dash); }
      droite(MA, BA, CA); droite(m, b, CB, Math.abs(m - MA) < 0.02 && Math.abs(b - BA) < 0.02 ? [11, 11] : null); ctx.restore();
      /* trains, et liaison avec leur point */
      ctx.save(); D.rr(ctx, xT, T - 8, wT, B - T + 34, 10); ctx.clip(); train(ctx, xA, a.Y(ya), w, 420, "#2368b5"); train(ctx, xB, a.Y(yb), w, 420, "#e08a1e"); ctx.restore();
      [[xA, ya, CA], [xB, yb, CB]].forEach(function(q){ [[q[0] + 2, xT + wT], [L, a.X(st.x)]].forEach(function(z){ D.line(ctx, [[z[0], a.Y(q[1])], [z[1], a.Y(q[1])]], D.rgba(D.nt(ctx, q[2]), 0.8), 1.8, [3, 4]); }); });
      D.disc(ctx, a.X(st.x), a.Y(ya), 6.5, CA); if (Math.abs(ya - yb) > 0.02) D.disc(ctx, a.X(st.x), a.Y(yb), 6.5, CB); else { D.raw(ctx, function(){ ctx.fillStyle = D.nt(ctx, CB); ctx.beginPath(); ctx.arc(a.X(st.x), a.Y(yb), 6.5, -1.57, 1.57); ctx.fill(); }); }
      /* écart constant (droites parallèles) */
      if (cs === 1 && stable && st.x > 0.2){ var y1 = a.Y(Math.max(ya, yb)), y2 = a.Y(Math.min(ya, yb)), xm = xT + wT / 2, xe = a.X(st.x); if (y2 - y1 > 24) [xm, xe].forEach(function(q){ D.arrow(ctx, q, (y1 + y2) / 2, q, y1 + (q === xe ? 7 : 1), D.RED, 2.2, 7); D.arrow(ctx, q, (y1 + y2) / 2, q, y2 - (q === xe ? 7 : 1), D.RED, 2.2, 7); }); D.tag(ctx, ec + " km", ya > yb ? xB : xA, Math.min((y1 + y2) / 2, y2 - 15), {s: mob ? 13 : 14.5, c: D.RED}); }
      /* point commun (dès qu'il est dans le cadre, qui s'élargit s'il le faut) */
      var pcv = cs === 0 && stable && st.rev > 0 && xs >= st.x0 - 0.05 && ys >= st.y0 - 0.2; if (pcv){ var px = a.X(xs), py = a.Y(ys), u = D.ease(st.rev); ctx.save(); ctx.globalAlpha = u; D.disc(ctx, px, py, 8 * u, D.GREEN); ctx.strokeStyle = D.GREEN; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.arc(px, py, 8 + 5 * u, 0, 6.2832); ctx.stroke(); ctx.restore(); }
      /* équations des droites */
      D.tag(ctx, dr(MA, BA), L + 8, T + 10, {s: 13.5, c: CA, a: "left"}); D.tag(ctx, stable ? dr(M, B0) : "y = …", L + 8, T + 36, {s: 13.5, c: CT, a: "left"});
      /* poignées de la droite orange */
      G.h = []; if (!on || t > 23.6){ [[a.X(0), a.Y(b), "b"], [a.X(8), a.Y(m * 8 + b), "m"]].forEach(function(q){ D.dot(ctx, q[0], q[1], CT, 7.5); D.appel(ctx, q[0], q[1], 9, CB, st.T + (q[2] === "m" ? 0.6 : 0)); }); } G.h = [[a.X(0), a.Y(b), "b"], [a.X(8), a.Y(m * 8 + b), "m"]]; if (on && t <= 23.6) G.h = [];
      if (pcv){ var qx = a.X(xs), qy = a.Y(ys), wq = D.tagW(ctx, SOL, 14.5), best = null; [[20 + wq / 2, 18], [-20 - wq / 2, -18], [20 + wq / 2, -18], [-20 - wq / 2, 18], [wq * 0.3, 36], [-wq * 0.3, -36], [26 + wq / 2, 0], [wq * 0.45, -48]].forEach(function(z, n){ var X0 = D.clamp(qx + z[0], L + 4 + wq / 2, R - 2 - wq / 2), Y0 = qy + z[1], pn = n * 0.3; if (Y0 > B - 13) pn += 40; if (Y0 < T + 60 && X0 - wq / 2 < L + 110) pn += 30; if (Math.abs(X0 - qx) < wq / 2 + 14 && Math.abs(Y0 - qy) < 26) pn += 30;
          G.h.concat([[a.X(0), a.Y(b)]]).forEach(function(g){ if (Math.abs(g[0] - X0) < wq / 2 + 11 && Math.abs(g[1] - Y0) < 23) pn += 12; }); for (var u0 = -1; u0 <= 1; u0 += 0.25) [[MA, BA], [M, B0]].forEach(function(l){ if (Math.abs(a.Y(l[0] * a.ix(X0 + u0 * wq / 2) + l[1]) - Y0) < 13) pn += 1; }); if (!best || pn < best[2]) best = [X0, Y0, pn]; });
        ctx.save(); ctx.globalAlpha = D.ease(st.rev); D.tag(ctx, SOL, best[0], best[1], {s: 14.5, c: D.GREEN}); ctx.restore(); }
      /* ---- le calcul ---- */
      var ye = yc + hc + 7, re = st.rev > 0.5 && stable; D.card(ctx, 10, ye, W - 20, 38); var e1 = [[mb(MA, BA), CA], [" = ", D.INK], [mb(M, B0), CT]], fin;
      if (!stable) fin = [["on change le train orange", D.MUT]]; else if (!re) fin = e1.concat([[" : pour quel x ?", D.INK]]); else if (cs === 0) fin = e1.concat([[", donc x = " + n1(xs), D.GREEN], [" et y = " + n1(ys), D.GREEN]]); else if (cs === 1) fin = e1.concat([[" donne " + BA + " = " + B0 + " : impossible", D.RED]]); else fin = e1.concat([[" : vrai pour tout x", D.VI]]);
      var se = mob ? 15 : 18; while (se > 12.2 && D.segW(ctx, fin, se) > W - 44) se -= 0.3; D.seg(ctx, fin, W / 2, ye + 19.5, se, "center");
      /* ---- les trois cas ---- */
      var yv = ye + 45, wv = (W - 20 - 14) / 3; G.v = []; for (i = 0; i < 3; i++){ var Rv = [10 + i * (wv + 7), yv, 10 + i * (wv + 7) + wv, 610]; D.card(ctx, Rv[0], yv, wv, 610 - yv); G.v.push(Rv); mini(ctx, i, Rv, st.vu[i], on ? (t >= 23.4 || i === st.cas && st.vu[i] > 0.5) : i === cs); }
      V.end();
      /* ---- cases et note : jamais en avance sur le titre ---- */
      ro.set(0, dr(MA, BA)); ro.set(1, dr(M, B0)); ro.set(2, MA + (M === MA ? " = " : " ≠ ") + M + (M === MA ? " : égales" : " : différentes")); ro.set(3, !re ? "?" : cs === 0 ? "une : " + SOL : cs === 1 ? "aucune" : "une infinité");
      var f = " Le système s'écrit aussi : " + std(MA, BA) + " et " + std(M, B0) + ". Vitesses et positions d'exemple.", nk = !re ? "" : "ok";
      if (on && t >= 23.4) nt("Pentes différentes : une solution. Même pente : regarde l'ordonnée à l'origine (le départ) ; différente, aucune solution ; égale, une infinité. À toi : fais glisser les deux points orange.", "ok");
      else if (!re) nt("x est le temps en minutes, y la position en kilomètres. Chaque point du graphe est à la hauteur de l'avant de son train." + f);
      else if (cs === 0) nt("Pentes différentes (2 et " + M + ") : les droites sont sécantes, un seul point commun." + (xs < 0 ? " Ici x = " + n1(xs) + " : les trains étaient côte à côte avant le début du chrono, mais la solution du système existe bien." : "") + f, nk);
      else if (cs === 1) nt("Même pente (2), ordonnées à l'origine différentes (2 et " + B0 + ") : les droites sont strictement parallèles. Le calcul donne " + BA + " = " + B0 + ", une égalité fausse : le système est impossible." + f, "warn");
      else nt("Même pente et même ordonnée à l'origine : les droites sont confondues. Tous les couples (x ; 2x + 2) sont solutions, par exemple (0 ; 2), (1 ; 4) et (5 ; 12)." + f, nk);
    }
    /* cadre du graphe : il s'élargit si le point commun est à gauche de x = 0, ou si le train orange va plus loin */
    function cadre(){ var xs = st.m !== MA ? (st.b - BA) / (MA - st.m) : 0, ys = MA * xs + BA; return [xs < 0 ? Math.floor(xs) - 1 : 0, xs < 0 ? Math.min(0, Math.floor(ys / 2) * 2 - 2) : 0, st.m > 2 ? 42 : 30]; }
    start(); k.draw(render);
    k.loop(function(){ var dt = tick(); st.T += dt;
      if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); }
      else { if (!st.drag){ if (st.pause > 0) st.pause -= dt; else if (st.x < XM) st.x = Math.min(XM, st.x + dt * 2); else { st.fin = (st.fin || 0) + dt; if (st.fin > 1.6){ st.fin = 0; st.x = 0; } }
          var q = cadre(), e = Math.min(1, dt * 6); ["x0", "y0", "y1"].forEach(function(n, i){ var d = q[i] - st[n]; st[n] = Math.abs(d) < 0.01 ? q[i] : st[n] + d * e; }); } }
      render(); }).play();
  }
});
})();
/* </v8 m3-c06-troiscas> */
/* <v8 m3-c06-combinaison> */
(function(){
var D = SFA.LX8;
/* refonte vague 8 (31/12/2026) : deux paniers (cafés et croissants) et leur total ; on multiplie un panier, on retire l'autre, une inconnue disparaît. Prix d'exemple, comptés en centimes pour rester exacts */
var PRE = [{a: [1, 2, 2, 3], x: 230, y: 120}, {a: [3, 2, 1, 2], x: 210, y: 140}, {a: [2, 3, 3, 2], x: 250, y: 110}, {a: [1, 1, 2, 2], x: 220, y: 130, nul: 1}];
PRE.forEach(function(E){ E.t1 = E.a[0] * E.x + E.a[1] * E.y; E.t2 = E.a[2] * E.x + E.a[3] * E.y; });
function eu(c){ return D.fx(c / 100, 2); }
function co(n, v){ return n === 1 ? v : n === -1 ? "−" + v : D.fx(n, 0) + v; }
/* n·x + m·y = t, écrit proprement (les coefficients nuls disparaissent) */
function eqn(n, m, t){ var s = n ? co(n, "x") : ""; if (m) s += s ? (m < 0 ? " − " : " + ") + co(Math.abs(m), "y") : co(m, "y"); return (s || "0") + " = " + (n || m ? eu(t) : D.nz(t / 100, 2)); }
function pl(n, a){ return n + " " + a + (n > 1 ? "s" : ""); }
SFA.sim({
  id: "m3-c06-combinaison", ch: "c06", tag: "Combinaison", titre: "Combinaison : fais disparaître une inconnue",
  resume: "Deux paniers, deux totaux : multiplie un panier, retire l'autre, et il ne reste qu'un seul article à payer.",
  but: "Un café coûte x €, un croissant y €. Avec les boutons + et − des paniers, multiplie-les pour avoir le même nombre de cafés (ou de croissants) des deux côtés : quand on retire le panier 2, cette inconnue disparaît et le prix de l'autre se lit tout seul.",
  aRetenir: "Méthode par combinaison : on multiplie les équations pour qu'une inconnue ait le même coefficient dans les deux, puis on soustrait (ou des coefficients opposés, puis on additionne). Il reste une équation à une inconnue. On remplace ensuite pour trouver l'autre, et on vérifie.",
  piege: "Quand on multiplie une équation, on multiplie tous ses termes, le total aussi : deux fois le panier, c'est deux fois le prix. Attention aux signes quand on soustrait.",
  build: function(k, S){
    var c = k.canvas(620, {studio: true}), V = D.view(c, 620), tick = D.clock(), G = {}, TF = 27.5, CX = D.BLUE, CY = D.OTX;
    var st = {k: 0, p: 1, q: 1, pf: 1, qf: 1, s: 0, arr: 1, sol: 0, ty: 0, tx: 0, v2: 0, prix: false, T: 0, wake: 5};
    var ps = k.select("Les deux paniers", PRE.map(function(E, i){ return [i, eqn(E.a[0], E.a[1], E.t1) + " ; " + eqn(E.a[2], E.a[3], E.t2)]; }), 0, function(v){ stop(); st.k = +v; st.pf = st.qf = 1; regle(1, 1); });
    var sp = k.slider("Panier 1 multiplié par", 1, 3, 1, 1, "", function(v){ stop(); regle(v, st.q); }), sq = k.slider("Panier 2 multiplié par", 1, 3, 1, 1, "", function(v){ stop(); regle(st.p, v); });
    function pg(a, b){ while (b){ var r = a % b; a = b; b = r; } return a; }
    function elim(i){ stop(); var E = PRE[st.k], g = pg(E.a[i], E.a[i + 2]); regle(E.a[i + 2] / g, E.a[i] / g); }
    k.button("Éliminer x (les cafés)", function(){ elim(0); }); k.button("Éliminer y (les croissants)", function(){ elim(1); });
    k.button("Remplacer et vérifier", function(){ stop(); regle(1, 1); st.pf = st.qf = 1; st.prix = !PRE[st.k].nul; });
    var demo = D.demo(k, start);
    var ro = k.readouts(["Équation (1) × p", "Équation (2) × q", "Différence", "Couple (x ; y)"]), nt = D.note(k);
    /* un geste arrête la démo ; la soustraction est alors rejouée avec les multiplicateurs choisis */
    function stop(){ if (demo.on){ st.k = +ps.value; st.p = Math.round(st.pf); st.q = Math.round(st.qf); } demo.stop(); st.arr = 1; }
    function regle(p, q){ st.p = p; st.q = q; st.s = 0; st.sol = st.ty = st.tx = st.v2 = 0; st.prix = false; st.wake = 5; sp.set(p); sq.set(q); }
    function start(){ st.k = 0; ps.set(0); st.prix = false; drive(0); }
    /* ---- démo : tout l'état se déduit du temps t ---- */
    function drive(t){ st.arr = D.u(t, 0, 1.1); st.pf = 1 + D.u(t, 2.2, 3.5) - D.u(t, 12.8, 13.6); st.qf = 1; st.p = Math.round(st.pf); st.q = 1; sp.set(st.p); sq.set(1); st.s = D.u(t, 4.7, 8.3); st.sol = D.u(t, 12.5, 13); st.ty = D.u(t, 13.7, 14.3); st.tx = D.u(t, 15.4, 15.9); st.v2 = D.u(t, 18.9, 19.6); }
    function titre(t){ return D.titre(t, [[0, "Combien coûte un croissant ?", ["deux paniers, deux totaux, deux prix inconnus"]],
        [1.9, "On double le panier 1", ["tout est multiplié par 2 : les articles et le total", "tout est doublé : les articles et le total"]],
        [4.6, "On retire le panier 2", ["un article retiré annule le même article"]],
        [8.3, [["Il reste 1 croissant : 1,20 €", CY]], ["les cafés ont disparu : 9,40 − 8,20 = 1,20"]],
        [12.5, "Et le café ?", ["on remplace y par 1,20 dans le panier 1"]],
        [15.4, [["Un café coûte 2,30 €", CX]], ["x = 4,70 − 2 × 1,20 = 2,30"]],
        [18.7, "On vérifie dans le panier 2", ["2 × 2,30 + 3 × 1,20 = 8,20 : c'est le bon total", "2 × 2,30 + 3 × 1,20 = 8,20 : juste"]],
        [22.8, [["Solution : ", D.INK], ["x = 2,30", CX], [" et ", D.INK], ["y = 1,20", CY]], ["multiplier, soustraire, remplacer, vérifier"]]]); }
    /* ---- gestes : boutons + et − de chaque panier ---- */
    c.pointer(function(type, e){ if (type !== "move") st.wake = 5; var p = V.pt(e), h = null; (G.bt || []).forEach(function(b){ if (Math.hypot(p.x - b[0], p.y - b[1]) < 19) h = b; });
      if (type === "move"){ c.cv.style.cursor = h ? "pointer" : "default"; return; }
      if (type === "down" && h){ stop(); regle(D.clamp(st.p + (h[2] ? 0 : h[3]), 1, 3), D.clamp(st.q + (h[2] ? h[3] : 0), 1, 3)); k.redraw(); } });
    /* ---- objets : une tasse, un croissant (largeur s, centre x, y) ---- */
    function ell(ctx, x, y, a, b, f, r){ ctx.beginPath(); ctx.ellipse(x, y, a, b, r || 0, 0, 6.2832); ctx.fillStyle = f; ctx.fill(); }
    function cafe(ctx, x, y, s, al){ if (al <= 0) return; D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha *= al; ctx.translate(x, y + s * 0.05); ctx.scale(s, s); ctx.lineCap = "round";
        ell(ctx, 0, 0.35, 0.46, 0.06, "rgba(15,27,45,.12)"); ell(ctx, 0, 0.3, 0.46, 0.082, D.lin(ctx, -0.46, 0, 0.46, 0, [[0, "#e9f0f8"], [0.5, "#c4d4e7"], [1, "#93abc8"]])); ell(ctx, 0, 0.285, 0.3, 0.045, "#a9bed8");
        ctx.strokeStyle = "#1f5c9d"; ctx.lineWidth = 0.07; ctx.beginPath(); ctx.ellipse(0.31, 0.02, 0.115, 0.125, 0, -1.7, 1.75); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(-0.33, -0.17); ctx.bezierCurveTo(-0.33, 0.13, -0.22, 0.28, -0.12, 0.29); ctx.lineTo(0.12, 0.29); ctx.bezierCurveTo(0.22, 0.28, 0.33, 0.13, 0.33, -0.17); ctx.closePath(); ctx.fillStyle = D.lin(ctx, -0.33, 0, 0.33, 0, [[0, "#2a6cb0"], [0.28, "#5f9bd8"], [0.62, "#2f74bd"], [1, "#184c84"]]); ctx.fill();
        ell(ctx, 0, -0.17, 0.33, 0.085, "#dbe8f6"); ell(ctx, 0, -0.16, 0.285, 0.062, D.lin(ctx, 0, -0.22, 0, -0.1, [[0, "#4a2a16"], [1, "#8a5a34"]]));
        if (s > 34){ ctx.strokeStyle = "rgba(140,155,178,.6)"; ctx.lineWidth = 0.026; [-0.1, 0.08].forEach(function(u, i){ var w = 0.03 * Math.sin(st.T * 2.2 + i * 2); ctx.beginPath(); ctx.moveTo(u, -0.29); ctx.bezierCurveTo(u + 0.06 + w, -0.36, u - 0.06 - w, -0.41, u + w, -0.49); ctx.stroke(); }); }
        ctx.restore(); }); }
    function croissant(ctx, x, y, s, al){ if (al <= 0) return; D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha *= al; ctx.translate(x, y + s * 0.07); ctx.scale(s, s); ell(ctx, 0, 0.3, 0.42, 0.05, "rgba(15,27,45,.12)");
        [-3, 3, -2, 2, -1, 1, 0].forEach(function(i){ var m = Math.abs(i), an = i * 0.44, R = 0.36, cx = Math.sin(an) * R * 1.06, cy = 0.3 - Math.cos(an) * R, a = [0.135, 0.128, 0.115, 0.105][m], b = [0.215, 0.19, 0.145, 0.085][m]; ctx.save(); ctx.translate(cx, cy); ctx.rotate(an);
          ctx.beginPath(); ctx.ellipse(0, 0, a, b, 0, 0, 6.2832); ctx.fillStyle = D.lin(ctx, 0, -b, 0, b, [[0, "#f7cf83"], [0.4, "#e3a044"], [1, "#a9621d"]]); ctx.fill(); ctx.strokeStyle = "rgba(134,74,18,.75)"; ctx.lineWidth = 0.018; ctx.stroke(); ctx.strokeStyle = "rgba(255,240,205,.75)"; ctx.lineWidth = 0.022; ctx.lineCap = "round"; ctx.beginPath(); ctx.arc(-a * 0.1, b * 0.15, b * 0.78, -1.95, -1.35); ctx.stroke(); ctx.restore(); }); ctx.restore(); }); }
    var ART = [cafe, croissant];
    /* article « dû » (coefficient négatif) : cercle pointillé rouge et signe moins */
    function du(ctx, x, y, s, al){ ctx.save(); ctx.globalAlpha *= al; ctx.strokeStyle = D.RED; ctx.lineWidth = 1.8; ctx.setLineDash([4, 3]); ctx.beginPath(); ctx.arc(x, y, s * 0.44, 0, 6.2832); ctx.stroke(); ctx.setLineDash([]); D.line(ctx, [[x - s * 0.22, y - s * 0.3], [x + s * 0.22, y - s * 0.3]], D.RED, 3); ctx.restore(); }
    /* grille : plus grande case possible pour n articles dans une zone */
    function grille(n, zw, zh){ var b = {w: 0}; for (var q = 1; q <= n; q++){ var w = Math.min(zw / q, zh / Math.ceil(n / q) * 1.12, 84); if (w > b.w + 0.01) b = {w: w, h: w / 1.12, n: q}; } b.z = zh; return b; }
    function pos(n, i, x, y, L){ var R = Math.ceil(n / L.n), h = Math.min(L.z / R, L.h * 1.3), r = Math.floor(i / L.n), m = r === R - 1 ? n - (R - 1) * L.n : L.n; return [x + (i % L.n - (m - 1) / 2) * L.w, y + (r - (R - 1) / 2) * h]; }
    function ticket(ctx, x, y, w, h, t, col, big, al, ok){ var dk = D.dk(ctx), i, n = 9; ctx.save(); ctx.globalAlpha *= al; D.raw(ctx, function(){ ctx.save(); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.2)"; ctx.shadowBlur = 7; ctx.shadowOffsetY = 2; } ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + w, y); ctx.lineTo(x + w, y + h - 5); for (i = 1; i <= n; i++) ctx.lineTo(x + w - w * i / n, y + h - (i % 2 ? 0 : 5)); ctx.closePath(); ctx.fillStyle = dk ? "#263753" : "#fffdf7"; ctx.fill(); ctx.restore();
        D.line(ctx, [[x + 9, y + 27], [x + w - 9, y + 27]], dk ? "rgba(150,180,230,.3)" : "rgba(19,35,58,.16)", 1.2, [3, 3]); });
      D.T(ctx, "total", x + w / 2, y + 15, {s: 12.8, w: 700, c: D.MUT}); D.fit(ctx, t, x + w / 2, y + 27 + (h - 32) / 2, w - 10, {s: big, w: 800, c: col}); if (ok > 0){ ctx.globalAlpha *= ok; coche(ctx, x + w - 3, y + 3, 10); } ctx.restore(); }
    function coche(ctx, x, y, r){ D.disc(ctx, x, y, r, D.GREEN); D.raw(ctx, function(){ D.line(ctx, [[x - r * 0.45, y + r * 0.05], [x - r * 0.1, y + r * 0.42], [x + r * 0.5, y - r * 0.38]], D.dk(ctx) ? "#0d1421" : "#ffffff", r * 0.24); }); }
    /* plateau du panier : fond de bois clair, rebord */
    function plateau(ctx, x, y, w, h, al){ var dk = D.dk(ctx); ctx.save(); ctx.globalAlpha *= al; D.raw(ctx, function(){ D.rr(ctx, x, y, w, h, 14); ctx.fillStyle = D.lin(ctx, 0, y, 0, y + h, dk ? [[0, "#1d2c46"], [1, "#263753"]] : [[0, "#f6efe1"], [1, "#fdfaf3"]]); ctx.fill(); ctx.strokeStyle = dk ? "#4a5f84" : "#d9c49b"; ctx.lineWidth = 2; ctx.stroke(); D.rr(ctx, x + 3.5, y + 3.5, w - 7, h - 7, 11); ctx.strokeStyle = dk ? "rgba(150,180,230,.12)" : "rgba(170,130,60,.16)"; ctx.lineWidth = 1.4; ctx.stroke(); }); ctx.restore(); }
    function bouton(ctx, x, y, sg, on, i){ D.raw(ctx, function(){ D.disc(ctx, x, y, 12, on ? D.nt(ctx, D.INK) : D.dk(ctx) ? "#2b3b58" : "#c9d2de"); var w = D.dk(ctx) ? (on ? "#13233a" : "#6d7f9c") : "#ffffff"; D.line(ctx, [[x - 5, y], [x + 5, y]], w, 2.6); if (sg > 0) D.line(ctx, [[x, y - 5], [x, y + 5]], w, 2.6); }); if (on) G.bt.push([x, y, i, sg]); }
    /* ---- dessin ---- */
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, E = PRE[st.k], a = E.a, on = demo.on, t = demo.t, p = Math.round(st.pf), q = Math.round(st.qf), nx = p * a[0] - q * a[2], ny = p * a[1] - q * a[3], dt = p * E.t1 - q * E.t2, i, j, z; G.bt = [];
      var fini = st.s >= 1, seul = !nx !== !ny, vy = nx ? null : ny, prix = st.sol > 0.5, eli = seul && fini;
      /* ---- bandeau ---- */
      if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2], null, 1, h[3]); }
      else if (st.prix) D.head(ctx, W, [["x = " + eu(E.x), CX], [" et ", D.INK], ["y = " + eu(E.y), CY]], ["les deux totaux sont justes : le couple est solution", "les deux totaux sont justes"]);
      else if (!fini) D.head(ctx, W, "On retire le panier 2", ["(1) × " + p + " moins (2) × " + q + " : un article retiré annule le même", "(1) × " + p + " moins (2) × " + q]);
      else if (!nx && !ny) D.head(ctx, W, "Tout a disparu : 0 = 0", ["le panier 2 est le double du panier 1 : prix introuvables", "le panier 2 est le double du panier 1"]);
      else if (seul){ var nn = nx || ny, nom = nx ? "café" : "croissant", v = nx ? "x" : "y", cl = nx ? CX : CY, aut = nx ? "les croissants ont" : "les cafés ont", un = nx ? E.x : E.y;
        if (nn > 0) D.head(ctx, W, [["Il reste " + pl(nn, nom) + " : " + eu(dt) + " €", cl]], nn === 1 ? [aut + " disparu : " + v + " = " + eu(un)] : [aut + " disparu : " + co(nn, v) + " = " + eu(dt) + ", donc " + v + " = " + eu(un), co(nn, v) + " = " + eu(dt) + ", donc " + v + " = " + eu(un)]);
        else D.head(ctx, W, [[(nx ? "Croissants" : "Cafés") + " éliminés : " + v + " = " + eu(un), cl]], [co(nn, v) + " = " + eu(dt).replace("-", "−") + " : on change les deux signes", co(nn, v) + " = " + eu(dt)]); }
      else D.head(ctx, W, "Il reste deux inconnues", ["il faut autant de cafés, ou de croissants, dans les deux paniers", "il faut autant de cafés des deux côtés", "vise le même nombre de cafés"]);
      /* ---- colonnes ---- */
      var wt = mob ? 82 : 116, L0 = 20, R0 = W - 22 - wt - 12, zw = (R0 - L0) / 2, X = [L0 + zw / 2, L0 + zw * 1.5], xt = W - 22 - wt, hc = 164, Y = [104, 104 + hc + 7, 104 + 2 * (hc + 7)], zh = hc - 32 - 32, yz = function(r){ return Y[r] + 33 + zh / 2; }, yl = function(r){ return Y[r] + hc - 17; }, sq0 = mob ? 17 : 20;
      D.fit(ctx, ["x : prix d'un café", "x : un café"], X[0], 93, zw - 4, {s: 14, w: 800, c: CX}); D.fit(ctx, ["y : prix d'un croissant", "y : un croissant"], X[1], 93, zw - 2, {s: 14, w: 800, c: CY});
      for (i = 0; i < 3; i++) D.card(ctx, 10, Y[i], W - 20, hc);
      /* tailles : la même case pour toute la scène ; passage continu d'un multiplicateur au suivant */
      var f = [Math.floor(st.pf + 1e-6), Math.floor(st.qf + 1e-6)], g = [Math.ceil(st.pf - 1e-6), Math.ceil(st.qf - 1e-6)], e = D.ease(Math.max(st.pf - f[0], st.qf - f[1])), mx = function(m){ return Math.max(m[0] * a[0], m[0] * a[1], m[1] * a[2], m[1] * a[3]); }, LA = grille(mx(f), zw - 16, zh), LB = grille(mx(g), zw - 16, zh), sz = D.lerp(LA.w, LB.w, e) * 0.92;
      var dkp = D.dk(ctx); for (i = 0; i < 2; i++) plateau(ctx, L0 - 2, Y[i] + 32, R0 - L0 + 2, zh + 2, 1);
      function place(r, ty, id){ var n = a[r * 2 + ty], cop = Math.floor(id / n), A = cop < f[r] ? pos(n * f[r], id, X[ty], yz(r), LA) : pos(n * f[r], id % n, X[ty], yz(r), LA), B = pos(n * g[r], id, X[ty], yz(r), LB); return [D.lerp(A[0], B[0], e), D.lerp(A[1], B[1], e) - (st.prix ? 8 : 8 * (r ? st.v2 : st.ty)), cop < f[r] ? 1 : e]; }
      /* ---- les deux paniers ---- */
      for (i = 0; i < 2; i++){ var m = [p, q][i], rx = 22, tot = m * [E.t1, E.t2][i], cx = m * a[2 * i], cy = m * a[2 * i + 1], sub = i ? Math.max(0, st.v2) : 0, tg = i ? st.v2 : st.ty, tc = i ? st.v2 : st.tx; if (st.prix){ tg = tc = 1; } var szp = sz * (1 - 0.22 * Math.max(tg, tc));
        if (i){ D.disc(ctx, 33, Y[i] + 17, 10, D.RED); D.raw(ctx, function(){ D.line(ctx, [[28, Y[1] + 17], [38, Y[1] + 17]], D.dk(ctx) ? "#0d1421" : "#ffffff", 2.8); }); rx = 49; }
        D.T(ctx, "Panier " + (i + 1), rx, Y[i] + 17, {s: 14.5, w: 800, a: "left"}); var bx = R0 - 4;
        bouton(ctx, bx - 12, Y[i] + 17, 1, m < 3, i); bouton(ctx, bx - 74, Y[i] + 17, -1, m > 1, i); D.T(ctx, "× " + m, bx - 43, Y[i] + 17, {s: 16, w: 800, c: m > 1 ? D.RED : D.INK});
        for (z = 0; z < 2; z++) for (j = 0; j < a[2 * i + z] * g[i]; j++){ var P = place(i, z, j), d = D.ease(D.u(st.arr, 0.04 * j + 0.12 * z + 0.2 * i, 0.04 * j + 0.12 * z + 0.2 * i + 0.4)), pal = z ? tg : tc; ART[z](ctx, P[0], P[1] - 34 * (1 - d), szp, P[2] * d);
          if (pal > 0){ ctx.save(); ctx.globalAlpha = pal; D.T(ctx, eu(z ? E.y : E.x), P[0], P[1] + szp * 0.42 + 8, {s: mob ? 13 : 14.5, w: 800, c: z ? CY : CX, halo: dkp ? "#22324d" : "#fbf6ec"}); ctx.restore(); } }
        ticket(ctx, xt, Y[i] + 13, wt, hc - 48, eu(tot) + " €", D.INK, mob ? 18.5 : 23, 1, i ? (st.prix ? 1 : st.v2) : (st.prix ? 1 : on ? st.tx : 0));
        /* l'équation, terme sous image */
        var t1 = tc > 0.5 ? (cx === 1 ? "" : cx + " × ") + eu(E.x) : co(cx, "x"), t2 = tg > 0.5 ? (cy === 1 ? "" : cy + " × ") + eu(E.y) : co(cy, "y"), sl = tc > 0.5 || tg > 0.5 ? (mob ? 15 : 18) : sq0;
        D.T(ctx, t1, X[0], yl(i), {s: sl, w: 800, c: CX}); D.T(ctx, "+", L0 + zw, yl(i), {s: sl, w: 800}); D.T(ctx, t2, X[1], yl(i), {s: sl, w: 800, c: CY}); D.T(ctx, "= " + eu(tot), xt + wt / 2, yl(i), {s: sq0, w: 800}); }
      /* ---- ce qui reste ---- */
      var y3 = Y[2], yy = yz(2), fo = Math.max(1 - st.sol * 2, 0), fi = Math.max(st.sol * 2 - 1, 0); if (st.prix){ fo = 0; fi = 1; }
      if (fo > 0){ ctx.save(); ctx.globalAlpha = fo; D.raw(ctx, function(){ D.rr(ctx, 23, y3 + 7, 20, 20, 10); ctx.fillStyle = D.nt(ctx, D.INK); ctx.fill(); var w = D.dk(ctx) ? "#0d1421" : "#ffffff"; D.line(ctx, [[28.5, y3 + 14.5], [37.5, y3 + 14.5]], w, 2.3); D.line(ctx, [[28.5, y3 + 19.5], [37.5, y3 + 19.5]], w, 2.3); });
        D.T(ctx, fini && nx >= 0 && ny >= 0 ? "Il reste" : "Différence", 49, y3 + 17, {s: 14.5, w: 800, a: "left"});
        var s1 = D.ease(D.u(st.s, 0, 0.3)), s2 = D.ease(D.u(st.s, 0.33, 0.63)), s3 = D.u(st.s, 0.63, 0.72), s4 = D.u(st.s, 0.76, 0.88), s5 = D.ease(D.u(st.s, 0.86, 1));
        function vol(z, A, x, y, u, al){ if (u < 0.3) ART[z](ctx, A[0], A[1] + 16 * u, sz * (1 + 0.12 * Math.sin(u / 0.3 * 3.14)), al * (1 - u / 0.3)); else ART[z](ctx, x, y - 26 * (1 - (u - 0.3) / 0.7), sz, al * D.u(u, 0.3, 0.75)); }
        if (st.s > 0) for (z = 0; z < 2; z++){ var n1 = p * a[z], n2 = q * a[2 + z], N = Math.max(n1, n2), mi = Math.min(n1, n2), nr = N - mi;
          for (j = 0; j < N; j++){ var B0 = pos(N, j, X[z], yy, LB), B1 = j < mi ? B0 : pos(nr, j - mi, X[z], yy, LB), fx = D.lerp(B0[0], B1[0], s5), fy = D.lerp(B0[1], B1[1], s5), al = j < mi ? 1 - s4 : 1;
            if (j < n1){ var S0 = place(0, z, j); vol(z, S0, fx, fy, s1, al); }
            if (j < n2 && s2 > 0){ var S1 = place(1, z, j); vol(z, S1, fx, fy, s2, j >= n1 ? 0.45 : s2 < 1 ? al : 0); if (j >= n1) du(ctx, fx, fy, sz, s3); }
            if (j < mi && s3 > 0 && al > 0){ ctx.save(); ctx.globalAlpha = al * fo; D.line(ctx, [[fx - sz * 0.42, fy + sz * 0.34], [fx - sz * 0.42 + sz * 0.84 * s3, fy + sz * 0.34 - sz * 0.68 * s3]], D.RED, 3.6); ctx.restore(); } }
          if (!nr && s5 > 0){ ctx.save(); ctx.globalAlpha = s5 * fo; D.fit(ctx, z ? ["plus de croissant", "0 croissant"] : ["plus de café", "0 café"], X[z], yy, zw - 8, {s: 14.5, w: 800, c: D.GREEN}); ctx.restore(); } }
        else D.T(ctx, "?", L0 + zw, yy, {s: 34, w: 800, c: D.MUT});
        if (eli){ var zr = nx ? 0 : 1; ctx.save(); ctx.globalAlpha = fo * 0.9; ctx.strokeStyle = D.GREEN; ctx.lineWidth = 2.4; D.rr(ctx, X[zr] - zw / 2 + 5, y3 + 33, zw - 10, zh, 12); ctx.stroke(); ctx.restore(); }
        ticket(ctx, xt, y3 + 13, wt, hc - 50, fini ? eu(dt) + " €" : "?", eli ? D.GREEN : D.INK, mob ? 18.5 : 23, 1, 0);
        if (fini){ D.T(ctx, co(nx, "x").replace("0x", "0"), X[0], yl(2), {s: sq0, w: 800, c: nx ? CX : D.GREEN}); D.T(ctx, ny < 0 ? "−" : "+", L0 + zw, yl(2), {s: sq0, w: 800}); D.T(ctx, co(Math.abs(ny), "y").replace("0y", "0"), X[1], yl(2), {s: sq0, w: 800, c: ny ? CY : D.GREEN}); D.T(ctx, "= " + eu(dt), xt + wt / 2, yl(2), {s: sq0, w: 800, c: eli ? D.GREEN : D.INK}); }
        ctx.restore(); }
      if (fi > 0){ ctx.save(); ctx.globalAlpha = fi; var okx = st.prix || st.tx > 0.5, sg = Math.min(74, zw * 0.62), ze = (W - 44) / 2, XE = [22 + ze / 2, 22 + ze * 1.5]; D.T(ctx, "Prix trouvés", 22, y3 + 17, {s: 14.5, w: 800, a: "left"}); D.fit(ctx, st.prix || st.v2 >= 1 ? ["solution : (" + eu(E.x) + " ; " + eu(E.y) + ")"] : ["(1) : x + 2 × 1,20 = 4,70"], W - 22, y3 + 17, W - 150, {s: 14.5, w: 800, c: st.prix || st.v2 >= 1 ? D.GREEN : D.MUT, a: "right"});
        cafe(ctx, XE[0], yy + 4, sg * 1.12, okx ? 1 : 0.4); croissant(ctx, XE[1], yy + 4, sg * 1.18, 1); D.T(ctx, okx ? "x = " + eu(E.x) + " €" : "x = ?", XE[0], yl(2) - 2, {s: mob ? 19 : 23, w: 800, c: CX}); D.T(ctx, "y = " + eu(E.y) + " €", XE[1], yl(2) - 2, {s: mob ? 19 : 23, w: 800, c: CY}); ctx.restore(); }
      if (!on && !st.prix && st.p === 1 && st.q === 1 && seul === false && !E.nul && G.bt[0]) D.appel(ctx, G.bt[0][0], G.bt[0][1], 13, D.RED, st.T);
      V.end();
      /* ---- cases et note : jamais en avance sur l'image ---- */
      var vx = on ? st.tx > 0.5 : st.prix || eli, vv = on ? t >= 8.3 : st.prix || eli; ro.set(0, eqn(p * a[0], p * a[1], p * E.t1)); ro.set(1, eqn(q * a[2], q * a[3], q * E.t2));
      ro.set(2, on && t >= 12.5 ? "y = 1,20" : st.prix ? "—" : fini ? eqn(nx, ny, dt) : "?"); ro.set(3, E.nul && fini && !nx && !ny ? "introuvable" : vv ? "(" + (vx ? eu(E.x) : "?") + " ; " + eu(E.y) + ")" : "?");
      var ex = "Prix d'exemple, en euros.";
      if (on) nt(t < 8.3 ? "x est le prix d'un café, y celui d'un croissant. " + ex : t < 12.5 ? "Même nombre de cafés dans les deux paniers : la soustraction les élimine, il reste une équation à une inconnue. " + ex : t < 15.4 ? "On connaît y : on le remplace dans l'équation la plus simple, celle du panier 1. " + ex : "Le panier 1 a donné x ; le panier 2 sert à vérifier. " + ex, t >= 8.3 ? "ok" : "");
      else if (st.prix) nt("Vérification. Panier 1 : " + verif(a[0], a[1], E, E.t1) + ". Panier 2 : " + verif(a[2], a[3], E, E.t2) + ". Le couple (" + eu(E.x) + " ; " + eu(E.y) + ") vérifie les deux équations. " + ex, "ok");
      else if (!fini) nt("On calcule (1) × " + p + " − (2) × " + q + ", colonne par colonne. " + ex);
      else if (!nx && !ny) nt("L'équation (2) est le double de l'équation (1) : elle n'apprend rien de nouveau. Une infinité de couples (x ; y) convient, on ne peut pas trouver les prix. " + ex, "warn");
      else if (seul) nt(ny ? "x a disparu : " + (ny === 1 ? "" : eqn(0, ny, dt) + ", donc ") + "y = " + eu(E.y) + ". On remplace dans (1) : " + co(a[0], "x") + " = " + eu(E.t1) + " − " + (a[1] > 1 ? a[1] + " × " : "") + eu(E.y) + " = " + eu(a[0] * E.x) + (a[0] > 1 ? ", donc x = " + eu(E.x) : "") + ". " + ex : "y a disparu : " + (nx === 1 ? "" : eqn(nx, 0, dt) + ", donc ") + "x = " + eu(E.x) + ". On remplace dans (1) : " + co(a[1], "y") + " = " + eu(E.t1) + " − " + (a[0] > 1 ? a[0] + " × " : "") + eu(E.x) + " = " + eu(a[1] * E.y) + (a[1] > 1 ? ", donc y = " + eu(E.y) : "") + ". " + ex, "ok");
      else nt("Aucune inconnue n'a disparu. Compte les cafés : panier 1, " + p * a[0] + " ; panier 2, " + q * a[2] + ". Et les croissants : " + p * a[1] + " et " + q * a[3] + ". Change un multiplicateur pour égaliser une colonne. " + ex, "warn");
    }
    function verif(n, m, E, t){ return (n > 1 ? n + " × " : "") + eu(E.x) + " + " + (m > 1 ? m + " × " : "") + eu(E.y) + " = " + eu(t); }
    start(); k.draw(function(){ st.wake = 5; render(); });
    k.loop(function(){ var dt = tick(), z; st.T += dt;
      if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); }
      else { z = dt * 2.2; ["p", "q"].forEach(function(n){ var o = st[n] - st[n + "f"]; st[n + "f"] = Math.abs(o) <= z ? st[n] : st[n + "f"] + (o > 0 ? z : -z); }); if (st.pf === st.p && st.qf === st.q && st.s < 1 && !st.prix) st.s = Math.min(1, st.s + dt / 2.4); st.wake -= dt; }
      render(); }).play();
  }
});
})();
/* </v8 m3-c06-combinaison> */
SFA.sim({
  id:"m3-c06-poules", ch:"c06", tag:"Problème classique", titre:"Poules et lapins : têtes et pattes",
  resume:"Dans une cour, on compte T têtes et P pattes. Combien de poules et de lapins ?",
  but:"Règle T et P : la cour se remplit d'animaux et le graphique montre où se croisent les deux équations. Passe en mode essai-erreur pour chercher toi-même le nombre de lapins en comptant les pattes. Regarde quand il n'y a pas de réponse possible.",
  aRetenir:"Avec x poules et y lapins : x + y = T et 2x + 4y = P. On trouve y = (P − 2T) ÷ 2 et x = T − y. La solution doit être un entier positif ou nul.",
  piege:"Une solution mathématique n'est pas toujours une solution du problème : on ne peut pas avoir 2,5 lapins ni −3 poules.",
  build:function(k,S){
    var M3=window.M3, c=k.canvas(0,{ratio:1.3}), P=S.draw.palette, T0=S.draw.tint;
    var T=k.slider("Têtes T",4,30,1,14,""), Pa=k.slider("Pattes P",8,120,1,40,"");
    var tr=k.toggle("Mode essai-erreur : je choisis le nombre de lapins",false);
    var ly=k.slider("Lapins essayés",0,30,1,3,"");
    var ro=k.readouts(["Poules x","Lapins y","Vérification"]); var nt=k.note("");
    function hen(ctx,x,y,s,col){ ctx.save(); ctx.lineCap="round";
      ctx.strokeStyle=P.orange; ctx.lineWidth=Math.max(1.6,s*.06); ctx.beginPath(); ctx.moveTo(x-s*.1,y+s*.2); ctx.lineTo(x-s*.1,y+s*.42); ctx.moveTo(x+s*.1,y+s*.2); ctx.lineTo(x+s*.1,y+s*.42); ctx.stroke();
      ctx.fillStyle=col; ctx.beginPath(); ctx.ellipse(x,y+s*.02,s*.27,s*.22,0,0,7); ctx.fill();
      ctx.beginPath(); ctx.arc(x+s*.2,y-s*.2,s*.13,0,7); ctx.fill();
      ctx.fillStyle=P.red; ctx.beginPath(); ctx.arc(x+s*.2,y-s*.34,s*.05,0,7); ctx.fill();
      ctx.fillStyle=P.orange; ctx.beginPath(); ctx.moveTo(x+s*.31,y-s*.22); ctx.lineTo(x+s*.43,y-s*.18); ctx.lineTo(x+s*.31,y-s*.14); ctx.fill();
      ctx.fillStyle="#fff"; ctx.beginPath(); ctx.arc(x+s*.23,y-s*.22,s*.03,0,7); ctx.fill(); ctx.restore(); }
    function rab(ctx,x,y,s,col){ ctx.save(); ctx.lineCap="round";
      ctx.strokeStyle=P.grey; ctx.lineWidth=Math.max(1.6,s*.06); ctx.beginPath(); [-.2,-.08,.08,.2].forEach(function(d){ ctx.moveTo(x+s*d,y+s*.2); ctx.lineTo(x+s*d,y+s*.4); }); ctx.stroke();
      ctx.fillStyle=col; ctx.beginPath(); ctx.ellipse(x-s*.04,y+s*.04,s*.28,s*.2,0,0,7); ctx.fill();
      ctx.beginPath(); ctx.arc(x+s*.2,y-s*.12,s*.14,0,7); ctx.fill();
      ctx.beginPath(); ctx.ellipse(x+s*.16,y-s*.33,s*.045,s*.15,-.15,0,7); ctx.fill(); ctx.beginPath(); ctx.ellipse(x+s*.27,y-s*.32,s*.045,s*.15,.2,0,7); ctx.fill();
      ctx.fillStyle="#fff"; ctx.beginPath(); ctx.arc(x-s*.32,y+s*.02,s*.06,0,7); ctx.fill(); ctx.beginPath(); ctx.arc(x+s*.24,y-s*.15,s*.025,0,7); ctx.fillStyle=P.ink; ctx.fill(); ctx.restore(); }
    window.M3.fit(c,0.8,1.3);
    k.draw(function(){
      c.clear(); var ctx=c.ctx, t=T.value, p=Pa.value, fs=M3.sz(c,12.5), test=tr.value;
      var y=(p-2*t)/2, x=t-y, ok=Number.isInteger(y)&&y>=0&&x>=0;
      var yy=test?Math.min(ly.value,t):y, xx=t-yy, patt=2*xx+4*yy, tryOk=test&&patt===p;
      /* cour */
      var ah=c.H*0.4-10, ctop=10;
      var g=ctx.createLinearGradient(0,ctop,0,ctop+ah); g.addColorStop(0,"#eef6e6"); g.addColorStop(1,"#dcebcb"); S.draw.rrect(c,8,ctop,c.W-16,ah,12); ctx.fillStyle=g; ctx.fill(); ctx.strokeStyle="#c6dbb0"; ctx.lineWidth=1.5; ctx.stroke();
      var cell=44, rows, cols; for(;cell>=18;cell-=2){ rows=Math.max(1,Math.floor((ah-26)/cell)); cols=Math.ceil(t/rows); if(cols*cell<=c.W-28) break; }
      var nHens=Math.max(0,Math.round(test?xx:(ok?x:Math.max(0,Math.min(t,x)))));
      var nR=t-nHens; if(!test&&!ok){ nHens=0; nR=0; }
      var gx=(c.W-cols*cell)/2+cell/2, gy=ctop+14+cell*0.55;
      for(var i=0;i<t;i++){ var col=Math.floor(i/rows), row=i%rows, px=gx+col*cell, py=gy+row*cell;
        var kind=(!test&&!ok)?0:(i<nHens?1:2);
        if(kind===1) hen(ctx,px,py,cell,P.amber); else if(kind===2) rab(ctx,px,py,cell,"#8896aa"); else { ctx.save(); ctx.setLineDash([3,3]); ctx.strokeStyle=T0(P.grey,.6); ctx.lineWidth=1.4; ctx.beginPath(); ctx.arc(px,py,cell*.3,0,7); ctx.stroke(); ctx.restore(); S.draw.text(c,"?",px,py,{size:cell*.4,color:P.grey}); } }
      S.draw.label(c,t+" têtes",14,ctop+ah-10,{color:P.ink,size:fs-1,align:"left"});
      var pat=(test||ok)?patt:null;
      S.draw.label(c,(pat==null?"? pattes":pat+" pattes")+" (cible "+p+")",c.W-14,ctop+ah-10,{color:test?(tryOk?P.green:P.red):P.ink,size:fs-1,align:"right"});
      /* graphique */
      var gt=ctop+ah+14, ax=S.draw.axes(c,{x0:0,x1:30,y0:0,y1:30,xl:"poules x",yl:"lapins y",stepX:5,stepY:5,t:gt+6,b:34,r:12});
      S.draw.fn(c,ax,function(q){return t-q;},P.acc,2.6);
      S.draw.fn(c,ax,function(q){return (p-2*q)/4;},P.red,2.6);
      S.draw.legend(c,[[P.acc,"têtes : x + y = "+t],[P.red,"pattes : 2x + 4y = "+p]],c.W-14,gt+8,{align:"right"});
      if(x>=0&&y>=0&&x<=30&&y<=30) S.draw.dot(c,ax.X(x),ax.Y(y),7.5,ok?P.green:P.amber);
      if(test){ S.draw.dot(c,ax.X(xx),ax.Y(yy),6,tryOk?P.green:P.violet); S.draw.label(c,"essai",ax.X(xx)+8,ax.Y(yy)-14,{color:P.violet,size:fs-2,align:"left"}); }
      ro.set(0,S.fmt(x,1)); ro.set(1,S.fmt(y,1)); ro.set(2,ok?S.fmt(x,0)+" + "+S.fmt(y,0)+" = "+t+" ; "+S.fmt(2*x+4*y,0)+" pattes ✓":"—");
      if(test) nt.set(tryOk?"Trouvé : "+xx+" poules et "+yy+" lapins font "+patt+" pattes pour "+t+" têtes.":"Avec "+yy+" lapin(s) : "+xx+" × 2 + "+yy+" × 4 = "+patt+" pattes ("+(patt<p?"il en faut plus : ajoute des lapins":"trop : retire des lapins")+").",tryOk?"ok":"warn");
      else if(ok) nt.set(S.fmt(x,0)+" poules et "+S.fmt(y,0)+" lapins : "+S.fmt(x,0)+" × 2 + "+S.fmt(y,0)+" × 4 = "+S.fmt(p,0)+" pattes.","ok");
      else if(p%2===1) nt.set("P est impair : impossible, car poules et lapins ont un nombre pair de pattes.","warn");
      else if(y<0) nt.set("Pas assez de pattes pour "+t+" têtes : il faudrait un nombre négatif de lapins.","warn");
      else if(x<0) nt.set("Trop de pattes : il faudrait un nombre négatif de poules.","warn");
      else nt.set("Pas de solution entière pour ce couple (T ; P).","warn");
    });
  }
});
