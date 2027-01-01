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
/* Chapitre 7 : angles et isométrie */
window.M3 = window.M3 || {};
M3.wedge = function(c,cx,cy,startDeg,sweepDeg,r,fill,stroke){
  var ctx=c.ctx, a0=-startDeg*Math.PI/180, a1=-(startDeg+sweepDeg)*Math.PI/180;
  ctx.beginPath(); ctx.moveTo(cx,cy); ctx.arc(cx,cy,r,a0,a1,true); ctx.closePath();
  if(fill){ ctx.fillStyle=fill; ctx.fill(); } if(stroke){ ctx.strokeStyle=stroke; ctx.lineWidth=1.5; ctx.stroke(); }
};
/* <v8 m3-c07-paralleles> */
(function(){
var D = SFA.LX8;
/* refonte vague 8 (31/12/2026) : un passage à niveau vu du dessus ; deux rails (d₁) et (d₂), une route qui les coupe (la sécante).
   On déplace vraiment un angle d'un croisement à l'autre : il glisse (correspondants) ou fait un demi-tour (alternes), et on voit s'il se superpose */
var RD = Math.PI / 180, PI = Math.PI;
var NOM = {opp: "opposés par le sommet", corr: "correspondants", ai: "alternes-internes", ae: "alternes-externes", ci: "intérieurs du même côté"};
var TIT = {opp: "Opposés par le sommet", corr: "Correspondants", ai: "Alternes-internes", ae: "Alternes-externes", ci: "Intérieurs du même côté"};
var DEF = {opp: ["même croisement, côtés dans le prolongement", "même croisement, l'un en face de l'autre"], corr: ["même place à chaque croisement"], ai: ["entre les rails, de part et d'autre de la route"], ae: ["hors des rails, de part et d'autre de la route"], ci: ["entre les rails, du même côté de la route"]};
var DEB = {opp: [1, "NE"], corr: [1, "NE"], ai: [1, "SW"], ae: [1, "NW"], ci: [1, "SE"]}, OPP = {NE: "SW", SW: "NE", NW: "SE", SE: "NW"}, VIS = {NE: "SE", SE: "NE", NW: "SW", SW: "NW"};
function dedans(z){ return z[0] === 1 ? z[1][0] === "S" : z[1][0] === "N"; }
function autre(tp, z){ var o = 3 - z[0]; return tp === "opp" ? [z[0], OPP[z[1]]] : tp === "corr" ? [o, z[1]] : tp === "ci" ? [o, VIS[z[1]]] : [o, OPP[z[1]]]; }
/* secteur : [début, ouverture, direction du côté porté par le rail], en degrés, sens direct ; la = inclinaison du rail, T = inclinaison de la route */
function secteur(s, la, T){ var v = T - la; return s === "NE" ? [la, v, la] : s === "NW" ? [T, 180 - v, la + 180] : s === "SW" ? [la + 180, v, la + 180] : [T + 180, 180 - v, la + 360]; }
SFA.sim({
  id: "m3-c07-paralleles", ch: "c07", tag: "Parallèles et sécante",
  titre: "Deux parallèles et une sécante : quels angles sont égaux ?",
  resume: "Deux rails, une route qui les coupe : un angle glisse d'un croisement à l'autre et se superpose. Sauf si les rails ne sont pas parallèles !",
  but: "Choisis une paire d'angles et regarde le premier se déplacer sur le second. Fais tourner la route, clique sur un autre angle, puis penche le 2e rail pour voir ce qui se perd.",
  aRetenir: "Avec deux parallèles et une sécante, les angles correspondants, alternes-internes et alternes-externes sont égaux ; les angles intérieurs du même côté (entre les droites) font 180° au total. (Alternes-externes et intérieurs du même côté : à savoir reconnaître, pas à retenir.) Réciproquement, si deux angles alternes-internes ou correspondants sont égaux, les droites sont parallèles.",
  piege: "Ces égalités ne sont vraies que si les droites sont parallèles. Seuls les angles opposés par le sommet sont toujours égaux.",
  build: function(k, S){
    var VH = 572, c = k.canvas(VH, {studio: true}), V = D.view(c, VH), tick = D.clock(), G = {}, TF = 29.8;
    var st = {tp: "corr", z: [1, "NE"], th: 65, ep: 0, mv: 1, T: 0, wake: 5, drag: null, side: 1};
    var TP = k.seg("Paire d'angles", [["opp", "Opposés par le sommet"], ["corr", "Correspondants"], ["ai", "Alternes-internes"], ["ae", "Alternes-externes"], ["ci", "Intérieurs, même côté"]], "corr", function(v){ stop(); st.tp = v; st.z = DEB[v]; st.mv = 0; });
    var ST = k.slider("Inclinaison de la route (sécante)", 40, 140, 1, 65, "°", function(v){ stop(); st.th = v; st.mv = 1; }), SE = k.slider("Inclinaison du 2e rail", -20, 20, 1, 0, "°", function(v){ stop(); st.ep = v; st.mv = 1; });
    k.button("Déplacer l'angle", function(){ stop(); st.mv = 0; }, true);
    var demo = D.demo(k, function(){ drive(0); }), ro = k.readouts(["Angle 1", "Angle 2", "Relation", "Les deux rails"]), nt = D.note(k);
    function stop(){ if (demo.on){ st.th = Math.round(st.th); st.ep = Math.round(st.ep); st.mv = 1; } demo.stop(); sync(); }
    function sync(){ if (TP.value !== st.tp) TP.set(st.tp); if (ST.value !== Math.round(st.th)) ST.set(Math.round(st.th)); if (SE.value !== Math.round(st.ep)) SE.set(Math.round(st.ep)); }
    /* ---- démo : tout l'état se déduit du temps t ---- */
    function drive(t){ var e = function(a, b){ return D.ease(D.u(t, a, b)); }; st.th = D.lerp(100, 65, e(0.1, 1.5)); st.ep = 15 * e(18.6, 20);
      var p = t < 7.7 ? ["corr", 2.2, 4.2] : t < 13.2 ? ["ai", 8.1, 9.9] : t < 18.3 ? ["ci", 13.7, 15.4] : t < 25 ? ["corr", 20.2, 21.9] : ["opp", 25.4, 26.6]; st.tp = p[0]; st.z = p[0] === "opp" ? [2, "NE"] : DEB[p[0]]; st.mv = D.u(t, p[1], p[2]); sync(); }
    function titre(t){ return D.titre(t, [[0, "Quels angles sont égaux ?", ["une route coupe deux rails parallèles"]], [1.7, [["Un angle de 65°", D.OTX], [" glisse", D.INK]], ["le long de la route, vers l'autre croisement"]], [4.3, [["Correspondants : 65° = 65°", D.GREEN]], ["même place, et les rails sont parallèles : égaux", "même place, rails parallèles : égaux"]],
        [7.7, "Et de l'autre côté ?", ["l'angle fait un demi-tour autour du milieu M"]], [10, [["Alternes-internes : égaux", D.GREEN]], ["entre les rails, de part et d'autre de la route"]], [13.2, "Et du même côté ?", ["entre les rails, du même côté de la route"]], [15.5, [["115° + 65° = 180°", D.GREEN]], ["intérieurs, même côté : ensemble, un angle plat"]],
        [18.3, "Et si un rail penche ?", ["le 2e rail tourne de 15° : plus de parallèles", "le 2e rail tourne de 15°"]], [22, [["65° et 50° : plus égaux", D.RED]], ["correspondants, mais les rails ne sont plus parallèles", "les rails ne sont plus parallèles"]], [25, "Et au même croisement ?", ["un demi-tour autour du sommet"]], [26.7, [["Opposés : toujours égaux", D.GREEN]], ["50° = 50°, même sans parallèles"]]]); }
    /* ---- gestes : bout de la route, bout du 2e rail, clic sur un des huit angles ---- */
    function pointe(p){ if (!G.h) return null; if (Math.hypot(p.x - G.h[0], p.y - G.h[1]) < 24) return "th"; if (Math.hypot(p.x - G.r[0], p.y - G.r[1]) < 24) return "ep"; for (var i = 1; i < 3; i++){ var P = G.P[i], d = Math.hypot(p.x - P[0], p.y - P[1]); if (d > 5 && d < 68){ var a = Math.atan2(P[1] - p.y, p.x - P[0]) / RD, L = ["NE", "NW", "SW", "SE"]; for (var j = 0; j < 4; j++){ var s = secteur(L[j], P[2], st.th), u = ((a - s[0]) % 360 + 360) % 360; if (u < s[1]) return [i, L[j]]; } } } return null; }
    c.pointer(function(type, e){ var p = V.pt(e), z = pointe(p); if (type === "move" && !st.drag){ c.cv.style.cursor = !z ? "default" : z === "th" || z === "ep" ? "grab" : "pointer"; return; }
      if (type === "down" && z){ stop(); if (z === "th" || z === "ep"){ st.drag = z; st.mv = 1; return; } st.z = z; if (st.tp === "ai" && !dedans(z) || st.tp === "ci" && !dedans(z)) st.tp = "ae"; else if (st.tp === "ae" && dedans(z)) st.tp = "ai"; st.mv = 0; sync(); k.redraw(); return; } if (type === "up"){ st.drag = null; k.redraw(); return; } if (!st.drag || type === "down") return;
      if (st.drag === "th") st.th = D.clamp(Math.round(Math.atan2(Math.max(1, G.M[1] - p.y), p.x - G.M[0]) / RD), 40, 140); else { var a = Math.atan2(G.P[2][1] - p.y, p.x - G.P[2][0]) / RD; if (st.side < 0) a = Math.atan2(p.y - G.P[2][1], G.P[2][0] - p.x) / RD; st.ep = D.clamp(Math.round(a), -20, 20); } sync(); k.redraw(); });
    function coin(ctx, P, a0, v, r, col, o){ o = o || {}; ctx.save(); if (o.al != null) ctx.globalAlpha *= o.al; ctx.fillStyle = D.rgba(col, o.f == null ? 0.28 : o.f); ctx.beginPath(); ctx.moveTo(P[0], P[1]); ctx.arc(P[0], P[1], r, -a0 * RD, -(a0 + v) * RD, true); ctx.closePath(); ctx.fill(); if (o.w !== 0){ ctx.strokeStyle = col; ctx.lineWidth = o.w || 2.6; ctx.lineJoin = "round"; if (o.d) ctx.setLineDash(o.d); if (o.c){ ctx.stroke(); } else { ctx.beginPath(); ctx.arc(P[0], P[1], r, -a0 * RD, -(a0 + v) * RD, true); ctx.stroke(); } } ctx.restore(); }
    /* ---- image complète ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), dk = D.dk(ctx), on = demo.on, t = demo.t, T = st.th, E = st.ep, tp = st.tp, z1 = st.z, z2 = autre(tp, z1), i, mv = D.ease(st.mv), fait = st.mv >= 1, y0 = 90, hs = 384, gd = W >= 420, r = gd ? 56 : 46, y1 = y0 + (gd ? 114 : 122), DD = gd ? 164 : 144, y2 = y1 + DD, ct = Math.cos(T * RD) / Math.sin(T * RD), P1 = [W / 2 + DD / 2 * ct, y1, 0], P2 = [W / 2 - DD / 2 * ct, y2, E], P = [0, P1, P2], M = [W / 2, y1 + DD / 2], te = Math.tan(E * RD), dx = Math.cos(T * RD), dy = -Math.sin(T * RD);
      var s1 = secteur(z1[1], P[z1[0]][2], T), s2 = secteur(z2[1], P[z2[0]][2], T), v1 = Math.round(s1[1]), v2 = Math.round(s2[1]), par = Math.round(E) === 0, som = v1 + v2, ok = tp === "opp" || par, C1 = D.OTX, C2 = D.BLUE, A = P[z1[0]], B = P[z2[0]]; G.P = P; G.M = M;
      /* bandeau */
      if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2]); }
      else if (!fait) D.head(ctx, W, TIT[tp] + (tp === "ci" ? " ?" : " : égaux ?"), DEF[tp]);
      else if (tp === "ci") D.head(ctx, W, [[v1 + "° + " + v2 + "° = " + som + "°", ok ? D.GREEN : D.RED]], ok ? ["intérieurs, même côté : ensemble, un angle plat"] : ["intérieurs, même côté : pas 180°, les rails ne sont pas parallèles", "pas 180° : rails non parallèles"]);
      else if (ok) D.head(ctx, W, [[(tp === "opp" && W < 420 ? "Opposés" : TIT[tp]) + " : égaux", D.GREEN]], [v1 + "° = " + v2 + "° : " + DEF[tp][0], v1 + "° = " + v2 + "° : " + (tp === "opp" ? "toujours vrai" : tp === "corr" ? "même place" : tp === "ai" ? "entre les rails" : "hors des rails")]);
      else D.head(ctx, W, [[v1 + "° et " + v2 + "° : pas égaux", D.RED]], [NOM[tp] + ", mais les rails ne sont pas parallèles", "les rails ne sont pas parallèles"]);
      /* ---- voie ferrée et route vues du dessus ---- */
      D.card(ctx, 10, y0, W - 20, hs); ctx.save(); D.rr(ctx, 11, y0 + 1, W - 22, hs - 2, 12); ctx.clip(); var yb = function(x){ return y2 - (x - P2[0]) * te; }, rw = 23, far = 420, R1 = [P1[0] + dx * far, y1 + dy * far], R2 = [P2[0] - dx * far, y2 - dy * far], nx = -dy, ny = dx;
      D.raw(ctx, function(){ ctx.fillStyle = dk ? "#1b2b45" : "#f1efeb"; ctx.beginPath(); ctx.moveTo(0, y1 - 34); ctx.lineTo(W, y1 - 34); ctx.lineTo(W, yb(W) + 34); ctx.lineTo(0, yb(0) + 34); ctx.closePath(); ctx.fill();
        for (i = 0; i < 24; i++){ var x = 18 + i * 28; ctx.fillStyle = dk ? "#2b3c5a" : "#dfd5c6"; D.rr(ctx, x, y1 - 23, 12, yb(x + 6) + 23 - y1 + 23, 3); ctx.fill(); ctx.fillStyle = dk ? "rgba(255,255,255,.04)" : "rgba(255,255,255,.45)"; ctx.fillRect(x + 1.5, y1 - 21, 3, yb(x + 6) - y1 + 42); }
        ctx.beginPath(); ctx.moveTo(R1[0] + nx * rw, R1[1] + ny * rw); ctx.lineTo(R2[0] + nx * rw, R2[1] + ny * rw); ctx.lineTo(R2[0] - nx * rw, R2[1] - ny * rw); ctx.lineTo(R1[0] - nx * rw, R1[1] - ny * rw); ctx.closePath(); ctx.fillStyle = dk ? "#33435e" : "#d3dae4"; ctx.fill(); [1, -1].forEach(function(s){ D.line(ctx, [[R1[0] + s * nx * (rw - 3), R1[1] + s * ny * (rw - 3)], [R2[0] + s * nx * (rw - 3), R2[1] + s * ny * (rw - 3)]], dk ? "rgba(255,255,255,.32)" : "#ffffff", 2); });
        [[0, y1, W, y1], [0, yb(0), W, yb(W)]].forEach(function(q){ if (!dk) D.line(ctx, [[q[0], q[1] + 3], [q[2], q[3] + 3]], "rgba(15,27,45,.16)", 7); D.line(ctx, [[q[0], q[1]], [q[2], q[3]]], dk ? "#7f90ab" : "#56657b", 7); D.line(ctx, [[q[0], q[1] - 1], [q[2], q[3] - 1]], dk ? "#dbe4f1" : "#d5dde8", 2.2); }); });
      D.line(ctx, [R1, R2], D.INK, 2.8);
      /* parallèle à (d₁) menée par le croisement d'arrivée, quand un rail penche */
      if (!par && fait && tp !== "opp"){ var la1 = P[z1[0]][2] * RD; D.line(ctx, [[B[0] - 400 * Math.cos(la1), B[1] + 400 * Math.sin(la1)], [B[0] + 400 * Math.cos(la1), B[1] - 400 * Math.sin(la1)]], D.RED, 1.8, [6, 5]); }
      /* les huit angles, puis la paire choisie */
      [1, 2].forEach(function(n){ ["NE", "NW", "SW", "SE"].forEach(function(s){ if (n === z1[0] && s === z1[1] || n === z2[0] && s === z2[1]) return; var q = secteur(s, P[n][2], T); coin(ctx, P[n], q[0], q[1], gd ? 22 : 19, D.MUT, {f: 0.1, w: 1.3}); }); });
      var vu1 = !on || t > 1.6; if (vu1) coin(ctx, A, s1[0], s1[1], r, C1); if (!on || t > 1.6) coin(ctx, B, s2[0], s2[1], r, C2, {f: fait ? 0.28 : 0.1, d: fait ? null : [5, 4]});
      var rot = tp === "corr" || tp === "ci" ? 0 : 180 * mv, Q; if (tp === "opp") Q = A; else if (rot || tp === "ai" || tp === "ae"){ var an = rot * RD, ax = A[0] - M[0], ay = A[1] - M[1]; Q = [M[0] + ax * Math.cos(an) + ay * Math.sin(an), M[1] - ax * Math.sin(an) + ay * Math.cos(an)]; } else Q = [D.lerp(A[0], B[0], mv), D.lerp(A[1], B[1], mv)];
      if ((tp === "ai" || tp === "ae") && st.mv > 0){ D.disc(ctx, M[0], M[1], 4.5, D.INK); D.T(ctx, "M", M[0] + (T <= 90 ? 15 : -15), M[1] + 5, {s: 14.5, w: 800, halo: true}); if (st.mv < 1) D.line(ctx, [A, Q], D.rgba(C1, 0.5), 1.6, [4, 4]); }
      if (vu1 && st.mv > 0) coin(ctx, Q, s1[0] + rot, s1[1], r + 7, C1, {f: fait ? 0.08 : 0.34, c: 1, d: fait ? [6, 4] : null, w: 2.6});
      /* écart quand les côtés ne se superposent pas */
      if (fait && !ok){ var m0 = s1[2] + (tp === "ai" || tp === "ae" ? 180 : 0), ec = ((s2[2] - m0) % 360 + 540) % 360 - 180; coin(ctx, B, ec > 0 ? m0 : m0 + ec, Math.abs(ec), r + 30, D.RED, {f: 0.4, w: 2.2}); }
      if (fait && ok && tp === "ci"){ var b0 = z2[1] === "NE" || z2[1] === "SE" ? T + 180 : T; coin(ctx, B, b0, 180, r + 16, D.GREEN, {f: 0, w: 3}); }
      function val(s, C, v, col, q){ var b = (s[0] + s[1] / 2) * RD, d = Math.max(r + 21, 15 / Math.sin(Math.min(90, s[1] / 2) * RD)) + (q || 0); D.T(ctx, v, D.clamp(C[0] + d * Math.cos(b), 32, W - 32), C[1] - d * Math.sin(b), {s: 17, w: 800, c: col, halo: true}); }
      if (vu1) val(s1, A, v1 + "°", C1); if (vu1) val(s2, B, fait ? v2 + "°" : "?", C2, fait ? (tp === "ci" && ok ? 12 : 8) : 0);
      [P1, P2].forEach(function(q){ D.disc(ctx, q[0], q[1], 4.5, D.INK); });
      /* noms et poignées : du côté libre de chaque rail */
      if (!st.drag) st.side = T <= 90 ? 1 : -1; var sd = st.side, x1l = sd > 0 ? 31 : W - 31, xr = sd > 0 ? W - 30 : 30, yr = yb(xr), L = Math.min((y1 - y0 - 24) / Math.sin(T * RD), (W / 2 - 32 - Math.abs(P1[0] - W / 2)) / Math.max(0.01, Math.abs(dx))), hx = P1[0] + dx * L, hy = y1 + dy * L; G.h = [hx, hy]; G.r = [xr, yr];
      D.T(ctx, "(d_{1})", x1l, y1 - 18, {s: 15, w: 800, c: D.INK, halo: true}); D.T(ctx, "(d_{2})", xr - sd * 3, yr + 23, {s: 15, w: 800, c: D.INK, halo: true}); if (hy - y0 > 38) D.T(ctx, "sécante", D.clamp(hx, 46, W - 46), hy - 20, {s: 13.5, w: 800, c: D.INK, halo: true}); else D.T(ctx, "sécante", hx - (T <= 90 ? 1 : -1) * 14, hy, {s: 13.5, w: 800, c: D.INK, a: T <= 90 ? "right" : "left", halo: true});
      if (!on){ if (st.drag !== "th") D.appel(ctx, hx, hy, 8, D.INK, st.T); if (st.drag !== "ep") D.appel(ctx, xr, yr, 8, D.INK, st.T); D.dot(ctx, xr, yr, D.INK, 7); } D.dot(ctx, hx, hy, D.INK, on ? 5 : 7);
      ctx.restore();
      /* ---- carte du bas : les deux angles côte à côte ---- */
      var yc = y0 + hs + 8, hb = VH - 10 - yc, ym = yc + 50, s = W < 420 && fait && tp === "ci" ? 19.5 : 25, mont = !on || t > 1.6; D.card(ctx, 10, yc, W - 20, hb); D.fit(ctx, mont ? [TIT[tp] + " : " + DEF[tp][0], DEF[tp][DEF[tp].length - 1]] : ["huit angles : lesquels sont égaux ?"], 24, yc + 17, W - 48, {s: 13.5, w: 700, c: D.MUT, a: "left"});
      var t1 = v1 + "°", t2 = fait ? v2 + "°" : "?", sg = !fait ? "et" : tp === "ci" ? "+" : ok ? "=" : "≠", t3 = fait && tp === "ci" ? "= " + som + "°" : "", ic = s < 25 ? 38 : 46, gp = s < 25 ? 8 : 14, w1 = D.tw(ctx, t1, s, 800), w2 = D.tw(ctx, t2, s, 800), wg = D.tw(ctx, sg, s, 800), w3 = t3 ? D.tw(ctx, t3, s, 800) + 12 : 0, xx = W / 2 - (2 * ic + 12 + w1 + w2 + wg + 2 * gp + w3) / 2;
      function icone(x, q, col, f){ var b = (q[0] + q[1] / 2) * RD, ri = s < 25 ? 19 : 24, cx = x + ic / 2 - Math.cos(b) * ri * 0.5, cy = ym + Math.sin(b) * ri * 0.5; coin(ctx, [cx, cy], q[0], q[1], ri, col, {f: f, c: 1, w: 2.2, d: f < 0.2 ? [4, 3] : null}); }
      if (mont){ icone(xx, s1, C1, 0.28); xx += ic + 6; D.T(ctx, t1, xx, ym, {s: s, w: 800, c: C1, a: "left"}); xx += w1 + gp; D.T(ctx, sg, xx, ym, {s: s, w: 800, c: !fait ? D.MUT : ok ? D.GREEN : tp === "ci" ? D.INK : D.RED, a: "left"}); xx += wg + gp; icone(xx, s2, C2, fait ? 0.28 : 0.08); xx += ic + 6; D.T(ctx, t2, xx, ym, {s: s, w: 800, c: C2, a: "left"}); xx += w2 + 12; if (t3) D.T(ctx, t3, xx, ym, {s: s, w: 800, c: ok ? D.GREEN : D.RED, a: "left"}); }
      V.end();
      ro.set(0, mont ? v1 + "°" : "?"); ro.set(1, fait ? v2 + "°" : "?"); ro.set(2, !fait ? "?" : tp !== "ci" && ok ? "égaux" : som === 180 ? "supplémentaires" : "ni égaux ni supplémentaires"); ro.set(3, par ? "parallèles" : "non parallèles : " + Math.abs(Math.round(E)) + "°");
      if (!fait) nt(on && t < 1.7 ? "La route joue le rôle de la sécante, les rails celui des droites (d₁) et (d₂). Les angles sont des valeurs d'exemple." : "L'angle orange se déplace sans changer d'ouverture. Va-t-il " + (tp === "ci" ? "compléter l'angle bleu ?" : "recouvrir exactement l'angle bleu ?"));
      else if (tp === "opp") nt("Opposés par le sommet : un demi-tour autour du sommet envoie l'un sur l'autre. C'est vrai pour toutes les droites sécantes, même si les rails ne sont pas parallèles.", "ok");
      else if (!par) nt("Le trait rouge est la parallèle à l'autre rail. Il reste " + Math.abs(Math.round(E)) + "° d'écart entre les côtés : " + (tp === "ci" ? "la somme vaut " + som + "°, pas 180°." : v1 + "° et " + v2 + "° ne sont pas égaux."), "warn");
      else if (tp === "ci") nt("Le côté commun est le rail : les deux angles réunis forment un angle plat le long de la route. Ces deux angles sont supplémentaires.", "ok");
      else nt((tp === "corr" ? "L'angle a glissé le long de la route : comme (d₁) et (d₂) sont parallèles, les côtés se superposent." : "Le demi-tour autour de M, milieu des deux croisements, échange les deux parallèles : les côtés se superposent.") + (T === 90 ? " Ici la route est perpendiculaire aux rails : les huit angles valent 90°." : ""), "ok"); }
    drive(0); k.draw(function(){ st.wake = 5; render(); });
    k.loop(function(){ var dt = tick(); st.T += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else if (st.mv < 1){ st.mv = Math.min(1, st.mv + dt / 1.7); st.wake = 5; } if (demo.on || (st.wake -= dt) > 0) render(); }).play();
  }
});
})();
/* </v8 m3-c07-paralleles> */
SFA.sim({
  id:"m3-c07-somme", ch:"c07", tag:"À la souris", titre:"La somme des angles d'un triangle : arrache les coins",
  resume:"Déforme le triangle, puis réaligne ses trois coins sur une droite : ils forment un angle plat.",
  but:"Glisse les sommets du triangle. Puis fais glisser le curseur pour déplacer les trois angles sur la droite du bas.",
  aRetenir:"Dans tout triangle, la somme des angles vaut 180°. Les trois coins mis côte à côte forment un angle plat.",
  piege:"Ne mesure pas à l'œil : une figure dessinée n'est jamais une preuve. C'est la propriété qui donne 180°, pas le dessin.",
  build:function(k,S){
    var c=k.canvas(0,{ratio:1.0}), P=S.draw.palette;
    var V=[[0.14,0.5],[0.86,0.42],[0.42,0.06]], sel=-1;
    var tt=k.slider("Réaligner les coins",0,1,0.01,0,"");
    var lp=k.loop(function(dt){ var v=tt.value+dt*0.5; if(v>=1){ v=1; lp.pause(); } tt.set(v); k.redraw(); });
    k.button("Arracher les coins (animation)",function(){ if(tt.value>=1) tt.set(0); lp.play(); },true);
    k.button("Triangle quelconque",function(){ V[0]=[0.14,0.5];V[1]=[0.86,0.42];V[2]=[0.42,0.06]; lp.pause(); tt.set(0); });
    k.button("Triangle obtus",function(){ V[0]=[0.1,0.46];V[1]=[0.9,0.46];V[2]=[0.2,0.06]; lp.pause(); tt.set(0); });
    var ro=k.readouts(["Angle A","Angle B","Angle C","Somme"]); var nt=k.note("");
    function pos(){ var W=c.W,H=c.H; return V.map(function(v){ return [v[0]*W, 34+v[1]*H*0.9]; }); }
    c.pointer(function(t,p){
      var ps=pos();
      if(t==="down"){ var best=-1,bd=34; ps.forEach(function(q,i){ var d=Math.hypot(p.x-q[0],p.y-q[1]); if(d<bd){bd=d;best=i;} }); sel=best; }
      if((t==="down"||t==="drag")&&sel>=0){ V[sel]=[Math.max(0.03,Math.min(0.97,p.x/c.W)),Math.max(0,Math.min(0.55,(p.y-34)/(c.H*0.9)))]; k.redraw(); }
      if(t==="up") sel=-1;
    });
    function angleAt(ps,i){ var A=ps[i],B=ps[(i+1)%3],C=ps[(i+2)%3];
      var dB=Math.atan2(-(B[1]-A[1]),B[0]-A[0])*180/Math.PI, dC=Math.atan2(-(C[1]-A[1]),C[0]-A[0])*180/Math.PI;
      var df=((dC-dB)%360+360)%360, st,sw; if(df<=180){st=dB;sw=df;}else{st=dC;sw=360-df;} return {start:st,sweep:sw}; }
    window.M3.fit(c,0.72,1.0);
    k.draw(function(){
      c.clear(); var ps=pos(), t=tt.value, ctx=c.ctx, cols=[P.red,P.acc,P.green], names=["A","B","C"];
      ctx.beginPath(); ctx.moveTo(ps[0][0],ps[0][1]); ctx.lineTo(ps[1][0],ps[1][1]); ctx.lineTo(ps[2][0],ps[2][1]); ctx.closePath(); ctx.fillStyle="rgba(30,63,143,.07)"; ctx.fill(); ctx.strokeStyle=P.ink; ctx.lineWidth=2.4; ctx.stroke();
      var yb=c.H*0.88, qx=c.W/2; S.draw.line(c,qx-c.W*0.44,yb,qx+c.W*0.44,yb,P.grey,2.4); if(t>0.02) S.draw.text(c,"droite",qx+c.W*0.44-4,yb+14,{size:11,color:P.grey,align:"right"});
      var cum=0, tot=0, ang=[];
      for(var i=0;i<3;i++){ var a=angleAt(ps,i); ang.push(a); tot+=a.sweep; }
      for(i=0;i<3;i++){ var a2=ang[i], r=Math.min(46,c.W*0.14), tgtStart=cum;
        var d=(((tgtStart-a2.start)%360)+540)%360-180, st=a2.start+d*t;
        var cx=ps[i][0]+(qx-ps[i][0])*t, cy=ps[i][1]+(yb-ps[i][1])*t;
        M3.wedge(c,cx,cy,st,a2.sweep,r,cols[i],"#fff");
        var mid=(st+a2.sweep/2)*Math.PI/180; S.draw.text(c,names[i]+" "+S.fmt(a2.sweep,0)+"°",cx+Math.cos(mid)*(r+17),cy-Math.sin(mid)*(r+17),{size:M3.sz(c,12.5),color:cols[i],bg:"rgba(255,255,255,.85)"});
        cum+=a2.sweep; }
      ps.forEach(function(q,i){ if(t<0.02) window.M3.handle(c,q[0],q[1],cols[i],false,8); else S.draw.dot(c,q[0],q[1],4,P.ink); });
      if(t<0.01) S.draw.text(c,"Glisse les sommets du triangle",c.W/2,16,{size:12,color:P.grey});
      if(t>0.97){ ctx.save(); ctx.strokeStyle=P.ink; ctx.lineWidth=2; ctx.setLineDash([4,4]); ctx.beginPath(); ctx.arc(qx,yb,Math.min(46,c.W*0.14)+34,Math.PI,2*Math.PI); ctx.stroke(); ctx.restore(); S.draw.label(c,"angle plat : "+S.fmt(tot,0)+"°",qx,yb-Math.min(46,c.W*0.14)-52,{color:P.ink,size:M3.sz(c,14)}); }
      var flat=false; for(i=0;i<3;i++){ var q1=ps[i], q2=ps[(i+1)%3]; if(Math.hypot(q1[0]-q2[0],q1[1]-q2[1])<4) flat=true; }
      var area2=Math.abs((ps[1][0]-ps[0][0])*(ps[2][1]-ps[0][1])-(ps[2][0]-ps[0][0])*(ps[1][1]-ps[0][1])); if(area2<6) flat=true;
      if(flat){ for(i=0;i<3;i++) ro.set(i,"—"); ro.set(3,"—"); nt.set("Triangle aplati (sommets confondus ou alignés) : les angles ne sont pas définis. Écarte les sommets.","warn"); return; }
      for(i=0;i<3;i++) ro.set(i,S.fmt(ang[i].sweep,1)+"°");
      ro.set(3,S.fmt(tot,1)+"°");
      nt.set(t>0.95?"Les trois coins forment ensemble un angle plat : 180°.":"Déforme le triangle : la somme reste 180° (au dixième de degré près).","ok");
    });
  }
});
/* <v8 m3-c07-construction> */
(function(){
var D = SFA.LX8;
/* refonte vague 8 (31/12/2026) : une feuille, une règle, un compas, un rapporteur ; on trace vraiment la construction et on compte les triangles obtenus.
   Repère : A = (0 ; 0), B = (AB ; 0), en centimètres ; C au-dessus de (AB) */
var RD = Math.PI / 180, PI = Math.PI, nz = function(v, d){ return D.nz(v, d == null ? 2 : d); }, ap = function(v, d){ return D.sg(v, d) + D.nz(v, d); }, pt = function(r, a){ return [r * Math.cos(a), r * Math.sin(a)]; };
var UTILE = {ccc: ["c", "b", "a"], cac: ["c", "b", "A"], aca: ["c", "A", "B"], aaa: ["A", "B", "c"], cca: ["c", "a", "A"]};
/* figure complète d'un cas : sommets C possibles, arcs [centre, rayon, début, fin], longueur des demi-droites, cadre utile */
function figure(m, q){ var g = {C: [], m: m}, A = q.A * RD, B = q.B * RD, c = q.c, a = q.a, b = q.b, x, d, X = [-0.9, c + 0.9], Y = [m === "aca" || m === "aaa" ? 4 : 7.5], i;
  function arc(P, r, s){ var lo = Math.max(0, s[0]), hi = Math.min(PI, s[1]); for (i = 0; i <= 6; i++){ d = pt(r, lo + (hi - lo) * i / 6); X.push(P + d[0]); Y.push(d[1] + 0.5); } return [P, r, lo, hi]; }
  if (m === "ccc"){ if (a + b > c && a + c > b && b + c > a){ x = (b * b + c * c - a * a) / (2 * c); g.C.push([x, Math.sqrt(b * b - x * x)]); d = Math.atan2(g.C[0][1], x); g.a1 = arc(0, b, [d - 0.42, d + 0.42]); d = Math.atan2(g.C[0][1], x - c); g.a2 = arc(c, a, [d - 0.42, d + 0.42]); }
    else { g.a1 = arc(0, b, a >= b + c ? [PI - 1.35, PI] : [0, 1.35]); g.a2 = arc(c, a, b >= a + c ? [0, 1.35] : [PI - 1.35, PI]); g.plat = Math.abs(a + b - c) < 1e-9 ? [b, 0] : Math.abs(a - b - c) < 1e-9 ? [-b, 0] : Math.abs(b - a - c) < 1e-9 ? [b, 0] : null; } }
  if (m === "cac"){ g.C.push(pt(b, A)); g.a1 = arc(0, b, [A - 0.3, A + 0.3]); g.rA = b + 1.1; }
  if (m === "aca" || m === "aaa"){ if (q.A + q.B < 180){ d = c / Math.sin(A + B); g.C.push(pt(d * Math.sin(B), A)); g.rA = d * Math.sin(B) + 1.4; g.rB = d * Math.sin(A) + 1.4; if (180 - q.A - q.B < 40){ g.rA -= 0.9; g.rB -= 0.9; } } else g.rA = g.rB = 7.5; g.loin = g.C.length && g.C[0][1] > 14.5; if (g.loin){ g.rA = 15.5 / Math.sin(A); g.rB = 15.5 / Math.sin(B); } }
  if (m === "cca"){ g.h = c * Math.sin(A); g.pied = pt(c * Math.cos(A), A); d = a * a - g.h * g.h; (Math.abs(d) < 1e-9 ? [0] : d > 0 ? [Math.sqrt(d), -Math.sqrt(d)] : []).forEach(function(z){ var t = c * Math.cos(A) + z; if (t > 1e-9) g.C.push(pt(t, A)); });
    var T = g.C.map(function(p){ return Math.atan2(p[1], p[0] - c); }); if (!T.length) T = [q.A < 90 ? PI / 2 + A : PI]; g.a2 = arc(c, a, [Math.min.apply(null, T) - (g.C.length ? Math.max(0.24, 1 / a) : 0.7), Math.max.apply(null, T) + (g.C.length ? 0.3 : 0.7)]); g.rA = Math.max(6.5, g.C.length ? Math.hypot(g.C[0][0], g.C[0][1]) + 1 : 0); }
  if (g.C.length && !g.loin) g.C.forEach(function(p){ X.push(p[0] - 0.8, p[0] + 0.8); Y.push(p[1] + 1); }); if (g.rA){ d = pt(g.rA, A); X.push(d[0] - 0.4, d[0] + 0.4); Y.push(d[1] + 0.5); } if (g.rB){ d = pt(g.rB, PI - B); X.push(c + d[0] - 0.4, c + d[0] + 0.4); Y.push(d[1] + 0.5); }
  if (m === "cca" && !g.C.length) X.push(c + 1.8);
  g.x0 = Math.min.apply(null, X); g.x1 = Math.max.apply(null, X); g.y1 = Math.max.apply(null, Y); g.n = m === "aaa" && g.C.length ? 9 : g.C.length; return g; }
/* ce qu'on conclut : grand titre, phrase, note, case */
function bilan(m, q, g){ var c = nz(q.c, 1), b = nz(q.b, 1), a = nz(q.a, 1), R = {}, S = [q.c, q.b, q.a].sort(function(x, y){ return x - y; }), so = nz(S[0], 1) + " + " + nz(S[1], 1), G = nz(S[2], 1), som = q.A + q.B, un = [["Un seul triangle", D.GREEN]], zero = [["Aucun triangle", D.RED]];
  R.n = g.n === 9 ? "une infinité" : g.n === 0 ? "aucun" : g.n === 1 ? "un seul" : "deux"; R.k = g.n === 1 && m !== "cca" ? "ok" : "warn";
  if (m === "ccc"){ R.cond = so + (S[0] + S[1] > S[2] ? " > " : S[0] + S[1] < S[2] ? " < " : " = ") + G; if (g.n){ R.t = un; R.s = [R.cond + " : les deux arcs se coupent en C"]; var an = Math.acos((q.b * q.b + q.c * q.c - q.a * q.a) / (2 * q.b * q.c)) / RD; R.d = "angle A" + ap(an, 1) + "°"; R.note = "CCC : trois côtés donnés, un seul triangle. Le croisement des arcs sous (AB) donnerait le même triangle, retourné : il est superposable."; }
    else { R.t = zero; R.d = "pas de sommet C"; R.s = g.plat ? [R.cond + " : A, B et C sont alignés"] : [R.cond + " : les arcs ne se coupent pas"]; R.note = g.plat ? "Les deux petits côtés mis bout à bout font exactement le grand : la figure est aplatie, ce n'est pas un triangle." : "Les deux petits côtés mis bout à bout sont plus courts que le grand : la figure ne peut pas se refermer. Il faut " + so + " > " + G + ", et c'est faux."; } }
  if (m === "cac"){ var bc = Math.hypot(g.C[0][0] - q.c, g.C[0][1]); R.t = un; R.s = ["l'angle est compris entre les deux côtés donnés", "l'angle est entre les deux côtés donnés"]; R.cond = "toujours possible"; R.d = "BC" + ap(bc, 2) + " cm"; R.note = "CAC : l'angle A est compris entre [AB] et [AC]. Le point C est fixé, donc le troisième côté aussi : BC" + ap(bc, 2) + " cm."; }
  if (m === "aca" || m === "aaa"){ R.cond = q.A + "° + " + q.B + "°" + (som < 180 ? " < " : som > 180 ? " > " : " = ") + "180°"; R.d = g.C.length ? "angle C = " + (180 - som) + "°" : "pas de sommet C";
    if (!g.C.length){ R.t = zero; R.s = [R.cond + (som === 180 ? " : demi-droites parallèles" : " : les demi-droites s'écartent"), R.cond + " : pas de point C"]; R.note = "Dans un triangle, les trois angles font 180° au total. Ici deux angles font déjà " + som + "° : les demi-droites ne se rejoignent pas."; }
    else if (m === "aca"){ R.t = un; R.s = [R.cond + " : les demi-droites se coupent en C", R.cond + " : un seul point C"]; R.note = "ACA : le côté [AB] est compris entre les deux angles donnés. Les deux demi-droites se coupent en un seul point C" + (g.loin ? ", ici hors de la feuille." : "."); }
    else { R.t = [["Une infinité de triangles", D.OTX]]; R.s = ["mêmes angles, tailles différentes : semblables", "mêmes angles, mais pas la même taille"]; R.note = "AAA : les angles fixent la forme, pas la taille. Ces triangles sont semblables, ils ne sont pas superposables. Glisse B : les angles ne changent pas."; } }
  if (m === "cca"){ var L = g.C.map(function(p){ return Math.hypot(p[0], p[1]); }), hh = "h" + ap(g.h, 2); R.d = L.length ? "AC" + ap(L[0], 2) + (L[1] ? " ou" + ap(L[1], 2).replace(" = ", " ") : "") + " cm" : "pas de sommet C";
    R.cond = q.A >= 90 ? "BC " + (q.a > q.c ? "> AB" : "≤ AB") : g.n === 2 ? "h < BC < AB" : !g.n ? "BC < h" : q.a >= q.c ? "BC ≥ AB" : "BC = h";
    if (g.n === 2){ R.t = [["Deux triangles différents", D.OTX]]; R.s = ["même AB, même BC, même angle A : ça ne suffit pas", "même AB, même BC, même angle A"]; R.note = "CCA : l'angle A n'est pas compris entre [AB] et [BC]. L'arc coupe la demi-droite en deux points, C₁ et C₂ : ces données ne suffisent pas."; }
    else if (g.n){ R.t = un; R.s = R.cond === "BC = h" ? ["BC = h : l'arc touche la demi-droite en un point", "BC = h : l'arc la touche en un seul point"] : [q.a > q.c ? "BC > AB : l'arc coupe la demi-droite une seule fois" : "BC = AB : l'arc passe par A, il reste un seul point C", "BC " + (q.a > q.c ? ">" : "=") + " AB : un seul point C"]; R.note = "Un seul triangle ici, mais CCA ne le garantit pas : " + (R.cond === "BC = h" ? "allonge un peu BC et tu en auras deux." : q.A < 90 ? "raccourcis BC et tu en auras deux, puis aucun." : "avec un angle A aigu, on peut en avoir deux."); }
    else { R.t = zero; R.s = [q.A < 90 ? "BC = " + a + " cm est plus petit que " + hh + " cm" : "angle A ≥ 90° : il faudrait BC > AB"]; R.note = "BC est trop court : l'arc de centre B " + (q.A >= 90 && q.a >= q.c ? "ne rencontre la demi-droite issue de A qu'en A, ce n'est pas un triangle." : "n'atteint pas la demi-droite issue de A.") + (q.A < 90 ? " Il faut au moins " + hh + " cm, la distance de B à cette demi-droite." : ""); } }
  return R; }
SFA.sim({
  id: "m3-c07-construction", ch: "c07", tag: "Isométrie",
  titre: "Construire un triangle à la règle et au compas : combien de solutions ?",
  resume: "Trois côtés donnés : un seul triangle, ou aucun si deux côtés sont trop courts. Deux côtés et un angle mal placé : parfois deux !",
  but: "Choisis ce qu'on te donne (3 côtés, 2 côtés et l'angle compris, etc.) et regarde la construction se tracer. Puis glisse B, un arc de compas ou une demi-droite : combien de triangles peux-tu obtenir ?",
  aRetenir: "Deux triangles sont égaux (isométriques, superposables) s'ils ont en commun trois côtés (CCC), deux côtés et l'angle compris (CAC), ou un côté et ses deux angles adjacents (ACA). Trois angles (AAA) donnent seulement des triangles semblables. Avec trois côtés, il faut que le plus grand soit plus court que la somme des deux autres.",
  piege: "Deux côtés et un angle non compris entre eux (CCA) peuvent donner 0, 1 ou 2 triangles : ce n'est pas un cas d'égalité.",
  build: function(k, S){
    var VH = 584, c = k.canvas(VH, {studio: true}), V = D.view(c, VH), tick = D.clock(), G = {h: []}, TF = 28.5, INF = 99;
    var st = {m: "ccc", c: 8, b: 5, a: 6, A: 40, B: 60, tau: INF, T: 0, wake: 5, drag: null, vw: null}, SL = {};
    var CS = k.seg("Ce qu'on te donne", [["ccc", "CCC"], ["cac", "CAC"], ["aca", "ACA"], ["aaa", "AAA"], ["cca", "CCA"]], "ccc", function(v){ demo.stop(); st.m = v; st.tau = 0; st.vw = null; if (v === "cca" && figure(v, st).n !== 2){ st.c = 8; st.a = 6; st.A = 40; } sync(); });
    function curseur(q, lab, mn, mx, stp, v, u){ SL[q] = k.slider(lab, mn, mx, stp, v, u, function(w){ stop(); st[q] = w; st.vw = null; }); }
    curseur("c", "Côté AB", 2, 10, 0.5, 8, "cm"); curseur("b", "Côté AC", 2, 10, 0.5, 5, "cm"); curseur("a", "Côté BC", 2, 10, 0.5, 6, "cm"); curseur("A", "Angle A", 20, 150, 5, 40, "°"); curseur("B", "Angle B", 20, 150, 5, 60, "°");
    k.button("Refaire la construction", function(){ stop(); st.tau = 0; }, true);
    var demo = D.demo(k, function(){ drive(0); }), ro = k.readouts(["Données", "Condition", "Triangles possibles", "On en déduit"]), nt = D.note(k);
    function stop(){ demo.stop(); st.tau = INF; }
    function sync(){ if (CS.value !== st.m) CS.set(st.m); ["c", "b", "a", "A", "B"].forEach(function(q){ if (SL[q].value !== st[q]) SL[q].set(st[q]); var e = SL[q].el.closest(".ctl"), v = UTILE[st.m].indexOf(q) < 0 ? "none" : ""; if (e && e.style.display !== v) e.style.display = v; }); }
    /* ---- étapes d'une construction : [genre, début, fin] ---- */
    var DUR = {base: 1.4, arcA: 2.3, arcB: 2.4, demiA: 1.9, demiB: 1.9, tri: 0.9, taille: 1.8}, SUITE = {ccc: ["base", "arcA", "arcB", "tri"], cac: ["base", "demiA", "arcA", "tri"], aca: ["base", "demiA", "demiB", "tri"], aaa: ["base", "demiA", "demiB", "tri", "taille"], cca: ["base", "demiA", "arcB", "tri"]};
    function etapes(){ var t = 0; return SUITE[st.m].map(function(z){ var r = [z, t, t + DUR[z]]; t += DUR[z] + 0.15; return r; }); }
    var PH = [[0, "ccc", 5, 6, [["base", 0.15, 1.5], ["arcA", 1.7, 4.2], ["arcB", 4.4, 6.9], ["tri", 7, 8]]], [10.8, "ccc", 3, 4, [["base", 0, 1], ["arcA", 11.3, 12.9], ["arcB", 13, 14.7], ["tri", 14.8, 14.9]]], [18.2, "cca", 5, 6, [["base", 0, 1], ["demiA", 18.7, 20.6], ["arcB", 20.8, 23.4], ["tri", 23.5, 24.4]]]];
    function phase(t){ var p = PH[0]; PH.forEach(function(z){ if (t >= z[0]) p = z; }); return p; }
    function drive(t){ var p = phase(t); st.m = p[1]; st.c = 8; st.b = p[2]; st.a = p[3]; st.A = 40; st.B = 60; st.tau = INF; sync(); }
    function titre(t){ return D.titre(t, [[0, "Combien de triangles ?", ["AB = 8 cm, AC = 5 cm, BC = 6 cm"]], [1.7, [["AC = 5 cm", D.BLUE], [" : 1er arc", D.INK]], ["C est à 5 cm de A : arc de centre A"]], [4.4, [["BC = 6 cm", D.OTX], [" : 2e arc", D.INK]], ["C est à 6 cm de B : arc de centre B"]], [7, [["Un seul triangle", D.GREEN]], ["5 + 6 > 8 : les deux arcs se coupent en C"]],
        [10.8, "Et si AC = 3 et BC = 4 ?", ["même côté AB = 8 cm, mais deux côtés plus courts", "même AB, deux côtés plus courts"]], [14.8, [["Aucun triangle", D.RED]], ["3 + 4 < 8 : les arcs ne se coupent pas"]], [18.2, "Avec un angle, maintenant ?", ["AB = 8 cm, BC = 6 cm et angle A = 40°"]], [23.5, [["Deux triangles différents", D.OTX]], ["même AB, même BC, même angle A : ça ne suffit pas", "même AB, même BC, même angle A"]]]); }
    var ETA = {base: function(){ return ["On trace [AB] à la règle", "AB = " + nz(st.c, 1) + " cm"]; }, arcA: function(){ return ["Un arc de centre A", "C est à " + nz(st.b, 1) + " cm de A"]; }, arcB: function(){ return ["Un arc de centre B", "C est à " + nz(st.a, 1) + " cm de B"]; }, demiA: function(){ return ["Angle A = " + st.A + "°", "au rapporteur : C est sur cette demi-droite"]; }, demiB: function(){ return ["Angle B = " + st.B + "°", "au rapporteur : C est aussi sur celle-ci"]; }};
    /* ---- gestes ---- */
    c.pointer(function(type, e){ var p = V.pt(e), z = null, best = 24, r5 = function(v, a, b){ return D.clamp(Math.round(v * 2) / 2, a, b); };
      G.h.forEach(function(h){ var d = Math.hypot(p.x - h.x, p.y - h.y); if (d < best){ best = d; z = h; } });
      if (type === "move" && !st.drag){ c.cv.style.cursor = z ? "grab" : "default"; return; } if (type === "down" && z){ stop(); st.drag = z.k; } if (type === "up"){ st.drag = null; k.redraw(); return; } if (!st.drag || !G.sc) return;
      var x = (p.x - G.ox) / G.sc, y = (G.oy - p.y) / G.sc, t = function(u){ return D.clamp(Math.round(u / RD / 5) * 5, 20, 150); };
      if (type !== "down"){ if (st.drag === "c") st.c = r5(x, 2, 10); if (st.drag === "b") st.b = r5(Math.hypot(x, y), 2, 10); if (st.drag === "a") st.a = r5(Math.hypot(x - st.c, y), 2, 10); if (st.drag === "A") st.A = t(Math.atan2(Math.max(0, y), x)); if (st.drag === "B") st.B = t(Math.atan2(Math.max(0, y), st.c - x)); if (st.drag === "C"){ st.b = r5(Math.hypot(x, y), 2, 10); st.A = t(Math.atan2(Math.max(0, y), x)); } if (st.drag === "axe") st.a = r5((p.x - G.ax[0]) / G.ax[1], 2, 10); }
      sync(); k.redraw(); });
    /* ---- instruments ---- */
    function regle(ctx, x0, y, sc, mm){ D.raw(ctx, function(){ var dk = D.dk(ctx), L = x0 - 0.35 * sc, w = 20.7 * sc, i; ctx.save(); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.18)"; ctx.shadowBlur = 8; ctx.shadowOffsetY = 3; } D.rr(ctx, L, y, w, 35, 5); ctx.fillStyle = D.lin(ctx, 0, y, 0, y + 35, dk ? [[0, "#3a4d6d"], [1, "#2a3a55"]] : [[0, "#fbe7b4"], [1, "#efcf86"]]); ctx.fill(); ctx.restore(); D.rr(ctx, L + 0.5, y + 0.5, w - 1, 34, 5); ctx.strokeStyle = dk ? "#5c7197" : "#cda657"; ctx.lineWidth = 1; ctx.stroke();
        ctx.strokeStyle = ctx.fillStyle = dk ? "#d5dfee" : "#5a4310"; ctx.lineWidth = 1; ctx.beginPath(); for (i = 0; i <= 200; i++) if (i % 10 === 0 || i % 5 === 0 && sc > 12 || mm && sc > 30){ var x = Math.round(x0 + i * sc / 10) + 0.5; ctx.moveTo(x, y + 1); ctx.lineTo(x, y + (i % 10 === 0 ? 12 : i % 5 === 0 ? 8.5 : 5)); } ctx.stroke();
        for (i = 0; i <= 20; i++) if ((sc > 23 || i % 2 === 0) && x0 + i * sc < c.W / V.sc - 2 * V.ox - 24) D.T(ctx, String(i), x0 + i * sc, y + 22, {s: 12.4, w: 700, c: dk ? "#d5dfee" : "#5a4310"}); }); }
    function compas(ctx, P, Q, sc, col, al){ if (al <= 0) return; D.raw(ctx, function(){ var dk = D.dk(ctx), r = Math.hypot(Q[0] - P[0], Q[1] - P[1]), L = 5.7 * sc, h = Math.sqrt(Math.max(L * L * 0.09, L * L - r * r / 4)), mx = (P[0] + Q[0]) / 2, my = (P[1] + Q[1]) / 2, H = [mx + 0.16 * h, my - 0.86 * h], u = D.clamp(sc / 36, 0.72, 1.15), cn = D.nt(ctx, col);
        ctx.save(); ctx.globalAlpha *= al; ctx.lineCap = "round"; ctx.lineJoin = "round"; D.disc(ctx, P[0], P[1], 4.5 * u, dk ? "rgba(255,255,255,.16)" : "rgba(15,27,45,.14)");
        function at(E, d){ var l = Math.hypot(H[0] - E[0], H[1] - E[1]); return [E[0] + (H[0] - E[0]) * d / l, E[1] + (H[1] - E[1]) * d / l]; }
        function jambe(E, d0){ var a = at(E, d0), l = Math.hypot(H[0] - E[0], H[1] - E[1]), nx = -(H[1] - E[1]) / l, ny = (H[0] - E[0]) / l, w0 = 2.6 * u, w1 = 5.4 * u; ctx.beginPath(); ctx.moveTo(a[0] + nx * w0, a[1] + ny * w0); ctx.lineTo(H[0] + nx * w1, H[1] + ny * w1); ctx.lineTo(H[0] - nx * w1, H[1] - ny * w1); ctx.lineTo(a[0] - nx * w0, a[1] - ny * w0); ctx.closePath(); ctx.fillStyle = D.lin(ctx, H[0] + nx * w1, H[1] + ny * w1, H[0] - nx * w1, H[1] - ny * w1, dk ? [[0, "#e4ebf6"], [0.5, "#a9b8cf"], [1, "#76879f"]] : [[0, "#f2f5f9"], [0.45, "#b9c4d2"], [1, "#77859a"]]); ctx.fill(); ctx.strokeStyle = dk ? "#5e6f88" : "#66748a"; ctx.lineWidth = 0.9; ctx.stroke(); }
        var i0 = dk ? "#dfe7f3" : "#2a3444"; D.line(ctx, [P, at(P, 20 * u)], i0, 1.8 * u); jambe(P, 17 * u); D.line(ctx, [at(Q, 9 * u), at(Q, 46 * u)], cn, 7.5 * u); D.line(ctx, [at(Q, 5 * u), at(Q, 9 * u)], dk ? "#e8cfa6" : "#e6c79a", 5 * u); D.line(ctx, [Q, at(Q, 4 * u)], cn, 2.4 * u); jambe(Q, 40 * u); D.line(ctx, [at(Q, 38 * u), at(Q, 44 * u)], i0, 10 * u);
        D.line(ctx, [at(P, L * 0.62), at(Q, L * 0.62)], dk ? "#8b9bb5" : "#8391a5", 2 * u);
        D.line(ctx, [H, [H[0], H[1] - 21 * u]], i0, 6.5 * u); D.disc(ctx, H[0], H[1], 9.5 * u, dk ? "#76879f" : "#5b6a80"); D.disc(ctx, H[0] - 1.5 * u, H[1] - 1.5 * u, 6.4 * u, dk ? "#c4d0e2" : "#cfd8e4"); D.disc(ctx, H[0], H[1], 2.2 * u, i0); ctx.restore(); }); }
    function crayon(ctx, x, y, col, al){ if (al <= 0) return; D.raw(ctx, function(){ var cn = D.nt(ctx, col); ctx.save(); ctx.globalAlpha *= al; ctx.translate(x, y); ctx.rotate(-0.95); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(13, -5); ctx.lineTo(13, 5); ctx.closePath(); ctx.fillStyle = "#e6c79a"; ctx.fill(); D.disc(ctx, 2, 0, 1.8, cn); ctx.fillStyle = D.lin(ctx, 0, -5, 0, 5, [[0, D.shade(cn, 0.35)], [0.5, cn], [1, D.shade(cn, -0.3)]]); ctx.fillRect(13, -5, 58, 10); ctx.fillStyle = "#c3ccd8"; ctx.fillRect(71, -5, 7, 10); ctx.fillStyle = "#e29a92"; D.rr(ctx, 78, -5, 9, 10, 3); ctx.fill(); ctx.restore(); }); }
    function rapporteur(ctx, x, y, R, sens, al){ if (al <= 0) return; D.raw(ctx, function(){ var dk = D.dk(ctx), i, a; ctx.save(); ctx.globalAlpha *= al; ctx.beginPath(); ctx.arc(x, y, R, PI, 0); ctx.closePath(); ctx.fillStyle = dk ? "rgba(98,130,190,.24)" : "rgba(150,190,235,.26)"; ctx.fill(); ctx.strokeStyle = dk ? "#7f9ccf" : "#6d93c4"; ctx.lineWidth = 1.4; ctx.stroke(); ctx.beginPath(); ctx.arc(x, y, R * 0.46, PI, 0); ctx.stroke(); ctx.beginPath();
        for (i = 0; i <= 36; i++){ a = i * 5 * RD; var l = i % 6 === 0 ? 11 : i % 2 === 0 ? 8 : 5; ctx.moveTo(x + R * Math.cos(a), y - R * Math.sin(a)); ctx.lineTo(x + (R - l) * Math.cos(a), y - (R - l) * Math.sin(a)); } ctx.stroke(); for (i = 1; i < 6; i++){ a = i * 30 * RD; var xl = x + sens * (R - 21) * Math.cos(a); if (xl > 26 && xl < c.W / V.sc - 2 * V.ox - 26) D.T(ctx, String(i * 30), xl, y - (R - 21) * Math.sin(a), {s: 12.2, w: 700, c: dk ? "#b9cdf0" : "#3f689c"}); } ctx.restore(); }); }
    function coin(ctx, x, y, a0, a1, r, col){ ctx.fillStyle = D.rgba(col, 0.2); ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, r, -a1, -a0); ctx.closePath(); ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.arc(x, y, r, -a1, -a0); ctx.stroke(); }
    /* ---- image complète ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), dk = D.dk(ctx), on = demo.on, t = on ? demo.t : st.tau, E = on ? phase(t)[4] : etapes(), U = {}, fin = E[E.length - 1], m = st.m, q = st, g = figure(m, q), R = bilan(m, q, g), i;
      E.forEach(function(z){ U[z[0]] = D.u(t, z[1], z[2]); }); function u(z){ return U[z] == null ? 0 : U[z]; } var tri0 = E.filter(function(z){ return z[0] === "tri"; })[0], rep = t >= tri0[1], u3 = D.ease(u("tri")), H = [];
      /* bandeau */
      if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2]); } else if (rep) D.head(ctx, W, R.t, R.s); else { var ec = E[0]; E.forEach(function(z){ if (t >= z[1]) ec = z; }); ec = ETA[ec[0]](); D.head(ctx, W, ec[0], [ec[1]]); }
      /* feuille : un carreau = 1 cm */
      var y0 = 90, hs = 390, w = g; if (!st.vw) st.vw = [g.x0, g.x1, g.y1]; w = st.vw; var sc = Math.min((W - 40) / (w[1] - w[0]), (hs - 84) / w[2]), oy = y0 + hs - 72 - Math.min(34, (hs - 84 - sc * w[2]) * 0.4), ox = W / 2 - (w[0] + w[1]) / 2 * sc, X = function(p){ return ox + p[0] * sc; }, Y = function(p){ return oy - p[1] * sc; }, P = function(p){ return [X(p), Y(p)]; }, A = [0, 0], B = [q.c, 0], pA = P(A), pB = P(B), al = q.A * RD, be = q.B * RD; G.sc = sc; G.ox = ox; G.oy = oy;
      D.card(ctx, 10, y0, W - 20, hs); ctx.save(); D.rr(ctx, 11, y0 + 1, W - 22, hs - 2, 12); ctx.clip();
      D.raw(ctx, function(){ ctx.strokeStyle = dk ? "rgba(130,165,220,.13)" : "rgba(70,120,185,.13)"; ctx.lineWidth = 1; ctx.beginPath(); for (i = Math.floor((10 - ox) / sc); ox + i * sc < W; i++){ ctx.moveTo(ox + i * sc, y0); ctx.lineTo(ox + i * sc, y0 + hs); } for (i = -4; oy - i * sc > y0; i++){ ctx.moveTo(10, oy - i * sc); ctx.lineTo(W, oy - i * sc); } ctx.stroke(); });
      /* règle, côté AB */
      var ub = D.ease(D.u(u("base"), 0.1, 0.8)), dep = D.ease(D.u(u("base"), 0.8, 1)); regle(ctx, ox, oy + 2 + 25 * dep, sc, true);
      if (dep > 0.5){ D.T(ctx, "A", pA[0] - 9, oy + 14, {s: 17, w: 800, halo: true}); D.T(ctx, "B", pB[0] + 14, oy + 15, {s: 17, w: 800, halo: true}); var la = "AB = " + nz(q.c, 1) + " cm"; if (D.tw(ctx, la, 14.5, 800) > pB[0] - pA[0] - 14) la = nz(q.c, 1) + " cm"; if (m !== "aaa") D.T(ctx, la, (pA[0] + pB[0]) / 2, oy + 14, {s: 14.5, w: 800, halo: true}); else if (pB[0] - pA[0] > 58) D.fit(ctx, ["taille au choix", "au choix", "libre"], (pA[0] + pB[0]) / 2, oy + 14, pB[0] - pA[0] - 24, {s: 13.5, w: 800, c: D.OTX, halo: true}); }
      /* demi-droites et rapporteur */
      function demi(C0, dir, r, uu, val, col, sens){ if (uu <= 0) return; var up = D.ease(D.u(uu, 0, 0.18)) * (1 - D.ease(D.u(uu, 0.88, 1))), ua = D.ease(D.u(uu, 0.15, 0.55)), ut = D.ease(D.u(uu, 0.58, 0.9)), p = P(C0), ob = val >= 90, ra = ob ? 42 : D.clamp(0.95 * sc, 26, 38), a = val * RD * ua; rapporteur(ctx, p[0], p[1], Math.min(120, 3 * sc), sens, up);
        if (ut > 0) D.line(ctx, [p, [p[0] + r * sc * ut * Math.cos(dir), p[1] - r * sc * ut * Math.sin(dir)]], D.rgba(col, 0.75), 2, [7, 5]);
        if (ua > 0){ coin(ctx, p[0], p[1], sens > 0 ? 0 : PI - a, sens > 0 ? a : PI, ra, col); if (ua > 0.98){ var bi = sens > 0 ? a / 2 : PI - a / 2, dd = ob ? 23 : Math.max(ra + 17, 12 / Math.sin(a / 2)); if (!ob && Math.abs(dd * Math.cos(bi)) > q.c * sc * 0.62) lab.push([val + "°", p[0] - sens * 25, p[1] - 11, col]); else lab.push([val + "°", p[0] + dd * Math.cos(bi), p[1] - dd * Math.sin(bi), col]); } } if (ut > 0 && ut < 1) crays.push([p[0] + r * sc * ut * Math.cos(dir), p[1] - r * sc * ut * Math.sin(dir), col]); }
      var lab = [], crays = [], VI = D.VI, GR = D.GREEN; demi(A, al, g.rA, u("demiA"), q.A, VI, 1); demi(B, PI - be, g.rB, u("demiB"), q.B, GR, -1);
      /* arcs de compas */
      function trace(a, uu, col, sens, txt){ if (uu <= 0) return null; var ce = [a[0], 0], p = P(ce), o = D.ease(D.u(uu, 0.02, 0.26)), ro2 = D.ease(D.u(uu, 0.3, 0.46)), sw = D.ease(D.u(uu, 0.46, 0.88)), d0 = sens > 0 ? a[2] : a[3], d1 = sens > 0 ? a[3] : a[2], base = sens > 0 ? 0 : PI, an = sw > 0 ? D.lerp(d0, d1, sw) : D.lerp(base, d0, ro2), r = a[1] * D.lerp(0.18, 1, o);
        if (sw > 0){ ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 2.6; ctx.lineCap = "round"; ctx.beginPath(); ctx.arc(p[0], p[1], a[1] * sc, -Math.max(d0, an), -Math.min(d0, an)); ctx.stroke(); ctx.restore(); }
        var fa = Math.min(D.u(uu, 0, 0.05), 1 - D.u(uu, 0.93, 1)); if (fa <= 0) return null; var Q = [p[0] + r * sc * Math.cos(an), p[1] - r * sc * Math.sin(an)]; ctx.save(); ctx.globalAlpha *= fa; D.line(ctx, [p, Q], D.rgba(col, 0.6), 1.6, [4, 4]); ctx.restore(); return {p: p, Q: Q, a: fa, c: col, x: o > 0.95 ? txt : null}; }
      var cA = g.a1 && trace(g.a1, u("arcA"), D.BLUE, 1, nz(q.b, 1) + " cm"), cB = g.a2 && trace(g.a2, u("arcB"), D.ORANGE, -1, nz(q.a, 1) + " cm");
      /* hauteur issue de B (deux côtés et un angle non compris) */
      if (m === "cca" && rep && q.A < 90 && R.cond !== "BC = h"){ var pd = P(g.pied), e1 = 8, ux = Math.cos(al), uy = -Math.sin(al), vx = -Math.sin(al), vy = -Math.cos(al); ctx.save(); ctx.globalAlpha *= u3; D.line(ctx, [pB, pd], D.MUT, 1.6, [3, 4]); vx = (pB[0] - pd[0]) / (g.h * sc || 1); vy = (pB[1] - pd[1]) / (g.h * sc || 1); D.line(ctx, [[pd[0] - ux * e1, pd[1] - uy * e1], [pd[0] - ux * e1 + vx * e1, pd[1] - uy * e1 + vy * e1], [pd[0] + vx * e1, pd[1] + vy * e1]], D.MUT, 1.4); if (g.h * sc > 76) D.T(ctx, "h", D.lerp(pB[0], pd[0], 0.76) - 12 * vy, D.lerp(pB[1], pd[1], 0.76) + 12 * vx, {s: 15, w: 800, c: D.MUT, halo: true}); ctx.restore(); }
      /* triangles */
      function tri(C1, o){ var pc = P(C1), a1 = o.al == null ? 1 : o.al, vu = o.u; ctx.save(); ctx.globalAlpha *= a1; ctx.fillStyle = D.rgba(o.f, 0.14 * vu); ctx.beginPath(); ctx.moveTo(pA[0], pA[1]); ctx.lineTo(X([o.b || q.c, 0]), oy); ctx.lineTo(pc[0], pc[1]); ctx.closePath(); ctx.fill(); var b0 = [X([o.b || q.c, 0]), oy]; D.line(ctx, [pA, [D.lerp(pA[0], pc[0], vu), D.lerp(pA[1], pc[1], vu)]], o.c1, o.w || 4); D.line(ctx, [b0, [D.lerp(b0[0], pc[0], vu), D.lerp(b0[1], pc[1], vu)]], o.c2, o.w || 4); ctx.restore(); }
      function cote(p, r, o, txt, col, a1){ var dx = r[0] - p[0], dy = r[1] - p[1], l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l, mx = (p[0] + r[0]) / 2, my = (p[1] + r[1]) / 2; if ((o[0] - mx) * nx + (o[1] - my) * ny > 0){ nx = -nx; ny = -ny; } var tw = D.tw(ctx, txt, 15, 800); ctx.save(); ctx.globalAlpha *= a1; D.T(ctx, txt, mx + nx * (9 + tw / 2 * Math.abs(nx)) , my + ny * (11 + 6 * Math.abs(ny)), {s: 15, w: 800, c: col, halo: true}); ctx.restore(); }
      var CB2 = m === "ccc" || m === "cca" ? D.ORANGE : GR, CA2 = m === "ccc" || m === "cac" ? D.BLUE : VI; if (m === "cac") CB2 = D.INK; ctx.globalAlpha = 1;
      if (rep && g.C.length){ if (m === "aaa"){ var ta = D.lerp(0.45, 1, D.ease(u("taille"))); [1, 0.72, 0.45].forEach(function(f){ if (f > ta + 1e-6 && f !== 1) return; var ff = f === 1 ? ta : f, C1 = [g.C[0][0] * ff, g.C[0][1] * ff]; tri(C1, {f: D.OTX, c1: f === 1 ? D.OTX : D.rgba(D.OTX, 0.6), c2: f === 1 ? D.OTX : D.rgba(D.OTX, 0.6), u: u3, b: q.c * ff, w: f === 1 ? 4 : 2.6}); if (f < 1) coin(ctx, X([q.c * ff, 0]), oy, PI - be, PI, Math.max(10, Math.min(0.5 * sc, 0.28 * q.c * ff * sc)), GR); }); }
        else { var hl = on && m === "cca" && t > 24.6 ? Math.floor((t - 24.6) / 1.3) % 2 : -1; g.C.forEach(function(p, n){ tri(p, {f: n ? D.ORANGE : D.BLUE, c1: n ? D.rgba(CA2, 0.75) : CA2, c2: CB2, u: u3, al: hl < 0 || hl === n ? 1 : 0.22}); }); } }
      D.line(ctx, [pA, [D.lerp(pA[0], pB[0], ub), oy]], D.INK, 4.4);
      if (rep && u3 > 0.6){ var ci = [(pA[0] + pB[0]) / 2, oy]; g.C.forEach(function(p, n){ var pc = P(p), hh = hl == null || hl < 0 || hl === n ? 1 : 0.35; if (g.loin) return; if (m === "ccc" || m === "cac") cote(pA, pc, pB, nz(q.b, 1) + " cm", D.BLUE, 1); if (m === "ccc") cote(pB, pc, pA, nz(q.a, 1) + " cm", D.OTX, 1); if (m === "cca" && (!n || Math.hypot(pc[0] - X(g.C[0]), pc[1] - Y(g.C[0])) > 76)) cote(pB, pc, pA, nz(q.a, 1) + " cm", D.OTX, hh);
          var dx = pc[0] - ci[0], dy = pc[1] - ci[1] - 40, l = Math.hypot(dx, dy); if (m === "cca"){ dx = -Math.sin(al); dy = -Math.cos(al); l = 1; } D.disc(ctx, pc[0], pc[1], 5.5, n ? D.OTX : D.INK); D.T(ctx, g.C.length > 1 ? "C_{" + (n + 1) + "}" : "C", D.clamp(pc[0] + dx / l * 19, 26, W - 26), pc[1] + dy / l * 19, {s: 18, w: 800, c: n ? D.OTX : D.INK, halo: true}); }); if (g.plat && rep){ D.disc(ctx, X(g.plat), oy, 5.5, D.RED); D.T(ctx, "C", X(g.plat), oy - 17, {s: 18, w: 800, c: D.RED, halo: true}); }
        if (m === "ccc" && !g.n){ var m1 = pt(g.a1[1], (g.a1[2] + g.a1[3]) / 2), m2 = pt(g.a2[1], (g.a2[2] + g.a2[3]) / 2); [[A, m1, nz(q.b, 1) + " cm", D.BLUE], [B, m2, nz(q.a, 1) + " cm", D.OTX]].forEach(function(z){ var p1 = P(z[0]), p2 = [p1[0] + z[1][0] * sc, p1[1] - z[1][1] * sc]; D.line(ctx, [p1, p2], z[3], 2, [5, 5]); D.T(ctx, z[2], D.lerp(p1[0], p2[0], 0.55), D.lerp(p1[1], p2[1], 0.55), {s: 15, w: 800, c: z[3], halo: true}); }); }
        if (m === "cca" && !g.n){ var md = g.a2[2] + 0.25, p3 = [pB[0] + q.a * sc * Math.cos(md), oy - q.a * sc * Math.sin(md)]; D.line(ctx, [pB, p3], D.OTX, 2, [5, 5]); D.T(ctx, nz(q.a, 1) + " cm", D.lerp(pB[0], p3[0], 0.5) + 30 * Math.sin(md), D.lerp(pB[1], p3[1], 0.5) + 14 * Math.cos(md), {s: 15, w: 800, c: D.OTX, halo: true}); }
        if (g.loin) D.tag(ctx, "C est à " + nz(g.C[0][1], 0) + " cm de haut, hors de la feuille", W / 2, y0 + 22, {s: 13, c: D.OTX}); }
      D.disc(ctx, pA[0], pA[1], 5, D.INK); if (ub > 0.97) D.disc(ctx, pB[0], pB[1], 5, D.INK); lab.forEach(function(z){ D.T(ctx, z[0], z[1], z[2], {s: 15.5, w: 800, c: z[3], halo: true}); });
      /* poignées à glisser, hors construction en cours */
      if (rep){ var hx = function(k2, x, y, col){ if (x < 20 || x > W - 20 || y < y0 + 12) return; H.push({k: k2, x: x, y: y}); if (on) return; if (st.drag !== k2) D.appel(ctx, x, y, 8, col, st.T); D.dot(ctx, x, y, col, 7); }; hx("c", pB[0], oy, D.INK); if (m === "cac") hx("C", X(g.C[0]), Y(g.C[0]), D.BLUE); if (m === "ccc") hx("b", pA[0] + q.b * sc * Math.cos(g.C.length ? g.a1[3] : (g.a1[2] + g.a1[3]) / 2), oy - q.b * sc * Math.sin(g.C.length ? g.a1[3] : (g.a1[2] + g.a1[3]) / 2), D.BLUE); if (g.a2){ var ah = m === "cca" ? (g.n === 2 ? (g.a2[2] + g.a2[3]) / 2 : R.cond === "BC = h" ? g.a2[3] : g.n ? g.a2[2] : g.a2[2] + 0.25) : g.n ? g.a2[2] : (g.a2[2] + g.a2[3]) / 2; hx("a", pB[0] + q.a * sc * Math.cos(ah), oy - q.a * sc * Math.sin(ah), D.OTX); }
        if (m !== "ccc" && m !== "cac" && !g.loin){ var fin2 = m !== "cca" && g.C.length && 180 - q.A - q.B < 40, ka = fin2 ? (g.rA - 0.5) * 0.6 : g.rA, kb = fin2 ? (g.rB - 0.5) * 0.6 : g.rB; hx("A", pA[0] + ka * sc * Math.cos(al), oy - ka * sc * Math.sin(al), VI); if (m !== "cca") hx("B", pB[0] - kb * sc * Math.cos(be), oy - kb * sc * Math.sin(be), GR); } else if (g.loin){ hx("A", pA[0] + 5 * sc * Math.cos(al), oy - 5 * sc * Math.sin(al), VI); hx("B", pB[0] - 5 * sc * Math.cos(be), oy - 5 * sc * Math.sin(be), GR); }
        H.forEach(function(z){ if (z.k === st.drag && (z.k === "b" || z.k === "a")) compas(ctx, z.k === "b" ? pA : pB, [z.x, z.y], sc, z.k === "b" ? D.BLUE : D.ORANGE, 1); }); }
      [cA, cB].forEach(function(z){ if (!z) return; compas(ctx, z.p, z.Q, sc, z.c, z.a); if (z.x) D.T(ctx, z.x, D.lerp(z.p[0], z.Q[0], 0.55), D.lerp(z.p[1], z.Q[1], 0.55) - (Math.abs(z.Q[1] - z.p[1]) < 20 ? 14 : 0), {s: 15, w: 800, c: z.c === D.BLUE ? D.BLUE : D.OTX, halo: true}); });
      if (ub > 0 && u("base") < 0.95) crays.push([D.lerp(pA[0], pB[0], ub), oy, D.INK]); crays.forEach(function(z){ crayon(ctx, z[0], z[1], z[2] === D.INK ? "#31425c" : z[2], u("base") < 0.95 ? 1 - D.u(u("base"), 0.85, 0.95) : 1); });
      ctx.restore();
      /* carte du bas : ce qui décide du nombre de triangles */
      var y1 = y0 + hs + 8, hb = VH - 10 - y1, L = 24, Rr = W - 24, ym = y1 + 46; D.card(ctx, 10, y1, W - 20, hb);
      function barre(x0, x1, y, col, txt, a1){ D.raw(ctx, function(){ var cn = D.nt(ctx, col); ctx.save(); ctx.globalAlpha *= a1 == null ? 1 : a1; D.rr(ctx, x0 + 0.5, y - 9, Math.max(2, x1 - x0 - 1), 18, 4); ctx.fillStyle = D.lin(ctx, 0, y - 9, 0, y + 9, [[0, D.shade(cn, 0.18)], [1, D.shade(cn, -0.12)]]); ctx.fill(); ctx.restore(); }); if (txt && D.tw(ctx, txt, 13, 800) < x1 - x0 - 6) D.raw(ctx, function(){ D.T(ctx, txt, (x0 + x1) / 2, y + 0.5, {s: 13, w: 800, c: dk ? "#0f1b2e" : "#ffffff"}); }); }
      if (m === "ccc"){ var Z = [["AB", q.c, D.INK], ["AC", q.b, D.BLUE], ["BC", q.a, D.OTX]].sort(function(x, y){ return y[1] - x[1]; }), mxl = Math.max(Z[0][1], Z[1][1] + Z[2][1], 11), fx = (Rr - L) / mxl; D.fit(ctx, ["le plus grand côté, et les deux autres bout à bout", "le grand côté, les deux autres bout à bout"], L, y1 + 16, Rr - L, {s: 13.5, w: 700, c: D.MUT, a: "left"}); D.line(ctx, [[L + Z[0][1] * fx, y1 + 27], [L + Z[0][1] * fx, y1 + 74]], rep ? (g.n ? D.GREEN : D.RED) : D.MUT, 3); barre(L, L + Z[0][1] * fx, y1 + 37, Z[0][2], Z[0][0] + " = " + nz(Z[0][1], 1)); barre(L, L + Z[1][1] * fx, y1 + 59, Z[1][2], Z[1][0] + " = " + nz(Z[1][1], 1)); barre(L + Z[1][1] * fx, L + (Z[1][1] + Z[2][1]) * fx, y1 + 59, Z[2][2], Z[2][0] + " = " + nz(Z[2][1], 1)); }
      else if (m === "cca"){ var fa2 = (Rr - L - 8) / 10.5, xa = function(v){ return L + v * fa2; }, aig = q.A < 90, ZN = aig ? [[0, g.h, "0", D.RED], [g.h, q.c, "2", D.ORANGE], [q.c, 10.5, "1", D.GREEN]] : [[0, q.c, "0", D.RED], [q.c, 10.5, "1", D.GREEN]]; G.ax = [L, fa2];
        D.fit(ctx, rep ? ["nombre de triangles selon la longueur BC (cm)", "nombre de triangles selon BC (cm)"] : ["combien de triangles, selon la longueur BC ?", "combien de triangles, selon BC ?"], L, y1 + 16, Rr - L, {s: 13.5, w: 700, c: D.MUT, a: "left"}); if (rep) ZN.forEach(function(z){ var za = xa(z[0]), zb = xa(z[1]), zm = (za + zb) / 2, xq = xa(q.a); barre(za, zb, ym, z[3]); if (Math.abs(zm - xq) < 17){ if (zb - xq > 30) zm = Math.max(xq + 20, (xq + zb) / 2); else if (xq - za > 30) zm = Math.min(xq - 20, (xq + za) / 2); else return; } if (zb - za > 14) D.raw(ctx, function(){ D.T(ctx, z[2], zm, ym + 0.5, {s: 14, w: 800, c: dk ? "#0f1b2e" : "#ffffff"}); }); }); else { barre(xa(0), xa(10.5), ym, "#8b98aa"); D.raw(ctx, function(){ D.T(ctx, "?", xa(2), ym + 0.5, {s: 14, w: 800, c: dk ? "#0f1b2e" : "#ffffff"}); }); }
        if (rep){ var xc = xa(q.c), xh = xa(g.h), tb = "AB = " + nz(q.c, 1), th = "h" + ap(g.h, 1), wb = D.tw(ctx, tb, 13, 800), wh = D.tw(ctx, th, 13, 800), xb2 = D.clamp(xc, L + wb / 2, Rr - wb / 2), xh2 = D.clamp(xh, L + wh / 2, Rr); D.T(ctx, tb, xb2, y1 + 72, {s: 13, w: 800, c: D.INK}); if (aig && xb2 - xh2 > (wb + wh) / 2 + 6) D.T(ctx, th, xh2, y1 + 72, {s: 13, w: 800, c: D.MUT}); else if (aig && xb2 - wb / 2 - wh - 10 > L) D.T(ctx, th, xb2 - wb / 2 - 10, y1 + 72, {s: 13, w: 800, c: D.MUT, a: "right"}); }
        var xk = xa(q.a); D.line(ctx, [[xk, ym - 12], [xk, ym + 12]], D.INK, 3); D.dot(ctx, xk, ym, D.INK, 7); if (rep){ H.push({k: "axe", x: xk, y: ym}); if (!on) D.appel(ctx, xk, ym, 8, D.INK, st.T); } }
      else if (m === "cac"){ var bc = g.C.length ? Math.hypot(g.C[0][0] - q.c, g.C[0][1]) : 0, lo = Math.abs(q.b - q.c), hi = q.b + q.c, fc = (Rr - L) / 20; D.fit(ctx, ["troisième côté BC (cm) : imposé par l'angle A", "côté BC (cm) : imposé par l'angle A"], L, y1 + 16, Rr - L, {s: 13.5, w: 700, c: D.MUT, a: "left"}); D.raw(ctx, function(){ D.rr(ctx, L, ym - 9, Rr - L, 18, 5); ctx.fillStyle = dk ? "#24344f" : "#e7ecf3"; ctx.fill(); }); if (rep) barre(L, L + bc * fc, ym, D.INK, "BC" + ap(bc, 2)); else D.T(ctx, "?", L + 14, ym, {s: 15, w: 800, c: D.MUT}); [0, 5, 10, 15, 20].forEach(function(v){ D.T(ctx, String(v), D.clamp(L + v * fc, L + 4, Rr - 8), y1 + 72, {s: 12.4, w: 700, c: D.MUT}); }); }
      else { var som = q.A + q.B, fs = (Rr - L) / Math.max(180, som), uA = u("demiA") > 0.5, uB2 = u("demiB") > 0.5, x18 = L + 180 * fs; D.fit(ctx, ["les trois angles d'un triangle font 180° au total", "angles d'un triangle : 180° au total"], L, y1 + 16, Rr - L, {s: 13.5, w: 700, c: D.MUT, a: "left"}); D.raw(ctx, function(){ D.rr(ctx, L, ym - 9, x18 - L, 18, 5); ctx.fillStyle = dk ? "#24344f" : "#e7ecf3"; ctx.fill(); }); if (uA) barre(L, L + q.A * fs, ym, VI, (q.A * fs > 70 ? "A = " : "") + q.A + "°"); if (uB2){ barre(L + q.A * fs, Math.min(x18, L + som * fs), ym, GR, ((Math.min(180, som) - q.A) * fs > 70 ? "B = " : "") + q.B + "°"); if (som > 180) barre(x18, L + som * fs, ym, D.RED, "+ " + (som - 180) + "°"); } if (rep && som < 180){ var tC = "C = " + (180 - som) + "°", wC = D.tw(ctx, tC, 13, 800); if ((180 - som) * fs > wC + 6) D.T(ctx, tC, (L + som * fs + x18) / 2, ym + 0.5, {s: 13, w: 800, c: D.INK}); else D.T(ctx, tC, L, y1 + 72, {s: 13, w: 800, c: D.INK, a: "left"}); } D.line(ctx, [[x18, ym - 16], [x18, ym - 10]], D.INK, 2.4); D.line(ctx, [[x18, ym + 10], [x18, ym + 16]], D.INK, 2.4); D.T(ctx, "180°", Math.min(x18, Rr - 14), y1 + 72, {s: 13, w: 800, c: rep && som >= 180 ? D.RED : D.INK}); }
      V.end(); G.h = H;
      var don = {ccc: ["AB " + nz(q.c, 1), "AC " + nz(q.b, 1), "BC " + nz(q.a, 1) + " cm"], cac: ["AB " + nz(q.c, 1), "AC " + nz(q.b, 1) + " cm", "A " + q.A + "°"], aca: ["AB " + nz(q.c, 1) + " cm", "A " + q.A + "°", "B " + q.B + "°"], aaa: ["A " + q.A + "°", "B " + q.B + "°"], cca: ["AB " + nz(q.c, 1), "BC " + nz(q.a, 1) + " cm", "A " + q.A + "°"]}[m].join(" ; "); ro.set(0, don); ro.set(1, rep ? R.cond : "?"); ro.set(2, rep ? R.n : "?"); ro.set(3, rep ? R.d : "?");
      if (rep) nt(R.note, R.k); else nt(on && t >= 18.2 ? "On garde AB = 8 cm et BC = 6 cm, et on donne l'angle A, qui n'est pas entre ces deux côtés. Combien de triangles ?" : on && t >= 10.8 ? "Deux côtés plus courts, 3 cm et 4 cm : les arcs vont-ils encore se couper ?" : m === "ccc" ? "Longueurs d'exemple. Le compas garde son écartement : tous les points de l'arc sont à la même distance de sa pointe." : "On reporte les données une par une. Où peut se trouver le sommet C ?"); }
    /* cadre : il suit la figure en douceur, et reste fixe pendant qu'on glisse */
    function cadre(dt){ var g = figure(st.m, st), v = [g.x0, g.x1, g.y1], f = 1 - Math.exp(-dt * 7); if (!st.vw){ st.vw = v; return; } if (st.drag) return; st.vw = st.vw.map(function(z, i){ var d = v[i] - z; return Math.abs(d) < 0.01 ? v[i] : z + d * f; }); }
    drive(0); k.draw(function(){ st.wake = 5; sync(); render(); });
    k.loop(function(){ var dt = tick(); st.T += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else if (st.tau < INF){ st.tau += dt; var E = etapes(); if (st.tau > E[E.length - 1][2]) st.tau = INF; st.wake = 5; } cadre(dt); if (demo.on || (st.wake -= dt) > 0) render(); }).play();
  }
});
})();
/* </v8 m3-c07-construction> */
/* <v8 m3-c07-pavage> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style 1 (labo épuré clair) : de vrais carreaux de céramique que l'on pose autour d'un point ; il faut exactement 360° */
var H = 610;
SFA.sim({
  id:"m3-c07-pavage", ch:"c07", tag:"Pavage", titre:"Quels polygones recouvrent le plan ?",
  resume:"Trois pentagones réguliers autour d'un point laissent un trou de 36°. Trois hexagones font 360° pile : le sol est recouvert.",
  but:"Choisis un carreau en bas du dessin ou avec le curseur. Clique dans le trou pour poser un carreau de plus, clique sur un carreau pour l'enlever : le total des angles doit faire exactement 360°. Passe ensuite en « Sol entier ».",
  aRetenir:"L'angle d'un polygone régulier à n côtés vaut 180° × (n − 2) ÷ n. Il recouvre le plan à lui seul seulement si un nombre entier de copies fait exactement 360° : triangle (6 × 60°), carré (4 × 90°), hexagone (3 × 120°).",
  piege:"Trois pentagones laissent un trou de 36° ; quatre se chevauchent de 72°. Un pentagone régulier ne recouvre pas le plan ; certains pentagones non réguliers, eux, y arrivent.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 27, T0 = 0, G = {th:[]}, wake = 4, AN = [0, 0, 0, 0, 0, 0, 0, 0, 0], ZP = 0, RAD = Math.PI / 180;
    var NOM = {3:"triangle", 4:"carré", 5:"pentagone", 6:"hexagone", 7:"heptagone", 8:"octogone", 9:"ennéagone", 10:"décagone", 11:"hendécagone", 12:"dodécagone"};
    var nk = k.slider("Nombre de côtés n", 3, 12, 1, 6, "", function(){ stop(); AN = AN.map(function(v, i){ return -i * 0.45; }); ZP = md.value === "pav" ? 0 : ZP; plein(); }), qk = k.slider("Carreaux autour du point", 1, 8, 1, 3, "", function(){ stop(); md.set("som"); });
    var md = k.seg("Vue", [["som", "Autour d'un point"], ["pav", "Sol entier"]], "som", function(){ stop(); ZP = 0; plein(); });
    function plein(){ if (md.value === "pav") qk.set(Math.floor(360 / ang(+nk.value) + 1e-6)); }
    var demo = D.demo(k, function(){ drive(0); }), ro = k.readouts(["Angle d'un carreau", "Total autour du point", "Écart avec 360°"]), nt = D.note(k), st = {n:5, a:[], z:0, al:1, som:0, res:false};
    function stop(){ if (demo.on){ demo.stop(); nk.set(st.n); qk.set(D.clamp(st.a.filter(function(v){ return v > 0.5; }).length, 1, 8)); md.set(st.z > 0 ? "pav" : "som"); AN = [0, 1, 2, 3, 4, 5, 6, 7, 8].map(function(i){ return st.a[i] || 0; }); ZP = st.z; } wake = 4; }
    /* ---- démo ---- */
    function drive(t){ var e = function(a, b){ return D.u(t, a, b); }; st = {n:5, a:[1, 1, e(0.7, 1.9), e(8.4, 9.4)], z:0, al:1, som:3 * e(3.4, 5), res:t >= 5.2, ok:0};
      if (t > 9.5) st.som = 4; if (t >= 8.4 && t < 9.5) st.res = false; if (t >= 11.7){ st.al = 1 - e(11.7, 12.1); }
      if (t >= 12.1) st = {n:6, a:[e(12.1, 12.8), e(12.4, 13.1), e(12.7, 13.4)], z:e(15.8, 18.8), al:t < 19.3 ? 1 : 1 - e(19.3, 19.6), som:3 * e(13.2, 14.2), res:t >= 14.3};
      if (t >= 19.6) st = {n:4, a:[1, 1, 1, 1], z:0.15 + 0.85 * e(19.6, 21.4), al:t < 22.8 ? e(19.6, 19.9) : 1 - e(22.8, 23.1), som:4, res:true};
      if (t >= 23.1) st = {n:3, a:[1, 1, 1, 1, 1, 1], z:0.15 + 0.85 * e(23.1, 24.9), al:t < TF - 0.3 ? e(23.1, 23.4) : 1 - e(TF - 0.3, TF), som:6, res:true};
      if (t < 0.25) st.al = e(0, 0.25) * 0.5 + 0.5; nk.set(st.n); qk.set(D.clamp(st.a.filter(function(v){ return v > 0.5; }).length, 1, 8)); }
    var TI = [[0, "Peut-on carreler un sol avec des pentagones ?", "", "Carreler avec des pentagones ?"], [3.2, "On additionne les angles"], [5.2, [["Trois pentagones : il manque "], ["36°", "#c8372d"]], ["3 × 108° = 324°, mais un tour complet fait 360°", "3 × 108° = 324°, un tour fait 360°"]], [8.4, "Un quatrième ne rentre pas"],
      [11.7, "On essaie des hexagones"], [14.3, [["Trois hexagones : "], ["360° pile", "#0f7a5c"]], ["ni trou ni chevauchement : le sol se remplit", "ni trou ni chevauchement"]], [19.3, "Seuls triangle, carré et hexagone y arrivent", ["parmi les polygones réguliers : 108° ne divise pas 360°", "parmi les polygones réguliers"], "Triangle, carré, hexagone : oui"]];
    /* ---- géométrie, côté = 1, point commun en (0, 0), y vers le haut ---- */
    function ang(n){ return 180 * (n - 2) / n; }
    function tuile(n, th){ var P = [[0, 0]], j, x = 0, y = 0, r; for (j = 0; j < n - 1; j++){ r = (th + j * 360 / n) * RAD; x += Math.cos(r); y += Math.sin(r); P.push([x, y]); } return P; }
    function depart(n){ var al = ang(n), K = Math.floor(360 / al + 1e-6); return 90 - (K * al + 360) / 2 + (n === 3 ? 30 : n === 4 ? 45 : n === 6 ? 180 : 0); }
    function centre(P){ var x = 0, y = 0; P.forEach(function(p){ x += p[0]; y += p[1]; }); return [x / P.length, y / P.length]; }
    function separes(A, B){ var i, j, s; for (s = 0; s < 2; s++){ var P = s ? B : A, Q = s ? A : B; for (i = 0; i < P.length; i++){ var p = P[i], q = P[(i + 1) % P.length], nx = q[1] - p[1], ny = p[0] - q[0], ok = true; for (j = 0; j < Q.length; j++) if ((Q[j][0] - p[0]) * nx + (Q[j][1] - p[1]) * ny < -0.02){ ok = false; break; } if (ok) return true; } } return false; }
    var SOL = {}; /* sol entier : on ajoute de proche en proche un carreau contre chaque côté libre, sans chevauchement */
    function sol(n){ if (SOL[n]) return SOL[n]; var al = ang(n), K = Math.floor(360 / al + 1e-6), i, L = [], f0 = depart(n), e1 = etendue(n), XM = 300 / ech(n) + e1 * 0.5, YM = 176 / ech(n) + e1 * 0.5, ap = 0.5 / Math.tan(Math.PI / n); function met(P){ var C = centre(P); L.push({P:P, c:C, d:Math.hypot(C[0], C[1]), t:0}); } for (i = 0; i < K; i++) met(tuile(n, f0 + i * al));
      for (i = 0; i < L.length && L.length < 260; i++) for (var j = 0; j < n; j++){ var a = L[i].P[j], b = L[i].P[(j + 1) % n], Q = L[i].P.map(function(p){ return [a[0] + b[0] - p[0], a[1] + b[1] - p[1]]; }), C = centre(Q); if (Math.abs(C[0]) > XM || Math.abs(C[1]) > YM) continue; var libre = L.every(function(o){ return Math.hypot(o.c[0] - C[0], o.c[1] - C[1]) > 4 * ap + 1 || separes(o.P, Q); }); if (libre) met(Q); }
      L.forEach(function(o, m){ var pris = {}; L.forEach(function(q, r){ if (r < m && Math.hypot(o.c[0] - q.c[0], o.c[1] - q.c[1]) < 2 * ap + 0.05) pris[q.t] = 1; }); while (pris[o.t]) o.t++; }); return (SOL[n] = L); }
    function ech(n){ return n === 3 ? 62 : n === 4 ? 50 : n === 6 ? 32 : n === 5 ? 36 : 109 / etendue(n); }
    function etendue(n){ return n % 2 ? 0.5 / Math.sin(Math.PI / 2 / n) : 1 / Math.sin(Math.PI / n); }
    /* ---- gestes ---- */
    c.pointer(function(type, q){ var p = V.pt(q), F = G.F, h = null; if (!F) return; wake = 4; G.th.forEach(function(z){ if (D.inBox(z[1], p, 2)) h = z; }); var d = Math.hypot(p.x - F.x, p.y - F.y), dans = D.inBox(F.R, p, 0) && d < F.r && st.z === 0;
      if (type === "move"){ c.cv.style.cursor = h || dans ? "pointer" : "default"; return; } if (type !== "down") return; if (h){ stop(); nk.set(h[0]); AN = AN.map(function(v, i){ return -i * 0.45; }); ZP = 0; qk.set(Math.floor(360 / ang(h[0]) + 1e-6)); return; }
      if (dans){ stop(); var n = +nk.value, K = +qk.value, a = (((Math.atan2(F.y - p.y, p.x - F.x) / RAD - depart(n)) % 360) + 360) % 360; if (a > K * ang(n) && K < 8){ qk.set(K + 1); AN[K] = 0; } else if (K > 1) qk.set(K - 1); } });
    /* ---- un carreau : tranche, émail en dégradé, biseau, reflet ---- */
    function carreau(ctx, P, col, lift, fin){ var C = centre(P), e = fin ? 1.6 : 3.4, g = fin ? 0.95 : 0.968, R = 0, I = P.map(function(p){ var q = [C[0] + (p[0] - C[0]) * g, C[1] + (p[1] - C[1]) * g]; R = Math.max(R, Math.hypot(q[0] - C[0], q[1] - C[1])); return q; }); function tr(L, dy, f){ ctx.beginPath(); L.forEach(function(p, i){ var x = C[0] + (p[0] - C[0]) * (f || 1), y = C[1] + (p[1] - C[1]) * (f || 1) + dy; if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y); }); ctx.closePath(); }
      ctx.save(); ctx.lineJoin = "round"; if (!fin){ ctx.shadowColor = "rgba(20,30,50,.38)"; ctx.shadowBlur = 5 + lift * 16; ctx.shadowOffsetX = (1 + lift * 8) * 1.2; ctx.shadowOffsetY = (2 + lift * 13) * 1.2; } tr(I, e - lift * 8); ctx.fillStyle = D.shade(col, -0.42); ctx.fill(); ctx.restore();
      tr(I, -lift * 8); ctx.fillStyle = D.lin(ctx, C[0] - R * 0.6, C[1] - R * 0.9, C[0] + R * 0.6, C[1] + R * 0.9, [[0, D.shade(col, 0.34)], [0.45, col], [1, D.shade(col, -0.16)]]); ctx.fill(); if (fin) return;
      ctx.save(); ctx.lineJoin = "round"; tr(I, -lift * 8, 0.955); ctx.strokeStyle = "rgba(255,255,255,.5)"; ctx.lineWidth = 1.5; ctx.stroke(); tr(I, -lift * 8); ctx.clip(); ctx.beginPath(); ctx.ellipse(C[0] - R * 0.42, C[1] - R * 0.62 - lift * 8, R * 0.72, R * 0.30, -0.5, 0, 6.2832); ctx.fillStyle = "rgba(255,255,255,.16)"; ctx.fill(); ctx.restore(); }
    function secteur(ctx, x, y, r, a0, a1){ ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, r, -a0 * RAD, -a1 * RAD, true); ctx.closePath(); }
    function hach(ctx, x, y, r, a0, a1, col){ ctx.save(); secteur(ctx, x, y, r, a0, a1); ctx.fillStyle = D.rgba(col, 0.20); ctx.fill(); ctx.clip(); ctx.strokeStyle = D.rgba(col, 0.55); ctx.lineWidth = 1.4; ctx.beginPath(); for (var i = -r; i < r * 2; i += 8){ ctx.moveTo(x - r + i, y + r); ctx.lineTo(x + r + i, y - r); } ctx.stroke(); ctx.restore(); ctx.save(); secteur(ctx, x, y, r, a0, a1); ctx.setLineDash([6, 4]); ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.stroke(); ctx.restore(); }
    function petit(ctx, n, x, y, r, col){ var P = [], j, a; for (j = 0; j < n; j++){ a = Math.PI / 2 + Math.PI / n * (n % 2 ? 0 : 1) + j * 2 * Math.PI / n; P.push([x + r * Math.cos(a), y - r * Math.sin(a)]); } carreau(ctx, P, col, 0, false); }
    /* ---- image ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), on = demo.on, t = demo.t, h = D.titre(t, TI), mob = W < 420, dk = D.dk(ctx), n = on ? st.n : +nk.value, K = on ? st.a.filter(function(v){ return v > 0; }).length : +qk.value, al = ang(n), pav = n === 3 || n === 4 || n === 6, i;
      if (!on){ st.n = n; st.a = []; for (i = 0; i < K; i++) st.a.push(D.clamp(AN[i], 0, 1)); st.z = md.value === "pav" ? Math.max(0.001, ZP) : 0; st.al = 1; }
      var tot = K * al, gap = 360 - tot, juste = Math.abs(gap) < 1e-6, TON = dk ? ["#2f65a0", "#6f9bc9", "#b9cbe0"] : ["#3f7cba", "#8fb7de", "#e3ebf3"], f = function(v){ return D.nz(v, 2) + "°"; }, sg = function(v){ return D.sg(v, 2); }, nm = NOM[n], z = st.z;
      if (on) D.head(ctx, W, mob && h[3] || h[1], h[2] || "", null, D.u(t, h[0], h[0] + 0.3)); else if (z > 0) D.head(ctx, W, pav ? [["Des " + nm + "s : "], ["aucun trou", "#0f7a5c"]] : [["Des " + nm + "s : "], ["des trous partout", "#c8372d"]], pav ? Math.round(360 / al) + " × " + f(al) + " = 360° autour de chaque point" : "360 n'est pas un multiple de " + D.nz(al, 2));
      else D.head(ctx, W, [[K + " × " + f(al) + sg(tot) + f(tot) + (mob ? "" : " : "), null]].concat(mob ? [] : [[juste ? "pile un tour" : gap > 0 ? "un trou" : "trop", juste ? "#0f7a5c" : "#c8372d"]]), juste ? "ni trou ni chevauchement autour du point" : gap > 0 ? ["il manque " + f(gap) + " : clique dans le trou pour poser un carreau", "il manque " + f(gap) + " : clique dans le trou"] : [f(-gap) + " de trop : clique sur un carreau pour l'enlever", f(-gap) + " de trop : clique sur un carreau"]);
      /* sol : lit de mortier peigné */
      var x0 = 10, y0 = 92, w0 = W - 20, h0 = 346, cx = W / 2, cy = y0 + h0 / 2, Rm = Math.min(h0 / 2, w0 / 2) - 12, s0 = Rm / etendue(n), s1 = ech(n), s = D.lerp(s0, s1, D.ease(z > 0 ? (on && t > 19 ? 1 : D.u(z, 0, 0.45)) : 0));
      if (n === 5 && !z) cy += 12; if (n === 3 && !z) cy += 0; var X = function(p){ return [cx + p[0] * s, cy - p[1] * s]; }; G.F = {x:cx, y:cy, r:Rm, R:[x0, y0, x0 + w0, y0 + h0]};
      D.raw(ctx, function(){ ctx.save(); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.14)"; ctx.shadowBlur = 12; ctx.shadowOffsetY = 3; } D.rr(ctx, x0, y0, w0, h0, 12); ctx.fillStyle = dk ? "#1a2539" : "#e4dfd6"; ctx.fill(); ctx.restore(); ctx.save(); D.rr(ctx, x0, y0, w0, h0, 12); ctx.clip();
        ctx.strokeStyle = dk ? "rgba(150,175,215,.06)" : "rgba(120,105,80,.13)"; ctx.lineWidth = 2; ctx.beginPath(); for (i = 0; i < h0 + 20; i += 9){ ctx.moveTo(x0, y0 + i); ctx.quadraticCurveTo(cx, y0 + i - 14 * Math.sin(i * 0.05), x0 + w0, y0 + i + 3); } ctx.stroke(); ctx.globalAlpha = st.al; var f0 = depart(n);
        if (z > 0){ var L = sol(n), rmax = Math.hypot(w0, h0) / 2 / s + 1; L.forEach(function(o, m){ var u = m < Math.floor(360 / al + 1e-6) ? 1 : D.clamp((z * (rmax + 1.2) - o.d) / 1.1, 0, 1); if (u <= 0) return; var C = X(o.c); if (C[0] < x0 - s * 1.6 * etendue(n) || C[0] > x0 + w0 + s * 1.6 * etendue(n)) return; ctx.save(); ctx.globalAlpha = st.al * u; carreau(ctx, o.P.map(function(p){ var q = X(p), g = 0.75 + 0.25 * D.ease(u); return [C[0] + (q[0] - C[0]) * g, C[1] + (q[1] - C[1]) * g]; }), TON[o.t % 3], 0, s < 45); ctx.restore(); }); }
        else for (i = 0; i < K; i++){ var a = D.ease(st.a[i]), P = tuile(n, f0 + i * al), C0 = centre(P), dx = C0[0] * 0.7 * (1 - a), dy = C0[1] * 0.7 * (1 - a) + (1 - a) * 0.3; if (a <= 0) continue; ctx.save(); ctx.globalAlpha = st.al * Math.min(1, a * 3); var sur = (i + 1) * al > 360.01; if (sur) ctx.globalAlpha *= 0.88; carreau(ctx, P.map(function(p){ return X([p[0] + dx, p[1] + dy]); }), TON[sur ? 1 : juste && n !== 6 ? i % 2 : i % 3], (1 - a) * 1.4 + (sur ? 0.35 : 0), false); ctx.restore(); }
        /* angles au point commun */
        if (!z){ var rs = Math.min(s * 0.46, 64), nb = on ? st.som : st.a.filter(function(v){ return v >= 1; }).length; rs = Math.max(rs, 30); for (i = 0; i < K; i++){ var q = D.clamp(nb - i, 0, 1); if (q <= 0) continue; var sur2 = (i + 1) * al > 360.01; if (sur2 && i * al >= 360) continue; var a0 = f0 + i * al, a1 = a0 + Math.min(al, 360 - i * al) * q; secteur(ctx, cx, cy, rs, a0, a1); ctx.fillStyle = "rgba(255,255,255,.62)"; ctx.fill(); ctx.strokeStyle = "#d9650f"; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(cx, cy, rs, -a0 * RAD, -a1 * RAD, true); ctx.stroke(); }
          for (i = 0; i < K; i++) if (nb - i >= 1 && (i + 1) * al <= 360.01 && !(nb >= K && gap < -0.01 && i * al < -gap - 20)){ var mi = (f0 + (i + 0.5) * al) * RAD, rt = rs + 20 + 9 * Math.abs(Math.cos(mi)); D.T(ctx, (n > 6 && Math.round(al) !== al ? "≈ " + Math.round(al) : D.nz(al, 2)) + "°", cx + Math.cos(mi) * rt, cy - Math.sin(mi) * rt, {s:mob ? 15 : 17, w:800, c:"#13233a", halo:"rgba(255,255,255,.85)", hw:5}); }
          if (nb >= K && (!on || st.res)){ var rg = Math.min(Rm * 0.94, s * 1.12); if (gap > 0.01){ hach(ctx, cx, cy, rg, f0 + tot, f0 + 360, "#c8372d"); var mg = (f0 + tot + gap / 2) * RAD, rl = gap > 80 ? rg * 0.62 : rg * 0.86; D.tag(ctx, "trou de " + f(gap), cx + Math.cos(mg) * rl, cy - Math.sin(mg) * rl, {s:mob ? 14 : 16, bg:"#c8372d"}); } if (gap < -0.01){ hach(ctx, cx, cy, rg, f0, f0 + Math.min(360, -gap), "#c8372d"); var mh = (f0 + Math.min(360, -gap) / 2) * RAD; D.tag(ctx, f(-gap) + " de trop", D.clamp(cx + Math.cos(mh) * rg * 0.78, x0 + 70, x0 + w0 - 70), cy - Math.sin(mh) * rg * 0.78, {s:mob ? 14 : 16, bg:"#c8372d"}); } }
          D.disc(ctx, cx, cy, 6.5, "#ffffff"); D.disc(ctx, cx, cy, 4.5, juste && nb >= K ? "#0f7a5c" : "#d9650f"); if (juste && nb >= K && (!on || st.res)){ ctx.strokeStyle = "rgba(15,122,92,.9)"; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(cx, cy, rs, 0, 6.2832); ctx.stroke(); } }
        ctx.restore(); });
      /* carte du bas : la somme, la jauge du tour complet, les carreaux à choisir */
      var yb = 448, hb = H - yb - 10, xl = 26, gw = W - 52, E = 480, xx = function(v){ return xl + gw * Math.min(1, v / E); }, cnt = on ? Math.min(K, Math.floor(st.som + 1e-6)) : K, vu = on ? st.som > 0 : true, fini = !on || st.res; D.card(ctx, 10, yb, W - 20, hb);
      var eq = !vu ? [[mob ? "total : ?" : "angles autour du point : ?", D.MUT]] : fini ? [[K + " × " + f(al) + sg(tot) + f(tot), juste ? D.GREEN : D.RED]] : [[cnt < 1 ? "?" : Array.apply(null, Array(Math.min(cnt, 4))).map(function(){ return f(al); }).join(" + "), D.INK]]; D.seg(ctx, eq, xl, yb + 22, mob ? 17 : 20, "left"); D.T(ctx, "un tour : 360°", W - 26, yb + 22, {s:mob ? 13 : 14.5, w:700, c:D.MUT, a:"right"});
      D.raw(ctx, function(){ var yj = yb + 39, hj = 15; D.rr(ctx, xl, yj, gw, hj, 7); ctx.fillStyle = dk ? "#22324c" : "#e8edf3"; ctx.fill(); ctx.save(); D.rr(ctx, xl, yj, gw, hj, 7); ctx.clip(); var som = on ? st.som : K; for (i = 0; i < K; i++){ var q = D.clamp(som - i, 0, 1); if (q <= 0) break; ctx.fillStyle = (i + 1) * al > 360.01 && i * al >= 359.9 ? "#c8372d" : ["#d9650f", "#ee9a52"][i % 2]; ctx.fillRect(xx(i * al), yj, xx((i + q) * al) - xx(i * al) - 1, hj); if (i * al < 360 && (i + q) * al > 360.01){ ctx.fillStyle = "#c8372d"; ctx.fillRect(xx(360), yj, xx((i + q) * al) - xx(360), hj); } } ctx.restore(); ctx.strokeStyle = juste && fini ? "#0f7a5c" : dk ? "#eef2f8" : "#13233a"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(xx(360), yj - 5); ctx.lineTo(xx(360), yj + hj + 5); ctx.stroke(); });
      /* quatre carreaux à choisir */
      var cw = gw / 4, su = {5:[5.2, "3 × 108°", 0], 6:[14.3, "3 × 120°", 1], 4:[19.9, "4 × 90°", 1], 3:[19.9, "6 × 60°", 1]}; G.th = []; [3, 4, 5, 6].forEach(function(m, j){ var xa = xl + j * cw, ym = yb + 86, sel = n === m, su2 = !on || t >= su[m][0]; G.th.push([m, [xa + 2, yb + 62, xa + cw - 2, yb + hb - 4]]); D.raw(ctx, function(){ if (sel){ D.rr(ctx, xa + 2, yb + 62, cw - 4, hb - 67, 9); ctx.fillStyle = dk ? "rgba(90,140,210,.20)" : "#e9f1fa"; ctx.fill(); ctx.strokeStyle = dk ? "#7db2ff" : "#3f7cba"; ctx.lineWidth = 1.6; ctx.stroke(); } petit(ctx, m, xa + cw / 2 - (su2 ? 12 : 0), ym + (m === 3 ? 3 : 0), m === 3 ? 18 : m === 4 ? 18 : 16, TON[sel ? 0 : 1]);
          if (su2){ var xi = xa + cw / 2 + 20; D.disc(ctx, xi, ym, 9, su[m][2] ? "#0f7a5c" : "#c8372d"); D.line(ctx, su[m][2] ? [[xi - 4, ym], [xi - 1, ym + 3.5], [xi + 4.5, ym - 3.5]] : [[xi - 3.5, ym - 3.5], [xi + 3.5, ym + 3.5]], "#ffffff", 2.2); if (!su[m][2]) D.line(ctx, [[xi + 3.5, ym - 3.5], [xi - 3.5, ym + 3.5]], "#ffffff", 2.2); } });
        D.T(ctx, su2 ? su[m][1] : "?", xa + cw / 2, yb + hb - 20, {s:mob ? 13 : 14.5, w:800, c:su2 ? (su[m][2] ? D.GREEN : D.RED) : D.MUT}); });
      V.end();
      var R0 = !on || t >= 3.9; ro.set(0, R0 ? D.nz(al, 2) + "°" : "?"); ro.set(1, fini ? D.nz(tot, 2) + "°" : "?"); ro.set(2, !fini ? "?" : juste ? "0° : pile" : gap > 0 ? "trou de " + D.nz(gap, 2) + "°" : D.nz(-gap, 2) + "° de trop");
      nt(R0 ? "Angle d'un " + (n === 3 ? "triangle équilatéral" : n === 4 ? "carré" : nm + " régulier") + " : 180° × (" + n + " − 2) ÷ " + n + sg(al) + D.nz(al, 2) + "°. " + (pav ? "360 ÷ " + D.nz(al, 2) + " = " + Math.round(360 / al) + " : un nombre entier de carreaux." : "360 ÷ " + D.nz(al, 2) + " ≈ " + D.fx(360 / al, 2) + " : pas un nombre entier.") : "Un carreau régulier a tous ses côtés égaux et tous ses angles égaux.", R0 && fini ? (pav ? "ok" : "warn") : ""); }
    k.draw(function(){ wake = 4; render(); });
    k.loop(function(){ var dt = tick(), i; T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); render(); } else { for (i = 0; i < 9; i++) AN[i] = i < +qk.value ? Math.min(1, AN[i] + dt * 1.7) : 0; if (md.value === "pav") ZP = Math.min(1, ZP + dt * 0.45); if ((wake -= dt) > 0) render(); } }).play(); drive(0);
  }
});
})();
/* </v8 m3-c07-pavage> */
