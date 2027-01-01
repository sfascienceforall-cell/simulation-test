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
(function(){
var P = SFA.draw.palette;
function sgn(v,first){ var a=Math.abs(v); if(first) return (v<0?"−":""); return v<0?" − ":" + "; }
/* écrit un polynôme à partir de coefficients du plus haut degré au plus bas */
function poly(co){
  var n=co.length-1, s="", first=true;
  for(var i=0;i<=n;i++){
    var v=co[i], d=n-i; if(Math.abs(v)<1e-12) continue;
    var a=Math.abs(v), t;
    if(d===0) t=SFA.fmt(a);
    else { t=(a===1?"":SFA.fmt(a)) + "x" + (d===1?"":(d===2?"²":"³")); }
    s += sgn(v,first) + t; first=false;
  }
  return s||"0";
}
function sup(v){ return v; }

/* <v8 m4-c02-ruffini> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : le schéma se remplit nombre par nombre (on multiplie par r, on additionne), la division s'écrit dessous, et la courbe montre que le reste est P(r) */
var M = D.M, H = 620, nz = function(v){ return D.nz(v, 2); };
SFA.sim({
  id:"m4-c02-ruffini", ch:"c02", tag:"Classique",
  titre:"Le schéma de Horner (Ruffini) pas à pas",
  resume:"Diviser un polynôme par x − r en une ligne : on multiplie par r, on additionne. Le quotient et le reste apparaissent, et la courbe montre que le reste est P(r).",
  but:"Regarde le premier coefficient descendre, puis chaque nombre se multiplier par r et s'ajouter au suivant. Glisse ensuite le point orange sous la courbe pour changer r, et cherche les valeurs qui donnent un reste nul.",
  aRetenir:"Diviser P(x) par x − r : le reste vaut P(r). Si le reste est 0, x − r est un facteur de P et r est une racine. Les nombres de la ligne du bas, sauf le dernier, sont les coefficients du quotient. Ce schéma est un outil en plus : tu peux aussi trouver le quotient par identification des coefficients.",
  piege:"Pour diviser par x + 2, il faut prendre r = −2. Et n'oublie jamais un coefficient nul : x³ + 1 s'écrit 1 ; 0 ; 0 ; 1.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 28, T0 = 0, G = {}, drag = null, vu = false, wake = 5, p = 4, R = 1, ym = 10, dt = 0.05;
    var a3 = k.slider("coefficient de x³", 1, 3, 1, 1, "", neuf), a2 = k.slider("coefficient de x²", -6, 6, 1, -2, "", neuf), a1 = k.slider("coefficient de x", -6, 6, 1, -5, "", neuf), a0 = k.slider("terme constant", -9, 9, 1, 6, "", neuf);
    var r = k.slider("r (division par x − r)", -4, 4, 1, 1, "", neuf), st = k.slider("étape", 0, 4, 1, 4, "", stop);
    k.button("Animer", function(){ demo.stop(); lire(); st.set(4); p = 0; wake = 8; }, true);
    var demo = D.demo(k, function(){ a3.set(1); a2.set(-2); a1.set(-5); a0.set(6); drive(0); }), ro = k.readouts(["P(x)", "Quotient Q(x)", "Reste = P(r)"]), nt = D.note(k);
    function lire(){ R = +r.value; }
    function neuf(){ stop(); st.set(4); }
    function stop(){ if (demo.on){ p = Math.round(p); } demo.stop(); lire(); wake = 8; }
    /* ---- démo : tout l'état vient du temps ---- */
    function drive(t){ R = t >= 17.3 ? 2 : 1; p = t < 17.3 ? D.u(t, 3.5, 4.9) + D.u(t, 5.9, 8) + D.u(t, 8.3, 10.2) + D.u(t, 10.5, 12.4) : D.u(t, 17.6, 18) + D.u(t, 18, 18.7) + D.u(t, 18.7, 19.4) + D.u(t, 19.4, 20.1); if (t > 27.6) p = 4; r.set(R); st.set(Math.floor(p + 1e-9)); }
    var TI = [[0, "Comment diviser par *x* − 1 ?", null],
      [3.3, "On recopie le premier : 1", ["*r* = 1, car on divise par *x* − 1"]],
      [5.6, [["Fois "], ["1", "OR"], [", puis on additionne"]], ["le même geste, trois fois de suite"]],
      [12.5, [["Reste 0 : "], ["*x* − 1 est un facteur", "RO"]], ["le quotient se lit en bleu"]],
      [17, [["On essaie avec "], ["2", "OR"]], null],
      [20.2, [["Avec 2, "], ["il reste −4", "RO"]], ["c'est la hauteur de la courbe en *x* = 2"]],
      [23.8, "Une ligne de calcul suffit", ["le quotient en bleu, le reste en rouge"]]];
    /* ---- gestes : le point orange sous la courbe change r ; une tape sur le schéma avance d'une étape ---- */
    c.pointer(function(type, q){ var z = V.pt(q), A = G.A; if (!A) return; wake = 8; var g = z.y > A.T - 10, s = z.y > G.y0 && z.y < G.y1;
      if (type === "move"){ c.cv.style.cursor = g ? "ew-resize" : s ? "pointer" : "default"; return; } if (type === "down"){ drag = g ? "r" : null; if (s){ stop(); var n = (Math.floor(p + 1e-9) + 1) % 5; st.set(n); p = Math.max(0, n - 1); return; } }
      if (drag && (type === "drag" || type === "down")){ var v = D.clamp(Math.round(A.ix(z.x)), -4, 4); stop(); st.set(4); p = 4; r.set(v); vu = true; lire(); } if (type === "up") drag = null; });
    /* ---- écritures ---- */
    function sg(z){ return z < 0 ? " − " : " + "; }
    function poly(L){ var n = L.length - 1, t = ""; L.forEach(function(v, i){ var e = n - i; if (!v) return; t += (t ? sg(v) : v < 0 ? "−" : "") + (Math.abs(v) === 1 && e ? "" : nz(Math.abs(v))) + (e ? "*x*" + (e > 1 ? "^{" + e + "}" : "") : ""); }); return t || "0"; }
    function fac(R){ return R ? "*x*" + (R > 0 ? " − " : " + ") + nz(Math.abs(R)) : "*x*"; }
    function plat(t){ return t.replace(/\*/g, "").replace("^{2}", "²").replace("^{3}", "³"); }
    function par(z){ return z < 0 ? "(" + nz(z) + ")" : nz(z); }
    /* ---- dessin ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), on = demo.on, t = demo.t, ti = D.titre(t, TI), mob = W < 420, co = [+a3.value, +a2.value, +a1.value, +a0.value], s = [co[0]], pr = [0], j, i; for (j = 1; j < 4; j++){ pr[j] = R * s[j - 1]; s[j] = co[j] + pr[j]; } var re = s[3], fini = p >= 3.999, fx = function(x){ return ((co[0] * x + co[1]) * x + co[2]) * x + co[3]; }, al = on ? 1 - D.u(t, 27.7, 28) : 1, kp = Math.floor(p + 1e-9);
      M.page(ctx, W, H); if (on) M.head(ctx, W, ti[1], ti[2], D.u(t, ti[0] - 0.05, ti[0] + 0.25)); else if (!fini) M.head(ctx, W, ["On recopie le premier : " + nz(co[0]), [["Fois "], [nz(R), "OR"], [", puis on additionne"]]][p < 1 ? 0 : 1], ["tape sur le schéma pour avancer d'une étape", "tape pour avancer"]); else M.head(ctx, W, re === 0 ? [["Reste 0 : "], [fac(R) + " est un facteur", "RO"]] : [["Il reste "], [nz(re), "RO"]], re === 0 ? ["et " + nz(R) + " est une racine : *P*(" + nz(R) + ") = 0"] : ["*P*(" + nz(R) + ") = " + nz(re) + " : " + nz(R) + " n'est pas une racine"]);
      ctx.save(); ctx.globalAlpha *= al;
      M.eq(ctx, ["*P*(*x*) = " + poly(co)], W / 2, 106, {s:mob ? 26 : 31, mx:W - 36});
      /* le schéma */
      var L = mob ? 84 : 118, Rr = W - 22, cw = (Rr - L) / 4, X = function(j){ return L + cw * (j + 0.5); }, yh = 142, y1 = 172, y2 = 224, yl = 252, y3 = 288, N = mob ? 26 : 31, e = D.ease; G.y0 = 130; G.y1 = 320;
      ["*x*^{3}", "*x*^{2}", "*x*", "1"].forEach(function(h, j){ M.T(ctx, h, X(j), yh, {s:15, c:"GR", a:"center"}); });
      M.line(ctx, [[L - 4, yh + 2], [L - 4, y3 + 20]], "EN", 1.8); M.line(ctx, [[18, yl], [Rr, yl]], "EN", 1.8); M.line(ctx, [[X(3) - cw / 2, yh + 2], [X(3) - cw / 2, y3 + 20]], "CL", 1.5);
      M.T(ctx, "*r* = " + nz(R), (18 + L - 4) / 2, y2, {s:N - 3, c:"OR", a:"center", mx:L - 32});
      co.forEach(function(v, j){ M.T(ctx, nz(v), X(j), y1, {s:N, a:"center"}); });
      for (j = 1; j < 4; j++){ var u = D.clamp(p - j, 0, 1), ua = e(D.u(u, 0, 0.38)), ax = X(j - 1) + (mob ? 13 : 17), ay = y3 - 13, bx = X(j) - (mob ? 21 : 26), by = y2 + 11, act = u > 0 && u < 1; if (ua <= 0) continue;
        M.fl(ctx, ax, ay, D.lerp(ax, bx, ua), D.lerp(ay, by, ua), act ? "OR" : M.pale(ctx, "OR", 0.45), act ? 2.2 : 1.5, 8);
        if (act) M.T(ctx, "× " + par(R), (ax + bx) / 2 - 4, y3 + 24, {s:mob ? 17 : 19, c:"OR", a:"center"});
        if (u > 0.3){ ctx.save(); ctx.globalAlpha *= D.u(u, 0.3, 0.42); M.T(ctx, (pr[j] < 0 ? "−" : pr[j] ? "+" : "") + nz(Math.abs(pr[j])), X(j), y2, {s:N - 2, c:"OR", a:"center"}); ctx.restore(); } }
      s.forEach(function(v, j){ var u = j ? D.u(p - j, 0.58, 0.95) : D.clamp(p, 0, 1); if (u <= 0) return; ctx.save(); ctx.globalAlpha *= Math.min(1, u * 2.5); var q = e(u), y = D.lerp(j ? yl + 8 : y1 + 18, y3, q); if (!j) M.line(ctx, [[X(0), y1 + 18], [X(0), y - 16]], M.pale(ctx, "BL", 0.5), 1.5, [3, 4]); if (j === 3 && u >= 1) (function(w){ D.raw(ctx, function(){ ctx.strokeStyle = M.col(ctx, "RO"); ctx.lineWidth = 2; D.rr(ctx, X(3) - w / 2, y3 - 20, w, 40, 20); ctx.stroke(); }); })(Math.max(40, M.w(ctx, nz(v), N + 2, "b") + 20)); M.T(ctx, nz(v), X(j), y, {s:N + 2, st:"b", c:j === 3 ? "RO" : "BL", a:"center"}); ctx.restore(); });
      /* ce que veulent dire les nombres du bas */
      var ok = fini && (!on || t > 12.5), oa = on ? t < 17.3 ? D.u(t, 12.5, 13) : D.u(t, 20.2, 20.6) : 1; if (ok){ ctx.save(); ctx.globalAlpha *= oa; M.T(ctx, "quotient", X(1), y3 + 29, {s:16, st:"i", c:"BL", a:"center"}); M.T(ctx, "reste", X(3), y3 + 32, {s:16, st:"i", c:"RO", a:"center"}); ctx.restore(); }
      /* la division écrite */
      var Q = poly(s.slice(0, 3)), ec = ["*P*(*x*) = ", R ? {p:[fac(R)]} : "*x*", {p:ok ? [[Q, "BL"]] : ["  ?  "]}]; if (!ok) ec.push(" + ?"); else if (re) ec.push([sg(re) + nz(Math.abs(re)), "RO"]); ctx.save(); if (ok) ctx.globalAlpha *= 0.3 + 0.7 * oa; M.eq(ctx, ec, W / 2, 356, {s:mob ? 25 : 31, mx:W - 36, c:ok ? "EN" : "GR"}); ctx.restore();
      /* la courbe : le reste est la hauteur de la courbe en x = r */
      var cible = Math.max(10, Math.abs(re) * 1.45), T = 402, B = H - 48; ym += (cible - ym) * (on || drag ? Math.min(1, dt * 7) : Math.min(1, dt * 7)); if (Math.abs(ym - cible) < 0.05) ym = cible; var pas = D.nice(ym / 2.01), gy = []; for (i = -Math.floor(ym / pas); i * pas <= ym; i++) gy.push([i * pas, i && Math.abs(i * pas) < ym * 0.96 && !(R > -2 && R < 1 && re && Math.abs(i * pas - re * 1.1) * (B - T) / 2 / ym < 26) ? D.fx(i * pas, 0) : null]);
      /* pente à l'écran au point r : les étiquettes vont du côté libre */
      var uy = (B - T) / 2 / ym, ux = (W - 60) / 9.2, pe = (fx(R + 0.02) - fx(R - 0.02)) / 0.04 * uy / ux, mo = pe >= 0 ? 1 : -1, hr = Math.abs(re) * uy, sr = re < 0 ? -1 : 1, lr = M.w(ctx, nz(R), 18, "b"), rx = hr < 42 ? sr * mo * (lr / 2 + 9) : 0;
      var A = G.A = M.axes(ctx, {L:26, R:W - 34, T:T, B:B, x0:-4.6, x1:4.6, y0:-ym, y1:ym, quad:true, xt:[-4, -3, -2, -1, 1, 2, 3, 4].map(function(z){ var v = fx(z); return [z, z === R || Math.abs(v) * uy < 30 && v < ym * 0.06 ? null : D.fx(z, 0)]; }), yt:gy, nx:"*x*", ny:"*P*(*x*)"});
      var ut = on ? e(D.u(t, 0.2, 2.8)) : 1, xt = -3.2 + 7.8 * ut; M.courbe(ctx, fx, A, -4.6, xt, "EN", 2.6, null, 260); if (ut < 1 && Math.abs(fx(xt)) < ym) M.pt(ctx, A.X(xt), A.Y(fx(xt)), "EN", 5); var xr = A.X(R), yr = D.clamp(A.Y(re), T, B), y00 = A.Y(0), lp = nz(re), wp = M.w(ctx, lp, 20, "b"), px = D.clamp(xr - mo * (re < 0 ? -1 : 1) * (wp / 2 + 7) * D.clamp(Math.abs(pe) / 0.9, 0, 1), 20 + wp / 2, W - 14 - wp / 2), py = yr + (re < 0 ? 20 : -20);
      if (ok){ ctx.save(); ctx.globalAlpha *= oa; if (re) M.fl(ctx, xr, y00, xr, yr, "RO", 3, 11); M.pt(ctx, xr, yr, "RO", 6.5); if (re) M.T(ctx, lp, px, D.clamp(py, T + 10, B - 8), {s:20, st:"b", c:"RO", a:"center"}); ctx.restore(); }
      if (!ok || re || !on){ if (on) M.pt(ctx, xr, y00, "OR", 6); else M.poi(ctx, xr, y00, "OR", 8, vu ? null : T0); } M.T(ctx, nz(R), D.clamp(xr + rx, 8 + lr / 2, W - 8 - lr / 2), y00 + (re < 0 ? -20 : 20), {s:18, st:"b", c:"OR", a:"center"});
      ctx.restore(); M.leg(ctx, W, H - 20, [["*r* : on divise par *x* − *r*", "OR"], ["quotient", "BL"], ["reste", "RO"]], mob ? 14.5 : 16.5); V.end();
      /* cases et note */
      ro.set(0, plat(poly(co))); ro.set(1, ok ? plat(Q) : "?"); ro.set(2, ok ? nz(re) : "?"); var d1 = R ? "(" + plat(fac(R)) + ")" : "x";
      nt(!ok ? "À chaque colonne : le nombre du bas × " + par(R) + ", puis on additionne avec le coefficient au-dessus." : re === 0 ? "Reste 0 : P(x) = " + d1 + "(" + plat(Q) + "), donc " + nz(R) + " est une racine de P." : "P(x) = " + d1 + "(" + plat(Q) + ")" + sg(re) + nz(Math.abs(re)) + " : en x = " + nz(R) + ", le produit s'annule et il ne reste que P(" + nz(R) + ") = " + nz(re) + ".", ok && re === 0 ? "ok" : ""); }
    drive(0); k.draw(function(){ if (!demo.on) lire(); wake = 3; render(); });
    k.loop(function(){ dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); render(); } else { var g = +st.value; if (p < g) p = Math.min(g, p + dt / 1.5); else if (p > g) p = g; if ((wake -= dt) > 0 || drag || !vu || p !== g) render(); } }).play();
  }
});
})();
/* </v8 m4-c02-ruffini> */

