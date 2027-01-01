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
/* Chapitre 9 : Thalès, rapports et similitude */
/* <v8 m3-c09-thales> */
(function(){
var D = SFA.LX8;
/* refonte vague 8 (31/12/2026) : un escabeau vu de côté ; la barre [DE] glisse entre les deux montants en restant parallèle au sol : AD/AB = AE/AC = DE/BC ; si elle penche, les rapports ne sont plus égaux */
var AB = 200, AC = 180, nz = function(v, d){ return D.nz(v, d == null ? 3 : d); };
SFA.sim({
  id: "m3-c09-thales", ch: "c09", tag: "Thalès",
  titre: "Thalès sur un escabeau : la barre glisse, les rapports restent égaux",
  resume: "Une barre [DE] relie les deux montants d'un escabeau. Tant qu'elle est parallèle au sol, AD/AB, AE/AC et DE/BC sont égaux.",
  but: "Fais glisser la barre par D, écarte les pieds par C, puis penche la barre par E. Compare les trois rapports : quand sont-ils égaux ?",
  aRetenir: "Si (DE) // (BC), avec D sur [AB] et E sur [AC] : AD/AB = AE/AC = DE/BC. Les longueurs du triangle ADE sont proportionnelles à celles du triangle ABC.",
  piege: "Thalès ne marche que si les droites sont parallèles. Et il faut mettre en rapport des segments qui se correspondent : AD avec AB (pas avec DB).",
  build: function(k, S){
    var VH = 612, c = k.canvas(VH, {studio: true}), V = D.view(c, VH), tick = D.clock(), TF = 27, Y0 = 90, HS = 384, G = {};
    var st = {t: 0.4, sh: 0, bc: 120, T: 0, wake: 5, drag: null}, SL = {};
    function curseur(q, lab, mn, mx, stp, v, u, f){ SL[q] = k.slider(lab, mn, mx, stp, v, u, function(w){ stop(); st[q] = f(w); }); }
    curseur("t", "Position de D : AD", 20, 180, 10, 80, "cm", function(w){ return w / AB; }); curseur("bc", "Écart des pieds BC", 100, 150, 5, 120, "cm", function(w){ return w; }); curseur("sh", "Décalage de E (0 = parallèle)", -54, 54, 9, 0, "cm", function(w){ return w / AC; });
    k.button("Remettre la barre parallèle au sol", function(){ stop(); st.sh = 0; sync(); }, true);
    var demo = D.demo(k, function(){ drive(0); }), ro = k.readouts(["AD ÷ AB", "AE ÷ AC", "DE ÷ BC", "Droites"]), nt = D.note(k);
    function p5(v){ return Math.round(v * 20) / 20; }
    function te(){ return D.clamp(st.t + st.sh, 0.05, 1); }
    function stop(){ if (demo.on){ st.t = D.clamp(p5(st.t), 0.1, 0.9); st.sh = p5(st.sh); st.bc = Math.round(st.bc / 5) * 5; sync(); } demo.stop(); }
    function sync(){ SL.t.set(Math.round(st.t * AB)); SL.sh.set(Math.round(st.sh * AC)); SL.bc.set(Math.round(st.bc)); }
    /* ---- démo : tout l'état se déduit du temps t ---- */
    function cle(t, K){ for (var i = 1; i < K.length; i++) if (t < K[i][0]) return D.lerp(K[i - 1][1], K[i][1], D.ease(D.u(t, K[i - 1][0], K[i][0]))); return K[K.length - 1][1]; }
    function drive(t){ st.t = cle(t, [[0.5, 0.4], [2.6, 0.75], [4.7, 0.2], [6.2, 0.4]]); st.bc = cle(t, [[10.5, 120], [12, 150], [22.6, 150], [23.6, 120]]); st.sh = cle(t, [[16.2, 0], [17.7, 0.3], [22.4, 0.3], [23.7, 0]]); st.t = Math.round(st.t * 200) / 200; st.sh = Math.round(st.sh * 200) / 200; st.bc = Math.round(st.bc); sync(); }
    function titre(t){ return D.titre(t, [[0, "Quelle longueur pour DE ?", ["une barre parallèle au sol, entre les deux montants", "une barre parallèle au sol"]], [1.7, "La barre glisse", ["parallèle au sol : les trois rapports avancent ensemble", "les trois rapports avancent ensemble"]],
        [6.4, [["DE = 48 cm", D.GREEN]], ["AD/AB = 80/200 = 0,4, donc DE = 0,4 × 120"]], [10.3, "Et si on écarte les pieds ?", ["le pied C recule, la barre reste parallèle au sol", "la barre reste parallèle au sol"]],
        [12.2, [["DE = 60 cm, toujours 0,4 × BC", D.GREEN]], ["BC = 150 cm, et 60/150 = 80/200 = 0,4"]], [16, "Et si la barre penche ?", ["E descend, D ne bouge pas"]],
        [17.9, [["Trois rapports différents", D.RED]], ["(DE) n'est plus parallèle à (BC) : pas de Thalès"]], [22.2, "On la remet parallèle au sol", ["E remonte, les pieds se rapprochent"]],
        [23.9, [["Rapports égaux : 0,4", D.GREEN]], ["(DE) // (BC) : AD/AB = AE/AC = DE/BC"]]]); }
    /* ---- gestes : D fait glisser la barre, E la fait pencher, C écarte les pieds ---- */
    c.pointer(function(type, q){ var p = V.pt(q), g = G, z = null, m = 26; if (!g.A) return; ["D", "E", "C"].forEach(function(n){ var d = Math.hypot(p.x - g[n][0], p.y - g[n][1]); if (d < m){ m = d; z = n; } });
      if (!z && Math.abs(p.y - D.lerp(g.D[1], g.E[1], D.clamp((p.x - g.D[0]) / (g.E[0] - g.D[0] || 1), 0, 1))) < 14 && p.x > g.D[0] && p.x < g.E[0]) z = "D";
      if (type === "move" && !st.drag){ c.cv.style.cursor = z === "C" ? "ew-resize" : z ? "grab" : "default"; return; }
      if (type === "down" && z){ stop(); st.drag = {n: z, dx: p.x - g[z][0], dy: p.y - g[z][1]}; k.redraw(); return; } if (type === "up"){ st.drag = null; k.redraw(); return; } if (!st.drag) return;
      var n = st.drag.n, py = p.y - st.drag.dy, u = (py - g.A[1]) / (g.B[1] - g.A[1]); if (n === "D") st.t = D.clamp(p5(u), 0.1, 0.9); else if (n === "E") st.sh = D.clamp(p5(D.clamp(u, 0.05, 1) - st.t), -0.3, 0.3); else st.bc = D.clamp(Math.round((p.x - st.drag.dx - g.B[0]) / g.s / 5) * 5, 100, 150); sync(); k.redraw(); });
    /* tube métallique entre deux points */
    function tube(ctx, P, Q, w, col, o){ var a = Math.atan2(Q[1] - P[1], Q[0] - P[0]), L = Math.hypot(Q[0] - P[0], Q[1] - P[1]), dk = D.dk(ctx); D.raw(ctx, function(){ ctx.save(); ctx.translate(P[0], P[1]); ctx.rotate(a); if (o && o.ombre){ ctx.shadowColor = dk ? "rgba(0,0,0,.5)" : "rgba(15,27,45,.25)"; ctx.shadowBlur = 7; ctx.shadowOffsetY = 3; } D.rr(ctx, 0, -w / 2, L, w, o && o.r != null ? o.r : 3); ctx.fillStyle = D.lin(ctx, 0, -w / 2, 0, w / 2, [[0, D.shade(col, 0.1)], [0.35, D.shade(col, 0.5)], [0.6, col], [1, D.shade(col, -0.24)]]); ctx.fill(); ctx.restore(); }); }
    /* ---- image complète ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, T = st.t, E = te(), BC = st.bc, par = Math.abs(E - T) < 1e-3, i;
      var cA = (AB * AB + AC * AC - BC * BC) / (2 * AB * AC), DEc = Math.sqrt(Math.pow(T * AB, 2) + Math.pow(E * AC, 2) - 2 * T * AB * E * AC * cA), rA = T, rE = E, rD = DEc / BC, cache = on ? t < 6.4 || t > 10.3 && t < 12.2 || t > 16 && t < 17.9 || t > 22.2 && t < 23.9 : false, cE = on && (t > 16 && t < 17.9 || t > 22.2 && t < 23.9);
      function q(v, d){ return D.sg(v, d) + nz(v, d); }
      if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2]); }
      else if (par) D.head(ctx, W, [["DE" + q(DEc, 2) + " cm : rapports égaux", D.GREEN]], ["(DE) // (BC) : " + nz(T * AB, 1) + "/200 = " + nz(E * AC, 1) + "/180 = " + nz(DEc, 2) + "/" + BC + " = " + nz(T), nz(T * AB, 1) + "/200 = " + nz(E * AC, 1) + "/180 = " + nz(DEc, 2) + "/" + BC + " = " + nz(T)]);
      else D.head(ctx, W, [["Rapports différents", D.RED]], ["(DE) n'est pas parallèle à (BC) : pas de Thalès"]);
      /* ---- la pièce ---- */
      D.card(ctx, 10, Y0, W - 20, HS); var ys = Y0 + HS - 50, s = 1.68, xb = mob ? 34 : W / 2 - 150, xA = (AB * AB - AC * AC + BC * BC) / (2 * BC), hA = Math.sqrt(AB * AB - xA * xA), A = [xb + xA * s, ys - hA * s], B = [xb, ys], C = [xb + BC * s, ys], P = [D.lerp(A[0], B[0], T), D.lerp(A[1], B[1], T)], Q = [D.lerp(A[0], C[0], E), D.lerp(A[1], C[1], E)]; G = {A: A, B: B, C: C, D: P, E: Q, s: s};
      ctx.save(); D.rr(ctx, 11, Y0 + 1, W - 22, HS - 2, 12); ctx.clip();
      D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, 0, Y0, 0, ys, dk ? [[0, "#18263e"], [1, "#1d2d49"]] : [[0, "#fbfcfe"], [1, "#eef3f8"]]); ctx.fillRect(10, Y0, W, HS); ctx.fillStyle = dk ? "#25364f" : "#dde4ec"; ctx.fillRect(10, ys - 9, W, 13); ctx.fillStyle = D.lin(ctx, 0, ys + 4, 0, Y0 + HS, dk ? [[0, "#33445f"], [1, "#25344c"]] : [[0, "#cbb79c"], [1, "#e0d2bd"]]); ctx.fillRect(10, ys + 4, W, 60); ctx.strokeStyle = dk ? "rgba(255,255,255,.08)" : "rgba(110,80,45,.22)"; ctx.lineWidth = 1; ctx.beginPath(); for (i = -4; i < 14; i++){ ctx.moveTo(W / 2 + (i - 5) * 44, ys + 4); ctx.lineTo(W / 2 + (i - 5) * 62, Y0 + HS); } ctx.stroke();
        [[B[0], 30], [C[0], 24]].forEach(function(z){ ctx.fillStyle = dk ? "rgba(0,0,0,.4)" : "rgba(60,40,20,.25)"; ctx.beginPath(); ctx.ellipse(z[0], ys + 7, z[1], 4.5, 0, 0, 6.2832); ctx.fill(); }); });
      /* triangles ABC et ADE */
      function tri(L, col, al){ D.raw(ctx, function(){ ctx.beginPath(); L.forEach(function(z, n){ if (n) ctx.lineTo(z[0], z[1]); else ctx.moveTo(z[0], z[1]); }); ctx.closePath(); ctx.fillStyle = D.rgba(D.nt(ctx, col), al); ctx.fill(); }); }
      tri([A, B, C], D.BLUE, dk ? 0.1 : 0.06); tri([A, P, Q], par ? D.GREEN : D.RED, dk ? 0.24 : 0.16);
      /* l'escabeau : montant arrière, marches, montant avant, plateau, patins */
      var alu = dk ? "#8fa3c0" : "#8a9bb2", al2 = dk ? "#7388a8" : "#74869f"; tube(ctx, A, C, 8, al2);
      tube(ctx, A, B, 11, alu, {ombre: true}); for (i = 1; i <= 6; i++){ var f = i / 7, mx = D.lerp(A[0], B[0], f), my = D.lerp(A[1], B[1], f); tube(ctx, [mx - 8, my], [mx + Math.min(34, 10 + i * 9), my], 8, dk ? "#5d7292" : "#5b6f8c", {r: 2, ombre: true}); }
      tube(ctx, [A[0] - 15, A[1] - 7], [A[0] + 15, A[1] - 7], 9, dk ? "#5d7292" : "#5b6f8c", {r: 3, ombre: true});
      D.raw(ctx, function(){ [B, C].forEach(function(z, n){ D.rr(ctx, z[0] - 9, ys - 5, 18, 10, 3); ctx.fillStyle = dk ? "#0f1b2e" : "#23324a"; ctx.fill(); }); D.disc(ctx, A[0], A[1], 6.5, dk ? "#dfe7f3" : "#23324a"); D.disc(ctx, A[0], A[1], 2.6, dk ? "#23324a" : "#dfe7f3"); });
      /* sol : droite (BC) ; barre : segment [DE] prolongé */
      var ex = 26, an = Math.atan2(Q[1] - P[1], Q[0] - P[0]), cv = par ? D.GREEN : D.RED; D.line(ctx, [[B[0] - 16, ys + 5], [C[0] + 16, ys + 5]], D.INK, 2.6); D.line(ctx, [[P[0] - Math.cos(an) * ex, P[1] - Math.sin(an) * ex], [Q[0] + Math.cos(an) * ex, Q[1] + Math.sin(an) * ex]], cv, 1.8, [5, 4]);
      tube(ctx, P, Q, 11, D.nt(ctx, D.VI), {ombre: true, r: 5});
      /* cotes le long des montants */
      function cote(M, N, sens, tx, col, ym){ var dx = N[0] - M[0], dy = N[1] - M[1], L = Math.hypot(dx, dy), nx = -dy / L * sens, ny = dx / L * sens, o = 23, a = [M[0] + nx * o, M[1] + ny * o], b = [N[0] + nx * o, N[1] + ny * o]; D.line(ctx, [a, b], col, 2); [a, b].forEach(function(z){ D.line(ctx, [[z[0] - nx * 5, z[1] - ny * 5], [z[0] + nx * 5, z[1] + ny * 5]], col, 2); }); var ex2 = (a[0] + b[0]) / 2 + (nx < 0 ? -8 : 8), pl = nx < 0 ? ex2 - 14 : W - 14 - ex2; tx = tx.filter(function(z){ return D.tw(ctx, z, 14, 800) <= pl; })[0] || tx[tx.length - 1]; D.T(ctx, tx, ex2, Math.min((a[1] + b[1]) / 2, ym || 1e4), {s: 14, w: 800, c: col, a: nx < 0 ? "right" : "left", halo: true}); }
      cote(A, P, 1, ["AD = " + nz(T * AB, 1) + " cm", nz(T * AB, 1) + " cm"], D.BLUE); cote(A, Q, -1, cE ? ["AE = ?", "?"] : ["AE = " + nz(E * AC, 1) + " cm", nz(E * AC, 1) + " cm"], D.OTX, Q[1] - 27);
      /* longueur DE : sous la barre si elle est assez longue, sinon à droite de E */
      var de = "DE" + (cache ? " = ?" : q(DEc, 2) + " cm"), wd = Math.max(D.tagW(ctx, de, 14.5), D.tagW(ctx, "DE = 48 cm", 14.5)), my2 = (P[1] + Q[1]) / 2 + 24, xm = (P[0] + Q[0]) / 2 + 8, dedans = par && DEc * s > wd + 52; if (my2 > ys - 22) my2 = (P[1] + Q[1]) / 2 - 24; if (dedans) D.tag(ctx, de, xm, my2, {s: 14.5, c: D.VI}); else if (Q[0] + 32 + wd > W - 13) D.tag(ctx, de, Math.min((P[0] + Q[0]) / 2 + (par ? 6 : an > 0.9 ? -wd / 2 - 12 : an > 0 ? -24 : 24), W - 14 - wd / 2), par ? my2 : Math.min((P[1] + Q[1]) / 2 + (an > 0.9 ? 16 : 36), ys - 24), {s: 14.5, c: D.VI}); else D.tag(ctx, de, Q[0] + 32, Q[1] + (par ? 0 : an > 0 ? -4 : 4), {s: 14.5, c: D.VI, a: "left"});
      /* sommets */
      function nom(n, x, y, col){ D.T(ctx, n, x, y, {s: 16, w: 800, c: col || D.INK, halo: true}); } nom("A", A[0], A[1] - 24); nom("B", B[0] - 1, ys + 22); nom("C", C[0] + 1, ys + 22); D.T(ctx, "BC = " + nz(BC, 0) + " cm", (B[0] + C[0]) / 2, ys + 23, {s: 14, w: 800, c: D.INK, halo: true});
      nom("D", P[0] - 26, P[1] + 15); nom("E", Q[0] + 19, Q[1] + 18);
      D.dot(ctx, P[0], P[1], D.INK, 7); D.dot(ctx, Q[0], Q[1], D.INK, 7); if (!on && !st.drag){ D.appel(ctx, P[0], P[1], 8, D.BLUE, st.T); D.appel(ctx, Q[0], Q[1], 8, D.OTX, st.T + 0.4); D.appel(ctx, C[0], C[1], 9, D.INK, st.T + 0.8); } if (!on) D.dot(ctx, C[0], C[1], D.INK, 6);
      ctx.restore();
      /* ---- les trois rapports : chaque barre entière vaut 1 ---- */
      var y1 = Y0 + HS + 8, H1 = VH - 10 - y1, rh = (H1 - 10) / 3, x0 = mob ? 112 : 126, x1 = W - (mob ? 84 : 94), L = x1 - x0; D.card(ctx, 10, y1, W - 20, H1);
      [["AD", "AB", T * AB, AB, rA, D.BLUE, 0], ["AE", "AC", E * AC, AC, rE, D.OTX, cE], ["DE", "BC", DEc, BC, rD, D.VI, cache]].forEach(function(z, n){ var y = y1 + 5 + rh * (n + 0.5), v = z[6] ? "?" : nz(z[2], 2); D.eq(ctx, [{f: [z[0], z[1]]}, z[6] ? " = " : D.sg(z[2], 2), {f: [v, nz(z[3], 0)]}], 22, y, {s: 13, c: z[5]});
        D.raw(ctx, function(){ D.rr(ctx, x0, y - 7, L, 14, 7); ctx.fillStyle = dk ? "#2a3b57" : "#e6ebf2"; ctx.fill(); ctx.save(); D.rr(ctx, x0, y - 7, L, 14, 7); ctx.clip(); var cn = D.nt(ctx, z[5]); ctx.fillStyle = D.lin(ctx, 0, y - 7, 0, y + 7, [[0, D.shade(cn, 0.2)], [1, cn]]); ctx.fillRect(x0, y - 7, L * z[4], 14); ctx.restore(); });
        D.T(ctx, z[6] ? "?" : q(z[4], 3).trim(), W - 22, y, {s: mob ? 14.5 : 16, w: 800, c: z[5], a: "right"}); });
      if (par) D.line(ctx, [[x0 + L * T, y1 + 7], [x0 + L * T, y1 + H1 - 7]], D.GREEN, 2.6); else [[rA, 0], [rE, 1], [rD, 2]].forEach(function(z){ var y = y1 + 5 + rh * (z[1] + 0.5); D.line(ctx, [[x0 + L * z[0], y - 12], [x0 + L * z[0], y + 12]], D.RED, 2.6); });
      V.end();
      ro.set(0, nz(T * AB, 1) + " ÷ 200" + q(rA, 3)); ro.set(1, cE ? "?" : nz(E * AC, 1) + " ÷ 180" + q(rE, 3)); ro.set(2, cache ? "?" : nz(DEc, 2) + " ÷ " + nz(BC, 0) + q(rD, 3)); ro.set(3, cE ? "?" : par ? "(DE) // (BC)" : "non parallèles");
      if (on) nt(t < 6.4 ? "Escabeau d'exemple : AB = 200 cm, AC = 180 cm, BC = 120 cm. Le sol porte (BC), la barre porte (DE)." : t < 10.3 ? "(DE) // (BC), donc AD/AB = DE/BC : 80/200 = DE/120, d'où DE = 80 × 120 ÷ 200 = 48 cm." : t < 12.2 ? "AD, AB, AE et AC ne changent pas. Et DE ?" : t < 16 ? "DE a grandi en même temps que BC : 60 ÷ 150 = 0,4. Le rapport reste celui de AD à AB." : t < 17.9 ? "La barre reste fixée en D, à 80 cm de A. Que deviennent les rapports ?" : t < 22.2 ? "D est à 0,4 de [AB], E à 0,7 de [AC] : (DE) et (BC) ne sont pas parallèles, le théorème de Thalès ne s'applique pas." : t < 23.9 ? "Que deviennent les trois rapports quand la barre redevient parallèle au sol ?" : "Les longueurs du triangle ADE valent 0,4 fois celles du triangle ABC.");
      else if (par) nt("La barre est parallèle au sol : les trois rapports valent " + nz(T) + ". Donc DE = " + nz(T) + " × " + BC + " = " + nz(DEc, 2) + " cm.", "ok");
      else nt("AD/AB = " + nz(rA) + " et AE/AC" + q(rE, 3) + " : ces rapports sont différents, donc (DE) n'est pas parallèle à (BC). Le théorème de Thalès ne s'applique pas.", "warn");
    }
    drive(0); k.draw(function(){ st.wake = 5; render(); });
    k.loop(function(){ var dt = tick(); st.T += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } if (demo.on || (st.wake -= dt) > 0) render(); }).play();
  }
});
})();
/* </v8 m3-c09-thales> */
/* <v8 m3-c09-ombre> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : un sapin, un bâton et un soleil qu'on glisse ; l'ombre du bâton se reporte le long de l'ombre de l'arbre, puis le bâton se reporte le long de l'arbre */
var Q = D.Q, H = 620, OR = "#d9650f", VE = "#0f7a5c", BL = "#1a5fa8", nz = function(v, d){ return D.nz(v, d == null ? 2 : d); };
SFA.sim({
  id:"m3-c09-ombre", ch:"c09", tag:"Mesure indirecte", titre:"La hauteur d'un arbre grâce aux ombres",
  resume:"Un bâton et un arbre, deux ombres : si l'une est 8 fois plus longue que l'autre, l'arbre est 8 fois plus haut que le bâton.",
  but:"Glisse le soleil sur son arc (ou le curseur) : les ombres changent, mais pas la hauteur calculée. Glisse la maquette pour la tourner. Active l'arrondi pour voir l'effet d'une mesure imprécise.",
  aRetenir:"Le bâton et l'arbre forment avec leurs ombres deux triangles semblables : hauteur de l'arbre ÷ hauteur du bâton = ombre de l'arbre ÷ ombre du bâton.",
  piege:"Il faut mesurer les deux ombres en même temps (même position du soleil). Et plus l'ombre du bâton est courte, plus une petite erreur de mesure fausse la hauteur.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 24.5, T0 = 0, G = {}, mem = {}, drag = false, orb = Q.orbite(c), th = 40, p1 = 1, p2 = 1, n1 = 1, n2 = 1;
    var hb = k.slider("Hauteur du bâton", 1, 2, 0.5, 1.5, "m", stop), ha = k.slider("Hauteur de l'arbre (inconnue)", 5, 25, 1, 12, "m", stop), so = k.slider("Hauteur du soleil", 20, 75, 5, 40, "°", stop), rd = k.toggle("Mesurer les ombres au décimètre près", false, stop);
    var demo = D.demo(k, function(){ hb.set(1.5); ha.set(12); rd.set(false); orb.remet(); drive(0); }), ro = k.readouts(["Ombre du bâton", "Ombre de l'arbre", "Hauteur calculée"]), nt = D.note(k);
    function lire(){ th = +so.value; p1 = p2 = n1 = n2 = 1; }
    function stop(){ demo.stop(); lire(); }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    /* p1, p2 : mesure des deux ombres ; n1 : ombre du bâton reportée le long de l'autre ; n2 : bâton reporté le long de l'arbre */
    function drive(t){ th = va(t, [[0.2, 62], [2.6, 40], [16, 40], [18.4, 35], [19.8, 35], [23, 62]]); so.set(Math.round(th / 5) * 5); p1 = D.ease(D.u(t, 3.1, 3.7)); p2 = D.ease(D.u(t, 3.8, 5)); n1 = D.u(t, 5.3, 6.9); n2 = D.u(t, 8.4, 9.9); }
    var TI = [[0, "Quelle hauteur, cet arbre ?"],
      [3, "On mesure les deux ombres"],
      [6.9, [["Ombre "], ["8 fois plus longue", BL]]],
      [9.9, [["Donc arbre "], ["8 fois plus haut", BL]]],
      [12.6, [["L'arbre mesure "], ["12 m", VE]], ["8 × 1,5 m = 12 m"]],
      [16, "Le soleil baisse", ["les deux ombres s'allongent ensemble"]],
      [19.2, [["Toujours 8 fois, "], ["toujours 12 m", VE]], ["le rapport ne change pas"]]];
    /* ---- monde : l'arbre en (AT, BT), le bâton devant, les ombres vers a croissant ; pelouse [−GA ; GA] × [B0 ; B1] ---- */
    var AT = -0.85, BT = -0.12, BS = 0.34, R0 = 1.2, HT = 1.4, GA = 1.25, B0 = -0.46, B1 = 0.62;
    function soleil(d){ var r = d * Math.PI / 180; return [AT - R0 * Math.cos(r), BT, R0 * Math.sin(r)]; }
    function cadre(W, nuit, y0, y1){ var U = Q.vue(1, 0, 0, nuit, orb), B = [1e9, 1e9, -1e9, -1e9]; [[-GA - 0.06, B0 - 0.06, 0.02], [GA + 0.06, B0 - 0.06, 0.02], [GA + 0.06, B1 + 0.06, -0.16], [-GA - 0.06, B1 + 0.06, -0.16], [GA + 0.06, B0 - 0.06, -0.16], [AT, BT, HT + 0.04]].concat([20, 35, 50, 65, 75].map(function(d){ var s = soleil(d); return [s[0], s[1], s[2] + 0.17]; })).forEach(function(q, i){ var p = U.I(q[0], q[1], q[2]); B = [Math.min(B[0], p[0] - (i > 5 ? 0.13 : 0)), Math.min(B[1], p[1]), Math.max(B[2], p[0]), Math.max(B[3], p[1])]; });
      /* un peu à droite : la loupe a sa place en bas à gauche */
      var s = Math.min((W - 18) / (B[2] - B[0]), (y1 - y0) / (B[3] - B[1]), 126), lx = W - 18 - s * (B[2] - B[0]), ly = y1 - y0 - s * (B[3] - B[1]); return Q.vue(s, W / 2 + Math.min(62, lx / 2) - s * (B[0] + B[2]) / 2, y0 + ly * 0.2 - s * B[1], nuit, orb); }
    c.pointer(function(type, q){ var p = V.pt(q), Y = G.Y; if (!Y) return; var s = Y.I.apply(null, soleil(th)), h = Math.hypot(p.x - s[0], p.y - s[1]) < 30; if (orb.geste(type, p, h || p.y > G.yc)) return;
      if (type === "move"){ c.cv.style.cursor = h || (drag && p.y < G.yc) ? "grab" : p.y < G.yc ? "grab" : "default"; return; } if (type === "down" && h) drag = true;
      if (drag && type === "drag"){ var d, b = 1e9, m = th; for (d = 20; d <= 75; d += 5){ var z = Y.I.apply(null, soleil(d)), e = Math.hypot(p.x - z[0], p.y - z[1]); if (e < b){ b = e; m = d; } } demo.stop(); so.set(m); lire(); } if (type === "up") drag = false; });
    /* étages du sapin : [bas, haut, rayon] en part de la hauteur */
    var ET = [[0.13, 0.50, 0.205], [0.31, 0.70, 0.165], [0.50, 0.86, 0.122], [0.68, 1, 0.080]];
    function sapin(x, Y, a, b, h){ Y.tige(x, [a, b, 0], [a, b, h * 0.22], h * 0.06, Y.n ? "#5a4230" : "#8a5f3b"); ET.forEach(function(e, i){ var p = Y.I(a, b, e[0] * h), q = Y.I(a, b, e[1] * h), rx = e[2] * h * Y.rx, ry = e[2] * h * Y.ry, v = Y.n ? ["#3d8a68", "#2a6b50", "#1a4636"] : ["#63bf8b", "#379663", "#1f6a47"];
        x.beginPath(); x.ellipse(p[0], p[1], rx, ry, 0, 0, Math.PI); x.lineTo(q[0], q[1]); x.closePath(); x.fillStyle = D.lin(x, p[0] - rx, 0, p[0] + rx, 0, [[0, v[0]], [0.45, v[1]], [1, v[2]]]); x.fill();
        x.strokeStyle = Y.n ? "rgba(10,30,24,.55)" : "rgba(12,62,40,.35)"; x.lineWidth = Math.max(0.8, Y.S * 0.008); x.beginPath(); x.ellipse(p[0], p[1], rx, ry, 0, 0.05, Math.PI - 0.05); x.stroke(); }); }
    /* ombre portée au sol d'un seul tenant : tronc, puis un cône aplati par étage (cot = 1 ÷ tan de la hauteur du soleil) */
    function ombreSapin(x, Y, a, b, h, cot){ Y.plan(x, [a, b, 0], [1, 0, 0], [0, 1, 0], function(z){ z.fillStyle = Y.n ? "rgba(0,6,16,.62)" : "rgba(28,58,44,.42)"; z.beginPath(); z.rect(0, -h * 0.03, h * 0.3 * cot, h * 0.06); ET.forEach(function(e){ var m = e[0] * h * cot, n = e[1] * h * cot, r = e[2] * h, L = n - m; z.moveTo(m + r, 0); z.arc(m, 0, r, 0, 6.2832); if (L > r){ var g = Math.acos(r / L), u = r * Math.cos(g), w = r * Math.sin(g); z.moveTo(m + u, -w); z.lineTo(n, 0); z.lineTo(m + u, w); z.closePath(); } }); z.fill(); }); }
    function buisson(x, Y, a, b, r){ var p = Y.I(a, b, r * 0.9), v = Y.n ? ["#1d4a3a", "#26604a", "#32785b"] : ["#4c9a66", "#63b27d", "#83c998"], s = r * Y.S * 1.15; [[0.2, 0.05, 1, 0], [-0.45, 0.1, 0.72, 1], [-0.12, -0.32, 0.6, 2]].forEach(function(q){ D.disc(x, p[0] + q[0] * s, p[1] + q[1] * s, s * q[2], v[q[3]]); }); }
    var BU = [[0.34, -0.37, 0.05], [0.48, -0.40, 0.036], [1.12, 0.49, 0.045]];
    /* loupe ronde posée sur le bâton : même vue, même soleil, agrandie ; un cône de lumière la relie au vrai bâton */
    function loupe(ctx, Y, px, py, x, y, r, HB, cot, lg, dk, cone){ var e = Math.max(12, Y.S * 0.13), g = Math.atan2(py - y, px - x), d = Math.hypot(px - x, py - y), q = Math.acos(D.clamp((r - e) / d, -1, 1)), a = g - q, b = g + q, i;
      if (cone){ ctx.beginPath(); ctx.moveTo(x + r * Math.cos(a), y + r * Math.sin(a)); ctx.lineTo(px + e * Math.cos(a), py + e * Math.sin(a)); ctx.lineTo(px + e * Math.cos(b), py + e * Math.sin(b)); ctx.lineTo(x + r * Math.cos(b), y + r * Math.sin(b)); ctx.closePath(); ctx.fillStyle = dk ? "rgba(190,215,250,.16)" : "rgba(255,255,255,.46)"; ctx.fill(); return; } ctx.strokeStyle = dk ? "#9dbbe6" : "#ffffff"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(px, py, e, 0, 6.2832); ctx.stroke();
      ctx.save(); ctx.lineCap = "round"; ctx.strokeStyle = dk ? "#6d8fc0" : "#2c5d96"; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(x - r * 0.72, y + r * 0.72); ctx.lineTo(x - r * 0.72 - 9, y + r * 0.72 + 9); ctx.stroke(); ctx.shadowColor = "rgba(20,60,110,.35)"; ctx.shadowBlur = 12; ctx.shadowOffsetY = 4; ctx.fillStyle = dk ? "#4f6b3f" : "#b3d897"; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); ctx.restore();
      ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.clip(); var Z = Q.vue(r, x - r * 0.48, y + r * 0.16, dk, orb), k = 0.84 / Math.max(HB, 0.62 * HB * cot), hh = HB * k, L = hh * cot, w = 0.045, oc = "#f08a24"; function bd(l, c){ Z.poly(ctx, [[0, -w, 0], [l, -w, 0], [l, w, 0], [0, w, 0]], c); }
      bd(L, dk ? "#050d18" : "#3c5a49"); if (lg > 0) bd(L * lg, oc); Z.poly(ctx, [[0, 0, 0], [0, 0, hh], [L, 0, 0]], "#ffc61a", dk ? 0.20 : 0.34); Z.boite(ctx, -w, -w, 0, 2 * w, 2 * w, hh, oc); var A = Z.I(0, 0, hh), C = Z.I(L, 0, 0); D.line(ctx, [[A[0] - (C[0] - A[0]) * 0.3, A[1] - (C[1] - A[1]) * 0.3], C], dk ? "#ffcf5e" : "#d98c0a", 2.2, [6, 4]);
      ctx.restore(); ctx.strokeStyle = dk ? "#6d8fc0" : "#2c5d96"; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.stroke(); ctx.strokeStyle = dk ? "#dfeaf9" : "#ffffff"; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.arc(x, y, r - 2.6, 0, 6.2832); ctx.stroke(); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), HB = +hb.value, HA = +ha.value, cot = 1 / Math.tan(th * Math.PI / 180), sb = HB * cot, sa = HA * cot, ar = !!rd.value, mb = ar ? Math.round(sb * 10) / 10 : sb, ma = ar ? Math.round(sa * 10) / 10 : sa, K = ma / mb, calc = HB * K;
      var da = ar ? 1 : ma < 10 ? 2 : 1, tb = nz(mb, ar ? 1 : 2) + " m", ta = nz(ma, da) + " m", sk = D.sg(K, 2), vu = [p1 >= 1, p2 >= 1, n1 >= 1, n2 >= 1 && (!on || t >= 12.6)], faux = ar && Math.abs(calc - HA) > 0.005;
      Q.fond(ctx, c.W, c.H); if (on) Q.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3)); else Q.head(ctx, W, [[faux ? "On trouve " : "L'arbre mesure "], [nz(calc) + " m", faux ? "#c8372d" : VE]], faux ? ["le vrai arbre mesure " + nz(HA) + " m : l'arrondi fausse le calcul", "au lieu de " + nz(HA) + " m : c'est l'arrondi"] : ["ombre " + nz(K) + " fois plus longue, arbre " + nz(K) + " fois plus haut", nz(K) + " fois plus long, " + nz(K) + " fois plus haut"]);
      var fs = mob ? 14 : 15.5, rl = mob ? 45 : 58, yc = G.yc = 440, Y = G.Y = cadre(W, dk, 86, yc - 8), I = Y.I, u = Math.min(HT / 12, HT / HA, 2.02 / sa), LA = sa * u, LB = sb * u, top = I(AT, BT, HA * u), tip = I(AT + LA, BT, 0), P = function(a, b, z){ return I(a, b, z); };
      Q.scene(ctx, function(){
        /* soleil : arc pointillé, halo, disque */
        var sp = soleil(th), sx = P(sp[0], sp[1], sp[2]), rs = Y.S * 0.105, L = [], d; for (d = 20; d <= 75; d += 2.5) L.push(P.apply(null, soleil(d)));
        ctx.fillStyle = D.rad(ctx, sx[0], sx[1], rs * 0.6, rs * 3.4, [[0, dk ? "rgba(255,196,80,.50)" : "rgba(255,206,92,.85)"], [1, "rgba(255,206,92,0)"]]); ctx.beginPath(); ctx.arc(sx[0], sx[1], rs * 3.4, 0, 6.2832); ctx.fill();
        D.line(ctx, L, dk ? "#e0b45a" : "#d99a1c", 2, [2, 6]);
        /* sol et ombres */
        Q.calque(mem, ctx, W, H, "s" + Math.round(Y.S * 10) + yc, function(x){ Y.socle(x, -GA, GA, B0, B1, {sol:"herbe", ep:0.14, pas:0.27}); });
        ctx.save(); ctx.beginPath(); [[-GA, B0], [GA, B0], [GA, B1], [-GA, B1]].forEach(function(q, i){ var z = P(q[0], q[1], 0); ctx[i ? "lineTo" : "moveTo"](z[0], z[1]); }); ctx.clip();
        ombreSapin(ctx, Y, AT, BT, HA * u, cot); var so2 = dk ? "rgba(0,6,16,.62)" : "rgba(28,58,44,.42)"; BU.forEach(function(b){ Y.plan(ctx, [b[0] + b[2] * cot, b[1], 0], [1, 0, 0], [0, 1, 0], function(z){ z.fillStyle = so2; z.beginPath(); z.ellipse(0, 0, b[2] / Math.sin(th * Math.PI / 180), b[2], 0, 0, 6.2832); z.fill(); }); });
        var bande = function(a0, a1, b, w, col){ Y.poly(ctx, [[a0, b - w, 0], [a1, b - w, 0], [a1, b + w, 0], [a0, b + w, 0]], col); }, w = Math.max(0.018, 2 / Y.S), i, lb = mb * u, cr = dk ? "#e9dcc4" : "#fff6e6", oc = "#f08a24";
        bande(AT, AT + LB, BS, w, dk ? "#050d18" : "#3c5a49"); if (p1 > 0) bande(AT, AT + LB * p1, BS, w, oc);
        /* mètre ruban, puis report de l'ombre du bâton */
        if (p2 > 0){ bande(AT, AT + LA * p2, BT, w * 1.25, dk ? "#d8b23c" : "#ffd84a"); if (u * Y.S > 5) for (i = 1; i < sa * p2; i++) bande(AT + i * u - 0.004, AT + i * u + 0.004, BT, w * 1.25, "#6b5310"); }
        var nn = K * n1; for (i = 0; i < nn; i++) bande(AT + i * lb, AT + Math.min(i + 1, nn) * lb, BT, w * 1.45, i % 2 ? cr : oc); ctx.restore();
        var bm = I(AT + LB * 0.3, BS, HB * u * 0.45); loupe(ctx, Y, bm[0], bm[1], rl + 14, yc - 34 - rl, rl, HB, cot, p1, dk, true);
        /* objets, du fond vers l'avant */
        var hb1 = HB * u, e = Math.max(0.013, 1.5 / Y.S); Y.trie(ctx, [[AT, BT, function(){ sapin(ctx, Y, AT, BT, HA * u); }], [AT + 0.25, BT - 0.25, function(){ var m = K * n2, j; for (j = 0; j < m; j++) Y.boite(ctx, AT + 0.25 - e, BT - 0.25 - e, j * hb1, 2 * e, 2 * e, Math.min(1, m - j) * hb1, j % 2 ? cr : oc); }], [AT, BS, function(){ Y.boite(ctx, AT - e, BS - e, 0, 2 * e, 2 * e, hb1, oc); }]].concat(BU.map(function(b){ return [b[0], b[1], function(){ buisson(ctx, Y, b[0], b[1], b[2]); }]; })));
        /* rayons : même direction au sommet de l'arbre et du bâton */
        var ra = th * Math.PI / 180, ray = function(b, hh, LL, e){ Y.poly(ctx, [[AT, b, 0], [AT, b, hh], [AT + LL, b, 0]], "#ffc61a", dk ? 0.16 : 0.24); var A = P(AT - e * Math.cos(ra), b, hh + e * Math.sin(ra)), B = P(AT + LL, b, 0); D.line(ctx, [A, B], dk ? "#ffcf5e" : "#e39a12", 2.4, [7, 5]); }; ray(BT, HA * u, LA, 0.2); ray(BS, HB * u, LB, 0.1);
        D.disc(ctx, sx[0], sx[1], rs, "#ffb81f"); D.disc(ctx, sx[0] - rs * 0.22, sx[1] - rs * 0.24, rs * 0.72, "#ffd45c"); ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.arc(sx[0], sx[1], rs, 0, 6.2832); ctx.stroke(); if (!on && !drag) D.appel(ctx, sx[0], sx[1], rs + 2, "#e39a12", T0); G.s = sx;
        ctx.font = "800 15px Mulish, system-ui, sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillStyle = dk ? "#ffd884" : "#8a5a00"; ctx.fillText(D.fx(th, 0) + "°", Math.max(sx[0], 28), sx[1] + rs + 13);
        loupe(ctx, Y, bm[0], bm[1], rl + 14, yc - 34 - rl, rl, HB, cot, p1, dk); });
      /* étiquettes */
      var pa = function(al, fn){ if (al <= 0) return; ctx.save(); ctx.globalAlpha *= al; fn(); ctx.restore(); }, hs = I(AT + 0.25, BT - 0.25, HA * u), ht = n2 > 0.98 ? hs : top, hx = Math.max(hs[0], top[0]) + (mob ? 56 : 70), mi = I(AT + LA * 0.62, BT, 0), ms = I(AT + LB * 0.5, BS, 0), ap = function(a, b){ return on ? D.u(t, a, b) : 1; };
      Q.tag(ctx, hx, ht[1] + 16, [[vu[3] ? "h" + D.sg(calc, 2) + nz(calc) + " m" : "h = ?", faux ? "#c8372d" : VE, fs + 1]], ht[0] + 7, ht[1] + 5, W);
      var ys = Math.max(mi[1] - (mob ? 40 : 52), ht[1] + 50); pa(ap(5.1, 5.4), function(){ Q.tag(ctx, mi[0] + (ys > mi[1] - 30 ? mob ? 84 : 92 : mob ? 44 : 58), ys, [["ombre : " + ta, "#10305c", fs]], mi[0] + 3, mi[1] - 4, W); }); pa(ap(3.5, 3.8), function(){ var wo = D.tw(ctx, "ombre : " + tb, fs, 800) / 2 + 10; Q.tag(ctx, Math.max(ms[0] + 62, 2 * rl + 20 + wo), ms[1] + (mob ? 52 : 50), [["ombre : " + tb, OR, fs]], ms[0] + 3, ms[1] + 4, W); });
      /* carte du bas : les deux triangles, même forme, à deux échelles */
      var x0 = 14, w0 = W - 28, yb = H - 14, mx = W / 2, hm = 76, wm = mob ? 80 : 128, ta2 = Math.tan(th * Math.PI / 180), hh = Math.min(hm, wm * ta2), ww = hh / ta2, yg = yb - 56, demi = (w0 - 32) / 2; Q.carte(ctx, x0, yc, w0, yb - yc);
      var cl = x0 + 16 + demi * 0.44, cr2 = x0 + 16 + demi * 1.60, bl = [0, 0], br = [0, 0]; if (mob){ cl = x0 + 12 + (ww + 46) / 2; cr2 = x0 + w0 - 12 - (ww + 46) / 2; }
      D.T(ctx, mob ? "bâton, de près" : "le bâton, vu de près", Math.max(cl, x0 + 66), yc + 19, {s:mob ? 14 : 15, w:800, c:OR}); D.T(ctx, "l'arbre", cr2, yc + 19, {s:mob ? 14 : 15, w:800, c:VE});
      var tri = function(cx, lv, cv, lh, bo){ var wl = D.tw(ctx, lv, 15, 800) + 8, xa = cx - (ww - wl) / 2; bo[0] = xa - wl; bo[1] = xa + ww; D.raw(ctx, function(){ ctx.fillStyle = dk ? "rgba(255,198,26,.16)" : "rgba(255,198,26,.24)"; ctx.beginPath(); ctx.moveTo(xa, yg - hh); ctx.lineTo(xa, yg); ctx.lineTo(xa + ww, yg); ctx.closePath(); ctx.fill(); }); D.line(ctx, [[xa, yg - hh], [xa + ww, yg]], "#e39a12", 2.2, [6, 4]); D.line(ctx, [[xa, yg], [xa + ww, yg]], "#3c5a49", 4.5); D.line(ctx, [[xa, yg - hh], [xa, yg]], cv, 5.5);
        D.raw(ctx, function(){ ctx.strokeStyle = D.nt(ctx, "#8a5a00"); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(xa + ww, yg, Math.min(24, ww * 0.42), Math.PI, Math.PI + th * Math.PI / 180); ctx.stroke(); }); D.T(ctx, lv, xa - 8, yg - hh / 2, {s:15, w:800, c:cv, a:"right"}); D.T(ctx, lh, xa + ww / 2, yg + 15, {s:15, w:800, c:D.INK}); };
      tri(cl, nz(HB) + " m", OR, vu[0] ? tb : "?", bl); tri(cr2, vu[3] ? nz(calc) + " m" : "h ?", VE, vu[1] ? ta : "?", br);
      var xf = (bl[1] + br[0]) / 2, lf = Math.min(26, (br[0] - bl[1]) / 2 - 6), yf = yg - 46; if (vu[2]){ D.arrow(ctx, xf - lf, yf + 13, xf + lf, yf + 13, BL, 2.8, 10); D.T(ctx, "× " + nz(K), xf, yf - 4, {s:mob ? 17 : 19, w:800, c:BL}); }
      var LI = [[ta.replace(" m", "") + " ÷ " + tb.replace(" m", "") + (ar ? sk : " ≈ ") + nz(K), BL]]; if (vu[3]) LI.push(["   " + nz(K) + " × " + nz(HB) + D.sg(calc, 2) + nz(calc) + " m", VE]); if (vu[2]) D.seg(ctx, LI, mx, yb - 17, mob ? 14 : 16, "center"); else D.T(ctx, "même soleil : mêmes angles, même forme", mx, yb - 17, {s:mob ? 14 : 15, w:700, c:D.MUT});
      if (!SFA.studio) orb.conseil(ctx, 98, yc - 16, T0); V.end();
      ro.set(0, vu[0] ? tb : "?"); ro.set(1, vu[1] ? ta : "?"); ro.set(2, vu[3] ? nz(HB) + " × " + ta.replace(" m", "") + " ÷ " + tb.replace(" m", "") + (ar ? D.sg(calc, 2) : " ≈ ") + nz(calc) + " m" : "?");
      nt(!vu[3] ? "Le bâton mesure " + nz(HB) + " m. Les rayons du soleil sont parallèles : ils font le même angle avec le sol." : ar ? (faux ? "Avec l'arrondi des ombres, on obtient " + nz(calc) + " m au lieu de " + nz(HA) + " m : l'erreur vient des mesures." : "Même avec l'arrondi, le résultat est juste ici.") : "Les deux triangles sont semblables : la hauteur calculée est " + nz(calc) + " m, quelle que soit la hauteur du soleil.", faux && vu[3] ? "warn" : ""); }
    drive(0); k.draw(function(){ if (!demo.on) lire(); render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } render(); }).play();
  }
});
})();
/* </v8 m3-c09-ombre> */
/* <v8 m3-c09-echelle> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : un potager qu'on agrandit ; la clôture suit les longueurs (× k), les salades suivent l'aire (× k²) */
var Q = D.Q, H = 620, OR = "#c25a0c", VE = "#0f7a5c", nz = function(v, d){ return D.nz(v, d == null ? 2 : d); };
SFA.sim({
  id:"m3-c09-echelle", ch:"c09", tag:"Facteur d'échelle", titre:"Agrandir ou réduire : k pour les longueurs, k² pour les aires",
  resume:"Un potager deux fois plus long et deux fois plus large : 2 fois plus de clôture, mais 4 fois plus de salades.",
  but:"Glisse le piquet rouge (ou le curseur) pour changer k, et regarde la clôture et la surface. Glisse à côté pour tourner la maquette. Change de figure, puis essaie A4 → A3 et A3 → A4.",
  aRetenir:"Agrandissement ou réduction de rapport k : les longueurs et les périmètres sont multipliés par k, les aires par k². Pour doubler l'aire, il faut multiplier les longueurs par √2 ≈ 1,414 (141 %).",
  piege:"Agrandir à 200 % ne double pas l'aire : elle est multipliée par 4. Agrandir à 141 % double l'aire (A4 → A3).",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 20.5, T0 = 0, G = {}, mem = {}, drag = false, orb = Q.orbite(c), v = {}, KF = 2;
    var SH = {rect:[[0, 0], [3, 0], [3, 2], [0, 2]], L:[[0, 0], [3, 0], [3, 1], [1, 1], [1, 2], [0, 2]], tri:[[0, 0], [3, 0], [0, 2]], maison:[[0, 0], [3, 0], [3, 1.5], [1.5, 2.5], [0, 1.5]]}, PG = {rect:[3, 2], L:[3, 1], tri:[3, 0], maison:[3, 1.5]};
    var fg = k.seg("Figure", [["rect", "Rectangle"], ["L", "En L"], ["tri", "Triangle"], ["maison", "Maison"]], "rect", function(){ if (demo.on && v.K < 2) kk.set(2); stop(); }), kk = k.slider("Rapport k", 0.5, 3, 0.1, 2, "", stop);
    function met(z){ return function(){ kk.set(z); stop(); }; }
    k.button("A4 → A3 (141 %)", met(1.4)); k.button("A3 → A4 (71 %)", met(0.7)); k.button("200 %", met(2));
    var demo = D.demo(k, function(){ fg.set("rect"); orb.remet(); drive(0); }), ro = k.readouts(["Périmètre (clôture)", "Aire (surface)", "Rapport des aires"]), nt = D.note(k);
    function lire(){ v = {K:+kk.value, f:fg.value, per:1, aire:1, pl:9, fan:0, tour:0, cop:0}; }
    function stop(){ demo.stop(); lire(); }
    function e(t, a, b){ return D.ease(D.u(t, a, b)); }
    /* démo : per et aire = réponses affichées ; pl = nombre de copies plantées ; fan = contour du futur potager ; tour = parcours de la clôture ; cop = copies soulignées */
    function drive(t){ v = {K:1 + e(t, 3.1, 5.2), f:"rect", per:t >= 5.6 && t < 20 ? 1 : 0, aire:t >= 11.8 ? 1 : 0, pl:1 + 3 * D.u(t, 9.1, 11.6), fan:t < 5.2 ? e(t, 0.5, 2.3) : 0, tour:t >= 5.6 && t < 8.8 ? D.u(t, 5.7, 7.4) : 0, cop:t >= 15.2 ? D.u(t, 15.3, 17.3) * 4 : 0}; kk.set(Math.round(v.K * 10) / 10); }
    var TI = [[0, "Côtés × 2 : combien de salades ?"],
      [3, [["On double "], ["chaque côté", OR]]],
      [5.6, [["Clôture : "], ["2 fois plus longue", OR]], ["10 m au départ, 20 m maintenant"]],
      [8.8, "On plante : 1 salade par m²"],
      [11.8, [["24 salades : "], ["4 fois plus", VE]], ["6 m² au départ, 24 m² maintenant"]],
      [15.2, [["Côtés × 2, donc "], ["aire × 2 × 2", VE]], ["avec un rapport k : longueurs × k, aires × k²", "longueurs × k, aires × k²"]]];
    function aire(p){ var s = 0; p.forEach(function(a, i){ var b = p[(i + 1) % p.length]; s += a[0] * b[1] - b[0] * a[1]; }); return Math.abs(s) / 2; }
    function peri(p){ var s = 0; p.forEach(function(a, i){ var b = p[(i + 1) % p.length]; s += Math.hypot(b[0] - a[0], b[1] - a[1]); }); return s; }
    /* distance signée au bord (positive dedans) */
    function dedans(p, x, y){ var ok = false, d = 1e9; p.forEach(function(a, i){ var b = p[(i + 1) % p.length], ux = b[0] - a[0], uy = b[1] - a[1], u = D.clamp(((x - a[0]) * ux + (y - a[1]) * uy) / (ux * ux + uy * uy), 0, 1); d = Math.min(d, Math.hypot(x - a[0] - u * ux, y - a[1] - u * uy)); if ((a[1] > y) !== (b[1] > y) && x < (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]) + a[0]) ok = !ok; }); return ok ? d : -d; }
    function vue(W, nuit, y0, y1, A, B){ var U = Q.vue(1, 0, 0, nuit, orb), b = [1e9, 1e9, -1e9, -1e9]; [[-0.45, -0.45, 0.5], [A, -0.45, 0.1], [A, B, 0], [-0.45, B, 0.1], [A, -0.45, -0.4], [A, B, -0.4], [-0.45, B, -0.4]].forEach(function(q){ var p = U.I(q[0], q[1], q[2]); b = [Math.min(b[0], p[0]), Math.min(b[1], p[1]), Math.max(b[2], p[0]), Math.max(b[3], p[1])]; });
      var s = Math.min((W - 20) / (b[2] - b[0]), (y1 - y0) / (b[3] - b[1])); return Q.vue(s, W / 2 - s * (b[0] + b[2]) / 2, (y0 + y1) / 2 - s * (b[1] + b[3]) / 2, nuit, orb); }
    /* rapport k sous le doigt, mesuré le long de la ligne coin du fond → piquet */
    function proj(Y, p){ var g = PG[v.f], z = Y.inv(p.x, p.y, 0); return (z[0] * g[0] + z[1] * g[1]) / (g[0] * g[0] + g[1] * g[1]); }
    c.pointer(function(type, q){ var p = V.pt(q), Y = G.Y; if (!Y) return; var h = Math.hypot(p.x - G.h[0], p.y - G.h[1]) < 32; if (orb.geste(type, p, h || p.y > G.yc)) return;
      if (type === "move"){ c.cv.style.cursor = p.y < G.yc ? "grab" : "default"; return; } if (type === "down" && h){ stop(); drag = true; G.Yd = Y; G.k0 = v.K; G.n0 = proj(Y, p); }
      if (drag && type === "drag"){ kk.set(D.clamp(Math.round((G.k0 + proj(G.Yd, p) - G.n0) * 10) / 10, 0.5, 3)); lire(); } if (type === "up") drag = false; });
    /* salade : rosette de feuilles posée à plat, cœur clair */
    function salade(x, Y, a, b, g){ if (g < 0.03) return; var p = Y.I(a, b, 0.1 * g), R = 0.3 * g, rx = R * Y.rx, ry = R * Y.ry * 1.12, C = Y.n ? ["#1f5a3c", "#2f7a50", "#4d9c68", "#8cc48e"] : ["#2f8a52", "#4fae69", "#7fcb80", "#c5ebae"], i, j;
      Y.disque(x, a + 0.05, b + 0.05, 0, R * 1.05, "#1d1208", 0.28);
      for (j = 0; j < 3; j++){ var n = [7, 6, 4][j], r = [1, 0.66, 0.34][j]; x.fillStyle = C[j]; for (i = 0; i < n; i++){ var w = i / n * 6.2832 + j * 0.5 + a, u = Math.cos(w), s = Math.sin(w); x.beginPath(); x.ellipse(p[0] + u * rx * r * 0.6, p[1] + s * ry * r * 0.6 - j * ry * 0.16, rx * r * 0.46, ry * r * 0.46, 0, 0, 6.2832); x.fill(); } }
      x.fillStyle = C[3]; x.beginPath(); x.ellipse(p[0], p[1] - ry * 0.34, rx * 0.2, ry * 0.2, 0, 0, 6.2832); x.fill(); }
    function chemin(x, Y, P){ x.beginPath(); P.forEach(function(q, i){ var z = Y.I(q[0], q[1], 0); x[i ? "lineTo" : "moveTo"](z[0], z[1]); }); x.closePath(); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), K = v.K, P0 = SH[v.f], P = P0.map(function(q){ return [q[0] * K, q[1] * K]; }), a0 = aire(P0), p0 = peri(P0), A1 = a0 * K * K, P1 = p0 * K, sp = D.sg(P1, 1), i, j;
      var hm = v.f === "maison" ? 2.5 : 2, kf = Math.max(on ? 2 : 1.25, K); KF = on || Math.abs(KF - kf) < 0.004 ? kf : KF + (kf - KF) * 0.16; if (drag) KF = Math.max(KF, kf); var AX = 3 * KF + 0.5, BX = hm * KF + 0.5;
      Q.fond(ctx, c.W, c.H);
      if (on) Q.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3)); else Q.head(ctx, W, K === 1 ? "k = 1 : rien ne change" : [["Longueurs × " + nz(K), OR], [", "], ["aire × " + nz(K * K), VE]], Math.abs(K * K - 2) < 0.1 ? ["l'aire double presque : c'est le passage de A4 à A3", "l'aire double presque (A4 → A3)"] : Math.abs(K * K - 0.5) < 0.05 ? ["l'aire est presque divisée par 2 : de A3 à A4", "l'aire presque divisée par 2"] : K === 1 ? "glisse le piquet rouge pour agrandir ou réduire" : "parce que " + nz(K) + " × " + nz(K) + " = " + nz(K * K));
      var yc = G.yc = 462, Y = G.Y = vue(W, dk, mob ? 96 : 86, yc - 14, AX, BX), I = Y.I, hh = 0.42;
      Q.scene(ctx, function(){
        Q.calque(mem, ctx, W, H, [Y.S.toFixed(2), AX.toFixed(2), BX.toFixed(2)].join(), function(x){ Y.socle(x, -0.45, AX, -0.45, BX, {sol:"herbe", ep:0.34, pas:1}); });
        /* terre : carreaux de 1 m², coupés au bord */
        var n = Math.ceil(3 * K), m = Math.ceil(hm * K), T = dk ? ["#4a3524", "#433020"] : ["#a8774a", "#9d6d42"];
        ctx.save(); chemin(ctx, Y, P); ctx.clip(); for (i = 0; i < n; i++) for (j = 0; j < m; j++) Y.poly(ctx, [[i, j, 0], [i + 1, j, 0], [i + 1, j + 1, 0], [i, j + 1, 0]], T[(i + j) % 2]);
        /* copies du potager de départ, une teinte sur deux */
        if (v.cop > 0) for (i = 0; i < 4; i++){ var z = D.clamp(v.cop - i, 0, 1), ca = (i % 2) * 3, cb = i > 1 ? 2 : 0; if (z > 0) Y.poly(ctx, [[ca, cb, 0], [ca + 3, cb, 0], [ca + 3, cb + 2, 0], [ca, cb + 2, 0]], dk ? ["#8a6a44", "#5d4630", "#5d4630", "#8a6a44"][i] : ["#f0cb96", "#cf9a62", "#cf9a62", "#f0cb96"][i], z * 0.85); }
        ctx.restore();
        /* contour de départ, et contour à venir */
        var trait = function(L, col, w, da){ ctx.save(); ctx.setLineDash(da); ctx.strokeStyle = col; ctx.lineWidth = w; chemin(ctx, Y, L); ctx.stroke(); ctx.restore(); };
        if (v.fan > 0) trait(P0.map(function(q){ return [q[0] * (1 + v.fan), q[1] * (1 + v.fan)]; }), dk ? "#e8f1ff" : "#ffffff", 2.6, [8, 6]);
        /* objets : salades, piquets et lisses, du fond vers l'avant */
        var L = [], rc = [];
        for (i = 0; i < n; i++) for (j = 0; j < m; j++) (function(x, y){ var g, d = dedans(P, x, y); if (on){ var q = (x > 3 ? 1 : 0) + (y > 2 ? 2 : 0), r = ((Math.floor(x) % 3) + 3 * (Math.floor(y) % 2)) / 6; g = q ? D.ease(D.u(v.pl - q, r * 0.8, r * 0.8 + 0.2)) : 1; if (d < 0.1) g = 0; } else g = D.ease(D.u(d, 0.02, 0.3)) * D.clamp(0.6 + d, 0.6, 1); L.push([x, y, function(){ salade(ctx, Y, x, y, g); }]); })(i + 0.5, j + 0.5);
        var bo = dk ? "#b98a55" : "#e2b27a", bv = "#f08a24", tot = 0; P.forEach(function(a, s){ var b = P[(s + 1) % P.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]), nb = Math.max(1, Math.round(l / (KF > 2.3 ? 0.75 : 0.5))), g; for (g = 0; g < nb; g++) (function(u0, u1, s0){ var xa = D.lerp(a[0], b[0], u0), ya = D.lerp(a[1], b[1], u0), xb = D.lerp(a[0], b[0], u1), yb = D.lerp(a[1], b[1], u1), cl = v.tour > 0 && s0 / P1 < v.tour ? bv : bo; L.push([(xa + xb) / 2, (ya + yb) / 2, function(){ [0.16, 0.32].forEach(function(z){ Y.tige(ctx, [xa, ya, z], [xb, yb, z], 0.06, cl); }); }]); L.push([xa + 0.001, ya + 0.001, function(){ Y.boite(ctx, xa - 0.05, ya - 0.05, 0, 0.1, 0.1, hh, cl); }]); })(g / nb, (g + 1) / nb, tot + l * g / nb); tot += l; });
        Y.trie(ctx, L);
        if (v.cop > 0) for (i = 0; i < Math.min(4, Math.ceil(v.cop)); i++) trait([[0, 0], [3, 0], [3, 2], [0, 2]].map(function(q){ return [q[0] + (i % 2) * 3, q[1] + (i > 1 ? 2 : 0)]; }), "#ffffff", 2.6, []);
        else if (K !== 1) trait(P0, "#ffffff", 2.6, [7, 5]);
        /* piquet rouge : on le glisse */
        var g = PG[v.f], ph = G.h = I(g[0] * K, g[1] * K, hh + 0.12); Y.tige(ctx, [g[0] * K, g[1] * K, 0], [g[0] * K, g[1] * K, hh + 0.1], 0.13, "#c8372d"); ctx.beginPath(); ctx.arc(ph[0], ph[1], mob ? 8 : 9, 0, 6.2832); ctx.fillStyle = "#ffffff"; ctx.fill(); ctx.strokeStyle = "#c8372d"; ctx.lineWidth = 3.4; ctx.stroke(); if (!on && !drag) D.appel(ctx, ph[0], ph[1], 11, "#c8372d", T0); });
      /* étiquettes des côtés, contre la clôture */
      var fs = mob ? 14 : 15.5, s1 = I(1.5 * K, -0.32, 0.55), s2 = I(-0.32, (v.f === "maison" ? 0.75 : 1) * K, 0.55), cb = v.f === "maison" ? 1.5 : 2;
      ctx.save(); if (on) ctx.globalAlpha *= Math.max(1 - D.u(t, 3, 3.2), D.u(t, 5.3, 5.6)); Q.tag(ctx, s1[0] + (mob ? 24 : 32), s1[1] - (mob ? 18 : 22), [[nz(3 * K, 1) + " m", OR, fs]], s1[0], s1[1] + 6, W); Q.tag(ctx, s2[0] - (mob ? 24 : 32), s2[1] - (mob ? 18 : 22), [[nz(cb * K, 2) + " m", OR, fs]], s2[0], s2[1] + 6, W); ctx.restore();
      /* carte : deux bandes coupées en parts égales au départ */
      var x0 = 14, w0 = W - 28, yb = H - 14; Q.carte(ctx, x0, yc, w0, yb - yc);
      var kx = Math.max(4, K * K), bw = w0 - (mob ? 92 : 116), u = bw / kx, ligne = function(y, nom, dep, fin, f, col, su){ var xb = x0 + 16;
        D.seg(ctx, [[nom + "  ", D.MUT], [su ? dep + " → " + fin : dep + " → ?", col]], xb, y, mob ? 14 : 15.5, "left"); D.raw(ctx, function(){ D.rr(ctx, xb, y + 13, bw, 18, 5); ctx.fillStyle = dk ? "rgba(255,255,255,.07)" : "#eef2f7"; ctx.fill(); });
        var z, q = su ? f : 1; for (z = 0; z < q - 1e-6; z++){ var l = Math.min(1, q - z) * u; D.raw(ctx, function(){ D.rr(ctx, xb + z * u, y + 13, Math.max(1, l - 2), 18, 4); ctx.fillStyle = D.nt(ctx, col); ctx.globalAlpha = z ? 0.62 : 1; ctx.fill(); ctx.globalAlpha = 1; }); }
        D.T(ctx, su ? "× " + nz(f) : "× ?", x0 + w0 - 14, y + 22, {s:mob ? 20 : 24, w:800, c:su ? col : D.MUT, a:"right"}); };
      ligne(yc + 24, "clôture", nz(p0, 1) + " m", nz(P1, 1) + " m", K, OR, v.per); ligne(yc + 86, "surface", nz(a0) + " m²", nz(A1) + " m²", K * K, VE, v.aire);
      if (!SFA.studio) orb.conseil(ctx, 98, yc - 16, T0); V.end();
      ro.set(0, v.per ? nz(p0, 1) + " m → " + nz(P1, 1) + " m (× " + nz(K, 1) + ")" : nz(p0, 1) + " m → ?"); ro.set(1, v.aire ? nz(a0) + " m² → " + nz(A1) + " m² (× " + nz(K * K) + ")" : nz(a0) + " m² → ?"); ro.set(2, v.aire ? "k² = " + nz(K, 1) + "² = " + nz(K * K) : "?");
      nt(on && t < 5.6 ? "Le potager de départ mesure 3 m sur 2 m. Le contour blanc montre le potager deux fois plus long et deux fois plus large." : on ? (v.aire ? "Le potager de départ tient 4 fois dans le grand : 2 fois en longueur, 2 fois en largeur." : "Le contour blanc est celui du potager de départ : 3 m sur 2 m.") : K === 1 ? "k = 1 : le potager garde sa taille." : Math.abs(K * K - 2) < 0.1 ? "L'aire double presque : il faudrait exactement k = √2 ≈ 1,414. C'est le passage de A4 à A3." : Math.abs(K * K - 0.5) < 0.05 ? "L'aire est presque divisée par 2 (k ≈ 0,707) : réduction de A3 à A4." : (K > 1 ? "Agrandissement" : "Réduction") + " : chaque carreau de 1 m² devient un carreau de " + nz(K, 1) + " m de côté, donc de " + nz(K * K) + " m².", ""); }
    drive(0); k.draw(function(){ if (!demo.on) lire(); render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } render(); }).play();
  }
});
})();
/* </v8 m3-c09-echelle> */
/* <v8 m3-c09-semblables> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : le petit triangle se pose dans les coins du grand, puis s'agrandit et le recouvre ; petit en bleu, grand en orange, angles en vert, rapport en rouge */
var M = D.M, H = 620, nz = function(v, d){ return D.nz(v, d == null ? 2 : d); }, RD = Math.PI / 180;
SFA.sim({
  id:"m3-c09-semblables", ch:"c09", tag:"Deux angles égaux", titre:"Triangles semblables : deux angles suffisent",
  resume:"Deux triangles qui ont deux angles égaux ont la même forme : leurs côtés sont proportionnels.",
  but:"Glisse le sommet C pour changer la forme, B′ pour changer la taille. Puis tire sur C′ pour changer un seul angle du grand triangle : les trois rapports ne sont plus égaux.",
  aRetenir:"Si deux triangles ont deux angles égaux, le troisième l'est aussi (la somme vaut 180°) : ils sont semblables. Leurs côtés correspondants sont alors dans le même rapport k.",
  piege:"Semblables ne veut pas dire égaux : même forme, pas forcément même taille. Les côtés correspondants sont ceux situés face aux angles égaux.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 25, T0 = 0, G = {}, drag = null, v = {}, su = 0, lay = null, rl = false, wake = 3;
    var al = k.slider("Angle α (en A)", 30, 80, 5, 55, "°", stop), be = k.slider("Angle β (en B)", 30, 80, 5, 65, "°", stop), kk = k.slider("Rapport k", 0.5, 2, 0.1, 1.5, "", stop), dl = k.slider("Changer l'angle en B′ de", -20, 20, 5, 0, "°", stop), ov = k.toggle("Poser le petit dans le coin A′", false, stop);
    var demo = D.demo(k, function(){ al.set(55); be.set(65); kk.set(1.5); dl.set(0); ov.set(false); drive(0); }), ro = k.readouts(["Rapport c′ ÷ c", "Rapport a′ ÷ a", "Rapport b′ ÷ b", "Angles"]), nt = D.note(k);
    function lire(){ v = {lu:1, A:+al.value, B:+be.value, K:+kk.value, d:+dl.value, a:1, b:1, g:1, r:1, l:1, cp:null}; wake = 2; }
    function stop(){ demo.stop(); lire(); }
    function e(t, a, b){ return D.ease(D.u(t, a, b)); }
    /* démo : cp = copie du petit triangle [départ, coin d'arrivée, avance, agrandissement] ; a, b, g = angles lus ; l = longueurs lues ; r = rapport lu */
    function drive(t){ v = {A:55, B:65, K:1.5, d:0, lu:1 - Math.max.apply(null, [[6.2, 7.5], [9.4, 10.7], [12.8, 15.5]].map(function(z){ return Math.min(D.u(t, z[0], z[0] + 0.15), 1 - D.u(t, z[1], z[1] + 0.2)); })), a:t >= 3 ? 1 : 0, b:t >= 7.5 ? 1 : 0, g:t >= 10.7 ? 1 : 0, l:D.u(t, 15.8, 16.4), r:t >= 15.8 ? 1 : 0, cp:null};
      v.cp = t < 3.2 ? ["0", "A", e(t, 0.6, 2.8), 1] : t < 6.4 ? ["A", "A", 1, 1] : t < 9.6 ? ["A", "B", e(t, 6.3, 7.5), 1] : t < 12.8 ? ["B", "C", e(t, 9.5, 10.7), 1] : t < 20.2 ? ["C", "A", e(t, 12.8, 13.8), 1 + 0.5 * e(t, 13.9, 15.5)] : ["A", "A", 1, 1.5]; v.ca = Math.min(D.u(t, 0.2, 0.6), 1 - D.u(t, 24.3, 24.9)); }
    var TI = [[0, "Même forme : combien d'angles égaux ?"],
      [3, [["Premier angle : "], ["55° et 55°", "VE"]], "le coin A est le même"],
      [6.2, [["Deuxième angle : "], ["65° et 65°", "VE"]], "le coin B est le même", 7.5],
      [9.4, [["Le troisième suit : "], ["60°", "VE"]], ["180° − 55° − 65° = 60° : il n'a pas le choix", "180° − 55° − 65° = 60°"], 10.7],
      [12.8, [["On agrandit "], ["le petit", "BL"]]],
      [15.8, [["Il recouvre le grand : "], ["× 1,5", "RO"]], "les trois côtés sont multipliés par 1,5"],
      [20.2, [["Deux angles égaux "], ["suffisent", "VE"]], ["même forme, côtés proportionnels : triangles semblables", "ces triangles sont semblables"]]];
    /* triangle de base n, angles A et B en degrés : sommets (y vers le haut) et longueurs */
    function tri(n, A, B){ var C = (180 - A - B) * RD, b = n * Math.sin(B * RD) / Math.sin(C), x = b * Math.cos(A * RD), y = b * Math.sin(A * RD); return {A:[0, 0], B:[n, 0], C:[x, y], a:Math.hypot(n - x, y), b:b, c:n, x0:Math.min(0, x), x1:Math.max(n, x), h:y}; }
    /* mise en page : en diagonale ou côte à côte, la plus grande des deux échelles ; un triangle trop pointu est coupé en haut */
    function place(W, t1, t2){ var T = 182, B = H - 74, h1 = Math.min(t1.h, 11), h2 = Math.min(t2.h, 11 * v.K), g = null, s;
      function bord(t, s){ var u = t.h > 11 ? 0.35 : 0.5; return [Math.max(32 - t.x0 * s, 86 - t.C[0] * u * s), Math.max(t.x1 * s + 34, D.lerp(t.c, t.C[0], u) * s + 92)]; }
      /* côte à côte seulement si la diagonale demanderait une échelle nettement plus petite */
      function cote(q){ var a = bord(t1, q), b = bord(t2, q); return !((h1 + h2) * q + 74 <= B - T && a[0] + a[1] <= W && b[0] + b[1] <= W); }
      for (s = 80; s > 3 && !g; s *= 0.97){ var a = bord(t1, s), b = bord(t2, s), m; if ((h1 + h2) * s + 74 <= B - T && a[0] + a[1] <= W && b[0] + b[1] <= W){ m = Math.min(W < 420 ? 0 : 16, (W - a[0] - a[1]) / 2, (W - b[0] - b[1]) / 2); g = [s, a[0] + m, T + 14 + h1 * s, W - m - b[1], B]; } else if (Math.max(h1, h2) * s + 20 <= B - T && cote(s * 0.85) && a[0] + a[1] + b[0] + b[1] <= W){ m = (W - a[0] - a[1] - b[0] - b[1]) / 3; g = [s, a[0] + m, B, W - m - b[1], B]; } } if (!g) g = [3, 60, B, W / 2 + 40, B];
      if (!lay || demo.on || (!drag && !rl)) lay = g; else if (!drag){ rl = false; lay = lay.map(function(z, i){ var d = (g[i] - z) * 0.2; if (Math.abs(d) > 0.02){ wake = Math.max(wake, 0.3); rl = true; } return Math.abs(d) < 0.02 ? g[i] : z + d; }); } return lay; }
    c.pointer(function(type, q){ var p = V.pt(q), best = null, bd = 30; wake = 2; (G.h || []).forEach(function(h){ var d = Math.hypot(p.x - h[1], p.y - h[2]); if (d < bd){ bd = d; best = h[0]; } });
      if (type === "move"){ c.cv.style.cursor = best ? "grab" : "default"; return; } if (type === "down" && best){ stop(); drag = best; }
      if (type === "drag" && drag){ var s = lay[0], r5 = function(z, a, b){ return D.clamp(Math.round(z / 5) * 5, a, b); }, x, y; if (drag === "C"){ x = (p.x - lay[1]) / s; y = Math.max(0.3, (lay[2] - p.y) / s); al.set(r5(Math.atan2(y, x) / RD, 30, 80)); be.set(r5(Math.atan2(y, 4 - x) / RD, 30, 80)); } if (drag === "B") kk.set(D.clamp(Math.round((p.x - lay[3]) / s / 0.4) / 10, 0.5, 2)); if (drag === "D"){ x = (p.x - lay[3]) / s; y = Math.max(0.3, (lay[4] - p.y) / s); dl.set(r5(Math.atan2(y, 4 * v.K - x) / RD - v.B, -20, 20)); } lire(); }
      if (type === "up" && drag){ drag = null; rl = true; } });
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), K = v.K, B2 = v.B + v.d, mort = v.A + B2 > 172, same = v.d === 0, t1 = tri(4, v.A, v.B), t2 = tri(4 * K, v.A, mort ? 172 - v.A : B2), g = place(W, t1, t2), s = g[0], fs = mob ? 17 : 19, C1 = 180 - v.A - v.B, C2 = 180 - v.A - B2, TT = 160, hc = on ? 17 : 22;
      M.page(ctx, W, H); G.h = [];
      if (on) M.head(ctx, W, h[3] && t < h[3] ? [h[1][0], ["?", "GR"]] : h[1], h[3] && t < h[3] ? null : h[2], D.u(t, h[0], h[0] + 0.3)); else if (mort) M.head(ctx, W, [[v.A + B2 >= 180 ? "Côtés parallèles : pas de triangle" : "Côtés presque parallèles", "RO"]], v.A + B2 >= 180 ? v.A + "° + " + B2 + "° = 180° : rien pour le troisième angle" : "ils se croisent bien trop loin : diminue un angle"); else if (!same) M.head(ctx, W, B2 === C1 ? [["Même forme, "], ["retournée", "RO"]] : [["Un angle change : "], ["autre forme", "RO"]], B2 === C1 ? ["*B*′ a l'angle de *C*, et *C*′ celui de *B*"] : ["les trois rapports ne sont plus égaux"]); else M.head(ctx, W, K === 1 ? [["Même forme, "], ["même taille", "RO"]] : [["Même forme, "], ["côtés × " + nz(K), "RO"]], K === 1 ? "*k* = 1 : les deux triangles sont égaux" : ["deux angles égaux suffisent : triangles semblables", "deux angles égaux suffisent"]);
      /* les trois rapports */
      var ra = [t2.a / t1.a, t2.b / t1.b, K], F = function(l){ return {f:[["*" + l + "*′", "OR"], ["*" + l + "*", "BL"]]}; }, es = mob ? 31 : 37;
      if (same || mort) M.eq(ctx, [F("a"), " = ", F("b"), " = ", F("c"), " = ", mort || !v.r ? ["?", "GR"] : [nz(K), "RO"]], W / 2, 122, {s:es, mx:W - 40}); else ["a", "b", "c"].forEach(function(l, i){ M.eq(ctx, [F(l), D.sg(ra[i], 2), [nz(ra[i]), "RO"]], W * (0.19 + 0.31 * i), 122, {s:es * 0.82, mx:W * 0.29}); });
      function pt(o, p, m){ return [o[0] + p[0] * s * (m || 1), o[1] - p[1] * s * (m || 1)]; }
      /* un triangle : o = place de A ; ang = [A, B, C] visibles ; val = valeurs ; lg = étiquettes des côtés */
      function des(T, o, m, col, w, q){ var a = pt(o, T.A, m), b = pt(o, T.B, m), cc = pt(o, T.C, m), P = [a, b, cc], tx = q.tx, ba = T.c * m * s, fv = ba < 108 ? 15 : fs - 1; if (!tx){ ctx.save(); ctx.beginPath(); ctx.rect(0, TT, W, H); ctx.clip();
        M.zone(ctx, function(x){ x.moveTo(a[0], a[1]); x.lineTo(b[0], b[1]); x.lineTo(cc[0], cc[1]); x.closePath(); }, col, q.z == null ? 0.07 : q.z); M.line(ctx, [a, b, cc, a], col, w); ctx.restore(); }
        P.forEach(function(p, i){ if (!q.ang || !q.ang[i]) return; var u = P[(i + 1) % 3], z = P[(i + 2) % 3], a1 = Math.atan2(u[1] - p[1], u[0] - p[0]), a2 = Math.atan2(z[1] - p[1], z[0] - p[0]), d = a2 - a1, r = Math.min(q.r || 30, ba * 0.22), j, cx = q.cx && q.cx[i] || "VE"; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; if (p[1] < TT) return;
          if (!tx){ M.zone(ctx, function(x){ x.moveTo(p[0], p[1]); x.arc(p[0], p[1], r, a1, a1 + d, d < 0); x.closePath(); }, cx, 0.16); for (j = 0; j <= i; j++) M.angle(ctx, p[0], p[1], r - j * Math.min(4, r * 0.16), a1, a1 + d, cx); return; }
          if (q.val && v.lu > 0.01 && (i === 2 || ba > 84)){ ctx.save(); if (q.fl) ctx.globalAlpha *= v.lu; var mi = a1 + d / 2, y = r + fv * 0.95, et = i === 2 && Math.abs(d) < 0.68; M.T(ctx, q.val[i], et ? p[0] + 34 : p[0] + Math.cos(mi) * y, et ? p[1] - hc : p[1] + Math.sin(mi) * (y - 2), {s:fv, c:cx, a:"center"}); ctx.restore(); } });
        if (!tx) return P;
        if (q.nom) [["A", a, -14, 10], ["B", b, 15, 10], ["C", cc, 0, -hc]].forEach(function(n){ if (n[1][1] > TT) M.T(ctx, "*" + n[0] + "*" + q.nom[0], n[1][0] + n[2], n[1][1] + n[3], {s:fs, c:col, a:"center"}); });
        if (q.lg > 0){ ctx.save(); ctx.globalAlpha *= q.lg; var pr = q.nom[0], yv = function(p0, p1, u){ return [D.lerp(p0[0], p1[0], u), D.lerp(p0[1], p1[1], u)]; }, ua = cc[1] < TT ? 0.35 : 0.5, n1 = yv(a, cc, ua), n2 = yv(b, cc, ua); M.T(ctx, "*b*" + pr + D.sg(T.b * m, 1) + nz(T.b * m, 1), n1[0] - 12, n1[1] - 4, {s:fs, c:col, a:"right"}); M.T(ctx, "*a*" + pr + D.sg(T.a * m, 1) + nz(T.a * m, 1), n2[0] + 12, n2[1] - 4, {s:fs, c:col}); M.T(ctx, "*c*" + pr + D.sg(T.c * m, 1) + nz(T.c * m, 1), (a[0] + b[0]) / 2, a[1] + 19, {s:fs, c:col, a:"center"}); ctx.restore(); }
        return P; }
      /* deux angles trop grands : la base et deux côtés qui ne se croisent pas sur la page */
      function raies(o){ var b = [o[0] + 4 * K * s, o[1]], hy = Math.min(o[1] - TT - 50, 200), u = [o[0] + hy / Math.tan(v.A * RD), o[1] - hy], z = [b[0] - hy / Math.tan(B2 * RD), o[1] - hy]; M.line(ctx, [o, b], "OR", 2.8); M.fl(ctx, o[0], o[1], u[0], u[1], "OR", 2.4, 11); M.fl(ctx, b[0], b[1], z[0], z[1], "OR", 2.4, 11); M.T(ctx, v.A + "°", o[0] - 10, o[1] - 16, {s:fs - 1, c:"VE", a:"right"}); M.T(ctx, B2 + "°", b[0] + 10, b[1] - 16, {s:fs - 1, c:"RO"}); M.T(ctx, "*A*′", o[0] - 14, o[1] + 10, {s:fs, c:"OR", a:"center"}); M.T(ctx, "*B*′", b[0] + 15, b[1] + 10, {s:fs, c:"OR", a:"center"}); return [o, b, [0, 0]]; }
      var o1 = [g[1], g[2]], o2 = [g[3], g[4]], A3 = [v.a, v.b, v.g], q2 = {ang:A3, val:[v.A + "°", B2 + "°", mort ? "" : C2 + "°"], nom:"′", lg:v.l, fl:1, r:34, cx:same ? null : [null, "RO", "RO"]}, q1 = {ang:A3, val:[v.A + "°", v.B + "°", C1 + "°"], nom:[""], lg:v.l, r:30}, P2 = mort ? raies(o2) : des(t2, o2, 1, "OR", 2.8, q2), P1 = des(t1, o1, 1, "BL", 2.8, q1);
      /* la copie du petit triangle : elle glisse d'un coin à l'autre, puis grandit */
      if (!on){ var but = ov.value && !mort ? 1 : 0; su += (but - su) * 0.14; if (Math.abs(but - su) > 0.004) wake = Math.max(wake, 0.3); else su = but; if (su > 0) v.cp = ["0", "A", su, 1]; else v.cp = null; v.ca = Math.min(1, su * 3); }
      if (v.cp){ var coin = {"0":o1, A:o2, B:[P2[1][0] - t1.c * s, P2[1][1]], C:[P2[2][0] - t1.C[0] * s, P2[2][1] + t1.C[1] * s]}, p = coin[v.cp[0]], q = coin[v.cp[1]]; ctx.save(); ctx.globalAlpha *= v.ca; des(t1, [D.lerp(p[0], q[0], v.cp[2]), D.lerp(p[1], q[1], v.cp[2])], v.cp[3], "BL", 3.4, {z:0.2}); ctx.restore(); }
      q1.tx = q2.tx = 1; if (!mort) des(t2, o2, 1, "OR", 2.8, q2); des(t1, o1, 1, "BL", 2.8, q1);
      /* poignées : C la forme, B′ la taille, C′ un seul angle */
      if (!on){ [["C", P1[2], "BL"], ["B", P2[1], "OR"], ["D", P2[2], "RO"]].forEach(function(z){ if (z[1][1] < TT || (mort && z[0] === "D")) return; M.poi(ctx, z[1][0], z[1][1], z[2], 7.5, drag ? null : T0); G.h.push([z[0], z[1][0], z[1][1]]); }); }
      M.leg(ctx, W, H - 24, [["petit triangle", "BL"], ["grand triangle", "OR"], ["angles", "VE"]].map(function(z){ return !on && z[1] === "OR" && K <= 1 ? [K < 1 ? "image réduite" : "image", "OR"] : z; }), mob ? 15 : 16.5); V.end();
      ro.set(0, mort || !v.r ? "?" : nz(K)); ro.set(1, mort || !v.r ? "?" : nz(ra[0])); ro.set(2, mort || !v.r ? "?" : nz(ra[1]));
      ro.set(3, mort ? v.A + "° + " + B2 + "° = " + (v.A + B2) + "°" : !same ? v.B + "° en B, " + B2 + "° en B′" : on && !v.g ? (v.a ? v.A + "°" : "?") + ", " + (v.b ? v.B + "°" : "?") + ", ?" : v.A + "°, " + v.B + "° et " + C1 + "°");
      nt(mort ? "La somme des trois angles vaut 180° : avec " + v.A + "° et " + B2 + "°, il ne reste " + (v.A + B2 >= 180 ? "rien" : "que " + (180 - v.A - B2) + "°") + " pour le troisième. Diminue un angle." : !same ? B2 === C1 ? "Les angles sont encore " + v.A + "°, " + v.B + "° et " + C1 + "°, mais B′ correspond maintenant à C, et C′ à B. Les triangles restent semblables : ce sont les côtés à comparer qui changent." : "Il manque un deuxième angle égal : les rapports ne sont plus égaux, les triangles ne sont pas semblables." : on && t < 10.7 ? "On pose le petit triangle dans les coins du grand pour comparer leurs angles." : on && t < 15.8 ? "Les trois angles sont égaux deux à deux : la somme des angles vaut 180° dans chaque triangle." : "Trois rapports égaux à k = " + nz(K, 1) + " : les triangles sont semblables.", mort || !same ? "warn" : ""); }
    drive(0); k.draw(function(){ if (!demo.on) lire(); render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); render(); } else if ((wake -= dt) > 0 || drag) render(); }).play();
  }
});
})();
/* </v8 m3-c09-semblables> */
