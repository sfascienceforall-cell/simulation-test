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
/* Chapitre 8 : Pythagore et irrationnels */
/* <v8 m3-c08-carres> */
(function(){
var D = SFA.LX8;
/* refonte vague 8 (31/12/2026) : les carrés des côtés a et b sont découpés puis déplacés dans le carré du côté c ; à 90° ils le remplissent exactement, sinon il reste du vide (angle obtus) ou il y en a trop (angle aigu) */
var RAD = Math.PI / 180, nz = function(v){ return D.nz(v, 2); }, sg = function(v){ return D.sg(v, 2); };
/* polygone convexe P coupé par le demi-plan n·p ≥ d */
function coupe(P, nx, ny, d){ var o = [], i, a, b, u, v; for (i = 0; i < P.length; i++){ a = P[i]; b = P[(i + 1) % P.length]; u = a[0] * nx + a[1] * ny - d; v = b[0] * nx + b[1] * ny - d; if (u >= 0) o.push(a); if (u * v < 0) o.push([a[0] + (b[0] - a[0]) * u / (u - v), a[1] + (b[1] - a[1]) * u / (u - v)]); } return o; }
function aire(P){ var s = 0, i, a, b; for (i = 0; i < P.length; i++){ a = P[i]; b = P[(i + 1) % P.length]; s += a[0] * b[1] - a[1] * b[0]; } return s / 2; }
function commun(P, Q){ var i, a, b, nx, ny, s = aire(Q) < 0 ? -1 : 1; for (i = 0; i < Q.length && P.length > 2; i++){ a = Q[i]; b = Q[(i + 1) % Q.length]; nx = -(b[1] - a[1]) * s; ny = (b[0] - a[0]) * s; P = coupe(P, nx, ny, nx * a[0] + ny * a[1]); } return P; }
function trace(ctx, P){ P.forEach(function(q, i){ if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.closePath(); }
/* le triangle, posé sur son côté AB : A en (0 ; 0), B en (c ; 0), C au-dessus ; sommets des carrés, encombrement */
function figure(a, b, G){ var c2 = a * a + b * b - (G === 90 ? 0 : 2 * a * b * Math.cos(G * RAD)), c = Math.sqrt(c2), x = (b * b + c2 - a * a) / (2 * c), h = a * b * Math.sin(G * RAD) / c, S = [a * a + b * b, c2];
  return {a: a, b: b, G: G, s: S[0], c2: c2, c: c, x: x, h: h, L: Math.min(0, x) - h, R: Math.max(c, x) + h, T: h + Math.max(x, c - x, 0), B: c}; }
SFA.sim({
  id: "m3-c08-carres", ch: "c08", tag: "Géométrie",
  titre: "Des carrés sur les côtés : quand a² + b² = c² ?",
  resume: "Les deux petits carrés, découpés et déplacés, remplissent exactement le grand quand l'angle en C est droit. Tire le sommet C : sinon, il reste du vide ou il y en a trop.",
  but: "Tire le sommet C du triangle, ou règle a, b et l'angle. Les morceaux des carrés a² et b² vont dans le carré c² : cherche l'angle pour lequel ils le remplissent exactement.",
  aRetenir: "Si l'angle en C est droit, l'aire du carré de l'hypoténuse c² est égale à a² + b². Si l'angle est aigu, c² < a² + b² ; s'il est obtus, c² > a² + b².",
  piege: "L'égalité de Pythagore ne vaut que pour les triangles rectangles. Et c doit être l'hypoténuse : le côté opposé à l'angle droit, toujours le plus long.",
  build: function(k, S){
    var VH = 612, c = k.canvas(VH, {studio: true}), V = D.view(c, VH), tick = D.clock(), TF = 28, Y0 = 90, HS = 414, G = {}, DUR = 4.6;
    var st = {a: 3, b: 4, g: 90, u: 0, anim: false, T: 0, wake: 5, drag: null, cam: null}, SL = {};
    function curseur(q, lab, mn, mx, stp, v, u){ SL[q] = k.slider(lab, mn, mx, stp, v, u, function(w){ stop(); st[q] = w; st.u = 1; st.anim = false; }); }
    curseur("a", "Côté a", 2, 6, 0.1, 3, "cm"); curseur("b", "Côté b", 2, 6, 0.1, 4, "cm"); curseur("g", "Angle en C", 50, 130, 1, 90, "°");
    k.button("Découper et déplacer", function(){ stop(); lance(); }, true);
    var demo = D.demo(k, function(){ st.cam = null; drive(0); }), ro = k.readouts(["a² + b²", "c²", "Angle en C", "Comparaison"]), nt = D.note(k);
    function lance(){ st.u = 0; st.anim = true; st.wake = 5; }
    function stop(){ if (demo.on){ st.g = Math.round(st.g); st.u = 1; sync(); } demo.stop(); }
    function sync(){ SL.a.set(Math.round(st.a * 10) / 10); SL.b.set(Math.round(st.b * 10) / 10); SL.g.set(Math.round(st.g)); }
    /* ---- démo : tout l'état se déduit du temps t ---- */
    function drive(t){ st.a = 3; st.b = 4; st.anim = false; st.u = D.u(t, 1.9, 6.4); st.g = t < 10.4 ? 90 : t < 16.4 ? D.lerp(90, 120, D.ease(D.u(t, 10.6, 12.5))) : t < 22.6 ? D.lerp(120, 60, D.ease(D.u(t, 16.6, 18.7))) : D.lerp(60, 90, D.ease(D.u(t, 22.7, 24.3))); sync(); }
    function titre(t){ return D.titre(t, [[0, "a² + b² = c² ?", ["les deux petits carrés remplissent-ils le grand ?"]], [1.6, "On découpe, on déplace", ["b² en quatre morceaux, a² en un seul : rien n'est déformé", "b² en quatre morceaux, a² en un seul"]],
        [6.6, [["9 + 16 = 25 : tout rentre", D.GREEN]], ["angle droit en C : a² + b² = c²"]], [10.4, "Et si l'angle s'ouvre ?", ["a et b gardent leur longueur, seul l'angle en C change", "a et b gardent leur longueur"]],
        [12.6, [["12 cm² de vide", D.RED]], ["angle obtus, 120° : c² = 37, plus que 9 + 16"]], [16.4, "Et si l'angle se ferme ?", ["les mêmes morceaux, un carré c² plus petit"]],
        [18.8, [["12 cm² en trop", D.RED]], ["angle aigu, 60° : c² = 13, moins que 9 + 16"]], [22.6, "Et de retour à 90° ?", ["on ramène le sommet C"]],
        [24.5, [["Égalité : angle droit en C", D.GREEN]], ["a² + b² = c² à 90°, pour aucun autre angle"]]]); }
    /* ---- cadrage : même échelle pour tous les angles usuels, figure centrée ---- */
    function cadre(W, f){ var w = 0, h = 0; [60, 90, 120, f.G].forEach(function(g){ var q = figure(f.a, f.b, g); w = Math.max(w, q.R - q.L); h = Math.max(h, q.T + q.B); }); var s = Math.min((W - 44) / w, (HS - 28) / h); return {s: s, xm: W / 2 - ((f.L + f.R) / 2 - f.c / 2) * s, y: Y0 + 14 + (HS - 28 - (f.T + f.B) * s) / 2 + f.T * s}; }
    function rentre(f, m, W){ var x0 = m.xm - f.c / 2 * m.s; return x0 + f.L * m.s > 14 && x0 + f.R * m.s < W - 14 && m.y - f.T * m.s > Y0 + 6 && m.y + f.c * m.s < Y0 + HS - 6; }
    /* C tiré n'importe où, AB presque fixe : a et b au millimètre, angle au degré, accroche à 90° */
    function depuis(X, Y){ var c0 = st.drag.c, dx = X, r, a, b, g; if (Y < 0.3) return null; a = Math.hypot(dx - c0 / 2, Y); b = Math.hypot(dx + c0 / 2, Y); g = Math.acos(D.clamp((a * a + b * b - c0 * c0) / (2 * a * b), -1, 1)) / RAD;
      if (Math.abs(g - 90) < 3){ r = c0 / 2 / Math.hypot(dx, Y); a = Math.hypot(dx * r - c0 / 2, Y * r); b = Math.hypot(dx * r + c0 / 2, Y * r); g = 90; } a = Math.round(a * 10) / 10; b = Math.round(b * 10) / 10; g = Math.round(g);
      if (a < 2 || a > 6 || b < 2 || b > 6 || g < 50 || g > 130) return null; var f = figure(a, b, g); return rentre(f, st.cam, G.W) ? f : null; }
    c.pointer(function(type, q){ var p = V.pt(q), z = null; if (!G.C) return; if (Math.hypot(p.x - G.C[0], p.y - G.C[1]) < 28) z = "C"; else if (G.zones.some(function(P){ return dans(P, p); })) z = "carre";
      if (type === "move" && !st.drag){ c.cv.style.cursor = z === "C" ? "grab" : z ? "pointer" : "default"; return; }
      if (type === "down"){ if (z === "C"){ stop(); st.u = 1; st.anim = false; var f0 = figure(st.a, st.b, st.g); st.drag = {c: f0.c, X: f0.x - f0.c / 2, Y: f0.h, ox: p.x - G.C[0], oy: p.y - G.C[1]}; } else if (z){ stop(); lance(); k.redraw(); return; } }
      if (type === "up"){ st.drag = null; k.redraw(); return; } if (!st.drag || !st.cam) return;
      var X = (p.x - st.drag.ox - st.cam.xm) / st.cam.s, Y = (st.cam.y - p.y + st.drag.oy) / st.cam.s, f = depuis(X, Y), lo = 0, hi = 1, m, i, e;
      if (!f) for (i = 0; i < 12; i++){ m = (lo + hi) / 2; e = depuis(D.lerp(st.drag.X, X, m), D.lerp(st.drag.Y, Y, m)); if (e){ f = e; lo = m; } else hi = m; } else lo = 1;
      if (f){ st.drag.X = D.lerp(st.drag.X, X, lo); st.drag.Y = D.lerp(st.drag.Y, Y, lo); st.a = f.a; st.b = f.b; st.g = f.G; sync(); } k.redraw(); });
    function dans(P, p){ var i, a, b, s = 0; for (i = 0; i < P.length; i++){ a = P[i]; b = P[(i + 1) % P.length]; s += (b[0] - a[0]) * (p.y - a[1]) - (b[1] - a[1]) * (p.x - a[0]) > 0 ? 1 : -1; } return Math.abs(s) === P.length; }
    /* ---- image complète ---- */
    function render(){ var ctx = c.ctx, W = G.W = V.begin(), dk = D.dk(ctx), on = demo.on, t = demo.t, f = figure(st.a, st.b, st.g), ti = cadre(W, f), i, j, CA = D.BLUE, CB = D.ORANGE;
      if (!st.cam || on) st.cam = ti; else if (!st.drag){ var v = Math.min(1, (st.dt || 0.05) * 7); ["s", "xm", "y"].forEach(function(q){ st.cam[q] += (ti[q] - st.cam[q]) * v; }); }
      var fini = st.u >= 1, cache = on ? t < 6.6 || t > 10.4 && t < 12.6 || t > 16.4 && t < 18.8 || t > 22.6 && t < 24.5 : !fini, dr = f.G === 90, ob = f.G > 90, ec = Math.abs(f.c2 - f.s), a2 = f.a * f.a, b2 = f.b * f.b, qe = (sg(ec) === " ≈ " ? "≈ " : "") + nz(ec);
      if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2]); }
      else if (cache) D.head(ctx, W, "a² + b² = c² ?", ["les deux petits carrés remplissent-ils le grand ?"]);
      else if (dr) D.head(ctx, W, [[nz(a2) + " + " + nz(b2) + " = " + nz(f.s) + " : tout rentre", D.GREEN]], ["angle droit en C : a² + b² = c²"]);
      else D.head(ctx, W, [[qe + " cm² " + (ob ? "de vide" : "en trop"), D.RED]], [(ob ? "angle obtus, " : "angle aigu, ") + f.G + "° : c²" + sg(f.c2) + nz(f.c2) + (ob ? ", plus que " : ", moins que ") + nz(a2) + " + " + nz(b2), f.G + "° : c²" + sg(f.c2) + nz(f.c2) + (ob ? ", plus que " : ", moins que ") + nz(f.s)]);
      /* ---- la figure ---- */
      D.card(ctx, 10, Y0, W - 20, HS); ctx.save(); D.rr(ctx, 11, Y0 + 1, W - 22, HS - 2, 12); ctx.clip();
      var s = st.cam.s, A = [st.cam.xm - f.c / 2 * s, st.cam.y], B = [A[0] + f.c * s, A[1]], C = [A[0] + f.x * s, A[1] - f.h * s], cs = f.c * s, Z = [A[0] + cs / 2, A[1] + cs / 2];
      function carre(P, Q, n){ var ux = (Q[0] - P[0]) / n, uy = (Q[1] - P[1]) / n; return {P: [P, Q, [Q[0] + uy * n, Q[1] - ux * n], [P[0] + uy * n, P[1] - ux * n]], O: P, e: [ux, uy], m: [(P[0] + Q[0]) / 2 + uy * n / 2, (P[1] + Q[1]) / 2 - ux * n / 2]}; }
      var qb = carre(A, C, f.b), qa = carre(C, B, f.a), gros = f.b >= f.a ? qb : qa, petit = f.b >= f.a ? qa : qb, KC = [A, B, [B[0], B[1] + cs], [A[0], A[1] + cs]], Gr = f.b >= f.a ? {n: f.b, c: CB} : {n: f.a, c: CA}, Pt = f.b >= f.a ? {n: f.a, c: CA} : {n: f.b, c: CB}; G.C = C; G.zones = [qa.P, qb.P, KC];
      function hach(col, pas, w){ ctx.strokeStyle = col; ctx.lineWidth = w; ctx.beginPath(); for (var q = -HS; q < W + HS; q += pas){ ctx.moveTo(q, Y0 + HS); ctx.lineTo(q + HS, Y0); } ctx.stroke(); }
      /* le carré c² vide, puis les traces des deux petits carrés */
      D.raw(ctx, function(){ ctx.save(); ctx.beginPath(); trace(ctx, KC); ctx.fillStyle = dk ? "#22334f" : "#eef2f7"; ctx.fill(); if (fini && ob && !(on && t < 10.6)){ ctx.clip(); ctx.fillStyle = dk ? "rgba(240,120,110,.16)" : "rgba(200,55,45,.09)"; ctx.fill(); hach(dk ? "rgba(240,130,120,.55)" : "rgba(200,55,45,.42)", 9, 1.6); } ctx.restore(); });
      [[qa, CA], [qb, CB]].forEach(function(q){ ctx.fillStyle = D.rgba(D.nt(ctx, q[1]), 0.13); D.raw(ctx, function(){ ctx.beginPath(); trace(ctx, q[0].P); ctx.fill(); }); if (st.u > 0) D.line(ctx, q[0].P.concat([q[0].P[0]]), q[1], 1.6, [5, 4]); });
      /* le triangle */
      D.raw(ctx, function(){ ctx.save(); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.22)"; ctx.shadowBlur = 8; ctx.shadowOffsetY = 2; } ctx.beginPath(); trace(ctx, [A, B, C]); ctx.fillStyle = dk ? "#dfe7f3" : "#ffffff"; ctx.fill(); ctx.restore(); });
      /* les morceaux : le grand des deux carrés est coupé par son centre, parallèlement et perpendiculairement à AB ; l'autre reste entier */
      var M = [], or = Math.atan2(gros.e[1], gros.e[0]), op = Math.atan2(petit.e[1], petit.e[0]), tour = or - op; while (tour > Math.PI / 4 + 1e-9) tour -= Math.PI / 2; while (tour < -Math.PI / 4 - 1e-9) tour += Math.PI / 2;
      function av(n){ return D.ease(D.u(st.u * DUR, n * 0.72, n * 0.72 + 1.15 + (n === 4 ? 0.3 : 0))); }
      [[-1, 1], [1, 1], [1, -1], [-1, -1]].forEach(function(z, n){ var P = coupe(coupe(gros.P, z[0], 0, z[0] * gros.m[0]), 0, z[1], z[1] * gros.m[1]), w = av(n), dx = (Z[0] - z[0] * cs / 2 - gros.m[0]) * w, dy = (Z[1] - z[1] * cs / 2 - gros.m[1]) * w; M.push({P: P, dx: dx, dy: dy, r: 0, w: w, o: gros, k: Gr}); });
      var w4 = av(4); M.push({P: petit.P, dx: (Z[0] - petit.m[0]) * w4, dy: (Z[1] - petit.m[1]) * w4, r: tour * w4, w: w4, o: petit, k: Pt});
      M.forEach(function(q){ var ca = Math.cos(q.r), sa = Math.sin(q.r), m = q.o.m; q.Q = q.P.map(function(p){ var x = p[0] - m[0], y = p[1] - m[1]; return [m[0] + x * ca - y * sa + q.dx, m[1] + x * sa + y * ca + q.dy]; }); });
      var coupeVue = on ? D.u(t, 0.7, 1.7) : 1;
      function piece(q){ var base = D.nt(ctx, q.k.c), m = q.o.m, vol = Math.sin(Math.PI * q.w), n = q.k.n, e = q.o.e, l = n * s, x0 = q.o.P[0][0], y0 = q.o.P[0][1]; D.raw(ctx, function(){ ctx.save(); if (vol > 0.01){ ctx.shadowColor = dk ? "rgba(0,0,0,.6)" : "rgba(15,27,45,.38)"; ctx.shadowBlur = 16 * vol; ctx.shadowOffsetY = 7 * vol; } ctx.beginPath(); trace(ctx, q.Q); ctx.fillStyle = D.shade(base, dk ? -0.05 : 0.2); ctx.fill(); ctx.restore();
          ctx.save(); ctx.beginPath(); trace(ctx, q.Q); ctx.clip(); ctx.translate(m[0] + q.dx, m[1] + q.dy); ctx.rotate(q.r); ctx.translate(-m[0], -m[1]); ctx.fillStyle = D.lin(ctx, q.o.P[3][0], q.o.P[3][1], q.o.P[1][0], q.o.P[1][1], [[0, "rgba(255,255,255,.16)"], [1, "rgba(0,0,0,.07)"]]); ctx.fillRect(m[0] - l, m[1] - l, 2 * l, 2 * l); ctx.strokeStyle = "rgba(255,255,255,.5)"; ctx.lineWidth = 1.1; ctx.beginPath(); for (var g = 1; g < n - 0.01; g++){ ctx.moveTo(x0 + e[0] * g, y0 + e[1] * g); ctx.lineTo(x0 + e[0] * g + e[1] * n, y0 + e[1] * g - e[0] * n); ctx.moveTo(x0 + e[1] * g, y0 - e[0] * g); ctx.lineTo(x0 + e[1] * g + e[0] * n, y0 - e[0] * g + e[1] * n); } ctx.stroke(); ctx.restore();
          ctx.lineJoin = "round"; if (q.k === Pt || coupeVue >= 1 || q.w > 0){ ctx.beginPath(); trace(ctx, q.Q); ctx.strokeStyle = dk ? "#0f1b2e" : "#ffffff"; ctx.lineWidth = 2; ctx.stroke(); } }); }
      M.slice().sort(function(p, q){ return (p.w >= 1 ? 0 : p.w > 0 ? 2 : 1) - (q.w >= 1 ? 0 : q.w > 0 ? 2 : 1); }).forEach(piece);
      if (coupeVue > 0 && M[0].w === 0){ [[1, 0], [0, 1]].forEach(function(z){ var P = gros.P, ts = [], n, p, q, u; for (n = 0; n < 4; n++){ p = P[n]; q = P[(n + 1) % 4]; var g0 = (p[0] - gros.m[0]) * z[1] + (p[1] - gros.m[1]) * z[0], g1 = (q[0] - gros.m[0]) * z[1] + (q[1] - gros.m[1]) * z[0]; if (g0 * g1 < 0){ u = g0 / (g0 - g1); ts.push([p[0] + (q[0] - p[0]) * u, p[1] + (q[1] - p[1]) * u]); } } if (ts.length === 2){ ts.sort(function(m, n){ return m[0] + m[1] - n[0] - n[1]; }); D.line(ctx, [ts[0], [D.lerp(ts[0][0], ts[1][0], coupeVue), D.lerp(ts[0][1], ts[1][1], coupeVue)]], D.INK, 2.4); } }); }
      /* ce qui est en trop : morceaux superposés, et ce qui dépasse du carré */
      if (fini && !dr && !ob) D.raw(ctx, function(){ var L = [], R = dk ? "rgba(214,72,62,.86)" : "rgba(200,55,45,.86)"; for (i = 0; i < 5; i++) for (j = i + 1; j < 5; j++){ var I = commun(M[i].Q, M[j].Q); if (I.length > 2 && Math.abs(aire(I)) > 0.5) L.push(aire(I) < 0 ? I.reverse() : I); }
          ctx.save(); ctx.beginPath(); L.forEach(function(P){ trace(ctx, P); }); ctx.clip(); ctx.fillStyle = R; ctx.fillRect(0, Y0, W, HS); hach("rgba(255,255,255,.55)", 9, 1.6); ctx.restore();
          ctx.save(); ctx.beginPath(); ctx.rect(0, Y0, W, HS); trace(ctx, KC.slice().reverse()); ctx.clip("evenodd"); M.forEach(function(q){ ctx.beginPath(); trace(ctx, q.Q); ctx.save(); ctx.clip(); ctx.fillStyle = R; ctx.fillRect(0, Y0, W, HS); hach("rgba(255,255,255,.55)", 9, 1.6); ctx.restore(); }); ctx.restore(); });
      var bord = fini && !cache ? (dr ? D.GREEN : D.RED) : D.INK; D.line(ctx, KC.concat([KC[0]]), bord, fini && !cache ? 4 : 3);
      D.line(ctx, [A, C, B, A], D.INK, 2.6);
      /* angle en C : équerre à 90°, arc sinon ; lettres des côtés, dans le triangle clair même la nuit */
      var uA = [(A[0] - C[0]) / f.b / s, (A[1] - C[1]) / f.b / s], uB = [(B[0] - C[0]) / f.a / s, (B[1] - C[1]) / f.a / s], ra = 13, cg = dr ? "#0f7a5c" : "#c8372d";
      D.raw(ctx, function(){ if (dr) D.line(ctx, [[C[0] + uA[0] * ra, C[1] + uA[1] * ra], [C[0] + (uA[0] + uB[0]) * ra, C[1] + (uA[1] + uB[1]) * ra], [C[0] + uB[0] * ra, C[1] + uB[1] * ra]], cg, 2.4); else { ctx.strokeStyle = cg; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.arc(C[0], C[1], 17, Math.atan2(uB[1], uB[0]), Math.atan2(uA[1], uA[0])); ctx.stroke(); }
        var nb = [-uA[1], uA[0]], na = [uB[1], -uB[0]]; D.T(ctx, "b", D.lerp(C[0], A[0], 0.55) - nb[0] * 13, D.lerp(C[1], A[1], 0.55) - nb[1] * 13, {s: 15, w: 800, c: "#a85a00"}); D.T(ctx, "a", D.lerp(C[0], B[0], 0.55) - na[0] * 13, D.lerp(C[1], B[1], 0.55) - na[1] * 13, {s: 15, w: 800, c: "#1a5fa8"});
        var lx = [D.lerp(C[0], A[0], 0.55) - nb[0] * 13, D.lerp(C[0], B[0], 0.55) - na[0] * 13], fc = [0.5, 0.78, 0.25].filter(function(z){ return lx.every(function(v){ return Math.abs(v - A[0] - z * cs) > 15; }); })[0]; if (f.h * s > 60) fc = 0.5; D.T(ctx, "c", A[0] + cs * (fc || 0.5), A[1] - (ob || dr || fc !== 0.5 ? 11 : 19), {s: 15, w: 800, c: "#13233a"}); });
      /* repère pendant qu'on tire C : sur ce demi-cercle, l'angle est droit */
      if (st.drag){ ctx.save(); ctx.strokeStyle = D.GREEN; ctx.lineWidth = 1.8; ctx.setLineDash([3, 5]); ctx.beginPath(); ctx.arc((A[0] + B[0]) / 2, A[1], cs / 2, Math.PI, 2 * Math.PI); ctx.stroke(); ctx.restore(); }
      /* étiquettes des carrés */
      function etq(q, L, n, col){ var mx = n * s * 1.02, tx = L.filter(function(z){ return D.tagW(ctx, z, 13.5) <= mx; })[0] || L[L.length - 1]; D.tag(ctx, tx, D.clamp(q.m[0], 14 + D.tagW(ctx, tx, 13.5) / 2, W - 14 - D.tagW(ctx, tx, 13.5) / 2), q.m[1], {s: 13.5, c: col}); }
      etq(qa, ["a² = " + nz(f.a) + "² = " + nz(a2), "a² = " + nz(a2), "a²"], f.a, D.BLUE); etq(qb, ["b² = " + nz(f.b) + "² = " + nz(b2), "b² = " + nz(b2), "b²"], f.b, D.OTX);
      D.tag(ctx, "c²", Math.min(B[0] + 9, W - 14 - D.tagW(ctx, "c²", 14)), A[1] + cs * 0.72, {s: 14, c: D.INK, a: "left"});
      /* poignée C et valeur de l'angle, dans l'espace libre entre les deux carrés */
      var bi = [-(uA[0] + uB[0]), -(uA[1] + uB[1])], nb2 = Math.hypot(bi[0], bi[1]) || 1, de = Math.max(33, 11 + 26 / Math.tan((90 - f.G / 2) * RAD)); D.tag(ctx, Math.round(f.G) + "°", C[0] + bi[0] / nb2 * de, C[1] + bi[1] / nb2 * de, {s: 13.5, c: dr ? D.GREEN : D.RED});
      D.dot(ctx, C[0], C[1], D.INK, 7); if (!on && !st.drag) D.appel(ctx, C[0], C[1], 8, D.INK, st.T); ctx.restore();
      /* ---- comparaison des aires : a² et b² bout à bout, c² dessous ---- */
      var y1 = Y0 + HS + 8, H1 = VH - 10 - y1, x0 = 22, bw = W - 44, u = bw / Math.max(40, f.s, f.c2), bh = 29, ya = y1 + 12, yb = ya + bh + 8; D.card(ctx, 10, y1, W - 20, H1);
      function barre(x, y, w, col, L){ D.raw(ctx, function(){ var cn = D.nt(ctx, col); D.rr(ctx, x, y, w, bh, 5); ctx.fillStyle = D.lin(ctx, 0, y, 0, y + bh, [[0, D.shade(cn, 0.14)], [1, cn]]); ctx.fill(); L = L.filter(function(z){ return D.tw(ctx, z, 14, 800) <= w - 12; })[0]; if (L) D.T(ctx, L, x + w / 2, y + bh / 2 + 0.5, {s: 14, w: 800, c: dk ? "#0f1b2e" : "#ffffff"}); }); return !!L; }
      barre(x0, ya, a2 * u - 1, D.BLUE, ["a² = " + nz(a2), nz(a2)]); barre(x0 + a2 * u + 1, ya, b2 * u - 1, D.OTX, ["b² = " + nz(b2), nz(b2)]);
      var tc = cache ? "c² = ?" : "c²" + sg(f.c2) + nz(f.c2), wc = f.c2 * u; barre(x0, yb, wc, "#4c6180", [tc, cache ? "?" : nz(f.c2)]);
      if (!dr && fini && !cache){ var xa = x0 + Math.min(f.s, f.c2) * u, xb = x0 + Math.max(f.s, f.c2) * u, yy = ob ? ya : yb, te = [qe + (ob ? " de vide" : " en trop"), qe], wz = xb - xa; D.raw(ctx, function(){ D.rr(ctx, xa + 2, yy + 1, Math.max(1, wz - 3), bh - 2, 5); ctx.fillStyle = dk ? "rgba(240,120,110,.18)" : "rgba(200,55,45,.10)"; ctx.fill(); }); ctx.save(); ctx.strokeStyle = D.RED; ctx.lineWidth = 1.8; ctx.setLineDash([4, 3]); D.rr(ctx, xa + 2, yy + 1, Math.max(1, wz - 3), bh - 2, 5); ctx.stroke(); ctx.restore();
        var dd = te.filter(function(z){ return D.tw(ctx, z, 13.5, 800) <= wz - 8; })[0]; if (dd) D.T(ctx, dd, (xa + xb) / 2, yy + bh / 2 + 0.5, {s: 13.5, w: 800, c: D.RED}); else { dd = te.filter(function(z){ return xb + 8 + D.tw(ctx, z, 13.5, 800) <= W - 22; })[0]; if (dd) D.T(ctx, dd, xb + 8, yy + bh / 2 + 0.5, {s: 13.5, w: 800, c: D.RED, a: "left"}); } }
      V.end();
      ro.set(0, nz(a2) + " + " + nz(b2) + " = " + nz(f.s) + " cm²"); ro.set(1, cache ? "?" : (sg(f.c2) === " ≈ " ? "≈ " : "") + nz(f.c2) + " cm²"); ro.set(2, Math.round(f.G) + "°" + (dr ? " (droit)" : ob ? " (obtus)" : " (aigu)")); ro.set(3, cache ? "?" : dr ? "c² = a² + b²" : ob ? "c² > a² + b²" : "c² < a² + b²");
      if (on) nt(t < 6.6 ? "Le carré b² est coupé par son centre, parallèlement et perpendiculairement au côté c. Les morceaux glissent, sans changer d'aire." : t < 10.4 ? "Les cinq morceaux remplissent le carré de l'hypoténuse, sans vide ni superposition : 9 + 16 = 25, donc c = 5 cm." : t < 12.6 ? "Les morceaux gardent leur aire totale : 25 cm². Et le carré c² ?" : t < 16.4 ? "Angle obtus : le côté c s'allonge, son carré est trop grand pour les morceaux. 37 − 25 = 12 cm² restent vides." : t < 18.8 ? "Les morceaux gardent leur aire totale : 25 cm². Et le carré c² ?" : t < 22.6 ? "Angle aigu : le côté c raccourcit, les morceaux se superposent ou dépassent. 25 − 13 = 12 cm² sont en trop." : t < 24.5 ? "Que se passe-t-il quand l'angle redevient droit ?" : "C'est le théorème de Pythagore, et sa réciproque : si a² + b² = c², alors le triangle est rectangle en C.");
      else if (cache) nt("Le plus grand des deux carrés est coupé par son centre, parallèlement et perpendiculairement au côté c. Les morceaux se déplacent, sans changer d'aire.");
      else if (dr) nt("Angle droit : les morceaux remplissent exactement le carré c². Donc c = √" + nz(f.s) + sg(f.c) + nz(f.c) + " cm.", "ok");
      else if (ob) nt("Angle obtus : c²" + sg(f.c2) + nz(f.c2) + " cm² est plus grand que a² + b² = " + nz(f.s) + " cm². L'égalité de Pythagore est fausse, le triangle n'est pas rectangle en C.", "warn");
      else nt("Angle aigu : c²" + sg(f.c2) + nz(f.c2) + " cm² est plus petit que a² + b² = " + nz(f.s) + " cm². L'égalité de Pythagore est fausse, le triangle n'est pas rectangle en C.", "warn");
    }
    drive(0); k.draw(function(){ st.wake = 5; render(); });
    k.loop(function(){ var dt = tick(); st.dt = dt; st.T += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else if (st.anim){ st.u += dt / DUR; st.wake = 5; if (st.u >= 1){ st.u = 1; st.anim = false; } } if (demo.on || (st.wake -= dt) > 0) render(); }).play();
  }
});
})();
/* </v8 m3-c08-carres> */
SFA.sim({
  id:"m3-c08-dissection", ch:"c08", tag:"Preuve visuelle", titre:"Preuve sans calcul : quatre triangles qui se déplacent",
  resume:"Un grand carré de côté a + b, quatre triangles identiques : la place libre change de forme mais pas d'aire.",
  but:"Fais glisser le curseur de la position 1 (deux carrés a² et b² libres) à la position 2 (un seul carré c² libre).",
  aRetenir:"Dans les deux positions, la place libre = grand carré − 4 triangles : elle a la même aire. Donc a² + b² = c².",
  piege:"Ce n'est pas un « dessin qui illustre » : c'est une démonstration. Les triangles ne sont que déplacés, jamais déformés.",
  build:function(k,S){
    var c=k.canvas(0,{ratio:.92}), P=S.draw.palette;
    var a=k.slider("a",2,8,0.5,3,""), b=k.slider("b",2,8,0.5,5,"");
    var tt=k.slider("Position (1 → 2)",0,1,0.02,0,"");
    var lp=k.loop(function(dt){ var v=tt.value+dt*0.35; if(v>=1){ v=1; lp.pause(); } tt.set(v); k.redraw(); });
    k.button("Animer",function(){ if(tt.value>=1) tt.set(0); lp.play(); },true);
    k.button("Retour",function(){ lp.pause(); tt.set(0); });
    var ro=k.readouts(["a² + b²","c²"]); var nt=k.note("");
    k.draw(function(){
      c.clear(); var ctx=c.ctx, A=a.value,B=b.value,s=A+B,t=tt.value, u=Math.min(c.W-30,c.H-30)/s, ox=(c.W-s*u)/2, oy=(c.H+s*u)/2;
      function X(x){return ox+x*u;} function Y(y){return oy-y*u;}
      ctx.fillStyle="#fff"; ctx.fillRect(X(0),Y(s),s*u,s*u);
      /* place libre en position 1 : a² et b² ; en position 2 : carré tourné */
      function tri(pts,dx,dy,col){ ctx.beginPath(); pts.forEach(function(p,i){ var x=X(p[0]+dx),y=Y(p[1]+dy); if(i===0) ctx.moveTo(x,y); else ctx.lineTo(x,y); }); ctx.closePath(); ctx.fillStyle=col; ctx.fill(); ctx.strokeStyle="#fff"; ctx.lineWidth=1.5; ctx.stroke(); }
      /* positions de départ (A) des 4 triangles, translations vers B */
      var pcs=[{p:[[0,A],[A,A],[0,s]],d:[0,-A],col:P.acc},{p:[[s,0],[s,A],[A,0]],d:[0,0],col:P.green},{p:[[A,s],[0,s],[A,A]],d:[B,0],col:P.amber},{p:[[A,A],[A,0],[s,A]],d:[-A,B],col:P.violet}];
      /* en B : T1 (0,0),(A,0),(0,B) ; on vérifie les translations ci-dessous */
      pcs.forEach(function(q){ tri(q.p,q.d[0]*t,q.d[1]*t,q.col); });
      ctx.strokeStyle=P.ink; ctx.lineWidth=2; ctx.strokeRect(X(0),Y(s),s*u,s*u);
      if(t<0.02){ S.draw.text(c,"a²",X(A/2),Y(A/2),{size:16,color:P.acc}); S.draw.text(c,"b²",X(A+B/2),Y(A+B/2),{size:16,color:P.green}); }
      if(t>0.98) S.draw.text(c,"c²",X(s/2),Y(s/2),{size:16,color:P.red});
      ro.set(0,S.fmt(A*A+B*B,2)); ro.set(1,S.fmt(A*A+B*B,2));
      nt.set(t<0.02?"Position 1 : la place libre est formée du carré a² = "+S.fmt(A*A,2)+" et du carré b² = "+S.fmt(B*B,2)+".":t>0.98?"Position 2 : la place libre est un seul carré, celui de l'hypoténuse c.":"Les triangles glissent : l'aire libre ne change pas.","ok");
    });
  }
});
SFA.sim({
  id:"m3-c08-spirale", ch:"c08", tag:"Racines carrées", titre:"La spirale de Théodore : construire √2, √3, √4…",
  resume:"Chaque nouveau triangle rectangle de côté 1 fabrique la racine carrée suivante.",
  but:"Augmente le nombre de triangles (ou lance la construction pas à pas). Lis la longueur de la dernière hypoténuse et repère les carrés parfaits : les points dorés tombent sur des longueurs entières.",
  aRetenir:"Quand les côtés de l'angle droit mesurent √k et 1, l'hypoténuse vaut √(k + 1), car (√k)² + 1² = k + 1. Les longueurs √2, √3, √5… se construisent à la règle et au compas.",
  piege:"√3 ≈ 1,732 n'est pas égal à 1,732 : les décimales de √3 ne s'arrêtent jamais. On l'écrit √3 pour la valeur exacte.",
  build:function(k,S){
    var M3=window.M3, c=k.canvas(0,{ratio:1.05}), P=S.draw.palette, T=S.draw.tint;
    var n=k.slider("Nombre de triangles",1,16,1,6,"");
    var lp=k.loop(function(dt){ acc+=dt; if(acc>0.55){ acc=0; if(n.value>=16){ lp.pause(); } else n.set(n.value+1); k.redraw(); } }), acc=0;
    k.button("Construire pas à pas",function(){ n.set(1); acc=0; lp.play(); k.redraw(); },true);
    var ro=k.readouts(["Dernière hypoténuse","Valeur approchée","Carré parfait ?"]); var nt=k.note("");
    window.M3.fit(c,0.72,1.05);
    k.draw(function(){
      c.clear(); var N=n.value, ctx=c.ctx, pts=[], phi=0, fs=M3.sz(c,13);
      for(var j=1;j<=N+1;j++){ pts.push([Math.sqrt(j)*Math.cos(phi),Math.sqrt(j)*Math.sin(phi)]); phi+=Math.atan(1/Math.sqrt(j)); }
      var xs=pts.map(function(p){return p[0];}).concat([0]), ys=pts.map(function(p){return p[1];}).concat([0]);
      var mnx=Math.min.apply(null,xs), mxx=Math.max.apply(null,xs), mny=Math.min.apply(null,ys), mxy=Math.max.apply(null,ys);
      var sc=Math.min((c.W-64)/(mxx-mnx),(c.H-64)/(mxy-mny)), ox=c.W/2-(mnx+mxx)/2*sc, oy=c.H/2+(mny+mxy)/2*sc;
      function Tt(p){ return [ox+p[0]*sc, oy-p[1]*sc]; }
      var o=Tt([0,0]);
      for(var i=0;i<N;i++){ var p=Tt(pts[i]),q=Tt(pts[i+1]), last=i===N-1, hue=P.acc;
        ctx.beginPath(); ctx.moveTo(o[0],o[1]); ctx.lineTo(p[0],p[1]); ctx.lineTo(q[0],q[1]); ctx.closePath();
        ctx.fillStyle=last?T(P.red,.26):T(i%2?P.teal:P.acc,.10+0.05*(i%3)); ctx.fill(); ctx.strokeStyle=last?P.red:T(P.acc,.75); ctx.lineWidth=last?2.6:1.4; ctx.lineJoin="round"; ctx.stroke();
        /* angle droit au sommet p */
        var ux=(o[0]-p[0]), uy=(o[1]-p[1]), vx=(q[0]-p[0]), vy=(q[1]-p[1]), lu=Math.hypot(ux,uy), lv=Math.hypot(vx,vy), sz=Math.min(8,sc*0.18);
        if(sz>3){ ctx.beginPath(); ctx.moveTo(p[0]+ux/lu*sz,p[1]+uy/lu*sz); ctx.lineTo(p[0]+ux/lu*sz+vx/lv*sz,p[1]+uy/lu*sz+vy/lv*sz); ctx.lineTo(p[0]+vx/lv*sz,p[1]+vy/lv*sz); ctx.strokeStyle=last?P.red:T(P.acc,.8); ctx.lineWidth=1.2; ctx.stroke(); } }
      var lastp=Tt(pts[N]), prev=Tt(pts[N-1]);
      S.draw.line(c,o[0],o[1],lastp[0],lastp[1],P.red,3.4);
      for(i=0;i<=N;i++){ var pp=Tt(pts[i]), kk=i+1, rt=Math.round(Math.sqrt(kk)), perf=rt*rt===kk;
        var ang=Math.atan2(-(pp[1]-o[1]),pp[0]-o[0]), off=(c.W<430?15:19);
        if(perf){ S.draw.glow(c,pp[0],pp[1],16,P.yellow,.7); S.draw.dot(c,pp[0],pp[1],5.5,P.amber); }
        else S.draw.dot(c,pp[0],pp[1],3,i===N?P.red:P.acc);
        if(N<=11||perf||i===N) S.draw.label(c,"√"+kk,pp[0]+Math.cos(ang)*off,pp[1]-Math.sin(ang)*off,{color:perf?P.amber:i===N?P.red:P.acc,size:fs-2,math:true}); }
      var m1=Tt([pts[N-1][0],pts[N-1][1]]);
      S.draw.label(c,"1",(m1[0]+lastp[0])/2+(lastp[0]-m1[0])*0.0+Math.cos(Math.atan2(-(lastp[1]-m1[1]),lastp[0]-m1[0])+Math.PI/2)*13,(m1[1]+lastp[1])/2-Math.sin(Math.atan2(-(lastp[1]-m1[1]),lastp[0]-m1[0])+Math.PI/2)*13,{color:P.ink,size:fs-2});
      S.draw.dot(c,o[0],o[1],4.5,P.ink);
      var m=N+1, rt2=Math.round(Math.sqrt(m)), perfect=rt2*rt2===m;
      ro.set(0,"√"+m); ro.set(1,perfect?S.fmt(rt2,0):S.fmt(Math.sqrt(m),4)+"…"); ro.set(2,perfect?"oui : √"+m+" = "+rt2:"non : irrationnel");
      nt.set(perfect?"√"+m+" = "+rt2+" : un carré parfait, la longueur est un nombre entier.":"Triangle n°"+N+" : côtés √"+N+" et 1, hypoténuse √"+N+"² + 1² = √"+m+". Ses décimales ne s'arrêtent jamais : on garde √"+m+" pour la valeur exacte.",perfect?"ok":"");
    });
  }
});
SFA.sim({
  id:"m3-c08-encadrement", ch:"c08", tag:"Irrationnels", titre:"Encadrer une racine carrée décimale par décimale",
  resume:"On resserre l'encadrement de √2 : la précision augmente sans jamais finir ni se répéter.",
  but:"Choisis un nombre et augmente le nombre de décimales : à chaque ligne, on zoome sur la case qui contient la racine (le point noir). Active le mode jeu et touche toi-même la bonne case pour deviner la décimale suivante. Compare les carrés des bornes avec le nombre de départ.",
  aRetenir:"Un encadrement donne une valeur approchée : par défaut (borne basse) et par excès (borne haute). Pour √2, aucun encadrement ne devient jamais une égalité : √2 est irrationnel.",
  piege:"Une calculatrice affiche 1,41421356… : c'est un arrondi. Jamais « √2 = 1,414 ». Mais attention : √9 = 3 est exact, c'est un carré parfait.",
  build:function(k,S){
    var M3=window.M3, c=k.canvas(0,{ratio:1.0}), P=S.draw.palette, T=S.draw.tint;
    var N=k.select("Nombre",[[2,"√2"],[3,"√3"],[5,"√5"],[7,"√7"],[10,"√10"],[9,"√9 (carré parfait)"]],2);
    var d=k.slider("Nombre de décimales",0,6,1,2,"");
    var gm=k.toggle("Mode jeu : devine la décimale suivante",false);
    var ro=k.readouts(["Borne basse","Borne haute","Carré de la borne basse","Carré de la borne haute"]); var nt=k.note("");
    var flash=null, score=0, geo={};
    function digit(r,i){ return Math.floor(r*Math.pow(10,i)+1e-9)%10; }
    c.pointer(function(t,p){
      if(t!=="down"||!gm.value||!geo.rows) return;
      var n=+N.value, r=Math.sqrt(n), D=d.value;
      if(Math.round(r)*Math.round(r)===n||D>=6){ return; }
      var g=geo; if(p.y<g.y1||p.y>g.y1+g.bh||p.x<g.L||p.x>g.R) return;
      var j=Math.min(9,Math.floor((p.x-g.L)/g.cw)), right=digit(r,D+1);
      if(j===right){ score++; flash={j:j,ok:true,at:Date.now()}; d.set(D+1); nt.set("Bien vu ! Chiffre "+j+" : √"+n+" = "+S.fmt(Math.floor(r*Math.pow(10,D+1)+1e-9)/Math.pow(10,D+1),D+1)+"… Total : "+score+" bonne(s) réponse(s).","ok"); }
      else { flash={j:j,ok:false,at:Date.now()}; nt.set("Non : la racine n'est pas dans la case "+j+" ("+(j<right?"elle est plus à droite":"elle est plus à gauche")+").","warn"); }
      k.redraw(); setTimeout(function(){ flash=null; k.redraw(); },900);
    });
    window.M3.fit(c,0.72,1.0);
    k.draw(function(){
      c.clear(); var ctx=c.ctx, n=+N.value, D=d.value, r=Math.sqrt(n), p=Math.pow(10,D), perfect=Math.round(r)*Math.round(r)===n, fs=M3.sz(c,13), game=gm.value&&!perfect&&D<6;
      var lo=perfect?r:Math.floor(r*p+1e-9)/p, hi=perfect?r:lo+1/p;
      var rows=D+1+(game?1:0), top=10, rh=Math.min(74,(c.H-36)/rows), L=18, R=c.W-18, cw=(R-L)/10, bh=Math.min(26,rh-30);
      geo={L:L,R:R,cw:cw,bh:bh,rows:rows,y1:0};
      for(var i=0;i<rows;i++){
        var q=Math.pow(10,i), li=Math.floor(r*q+1e-9)/q, hv=li+1/q, parentLo=i===0?0:Math.floor(r*Math.pow(10,i-1)+1e-9)/Math.pow(10,i-1);
        var y=top+i*rh, by=y+20, idx=Math.round((li-parentLo)*q), cur=(i===D)&&!game, ask=(game&&i===D+1);
        if(ask){ geo.y1=by; S.draw.text(c,"Où est √"+n+" ? Touche la bonne case",L,y+8,{size:fs,color:P.amber,align:"left",weight:800}); }
        else S.draw.text(c,(i===0?"Unités":i+(i===1?" décimale":" décimales"))+" :  "+S.fmt(li,i)+" < √"+n+" < "+S.fmt(hv,i),L,y+8,{size:fs,color:cur||(game&&i===D)?P.ink:P.grey,align:"left",weight:cur?800:600});
        for(var j=0;j<10;j++){
          var on=!ask&&(j===idx), fx=ask&&flash&&flash.j===j;
          S.draw.rrect(c,L+j*cw+1,by,cw-2,bh,5);
          ctx.fillStyle=fx?T(flash.ok?P.green:P.red,.35):on?T(cur?P.red:P.acc,cur?0.5:0.4):ask?T(P.amber,.14):"#f1f4f8"; ctx.fill();
          if(on||fx||ask){ ctx.lineWidth=on||fx?2:1.2; ctx.strokeStyle=fx?(flash.ok?P.green:P.red):on?(cur?P.red:P.acc):T(P.amber,.7); ctx.stroke(); }
          if(ask||(i===D&&!game)||true){ var dg=ask?"":""; }
          if(bh>=18) S.draw.text(c,S.fmt(parentLo+j/q*1+ (i===0?0:0),i===0?0:i)+"",L+j*cw+cw/2,by+bh/2+3,{size:Math.max(9,fs-4),color:on?P.ink:"#a5aebb",weight:on?800:600});
        }
        if(!ask){ var frac=((r-parentLo)*q)/10, px=L+frac*(R-L); ctx.fillStyle=P.ink; ctx.beginPath(); ctx.moveTo(px,by+3); ctx.lineTo(px-5,by-6); ctx.lineTo(px+5,by-6); ctx.closePath(); ctx.fill(); }
        if(i<rows-1&&!(game&&i===D)){ ctx.save(); ctx.strokeStyle=T(P.acc,0.4); ctx.setLineDash([3,4]); ctx.lineWidth=1.5; var nx=L+idx*cw; ctx.beginPath(); ctx.moveTo(nx,by+bh); ctx.lineTo(L,y+rh+20); ctx.moveTo(nx+cw,by+bh); ctx.lineTo(R,y+rh+20); ctx.stroke(); ctx.restore(); }
      }
      if(perfect) S.draw.label(c,"√"+n+" = "+S.fmt(r,0)+" exactement",c.W/2,c.H-14,{color:P.green,size:fs});
      else if(!game) S.draw.label(c,"√"+n+" ≈ "+S.fmt(r,Math.min(9,D+4))+"…",c.W/2,c.H-14,{color:P.acc,size:fs-1});
      ro.set(0,S.fmt(lo,D)); ro.set(1,S.fmt(hi,D)); ro.set(2,S.fmt(lo*lo,2*D+1)); ro.set(3,S.fmt(hi*hi,2*D+1));
      if(!game||!nt._set) {}
      if(!flash) nt.set(perfect?"√"+n+" = "+S.fmt(r,0)+" exactement : à chaque niveau le nombre tombe pile sur un trait.":game?"Mode jeu : touche la case de la ligne ambre où tu penses que se trouve √"+n+".":"Largeur de l'encadrement : "+S.fmt(1/p,D)+". Les carrés des bornes entourent "+n+" sans jamais l'égaler.",perfect?"ok":"");
    });
  }
});