/* ---------- racine carrée et aire ---------- */
function simp(n){ var out=1,rest=n; for(var f=2;f*f<=rest;f++){ while(rest%(f*f)===0){ rest/=f*f; out*=f; } } return [out,rest]; }
SFA.sim({
  id:"m4-c02-racine-aire", ch:"c02", tag:"Manipuler",
  titre:"Racine carrée = côté d'un carré",
  resume:"L'aire d'un carré grandit : son côté √A, sa forme simplifiée et la meilleure fraction pour l'approcher.",
  but:"Choisis l'aire A (curseur, ou tire le coin du carré). Observe le côté √A, sa forme simplifiée a√b, puis cherche une fraction p/q proche de √A en augmentant q : la règle du bas zoome entre deux entiers.",
  aRetenir:"√A est le côté d'un carré d'aire A. On simplifie en sortant les carrés parfaits : √72 = √(36×2) = 6√2. Si A n'est pas un carré parfait, √A est irrationnel : aucune fraction n'a un carré égal à A.",
  piege:"√(a + b) n'est pas √a + √b : √(9 + 16) = 5, alors que √9 + √16 = 7.",
  build:function(k,S){
    var M=window.M4, P=S.draw.palette, F=S.fmt;
    var c=k.canvas(0,{ratio:.85});
    var A=k.slider("Aire A du carré",1,100,1,72,"u²");
    var q=k.slider("Dénominateur q de la fraction p/q",1,30,1,7,"");
    var ro=k.readouts(["Côté √A","Forme simplifiée","Meilleure fraction p/q","(p/q)² comparé à A"]);
    var nt=k.note("","");
    var geo={};
    M.grab(c,function(){ return geo.u?[{id:"k",x:geo.ox+geo.s*geo.u,y:geo.oy+(10-geo.s)*geo.u,r:28}]:[]; },
      function(id,px,py){ var s=Math.max((px-geo.ox)/geo.u,(geo.oy+10*geo.u-py)/geo.u); A.set(M.clamp(Math.round(s*s),1,100)); k.redraw(); });
    k.draw(function(){
      M.adapt(c,1.02,.85,520);
      var a=A.value, s=Math.sqrt(a), sp=simp(a), Q=q.value, p=Math.round(s*Q), W=c.W,H=c.H, ctx=c.ctx; c.clear();
      var stripH=104, u=Math.min((W-24)/10,(H-stripH-20)/10), ox=(W-u*10)/2, oy=12;
      geo={u:u,ox:ox,oy:oy,s:s};
      /* grille 10 × 10 */
      for(var i=0;i<=10;i++){ S.draw.line(c,ox+i*u,oy,ox+i*u,oy+10*u,P.grid,1); S.draw.line(c,ox,oy+i*u,ox+10*u,oy+i*u,P.grid,1); }
      var perfect=sp[0]*sp[0]===a;
      /* carré : cases entières colorées + bordure */
      var n=Math.floor(s+1e-9);
      ctx.fillStyle=S.draw.tint(P.acc,.14); ctx.fillRect(ox,oy+(10-s)*u,s*u,s*u);
      ctx.fillStyle=S.draw.tint(P.acc,.10); for(var a1=0;a1<n;a1++) for(var b1=0;b1<n;b1++) if((a1+b1)%2===0) ctx.fillRect(ox+a1*u,oy+(10-n)*u+b1*u,u,u);
      ctx.strokeStyle=P.acc; ctx.lineWidth=2.6; ctx.strokeRect(ox,oy+(10-s)*u,s*u,s*u);
      S.draw.text(c,"aire = "+a,ox+s*u/2,oy+(10-s)*u+s*u/2,{color:P.ink,size:Math.max(13,Math.min(20,s*u/5))});
      M.lab(c,"côté √"+a+" ≈ "+F(s,3),ox+s*u/2,oy+(10-s)*u-14,P.acc,{size:12});
      M.handle(c,ox+s*u,oy+(10-s)*u,P.acc,7);
      /* règle : zoom entre deux entiers */
      var lo=perfect?s-1:Math.floor(s), hi=lo+1, ry=H-42, x0=20, x1=W-20, X=function(v){return x0+(v-lo)/(hi-lo)*(x1-x0);};
      S.draw.panel(c,6,H-stripH+4,W-12,stripH-10,{shadow:false});
      S.draw.text(c,"Zoom entre "+F(lo,0)+" et "+F(hi,0)+" : on partage en "+Q+" parts égales",14,H-stripH+18,{size:11,color:P.grey,align:"left"});
      S.draw.line(c,x0,ry,x1,ry,P.ink,2);
      for(var t=0;t<=Q;t++){ var tx=X(lo+t/Q); S.draw.line(c,tx,ry-(t%Q===0?8:5),tx,ry+(t%Q===0?8:5),t%Q===0?P.ink:P.axis,t%Q===0?1.6:1); }
      S.draw.text(c,F(lo,0),x0,ry+14,{size:11.5,color:P.grey}); S.draw.text(c,F(hi,0),x1,ry+14,{size:11.5,color:P.grey});
      var ap=p/Q; S.draw.dot(c,X(M.clamp(ap,lo,hi)),ry,6,P.green); S.draw.dot(c,X(s),ry,5,P.red);
      M.lab(c,"p/q = "+p+"/"+Q,X(M.clamp(ap,lo,hi)),ry-24,P.green,{size:11}); M.lab(c,"√A",X(s),ry+22,P.red,{size:11});
      ro.set(0,F(s,4)+(perfect?"":"…"));
      ro.set(1, perfect ? "√"+a+" = "+sp[0] : (sp[0]===1 ? "√"+a+" (déjà simplifié)" : "√"+a+" = "+sp[0]+"√"+sp[1]));
      ro.set(2, p+"/"+Q+" = "+F(p/Q,4));
      var sq=p*p/(Q*Q);
      ro.set(3, F(sq,4)+" (écart "+F(sq-a,4)+")");
      if(perfect) nt.set(a+" est un carré parfait : √"+a+" = "+sp[0]+" est un entier.","ok");
      else nt.set("Même avec q = 30, (p/q)² reste différent de "+a+" : √"+a+" est irrationnel (développement décimal infini non périodique).","warn");
    });
  }
});

