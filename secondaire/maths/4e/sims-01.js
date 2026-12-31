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
/* Aides communes du cours de maths 4e (chargées avec le chapitre 1, utilisées par les autres chapitres) */
window.M4 = window.M4 || (function(){
  var S = window.SFA, P = S.draw.palette, M = {};
  M.D = Math.PI / 180;
  /* ratio du canevas selon la largeur (téléphone / ordinateur) */
  M.adapt = function(c, narrow, wide, bp){
    var want = c.W < (bp || 520) ? narrow : wide;
    if (c.ratio !== want){ c.ratio = want; c.resize(); return true; }
    return false;
  };
  /* repère orthonormé qui remplit le canevas : x dans [−R ; R], y selon la forme du canevas */
  M.plane = function(c, R, o){
    o = o || {};
    var L = o.l == null ? 10 : o.l, Rr = o.r == null ? 10 : o.r, T = o.t == null ? 10 : o.t, B = o.b == null ? 10 : o.b;
    var wpx = c.W - L - Rr, hpx = c.H - T - B, asp = hpx / wpx, cy = o.cy || 0;
    if (o.fit){ var need = 0; o.fit.forEach(function(q){ need = Math.max(need, Math.abs(q[0]), Math.abs(q[1] - cy) / asp); }); R = Math.max(R, Math.ceil(need + (o.pad == null ? 1.5 : o.pad))); }
    var ax = S.draw.axes(c, {x0:-R, x1:R, y0:-R * asp + cy, y1:R * asp + cy, l:L, r:Rr, t:T, b:B, stepX:o.step || (R > 9 ? 2 : 1), stepY:o.step || (R > 9 ? 2 : 1), grid:o.grid, hideZero:true, xl:o.xl, yl:o.yl, arrows:o.arrows});
    return ax;
  };
  /* poignées déplaçables : get() → [{id,x,y,r}] en pixels ; move(id, px, py) */
  M.grab = function(c, get, move, end){
    var cv = c.cv, cur = null;
    function pick(p){ var hs = get(), b = null, bd = 1e9; hs.forEach(function(h){ var d = Math.hypot(h.x - p.x, h.y - p.y); if (d < (h.r || 24) && d < bd){ bd = d; b = h; } }); return b; }
    c.pointer(function(t, p){
      if (t === "down"){ cur = pick(p); if (cur){ cv.style.cursor = "grabbing"; move(cur.id, p.x, p.y, true); } }
      else if (t === "drag"){ if (cur) move(cur.id, p.x, p.y, false); }
      else if (t === "move"){ cv.style.cursor = pick(p) ? "grab" : "default"; }
      else if (t === "up"){ if (end && cur) end(cur.id); cur = null; cv.style.cursor = pick(p) ? "grab" : "default"; }
    });
  };
  /* poignée : point plein avec anneau d'invitation */
  M.handle = function(c, x, y, col, r){
    var ctx = c.ctx; r = r || 8;
    ctx.save(); ctx.beginPath(); ctx.arc(x, y, r + 7, 0, 2 * Math.PI); ctx.strokeStyle = S.draw.tint(col, .35); ctx.lineWidth = 1.5; ctx.setLineDash([3, 3]); ctx.stroke(); ctx.restore();
    S.draw.dot(c, x, y, r, col);
  };
  /* étiquette qui reste dans le canevas */
  M.lab = function(c, s, x, y, col, o){
    o = o || {}; var w = String(s).length * 6.6 + 14, h = (o.size || 11.5) + 8;
    var cx = Math.max(w / 2 + 4, Math.min(c.W - w / 2 - 4, x)), cy = Math.max(h / 2 + 3, Math.min(c.H - h / 2 - 3, y));
    S.draw.label(c, s, cx, cy, {color:col, size:o.size, math:o.math});
  };
  /* arc d'angles mathématiques (sens antihoraire, y vers le haut) */
  M.arc = function(c, cx, cy, r, a0, a1, col, w){
    var ctx = c.ctx; ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w || 2.2; ctx.lineCap = "round";
    ctx.beginPath(); ctx.arc(cx, cy, r, -a0, -a1, a1 > a0); ctx.stroke(); ctx.restore();
  };
  M.sector = function(c, cx, cy, r, a0, a1, col, alpha){
    var ctx = c.ctx; ctx.save(); ctx.fillStyle = S.draw.tint(col, alpha == null ? .18 : alpha);
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, r, -a0, -a1, a1 > a0); ctx.closePath(); ctx.fill(); ctx.restore();
  };
  M.poly = function(c, pts, fill, stroke, w){
    var ctx = c.ctx; ctx.save(); ctx.beginPath(); pts.forEach(function(p, i){ i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }); ctx.closePath();
    if (fill){ ctx.fillStyle = fill; ctx.fill(); } if (stroke){ ctx.strokeStyle = stroke; ctx.lineWidth = w || 2; ctx.lineJoin = "round"; ctx.stroke(); } ctx.restore();
  };
  M.hint = function(c, s){ S.draw.text(c, s, 10, c.H - 11, {size:11, weight:700, color:P.grey, align:"left"}); };
  /* alignement d'un entier sur la grille */
  M.snap = function(v, lo, hi){ return Math.max(lo, Math.min(hi, Math.round(v))); };
  M.clamp = function(v, lo, hi){ return Math.max(lo, Math.min(hi, v)); };
  M.comp = function(x, y){ return "(" + S.fmt(x, 2) + " ; " + S.fmt(y, 2) + ")"; };
  return M;
})();

(function(){
var P = SFA.draw.palette;
var BASE = {
  x:  {n:"f(x) = x",   f:function(u){return u;}},
  sq: {n:"f(x) = x²",  f:function(u){return u*u;}},
  cu: {n:"f(x) = x³",  f:function(u){return u*u*u;}},
  inv:{n:"f(x) = 1/x", f:function(u){return Math.abs(u)<0.02?NaN:1/u;}},
  rt: {n:"f(x) = √x",  f:function(u){return u<0?NaN:Math.sqrt(u);}},
  ab: {n:"f(x) = |x|", f:function(u){return Math.abs(u);}}
};
var OPTS = Object.keys(BASE).map(function(k){return [k, BASE[k].n];});
function arg(h){ return h===0 ? "x" : (h>0 ? "x − "+SFA.fmt(h) : "x + "+SFA.fmt(-h)); }
function cbrt(v){ return v<0 ? -Math.pow(-v,1/3) : Math.pow(v,1/3); }

/* <v8 m4-c01-transformations> */
(function(){
var D = SFA.LX8;
/* refonte vague 8 (31/12/2026) : un jet d'eau est une parabole ; on part de f(x) = x², on règle a, h et k (chacun a sa couleur et sa flèche) jusqu'à ce que la courbe suive le jet, puis le jet suit la courbe */
var FB = {sq: function(x){ return x * x; }, x: function(x){ return x; }, cu: function(x){ return x * x * x; }, inv: function(x){ return x === 0 ? NaN : 1 / x; }, rt: function(x){ return x < 0 ? NaN : Math.sqrt(x); }, ab: function(x){ return Math.abs(x); }};
var LF = [["sq", "x² (carré)"], ["x", "x (identité)"], ["cu", "x³ (cube)"], ["inv", "1/x (inverse)"], ["rt", "√x (racine carrée)"], ["ab", "|x| (valeur absolue)"]];
var nz1 = function(v, d){ return D.nz(v, d == null ? 1 : d); }, CIBLE = [-0.5, 3, 4.5];
SFA.sim({
  id: "m4-c01-transformations", ch: "c01", tag: "Classique",
  titre: "Transformer une fonction : a·f(x − h) + k",
  resume: "Pars de la fonction carré et règle a, h et k jusqu'à suivre un jet d'eau : g(x) = −0,5(x − 3)² + 4,5.",
  but: "Attrape la courbe bleue ou son sommet pour changer h et k, et le point violet pour changer a. La courbe grise est f, la courbe bleue est g. Essaie ensuite avec une autre fonction de base.",
  aRetenir: "g(x) = a·f(x − h) + k : h décale vers la droite (si h > 0), k vers le haut (si k > 0), a étire verticalement (ou aplatit, si a est entre −1 et 1) et, si a < 0, retourne la courbe par rapport à l'axe des abscisses.",
  piege: "Dans f(x − 3), la courbe se décale de 3 vers la DROITE : la parenthèse s'annule pour x = 3. Avec (x + 3), elle part vers la gauche.",
  build: function(k, S){
    var VH = 612, c = k.canvas(VH, {studio: true}), V = D.view(c, VH), tick = D.clock(), G = {}, TF = 28;
    var CA = D.VI, CH = D.OTX, CK = D.GREEN, st = {f: "sq", a: 1, h: 0, k: 0, T: 0, wake: 5, drag: null, dx: 0, dy: 0}, SL = {};
    var se = k.select("Fonction de base f", LF, "sq", function(v){ stop(); st.f = v; });
    function curseur(q, lab, m, v){ SL[q] = k.slider(lab, -m, m, 0.5, v, "", function(w){ stop(); st[q] = w; }); }
    curseur("a", "a : étirement et signe", 3, -0.5); curseur("h", "h : décalage horizontal", 5, 3); curseur("k", "k : décalage vertical", 5, 4.5);
    k.button("Revenir à g = f", function(){ stop(); st.a = 1; st.h = st.k = 0; sync(); });
    var demo = D.demo(k, function(){ st.f = "sq"; se.set("sq"); drive(0); }), ro = k.readouts(["g(x)", "Ensemble de définition", "Valeurs prises par g", "Zéros de g"]), nt = D.note(k);
    function r2(v){ return Math.round(v * 2) / 2 || 0; }
    function sync(){ ["a", "h", "k"].forEach(function(q){ var v = r2(st[q]); if (SL[q].value !== v) SL[q].set(v); }); }
    function stop(){ if (demo.on){ st.a = r2(st.a); st.h = r2(st.h); st.k = r2(st.k); sync(); } demo.stop(); }
    function g(x){ return st.a === 0 ? (isFinite(FB[st.f](x - st.h)) ? st.k : NaN) : st.a * FB[st.f](x - st.h) + st.k; }
    /* ---- démo : tout l'état se déduit du temps t ---- */
    function cle(t, K){ for (var i = 1; i < K.length; i++) if (t < K[i][0]) return D.lerp(K[i - 1][1], K[i][1], D.ease(D.u(t, K[i - 1][0], K[i][0]))); return K[K.length - 1][1]; }
    function drive(t){ st.a = cle(t, [[2.2, 1], [4.2, -1], [5.3, -1], [6.4, -0.5], [19.4, -0.5], [20.7, -2], [24, -2], [25.2, -0.5]]); st.h = cle(t, [[7.1, 0], [8.6, 3], [14.8, 3], [16.4, -3], [18.2, -3], [19.3, 3]]); st.k = cle(t, [[9.2, 0], [10.7, 4.5]]); sync(); }
    function titre(t){ return D.titre(t, [[0, "Quelle formule pour ce jet ?", ["on part de f(x) = x^{2}, la fonction carré"]], [2.2, [["a < 0 : elle se retourne", CA]], ["a passe de 1 à −1 : le violet pointe vers le bas", "a passe de 1 à −1"]], [5.2, [["a = −0,5 : elle s'évase", CA]], ["chaque hauteur est divisée par deux"]],
      [7.1, [["h = 3 : 3 vers la droite", CH]], ["on écrit (x − 3) : la parenthèse s'annule en x = 3", "(x − 3) s'annule en x = 3"]], [9.2, [["k = 4,5 : 4,5 vers le haut", CK]], ["tous les points montent d'autant"]],
      [11, [["C'est le jet : ", D.INK], ["a = −0,5", CA], [", ", D.INK], ["h = 3", CH], [", ", D.INK], ["k = 4,5", CK]], ["même sommet (3 ; 4,5), mêmes zéros : 0 et 6"]],
      [14.6, "Et si on écrit (x + 3) ?", ["le signe dans la parenthèse est un piège"]], [16.4, [["(x + 3) : 3 vers la gauche", D.RED]], ["x + 3 = 0 donne x = −3 : le jet part du mauvais côté", "x + 3 = 0 donne x = −3"]],
      [19.2, "Et avec a = −2 ?", ["h et k gardent leur valeur : 3 et 4,5"]], [20.8, [["a = −2 : plus étroite", CA]], ["même sommet, zéros plus proches : 1,5 et 4,5"]],
      [24.2, [["a étire, ", CA], ["h décale, ", CH], ["k monte", CK]], ["trois réglages, à partir de la seule fonction carré"]]]); }
    /* ---- gestes : sommet (h ; k), point violet (h + 1 ; k + a), ou la courbe elle-même ---- */
    c.pointer(function(type, q){ var p = V.pt(q), z = null; if (!G.u) return; var x = (p.x - G.ox) / G.u, y = (G.oy - p.y) / G.u;
      if (type === "down" || type === "move"){ var da = Math.hypot(p.x - G.X(st.h + 1), p.y - G.Y(st.k + st.a)), ds = Math.hypot(p.x - G.X(st.h), p.y - G.Y(st.k)), i, dc = 1e9; if (p.y > G.t && p.y < G.b){ for (i = -8; i <= 8; i++){ var xx = x + i * 0.12, yy = g(xx); if (isFinite(yy)) dc = Math.min(dc, Math.hypot(p.x - G.X(xx), p.y - G.Y(yy))); } if (da < 20 && da <= ds) z = "a"; else if (ds < 24) z = "s"; else if (dc < 17) z = "c"; } }
      if (type === "move"){ c.cv.style.cursor = z === "a" ? "ns-resize" : z ? "grab" : "default"; return; }
      if (type === "down" && z){ stop(); st.drag = z; st.dx = z === "c" ? x - st.h : 0; st.dy = z === "c" ? y - st.k : 0; return; } if (type === "up"){ st.drag = null; k.redraw(); return; } if (!st.drag) return;
      if (st.drag === "a") st.a = D.clamp(r2(y - st.k), -3, 3); else { st.h = D.clamp(r2(x - st.dx), -5, 5); st.k = D.clamp(r2(y - st.dy), -5, 5); } sync(); k.redraw(); });
    /* ---- écritures ---- */
    function ecrire(A, H, K){ var f = st.f, d = H === 0 ? "x" : "x " + (H > 0 ? "− " : "+ ") + nz1(Math.abs(H)), par = H === 0 ? "x" : "(" + d + ")", fin = K === 0 ? "" : (K > 0 ? " + " : " − ") + nz1(Math.abs(K)), sa = A === 1 ? "" : A === -1 ? "−" : nz1(A), P, tx;
      if (A === 0) return {P: [[nz1(K), CK]], tx: nz1(K)}; function pc(o, e){ return H === 0 ? [["x" + (e || ""), D.INK]] : [[o || "(", D.INK], [d, CH], [(o ? "|" : ")") + (e || ""), D.INK]]; }
      if (f === "inv"){ P = [{f: [[[nz1(A), CA]], [[d, H === 0 ? D.INK : CH]]]}]; tx = nz1(A) + "/" + par; } else if (f === "rt"){ P = [[sa, CA], {q: [[d, H === 0 ? D.INK : CH]]}]; tx = sa + "√" + par; }
      else if (f === "ab"){ P = [[sa, CA]].concat(H === 0 ? [["|x|", D.INK]] : pc("|")); tx = sa + "|" + d + "|"; } else { var e = f === "sq" ? "^{2}" : f === "cu" ? "^{3}" : ""; P = [[sa, CA]].concat(pc("", e)); tx = sa + par + (f === "sq" ? "²" : f === "cu" ? "³" : ""); if (f === "x" && A === 1){ P = [[d, H === 0 ? D.INK : CH]]; tx = d; } }
      if (fin) P.push([fin, CK]); return {P: P.filter(function(z){ return !Array.isArray(z) || z[0] !== ""; }), tx: tx + fin}; }
    function zeros(){ var A = st.a, r = -st.k / A, u = []; if (A === 0) return null; switch (st.f){ case "x": u = [r]; break; case "sq": u = r > 1e-9 ? [-Math.sqrt(r), Math.sqrt(r)] : Math.abs(r) < 1e-9 ? [0] : []; break; case "cu": u = [Math.cbrt(r)]; break; case "inv": u = Math.abs(r) > 1e-9 ? [1 / r] : []; break; case "rt": u = r > -1e-9 ? [r * r] : []; break; case "ab": u = r > 1e-9 ? [-r, r] : Math.abs(r) < 1e-9 ? [0] : []; } return u.map(function(v){ return v + st.h; }); }
    function lz(Z){ return Z.map(function(v){ return (D.sg(v, 2) === " ≈ " ? "≈ " : "") + D.nz(v, 2); }); }
    /* ---- jet d'eau : buse en h − r, retombée en h + r, là où la parabole coupe la surface ---- */
    function jet(ctx, A, H, K, u){ if (!(A < -0.02 && K > 0.02)) return; var r = Math.sqrt(-K / A), dk = D.dk(ctx), T = st.T, i, N = 44, hi = [], lo = [], L = 2 * r;
      function pt(v, n){ var x = H - r + L * v, y = A * (x - H) * (x - H) + K, s = 2 * A * (x - H), q = Math.hypot(1, s); return [G.X(x) - n * s / q, G.Y(y) - n / q]; }
      D.raw(ctx, function(){ ctx.save();
        /* buse en acier, dans l'axe du départ */
        var s0 = 2 * A * -r, an = Math.atan2(-s0, 1), b = pt(0, 0); ctx.save(); ctx.translate(b[0], b[1]); ctx.rotate(an + Math.PI / 2); ctx.fillStyle = D.lin(ctx, -7, 0, 7, 0, [[0, "#6c7b90"], [0.4, "#e6ebf2"], [1, "#56657b"]]); ctx.beginPath(); ctx.moveTo(-4, -2); ctx.lineTo(4, -2); ctx.lineTo(7, 22); ctx.lineTo(-7, 22); ctx.closePath(); ctx.fill(); ctx.fillStyle = "#44536a"; D.rr(ctx, -9, 20, 18, 7, 2); ctx.fill(); ctx.restore();
        /* ondes à la retombée */
        var e = pt(1, 0); for (i = 0; i < 3; i++){ var w = (T * 0.55 + i / 3) % 1; ctx.strokeStyle = "rgba(255,255,255," + 0.8 * (1 - w) + ")"; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(e[0], e[1] + 2, 6 + 30 * w, 2 + 6 * w, 0, 0, 6.2832); ctx.stroke(); }
        for (i = 0; i <= N; i++){ var v = i / N, n = 3.5 + 6 * v + Math.sin(v * 26 - T * 11) * 0.9 * v; hi.push(pt(v, n)); lo.unshift(pt(v, -n)); }
        ctx.beginPath(); hi.concat(lo).forEach(function(q, n){ if (n) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.closePath(); ctx.fillStyle = D.lin(ctx, G.X(H - r), 0, G.X(H + r), 0, dk ? [[0, "rgba(120,190,245,.75)"], [1, "rgba(120,190,245,.4)"]] : [[0, "rgba(94,172,232,.85)"], [1, "rgba(94,172,232,.42)"]]); ctx.fill();
        for (i = 0; i < 46; i++){ var h1 = Math.sin(i * 12.9898) * 43758.5453, h2 = Math.sin(i * 78.233) * 12543.123; h1 -= Math.floor(h1); h2 -= Math.floor(h2); var vv = (i / 46 + T * 0.45) % 1, q = pt(vv, (h1 * 2 - 1) * (2.5 + 9 * vv)); D.disc(ctx, q[0], q[1], 1 + 1.7 * h2 * (0.5 + vv), i % 3 ? "rgba(255,255,255,.9)" : dk ? "rgba(150,205,250,.9)" : "rgba(60,140,205,.75)"); }
        for (i = 0; i < 9; i++){ var w2 = (T * 1.5 + i / 9) % 1, d = (i % 2 ? 1 : -1) * (5 + i * 2.1); D.disc(ctx, e[0] + d * w2, e[1] - (13 + (i % 4) * 4) * 4 * w2 * (1 - w2), 1.9 * (1 - w2 * 0.5), dk ? "rgba(170,215,250,.9)" : "rgba(70,150,215,.8)"); } ctx.restore(); }); }
    function lettre(ctx, t, x, y, col){ D.T(ctx, t, x, y, {s: 16, w: 800, c: col, halo: true}); }
    /* ---- image complète ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, f = st.f, i, A = Math.round(st.a * 10) / 10 || 0, H = Math.round(st.h * 10) / 10 || 0, K = Math.round(st.k * 10) / 10 || 0, eq = ecrire(A, H, K), Z = zeros(), eau = f === "sq", vuj = eau && st.a < -0.02 && st.k > 0.02, idem = st.a === 1 && st.h === 0 && st.k === 0;
      var pH = "(" + nz1(H) + " ; " + nz1(K) + ")", zt = Z && Z.length ? lz(Z) : [];
      if (on){ var h0 = titre(t); D.head(ctx, W, h0[1], h0[2]); }
      else D.head(ctx, W, A === 0 ? [["a = 0 : tout est aplati", D.RED]] : idem ? "a = 1, h = 0, k = 0 : g = f" : f === "sq" ? "Sommet " + pH + (st.a > 0 ? ", vers le haut" : ", vers le bas") : f === "ab" ? "Pointe en " + pH : f === "rt" ? "Départ en " + pH : f === "x" ? "Droite de pente " + nz1(A) : "Centre de symétrie " + pH,
        A === 0 ? [f === "inv" || f === "rt" ? "g est constante là où elle est définie" : "g est constante : une droite horizontale"] : idem ? ["bouge un réglage : la courbe bleue quitte la grise"] : !zt.length ? ["elle ne coupe pas l'axe des x : aucun zéro"] : [(zt.length > 1 ? "elle coupe l'axe des x en deux points : " : f === "sq" || f === "ab" ? "elle touche l'axe des x en un point : " : "elle coupe l'axe des x en un point : ") + zt.join(" et "), "zéro" + (zt.length > 1 ? "s" : "") + " de g : " + zt.join(" et ")]);
      /* ---- le repère : la surface de l'eau est l'axe des abscisses ---- */
      var y0 = 90, hs = 402, u = Math.min((W - 20) / 13.4, hs / 12.4), ox = W / 2, oy = Math.round(y0 + hs * 0.565), X = function(v){ return ox + v * u; }, Y = function(v){ return oy - v * u; }, xm = (W - 20) / 2 / u, yh = (oy - y0) / u, yb = (y0 + hs - oy) / u; G = {u: u, ox: ox, oy: oy, X: X, Y: Y, t: y0, b: y0 + hs};
      D.card(ctx, 10, y0, W - 20, hs); ctx.save(); D.rr(ctx, 11, y0 + 1, W - 22, hs - 2, 12); ctx.clip();
      D.raw(ctx, function(){ if (eau){ ctx.fillStyle = D.lin(ctx, 0, y0, 0, oy, dk ? [[0, "#16243a"], [1, "#1c3049"]] : [[0, "#ffffff"], [1, "#edf4fa"]]); ctx.fillRect(10, y0, W, oy - y0); ctx.fillStyle = D.lin(ctx, 0, oy, 0, y0 + hs, dk ? [[0, "#1f4a6e"], [1, "#152f4b"]] : [[0, "#c3e0f3"], [1, "#e2f0f9"]]); ctx.beginPath(); ctx.moveTo(10, oy); ctx.lineTo(W - 10, oy); ctx.lineTo(W - 10, y0 + hs); ctx.lineTo(10, y0 + hs); ctx.closePath(); ctx.fill(); ctx.strokeStyle = dk ? "rgba(190,225,250,.18)" : "rgba(255,255,255,.75)"; ctx.lineWidth = 2; for (i = 0; i < 7; i++){ var yy = oy + 16 + i * 25, xx = 10 + ((i * 97 + st.T * (6 + i)) % (W + 60)) - 60; ctx.beginPath(); ctx.moveTo(xx, yy); ctx.quadraticCurveTo(xx + 14, yy - 4, xx + 28, yy); ctx.quadraticCurveTo(xx + 42, yy + 4, xx + 56, yy); ctx.stroke(); } }
        var gr = dk ? "rgba(130,160,210,.15)" : "rgba(19,35,58,.075)"; for (i = -Math.floor(xm); i <= xm; i++) D.line(ctx, [[X(i), y0], [X(i), y0 + hs]], gr, 1); for (i = -Math.floor(yb); i <= yh; i++) D.line(ctx, [[10, Y(i)], [W - 10, Y(i)]], gr, 1); });
      var buse = !vuj || on && t < 11 ? null : st.h - Math.sqrt(-st.k / st.a);
      if (eau){ if (on && t < 11) jet(ctx, CIBLE[0], CIBLE[1], CIBLE[2], u); else jet(ctx, st.a, st.h, st.k, u); }
      D.arrow(ctx, 10, oy, W - 13, oy, D.INK, 1.6, 9); D.arrow(ctx, X(0), y0 + hs, X(0), y0 + 5, D.INK, 1.6, 9);
      for (i = -Math.floor(xm - 0.6); i <= xm - 0.6; i++) if (i){ D.line(ctx, [[X(i), oy - 3], [X(i), oy + 3]], D.INK, 1.3);  }
      for (i = -Math.floor(yb - 0.6); i <= yh - 0.8; i++) if (i){ D.line(ctx, [[X(0) - 3, Y(i)], [X(0) + 3, Y(i)]], D.INK, 1.3); }
      /* ---- courbes ---- */
      function trace(fn, col, w, dash){ var P = [], n = 360, x, y, pr = null; function fin(){ if (P.length > 1) D.line(ctx, P, col, w, dash); P = []; } for (i = 0; i <= n; i++){ x = -xm + 2 * xm * i / n; y = fn(x); if (!isFinite(y) || pr !== null && f === "inv" && Math.abs(y - pr) > 20){ fin(); pr = isFinite(y) ? y : null; if (!isFinite(y)) continue; } if (Math.abs(y) < 60) P.push([X(x), Y(y)]); else fin(); pr = y; } fin(); }
      var fb = FB[f], f2 = f === "rt" ? function(x){ return x > -0.02 && x < 0.02 ? 0 : fb(x); } : fb; trace(f2, D.MUT, 2.4, [7, 5]);
      trace(f === "rt" ? function(x){ var d = x - st.h; return d > -2 * xm / 360 && d < 0 ? st.k : g(x); } : g, D.BLUE, 4);
      var he = !eau || dk ? (eau ? "rgba(28,64,97,.9)" : true) : "rgba(205,229,245,.92)"; for (i = -Math.floor(xm - 0.6); i <= xm - 0.6; i++) if (i && i % 2 === 0 && !(buse != null && Math.abs(i - buse + 0.25) < 0.55)) D.T(ctx, nz1(i), X(i), oy + 14, {s: 12.4, w: 700, c: D.MUT, halo: he}); for (i = -Math.floor(yb - 0.6); i <= yh - 0.8; i++) if (i && i % 2 === 0) D.T(ctx, nz1(i), X(0) - 8, Y(i), {s: 12.4, w: 700, c: D.MUT, a: "right", halo: i < 0 ? he : true});
      D.T(ctx, "x", W - 20, mob ? oy - 14 : oy + 13, {s: 14, w: 800, c: D.INK, halo: mob ? true : he}); D.T(ctx, "y", X(0) + 13, y0 + 13, {s: 14, w: 800, c: D.INK, halo: true});
      /* ---- flèches : h sur l'axe, k jusqu'au sommet, a un pas à droite du sommet ---- */
      var sx = X(st.h), sy = Y(st.k), ax = X(st.h + 1), ay = Y(st.k + st.a), LT = [];
      if (Math.abs(st.h) > 0.2){ D.arrow(ctx, X(0), oy, sx, oy, CH, 4, 12); LT.push(["h", (X(0) + sx) / 2, oy - 14, CH]); }
      if (Math.abs(st.k) > 0.2){ D.arrow(ctx, sx, oy, sx, sy + (st.k > 0 ? 8 : -8), CK, 4, 12); var gk = st.h >= 0 && st.h < 1.6 ? 14 : -14; LT.push(["k", sx + gk, (oy + sy) / 2, CK]); }
      D.line(ctx, [[sx, sy], [ax, sy]], CA, 1.8, [4, 3]); if (Math.abs(st.a) > 0.12) D.arrow(ctx, ax, sy, ax, ay + (st.a > 0 ? 7 : -7), CA, 3.6, 10); LT.push(["a", ax + (ax > W - 40 ? -12 : 14), (sy + ay) / 2 + (Math.abs(st.a) < 0.4 ? -12 : 0), CA]);
      /* zéros, étiquettes des courbes, poignées */
      if (Z && (!on || t > 11)) Z.forEach(function(z){ if (Math.abs(z) < xm){ D.raw(ctx, function(){ D.disc(ctx, X(z), oy, 6.5, dk ? D.N.card : "#ffffff"); }); D.disc(ctx, X(z), oy, 4.6, D.BLUE); } });
      var PL = {sq: st.h < 0 ? [2.45, 6, 1, 0] : [-2.45, 6, -1, 0], x: [-4.4, -4.4, 1, 14], cu: [1.62, 4.25, 1, 0], inv: [-0.55, -1.8, -1, 0], rt: [5.2, 2.28, -1, -16], ab: st.h < 0 ? [4.4, 4.4, -1, -16] : [-4.4, 4.4, 1, -16]}[f], fl = "f(x) = " + {sq: "x^{2}", x: "x", cu: "x^{3}", inv: "1/x", rt: "√{x}", ab: "|x|"}[f], yf = Y(PL[1]) + PL[3]; if (yf < y0 + 18) yf = y0 + 18; D.T(ctx, idem ? "g = f" : fl, X(PL[0]) + PL[2] * 10, yf, {s: 14, w: 800, c: idem ? D.BLUE : D.MUT, a: PL[2] < 0 ? "right" : "left", halo: true});
      LT.forEach(function(z){ lettre(ctx, z[0], z[1], z[2], z[3]); }); D.dot(ctx, sx, sy, D.BLUE, 7); if (Math.abs(st.a) > 0.12 || !on) D.dot(ctx, ax, ay, CA, 6.5); if (!on && !st.drag){ D.appel(ctx, sx, sy, 8, D.BLUE, st.T); D.appel(ctx, ax, ay, 8, CA, st.T + 0.6); }
      ctx.restore();
      /* ---- la formule et le rôle de chaque nombre ---- */
      var y1 = y0 + hs + 8, hb = VH - 10 - y1, co = [CA, CH, CK], xx0 = [22, W * 0.44, W * 0.725], wc = [W * 0.44 - 32, W * 0.285 - 10, W * 0.275 - 20]; D.card(ctx, 10, y1, W - 20, hb); D.eq(ctx, [["g(x) = ", D.BLUE]].concat(eq.P), W / 2, y1 + (f === "inv" && A ? 26 : 29), {s: f === "inv" && A ? 20 : mob ? 22 : 26, a: "center", mx: W - 50});
      var ta = A === 0 ? ["tout est aplati"] : A === 1 ? ["aucun changement", "inchangée"] : A === -1 ? ["retournée"] : A < 0 ? (A > -1 ? ["retournée et aplatie", "retournée, aplatie"] : ["retournée et étirée", "retournée, étirée"]) : A < 1 ? ["aplatie"] : ["étirée en hauteur", "étirée"], aH = nz1(Math.abs(H)), aK = nz1(Math.abs(K));
      [["a = " + nz1(A), ta], ["h = " + nz1(H), H === 0 ? ["pas de décalage", "sur place"] : [aH + (H > 0 ? " vers la droite" : " vers la gauche"), aH + (H > 0 ? " à droite" : " à gauche")]], ["k = " + nz1(K), K === 0 ? ["pas de décalage", "sur place"] : [aK + (K > 0 ? " vers le haut" : " vers le bas"), (K > 0 ? "monte de " : "baisse de ") + aK]]].forEach(function(z, n){ D.raw(ctx, function(){ D.rr(ctx, xx0[n] - 6, y1 + 55, 3.5, 40, 2); ctx.fillStyle = D.nt(ctx, co[n]); ctx.fill(); }); D.T(ctx, z[0], xx0[n] + 4, y1 + 64, {s: mob ? 15 : 17, w: 800, c: co[n], a: "left"}); D.fit(ctx, z[1], xx0[n] + 4, y1 + 86, wc[n] - 4, {s: mob ? 12.6 : 14, w: 700, c: D.INK, a: "left"}); });
      V.end();
      /* ---- cases et note ---- */
      var df = f === "inv" ? "ℝ sauf " + nz1(H) : f === "rt" ? "[" + nz1(H) + " ; +∞[" : "ℝ", im = A === 0 ? "seulement " + nz1(K) : f === "x" || f === "cu" ? "ℝ" : f === "inv" ? "ℝ sauf " + nz1(K) : A > 0 ? "[" + nz1(K) + " ; +∞[" : "]−∞ ; " + nz1(K) + "]", ca = on && t < 11;
      ro.set(0, ca && t < 2.2 ? "?" : eq.tx); ro.set(1, df); ro.set(2, ca ? "?" : im); ro.set(3, ca ? "?" : Z === null ? (st.k === 0 ? (df === "ℝ" ? "tous les réels" : "tout l'ensemble de définition") : "aucun") : zt.length ? zt.join(" et ") : "aucun");
      var dh = H === 0 ? "" : "x " + (H > 0 ? "− " : "+ ") + nz1(Math.abs(H)) + " s'annule pour x = " + nz1(H) + " : la courbe est décalée de " + aH + " vers la " + (H > 0 ? "droite" : "gauche") + ". ";
      if (on) nt(t < 11 ? "La surface de l'eau est l'axe des abscisses. On cherche a, h et k pour que la courbe bleue suive le jet (valeurs d'exemple)." : t < 14.6 ? "Le jet suit g(x) = −0,5(x − 3)² + 4,5 : il sort en x = 0 et retombe en x = 6." : t < 19.2 ? "Regarde le signe dans la parenthèse : x − 3 s'annule pour x = 3, x + 3 s'annule pour x = −3." : t < 24.2 ? "Seul a change : le sommet (3 ; 4,5) reste en place, la courbe se resserre autour de lui." : "Chaque réglage agit seul. Touche la courbe, son sommet ou le point violet pour essayer.");
      else if (A === 0) nt("Avec a = 0, a·f(x − h) vaut toujours 0 : il ne reste que k = " + nz1(K) + ".", "warn");
      else if (eau && vuj) nt(dh + "Le jet suit la courbe : il sort en x " + D.sg(Z[0], 2).trim() + " " + D.nz(Z[0], 2) + " et retombe en x " + D.sg(Z[1], 2).trim() + " " + D.nz(Z[1], 2) + ".", "ok");
      else if (eau) nt(dh + "Pas de jet ici : il faut une parabole tournée vers le bas (a < 0) et un sommet au-dessus de l'eau (k > 0).");
      else nt(dh + "Le point (0 ; 0) du repère est envoyé en " + pH + ", et un pas à droite la courbe est " + (A > 0 ? "plus haut" : "plus bas") + " de " + nz1(Math.abs(A)) + (f === "inv" ? ". Les deux branches s'approchent des droites x = " + nz1(H) + " et y = " + nz1(K) + " sans les toucher." : "."));
    }
    drive(0); k.draw(function(){ st.wake = 5; render(); });
    k.loop(function(){ var dt = tick(); st.T += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } var jt = st.f === "sq" && st.a < 0 && st.k > 0; if (demo.on || jt || (st.wake -= dt) > 0) render(); }).play();
  }
});
})();
/* </v8 m4-c01-transformations> */

/* ---------- lecture de graphe ---------- */
var LG = {
  cub:{n:"Cubique", f:function(x){return (x+2)*(x-1)*(x-3)/4;}, x0:-3.5,x1:4, y0:-12,y1:8, z:"−2 ; 1 ; 3"},
  abs:{n:"Valeur absolue", f:function(x){return Math.abs(x-1)-2;}, x0:-4,x1:6, y0:-4,y1:5, z:"−1 ; 3"},
  par:{n:"Parabole", f:function(x){return -0.5*(x+1)*(x+1)+4;}, x0:-6,x1:4, y0:-8,y1:5, z:"−1 − √8 ≈ −3,83 ; −1 + √8 ≈ 1,83"}
};
SFA.sim({
  id:"m4-c01-lecture", ch:"c01", tag:"Classique",
  titre:"Lire un graphe : un point qui se promène",
  resume:"Déplace un point sur la courbe : coordonnées, signe, croissance et extremum se lisent en direct. Puis relève les défis.",
  but:"Fais glisser le point sur la courbe (souris, doigt ou curseur x). La courbe se colore : vert là où f(x) > 0, rouge là où f(x) < 0. Relève ensuite les défis de lecture.",
  aRetenir:"Les zéros sont les abscisses où la courbe coupe l'axe des x. Le signe de f se lit sur la hauteur de la courbe. La fonction est croissante là où la courbe monte quand x augmente.",
  piege:"« Croissante » ne veut pas dire « positive » : une fonction peut monter tout en restant négative. Et f(x) = 0 (zéros) n'est pas f(0) (ordonnée à l'origine).",
  build:function(k,S){
    var M=window.M4, c=k.canvas(0,{ratio:.72});
    var sel=k.select("Courbe",[["cub","Cubique"],["abs","Valeur absolue"],["par","Parabole"]],"cub",function(){
      var L=LG[sel.value]; xs.el.min=L.x0; xs.el.max=L.x1; xs.set(Math.round((L.x0+L.x1)/2*10)/10); chal=-1; msg=""; });
    var xs=k.slider("x",-3.5,4,0.1,-1,"");
    var ro=k.readouts(["Point (x ; f(x))","Signe de f(x)","Variation en ce point","Zéros de f"]);
    var CH=[
      {t:"Place le point sur un zéro de f.", ok:function(x,y){ return Math.abs(y)<0.15; }},
      {t:"Trouve un point où f est positive ET décroissante.", ok:function(x,y,s){ return y>0.3&&s<-0.3; }},
      {t:"Trouve un point où f est négative ET croissante.", ok:function(x,y,s){ return y<-0.3&&s>0.3; }},
      {t:"Place le point sur un extremum (le plus haut ou le plus bas d'un « creux » ou d'une « bosse »).", ok:function(x,y,s,L){ return L.ex.some(function(e){ return Math.abs(e-x)<0.21; }); }}
    ];
    var chal=-1, msg="", score=0, ax=null, done={};
    var nt=k.note("Déplace le point, ou lance un défi.","");
    k.button("Défi suivant",function(){ chal=(chal+1)%CH.length; msg=""; },true);
    k.button("Libre",function(){ chal=-1; msg=""; });
    function extrema(L){ var r=[], f=L.f, h=0.01, p=null; for(var x=L.x0+h; x<L.x1; x+=h){ var s=f(x+h)-f(x), q=f(x)-f(x-h); if(q*s<0) r.push(x); }
      return r; }
    for(var key in LG){ LG[key].ex=extrema(LG[key]); }
    M.grab(c,function(){ if(!ax) return []; var L=LG[sel.value], x=Math.max(L.x0,Math.min(L.x1,xs.value)); return [{id:"p",x:ax.X(x),y:ax.Y(L.f(x)),r:9999}]; },
      function(id,px){ var L=LG[sel.value]; xs.set(Math.max(L.x0,Math.min(L.x1,Math.round(ax.ix(px)*10)/10))); k.redraw(); });
    k.draw(function(){
      var L=LG[sel.value], f=L.f, x=Math.max(L.x0,Math.min(L.x1,xs.value));
      c.clear();
      ax=S.draw.axes(c,{x0:L.x0,x1:L.x1,y0:L.y0,y1:L.y1,xl:"x",yl:"y"});
      /* aires colorées selon le signe */
      var N=240, a=L.x0, i, pos=f(a+0.0001)>0, st=a;
      for(i=1;i<=N;i++){ var xx=L.x0+(L.x1-L.x0)*i/N, pp=f(xx)>0;
        if(pp!==pos||i===N){ S.draw.area(c,ax,f,st,xx,pos?P.green:P.red,.16,0); st=xx; pos=pp; } }
      /* zéros */
      var zs=[]; for(i=0;i<N;i++){ var x1=L.x0+(L.x1-L.x0)*i/N, x2=L.x0+(L.x1-L.x0)*(i+1)/N; if(f(x1)*f(x2)<0){ var lo=x1,hi=x2; for(var j=0;j<40;j++){ var md=(lo+hi)/2; if(f(lo)*f(md)<=0) hi=md; else lo=md; } zs.push((lo+hi)/2); } }
      S.draw.fn(c,ax,f,P.acc,3.2);
      zs.forEach(function(z){ S.draw.dot(c,ax.X(z),ax.Y(0),5,P.ink); M.lab(c,S.fmt(z,2),ax.X(z),ax.Y(0)+(f(z+0.3)>f(z-0.3)?-15:15),P.ink,{size:10.5}); });
      L.ex.forEach(function(e){ S.draw.dot(c,ax.X(e),ax.Y(f(e)),4,P.violet); });
      var y=f(x), px=ax.X(x), py=ax.Y(y), col = y>1e-9?P.green:(y<-1e-9?P.red:P.amber);
      S.draw.line(c,px,ax.Y(0),px,py,col,2,[4,3]);
      S.draw.line(c,ax.L,py,px,py,P.grey,1,[3,3]);
      var e=0.02, s=(f(x+e)-f(x-e))/(2*e);
      var len=Math.min(60,c.W*.12), ang=Math.atan2(-(ax.Y(f(x+0.5))-ax.Y(f(x-0.5))),(ax.X(x+0.5)-ax.X(x-0.5)));
      S.draw.arrow(c,px-Math.cos(ang)*len*.6,py+Math.sin(ang)*len*.6,px+Math.cos(ang)*len,py-Math.sin(ang)*len,P.amber,2.4);
      M.handle(c,px,py,col,7.5);
      M.lab(c,"f("+S.fmt(x,1)+") = "+S.fmt(y,2),Math.max(60,Math.min(c.W-60,px)),py+(py>ax.T+40?-26:26),col,{size:11.5});
      var t = Math.abs(s)<0.05 ? "extremum ou palier" : (s>0?"croissante ↗":"décroissante ↘");
      var z=Math.abs(y)<1e-9;
      ro.set(0,"("+S.fmt(x,1)+" ; "+S.fmt(y,2)+")");
      ro.set(1, z ? "f(x) = 0 : un zéro" : (y>0?"f(x) > 0":"f(x) < 0"));
      ro.set(2,t);
      ro.set(3,L.z);
      if(chal>=0){ var good=CH[chal].ok(x,y,s,L);
        nt.set("Défi "+(chal+1)+"/4 — "+CH[chal].t+(good?"  ✓ Réussi ! Clique « Défi suivant ».":""), good?"ok":"warn"); }
      else nt.set("Mode libre : colorie la courbe en vert/rouge, repère les zéros (points noirs) et les extremums (points violets).","");
    });
  }
});

/* ---------- parité ---------- */
var PA = {
  sq:{n:"x²", f:function(x){return x*x;}},
  cu:{n:"x³", f:function(x){return x*x*x;}},
  mix:{n:"x² + x", f:function(x){return x*x+x;}},
  ab:{n:"|x|", f:function(x){return Math.abs(x);}},
  cx:{n:"x³ − 3x", f:function(x){return x*x*x-3*x;}},
  q4:{n:"x⁴ − 3x² + 1", f:function(x){return x*x*x*x-3*x*x+1;}},
  inv:{n:"1/x", f:function(x){return 1/x;}},
  sh:{n:"x² + 2", f:function(x){return x*x+2;}},
  sx:{n:"(x − 1)²", f:function(x){return (x-1)*(x-1);}}
};
SFA.sim({
  id:"m4-c01-parite", ch:"c01", tag:"Symétries",
  titre:"Pair, impair ou ni l'un ni l'autre ?",
  resume:"Compare f(a) et f(−a), puis regarde la courbe se refléter par rapport à l'axe y ou à l'origine.",
  but:"Choisis une fonction et fais glisser le point a sur la courbe. Compare f(a) et f(−a). Active les symétries : la courbe pointillée se superpose-t-elle à la courbe pleine ?",
  aRetenir:"f est paire si f(−x) = f(x) pour tout x (courbe symétrique par rapport à l'axe y). f est impaire si f(−x) = −f(x) (symétrique par rapport à l'origine).",
  piege:"Un seul x qui « marche » ne prouve rien : il faut f(−x) = f(x) (ou −f(x)) pour TOUS les x du domaine. Et la plupart des fonctions ne sont ni paires ni impaires.",
  build:function(k,S){
    var M=window.M4, c=k.canvas(0,{ratio:.75});
    var sel=k.select("Fonction",Object.keys(PA).map(function(i){return [i,"f(x) = "+PA[i].n];}),"cx");
    var av=k.slider("a",0.2,3,0.1,1.5,"");
    var t1=k.toggle("Miroir par rapport à l'axe y : courbe de f(−x) (orange)",true);
    var t2=k.toggle("Symétrie par rapport à l'origine : courbe de −f(−x) (vert)",false);
    var ro=k.readouts(["f(a)","f(−a)","−f(a)","Verdict"]);
    var ax=null;
    M.grab(c,function(){ return ax?[{id:"a",x:ax.X(av.value),y:ax.Y(0),r:9999}]:[]; },
      function(id,px){ av.set(M.clamp(Math.round(ax.ix(px)*10)/10,0.2,3)); k.redraw(); });
    k.draw(function(){
      var f=PA[sel.value].f, a=av.value, ctx=c.ctx;
      c.clear();
      ax=S.draw.axes(c,{x0:-4,x1:4,y0:-6,y1:6,xl:"x",yl:"y",stepX:1,stepY:2});
      var even=true,odd=true;
      for(var x=0.25;x<=4;x+=0.25){ if(Math.abs(f(x)-f(-x))>1e-9) even=false; if(Math.abs(f(x)+f(-x))>1e-9) odd=false; }
      if(t1.value) S.draw.fn(c,ax,function(x){return f(-x);},P.amber,2.4,[6,4]);
      if(t2.value) S.draw.fn(c,ax,function(x){return -f(-x);},P.green,2.4,[2,4]);
      S.draw.fn(c,ax,f,P.acc,3.4);
      var fa=f(a), fm=f(-a), ok=function(v){ return Math.abs(v)<=6; };
      /* guide a / −a */
      [[a,P.acc],[-a,P.red]].forEach(function(q){ var v=f(q[0]); S.draw.line(c,ax.X(q[0]),ax.Y(0),ax.X(q[0]),ax.Y(Math.max(-6,Math.min(6,v))),q[1],1.6,[4,3]); });
      if(ok(fa)&&ok(fm)&&Math.abs(fa-fm)>1e-9) S.draw.line(c,ax.X(-a),ax.Y(fm),ax.X(a),ax.Y(fa),P.grey,1.2,[2,4]);
      if(ok(fa)){ S.draw.dot(c,ax.X(a),ax.Y(fa),6.5,P.acc); M.lab(c,"f(a) = "+S.fmt(fa,2),ax.X(a)+(a>2?-46:46),ax.Y(fa)-14,P.acc,{size:10.5}); }
      if(ok(fm)){ S.draw.dot(c,ax.X(-a),ax.Y(fm),6.5,P.red); M.lab(c,"f(−a) = "+S.fmt(fm,2),ax.X(-a)+(a>2?46:-46),ax.Y(fm)+(Math.abs(fa-fm)<0.4?14:-14),P.red,{size:10.5}); }
      M.handle(c,ax.X(a),ax.Y(0),P.acc,6); S.draw.dot(c,ax.X(-a),ax.Y(0),4.5,P.red);
      M.lab(c,"a",ax.X(a),ax.Y(0)+16,P.acc,{size:10.5}); M.lab(c,"−a",ax.X(-a),ax.Y(0)+16,P.red,{size:10.5});
      var v=even?"paire":(odd?"impaire":"ni paire ni impaire"), vc=even?P.green:(odd?P.violet:P.red);
      S.draw.panel(c,ax.L+8,ax.T+8,138,28,{shadow:false});
      S.draw.text(c,"f est "+v,ax.L+77,ax.T+22,{size:12.5,weight:800,color:vc,align:"center"});
      ro.set(0,S.fmt(fa,2)); ro.set(1,S.fmt(fm,2)); ro.set(2,S.fmt(-fa,2));
      ro.set(3, v+(Math.abs(fa-fm)<1e-9&&!even?" (f(a) = f(−a) ici par hasard !)":""));
    });
  }
});

/* ---------- résolution graphique ---------- */
/* <v8 m4-c01-resolution> */
(function(){
var D = SFA.LX8;
/* refonte vague 8 (31/12/2026) : un ballon (courbe de f) franchit un câble tendu entre deux poteaux (droite de g) ; les croisements donnent f(x) = g(x), la bande verte au sol donne f(x) > g(x) ; le câble se règle à la main */
var XF = 10, YF = 7, fB = function(x){ return -0.2 * x * x + 2 * x; }, nz = function(v, d){ return D.nz(v, d == null ? 2 : d); };
var affine = function(m, p){ var s = Math.abs(m) < 1e-9 ? "" : (Math.abs(m - 1) < 1e-9 ? "x" : nz(m) + "x"); return !s ? nz(p) : p === 0 ? s : s + " + " + nz(p); };
SFA.sim({
  id: "m4-c01-resolution", ch: "c01", tag: "Graphique",
  titre: "Résoudre f(x) = g(x) et f(x) > g(x) sur le graphique",
  resume: "Un ballon passe par-dessus un câble : il le croise en x = 1 et en x = 8. Entre les deux, f(x) > g(x).",
  but: "Le ballon suit la courbe de f, le câble tendu entre les deux poteaux est la droite de g. Glisse le haut des poteaux pour régler le câble, glisse le ballon, et cherche un câble qui donne une seule solution, puis aucune.",
  aRetenir: "Résoudre f(x) = g(x) : lire les abscisses des points d'intersection. Résoudre f(x) > g(x) : lire les x pour lesquels la courbe de f est au-dessus de celle de g.",
  piege: "La solution est l'abscisse du point d'intersection (x = 1), pas son ordonnée (1,8). Et selon la droite, il y a 0, 1 ou 2 solutions.",
  build: function(k, S){
    var VH = 602, c = k.canvas(VH, {studio: true}), V = D.view(c, VH), tick = D.clock(), G = {}, TF = 28, CF = D.BLUE, CG = D.OTX;
    var st = {p: 1.6, q: 3.6, x: 0, T: 0, wake: 5, drag: null, vol: false}, SL = {};
    function curseur(z, lab, mx, stp, v, u){ SL[z] = k.slider(lab, 0, mx, stp, v, u, function(w){ stop(); st[z] = w; if (z === "x") st.vol = false; }); }
    curseur("p", "Poteau de gauche, à x = 0", YF, 0.2, 1.6, "m"); curseur("q", "Poteau de droite, à x = 10", YF, 0.2, 3.6, "m"); curseur("x", "Position x du ballon", XF, 0.1, 0, "m");
    k.button("Lancer le ballon", function(){ stop(); st.x = 0; st.vol = true; }, true); k.button("Câble au sol : f(x) = 0", function(){ stop(); st.p = st.q = 0; st.x = 0; st.vol = true; sync(); });
    var demo = D.demo(k, function(){ drive(0); }), ro = k.readouts(["Équation f(x) = g(x)", "Solutions", "f(x) > g(x) pour", "Hauteurs en ce moment"]), nt = D.note(k);
    function r2(v){ return Math.round(v * 5) / 5; }
    function sync(){ ["p", "q"].forEach(function(z){ var v = r2(st[z]); if (Math.abs(SL[z].value - v) > 1e-9) SL[z].set(v); }); SL.x.set(Math.round(st.x * 10) / 10); }
    function stop(){ if (demo.on){ st.p = r2(st.p); st.q = r2(st.q); sync(); } demo.stop(); }
    /* f(x) = g(x) : x² − (10 − 5m)x + 5p = 0 */
    function sol(){ var p = st.p, m = (st.q - p) / XF, s = (10 - 5 * m) / 2, d = s * s - 5 * p, R = d > 1e-7 ? [s - Math.sqrt(d), s + Math.sqrt(d)] : d > -1e-7 ? [s] : []; return {m: m, p: p, R: R}; }
    /* ---- démo : tout l'état se déduit du temps t ---- */
    function cle(t, K, e){ for (var i = 1; i < K.length; i++) if (t < K[i][0]){ var u = D.u(t, K[i - 1][0], K[i][0]); return D.lerp(K[i - 1][1], K[i][1], e ? D.ease(u) : u); } return K[K.length - 1][1]; }
    function drive(t){ st.vol = false; st.x = cle(t, [[0.5, 0], [2.2, 1], [4.1, 1], [6.9, 8], [8.5, 8], [9.2, 10], [12, 10], [12.01, 1], [15.1, 8], [15.2, 8], [15.21, 0], [16.6, 0], [18.5, 5], [20.6, 5], [21.6, 10], [22.4, 10], [22.41, 0], [22.9, 0], [25.4, 10]]);
      st.p = cle(t, [[15.2, 1.6], [16.4, 5], [21.8, 5], [22.7, 6]], 1); st.q = cle(t, [[15.2, 3.6], [16.4, 5], [21.8, 5], [22.7, 6]], 1); sync(); }
    function titre(t){ return D.titre(t, [[0, "Où croise-t-il le câble ?", ["le ballon suit la courbe de f, le câble est la droite de g", "ballon : courbe de f ; câble : droite de g"]], [2.2, [["x = 1 : même hauteur", D.GREEN]], ["f(1) = 1,8 et g(1) = 1,8 : une première solution", "f(1) = 1,8 et g(1) = 1,8"]],
      [4.1, "Il passe au-dessus", ["f(x) > g(x) : la bande verte s'allonge au sol"]], [6.9, [["x = 8 : même hauteur", D.GREEN]], ["f(8) = 3,2 et g(8) = 3,2 : une seconde solution", "f(8) = 3,2 et g(8) = 3,2"]],
      [9.2, [["Deux solutions : 1 et 8", D.GREEN]], ["l'équation f(x) = g(x) se lit sur l'axe des x"]], [12, [["f(x) > g(x) sur ]1 ; 8[", D.GREEN]], ["là où la courbe de f est au-dessus de la droite"]],
      [15.2, "Et si on monte le câble ?", ["les deux poteaux passent à 5 m"]], [18.5, [["Une seule solution : x = 5", CG]], ["le ballon frôle le câble au sommet : f(5) = 5"]],
      [21.8, "Encore un peu plus haut ?", ["les deux poteaux passent à 6 m"]], [24, [["Aucune solution", D.RED]], ["le ballon reste sous le câble : f(x) < g(x)"]]]); }
    /* ---- gestes : le haut des deux poteaux, le ballon, ou l'axe du sol ---- */
    c.pointer(function(type, e){ var p = V.pt(e), z = null; if (!G.X) return;
      if (type === "down" || type === "move"){ if (Math.hypot(p.x - G.X(st.x), p.y - G.Y(fB(st.x))) < 22) z = "x"; else if (Math.abs(p.x - G.X(0)) < 22 && Math.abs(p.y - G.Y(st.p)) < 24) z = "p"; else if (Math.abs(p.x - G.X(XF)) < 22 && Math.abs(p.y - G.Y(st.q)) < 24) z = "q"; else if (p.x > G.X(0) - 12 && p.x < G.X(XF) + 12 && p.y > G.t && p.y < G.b) z = "x"; }
      if (type === "move"){ c.cv.style.cursor = z === "x" ? "ew-resize" : z ? "ns-resize" : "default"; return; } if (type === "down" && z){ stop(); st.vol = false; st.drag = z; if (z !== "x") return; }
      if (type === "up"){ st.drag = null; k.redraw(); return; } if (!st.drag) return;
      if (st.drag === "x"){ var v = D.clamp(G.ix(p.x), 0, XF), b = Math.round(v * 10) / 10; sol().R.forEach(function(r){ if (Math.abs(r - v) < 0.12) b = r; }); st.x = b; } else st[st.drag] = D.clamp(r2(G.iy(p.y)), 0, YF); sync(); k.redraw(); });
    /* ---- ballon en volume : (x, y) = centre, r = rayon, a = rotation ---- */
    function ballon(ctx, x, y, r, a){ D.raw(ctx, function(){ ctx.save(); D.disc(ctx, x, y, r, D.rad(ctx, x - r * 0.35, y - r * 0.4, 0, r * 1.5, [[0, "#ffffff"], [0.55, "#dfe7f1"], [1, "#8ea2bd"]])); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.clip(); ctx.translate(x, y); ctx.rotate(a); ctx.fillStyle = "#1a5fa8"; function pent(cx, cy, s, o){ ctx.beginPath(); for (var i = 0; i < 5; i++) ctx.lineTo(cx + s * Math.cos(o + i * 1.2566), cy + s * Math.sin(o + i * 1.2566)); ctx.closePath(); ctx.fill(); } pent(0, 0, r * 0.38, -1.5708); ctx.strokeStyle = "rgba(26,95,168,.75)"; ctx.lineWidth = Math.max(1, r * 0.1); for (var i = 0; i < 5; i++){ var g = -1.5708 + i * 1.2566; ctx.beginPath(); ctx.moveTo(Math.cos(g) * r * 0.38, Math.sin(g) * r * 0.38); ctx.lineTo(Math.cos(g) * r * 0.8, Math.sin(g) * r * 0.8); ctx.stroke(); pent(Math.cos(g) * r * 1.02, Math.sin(g) * r * 1.02, r * 0.34, g); } ctx.restore(); ctx.strokeStyle = "#174a7d"; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.stroke(); }); }
    /* ---- image complète ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, s = sol(), R = s.R, n = R.length, i, x = st.x, xd = Math.round(x * 10) / 10; R.forEach(function(r){ if (Math.abs(r - x) < 0.004) xd = r; });
      var vf = fB(xd), vg = s.m * xd + s.p, ec = vf - vg, eg = Math.abs(ec) < 1e-6, gT = affine(Math.round(s.m * 100) / 100, Math.round(s.p * 10) / 10), eqT = "−0,2x² + 2x = " + gT, sR = R.map(function(r){ return "x" + D.sg(r, 2) + nz(r); }), ap = R.some(function(r){ return D.sg(r, 2) === " ≈ "; }), iT = n === 2 ? "]" + nz(R[0]) + " ; " + nz(R[1]) + "[" : "";
      if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2]); }
      else if (n === 2) D.head(ctx, W, [[sR[0] + " ou " + sR[1], D.GREEN]], [st.p === 0 && st.q === 0 ? "deux solutions : le ballon touche deux fois le sol" : "deux solutions : le ballon croise deux fois le câble"]);
      else if (n === 1) D.head(ctx, W, [["Une seule solution : " + sR[0], CG]], ["le ballon frôle le câble sans passer au-dessus"]);
      else D.head(ctx, W, [["Aucune solution", D.RED]], ["le ballon reste sous le câble : f(x) < g(x)"]);
      /* ---- la scène : le sol est l'axe des abscisses, le poteau de gauche l'axe des ordonnées ---- */
      var y0 = 90, hs = 362, gy = y0 + hs - 66, L = mob ? 44 : 52, RR = W - (mob ? 34 : 44), uy = (gy - y0 - 24) / YF, X = function(v){ return L + v / XF * (RR - L); }, Y = function(v){ return gy - v * uy; };
      G = {X: X, Y: Y, t: y0, b: y0 + hs, ix: function(q){ return (q - L) / (RR - L) * XF; }, iy: function(q){ return (gy - q) / uy; }}; D.card(ctx, 10, y0, W - 20, hs); ctx.save(); D.rr(ctx, 11, y0 + 1, W - 22, hs - 2, 12); ctx.clip();
      D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, 0, y0, 0, gy, dk ? [[0, "#16243a"], [1, "#20344f"]] : [[0, "#eaf2fa"], [1, "#fbfcfe"]]); ctx.fillRect(10, y0, W, hs); ctx.fillStyle = dk ? "#223d55" : "#dbe8e2"; ctx.beginPath(); ctx.moveTo(10, gy - 13); for (i = 0; i <= 40; i++) ctx.lineTo(10 + (W - 20) * i / 40, gy - 46 - 15 * Math.sin(i * 0.19 + 0.4) - 5 * Math.sin(i * 0.5)); ctx.lineTo(W, gy - 13); ctx.closePath(); ctx.fill();
        ctx.fillStyle = D.lin(ctx, 0, gy - 14, 0, gy + 18, dk ? [[0, "#2c5a4b"], [1, "#24493f"]] : [[0, "#a9d2b7"], [1, "#8fc3a3"]]); ctx.fillRect(10, gy - 14, W, 32); ctx.fillStyle = dk ? D.N.card : "#ffffff"; ctx.fillRect(10, gy + 18, W, 60); var gr = dk ? "rgba(150,180,230,.13)" : "rgba(19,35,58,.07)"; for (i = 1; i <= YF; i++) D.line(ctx, [[L, Y(i)], [RR, Y(i)]], gr, 1); for (i = 0; i <= XF; i++) D.line(ctx, [[X(i), Y(YF)], [X(i), gy]], gr, 1); });
      /* bande verte : les x où le ballon est au-dessus du câble */
      var bx1 = n === 2 ? R[0] : 0, bx2 = n === 2 ? (on && t < 9.2 ? Math.min(x, R[1]) : R[1]) : 0; if (on && t > 15.2) bx2 = 0; if (bx2 > bx1 + 0.01) D.raw(ctx, function(){ var cg = D.nt(ctx, D.GREEN); ctx.fillStyle = D.rgba(dk ? "#5fe0b4" : "#0f7a5c", 0.13); ctx.beginPath(); for (i = 0; i <= 40; i++){ var v = D.lerp(bx1, bx2, i / 40); ctx.lineTo(X(v), Y(fB(v))); } ctx.lineTo(X(bx2), Y(s.m * bx2 + s.p)); ctx.lineTo(X(bx1), Y(s.m * bx1 + s.p)); ctx.closePath(); ctx.fill(); ctx.fillStyle = cg; ctx.fillRect(X(bx1), gy - 4.5, X(bx2) - X(bx1), 9); });
      D.line(ctx, [[L - 6, gy], [RR + 14, gy]], D.INK, 1.6); for (i = 0; i <= XF; i++){ D.line(ctx, [[X(i), gy - 4], [X(i), gy + 4]], D.INK, 1.4); D.T(ctx, String(i), X(i), gy + 29, {s: 13, w: 700, c: D.MUT}); }
      for (i = 2; i <= 6; i += 2) D.T(ctx, String(i), L - (mob ? 11 : 13), Y(i), {s: 13, w: 700, c: D.MUT, a: "right", halo: true}); D.T(ctx, "y (m)", L + 14, y0 + 13, {s: 13, w: 800, c: D.INK, a: "left", halo: true}); D.T(ctx, "x (m)", W - 20, gy + 51, {s: 13, w: 800, c: D.INK, a: "right"});
      /* poteaux et câble */
      [[0, st.p], [XF, st.q]].forEach(function(z){ var px = X(z[0]), ty = Y(z[1]); D.raw(ctx, function(){ ctx.fillStyle = "rgba(15,27,45,.2)"; ctx.beginPath(); ctx.ellipse(px + 4, gy + 4, 13, 4, 0, 0, 6.2832); ctx.fill(); ctx.fillStyle = D.lin(ctx, px - 5, 0, px + 5, 0, dk ? [[0, "#6d7f9c"], [0.4, "#c4d0e2"], [1, "#56688a"]] : [[0, "#8a97aa"], [0.4, "#eef2f7"], [1, "#6a788d"]]); D.rr(ctx, px - 4.5, ty - 3, 9, gy + 5 - ty, 3); ctx.fill(); D.rr(ctx, px - 9, gy, 18, 6, 2); ctx.fillStyle = dk ? "#8fa1bf" : "#5c6b80"; ctx.fill(); }); });
      function courbe(a, b, col, w, dash){ var P = [], m = Math.max(2, Math.ceil((b - a) * 8)); for (i = 0; i <= m; i++){ var v = a + (b - a) * i / m; P.push([X(v), Y(fB(v))]); } D.line(ctx, P, col, w, dash); }
      courbe(0, XF, D.rgba(CF, 0.55), 2.4, [6, 6]); D.line(ctx, [[X(0), Y(st.p)], [X(XF), Y(st.q)]], CG, 4); if (!on) courbe(0, XF, CF, 3.4); else if (x > 0.02) courbe(0, x, CF, 4);
      /* nom des courbes */
      var xg = st.q >= 1.7 ? 9.35 : st.p >= 1.7 ? 0.65 : 5.6; D.T(ctx, "g", X(xg), Y(s.m * xg + s.p) - 14, {s: 18, w: 800, c: CG, halo: true}); var xf = 2.1, yf = Y(fB(xf)); D.T(ctx, "f", X(xf) - 15, yf - 10, {s: 18, w: 800, c: CF, halo: true});
      /* solutions : points d'intersection et leur abscisse au sol */
      var bas = gy - 27; R.forEach(function(r, j){ if (on && !(t > 9.2 && t < 15.2 || x >= r - 1e-6 && (t < 15.2 || t > 16.5))) return; var px = X(r), py = Y(fB(r)), col = n === 1 ? CG : D.GREEN; D.line(ctx, [[px, py], [px, gy]], col, 2, [5, 4]); D.raw(ctx, function(){ D.disc(ctx, px, gy, 6.5, dk ? "#0f1b2e" : "#ffffff"); D.disc(ctx, px, py, 9.5, dk ? "#0f1b2e" : "#ffffff"); }); D.disc(ctx, px, gy, 4.6, col); D.disc(ctx, px, py, 7, col);
        var w = D.tagW(ctx, sR[j], 14), g = n === 2 && j === 0 ? px - 8 - w > 16 : px + 8 + w > W - 14; D.tag(ctx, sR[j], g ? px - 8 : px + 8, bas, {s: 14, c: col, a: g ? "right" : "left"}); });
      /* le ballon : son ombre, sa position x, l'écart avec le câble */
      var px = X(x), py = Y(fB(x)), qy = Y(s.m * x + s.p), r = mob ? 13 : 15, haut = fB(x) - s.m * x - s.p; D.raw(ctx, function(){ ctx.fillStyle = "rgba(15,27,45,.28)"; ctx.beginPath(); ctx.ellipse(px, gy + 3, r * 0.9, 3.6, 0, 0, 6.2832); ctx.fill(); });
      if (Math.abs(haut) > 0.35 && x > 0.3 && x < 9.7){ var cc = haut > 0 ? D.GREEN : D.RED; D.line(ctx, [[px, py], [px, gy]], D.rgba("#7186a3", 0.8), 1.5, [4, 4]); D.arrow(ctx, px, qy, px, py + (haut > 0 ? r + 1 : -r - 1), cc, 3, 9); var te = nz(Math.abs(ec), 2) + " m", dl = px + 86 < W; if (Math.abs(haut) > 0.62 && (py + qy) / 2 < bas - 20) D.T(ctx, te, px + (dl ? 9 : -9), (py + qy) / 2 + (haut > 0 ? 4 : -4), {s: 14, w: 800, c: cc, a: dl ? "left" : "right", halo: true}); }
      ballon(ctx, px, py, r, x * 1.7); if (!on && !st.drag && !st.vol) D.appel(ctx, px, py, r + 1, CF, st.T);
      [[0, st.p], [XF, st.q]].forEach(function(z, j){ if (j === 0 && x < 0.3 && st.p < 0.5) return; D.dot(ctx, X(z[0]), Y(z[1]), CG, 7); if (!on && !st.drag) D.appel(ctx, X(z[0]), Y(z[1]), 8, CG, st.T + 0.5); });
      if ((!on || t > 12 && t < 15.2) && n === 2) D.tag(ctx, ap ? "f(x) > g(x) entre " + nz(R[0]) + " et " + nz(R[1]) : "f(x) > g(x) sur " + iT, mob ? 20 : W / 2, gy + 51, {s: mob ? 13 : 14, c: D.GREEN, a: mob ? "left" : "center"});
      ctx.restore();
      /* ---- les deux hauteurs, côte à côte ---- */
      var y1 = y0 + hs + 8, hb = VH - 10 - y1; D.card(ctx, 10, y1, W - 20, hb); D.eq(ctx, [["f(x) = g(x) : ", D.MUT], ["−0,2x^{2} + 2x", CF], [" = ", D.INK], [gT, CG]], 24, y1 + 23, {s: mob ? 16 : 19, a: "left", mx: W - 48});
      var x1 = mob ? 132 : 160, lx = W - 30 - x1; [["ballon", "f(", vf, CF], ["câble", "g(", vg, CG]].forEach(function(z, j){ var yy = y1 + 54 + j * 27, w = Math.max(3, z[2] / YF * lx), lab = z[1] + nz(xd) + ")" + (D.sg(xd, 2) === " ≈ " ? " ≈ " : D.sg(z[2], 2)) + nz(z[2]); D.T(ctx, lab, 24, yy, {s: mob ? 14 : 16, w: 800, c: z[3], a: "left"}); D.raw(ctx, function(){ var cn = D.nt(ctx, z[3]); D.rr(ctx, x1, yy - 9, lx, 18, 5); ctx.fillStyle = dk ? "rgba(130,160,210,.12)" : "rgba(19,35,58,.05)"; ctx.fill(); D.rr(ctx, x1, yy - 9, w, 18, 5); ctx.fillStyle = D.lin(ctx, 0, yy - 9, 0, yy + 9, [[0, D.shade(cn, 0.22)], [1, cn]]); ctx.fill(); }); var wt = D.tw(ctx, z[0], 13, 700), din = w > wt + 16; D.raw(ctx, function(){ D.T(ctx, z[0], din ? x1 + 8 : x1 + w + 7, yy + 0.5, {s: 13, w: 700, c: din ? (dk ? "#0f1b2e" : "#ffffff") : D.nt(ctx, z[3]), a: "left"}); }); });
      D.fit(ctx, eg ? ["même hauteur : f(x) = g(x), ce x est solution de l'équation", "f(x) = g(x) : ce x est solution"] : ec > 0 ? ["le ballon est au-dessus du câble : f(x) > g(x)", "ballon au-dessus : f(x) > g(x)"] : ["le ballon est sous le câble : f(x) < g(x)", "ballon en dessous : f(x) < g(x)"], 24, y1 + 114, W - 48, {s: mob ? 14 : 15, w: 800, c: eg ? D.GREEN : D.INK, a: "left"});
      V.end();
      /* ---- cases et note ---- */
      var ca = on && (t < 9.2 || t > 15.2 && t < 18.5 || t > 21.8 && t < 24), ci = on && (t < 12 || t > 15.2 && t < 18.5 || t > 21.8 && t < 24);
      ro.set(0, eqT); ro.set(1, ca ? "?" : n ? sR.join(" ou ") : "aucune"); ro.set(2, ci ? "?" : n === 2 ? (ap ? "x entre environ " + nz(R[0]) + " et " + nz(R[1]) : "x dans " + iT) : "aucun x"); ro.set(3, "ballon " + nz(vf) + " m ; câble " + nz(vg) + " m");
      if (on) nt(t < 9.2 ? "Trajectoire d'exemple : f(x) = −0,2x² + 2x, x et y en mètres. Le câble relie le haut des deux poteaux : g(x) = 0,2x + 1,6." : t < 15.2 ? "Vérification : f(1) = −0,2 + 2 = 1,8 et g(1) = 0,2 + 1,6 = 1,8. En x = 8, les deux valent 3,2." : t < 18.5 ? "Le nombre de croisements dépend de la droite. Combien en reste-t-il ?" : t < 21.8 ? "La droite touche la courbe en un seul point, le sommet : une seule solution, x = 5." : t < 24 ? "On monte encore le câble d'un mètre." : "Le sommet du ballon est à 5 m, le câble à 6 m : les deux courbes n'ont aucun point commun.");
      else if (st.p === 0 && st.q === 0) nt("Câble au sol : g(x) = 0. Le ballon touche le sol en deux points, x = 0 et x = 10 : ce sont les solutions de f(x) = 0.", "ok");
      else if (n === 2) nt("Deux points d'intersection, donc deux solutions" + (ap ? " (arrondies à 0,01 près)" : "") + ". La réponse est l'abscisse, lue sur l'axe des x, pas la hauteur du croisement.", "ok");
      else if (n === 1) nt("La droite touche la courbe en un seul point : une seule solution. Le ballon n'est jamais strictement au-dessus du câble.", "warn");
      else nt("La droite passe au-dessus de toute la courbe : aucune solution. Descends un poteau pour retrouver un croisement. En Première, un calcul (le discriminant) annonce ce nombre de solutions.", "warn");
    }
    drive(0); k.draw(function(){ st.wake = 5; render(); });
    k.loop(function(){ var dt = tick(); st.T += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else if (st.vol){ st.x += dt * 3; if (st.x >= XF){ st.x = XF; st.vol = false; } sync(); st.wake = 5; } if (demo.on || (st.wake -= dt) > 0) render(); }).play();
  }
});
})();
/* </v8 m4-c01-resolution> */