/* ---------- polynôme et graphe ---------- */
/* <v8 m4-c02-polynome-graphe> */
(function(){
var D = SFA.LX8;
/* refonte vague 8 (31/12/2026) : la courbe de P est une piste de montagnes russes, l'axe des x est le sol. Elle coupe le sol aux racines ; on fait glisser les racines, une racine double rebondit sur le sol */
var nb = function(v, d){ return D.nz(v, d == null ? 0 : d); }, fac = function(r){ return r === 0 ? "x" : "(x " + (r > 0 ? "− " : "+ ") + nb(Math.abs(r)) + ")"; };
var poly = function(co){ var n = co.length - 1, s = ""; co.forEach(function(v, i){ var d = n - i, a = Math.abs(v); if (!v) return; s += (s ? (v < 0 ? " − " : " + ") : (v < 0 ? "−" : "")) + (d && a === 1 ? "" : nb(a)) + (d === 0 ? "" : d === 1 ? "x" : d === 2 ? "x²" : "x³"); }); return s || "0"; };
var tri = function(a){ return a.slice().sort(function(x, y){ return x - y; }); }, HA = {"-2": "−2", "-1": "−", "1": "", "2": "2"};
/* forme factorisée, avec les puissances : (x + 2)(x − 3)² */
var forme = function(a, R){ var s = tri(R), t = HA[a], i, n; s = s.filter(function(v){ return v === 0; }).concat(s.filter(function(v){ return v !== 0; })); for (i = 0; i < 3; i += n){ n = 1; while (i + n < 3 && s[i + n] === s[i]) n++; t += fac(s[i]) + (n === 3 ? "³" : n === 2 ? "²" : ""); } return t; };
var CR = [D.BLUE, D.VI, D.GREEN], NMC = ["bleu", "violet", "vert"];
SFA.sim({
  id: "m4-c02-polynome-graphe", ch: "c02", tag: "Graphique",
  titre: "Racines d'un polynôme : la piste qui coupe le sol",
  resume: "La courbe de P est une piste de montagnes russes : elle coupe le sol aux racines. Fais glisser les racines et regarde la piste, les facteurs et les coefficients changer.",
  but: "Le sol est l'axe des x, la piste est la courbe de P(x) = a(x − r₁)(x − r₂)(x − r₃). Fais glisser les trois piquets de couleur, même au même endroit, ou attrape le wagon : quand il touche le sol, un facteur vaut 0.",
  aRetenir: "P(x) = a(x − r₁)(x − r₂)(x − r₃) : les racines sont les abscisses des points où la courbe rencontre l'axe des x. En une racine double, elle touche l'axe sans le traverser.",
  piege: "Le facteur x + 2 s'annule en −2, pas en 2 : x − r a pour racine r, donc x + 2 = x − (−2).",
  build: function(k, S){
    var VH = 612, c = k.canvas(VH, {studio: true}), V = D.view(c, VH), tick = D.clock(), G = {}, TF = 30;
    var st = {r: [-2, 1, 3], a: 1, x: -2.6, T: 0, wake: 5, drag: null, roule: false, ech: 0}, SL = [], A0 = 1;
    [-2, 1, 3].forEach(function(v, i){ SL[i] = k.slider("Racine r" + "₁₂₃"[i] + " (" + NMC[i] + ")", -4, 4, 1, v, "", function(){ stop(); }); });
    var sg = k.seg("Coefficient a", [[-2, "−2"], [-1, "−1"], [1, "1"], [2, "2"]], 1, function(v){ stop(); A0 = +v; });
    k.button("Faire rouler le wagon", function(){ stop(); st.x = bornes()[0]; st.roule = true; }, true);
    var demo = D.demo(k, function(){ seg(1); drive(0); }), ro = k.readouts(["Racines", "Forme factorisée", "Forme développée", "P(0)"]), nt = D.note(k);
    function seg(v){ if (A0 !== v){ A0 = v; sg.set(v); } }
    function stop(){ if (demo.on){ demo.stop(); st.roule = true; } st.wake = 6; }
    function rac(){ return demo.on ? st.r.map(Math.round) : SL.map(function(s){ return s.value; }); }
    function P(x){ return st.a * (x - st.r[0]) * (x - st.r[1]) * (x - st.r[2]); }
    /* échelle verticale : elle suit le plus haut et le plus bas entre les racines ; indépendante du signe de a */
    function echelle(R, a){ var s1 = R[0] + R[1] + R[2], s2 = R[0] * R[1] + R[0] * R[2] + R[1] * R[2], q = Math.sqrt(Math.max(0, s1 * s1 - 3 * s2)), g = function(x){ return Math.abs((x - R[0]) * (x - R[1]) * (x - R[2])); }, e = Math.max(g((s1 - q) / 3), g((s1 + q) / 3)), et = Math.max.apply(0, R) - Math.min.apply(0, R); return Math.max(e, et < 1 ? D.lerp(6, 1, et) : 1) * 1.28 * Math.pow(Math.max(1, Math.abs(a)), 0.8); }
    function bornes(){ var m = Math.min.apply(0, st.r), M = Math.max.apply(0, st.r), L = st.ech * 0.8, x0 = m, x1 = M; while (x0 > -4.8 && Math.abs(P(x0)) < L) x0 -= 0.01; while (x1 < 4.8 && Math.abs(P(x1)) < L) x1 += 0.01; return [x0, x1]; }
    /* ---- démo : tout l'état se déduit du temps t ---- */
    function cle(t, K){ for (var i = 1; i < K.length; i++) if (t < K[i][0]) return D.lerp(K[i - 1][1], K[i][1], (K[i][2] ? D.ease : Number)(D.u(t, K[i - 1][0], K[i][0]))); return K[K.length - 1][1]; }
    function drive(t){ st.r = [-2, cle(t, [[14.2, 1], [15.8, 3, 1]]), 3]; st.a = cle(t, [[23.2, 1], [24.8, -1, 1]]); st.ech = D.lerp(echelle([-2, 1, 3], 1), echelle([-2, 3, 3], 1), D.ease(D.u(t, 14.2, 15.8)));
      st.x = cle(t, [[0.3, -2.75], [3, -2, 1], [4.4, -2], [7, 1, 1], [8.2, 1], [10.2, 3, 1], [11, 3], [12, 3.6, 1], [14.2, 3.6], [15.8, -2.35, 1], [16.4, -2.35], [19.4, 3, 1], [20.6, 3], [22, 4.4, 1], [23.2, 4.4], [24.8, -2.4, 1], [25.2, -2.4], [29.6, 4.3]]); st.roule = false;
      st.r.forEach(function(v, i){ v = Math.round(v); if (SL[i].value !== v) SL[i].set(v); }); seg(st.a < 0 ? -1 : 1); }
    function titre(t){ return D.titre(t, [[0, "Où la piste coupe-t-elle le sol ?", ["la piste : y = (x + 2)(x − 1)(x − 3) ; le sol : y = 0", "piste : y = (x + 2)(x − 1)(x − 3)"]],
        [2.9, [["En x = −2", D.BLUE], [" : P(−2) = 0", D.INK]], ["le facteur x + 2 vaut 0 : le wagon sort de terre"]],
        [5, [["Au-dessus du sol", D.BLUE], [" : P(x) > 0", D.INK]], ["après −2, la courbe passe au-dessus de l'axe des x", "après −2, au-dessus de l'axe des x"]],
        [6.8, [["En x = 1", D.VI], [" : P(1) = 0", D.INK]], ["le facteur x − 1 vaut 0 : le wagon passe sous terre"]],
        [8.4, [["Sous le sol", D.OTX], [" : P(x) < 0", D.INK]], ["après 1, la courbe passe sous l'axe des x"]],
        [10, [["En x = 3", D.GREEN], [" : P(3) = 0", D.INK]], ["le facteur x − 3 vaut 0 : le wagon ressort"]],
        [11.6, [["Racines : ", D.INK], ["−2", D.BLUE], [" ; ", D.INK], ["1", D.VI], [" ; ", D.INK], ["3", D.GREEN]], ["là où la courbe coupe l'axe des x, un facteur est nul", "un facteur nul, donc P(x) = 0"]],
        [14, "Deux racines au même endroit ?", ["r₂ glisse de 1 jusqu'à 3 : le passage sous terre disparaît", "r₂ glisse de 1 jusqu'à 3"]],
        [19.2, [["Racine double : 3", D.OTX]], ["(x − 3)² : la piste touche le sol sans le traverser", "(x − 3)² : elle touche sans traverser"]],
        [23, "Et avec a = −1 ?", ["tous les P(x) changent de signe"]],
        [25, "La piste se retourne", ["mêmes racines, −2 et 3 : 0 × (−1) = 0", "mêmes racines : −2 et 3"]]]); }
    /* ---- gestes : piquets des racines, wagon ---- */
    c.pointer(function(type, e){ var p = V.pt(e), z = null, i, b = 1e9; if (!G.X) return;
      if (type === "move" || type === "down"){ for (i = 0; i < 3; i++){ var dx = Math.abs(p.x - G.X(st.r[i])); if (dx < 17 && dx < b - 0.5 && (p.y > G.reg - 18 && p.y < G.reg + 18 || Math.abs(p.y - G.Y0) < 15)){ b = dx; z = i; } } if (z === null && G.w && Math.hypot(p.x - G.w[0], p.y - G.w[1]) < 30) z = "w"; }
      if (type === "move"){ c.cv.style.cursor = z !== null ? "ew-resize" : "default"; return; }
      if (type === "down" && z !== null){ stop(); st.drag = z; st.off = p.x - G.X(z === "w" ? st.x : st.r[z]); if (z === "w") st.roule = false; }
      if (type === "drag" && st.drag !== null){ var v = G.ix(p.x - st.off); if (st.drag === "w"){ var B = bornes(); v = D.clamp(v, B[0], B[1]); rac().forEach(function(r){ if (Math.abs(v - r) < 0.09) v = r; }); st.x = v; } else SL[st.drag].set(D.clamp(Math.round(v), -4, 4)); }
      if (type === "up") st.drag = null; k.redraw(); });
    /* ---- wagon : (x, y) = point de la piste, th = pente ---- */
    function wagon(ctx, x, y, th, u){ var dk = D.dk(ctx); D.raw(ctx, function(){ var cr = D.nt(ctx, D.RED), pe = dk ? "#c9a78c" : "#e0b493"; ctx.save(); ctx.translate(x, y); ctx.rotate(th); ctx.scale(u, u); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.3)"; ctx.shadowBlur = 5; ctx.shadowOffsetY = 2; }
        [[-7, "#31425c"], [6, "#5b6f8c"]].forEach(function(q){ ctx.fillStyle = dk ? D.shade(q[1], 0.3) : q[1]; D.rr(ctx, q[0] - 5, -23, 10, 13, 4); ctx.fill(); D.disc(ctx, q[0] + 0.5, -27, 4.7, pe); ctx.strokeStyle = pe; ctx.lineWidth = 2.6; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(q[0] + 2, -19); ctx.lineTo(q[0] + 8, -16.5); ctx.stroke(); }); ctx.shadowColor = "transparent";
        ctx.beginPath(); ctx.moveTo(-18, -20); ctx.quadraticCurveTo(-20, -5, -14, -5); ctx.lineTo(13, -5); ctx.quadraticCurveTo(21, -6, 20, -12); ctx.quadraticCurveTo(17, -16, 12, -15); ctx.lineTo(-11, -14); ctx.lineTo(-13, -21); ctx.closePath(); ctx.fillStyle = D.lin(ctx, 0, -20, 0, -4, [[0, D.shade(cr, 0.3)], [0.5, cr], [1, D.shade(cr, -0.3)]]); ctx.fill(); ctx.fillStyle = "rgba(255,255,255,.75)"; ctx.fillRect(-14, -10.5, 28, 1.8);
        [-10, 10].forEach(function(q){ D.disc(ctx, q, -3.4, 4, dk ? "#0d1626" : "#1f2d42"); D.disc(ctx, q, -3.4, 1.7, "#cfd8e4"); }); ctx.restore(); }); }
    function vis(i){ return !demo.on || demo.t > [2.9, 6.8, 10][i]; }   /* la démo ne montre une racine qu'au passage du wagon */
    /* ---- image complète ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, R = rac(), a = A0, i, s = tri(R), dis = s.filter(function(v, j){ return !j || v !== s[j - 1]; }), dev = poly([a, -a * (R[0] + R[1] + R[2]), a * (R[0] * R[1] + R[0] * R[2] + R[1] * R[2]), -a * R[0] * R[1] * R[2]]), dbl = dis.length === 2 ? (s[0] === s[1] ? s[0] : s[2]) : null, liste = dis.map(function(v){ return nb(v); }).join(" ; ");
      if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2]); }
      else if (dis.length === 3){ var bg = [["Racines : ", D.INK]]; s.forEach(function(v, j){ if (j) bg.push([" ; ", D.INK]); bg.push([nb(v), CR[R.indexOf(v)]]); }); D.head(ctx, W, bg, ["la piste coupe le sol en trois points"]); }
      else if (dis.length === 2) D.head(ctx, W, [["Racine double : " + nb(dbl), D.OTX]], ["elle y touche le sol sans le traverser ; racine simple : " + nb(dis[0] === dbl ? dis[1] : dis[0]), "touche sans traverser ; autre racine : " + nb(dis[0] === dbl ? dis[1] : dis[0])]);
      else D.head(ctx, W, [["Racine triple : " + nb(s[0]), D.OTX]], ["la piste s'aplatit, puis traverse le sol"]);
      /* ---- la scène : ciel, sol, terre ---- */
      var y0 = 90, hs = 392, Y0 = y0 + 186, reg = y0 + hs - 20, bas = reg - 20, l = mob ? 26 : 34, r = W - l, un = (r - l) / 10, X = function(v){ return l + (v + 5) * un; }, hU = Y0 - y0 - 24, hD = bas - Y0 - 10, py = Math.min(hU, hD + 14) / st.ech, Y = function(v){ return Y0 - v * py; }, q; G.X = X; G.Y0 = Y0; G.reg = reg; G.ix = function(p){ return (p - l) / un - 5; };
      D.card(ctx, 10, y0, W - 20, hs); ctx.save(); D.rr(ctx, 11, y0 + 1, W - 22, hs - 2, 12); ctx.clip();
      D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, 0, y0, 0, Y0, dk ? [[0, "#142036"], [1, "#22375a"]] : [[0, "#dfebf7"], [1, "#f7fafd"]]); ctx.fillRect(10, y0, W, Y0 - y0); ctx.fillStyle = dk ? "#1f3a50" : "#d3e2dc"; ctx.beginPath(); ctx.moveTo(10, Y0); for (i = 0; i <= 50; i++) ctx.lineTo(10 + (W - 20) * i / 50, Y0 - 30 - 13 * Math.sin(i * 0.2 + 1) - 6 * Math.sin(i * 0.47)); ctx.lineTo(W, Y0); ctx.closePath(); ctx.fill();
        ctx.fillStyle = D.lin(ctx, 0, Y0, 0, bas, dk ? [[0, "#3b3a40"], [1, "#26272e"]] : [[0, "#cdbda3"], [1, "#b09c7e"]]); ctx.fillRect(10, Y0, W, bas - Y0); ctx.strokeStyle = dk ? "rgba(255,255,255,.05)" : "rgba(110,85,50,.16)"; ctx.lineWidth = 2; [34, 74, 116].forEach(function(z, j){ ctx.beginPath(); for (i = 0; i <= 40; i++) ctx[i ? "lineTo" : "moveTo"](10 + (W - 20) * i / 40, Y0 + z + 5 * Math.sin(i * 0.33 + j * 2)); ctx.stroke(); }); });
      var dz = 0.004, xw = X(st.x), yw = Y(P(st.x)), th = Math.atan2(Y(P(st.x + dz)) - Y(P(st.x - dz)), X(st.x + dz) - X(st.x - dz)), uw = mob ? 0.86 : 1.02; G.w = [xw + Math.sin(th) * 14, yw - Math.cos(th) * 14];
      /* points de la piste, espacés régulièrement */
      var pts = [], z, prec = null, L = 0; for (z = -5.4; z <= 5.4; z += 0.01){ q = [X(z), Y(P(z))]; if (q[1] < y0 - 60 || q[1] > bas + 60){ prec = null; continue; } if (!prec || Math.hypot(q[0] - prec[0], q[1] - prec[1]) > 1.5){ if (prec) L += Math.hypot(q[0] - prec[0], q[1] - prec[1]); pts.push([q[0], q[1], L, z]); prec = q; } }
      function nor(j){ var A = pts[Math.max(0, j - 1)], B = pts[Math.min(pts.length - 1, j + 1)], d = Math.hypot(B[0] - A[0], B[1] - A[1]) || 1; return [(A[1] - B[1]) / d, (B[0] - A[0]) / d]; }
      function trace(o){ ctx.beginPath(); pts.forEach(function(p, j){ var n = o ? nor(j) : [0, 0]; ctx[j ? "lineTo" : "moveTo"](p[0] + n[0] * o, p[1] + n[1] * o); }); }
      D.raw(ctx, function(){ /* galerie creusée sous le sol */
        ctx.save(); ctx.beginPath(); ctx.rect(10, Y0, W, bas - Y0); ctx.clip(); ctx.lineJoin = ctx.lineCap = "round"; ctx.strokeStyle = dk ? "#15161c" : "#8f7a5b"; ctx.lineWidth = 53; trace(-13); ctx.stroke(); ctx.strokeStyle = dk ? "#1d2636" : "#f0e7d8"; ctx.lineWidth = 48; trace(-13); ctx.stroke(); ctx.restore();
        /* pylônes au-dessus du sol */
        for (z = -4.75; z <= 4.8; z += 0.5){ var yy = Y(P(z)) + 7, xx = X(z); if (yy > Y0 - 8) continue; yy = Math.max(yy, y0 - 10); ctx.fillStyle = D.lin(ctx, xx - 2.5, 0, xx + 2.5, 0, dk ? [[0, "#54688c"], [0.5, "#8ea3c6"], [1, "#43567a"]] : [[0, "#a9b5c5"], [0.5, "#e9eef4"], [1, "#94a2b5"]]); ctx.fillRect(xx - 2.5, yy, 5, Y0 - yy); ctx.fillStyle = dk ? "#54688c" : "#94a2b5"; ctx.fillRect(xx - 6, Y0 - 4, 12, 4); }
        D.line(ctx, [[10, Y0], [W - 10, Y0]], dk ? "#5f8f7c" : "#5f8d78", 4); });
      /* axe des ordonnées et graduations */
      var pas = D.nice(st.ech * 0.42), xa = X(0); D.raw(ctx, function(){ D.line(ctx, [[xa, y0 + 6], [xa, bas]], dk ? "rgba(200,215,240,.35)" : "rgba(19,35,58,.3)", 1.3, [5, 4]); });
      for (i = -3; i <= 3; i++){ var yg = Y(i * pas); if (!i || yg < y0 + 14 || yg > bas - 12 || Math.abs(Y(P(0)) - yg) <= 16 || Math.hypot(xa - 16 - G.w[0], yg - G.w[1]) < 38 || pts.some(function(p){ return p[0] > xa - 40 && p[0] < xa + 2 && Math.abs(p[1] + 3 - yg) < 19; })) continue; D.line(ctx, [[xa - 4, yg], [xa + 4, yg]], D.INK, 1.4); D.T(ctx, D.nz(i * pas, 1), xa - 8, yg, {s: 12.4, w: 700, c: D.INK, a: "right", halo: dk ? D.N.card : i > 0 ? "rgba(247,250,253,.9)" : "rgba(222,210,188,.92)"}); }
      /* la piste */
      D.raw(ctx, function(){ var bl = dk ? ["#8fb2e6", "#4a70ab", "#c5d8f5"] : ["#2b4d7c", "#1a5fa8", "#7fa9d8"]; ctx.save(); ctx.lineCap = ctx.lineJoin = "round"; var n0 = -9; ctx.strokeStyle = bl[0]; ctx.lineWidth = 2; ctx.beginPath(); pts.forEach(function(p, j){ if (p[2] - n0 >= 9){ n0 = p[2]; var n = nor(j); ctx.moveTo(p[0], p[1]); ctx.lineTo(p[0] + n[0] * 8, p[1] + n[1] * 8); } }); ctx.stroke(); ctx.lineWidth = 3; trace(8); ctx.stroke(); ctx.strokeStyle = bl[1]; ctx.lineWidth = 5; trace(0); ctx.stroke(); ctx.strokeStyle = bl[2]; ctx.lineWidth = 1.4; trace(-1); ctx.stroke(); ctx.restore(); });
      if (!on && Math.abs(P(0)) > st.ech * 0.07 && Y(P(0)) > y0 + 8 && Y(P(0)) < bas - 6) D.dot(ctx, xa, Y(P(0)), D.INK, 4.5);
      /* règle graduée au pied de la scène */
      D.raw(ctx, function(){ ctx.fillStyle = dk ? D.N.card : "#ffffff"; ctx.fillRect(10, bas, W, 60); });
      for (i = -5; i <= 5; i++){ D.line(ctx, [[X(i), Y0 - 4], [X(i), Y0 + 4]], D.INK, 1.4); D.line(ctx, [[X(i), bas], [X(i), bas + 5]], D.MUT, 1.4); if (!st.r.some(function(v, j){ return vis(j) && Math.abs(v - i) < 0.62; })) D.T(ctx, nb(i), X(i), reg + 3, {s: 13, w: 700, c: D.MUT}); }
      /* piquets des racines : trait, point sur le sol, pastille sur la règle */
      for (i = 2; i >= 0; i--){ if (!vis(i)) continue; var xr = X(st.r[i]); D.line(ctx, [[xr, Y0], [xr, reg - 12]], D.nt(ctx, CR[i]), 2, [5, 4]); }
      [2, 1, 0].forEach(function(i){ if (!vis(i)) return; var xr = X(st.r[i]), g = []; st.r.forEach(function(v, j){ if (Math.abs(v - st.r[i]) < 0.04) g.push(j); }); if (g[0] !== i) return; D.dot(ctx, xr, Y0, CR[i], 6.5); g.slice(1).forEach(function(j, m){ ctx.strokeStyle = CR[j]; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.arc(xr, Y0, 10.5 + 4 * m, 0, 6.2832); ctx.stroke(); });
        D.raw(ctx, function(){ var lw = 27, hh = 25; ctx.save(); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.3)"; ctx.shadowBlur = 4; ctx.shadowOffsetY = 1.5; } D.rr(ctx, xr - lw / 2, reg + 2 - hh / 2, lw, hh, 8); ctx.fillStyle = D.nt(ctx, CR[i]); ctx.fill(); ctx.restore(); if (g.length > 1){ ctx.save(); D.rr(ctx, xr - lw / 2, reg + 2 - hh / 2, lw, hh, 8); ctx.clip(); g.forEach(function(j, m){ ctx.fillStyle = D.nt(ctx, CR[j]); ctx.fillRect(xr - lw / 2 + lw * m / g.length, reg - 20, lw, 50); }); ctx.restore(); } D.T(ctx, nb(Math.round(st.r[i])), xr, reg + 3, {s: 15.5, w: 800, c: dk ? "#0f1b2e" : "#ffffff"}); });
        if (!on && st.drag === null) D.appel(ctx, xr, reg + 2, 11.5, CR[i], st.T + i * 0.3); });
      /* wagon */
      ctx.save(); ctx.beginPath(); ctx.rect(10, y0, W, bas - y0); ctx.clip(); wagon(ctx, xw, yw, th, uw); ctx.restore(); if (!on && st.drag === null && !st.roule) D.appel(ctx, G.w[0], G.w[1], 20, D.RED, st.T);
      ctx.restore();
      /* signe de P(x) à la position du wagon, dans le coin de ciel libre */
      var xx = Math.round(st.x * 10) / 10, vx = a * (xx - R[0]) * (xx - R[1]) * (xx - R[2]); if (Math.abs(vx) < 1e-9) vx = 0; var gau = a > 0, bh = y0 + 24, lib = true, sn = vx > 0 ? "P(x) > 0" : vx < 0 ? "P(x) < 0" : "P(x) = 0";
      /* main libre : le coin que la piste laisse le plus dégagé */
      if (!on){ var best = 1e9; [[gau, 0], [!gau, 0], [!gau, 1], [gau, 1]].forEach(function(o){ var ya = o[1] ? bas - 58 : y0, n = 0; pts.forEach(function(p){ if ((o[0] ? p[0] < 142 : p[0] > W - 142) && p[1] > ya - 8 && p[1] < ya + 66) n++; }); if (n < best){ best = n; q = o; } }); lib = best < 7; gau = q[0]; if (q[1]) bh = bas - 40; }
      var hb = bh > Y0 ? (dk ? "#26272e" : "rgba(222,210,188,.92)") : dk ? D.N.card : "rgba(235,243,250,.9)"; D.tag(ctx, sn, gau ? 22 : W - 22, bh, {s: 15, c: vx > 0 ? D.BLUE : vx < 0 ? D.OTX : D.GREEN, a: gau ? "left" : "right"}); if (lib) D.T(ctx, vx > 0 ? "au-dessus du sol" : vx < 0 ? "sous le sol" : "au niveau du sol", gau ? 24 : W - 24, bh + 23, {s: 13, w: 700, c: D.INK, a: gau ? "left" : "right", halo: hb});
      /* ---- les facteurs, évalués à la position du wagon ---- */
      var y1 = y0 + hs + 8, h1 = VH - 10 - y1, sz = mob ? (a === 1 ? 15.5 : 14.6) : 20, sb = mob ? (a === 1 ? 13.5 : 12.6) : 17, yA = y1 + 25, yB = y1 + 58, F = R.map(fac), vs = R.map(function(v){ return Math.round((xx - v) * 10) / 10; }), dc = Math.abs(vx) < 0.1 ? 3 : Math.abs(vx) < 1 ? 2 : 1, p10 = Math.pow(10, dc), ex = Math.abs(vx * p10 - Math.round(vx * p10)) < 1e-6, wl = Math.max(D.tw(ctx, "P(x) =", sz, 800), D.tw(ctx, "x = −4,8", sb, 800)) + (mob ? (a === 1 ? 5 : 11) : 16), wa = a === 1 ? 0 : D.tw(ctx, "−2 ×", sb, 800) + (mob ? 2 : 10), wf = Math.max(D.tw(ctx, "(x + 4)", sz, 800), D.tw(ctx, "(−8,8) ×", sb, 800)) + (mob ? 2 : 12), tx = 22 + wl, xs = []; D.card(ctx, 10, y1, W - 20, h1);
      function cr2(j){ return D.nt(ctx, CR[j]); }
      D.T(ctx, "P(x) =", 22, yA, {s: sz, w: 800, a: "left"}); D.T(ctx, "x = " + nb(xx, 1), 22, yB, {s: sb, w: 800, c: D.RED, a: "left"});
      if (wa){ var ta = HA[a]; D.T(ctx, ta, tx + wa - (mob ? 7 : 9), yA, {s: sz, w: 800, a: "right"}); D.T(ctx, nb(a) + " ×", tx, yB, {s: sb, w: 800, a: "left"}); tx += wa; }
      F.forEach(function(v, j){ var xc = tx + (wf - D.tw(ctx, " ×", sb, 800)) / 2; D.T(ctx, v, xc, yA, {s: sz, w: 800, c: CR[j]}); if (vs[j] === 0) D.raw(ctx, function(){ D.rr(ctx, xc - 14, yB - 12.5, 28, 25, 7); ctx.fillStyle = cr2(j); ctx.fill(); D.T(ctx, "0", xc, yB + 1, {s: sb + 1, w: 800, c: dk ? "#0f1b2e" : "#ffffff"}); }); else D.T(ctx, vs[j] < 0 && (j || wa) ? "(" + nb(vs[j], 1) + ")" : nb(vs[j], 1), xc, yB, {s: sb, w: 800, c: CR[j]}); if (j < 2) D.T(ctx, "×", tx + wf - D.tw(ctx, "×", sb, 800) / 2 - (mob ? 0 : 3), yB, {s: sb, w: 700, c: D.MUT}); tx += wf; });
      var re = (ex ? "= " : "≈ ") + nb(vx, dc); D.T(ctx, re, Math.min(tx + (mob ? 0 : 6), W - 20 - D.tw(ctx, re, sb + 1, 800)), yB, {s: sb + 1, w: 800, c: vx ? D.INK : D.GREEN, a: "left"});
      D.fit(ctx, ["en développant : P(x) = " + dev, "P(x) = " + dev], 22, y1 + 90, W - 44, {s: mob ? 14 : 16, w: 700, c: D.INK, a: "left"});
      V.end();
      var cache = on && t < 11.6; ro.set(0, cache ? "?" : dis.length === 3 ? liste : dis.length === 2 ? nb(dbl) + " (double) ; " + nb(dis[0] === dbl ? dis[1] : dis[0]) : nb(s[0]) + " (triple)"); ro.set(1, forme(a, R)); ro.set(2, dev); ro.set(3, nb(-a * R[0] * R[1] * R[2]));
      if (on) nt(t < 11.6 ? "Au-dessus du sol, P(x) > 0 ; sous le sol, P(x) < 0. Sous la piste, chaque facteur est calculé à la position x du wagon : regarde lequel devient nul." : t < 14 ? "Un produit est nul si et seulement si l'un de ses facteurs est nul : x + 2 = 0, x − 1 = 0 ou x − 3 = 0." : t < 19.2 ? "Les racines 1 et 3 se rejoignent : la partie de piste située sous le sol, entre elles, se réduit puis disparaît." : t < 23 ? "(x − 3)² est un carré : il est positif de part et d'autre de 3. P(x) ne change pas de signe en 3, la piste rebondit sur le sol." : "Multiplier par −1 retourne la courbe de part et d'autre de l'axe des x. Les points déjà sur l'axe ne bougent pas : les racines sont conservées.");
      else nt((dis.length === 3 ? "Trois racines distinctes : P(x) change de signe à chaque passage." : dis.length === 2 ? "Racine double : " + fac(dbl) + "² est un carré, il ne change pas de signe en " + nb(dbl) + ". La piste touche le sol et repart du même côté." : "Racine triple : la piste s'aplatit au sol, puis le traverse. P(x) change de signe.") + " La piste coupe l'axe vertical en P(0) = " + nb(-a * R[0] * R[1] * R[2]) + ", le terme constant. L'échelle verticale s'adapte à la piste.", dis.length === 3 ? "" : "ok");
    }
    st.ech = echelle(st.r, 1); drive(0); k.draw(function(){ st.wake = 6; render(); });
    k.loop(function(){ var dt = tick(), e = Math.min(1, dt * 9); st.T += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); }
      else { SL.forEach(function(s, i){ var d = s.value - st.r[i]; if (d) st.r[i] = Math.abs(d) < 0.01 ? s.value : st.r[i] + d * e; }); var da = A0 - st.a; if (da) st.a = Math.abs(da) < 0.01 ? A0 : st.a + da * e; var ec = echelle(SL.map(function(s){ return s.value; }), A0), de = ec - st.ech; st.ech = Math.abs(de) < 0.002 * ec ? ec : st.ech + de * Math.min(1, dt * 7);
        var B = bornes(); if (st.roule){ var h = 0.01, pen = (P(st.x + h) - P(st.x - h)) / (2 * h) * (150 / st.ech) / 45; st.x += dt * 2.3 / Math.sqrt(1 + pen * pen); if (st.x > B[1]) st.x = B[0]; st.wake = 6; } if (st.drag !== "w") st.x = D.clamp(st.x, B[0], B[1]); }
      if (demo.on || (st.wake -= dt) > 0) render(); }).play();
  }
});
})();
/* </v8 m4-c02-polynome-graphe> */