/* ---------- devine la fonction ---------- */
SFA.sim({
  id:"m4-c01-devine", ch:"c01", tag:"Défi",
  titre:"Devine la courbe cachée",
  resume:"Une courbe cachée (pointillés) : ajuste a, h, k pour la recouvrir parfaitement. Compte tes essais.",
  but:"Une courbe cible est tracée en pointillé orange. Choisis la bonne fonction de base, puis règle a, h, k (curseurs, ou fais glisser le point rouge = sommet). Objectif : écart nul, en un minimum d'essais.",
  aRetenir:"Méthode : repère d'abord le sommet ou le point de départ (h ; k), puis regarde si la courbe monte ou descend (signe de a), puis ajuste l'ouverture (valeur de a).",
  piege:"Si ta courbe est symétrique de la cible, tu as le mauvais signe de a ; si elle est décalée de l'autre côté, vérifie le signe de h dans f(x − h).",
  build:function(k,S){
    var M=window.M4, c=k.canvas(0,{ratio:.78});
    var T={f:"sq",a:2,h:1,k:-2};
    var fs=k.select("Fonction de base",[["sq","x²"],["ab","|x|"],["rt","√x"],["cu","x³"]],"sq");
    var a=k.slider("a",-3,3,0.5,1,"");
    var h=k.slider("h",-4,4,0.5,0,"");
    var kk=k.slider("k",-4,4,0.5,0,"");
    var ro=k.readouts(["Écart moyen","Statut","Niveau réussi"]);
    var nt=k.note("Règle les trois paramètres.","");
    var shown=false, won=0, solved=false, ax=null;
    function rnd(arr){return arr[Math.floor(Math.random()*arr.length)];}
    function neu(){ T={f:rnd(["sq","ab","rt","cu"]),a:rnd([-2,-1.5,-1,-0.5,0.5,1,1.5,2]),h:rnd([-3,-2,-1,0,1,2,3]),k:rnd([-3,-2,-1,0,1,2,3])}; shown=false; solved=false; }
    k.button("Nouvelle courbe",function(){neu();},true);
    k.button("Montrer la solution",function(){ shown=true; });
    var F={sq:function(u){return u*u;},ab:Math.abs,rt:function(u){return u<0?NaN:Math.sqrt(u);},cu:function(u){return u*u*u;}};
    neu();
    M.grab(c,function(){ return ax?[{id:"v",x:ax.X(h.value),y:ax.Y(kk.value),r:28}]:[]; },
      function(id,px,py){ h.set(M.clamp(Math.round(ax.ix(px)*2)/2,-4,4)); kk.set(M.clamp(Math.round(ax.iy(py)*2)/2,-4,4)); k.redraw(); });
    k.draw(function(){
      c.clear();
      ax=S.draw.axes(c,{x0:-8,x1:8,y0:-6.2,y1:6.2,xl:"x",yl:"y",stepX:2,stepY:2});
      var tg=function(x){return T.a*F[T.f](x-T.h)+T.k;}, mine=function(x){return a.value*F[fs.value](x-h.value)+kk.value;};
      var s=0,n=0;
      for(var x=-6;x<=6.001;x+=0.25){ var u=tg(x),v=mine(x); if(isNaN(u)&&isNaN(v))continue; if(isNaN(u)||isNaN(v)){s+=3;n++;continue;} s+=Math.min(3,Math.abs(u-v)); n++; }
      var err=s/n, ok = err<0.005;
      if(ok&&!solved&&!shown){ solved=true; won++; }
      S.draw.fn(c,ax,tg,ok?P.green:P.amber,4.5,[7,5]);
      S.draw.fn(c,ax,mine,P.acc,2.6);
      M.handle(c,ax.X(h.value),ax.Y(kk.value),P.red,7);
      /* jauge d'écart */
      var gw=Math.min(150,c.W*.34), gx=ax.R-gw-8, gy=ax.T+10, q=Math.max(0,Math.min(1,1-err/1.5));
      S.draw.panel(c,gx-8,gy-6,gw+16,34,{shadow:false});
      c.ctx.save(); c.ctx.fillStyle="#e3e7ed"; c.ctx.fillRect(gx,gy+14,gw,6); c.ctx.fillStyle=ok?P.green:(q>.7?P.amber:P.red); c.ctx.fillRect(gx,gy+14,gw*q,6); c.ctx.restore();
      S.draw.text(c,ok?"Recouvrement parfait":"Proximité de la cible",gx,gy+3,{size:10.5,weight:800,color:ok?P.green:P.grey,align:"left"});
      ro.set(0,S.fmt(err,2));
      ro.set(1, ok ? "Bravo !" : (err<0.5?"Presque":"Continue"));
      ro.set(2, won+" courbe"+(won>1?"s":""));
      if(shown){ nt.set("Solution : g(x) = "+S.fmt(T.a)+"·f("+(T.h===0?"x":T.h>0?"x − "+S.fmt(T.h):"x + "+S.fmt(-T.h))+")"+(T.k===0?"":T.k>0?" + "+S.fmt(T.k):" − "+S.fmt(-T.k))+" avec f(x) = "+({sq:"x²",ab:"|x|",rt:"√x",cu:"x³"})[T.f]+".","warn"); }
      else nt.set(ok?"Les deux courbes sont confondues : tu as trouvé a, h, k et la bonne fonction de base. Clique « Nouvelle courbe ».":"Astuce : fais glisser le point rouge sur le sommet / point de départ de la cible (h ; k), puis ajuste a.",ok?"ok":"");
    });
  }
});
})();