/* ---------- coefficients indéterminés ---------- */
var TG = {
  t1:{n:"x³ + 2x² − 5x − 6", c:[2,-5,-6]},
  t2:{n:"x³ − 2x² + 2x + 5", c:[-2,2,5]},
  t3:{n:"x³ + 3x − 4", c:[0,3,-4]}
};
/* <v8 m4-c02-identification> */
(function(){
var D = SFA.LX8;
/* refonte vague 8 (31/12/2026) : trois balances, une par degré. À gauche le coefficient du produit (x + m)(x² + px + q), à droite celui de la cible ; les molettes m, p, q se règlent jusqu'à l'équilibre, et les deux courbes se superposent */
var CIB = {t1: [2, -5, -6], t2: [-2, 2, 5], t3: [0, 3, -4]}, XM = 5.2, YM = 14;
var nb = function(v){ return D.fx(v, 0); }, par = function(v){ return v < 0 ? "(" + nb(v) + ")" : nb(v); };
/* polynôme écrit à partir de ses coefficients, du plus haut degré au plus bas */
var poly = function(co){ var n = co.length - 1, s = ""; co.forEach(function(v, i){ var d = n - i, a = Math.abs(v); if (!v) return; s += (s ? (v < 0 ? " − " : " + ") : (v < 0 ? "−" : "")) + (d && a === 1 ? "" : nb(a)) + (d === 0 ? "" : d === 1 ? "x" : d === 2 ? "x²" : "x³"); }); return s || "0"; };
var terme = function(v, i){ var a = Math.abs(v); return v === 0 || i === 2 ? nb(v) : (v < 0 ? "−" : "") + (a === 1 ? "" : nb(a)) + (i ? "x" : "x²"); };
var prod = function(m, p, q){ var a = m ? "(x" + (m < 0 ? " − " : " + ") + nb(Math.abs(m)) + ")" : "x", b = p || q ? "(" + poly([1, p, q]) + ")" : "x²"; return !m && !p && !q ? "x × x²" : a + b; };
SFA.sim({
  id: "m4-c02-identification", ch: "c02", tag: "Factoriser",
  titre: "Identifier les coefficients : (x + m)(x² + px + q)",
  resume: "Trois balances, une par degré : règle m, p et q jusqu'à ce que le produit pèse autant que la cible. Les deux courbes se superposent.",
  but: "Tourne les molettes m, p et q (glisse-les vers le haut ou vers le bas), ou fais glisser le point orange x = −m sur l'axe. Chaque balance compare un coefficient du produit à celui de la cible : quand les trois sont à l'équilibre, tu as factorisé. C'est un prolongement de la Seconde, très utile en Première.",
  aRetenir: "Deux polynômes sont égaux si et seulement si leurs coefficients de même degré sont égaux. (x + m)(x² + px + q) = x³ + (p + m)x² + (q + mp)x + mq.",
  piege: "Deux coefficients justes sur trois ne suffisent pas : les polynômes restent différents. Et si la cible a plusieurs racines entières, chacune donne une écriture différente : (x + 1)(x² + x − 6) = (x + 3)(x² − x − 2).",
  build: function(k, S){
    var VH = 612, c = k.canvas(VH, {studio: true}), V = D.view(c, VH), tick = D.clock(), G = {}, TF = 28;
    var st = {m: 0, p: 0, q: 0, T: 0, wake: 5, drag: null, ci: "t1"}, SL = {};
    var sel = k.select("Polynôme cible", Object.keys(CIB).map(function(i){ return [i, poly([1].concat(CIB[i]))]; }), "t1", function(v){ stop(); st.ci = v; });
    function curseur(z, mx){ SL[z] = k.slider(z, -mx, mx, 1, 0, "", function(){ stop(); }); } curseur("m", 5); curseur("p", 6); curseur("q", 9);
    k.button("Remettre m, p et q à 0", function(){ stop(); SL.m.set(0); SL.p.set(0); SL.q.set(0); }, true);
    var demo = D.demo(k, function(){ st.ci = "t1"; sel.set("t1"); drive(0); }), ro = k.readouts(["Produit", "Produit développé", "Coefficients égaux"]), nt = D.note(k);
    function stop(){ demo.stop(); st.wake = 6; }
    function val(z){ return demo.on ? Math.round(st[z]) : SL[z].value; }
    /* ---- démo : tout l'état se déduit du temps t ---- */
    function cle(t, K){ for (var i = 1; i < K.length; i++) if (t < K[i][0]) return D.lerp(K[i - 1][1], K[i][1], D.ease(D.u(t, K[i - 1][0], K[i][0]))); return K[K.length - 1][1]; }
    function drive(t){ st.m = cle(t, [[3.3, 0], [4.2, 1], [22.4, 1], [23.8, 3]]); st.p = cle(t, [[6.4, 0], [7.2, 1], [22.4, 1], [23.8, -1]]); st.q = cle(t, [[9.1, 0], [10.7, -6], [17.5, -6], [18.2, -5], [22.4, -5], [23.8, -2]]);
      ["m", "p", "q"].forEach(function(z){ var v = Math.round(st[z]); if (SL[z].value !== v) SL[z].set(v); }); }
    function titre(t){ return D.titre(t, [[0, "Que valent m, p et q ?", ["pour que le produit soit égal à x³ + 2x² − 5x − 6", "produit = x³ + 2x² − 5x − 6"]],
        [1.6, "Une balance par degré", ["à gauche le produit, à droite la cible : rien n'est égal", "à gauche le produit, à droite la cible"]],
        [3.1, [["m = 1", D.OTX], [" car −1 est racine", D.INK]], ["en −1, la courbe bleue coupe l'axe : x + 1 est un facteur", "x + 1 est nul en −1, comme la cible"]],
        [6, [["En x² : ", D.INK], ["p + 1 = 2, donc p = 1", D.OTX]], ["la première balance s'équilibre"]],
        [8.8, [["Constante : ", D.INK], ["1 × q = −6, q = −6", D.OTX]], ["le poids en x change aussi : q + mp = −6 + 1 = −5", "et en x : q + mp = −6 + 1 = −5"]],
        [11.2, [["(x + 1)(x² + x − 6)", D.GREEN]], ["= x³ + 2x² − 5x − 6 : trois balances à l'équilibre", "= x³ + 2x² − 5x − 6 : tout est égal"]],
        [14.4, "Une seule et même courbe", ["mêmes coefficients : même valeur pour tous les x"]],
        [17.4, [["q = −5", D.OTX], [" : et si un seul est faux ?", D.INK]], ["(x + 1)(x² + x − 5) : on regarde les balances"]],
        [19.2, [["Deux balances penchent", D.RED]], ["−4x au lieu de −5x, −5 au lieu de −6 : pas égaux", "−4x au lieu de −5x, −5 au lieu de −6"]],
        [22.2, "Une autre écriture existe-t-elle ?", ["−3 est aussi racine de la cible : essaie m = 3", "−3 est aussi racine : m = 3"]],
        [24.3, [["(x + 3)(x² − x − 2)", D.GREEN]], ["= x³ + 2x² − 5x − 6 : à l'équilibre aussi", "convient aussi : trois équilibres"]]]); }
    /* ---- gestes : molettes à tourner, racine −m à glisser ---- */
    var MX = {m: 5, p: 6, q: 9};
    function mol(p){ var r = null; ["m", "p", "q"].forEach(function(z){ if (G[z] && D.inBox(G[z], p, 7)) r = z; }); return r; }
    c.pointer(function(type, e){ var p = V.pt(e), z = mol(p), a = G.a, h = a && Math.abs(p.y - a.Y(0)) < 24 && Math.abs(p.x - a.X(-st.m)) < 24;
      if (type === "move"){ c.cv.style.cursor = z ? "ns-resize" : h ? "ew-resize" : "default"; return; }
      if (type === "down"){ if (z){ stop(); st.drag = {z: z, y: p.y, v: SL[z].value, b: 0, d: p.y < (G[z][1] + G[z][3]) / 2 ? 1 : -1}; } else if (h){ stop(); st.drag = {z: "x"}; } }
      if (type === "drag" && st.drag){ if (st.drag.z === "x") SL.m.set(-D.clamp(Math.round(a.ix(p.x)), -5, 5)); else { var dv = Math.round((st.drag.y - p.y) / 17); if (Math.abs(st.drag.y - p.y) > 5) st.drag.b = 1; SL[st.drag.z].set(D.clamp(st.drag.v + dv, -MX[st.drag.z], MX[st.drag.z])); } }
      if (type === "up"){ if (st.drag && st.drag.z !== "x" && !st.drag.b) SL[st.drag.z].set(D.clamp(st.drag.v + st.drag.d, -MX[st.drag.z], MX[st.drag.z])); st.drag = null; } k.redraw(); });
    /* ---- molette : un rouleau gradué, la valeur au milieu ---- */
    function molette(ctx, x, y, w, h, z){ var v = st[z], mx = MX[z], dk = D.dk(ctx), n = Math.round(v), i; G[z] = [x, y - h / 2, x + w, y + h / 2];
      D.raw(ctx, function(){ ctx.save(); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.28)"; ctx.shadowBlur = 6; ctx.shadowOffsetY = 2; } D.rr(ctx, x, y - h / 2, w, h, 8); ctx.fillStyle = D.lin(ctx, 0, y - h / 2, 0, y + h / 2, dk ? [[0, "#131d2f"], [0.5, "#4b5d7d"], [1, "#131d2f"]] : [[0, "#8a5a1c"], [0.22, "#e9b56b"], [0.5, "#fff3df"], [0.78, "#e9b56b"], [1, "#8a5a1c"]]); ctx.fill(); ctx.restore(); });
      ctx.save(); D.rr(ctx, x, y - h / 2, w, h, 8); ctx.clip();
      for (i = n - 2; i <= n + 2; i++){ if (i < -mx || i > mx) continue; var d = i - v, an = d * 0.74; if (Math.abs(an) > 1.35) continue; ctx.save(); ctx.globalAlpha = Math.max(0, 1 - Math.abs(d) * 0.72); ctx.translate(x + w / 2, y - Math.sin(an) * h * 0.56); ctx.scale(1, Math.cos(an)); var ta = (i < 0 ? "− " : "+ ") + Math.abs(i), al = ctx.globalAlpha; if (al > 0.28 || Math.abs(d) < 0.5) D.raw(ctx, function(){ D.T(ctx, ta, 0, 1, {s: 21, w: 800, c: dk ? "#ffffff" : "#5a3000"}); }); ctx.restore(); }
      ctx.restore(); D.raw(ctx, function(){ D.rr(ctx, x + 0.5, y - h / 2 + 0.5, w - 1, h - 1, 8); ctx.strokeStyle = dk ? "#7c90b3" : "#7a4c12"; ctx.lineWidth = 1.4; ctx.stroke(); });
      [-1, 1].forEach(function(s){ ctx.fillStyle = (s < 0 ? n < mx : n > -mx) ? D.OTX : D.rgba("#a85a00", 0.25); ctx.beginPath(); ctx.moveTo(x + w / 2, y + s * (h / 2 + 11)); ctx.lineTo(x + w / 2 - 6, y + s * (h / 2 + 4)); ctx.lineTo(x + w / 2 + 6, y + s * (h / 2 + 4)); ctx.closePath(); ctx.fill(); }); }
    /* ---- poids cylindrique portant un terme ---- */
    function poids(ctx, x, yb, w, h, col, t){ var dk = D.dk(ctx); D.raw(ctx, function(){ var e = w * 0.1, g = D.lin(ctx, x - w / 2, 0, x + w / 2, 0, [[0, D.shade(col, -0.3)], [0.3, D.shade(col, 0.12)], [0.62, col], [1, D.shade(col, -0.38)]]); D.disc(ctx, x, yb - h - 9, 5.5, D.shade(col, -0.12)); ctx.fillStyle = D.shade(col, -0.2); ctx.fillRect(x - 3, yb - h - 8, 6, 9);
        ctx.beginPath(); ctx.moveTo(x - w / 2, yb - h); ctx.lineTo(x - w / 2, yb - 2); ctx.ellipse(x, yb - 2, w / 2, e, 0, Math.PI, 0, true); ctx.lineTo(x + w / 2, yb - h); ctx.closePath(); ctx.fillStyle = g; ctx.fill(); ctx.beginPath(); ctx.ellipse(x, yb - h, w / 2, e, 0, 0, 6.2832); ctx.fillStyle = D.shade(col, 0.28); ctx.fill(); ctx.beginPath(); ctx.ellipse(x, yb - h - 1, 4.5, 1.8, 0, 0, 6.2832); ctx.fillStyle = D.shade(col, -0.2); ctx.fill();
        var s = 17; while (s > 12.5 && D.tw(ctx, t, s, 800) > w - 7) s -= 0.3; D.T(ctx, t, x, yb - h / 2 + 2, {s: s, w: 800, c: "#ffffff"}); }); }
    /* ---- balance de Roberval : d = gauche − droite (valeur continue) ---- */
    function balance(ctx, x, y, w, i, got, but, d){ var dk = D.dk(ctx), br = Math.min(48, w * 0.236), pw = Math.min(84, w * 0.44), am = 15 * (1 - Math.exp(-Math.abs(d) / 2.4)) * (d < 0 ? -1 : 1), yl = y + am, yr = y - am, eg = got === but, hb = 33, sg = eg ? "=" : got > but ? ">" : "<", col = eg ? D.GREEN : D.RED;
      D.raw(ctx, function(){ var me = dk ? ["#5d7093", "#a9bbd8", "#3b4b69"] : ["#8391a6", "#eef2f7", "#76849a"], yp = y + 30;
        ctx.beginPath(); ctx.ellipse(x, y + 62, br * 1.12, 5, 0, 0, 6.2832); ctx.fillStyle = dk ? "rgba(0,0,0,.35)" : "rgba(15,27,45,.13)"; ctx.fill();
        [[x - br, yl], [x + br, yr]].forEach(function(q){ ctx.fillStyle = D.lin(ctx, q[0] - 3.5, 0, q[0] + 3.5, 0, [[0, me[0]], [0.4, me[1]], [1, me[2]]]); ctx.fillRect(q[0] - 3.5, q[1] + 2, 7, yp - y + 2); });
        ctx.save(); ctx.lineCap = "round"; ctx.strokeStyle = me[2]; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(x - br, yl + yp - y); ctx.lineTo(x + br, yr + yp - y); ctx.stroke(); ctx.strokeStyle = me[1]; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x - br, yl + yp - y - 1.5); ctx.lineTo(x + br, yr + yp - y - 1.5); ctx.stroke(); ctx.restore();
        ctx.save(); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.22)"; ctx.shadowBlur = 5; ctx.shadowOffsetY = 2; } ctx.beginPath(); ctx.moveTo(x - 15, y + 15); ctx.lineTo(x + 15, y + 15); ctx.lineTo(x + br * 0.78, y + 62); ctx.lineTo(x - br * 0.78, y + 62); ctx.closePath(); ctx.lineJoin = "round"; ctx.fillStyle = D.lin(ctx, x - br * 0.7, 0, x + br * 0.7, 0, dk ? [[0, "#2c3c58"], [0.4, "#54688c"], [1, "#25334c"]] : [[0, "#aab6c6"], [0.4, "#f3f6fa"], [1, "#9caabc"]]); ctx.fill(); ctx.restore();
        var cn = D.nt(ctx, col); D.disc(ctx, x, y + 38, 15, cn); D.disc(ctx, x, y + 38, 12.6, dk ? "#16243a" : "#ffffff"); D.T(ctx, sg, x, y + 38, {s: 19, w: 800, c: cn});
        [[x - br, yl], [x + br, yr]].forEach(function(q){ ctx.beginPath(); ctx.ellipse(q[0], q[1] + 2, pw / 2 + 2, 5.5, 0, 0, 6.2832); ctx.fillStyle = me[2]; ctx.fill(); ctx.beginPath(); ctx.ellipse(q[0], q[1], pw / 2 + 2, 5, 0, 0, 6.2832); ctx.fillStyle = D.lin(ctx, q[0] - pw / 2, 0, q[0] + pw / 2, 0, [[0, me[0]], [0.4, me[1]], [1, me[0]]]); ctx.fill(); }); });
      poids(ctx, x - br, yl, pw - 4, hb, dk ? "#b8691a" : "#b9650a", terme(got, i)); poids(ctx, x + br, yr, pw - 4, hb, "#1a5fa8", terme(but, i)); }
    /* ---- image complète ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, B = CIB[st.ci], m = val("m"), p = val("p"), q = val("q"), g = [p + m, q + m * p, m * q], gc = [st.p + st.m, st.q + st.m * st.p, st.m * st.q], ok = 0, i, dev = poly([1].concat(g)), cib = poly([1].concat(B)); for (i = 0; i < 3; i++) if (g[i] === B[i]) ok++; var tout = ok === 3;
      if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2]); }
      else D.head(ctx, W, tout ? [[prod(m, p, q), D.GREEN]] : [[ok === 0 ? "Aucun coefficient égal" : ok === 1 ? "1 coefficient égal sur 3" : "2 sur 3 : pas encore égaux", ok === 2 ? D.OTX : D.INK]], tout ? ["= " + cib + " : trois balances à l'équilibre", "= " + cib + " : tout est égal"] : ["le produit vaut " + dev, "produit : " + dev]);
      /* ---- le produit et ses trois molettes ---- */
      var y0 = 90, h1 = 296, L = [["(x", 0], ["m", 1], [")(x²", 0], ["p", 1], ["x", 0], ["q", 1], [")", 0]], s = mob ? 24 : 29, wm = mob ? 46 : 56, gp = mob ? 4 : 7, tw = -gp, ym = y0 + 66; D.card(ctx, 10, y0, W - 20, h1);
      D.fit(ctx, ["le produit : tourne les molettes", "tourne les molettes"], 22, y0 + 18, W * 0.5, {s: 13.5, w: 800, c: D.OTX, a: "left"}); D.fit(ctx, ["cible : " + cib], W - 22, y0 + 18, W * 0.52, {s: 13.5, w: 800, c: D.BLUE, a: "right"});
      L.forEach(function(z){ tw += (z[1] ? wm : D.tw(ctx, z[0], s, 800)) + gp; }); var x = (W - tw) / 2;
      L.forEach(function(z){ if (z[1]){ molette(ctx, x, ym, wm, 40, z[0]); D.T(ctx, z[0], x - 7, ym - 27, {s: 14.5, w: 800, c: D.OTX}); x += wm + gp; } else x += D.T(ctx, z[0], x, ym, {s: s, w: 800, a: "left"}) + gp; });
      if (!on && !st.drag && !tout) D.appel(ctx, (G.m[0] + G.m[2]) / 2, ym - 27, 7, D.ORANGE, st.T);
      /* ---- les trois balances ---- */
      D.raw(ctx, function(){ D.line(ctx, [[22, y0 + 108], [W - 22, y0 + 108]], dk ? "rgba(130,160,210,.18)" : "rgba(19,35,58,.09)", 1); });
      var wb = (W - 26) / 3, yb = y0 + 202, NM = ["en x²", "en x", "constante"], F = [[["p + m = " + p + " + " + par(m), "p + m"], g[0]], [["q + mp = " + q + " + " + par(m) + " × " + par(p), "q + mp"], g[1]], [["m × q = " + m + " × " + par(q), "m × q"], g[2]]];
      for (i = 0; i < 3; i++){ var xb = 13 + wb * (i + 0.5); D.T(ctx, NM[i], xb, y0 + 123, {s: 14, w: 800, c: D.INK}); balance(ctx, xb, yb, wb, i, g[i], B[i], gc[i] - B[i]); var col = g[i] === B[i] ? D.GREEN : D.OTX, fo = F[i][0].map(function(z){ return z.replace(/-/g, "−") + " = " + nb(F[i][1]); }); D.fit(ctx, fo, xb, y0 + 281, wb - 6, {s: 14, w: 800, c: col}); }
      /* ---- les deux courbes ---- */
      var y1 = y0 + h1 + 8, h2 = VH - 10 - y1, T = y1 + 30, Bo = VH - 18, l = 22, r = W - 22, X = function(v){ return l + (v + XM) / (2 * XM) * (r - l); }, Y = function(v){ return (T + Bo) / 2 - v / YM * (Bo - T) / 2; }; G.a = {X: X, Y: Y, ix: function(z){ return (z - l) / (r - l) * 2 * XM - XM; }}; D.card(ctx, 10, y1, W - 20, h2);
      D.raw(ctx, function(){ var gr = dk ? "rgba(130,160,210,.14)" : "rgba(19,35,58,.075)", ax = dk ? "#8a97aa" : "#5f6b7a"; for (i = -5; i <= 5; i++) D.line(ctx, [[X(i), T], [X(i), Bo]], gr, 1); [-10, -5, 5, 10].forEach(function(v){ D.line(ctx, [[l, Y(v)], [r, Y(v)]], gr, 1); }); D.line(ctx, [[l, Y(0)], [r, Y(0)]], ax, 1.4); D.line(ctx, [[X(0), T], [X(0), Bo]], ax, 1.4); });
      function courbe(a, b, d, col, w, al){ var P = [], z, y; ctx.save(); ctx.beginPath(); ctx.rect(l, T, r - l, Bo - T); ctx.clip(); ctx.globalAlpha = al; for (z = -XM; z <= XM + 0.001; z += 0.08){ y = ((z + a) * z + b) * z + d; P.push([X(z), D.clamp(Y(y), T - 60, Bo + 60)]); } D.line(ctx, P, col, w); ctx.restore(); }
      courbe(B[0], B[1], B[2], D.BLUE, tout ? 9 : 4.5, tout ? 0.5 : 0.9); courbe(gc[0], gc[1], gc[2], D.ORANGE, 3.4, 1);
      for (i = -5; i <= 5; i++) if (i && !((!on || t > 3.3) && Math.abs(i + st.m) < 0.45)) D.T(ctx, nb(i), X(i), Y(0) + 13, {s: 12.4, w: 700, c: D.MUT, halo: true});
      D.T(ctx, "10", X(0) - 7, Y(10), {s: 12.2, w: 600, c: D.MUT, a: "right", halo: true}); if (Math.abs(X(-st.m) - X(0) - 20) > 78 || on && t <= 3.3) D.T(ctx, "−10", X(0) + 7, Y(-10), {s: 12.2, w: 600, c: D.MUT, a: "left", halo: true});
      var tl = D.pick(ctx, ["cible : y = " + cib, "y = cible"], 13.5, 800, W * 0.42), tr = D.pick(ctx, ["produit : y = " + dev, "y = produit"], 13.5, 800, W * 0.44); D.T(ctx, tl, 22, y1 + 16, {s: 13.5, w: 800, c: D.BLUE, a: "left"}); D.T(ctx, tr, W - 22, y1 + 16, {s: 13.5, w: 800, c: D.OTX, a: "right"});
      /* racine −m du facteur x + m : point orange sur l'axe */
      if (!on || t > 3.3){ var xr = X(-st.m), tm = "x = −m = " + nb(-m), dw = D.tagW(ctx, tm, 13.5) / 2; D.line(ctx, [[xr, Y(0)], [xr, Bo - 12]], D.OTX, 1.6, [4, 3]); D.tag(ctx, tm, D.clamp(xr, l + dw - 4, r - dw + 4), Bo - 9, {s: 13.5, c: D.OTX}); if (!on && !st.drag) D.appel(ctx, xr, Y(0), 8, D.ORANGE, st.T + 0.5); D.dot(ctx, xr, Y(0), D.OTX, 7); }
      V.end();
      ro.set(0, prod(m, p, q)); ro.set(1, dev); ro.set(2, ok + " sur 3");
      var rac = Math.abs((((-m) + B[0]) * (-m) + B[1]) * (-m) + B[2]) < 1e-9, pg = [];
      if (on) nt(t < 3.1 ? "Le coefficient de x³ vaut 1 des deux côtés : il reste trois coefficients à identifier, donc trois balances. Un plateau descend du côté du plus grand nombre." : t < 6 ? "La cible s'annule en −1 : (−1)³ + 2 × (−1)² − 5 × (−1) − 6 = −1 + 2 + 5 − 6 = 0. Le facteur x + m s'annule en −m, donc m = 1 convient." : t < 11.2 ? "Coefficient de x² : p + m. Coefficient de x : q + mp. Constante : m × q. On les égale à 2, −5 et −6." : t < 17.4 ? "Vérification en développant : (x + 1)(x² + x − 6) = x³ + x² − 6x + x² + x − 6 = x³ + 2x² − 5x − 6." : t < 22.2 ? "Avec q = −5, on obtient x³ + 2x² − 4x − 5 : le coefficient de x² reste juste, mais les deux autres changent. L'égalité doit être vraie pour chaque degré." : "Chaque racine entière de la cible donne une valeur de m, puis p et q par identification.");
      else if (tout){ for (i = -5; i <= 5; i++) if (i !== m && !(((-i + B[0]) * -i + B[1]) * -i + B[2])) pg.push(i); nt("Tous les coefficients sont égaux : " + prod(m, p, q) + " = " + cib + " pour tout x. Ici x = " + nb(-m) + " est une racine de la cible. " + (pg.length ? "La courbe coupe l'axe ailleurs aussi : une autre valeur de m convient, cherche-la." : "La courbe ne coupe l'axe qu'une fois : c'est la seule écriture de cette forme."), "ok"); }
      else nt(rac ? "La cible s'annule bien en x = " + nb(-m) + " : m = " + nb(m) + " convient. Règle p pour la balance en x², puis q pour la constante ; la balance en x suivra." : "Commence par m : lis sur la courbe bleue une abscisse entière où elle coupe l'axe, et amène le point orange dessus. En x = " + nb(-m) + ", la cible vaut " + nb(((-m + B[0]) * -m + B[1]) * -m + B[2]) + ", pas 0.", rac ? "" : "warn");
    }
    drive(0); k.draw(function(){ st.wake = 5; render(); });
    k.loop(function(){ var dt = tick(); st.T += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else ["m", "p", "q"].forEach(function(z){ var d = SL[z].value - st[z]; if (d){ st[z] = Math.abs(d) < 0.01 ? SL[z].value : st[z] + d * Math.min(1, dt * 9); st.wake = Math.max(st.wake, 0.5); } });
      if (demo.on || (st.wake -= dt) > 0) render(); }).play();
  }
});
})();
/* </v8 m4-c02-identification> */
})();
